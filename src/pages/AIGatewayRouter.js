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
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'unified-api', label: 'Unified API Design' },
  { id: 'intelligent-routing', label: 'Intelligent Routing' },
  { id: 'fallback-retry', label: 'Fallback & Retry Strategies' },
  { id: 'rate-limiting', label: 'Rate Limiting & Quotas' },
  { id: 'semantic-caching', label: 'Semantic Caching Layer' },
  { id: 'cost-optimization', label: 'Cost Optimization & Analytics' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling & Performance' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AIGatewayRouter() {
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
            <h1 className="problem-detail__title">Design an AI Gateway &amp; Router</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #86</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Portkey, LiteLLM, Cloudflare, AWS, Google</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">AI Architecture</span>
              <span className="tag tag--api">API Design</span>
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
                    <span className="summary-box__item-value">Design a unified gateway that routes AI requests across multiple LLM providers with intelligent fallback, caching, and cost optimization</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100M+ API calls/day, 50K+ RPS peak, 500+ enterprise tenants, 15+ LLM providers</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Provider abstraction, intelligent routing, semantic caching, cost control, sub-10ms routing overhead</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Redis, Kafka, PostgreSQL, Nginx, Kubernetes, Prometheus, Elasticsearch, gRPC</span>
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
                  An AI Gateway and Router is a centralized infrastructure layer that sits between client
                  applications and multiple LLM providers, abstracting away the differences in APIs,
                  authentication mechanisms, rate limits, pricing models, and response formats. It provides
                  a single unified endpoint through which all AI requests flow, enabling intelligent routing
                  decisions, automatic failover, request caching, cost tracking, and comprehensive observability.
                </p>
                <p>
                  The rapid proliferation of LLM providers — OpenAI, Anthropic, Google Gemini, Mistral, Cohere,
                  Meta Llama (self-hosted), AWS Bedrock, Azure OpenAI, and dozens more — has created a genuine
                  infrastructure problem for enterprises. Each provider has different API contracts, different
                  rate limits, different pricing per token, different model capabilities, and different SLAs.
                  Without a gateway, every application team must independently handle provider switching,
                  failover logic, token counting, cost attribution, and compliance logging.
                </p>
                <p>
                  Companies like <strong>Portkey</strong>, <strong>LiteLLM</strong>, and{' '}
                  <strong>Cloudflare AI Gateway</strong> have productized this pattern. AWS Bedrock and Google
                  Vertex AI offer their own provider-level gateways. The underlying engineering challenge,
                  however, is universal: <strong>how do you route millions of AI requests per day across
                  heterogeneous providers while minimizing latency overhead, maximizing availability, and
                  optimizing cost?</strong>
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem uniquely tests your ability to design proxy/gateway infrastructure with
                    AI-specific requirements. Interviewers expect you to understand both traditional API
                    gateway patterns (rate limiting, auth, routing) and AI-specific challenges (token
                    economics, streaming responses, semantic similarity caching, model capability matching).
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
                  mental model to follow for an AI gateway problem.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Strip away the product names and reduce this to fundamental operations. An AI Gateway
                  does four things at its core:
                </p>
                <ul className="inline-list">
                  <li><strong>Request translation:</strong> Accept a unified request format and translate it to provider-specific APIs (OpenAI, Anthropic, etc.).</li>
                  <li><strong>Routing decision:</strong> Decide which provider/model handles each request based on cost, latency, capability, and availability.</li>
                  <li><strong>Resilience:</strong> Handle provider failures gracefully through retries, fallbacks, and circuit breakers without client awareness.</li>
                  <li><strong>Observability:</strong> Track every request for cost attribution, latency analysis, quality monitoring, and compliance auditing.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>proxy nature</strong> of the system. The gateway adds
                  latency to every request. The fundamental constraint is that routing overhead must stay below
                  10ms — negligible compared to LLM inference times of 200ms-30s. Every design decision must
                  respect this latency budget.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you identify the latency budget constraint upfront, it signals that you understand
                    the critical difference between an AI gateway and a general API gateway. A general gateway
                    can tolerate 50ms overhead. An AI gateway where the upstream call takes 5-30 seconds must
                    add near-zero overhead while providing substantially more intelligence in its routing logic.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Rank each sub-problem by engineering complexity to know where to focus design depth:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intelligent Routing</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must make sub-millisecond decisions considering cost, latency, model capability, provider health, and user-specific policies simultaneously. Real-time optimization problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Caching</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Exact-match caching misses most opportunities. Semantically similar prompts should return cached results. Requires embedding computation and vector similarity search in the hot path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fallback & Circuit Breaking</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Provider outages are frequent (OpenAI has had 15+ incidents in 2024 alone). Failover must be automatic, fast (under 100ms), and must map model capabilities across providers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Provider API Abstraction</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Each provider has different auth, different request schemas, different streaming protocols (SSE vs WebSocket), different error codes. Must normalize without losing provider-specific features.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rate Limiting & Quotas</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Two-layer problem: enforce per-tenant quotas AND respect per-provider rate limits. Token-based (not just request-based) limiting adds complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost Attribution</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low-Medium</td>
                        <td>Token counting must be accurate per-request. Different models charge differently for input vs output tokens. Must attribute costs to tenants, teams, and applications.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Intelligent routing and semantic caching are where this problem
                  becomes genuinely hard. A naive round-robin proxy is trivial. The value of a real AI gateway
                  lies in making smart decisions on every request.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our choices:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>50K RPS at peak</strong> — A single <TechTooltip techId="nginx">Nginx</TechTooltip> instance
                    handles 10K-30K concurrent connections. We need a small cluster, not a massive fleet. The bottleneck is not
                    request handling — it is the intelligence of routing decisions.
                  </li>
                  <li>
                    <strong>Streaming responses (SSE)</strong> — 80%+ of LLM calls use streaming. The gateway must
                    proxy Server-Sent Events with zero buffering. Each open stream holds a connection for 5-30 seconds.
                    At 50K RPS, that means 250K-1.5M concurrent open connections.
                  </li>
                  <li>
                    <strong>Sub-10ms routing overhead</strong> — The routing decision, cache lookup, rate limit
                    check, and request translation must all complete in under 10ms total. This rules out any
                    synchronous database calls in the hot path. Everything must be in-memory or{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip>.
                  </li>
                  <li>
                    <strong>15+ providers, 100+ models</strong> — The model registry must be dynamic. New models
                    launch weekly. Adding a provider should not require code changes or redeployment.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use Redis
                    for routing state not because Redis is fashionable, but because the 10ms latency budget
                    physically eliminates any disk-based storage from the hot path. PostgreSQL round-trip is
                    1-5ms — that alone would consume half our budget before we even start routing logic.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The process from here follows a structured path:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the request flow: Client → Gateway → Router → Provider → Response Normalizer → Client. Identify where caching, rate limiting, and analytics plug in.',
                    },
                    {
                      title: 'Deep-Dive: Intelligent Routing',
                      desc: 'Design the routing engine that considers cost, latency, capability, and load. This is the core value proposition and where interview depth matters most.',
                    },
                    {
                      title: 'Deep-Dive: Semantic Caching',
                      desc: 'Design the embedding-based cache that saves 20-40% of API costs by serving semantically similar requests from cache. Balance accuracy vs latency.',
                    },
                    {
                      title: 'Resilience Layer',
                      desc: 'Design circuit breakers, fallback chains, and retry policies that handle provider outages transparently. Define failover time targets.',
                    },
                    {
                      title: 'Validate with Numbers',
                      desc: 'Can the Redis cluster hold routing state for 500 tenants? Does the cache save enough to justify the embedding computation overhead? Do the numbers work?',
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
                    Many candidates describe a basic reverse proxy with provider switching and call it done.
                    That is a 15-minute answer to a 50-minute problem. The depth here comes from the routing
                    intelligence, the semantic caching strategy, and the cost optimization layer. These are
                    what separate a junior answer from a senior one.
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
                  Before diving into the design, we define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Unified API endpoint for chat completions, embeddings, and image generation across all providers</li>
                      <li>Intelligent routing based on cost, latency, model capability, and provider health</li>
                      <li>Automatic failover to backup providers when primary is unavailable</li>
                      <li>Retry with exponential backoff and configurable policies per tenant</li>
                      <li>Semantic caching to serve similar prompts from cache</li>
                      <li>Per-tenant rate limiting with token-based and request-based quotas</li>
                      <li>Real-time cost tracking and budget enforcement per tenant/team/application</li>
                      <li>Streaming response proxying (Server-Sent Events pass-through)</li>
                      <li>Request/response logging for audit, debugging, and analytics</li>
                      <li>Dynamic model registry — add providers/models without redeployment</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Routing overhead under 10ms p99 (negligible vs LLM latency)</li>
                      <li>99.99% gateway availability (52 min downtime/year max)</li>
                      <li>Support 50K+ requests per second at peak</li>
                      <li>Handle 250K+ concurrent streaming connections</li>
                      <li>Failover to backup provider in under 100ms</li>
                      <li>Horizontally scalable — add gateway nodes without downtime</li>
                      <li>Multi-region deployment for global low-latency access</li>
                      <li>Zero data loss for billing/audit logs</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Routing overhead under 10ms"</strong> — This constraint eliminates any synchronous
                    database queries in the hot path. All routing state, rate limit counters, and cache lookups
                    must happen in-memory or via Redis. It forces a specific architecture where the hot path
                    is entirely in-memory and all persistence is asynchronous.
                    <br /><br />
                    <strong>"Semantic caching"</strong> — This is not just an optimization; it is the
                    single largest cost-saving mechanism. LLM API calls cost $0.002-$0.06 per 1K tokens.
                    At 100M calls/day, even a 25% cache hit rate saves $50K-$150K per day for enterprise
                    customers. The ROI of the entire gateway depends on cache effectiveness.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core gateway and routing engine for text-based LLM
                    completions (chat and embeddings). Image generation, audio, and fine-tuning API proxying
                    follow the same patterns but are not detailed here.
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
                  Back-of-envelope calculations anchor our design decisions to reality. Every number here drives
                  a specific technology or scaling choice.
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
                        <th>Calculation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily API Calls</td>
                        <td><code>100M</code></td>
                        <td>500 tenants x 200K avg calls/day</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average RPS</td>
                        <td><code>~1,160</code></td>
                        <td>100M / 86,400 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak RPS</td>
                        <td><code>~50,000</code></td>
                        <td>~43x average (business hours spike)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Streams</td>
                        <td><code>~250K-1.5M</code></td>
                        <td>50K RPS x 5-30s avg stream duration</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Tokens Processed</td>
                        <td><code>~50B tokens</code></td>
                        <td>100M calls x 500 avg tokens/call</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Cost (pass-through)</td>
                        <td><code>$500K-$2M</code></td>
                        <td>50B tokens at $0.01-$0.04/1K tokens avg</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Storage Estimates
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data Type</th>
                        <th>Size</th>
                        <th>Retention</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Request/Response Logs</td>
                        <td><code>~2TB/day</code></td>
                        <td>30 days hot, 1 year cold (S3)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Cache (embeddings)</td>
                        <td><code>~50GB</code></td>
                        <td>Rolling window, LRU eviction</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Routing State (Redis)</td>
                        <td><code>~2GB</code></td>
                        <td>Real-time, TTL-based expiry</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Analytics / Metrics</td>
                        <td><code>~500GB/day</code></td>
                        <td>90 days in Elasticsearch, then S3</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Registry</td>
                        <td><code>~10MB</code></td>
                        <td>Persistent, versioned</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>What These Numbers Tell Us</strong>
                    <br />
                    The gateway itself is <strong>lightweight</strong> — 2GB of routing state fits in a single
                    Redis instance. The heavy data is logs (2TB/day) which flow asynchronously to{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> and then to cold storage. The real constraint
                    is <strong>concurrent connections</strong> (250K-1.5M) for streaming, which requires
                    event-loop-based servers (not thread-per-connection).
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
                  The architecture follows a layered proxy pattern. Every request passes through the gateway
                  which adds routing intelligence, caching, rate limiting, and observability — all within a
                  strict 10ms overhead budget. The gateway is stateless; all state lives in{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> and{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 780" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15,23,42,0.6)', borderRadius: 16, padding: 20 }}>
                    {/* Arrowhead definitions */}
                    <defs>
                      <marker id="ah" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                      </marker>
                      <marker id="ahGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="ahRed" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                      </marker>
                      <marker id="ahBlue" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
                      </marker>
                      <marker id="ahAmber" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                    </defs>

                    {/* Title */}
                    <text x="550" y="28" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">AI Gateway &amp; Router — End-to-End Architecture</text>

                    {/* ===== CLIENT LAYER ===== */}
                    <rect x="30" y="60" width="140" height="55" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="100" y="82" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Client App</text>
                    <text x="100" y="100" textAnchor="middle" fill="#94a3b8" fontSize="8">REST / SDK / gRPC</text>

                    {/* Arrow: Client -> Gateway */}
                    <line x1="170" y1="87" x2="220" y2="87" stroke="#475569" strokeWidth="1.5" markerEnd="url(#ah)"/>

                    {/* ===== AI GATEWAY (Central Box) ===== */}
                    <rect x="225" y="45" width="520" height="85" rx="12" fill="rgba(99,102,241,0.1)" stroke="#6366f1" strokeWidth="2"/>
                    <text x="485" y="67" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="700">AI Gateway Layer</text>

                    {/* Auth & Validation */}
                    <rect x="240" y="75" width="100" height="40" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1"/>
                    <text x="290" y="93" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="600">Auth</text>
                    <text x="290" y="105" textAnchor="middle" fill="#64748b" fontSize="7">API Key + JWT</text>

                    {/* Rate Limiter */}
                    <rect x="350" y="75" width="100" height="40" rx="6" fill="#3a1a1a" stroke="#ef4444" strokeWidth="1"/>
                    <text x="400" y="93" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">Rate Limiter</text>
                    <text x="400" y="105" textAnchor="middle" fill="#64748b" fontSize="7">Token + Request</text>

                    {/* Cache Check */}
                    <rect x="460" y="75" width="100" height="40" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1"/>
                    <text x="510" y="93" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Cache Check</text>
                    <text x="510" y="105" textAnchor="middle" fill="#64748b" fontSize="7">Semantic + Exact</text>

                    {/* Request Logger */}
                    <rect x="570" y="75" width="100" height="40" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1"/>
                    <text x="620" y="93" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="600">Logger</text>
                    <text x="620" y="105" textAnchor="middle" fill="#64748b" fontSize="7">Async to Kafka</text>

                    {/* Arrows between gateway components */}
                    <line x1="340" y1="95" x2="350" y2="95" stroke="#475569" strokeWidth="1" markerEnd="url(#ah)"/>
                    <line x1="450" y1="95" x2="460" y2="95" stroke="#475569" strokeWidth="1" markerEnd="url(#ah)"/>
                    <line x1="560" y1="95" x2="570" y2="95" stroke="#475569" strokeWidth="1" markerEnd="url(#ah)"/>

                    {/* Arrow: Gateway -> Router */}
                    <line x1="485" y1="130" x2="485" y2="170" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#ah)"/>

                    {/* ===== ROUTER ENGINE ===== */}
                    <rect x="350" y="175" width="270" height="90" rx="10" fill="#2d1b69" stroke="#a78bfa" strokeWidth="2"/>
                    <text x="485" y="198" textAnchor="middle" fill="#c4b5fd" fontSize="13" fontWeight="700">Intelligent Router</text>

                    {/* Router sub-components */}
                    <rect x="360" y="210" width="58" height="40" rx="4" fill="#1e1145" stroke="#7c3aed" strokeWidth="1"/>
                    <text x="389" y="227" textAnchor="middle" fill="#a78bfa" fontSize="8" fontWeight="600">Cost</text>
                    <text x="389" y="241" textAnchor="middle" fill="#64748b" fontSize="7">$/token</text>

                    <rect x="425" y="210" width="58" height="40" rx="4" fill="#1e1145" stroke="#7c3aed" strokeWidth="1"/>
                    <text x="454" y="227" textAnchor="middle" fill="#a78bfa" fontSize="8" fontWeight="600">Latency</text>
                    <text x="454" y="241" textAnchor="middle" fill="#64748b" fontSize="7">p50/p99</text>

                    <rect x="490" y="210" width="58" height="40" rx="4" fill="#1e1145" stroke="#7c3aed" strokeWidth="1"/>
                    <text x="519" y="227" textAnchor="middle" fill="#a78bfa" fontSize="8" fontWeight="600">Quality</text>
                    <text x="519" y="241" textAnchor="middle" fill="#64748b" fontSize="7">Capability</text>

                    <rect x="555" y="210" width="58" height="40" rx="4" fill="#1e1145" stroke="#7c3aed" strokeWidth="1"/>
                    <text x="584" y="227" textAnchor="middle" fill="#a78bfa" fontSize="8" fontWeight="600">Load</text>
                    <text x="584" y="241" textAnchor="middle" fill="#64748b" fontSize="7">Health</text>

                    {/* Arrows: Router -> Providers */}
                    <line x1="410" y1="265" x2="140" y2="380" stroke="#a78bfa" strokeWidth="1.3" markerEnd="url(#ah)"/>
                    <line x1="450" y1="265" x2="340" y2="380" stroke="#a78bfa" strokeWidth="1.3" markerEnd="url(#ah)"/>
                    <line x1="520" y1="265" x2="540" y2="380" stroke="#a78bfa" strokeWidth="1.3" markerEnd="url(#ah)"/>
                    <line x1="560" y1="265" x2="740" y2="380" stroke="#a78bfa" strokeWidth="1.3" markerEnd="url(#ah)"/>

                    {/* ===== LLM PROVIDERS ===== */}
                    <rect x="20" y="370" width="950" height="100" rx="10" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" strokeWidth="1" strokeDasharray="6,3"/>
                    <text x="495" y="390" textAnchor="middle" fill="#60a5fa" fontSize="10" fontWeight="600">LLM Providers</text>

                    {/* OpenAI */}
                    <rect x="55" y="400" width="135" height="55" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.2"/>
                    <text x="122" y="420" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">OpenAI</text>
                    <text x="122" y="435" textAnchor="middle" fill="#94a3b8" fontSize="7">GPT-4o, GPT-4-turbo</text>
                    <text x="122" y="447" textAnchor="middle" fill="#64748b" fontSize="7">SLA: 99.9% | p50: 800ms</text>

                    {/* Anthropic */}
                    <rect x="260" y="400" width="135" height="55" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.2"/>
                    <text x="327" y="420" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Anthropic</text>
                    <text x="327" y="435" textAnchor="middle" fill="#94a3b8" fontSize="7">Claude 4, Claude 3.5</text>
                    <text x="327" y="447" textAnchor="middle" fill="#64748b" fontSize="7">SLA: 99.9% | p50: 600ms</text>

                    {/* Google */}
                    <rect x="465" y="400" width="135" height="55" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.2"/>
                    <text x="532" y="420" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Google</text>
                    <text x="532" y="435" textAnchor="middle" fill="#94a3b8" fontSize="7">Gemini 2.5, Gemini Flash</text>
                    <text x="532" y="447" textAnchor="middle" fill="#64748b" fontSize="7">SLA: 99.95% | p50: 500ms</text>

                    {/* Local / Self-Hosted */}
                    <rect x="670" y="400" width="135" height="55" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.2"/>
                    <text x="737" y="420" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Self-Hosted</text>
                    <text x="737" y="435" textAnchor="middle" fill="#94a3b8" fontSize="7">Llama 3, Mistral, vLLM</text>
                    <text x="737" y="447" textAnchor="middle" fill="#64748b" fontSize="7">SLA: 99.5% | p50: 300ms</text>

                    {/* More */}
                    <rect x="860" y="400" width="90" height="55" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1" strokeDasharray="4,2"/>
                    <text x="905" y="425" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">+ More</text>
                    <text x="905" y="441" textAnchor="middle" fill="#64748b" fontSize="7">Cohere, Mistral</text>
                    <text x="905" y="453" textAnchor="middle" fill="#64748b" fontSize="7">AWS, Azure...</text>

                    {/* Arrows: Providers -> Response Normalizer */}
                    <line x1="122" y1="455" x2="370" y2="525" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#ahGreen)"/>
                    <line x1="327" y1="455" x2="410" y2="525" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#ahGreen)"/>
                    <line x1="532" y1="455" x2="485" y2="525" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#ahGreen)"/>
                    <line x1="737" y1="455" x2="550" y2="525" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#ahGreen)"/>

                    {/* ===== RESPONSE NORMALIZER ===== */}
                    <rect x="355" y="520" width="260" height="55" rx="8" fill="#3a2a1a" stroke="#f59e0b" strokeWidth="1.5"/>
                    <text x="485" y="543" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Response Normalizer</text>
                    <text x="485" y="560" textAnchor="middle" fill="#94a3b8" fontSize="8">Unified format + Token counting + Stream aggregation</text>

                    {/* Arrow: Normalizer -> Cache Store */}
                    <line x1="485" y1="575" x2="485" y2="615" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#ahAmber)"/>

                    {/* ===== CACHE STORE ===== */}
                    <rect x="395" y="620" width="180" height="50" rx="8" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="485" y="643" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Cache Store</text>
                    <text x="485" y="658" textAnchor="middle" fill="#94a3b8" fontSize="8">Redis + Vector Index</text>

                    {/* Arrow: Cache -> Client Response */}
                    <line x1="485" y1="670" x2="485" y2="710" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#ahGreen)"/>

                    {/* ===== CLIENT RESPONSE ===== */}
                    <rect x="410" y="715" width="150" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="485" y="738" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Client Response</text>
                    <text x="485" y="753" textAnchor="middle" fill="#94a3b8" fontSize="8">SSE Stream / JSON</text>

                    {/* ===== SIDE COMPONENTS ===== */}

                    {/* Fallback Handler (Left) */}
                    <rect x="780" y="175" width="150" height="90" rx="8" fill="#3a1a1a" stroke="#ef4444" strokeWidth="1.5"/>
                    <text x="855" y="200" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">Fallback Handler</text>
                    <text x="855" y="218" textAnchor="middle" fill="#94a3b8" fontSize="8">Circuit Breaker</text>
                    <text x="855" y="233" textAnchor="middle" fill="#94a3b8" fontSize="8">Retry Engine</text>
                    <text x="855" y="248" textAnchor="middle" fill="#94a3b8" fontSize="8">Hedged Requests</text>

                    {/* Arrow: Router <-> Fallback */}
                    <line x1="620" y1="215" x2="780" y2="215" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#ahRed)"/>
                    <line x1="780" y1="235" x2="620" y2="235" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#ahRed)"/>

                    {/* Analytics Engine (Right side, bottom) */}
                    <rect x="780" y="520" width="150" height="70" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5"/>
                    <text x="855" y="543" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="700">Analytics Engine</text>
                    <text x="855" y="560" textAnchor="middle" fill="#94a3b8" fontSize="8">Cost Tracking</text>
                    <text x="855" y="573" textAnchor="middle" fill="#94a3b8" fontSize="8">Latency Metrics</text>
                    <text x="855" y="586" textAnchor="middle" fill="#94a3b8" fontSize="8">Budget Alerts</text>

                    {/* Arrow: Normalizer -> Analytics */}
                    <line x1="615" y1="547" x2="780" y2="547" stroke="#8b5cf6" strokeWidth="1.2" markerEnd="url(#ah)" strokeDasharray="4,3"/>

                    {/* Redis (Left side) */}
                    <rect x="30" y="175" width="130" height="55" rx="8" fill="#1a2a3a" stroke="#3b82f6" strokeWidth="1.2"/>
                    <text x="95" y="198" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Redis Cluster</text>
                    <text x="95" y="213" textAnchor="middle" fill="#94a3b8" fontSize="8">Routing + Rate Limits</text>

                    {/* Arrow: Router -> Redis */}
                    <line x1="350" y1="220" x2="160" y2="200" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#ahBlue)" strokeDasharray="4,3"/>

                    {/* Kafka (Left side, lower) */}
                    <rect x="30" y="280" width="130" height="55" rx="8" fill="#1a2a3a" stroke="#f59e0b" strokeWidth="1.2"/>
                    <text x="95" y="303" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Kafka</text>
                    <text x="95" y="318" textAnchor="middle" fill="#94a3b8" fontSize="8">Audit Logs + Events</text>

                    {/* Arrow: Gateway -> Kafka */}
                    <line x1="240" y1="130" x2="95" y2="280" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#ahAmber)" strokeDasharray="4,3"/>

                    {/* Prometheus (bottom left) */}
                    <rect x="30" y="620" width="130" height="50" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.2"/>
                    <text x="95" y="643" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600">Prometheus + Grafana</text>
                    <text x="95" y="658" textAnchor="middle" fill="#94a3b8" fontSize="8">Metrics + Dashboards</text>

                    {/* Arrow: Gateway -> Prometheus */}
                    <line x1="355" y1="645" x2="160" y2="645" stroke="#475569" strokeWidth="1" markerEnd="url(#ah)" strokeDasharray="4,3"/>

                    {/* Latency annotations */}
                    <rect x="180" y="72" width="38" height="16" rx="3" fill="#065f46"/>
                    <text x="199" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="7" fontWeight="600">&lt;2ms</text>

                    <rect x="465" y="150" width="42" height="16" rx="3" fill="#065f46"/>
                    <text x="486" y="162" textAnchor="middle" fill="#6ee7b7" fontSize="7" fontWeight="600">&lt;5ms</text>

                    <rect x="465" y="598" width="42" height="16" rx="3" fill="#065f46"/>
                    <text x="486" y="610" textAnchor="middle" fill="#6ee7b7" fontSize="7" fontWeight="600">&lt;1ms</text>
                  </svg>
                </div>

                <p style={{ marginTop: 16 }}>
                  The architecture separates the <strong>hot path</strong> (request → auth → rate limit → cache →
                  route → provider → normalize → respond) from the <strong>warm path</strong> (logging, analytics,
                  cache writes) and the <strong>cold path</strong> (cost reports, model registry updates, audit exports).
                  Only the hot path is latency-sensitive. Everything else is asynchronous via{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip>.
                </p>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Key Design Principle: Stateless Gateway Nodes</strong>
                    <br />
                    Every gateway instance is identical and stateless. All shared state (rate limit counters,
                    circuit breaker status, routing weights) lives in a <TechTooltip techId="redis">Redis</TechTooltip>{' '}
                    cluster. This means we can autoscale gateway nodes horizontally behind a load balancer
                    without any coordination protocol between instances.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ UNIFIED API DESIGN ============ */}
          <section id="unified-api">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  Unified API Design
                </h2>
                <p>
                  The foundational value of an AI gateway is <strong>provider abstraction</strong>. Clients
                  interact with a single, consistent API regardless of which provider ultimately handles the
                  request. This decouples application code from provider-specific SDKs and enables seamless
                  provider switching.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Request Normalization
                </h3>
                <p>
                  The gateway accepts requests in a unified format (OpenAI-compatible is the de facto standard)
                  and translates them to each provider's native format. Here is the translation matrix:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Gateway Field</th>
                        <th>OpenAI</th>
                        <th>Anthropic</th>
                        <th>Google Gemini</th>
                        <th>Self-Hosted (vLLM)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>model</td>
                        <td>model</td>
                        <td>model</td>
                        <td>model</td>
                        <td>model</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>messages</td>
                        <td>messages[]</td>
                        <td>messages[] (system separate)</td>
                        <td>contents[]</td>
                        <td>messages[]</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>max_tokens</td>
                        <td>max_tokens</td>
                        <td>max_tokens (required)</td>
                        <td>maxOutputTokens</td>
                        <td>max_tokens</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>temperature</td>
                        <td>temperature (0-2)</td>
                        <td>temperature (0-1)</td>
                        <td>temperature (0-2)</td>
                        <td>temperature (0-2)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>stream</td>
                        <td>SSE (data: chunks)</td>
                        <td>SSE (event: types)</td>
                        <td>SSE (data: chunks)</td>
                        <td>SSE (OpenAI-compat)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>tools/functions</td>
                        <td>tools[]</td>
                        <td>tools[] (diff schema)</td>
                        <td>functionDeclarations[]</td>
                        <td>tools[]</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Response Normalization
                </h3>
                <p>
                  Each provider returns responses in different formats. The gateway normalizes everything to a
                  consistent schema before returning to the client:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Unified Response Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "id": "gw-req-abc123",              // Gateway-generated request ID
  "object": "chat.completion",
  "created": 1708234567,
  "model": "claude-4-sonnet",          // Actual model used
  "provider": "anthropic",             // Which provider handled it
  "choices": [{
    "index": 0,
    "message": {
      "role": "assistant",
      "content": "..."
    },
    "finish_reason": "stop"
  }],
  "usage": {
    "prompt_tokens": 150,
    "completion_tokens": 342,
    "total_tokens": 492
  },
  "gateway_metadata": {
    "routing_time_ms": 3.2,           // Time spent in routing decision
    "provider_latency_ms": 847,       // Upstream provider response time
    "cache_hit": false,               // Whether served from cache
    "fallback_used": false,           // Whether failover occurred
    "cost_usd": 0.00738              // Estimated cost for this request
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Provider Adapter Pattern
                </h3>
                <p>
                  Each provider is encapsulated in an adapter that implements a standard interface. This makes
                  adding new providers a configuration change, not a code change:
                </p>
                <ul className="inline-list">
                  <li><strong>translateRequest(unified) → providerSpecific:</strong> Converts the unified request format to the provider's expected format, handling field mappings, system message extraction (Anthropic), and parameter range normalization.</li>
                  <li><strong>translateResponse(providerSpecific) → unified:</strong> Converts the provider's response to the unified format, including token counting, finish reason mapping, and error code normalization.</li>
                  <li><strong>translateStreamChunk(chunk) → unifiedChunk:</strong> Converts individual SSE chunks during streaming to a consistent format. Critical because providers use different event types and delta formats.</li>
                  <li><strong>healthCheck() → ProviderStatus:</strong> Performs periodic health checks against the provider's API to feed the circuit breaker and routing engine.</li>
                </ul>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why OpenAI-Compatible as the Base Format?</strong>
                    <br />
                    OpenAI's chat completions API has become the de facto standard. LiteLLM, vLLM, Ollama,
                    Together AI, Fireworks, and dozens of other providers already offer OpenAI-compatible
                    endpoints. By adopting this as the gateway's native format, we minimize translation overhead
                    for the majority of providers and allow existing OpenAI SDK users to switch to our gateway
                    with a single base URL change.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INTELLIGENT ROUTING ============ */}
          <section id="intelligent-routing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧭</span>
                  Intelligent Routing
                </h2>
                <p>
                  The routing engine is the brain of the AI gateway. A naive gateway does round-robin or
                  simple priority-based routing. An intelligent gateway makes per-request decisions that
                  optimize across multiple dimensions simultaneously: cost, latency, quality, and availability.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Routing Strategies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Decision Factor</th>
                        <th>Use Case</th>
                        <th>Overhead</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost-Based</td>
                        <td>$/1K tokens for input + output</td>
                        <td>Batch jobs, summarization, non-latency-sensitive tasks</td>
                        <td style={{ color: '#10b981' }}>&lt;1ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency-Based</td>
                        <td>Rolling p50/p99 per provider</td>
                        <td>Real-time chat, user-facing autocomplete, streaming UIs</td>
                        <td style={{ color: '#10b981' }}>&lt;1ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Capability-Based</td>
                        <td>Model feature matrix (vision, tools, JSON mode)</td>
                        <td>Requests requiring specific features like tool use or image input</td>
                        <td style={{ color: '#10b981' }}>&lt;1ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Load-Based</td>
                        <td>Current request count / rate limit ceiling</td>
                        <td>Spreading load across providers to avoid hitting rate limits</td>
                        <td style={{ color: '#f59e0b' }}>~2ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality-Based</td>
                        <td>Benchmark scores, user feedback ratings</td>
                        <td>High-stakes tasks (legal, medical, code generation)</td>
                        <td style={{ color: '#10b981' }}>&lt;1ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Composite (Weighted)</td>
                        <td>Weighted score across all dimensions</td>
                        <td>Default strategy — balances all factors per tenant config</td>
                        <td style={{ color: '#f59e0b' }}>~3ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Composite Routing Algorithm
                </h3>
                <p>
                  The default routing strategy computes a weighted score for each eligible provider/model pair.
                  The weights are configurable per tenant:
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Routing Score Computation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`score(provider, model) =
    w_cost    * normalize(cost_per_token[model])        // Lower is better
  + w_latency * normalize(p50_latency[provider][model]) // Lower is better
  + w_quality * normalize(quality_score[model])          // Higher is better
  + w_load    * normalize(available_capacity[provider])  // Higher is better
  + w_health  * circuit_breaker_score[provider]          // 0 if open, 1 if closed

Constraints:
  - Filter out providers where circuit_breaker = OPEN
  - Filter out models missing required capabilities
  - Filter out providers exceeding tenant's rate limit
  - Select provider with HIGHEST composite score

Default weights: cost=0.3, latency=0.25, quality=0.25, load=0.1, health=0.1
Latency-optimized: cost=0.1, latency=0.5, quality=0.2, load=0.1, health=0.1
Cost-optimized:    cost=0.5, latency=0.1, quality=0.2, load=0.1, health=0.1`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Provider Health Tracking
                </h3>
                <p>
                  The routing engine maintains real-time health metrics for every provider in{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip>. These are updated on every response:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Update Frequency</th>
                        <th>Storage</th>
                        <th>Used By</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>p50/p95/p99 Latency</td>
                        <td>Every response (sliding 5min window)</td>
                        <td>Redis sorted set</td>
                        <td>Latency-based routing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Error Rate</td>
                        <td>Every response (sliding 1min window)</td>
                        <td>Redis counter</td>
                        <td>Circuit breaker</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Current RPS</td>
                        <td>Every request</td>
                        <td>Redis counter with TTL</td>
                        <td>Load-based routing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rate Limit Remaining</td>
                        <td>From provider response headers</td>
                        <td>Redis key</td>
                        <td>Load-based routing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time to First Token (TTFT)</td>
                        <td>Every streaming response</td>
                        <td>Redis sorted set</td>
                        <td>Latency routing for streaming</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Model Capability Matrix
                </h3>
                <p>
                  Not all models support all features. The router must filter candidates based on request
                  requirements before scoring:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Capability</th>
                        <th>GPT-4o</th>
                        <th>Claude 4 Sonnet</th>
                        <th>Gemini 2.5 Pro</th>
                        <th>Llama 3 70B</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool/Function Calling</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#f59e0b' }}>Limited</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vision (Image Input)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>JSON Mode</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context Window</td>
                        <td>128K</td>
                        <td>200K</td>
                        <td>1M+</td>
                        <td>128K</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost ($/1M input tokens)</td>
                        <td>$2.50</td>
                        <td>$3.00</td>
                        <td>$1.25</td>
                        <td>$0.20 (self-hosted)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Depth Point</strong>
                    When explaining routing, do not just list strategies. Walk through a concrete example:
                    "A user sends a request requiring tool calling with a cost-optimized policy. The router
                    first filters to models supporting tools (eliminates basic Llama). Then it scores the
                    remaining three by cost, picking Gemini at $1.25/M tokens. But if Gemini's circuit
                    breaker is open, it falls back to GPT-4o at $2.50/M tokens." This shows you understand
                    the actual decision flow, not just the theory.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FALLBACK & RETRY ============ */}
          <section id="fallback-retry">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Fallback &amp; Retry Strategies
                </h2>
                <p>
                  LLM provider reliability is a genuine concern. OpenAI, Anthropic, and Google have all
                  experienced significant outages. The gateway must handle failures transparently so that
                  client applications never see a provider outage — they see slightly different latency
                  or cost, but never an error.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Circuit Breaker Pattern
                </h3>
                <p>
                  Each provider has an independent circuit breaker with three states:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Behavior</th>
                        <th>Transition Condition</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>CLOSED (Healthy)</td>
                        <td>All requests routed normally. Error count tracked.</td>
                        <td>Error rate exceeds 50% over 30-second window → OPEN</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>OPEN (Broken)</td>
                        <td>No requests sent to provider. All traffic rerouted to fallback.</td>
                        <td>After 30-second cooldown → HALF-OPEN</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>HALF-OPEN (Testing)</td>
                        <td>Send 5% of traffic as canary. Monitor success rate.</td>
                        <td>If canary success rate exceeds 90% over 10 requests → CLOSED. If below 50% → OPEN.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  Circuit breaker state is stored in <TechTooltip techId="redis">Redis</TechTooltip> with TTL,
                  ensuring all gateway instances share the same view of provider health. The state key follows
                  the pattern: <code>cb:provider:model → CLOSED|OPEN|HALF_OPEN</code>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Fallback Chain Configuration
                </h3>
                <p>
                  Each tenant configures a fallback chain — an ordered list of provider/model pairs to try when
                  the primary fails. The gateway traverses this chain until a request succeeds or the chain is
                  exhausted:
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Fallback Chain Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "routing_policy": "cost_optimized",
  "fallback_chain": [
    { "provider": "anthropic", "model": "claude-4-sonnet", "priority": 1 },
    { "provider": "openai",    "model": "gpt-4o",          "priority": 2 },
    { "provider": "google",    "model": "gemini-2.5-pro",  "priority": 3 },
    { "provider": "self",      "model": "llama-3-70b",     "priority": 4 }
  ],
  "retry_policy": {
    "max_retries": 2,
    "backoff": "exponential",
    "initial_delay_ms": 100,
    "max_delay_ms": 2000,
    "retryable_errors": [429, 500, 502, 503, 529]
  },
  "timeout_ms": 30000,
  "failover_time_target_ms": 100
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Retry Strategies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Description</th>
                        <th>When to Use</th>
                        <th>Failover Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Same-Provider Retry</td>
                        <td>Retry the same provider with exponential backoff (100ms, 200ms, 400ms)</td>
                        <td>Transient errors (429 rate limit, 502 gateway timeout)</td>
                        <td style={{ color: '#f59e0b' }}>100-700ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Provider Failover</td>
                        <td>Immediately send to next provider in fallback chain (no retry on original)</td>
                        <td>Persistent errors (500, 503 service down)</td>
                        <td style={{ color: '#10b981' }}>&lt;50ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hedged Requests</td>
                        <td>Send to primary AND backup simultaneously, return fastest response</td>
                        <td>Latency-critical paths where cost is secondary</td>
                        <td style={{ color: '#10b981' }}>0ms (parallel)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timeout-Triggered Failover</td>
                        <td>If primary does not respond within N ms, fire backup while waiting</td>
                        <td>Provider is slow but not erroring (degraded performance)</td>
                        <td style={{ color: '#f59e0b' }}>N ms (configurable)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Hedged Requests: Use with Caution</strong>
                    <br />
                    Hedged requests double your API cost and token consumption. They should only be enabled
                    for latency-critical paths where the cost of a slow response (user abandonment, SLA
                    violation) exceeds the cost of the extra API call. Most production gateways use hedging
                    for less than 5% of traffic — typically for real-time conversational AI where TTFT
                    (Time to First Token) directly impacts user experience.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Provider SLA Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Provider</th>
                        <th>Published SLA</th>
                        <th>Observed Uptime (2024)</th>
                        <th>Avg Incident Duration</th>
                        <th>Common Failure Modes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OpenAI</td>
                        <td>99.9%</td>
                        <td style={{ color: '#f59e0b' }}>~99.7%</td>
                        <td>45 min avg</td>
                        <td>Rate limit spikes, 500 errors, capacity limits</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Anthropic</td>
                        <td>99.9%</td>
                        <td style={{ color: '#10b981' }}>~99.85%</td>
                        <td>30 min avg</td>
                        <td>Overloaded errors (529), rate limits</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Google Vertex</td>
                        <td>99.95%</td>
                        <td style={{ color: '#10b981' }}>~99.9%</td>
                        <td>20 min avg</td>
                        <td>Regional outages, quota exhaustion</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Self-Hosted (vLLM)</td>
                        <td>Depends on infra</td>
                        <td style={{ color: '#f59e0b' }}>~99.5% (typical)</td>
                        <td>Variable</td>
                        <td>GPU OOM, node failures, scaling delays</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Compound Availability</strong>
                    <br />
                    With three independent providers at 99.9% each, the probability that ALL are down
                    simultaneously is 0.001^3 = 0.000000001 (one in a billion). In practice, failures
                    are not perfectly independent (e.g., shared infrastructure), but multi-provider
                    failover still achieves effective 99.999% availability — far exceeding any single
                    provider's SLA.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RATE LIMITING & QUOTAS ============ */}
          <section id="rate-limiting">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚦</span>
                  Rate Limiting &amp; Quota Management
                </h2>
                <p>
                  The gateway must enforce two layers of rate limiting simultaneously: <strong>tenant-facing
                  quotas</strong> (how much each customer can consume) and <strong>provider-facing limits</strong>{' '}
                  (how much each upstream provider allows). These are fundamentally different constraints that
                  interact in complex ways.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Tenant-Facing Rate Limits
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Limit Type</th>
                        <th>Granularity</th>
                        <th>Implementation</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Requests per Second</td>
                        <td>Per API key</td>
                        <td>Sliding window counter in Redis</td>
                        <td>100 RPS for Enterprise tier</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tokens per Minute</td>
                        <td>Per API key</td>
                        <td>Token counter with 60s TTL in Redis</td>
                        <td>1M tokens/min for Enterprise</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Token Budget</td>
                        <td>Per tenant / team / app</td>
                        <td>Counter reset at midnight UTC</td>
                        <td>50M tokens/day per team</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monthly Spend Cap</td>
                        <td>Per tenant</td>
                        <td>Running cost total in Redis + PG</td>
                        <td>$10K/month hard cap</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Requests</td>
                        <td>Per API key</td>
                        <td>Semaphore counter in Redis</td>
                        <td>50 concurrent for Enterprise</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Token-Based Rate Limiting
                </h3>
                <p>
                  Traditional API rate limiting counts requests. AI gateway rate limiting must also count
                  <strong> tokens</strong>, because a single request can cost anywhere from 10 tokens to 200K tokens.
                  Ten requests with 100K token inputs consume 1000x more resources than ten requests with
                  100 token inputs.
                </p>
                <p>
                  The challenge: <strong>input tokens are known before routing</strong> (we can count them from
                  the request body using a fast tokenizer), but <strong>output tokens are only known after
                  the response completes</strong>. We solve this with a two-phase approach:
                </p>
                <ul className="inline-list">
                  <li><strong>Pre-flight check:</strong> Count input tokens + estimated max_tokens. Reserve this amount against the quota. If reservation would exceed quota, reject with 429.</li>
                  <li><strong>Post-completion adjustment:</strong> After the response completes, adjust the reservation to actual tokens consumed. Release the difference back to the quota.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Provider-Facing Rate Limit Awareness
                </h3>
                <p>
                  The gateway must also track and respect each provider's rate limits. Most providers return
                  rate limit headers in responses:
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Provider Rate Limit Headers</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// OpenAI rate limit headers
x-ratelimit-limit-requests: 10000
x-ratelimit-limit-tokens: 2000000
x-ratelimit-remaining-requests: 9876
x-ratelimit-remaining-tokens: 1850234
x-ratelimit-reset-requests: 6ms
x-ratelimit-reset-tokens: 120ms

// Gateway stores these in Redis per provider
SET provider:openai:gpt-4o:remaining_rpm 9876 EX 60
SET provider:openai:gpt-4o:remaining_tpm 1850234 EX 60`}</pre>
                  </div>
                </div>
                <p style={{ marginTop: 16 }}>
                  The router uses these values to avoid sending requests to providers approaching their limits.
                  When a provider has less than 10% of its rate limit remaining, the router deprioritizes it
                  and prefers alternatives. This prevents 429 responses from providers, which would waste
                  latency budget on a failed attempt.
                </p>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Distributed Rate Limiting at Scale</strong>
                    <br />
                    With multiple gateway instances behind a load balancer, rate limit counters must be
                    shared. We use <TechTooltip techId="redis">Redis</TechTooltip> with Lua scripts for
                    atomic increment-and-check operations. A single Redis EVAL call performs the sliding
                    window check in ~0.2ms. At 50K RPS, this adds negligible overhead. The alternative
                    — local in-memory counters with periodic sync — has an inherent inaccuracy window that
                    could allow 2-3x burst over the limit during sync intervals.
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
                  <span className="content-section__title-icon">🧊</span>
                  Semantic Caching Layer
                </h2>
                <p>
                  Exact-match caching (hash the prompt, return cached response if hash matches) works but has
                  low hit rates — typically 5-10%. Users rarely send the exact same prompt twice, but they
                  frequently send <strong>semantically equivalent</strong> prompts. "Explain quantum computing"
                  and "What is quantum computing?" are different strings but should return the same cached
                  response. Semantic caching exploits this to achieve <strong>25-40% cache hit rates</strong>,
                  saving substantial API costs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Two-Tier Cache Architecture
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Method</th>
                        <th>Hit Rate</th>
                        <th>Latency</th>
                        <th>Storage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L1: Exact Match</td>
                        <td>SHA-256 hash of (model + messages + temperature)</td>
                        <td>5-10%</td>
                        <td style={{ color: '#10b981' }}>&lt;0.5ms</td>
                        <td>Redis hash map</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L2: Semantic Match</td>
                        <td>Embedding vector + cosine similarity (threshold 0.95+)</td>
                        <td>20-35% additional</td>
                        <td style={{ color: '#f59e0b' }}>3-8ms</td>
                        <td>Redis + Vector index (HNSW)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Semantic Cache Flow
                </h3>
                <p>
                  When a request arrives, the cache is checked in order. The key insight is that L1 (exact match)
                  is nearly free, while L2 (semantic) has a cost — the embedding computation. We only invoke L2
                  if L1 misses:
                </p>
                <ul className="inline-list">
                  <li><strong>Step 1 — L1 Check:</strong> Hash the request (model + messages + params). Look up in Redis. If hit, return immediately. Cost: ~0.3ms.</li>
                  <li><strong>Step 2 — L2 Check:</strong> Compute embedding of the user's prompt using a lightweight model (e.g., text-embedding-3-small at 0.3ms). Query the vector index for nearest neighbor with cosine similarity above 0.95. If hit, return cached response. Cost: ~5ms total.</li>
                  <li><strong>Step 3 — Cache Miss:</strong> Route to LLM provider. On response, store both the hash (L1) and the embedding (L2) for future lookups.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Cache Key Design
                </h3>
                <p>
                  The cache key must include all parameters that affect the output. Two identical prompts with
                  different temperatures should not share a cache entry:
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Cache Key Composition</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// L1 (Exact Match) Key:
cache_key = SHA256(
  model + "|" +
  JSON.stringify(messages) + "|" +
  temperature + "|" +
  top_p + "|" +
  JSON.stringify(tools) + "|" +
  response_format
)

// L2 (Semantic Match) Vector:
embedding = embed(
  last_user_message,           // Only embed the user query
  context_hash: SHA256(system_prompt + tool_schema)  // Context as metadata filter
)

// Cache entry stored as:
{
  key: cache_key,
  embedding: float32[1536],
  response: compressed_response_bytes,
  model: "claude-4-sonnet",
  created_at: timestamp,
  ttl: 3600,                   // 1 hour default
  hit_count: 0,
  token_cost_saved: 0
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Cache Invalidation
                </h3>
                <p>
                  Cache invalidation for AI responses is nuanced because LLM outputs are non-deterministic.
                  Even the same prompt can produce different outputs on different calls. Our strategy:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Invalidation Trigger</th>
                        <th>Strategy</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TTL Expiry</td>
                        <td>Default 1 hour, configurable per tenant (1 min to 24 hours)</td>
                        <td>LLM knowledge is static within a model version. Short TTL wastes cache; long TTL risks stale responses for time-sensitive queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Version Change</td>
                        <td>Purge all cache entries for that model when provider updates it</td>
                        <td>A model update may change output quality, format, or behavior. Stale cache could return inferior results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Temperature &gt; 0</td>
                        <td>Cache with shorter TTL (5 min) or skip caching entirely for high temperature</td>
                        <td>High temperature requests expect variety. Caching defeats the purpose of temperature-based randomness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tenant Manual Purge</td>
                        <td>API endpoint to flush cache by key prefix, model, or full tenant</td>
                        <td>Tenants may update their system prompts or tools and need fresh responses.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LRU Eviction</td>
                        <td>Evict least-recently-used entries when cache reaches 80% capacity</td>
                        <td>Prevents memory pressure while keeping the most valuable entries.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Cache Hit Rate Economics</strong>
                    <br />
                    At 100M requests/day with an average cost of $0.01 per request, a 30% semantic cache
                    hit rate saves 30M requests x $0.01 = <strong>$300K/day</strong> in API costs.
                    The embedding computation for L2 cache checks costs approximately $0.02/1M tokens x
                    100M checks = ~$2K/day. The ROI is 150:1. Even a 10% hit rate yields 50:1 ROI.
                    This is why semantic caching is the single most valuable feature of an AI gateway.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COST OPTIMIZATION & ANALYTICS ============ */}
          <section id="cost-optimization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Cost Optimization &amp; Analytics
                </h2>
                <p>
                  AI inference is expensive. At enterprise scale, LLM API costs can reach $500K-$2M per day.
                  The gateway provides complete cost visibility and active optimization through token tracking,
                  model comparison, budget enforcement, and intelligent routing to cheaper alternatives when
                  quality permits.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Token Tracking & Cost Attribution
                </h3>
                <p>
                  Every request passing through the gateway is metered with precise token counts and cost
                  calculations. The metering pipeline runs asynchronously to avoid adding latency:
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Cost Attribution Event (Kafka)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "event_type": "request_completed",
  "request_id": "gw-req-abc123",
  "timestamp": "2026-02-16T14:23:45Z",
  "tenant_id": "tenant-456",
  "team": "engineering",
  "application": "chatbot-v2",
  "api_key_id": "key-789",
  "provider": "anthropic",
  "model": "claude-4-sonnet",
  "tokens": {
    "input": 1250,
    "output": 487,
    "total": 1737,
    "cached_input": 0
  },
  "cost": {
    "input_cost_usd": 0.00375,
    "output_cost_usd": 0.00731,
    "total_cost_usd": 0.01106,
    "cache_savings_usd": 0.0
  },
  "latency": {
    "routing_ms": 3.1,
    "ttft_ms": 245,
    "total_ms": 1847,
    "provider_ms": 1843
  },
  "routing_decision": {
    "strategy": "cost_optimized",
    "candidates_evaluated": 4,
    "fallback_used": false,
    "cache_hit": false
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Cost Savings Mechanisms
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mechanism</th>
                        <th>Typical Savings</th>
                        <th>How It Works</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Caching</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>25-40%</td>
                        <td>Serve similar prompts from cache without calling the provider</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost-Based Routing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>15-30%</td>
                        <td>Route to cheaper models (Gemini Flash, self-hosted Llama) when quality is acceptable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prompt Compression</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>10-20%</td>
                        <td>Remove redundant whitespace, optimize system prompts, truncate irrelevant context</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Downgrading</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>30-60%</td>
                        <td>For simple tasks (classification, extraction), route to smaller models automatically</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Aggregation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>5-15%</td>
                        <td>Aggregate similar requests into batch API calls where latency permits</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Budget Enforcement
                </h3>
                <p>
                  The gateway enforces hard and soft budget limits at multiple levels to prevent cost overruns:
                </p>
                <ul className="inline-list">
                  <li><strong>Soft limit (80% of budget):</strong> Trigger webhook alert to the tenant's configured endpoint. Log a warning. Continue serving requests but flag them.</li>
                  <li><strong>Hard limit (100% of budget):</strong> Reject new requests with 429 status and a clear error message indicating budget exhaustion. Stream in-progress requests are allowed to complete.</li>
                  <li><strong>Emergency limit (110% of budget, grace):</strong> The 10% grace buffer handles requests that were approved before the limit was reached but completed after. Without this, in-flight requests at the exact boundary would be killed mid-stream.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Model Cost Comparison Dashboard
                </h3>
                <p>
                  The analytics engine generates real-time dashboards stored in{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> and visualized through{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip>:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Input $/1M tokens</th>
                        <th>Output $/1M tokens</th>
                        <th>Avg Latency (p50)</th>
                        <th>Quality Score</th>
                        <th>Cost Efficiency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPT-4o</td>
                        <td>$2.50</td>
                        <td>$10.00</td>
                        <td>800ms</td>
                        <td>92/100</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Claude 4 Sonnet</td>
                        <td>$3.00</td>
                        <td>$15.00</td>
                        <td>600ms</td>
                        <td>95/100</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gemini 2.5 Flash</td>
                        <td>$0.15</td>
                        <td>$0.60</td>
                        <td>300ms</td>
                        <td>85/100</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Excellent</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Llama 3 70B (self-hosted)</td>
                        <td>$0.20</td>
                        <td>$0.20</td>
                        <td>250ms</td>
                        <td>82/100</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Excellent</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPT-4o-mini</td>
                        <td>$0.15</td>
                        <td>$0.60</td>
                        <td>400ms</td>
                        <td>80/100</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Excellent</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Aggregate Cost Savings from Gateway</strong>
                    <br />
                    A well-tuned AI gateway achieves <strong>40-60% total cost reduction</strong> compared to
                    direct provider access. Breakdown: semantic caching (25-35%), cost-based routing to
                    cheaper models (10-15%), prompt optimization (5-10%). For an enterprise spending $1M/month
                    on LLM APIs, this translates to $400K-$600K/month in savings — easily justifying the
                    engineering investment in the gateway.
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
                  <span className="content-section__title-icon">📡</span>
                  API Design
                </h2>
                <p>
                  The gateway exposes a REST API that is intentionally OpenAI-compatible for the core
                  endpoints. This allows existing applications to switch to the gateway by changing only the
                  base URL. Additional gateway-specific endpoints handle configuration, analytics, and
                  administration. All endpoints require API key authentication via the{' '}
                  <code>Authorization: Bearer</code> header.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  Core Endpoints (OpenAI-Compatible)
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Endpoint</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/chat/completions</code></td>
                        <td>Chat completion (streaming + non-streaming). Core endpoint.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/embeddings</code></td>
                        <td>Generate text embeddings. Routes to embedding-capable providers.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/completions</code></td>
                        <td>Legacy text completion (non-chat format).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/models</code></td>
                        <td>List all available models across all configured providers.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  Gateway Management Endpoints
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Endpoint</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/gateway/v1/analytics/usage</code></td>
                        <td>Token usage and cost breakdown by model, provider, team, time range.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/gateway/v1/analytics/latency</code></td>
                        <td>Latency percentiles per provider/model with time series data.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/gateway/v1/cache/purge</code></td>
                        <td>Purge cache entries by key prefix, model, or full tenant flush.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/gateway/v1/config/routing</code></td>
                        <td>Update routing policy, fallback chain, and weight configuration.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/gateway/v1/config/budget</code></td>
                        <td>Set or update budget limits (daily, monthly) for a tenant or team.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/gateway/v1/providers/health</code></td>
                        <td>Real-time health status and circuit breaker state per provider.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/gateway/v1/requests/:id</code></td>
                        <td>Retrieve full request/response log by gateway request ID.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  Gateway-Specific Request Headers
                </h3>
                <p>
                  In addition to the standard OpenAI-compatible request body, the gateway accepts optional
                  headers that control routing behavior:
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Gateway Request Headers</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`POST /v1/chat/completions HTTP/1.1
Authorization: Bearer gw-key-abc123
Content-Type: application/json

// Optional gateway-specific headers:
X-Gateway-Routing: cost_optimized       // Override routing strategy
X-Gateway-Provider: anthropic            // Force specific provider
X-Gateway-Cache: skip                    // Skip cache for this request
X-Gateway-Fallback: true                 // Enable cross-provider fallback
X-Gateway-Budget-Tag: team:engineering   // Cost attribution tag
X-Gateway-Timeout: 15000                 // Custom timeout in ms
X-Gateway-Trace-Id: trace-xyz789        // Correlation ID for distributed tracing`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>API Versioning Strategy</strong>
                    <br />
                    The <code>/v1/</code> prefix for OpenAI-compatible endpoints mirrors OpenAI's own
                    versioning. Gateway-specific endpoints use <code>/gateway/v1/</code> to avoid namespace
                    collisions. This separation means the gateway can track OpenAI API version changes
                    independently from its own API evolution.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SCALING & PERFORMANCE ============ */}
          <section id="scaling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Scaling &amp; Performance
                </h2>
                <p>
                  The gateway must handle 50K+ RPS with sub-10ms overhead while maintaining hundreds of
                  thousands of concurrent streaming connections. Here is how each layer scales.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Gateway Node Scaling
                </h3>
                <p>
                  Each gateway node is stateless and runs on <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                  with horizontal pod autoscaling:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Single Node Capacity</th>
                        <th>Cluster at 50K RPS</th>
                        <th>Autoscaling Trigger</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Requests/sec</td>
                        <td>5,000 RPS</td>
                        <td>12-15 nodes</td>
                        <td>CPU &gt; 60% or RPS &gt; 4000/node</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Connections</td>
                        <td>50,000</td>
                        <td>Covered by above</td>
                        <td>Open connections &gt; 40K/node</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory</td>
                        <td>2GB per node</td>
                        <td>24-30GB total</td>
                        <td>Memory &gt; 75%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Routing Latency</td>
                        <td>&lt;5ms p99</td>
                        <td>&lt;8ms p99 (cross-node)</td>
                        <td>N/A (latency, not scaling)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Redis Cluster Scaling
                </h3>
                <p>
                  <TechTooltip techId="redis">Redis</TechTooltip> holds all hot-path state. At our scale:
                </p>
                <ul className="inline-list">
                  <li><strong>Rate limit counters:</strong> 500 tenants x 5 limit types = 2,500 keys. Each key is 64 bytes. Total: ~160KB. Trivial.</li>
                  <li><strong>Circuit breaker state:</strong> 15 providers x 100 models = 1,500 keys. Total: ~100KB.</li>
                  <li><strong>Provider health metrics:</strong> 15 providers x 100 models x 5 metrics = 7,500 keys. Total: ~500KB.</li>
                  <li><strong>Semantic cache embeddings:</strong> 10M cached entries x 6KB (1536-dim float32 + metadata) = ~60GB. This is the dominant consumer and requires Redis Cluster with 3-5 shards.</li>
                  <li><strong>Exact cache entries:</strong> 10M entries x 2KB average response = ~20GB. Stored separately from embeddings with shorter TTL.</li>
                </ul>
                <p style={{ marginTop: 16 }}>
                  Total Redis footprint: approximately <strong>80GB across a 3-5 node cluster</strong>. With
                  Redis Cluster providing automatic sharding and replication, this is well within normal
                  operational parameters.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Streaming Connection Management
                </h3>
                <p>
                  Streaming (SSE) is the dominant access pattern for LLM calls. Each streaming request holds
                  an HTTP connection open for 5-30 seconds. At peak:
                </p>
                <ul className="inline-list">
                  <li><strong>Inbound connections:</strong> 50K RPS x 15s avg = 750K concurrent connections from clients.</li>
                  <li><strong>Outbound connections:</strong> Same 750K connections to upstream providers (minus cache hits).</li>
                  <li><strong>Connection pooling:</strong> HTTP/2 multiplexing to providers reduces outbound to ~10K actual TCP connections per provider.</li>
                  <li><strong>Backpressure:</strong> If a client disconnects mid-stream, the gateway cancels the upstream request to avoid wasted tokens and cost.</li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Critical: Client Disconnect Handling</strong>
                    <br />
                    When a client closes the connection during a streaming response, the gateway must
                    immediately cancel the upstream provider request. Without this, a user who refreshes
                    their browser during a streaming response would still incur the full token cost of
                    the complete response. At scale, this "orphaned stream" problem can waste 5-10% of
                    total API spend. Implement this via upstream request cancellation triggered by client
                    TCP FIN/RST detection.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Region Deployment
                </h3>
                <p>
                  For global enterprises, the gateway should be deployed across multiple regions to minimize
                  latency to both clients and providers:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Region</th>
                        <th>Purpose</th>
                        <th>Provider Proximity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>US-East (Virginia)</td>
                        <td>Primary for North American clients</td>
                        <td>OpenAI, Anthropic, AWS Bedrock (all US-East hosted)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>EU-West (Frankfurt)</td>
                        <td>GDPR compliance, European clients</td>
                        <td>Azure OpenAI EU, Google EU, self-hosted EU</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AP-Southeast (Singapore)</td>
                        <td>Asia-Pacific clients</td>
                        <td>Google Asia, self-hosted AP</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Performance Budget Breakdown</strong>
                    <br />
                    The 10ms overhead budget breaks down as follows: Auth/API key validation: ~0.5ms
                    (Redis lookup). Rate limit check: ~0.5ms (Redis EVAL). L1 cache check: ~0.3ms
                    (Redis GET). L2 semantic cache: ~5ms (embedding + vector search). Routing decision:
                    ~2ms (score computation). Request translation: ~0.5ms (in-memory). Total: ~8.8ms p50.
                    The remaining 1.2ms provides headroom for p99 spikes.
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
                  Bottlenecks &amp; Mitigations
                </h2>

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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic cache embedding computation</td>
                        <td>Adds 3-5ms per request for L2 cache check</td>
                        <td>Use lightweight embedding model (text-embedding-3-small). Skip L2 for requests with temperature &gt; 0.8 or known unique prompts. Batch embed where possible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis cluster becomes single point of failure</td>
                        <td>All routing, rate limiting, and caching depends on Redis</td>
                        <td>Redis Sentinel for automatic failover. Local in-memory fallback cache (1-second staleness window) if Redis is unreachable. Circuit breaker on Redis itself — if down, gateway degrades to round-robin routing with no caching.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Provider rate limit exhaustion</td>
                        <td>Requests queued or rejected when provider limits hit</td>
                        <td>Proactive rate limit tracking from response headers. Route away from providers below 10% remaining capacity. Token reservation system to prevent burst overcommit.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascading failures during provider outage</td>
                        <td>All traffic shifts to backup providers, overwhelming them</td>
                        <td>Gradual traffic shift (ramp from 5% to 100% over 30s). Per-provider request queues with bounded depth. Adaptive rate limiting that reduces total throughput during degraded state rather than overwhelming the surviving providers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Log volume overwhelming Kafka</td>
                        <td>2TB/day of request/response logs can cause Kafka lag</td>
                        <td>Log sampling (full logs for 10% of requests, metadata-only for 90%). Compress response bodies before writing to <TechTooltip techId="kafka">Kafka</TechTooltip>. Tiered retention: 24h in Kafka, then <TechTooltip techId="s3">S3</TechTooltip>.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stale semantic cache returning wrong answers</td>
                        <td>Cache returns semantically similar but contextually inappropriate responses</td>
                        <td>High similarity threshold (0.95+). Include system prompt hash in cache key metadata filter. Per-tenant cache isolation. Short TTL for non-deterministic requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming proxy memory pressure</td>
                        <td>750K concurrent streams each buffering response chunks</td>
                        <td>Zero-copy proxying — forward chunks as they arrive without full buffering. Use event-loop architecture (Node.js/Go) not thread-per-request. Backpressure signaling to providers.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Graceful Degradation Hierarchy</strong>
                    <br />
                    When systems fail, the gateway degrades gracefully in order: (1) Semantic cache
                    unavailable → fall back to exact-match only. (2) Redis unavailable → fall back to
                    local in-memory state with round-robin routing. (3) Primary provider down → failover
                    to next in chain. (4) All providers down → return cached responses regardless of TTL
                    (stale is better than nothing). (5) Gateway node itself → load balancer removes it,
                    traffic shifts to remaining nodes. The system never returns a 500 unless literally
                    all gateway nodes are down simultaneously.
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
                  Trade-offs &amp; Decisions
                </h2>
                <p>
                  Every architecture involves trade-offs. Documenting them explicitly shows maturity and
                  helps future engineers understand why specific decisions were made.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Decision 1: Centralized Gateway vs. Sidecar Pattern
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Centralized Gateway (chosen)</td>
                        <td>Single point for config, analytics, caching. Easier to update routing logic. Shared cache benefits all tenants.</td>
                        <td>Additional network hop. Single point of failure (mitigated by HA). Potential bottleneck at extreme scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sidecar / SDK</td>
                        <td>No network hop. Each app makes direct provider calls. Eliminates gateway as bottleneck.</td>
                        <td>No shared cache (massive cost increase). Every app team must manage routing, failover, and config. No centralized analytics.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The centralized gateway wins because the shared semantic cache alone
                  justifies the architecture. A sidecar pattern means each application maintains its own cache,
                  dramatically reducing hit rates. The ~5ms additional latency of the gateway hop is negligible
                  against 600-5000ms LLM inference times.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Decision 2: OpenAI-Compatible API vs. Custom API
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>OpenAI-Compatible (chosen)</td>
                        <td>Zero migration cost for OpenAI users. Works with existing SDKs. De facto industry standard.</td>
                        <td>Constrained by OpenAI's API design choices. Cannot expose all provider-specific features natively.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom Unified API</td>
                        <td>Optimal abstraction. Can design the ideal interface. Expose all features cleanly.</td>
                        <td>Requires every client to learn a new API. Migration friction. Must maintain SDK for every language.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> Adoption speed trumps API purity. The OpenAI format is understood by
                  millions of developers. By being compatible, we reduce the adoption barrier to a one-line
                  config change (base URL). Provider-specific features are exposed via custom headers, not a
                  different API contract.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Decision 3: Exact-Only Cache vs. Semantic Cache
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Two-Tier (Exact + Semantic, chosen)</td>
                        <td>25-40% cache hit rate. Massive cost savings. L1 adds zero overhead; L2 only activates on L1 miss.</td>
                        <td>Embedding computation adds 3-5ms latency. Risk of false positive matches. Additional infrastructure (vector index).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exact-Only</td>
                        <td>Simple implementation. Zero risk of wrong cache matches. Sub-1ms always.</td>
                        <td>5-10% hit rate only. Misses the primary cost saving opportunity of the gateway.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The economic argument is overwhelming. At $500K/day in API costs,
                  the difference between 10% and 35% cache hit rate is $125K/day in savings. The 5ms latency
                  overhead and the engineering complexity of the vector index are easily justified. A high
                  similarity threshold (0.95+) keeps false positive rates below 0.1%.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Decision 4: Synchronous Routing vs. Async Queue-Based
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Synchronous Proxy (chosen)</td>
                        <td>Immediate response. Supports streaming. Simple client integration. Standard HTTP semantics.</td>
                        <td>Gateway holds connections open for duration of LLM call. Requires high connection capacity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async Queue (submit → poll/webhook)</td>
                        <td>Decouples client from provider latency. Better for batch processing. Gateway releases connections immediately.</td>
                        <td>Does not support streaming UX. Adds polling overhead. Poor fit for real-time chat interfaces.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> 80%+ of LLM calls are user-facing and require streaming. Users
                  expect to see tokens appear in real-time. An async queue model breaks this UX. The
                  synchronous proxy approach is chosen as the default, with an optional async/batch mode
                  for non-interactive workloads (fine-tuning jobs, batch evaluations).
                </p>

                <div className="note note--info" style={{ marginTop: 24 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>CAP Theorem Application</strong>
                    <br />
                    The AI gateway is an <strong>AP system</strong>. We prioritize availability (never reject
                    a request if any provider is up) and partition tolerance (function during network splits
                    between gateway regions or between gateway and Redis). Consistency is relaxed: a rate
                    limit counter might be slightly stale during a Redis hiccup (allowing a brief burst above
                    the limit), and a cache entry might be served from one region before it is replicated to
                    another. This is acceptable because: (a) a brief rate limit overshoot costs pennies, and
                    (b) a stale cache response is still a valid LLM response — just possibly not the freshest.
                    Blocking all requests to achieve perfect consistency is never acceptable in a gateway.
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
                  <li><span>1.</span>"Building an AI Gateway" - Portkey Engineering Blog — Production AI gateway architecture patterns</li>
                  <li><span>2.</span>"LiteLLM: Universal LLM API" - BerriAI Documentation — Open-source provider abstraction and routing</li>
                  <li><span>3.</span>"Cloudflare AI Gateway" - Cloudflare Blog — Edge-deployed AI gateway with caching and analytics</li>
                  <li><span>4.</span>"Semantic Caching for LLM Applications" - GPTCache (Zilliz) — Embedding-based cache implementation details</li>
                  <li><span>5.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 4, 8, 9 on encoding, distributed systems, and consistency</li>
                  <li><span>6.</span>"The Circuit Breaker Pattern" - Michael Nygard, "Release It!" — Fault tolerance patterns for distributed services</li>
                  <li><span>7.</span>"Rate Limiting at Scale" - Stripe Engineering Blog — Sliding window and token bucket algorithms</li>
                  <li><span>8.</span>"Building Microservices" by Sam Newman (O'Reilly) — API gateway and service mesh patterns</li>
                  <li><span>9.</span>"Vector Search at Scale" - Pinecone Engineering — HNSW indexing for approximate nearest neighbor search</li>
                  <li><span>10.</span>"OpenAI API Reference" - OpenAI Documentation — De facto standard API contract for LLM services</li>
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
                    { id: 'nginx', name: 'Nginx', icon: '🌐' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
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

export default AIGatewayRouter;
