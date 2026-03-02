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
  { id: 'agent-architecture', label: 'Agent Architecture & Planning' },
  { id: 'tool-framework', label: 'Tool Use & Function Calling' },
  { id: 'memory-systems', label: 'Memory Systems' },
  { id: 'orchestration-patterns', label: 'Orchestration Patterns' },
  { id: 'human-in-the-loop', label: 'Human-in-the-Loop & Safety' },
  { id: 'multi-agent', label: 'Multi-Agent Communication' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling & Performance' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AIAgentOrchestration() {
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
            <h1 className="problem-detail__title">Design an AI Agent Orchestration Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #18</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">OpenAI, Anthropic, Google, Microsoft, LangChain</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">Distributed Systems</span>
              <span className="tag tag--database">AI Architecture</span>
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
                    <span className="summary-box__item-value">Design a platform that orchestrates autonomous AI agents to accomplish complex, multi-step tasks</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ daily tasks, 50K concurrent agent executions, 500M+ LLM calls per day</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Agent planning reliability, tool orchestration, memory management, safety guardrails, multi-agent coordination</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">LLM APIs, Redis, Kafka, PostgreSQL, Kubernetes, gRPC, Vector DBs, Prometheus</span>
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
                  An AI Agent Orchestration Platform is a system that enables autonomous AI agents to decompose
                  complex user requests into executable plans, invoke external tools, maintain conversational
                  memory, and coordinate with other agents to produce reliable results. Unlike simple
                  prompt-response chatbots, agent systems take <strong>actions in the real world</strong> — they
                  write code, query databases, call APIs, browse the web, and make decisions that affect
                  downstream workflows.
                </p>
                <p>
                  The emergence of large language models (LLMs) capable of reasoning and function calling has
                  made autonomous agents a practical reality. Companies like OpenAI (with GPT-based agents),
                  Anthropic (with Claude tool use), Google (with Gemini agents), and Microsoft (with AutoGen
                  and Copilot) are building production-grade agent platforms. Open-source frameworks like
                  LangChain, LangGraph, CrewAI, and AutoGPT have further accelerated adoption, with
                  enterprises deploying agents for customer support, data analysis, software engineering,
                  and research automation.
                </p>
                <p>
                  The core engineering challenge is <strong>reliability at scale</strong>. A single agent
                  execution may involve 10-50 LLM calls, each with non-deterministic outputs, latency
                  variability from 200ms to 30s, and potential for hallucination or unsafe actions. Orchestrating
                  thousands of concurrent agent sessions while maintaining safety, cost control, and
                  observability requires a thoughtful distributed systems design.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem tests a unique intersection of ML systems and distributed systems. Interviewers
                    want to see that you understand both the AI-specific challenges (planning, memory,
                    tool use) and the infrastructure challenges (concurrency, fault tolerance, cost management).
                    Do not treat this as just an API gateway problem or just an ML problem — it is both.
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
                  Designing an agent orchestration platform requires reasoning from first principles about
                  what makes agent systems fundamentally different from traditional request-response
                  architectures. Let us walk through the derivation step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  An agent orchestration platform, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Planning path:</strong> A user submits a complex request, and the system decomposes it into a sequence or graph of sub-tasks with dependencies.</li>
                  <li><strong>Execution path:</strong> Each sub-task is assigned to an agent that reasons, calls tools, and produces intermediate results.</li>
                  <li><strong>Memory path:</strong> Context from previous steps and previous sessions is retrieved and injected into agent prompts to maintain coherence.</li>
                  <li><strong>Safety path:</strong> Every agent action is validated against safety policies before execution, with human escalation for high-risk operations.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>latency-reliability tension</strong>. Users want fast
                  results, but each LLM call adds 1-10 seconds of latency and introduces non-determinism.
                  A 10-step agent plan could take 30-120 seconds with sequential execution. This drives us
                  toward parallel execution where possible, caching of intermediate results, and streaming
                  of partial progress to users.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you frame the problem as "planning, execution, memory, and safety paths" rather
                    than jumping to "let us use LangChain," the interviewer knows you are reasoning
                    architecturally rather than reciting framework documentation.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally challenging. Ranking by difficulty:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Planning Reliability</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>LLMs hallucinate plans, miss dependencies, and produce invalid tool calls. A plan that works 90% of the time fails 65% at 10 steps (0.9 to the power of 10 = 0.35 success). Need self-correction, validation, and replanning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Agent Coordination</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Multiple agents must share state, avoid conflicting actions, and handle partial failures. Distributed consensus with non-deterministic participants is fundamentally harder than with deterministic processes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Context windows are finite (128K-1M tokens). Long-running agent sessions generate megabytes of context. Must decide what to remember, what to summarize, and what to discard — and retrieval must be fast and relevant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety and Guardrails</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Agents take real actions (delete files, send emails, execute code). Must prevent harmful actions without being so restrictive that agents become useless. Balance between safety and capability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool Integration</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Standardizing diverse tools (APIs, databases, code execution) into a uniform interface. Error handling and timeout management for unreliable external services.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Observability</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Tracing multi-step agent executions for debugging. Well-understood distributed tracing problem, adapted for LLM-specific metrics (token usage, reasoning traces).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Planning reliability is the hardest problem. An unreliable
                  planner makes the entire system unreliable regardless of how well other components are
                  built. This is where 40% of our design effort should focus.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology choices:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>50K concurrent agent sessions</strong> — Each session holds state (memory, plan,
                    tool results). At ~50KB per session, that is 2.5GB of hot state. Fits in a{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> cluster but not in a single application
                    server&apos;s memory.
                  </li>
                  <li>
                    <strong>500M LLM API calls per day</strong> — At ~5,800 calls/second average, with 10x
                    peaks (58K/second). Must handle rate limits, failover across providers, and token budget
                    enforcement. A simple synchronous HTTP client will not suffice.
                  </li>
                  <li>
                    <strong>10-50 steps per task</strong> — Each step takes 1-10 seconds for LLM inference.
                    Total task latency of 30-300 seconds means we need streaming, progress updates, and
                    checkpoint/resume capability.
                  </li>
                  <li>
                    <strong>Millions of tool invocations per day</strong> — Tools include code execution
                    (sandboxed), web browsing, database queries, and API calls. Each needs isolation,
                    timeout management, and resource limits.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Constraint-Driven Principle</strong>
                    We use <TechTooltip techId="kafka">Kafka</TechTooltip> for step-to-step communication not
                    because it is fashionable, but because agent steps are inherently asynchronous (1-30 second
                    latency per LLM call), need replay capability for debugging, and require decoupling between
                    the planner, executors, and memory systems. A synchronous RPC chain would block threads
                    for 30+ seconds per task — at 50K concurrent tasks, that is 50K blocked threads, which is
                    unsustainable.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style
                </h3>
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
                        <td>Agent execution, tool invocation, and LLM calls have vastly different resource profiles (CPU vs GPU vs I/O bound). Coupling them prevents independent scaling. A single code execution timeout should not block the planning service.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Agent steps are naturally events. Each step produces output that triggers the next step. Kafka provides the event backbone. Services scale independently. Failed steps can be retried without affecting the rest of the system.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serverless Functions</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Good for tool execution (short-lived, stateless). Bad for agent sessions (long-lived, stateful, need persistent connections to LLM APIs). Hybrid approach: serverless for tools, persistent services for orchestration.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Chosen approach:</strong> Event-driven microservices with a hybrid execution model.
                  The Orchestrator and Planner are persistent services (long-lived connections, stateful).
                  Tool executors are ephemeral containers managed by{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>. The event bus (
                  <TechTooltip techId="kafka">Kafka</TechTooltip>) connects everything asynchronously.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Validate Bottom-Up
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Map the flow from user request through planning, execution, memory, and response. Identify service boundaries and communication patterns.',
                    },
                    {
                      title: 'Deep-Dive Agent Planning',
                      desc: 'Design the ReAct loop, chain-of-thought validation, and replanning strategies. This is the core intelligence of the system.',
                    },
                    {
                      title: 'Tool Framework & Execution',
                      desc: 'Define the tool registry, function calling protocol, sandboxed execution, and error handling. This is how agents interact with the real world.',
                    },
                    {
                      title: 'Memory Architecture',
                      desc: 'Design short-term (within-session), long-term (cross-session), and episodic (task history) memory with retrieval strategies.',
                    },
                    {
                      title: 'Validate with Latency and Cost Math',
                      desc: 'Does the end-to-end latency fit within user expectations? Does the token budget fit within cost targets? Numbers catch architectural wishful thinking.',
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
                    Many candidates describe agent frameworks (LangChain, CrewAI) without explaining the
                    underlying system design. An interviewer at Anthropic or OpenAI wants to hear about
                    distributed state management, failure recovery, and cost optimization — not which
                    Python library to import.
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
                      <li>Users submit natural language tasks and receive structured results</li>
                      <li>System decomposes complex tasks into executable multi-step plans</li>
                      <li>Agents can invoke external tools (APIs, code execution, web search, databases)</li>
                      <li>Support for multiple agent types with different capabilities and models</li>
                      <li>Persistent memory across sessions for user preferences and task history</li>
                      <li>Human-in-the-loop approval for high-risk actions</li>
                      <li>Real-time streaming of agent reasoning and progress to users</li>
                      <li>Multi-agent collaboration on complex tasks with shared context</li>
                      <li>Checkpoint and resume for long-running tasks</li>
                      <li>Configurable safety policies and content filters per organization</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>First token streaming within 2 seconds of task submission</li>
                      <li>End-to-end task completion within 5 minutes for 95th percentile</li>
                      <li>99.9% availability (8.7 hours downtime per year)</li>
                      <li>Support 50K concurrent agent executions</li>
                      <li>Token cost tracking with per-user and per-organization budgets</li>
                      <li>Full observability: trace every LLM call, tool invocation, and decision</li>
                      <li>Graceful degradation when LLM providers are unavailable</li>
                      <li>Sandboxed tool execution with resource limits (CPU, memory, network)</li>
                      <li>Sub-100ms overhead per orchestration hop (excluding LLM latency)</li>
                      <li>Data isolation between tenants in multi-tenant deployment</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Drive the Architecture</strong>
                    <br />
                    <strong>&quot;First token streaming within 2 seconds&quot;</strong> — This means we cannot wait for
                    the full plan to be generated before showing anything to the user. The Orchestrator must
                    stream the planner&apos;s chain-of-thought in real time via WebSocket/SSE while the plan
                    is still being formed. This rules out batch-oriented architectures.
                    <br /><br />
                    <strong>&quot;50K concurrent agent executions&quot;</strong> — Each execution holds state
                    (plan, memory, tool results) for minutes. At 50KB per session, that is 2.5GB of hot state.
                    This must be externalized to <TechTooltip techId="redis">Redis</TechTooltip>, not held in
                    application memory, because any orchestrator instance might crash and another must resume
                    the session seamlessly.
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
                  Back-of-envelope calculations are critical for agent systems because LLM API costs
                  dominate infrastructure costs by 10-100x. A wrong assumption about average steps per
                  task can mean the difference between a viable and bankrupt product.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Estimate</th>
                        <th>Derivation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Active Users</td>
                        <td>2M</td>
                        <td>Enterprise and developer platform with growing adoption</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tasks per Day</td>
                        <td>10M</td>
                        <td>~5 tasks per active user per day</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Steps per Task</td>
                        <td>8</td>
                        <td>Planning (1) + Execution (5) + Verification (1) + Response (1)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM Calls per Day</td>
                        <td>500M</td>
                        <td>10M tasks x 8 steps x ~6 LLM calls per step (reasoning + tool selection + validation)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS (LLM calls)</td>
                        <td>~58K</td>
                        <td>500M / 86400 = 5,787 avg, with 10x peak factor</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Tokens per LLM Call</td>
                        <td>~4,000</td>
                        <td>~3,000 input (system prompt + context + tools) + ~1,000 output</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Token Volume</td>
                        <td>2 Trillion</td>
                        <td>500M calls x 4,000 tokens = 2T tokens</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily LLM Cost</td>
                        <td>~$150K-$600K</td>
                        <td>At $0.075-$0.30 per 1M tokens depending on model tier</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Sessions</td>
                        <td>50K</td>
                        <td>~120s avg task duration, 10M tasks / 86400s x 120s x peak factor</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Session State Storage</td>
                        <td>2.5 GB hot</td>
                        <td>50K sessions x 50KB avg state</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Store (Vector DB)</td>
                        <td>~500 GB</td>
                        <td>2M users x 250KB avg long-term memory embeddings</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool Execution per Day</td>
                        <td>50M</td>
                        <td>~5 tool calls per task x 10M tasks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Cost is the Dominant Constraint</strong>
                    <br />
                    Unlike traditional systems where compute is the primary cost, agent systems are
                    dominated by LLM API costs ($150K-$600K/day in this estimate). This makes token
                    optimization the single most impactful engineering effort. Strategies include: prompt
                    caching (reduces input tokens by 60-80%), model routing (use cheaper models for simple
                    steps), early termination (stop when confidence is high), and context compression
                    (summarize long histories before injecting into prompts).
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
                  The system follows an event-driven microservices architecture with a central Orchestrator
                  coordinating planning, execution, memory, and safety layers. Each service scales independently
                  based on its resource profile.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15,23,42,0.6)', borderRadius: 16, padding: 20 }}>
                    {/* Arrowhead definition */}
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
                    </defs>

                    {/* Title */}
                    <text x="550" y="28" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">AI Agent Orchestration Platform — End-to-End Architecture</text>

                    {/* User Request */}
                    <rect x="20" y="60" width="130" height="55" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="85" y="82" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">User Request</text>
                    <text x="85" y="100" textAnchor="middle" fill="#94a3b8" fontSize="8">REST / WebSocket / SDK</text>

                    {/* Arrow: User -> API Gateway */}
                    <line x1="150" y1="87" x2="185" y2="87" stroke="#475569" strokeWidth="1.5" markerEnd="url(#ah)"/>

                    {/* API Gateway */}
                    <rect x="190" y="60" width="120" height="55" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="250" y="82" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">API Gateway</text>
                    <text x="250" y="100" textAnchor="middle" fill="#94a3b8" fontSize="8">Auth, Rate Limit, Route</text>

                    {/* Arrow: API Gateway -> Orchestrator */}
                    <line x1="310" y1="87" x2="365" y2="87" stroke="#475569" strokeWidth="1.5" markerEnd="url(#ah)"/>

                    {/* Orchestrator (Central) */}
                    <rect x="370" y="50" width="160" height="75" rx="10" fill="#2d1b69" stroke="#a78bfa" strokeWidth="2"/>
                    <text x="450" y="78" textAnchor="middle" fill="#c4b5fd" fontSize="13" fontWeight="700">Orchestrator</text>
                    <text x="450" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9">State Machine + Router</text>
                    <text x="450" y="112" textAnchor="middle" fill="#94a3b8" fontSize="8">Session Mgmt + Streaming</text>

                    {/* Arrow: Orchestrator -> Planner */}
                    <line x1="450" y1="125" x2="450" y2="165" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#ah)"/>

                    {/* Planner */}
                    <rect x="370" y="170" width="160" height="60" rx="8" fill="#3b1a3a" stroke="#c084fc" strokeWidth="1.5"/>
                    <text x="450" y="195" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Planner Service</text>
                    <text x="450" y="212" textAnchor="middle" fill="#94a3b8" fontSize="8">ReAct / CoT / ToT Planning</text>

                    {/* Arrow: Planner -> Agent Pool */}
                    <line x1="450" y1="230" x2="450" y2="270" stroke="#c084fc" strokeWidth="1.5" markerEnd="url(#ah)"/>

                    {/* Agent Pool Box */}
                    <rect x="250" y="275" width="400" height="100" rx="10" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1" strokeDasharray="6,3"/>
                    <text x="450" y="295" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Agent Pool</text>

                    {/* Agent A */}
                    <rect x="265" y="305" width="105" height="55" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.2"/>
                    <text x="317" y="325" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Agent A</text>
                    <text x="317" y="345" textAnchor="middle" fill="#94a3b8" fontSize="7">Code Generation</text>

                    {/* Agent B */}
                    <rect x="397" y="305" width="105" height="55" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.2"/>
                    <text x="449" y="325" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Agent B</text>
                    <text x="449" y="345" textAnchor="middle" fill="#94a3b8" fontSize="7">Research / RAG</text>

                    {/* Agent C */}
                    <rect x="529" y="305" width="105" height="55" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.2"/>
                    <text x="581" y="325" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Agent C</text>
                    <text x="581" y="345" textAnchor="middle" fill="#94a3b8" fontSize="7">Data Analysis</text>

                    {/* Arrow: Agent Pool -> Tool Registry */}
                    <line x1="450" y1="375" x2="450" y2="415" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#ah)"/>

                    {/* Tool Registry */}
                    <rect x="370" y="420" width="160" height="55" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="450" y="443" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Tool Registry</text>
                    <text x="450" y="460" textAnchor="middle" fill="#94a3b8" fontSize="8">APIs, Code Exec, Search, DB</text>

                    {/* Arrow: Tool Registry -> Execution Engine */}
                    <line x1="450" y1="475" x2="450" y2="510" stroke="#475569" strokeWidth="1.5" markerEnd="url(#ah)"/>

                    {/* Execution Engine */}
                    <rect x="370" y="515" width="160" height="55" rx="8" fill="#3a2a1a" stroke="#f59e0b" strokeWidth="1.5"/>
                    <text x="450" y="537" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Execution Engine</text>
                    <text x="450" y="554" textAnchor="middle" fill="#94a3b8" fontSize="8">Sandboxed Containers (K8s)</text>

                    {/* Memory Store (Right side) */}
                    <rect x="700" y="170" width="150" height="60" rx="8" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="775" y="195" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Memory Store</text>
                    <text x="775" y="212" textAnchor="middle" fill="#94a3b8" fontSize="8">Redis + Vector DB + PG</text>

                    {/* Arrow: Orchestrator -> Memory Store */}
                    <line x1="530" y1="87" x2="695" y2="195" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#ahGreen)" strokeDasharray="4,3"/>

                    {/* Arrow: Agents -> Memory */}
                    <line x1="634" y1="330" x2="700" y2="220" stroke="#10b981" strokeWidth="1" markerEnd="url(#ahGreen)" strokeDasharray="4,3"/>

                    {/* Safety Layer (Left side) */}
                    <rect x="20" y="275" width="150" height="100" rx="8" fill="#3a1a1a" stroke="#ef4444" strokeWidth="1.5"/>
                    <text x="95" y="300" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">Safety Layer</text>
                    <text x="95" y="318" textAnchor="middle" fill="#94a3b8" fontSize="8">Content Filter</text>
                    <text x="95" y="333" textAnchor="middle" fill="#94a3b8" fontSize="8">Action Validator</text>
                    <text x="95" y="348" textAnchor="middle" fill="#94a3b8" fontSize="8">Human Escalation</text>
                    <text x="95" y="363" textAnchor="middle" fill="#94a3b8" fontSize="8">Rate Limiter</text>

                    {/* Arrow: Safety <-> Agents */}
                    <line x1="170" y1="325" x2="250" y2="325" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#ahRed)"/>
                    <line x1="250" y1="340" x2="170" y2="340" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#ahRed)"/>

                    {/* Response (bottom right) */}
                    <rect x="700" y="515" width="150" height="55" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="775" y="537" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Response</text>
                    <text x="775" y="554" textAnchor="middle" fill="#94a3b8" fontSize="8">SSE Stream / Final Result</text>

                    {/* Arrow: Execution -> Response */}
                    <line x1="530" y1="542" x2="695" y2="542" stroke="#475569" strokeWidth="1.5" markerEnd="url(#ah)"/>

                    {/* Monitoring (bottom) */}
                    <rect x="20" y="620" width="1060" height="50" rx="8" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="6,3"/>
                    <text x="550" y="640" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Monitoring and Observability Layer</text>
                    <text x="550" y="658" textAnchor="middle" fill="#94a3b8" fontSize="8">Prometheus + Grafana | Distributed Tracing (OpenTelemetry) | Token Usage Analytics | Cost Dashboard</text>

                    {/* Arrow: Execution -> Monitoring */}
                    <line x1="450" y1="570" x2="450" y2="615" stroke="#8b5cf6" strokeWidth="1" markerEnd="url(#ah)" strokeDasharray="3,3"/>

                    {/* Kafka Bus (horizontal bar) */}
                    <rect x="250" y="435" width="100" height="30" rx="4" fill="#1a3a2a" stroke="#10b981" strokeWidth="1"/>
                    <text x="300" y="455" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="600">Kafka Bus</text>

                    {/* Arrow: Kafka -> Tool Registry */}
                    <line x1="350" y1="450" x2="370" y2="450" stroke="#475569" strokeWidth="1" markerEnd="url(#ah)"/>

                    {/* LLM Provider Pool (top right) */}
                    <rect x="700" y="60" width="150" height="70" rx="8" fill="#3b1a3a" stroke="#c084fc" strokeWidth="1.5"/>
                    <text x="775" y="82" textAnchor="middle" fill="#d8b4fe" fontSize="10" fontWeight="600">LLM Provider Pool</text>
                    <text x="775" y="98" textAnchor="middle" fill="#94a3b8" fontSize="8">GPT-4 | Claude | Gemini</text>
                    <text x="775" y="113" textAnchor="middle" fill="#94a3b8" fontSize="8">Load Balance + Failover</text>

                    {/* Arrow: Planner -> LLM */}
                    <line x1="530" y1="195" x2="695" y2="100" stroke="#c084fc" strokeWidth="1.2" markerEnd="url(#ah)" strokeDasharray="4,3"/>

                    {/* Arrow: Agents -> LLM */}
                    <line x1="580" y1="305" x2="700" y2="125" stroke="#c084fc" strokeWidth="1" markerEnd="url(#ah)" strokeDasharray="4,3"/>

                    {/* Legend */}
                    <rect x="890" y="280" width="180" height="120" rx="8" fill="rgba(15,23,42,0.8)" stroke="#334155" strokeWidth="1"/>
                    <text x="980" y="300" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">Legend</text>
                    <line x1="905" y1="315" x2="935" y2="315" stroke="#a78bfa" strokeWidth="2"/>
                    <text x="945" y="318" fill="#94a3b8" fontSize="8">Core Flow</text>
                    <line x1="905" y1="335" x2="935" y2="335" stroke="#10b981" strokeWidth="2" strokeDasharray="4,3"/>
                    <text x="945" y="338" fill="#94a3b8" fontSize="8">Memory Access</text>
                    <line x1="905" y1="355" x2="935" y2="355" stroke="#ef4444" strokeWidth="2"/>
                    <text x="945" y="358" fill="#94a3b8" fontSize="8">Safety Validation</text>
                    <line x1="905" y1="375" x2="935" y2="375" stroke="#c084fc" strokeWidth="2" strokeDasharray="4,3"/>
                    <text x="945" y="378" fill="#94a3b8" fontSize="8">LLM API Calls</text>
                    <line x1="905" y1="392" x2="935" y2="392" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3,3"/>
                    <text x="945" y="395" fill="#94a3b8" fontSize="8">Telemetry</text>
                  </svg>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Architecture Walkthrough</strong>
                    <br />
                    1. User submits a task via REST/WebSocket. The API Gateway authenticates, rate-limits,
                    and routes to the Orchestrator.
                    <br />
                    2. The Orchestrator creates a session, loads user memory, and sends the task to the Planner.
                    <br />
                    3. The Planner uses an LLM to decompose the task into a DAG of steps, validated by the
                    Safety Layer.
                    <br />
                    4. Each step is dispatched to the appropriate Agent from the pool. Agents call LLMs for
                    reasoning and invoke tools via the Tool Registry.
                    <br />
                    5. Tool calls go through the Execution Engine (sandboxed containers on{' '}
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>).
                    <br />
                    6. Results flow back through the Orchestrator, which updates Memory and streams progress
                    to the user.
                    <br />
                    7. The Monitoring layer captures every event for observability and cost tracking.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AGENT ARCHITECTURE & PLANNING ============ */}
          <section id="agent-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Agent Architecture and Planning
                </h2>
                <p>
                  The agent architecture defines how individual agents reason, plan, and execute. This is the
                  intellectual core of the system. We support three planning paradigms, each suited to
                  different task complexities.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  ReAct (Reasoning + Acting) Loop
                </h3>
                <p>
                  The ReAct pattern interleaves reasoning traces with actions. At each step, the agent
                  produces a thought (chain-of-thought reasoning about what to do next), an action
                  (a tool call or decision), and an observation (the result of the action). This loop
                  continues until the agent determines the task is complete.
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '20px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.7, color: '#e2e8f0', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', marginBottom: 8 }}>{'// ReAct Loop — Single Agent Execution'}</div>
                  <div><span style={{ color: '#c084fc' }}>Thought:</span> The user wants quarterly revenue data. I need to query the</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;financial database first, then create a chart.</div>
                  <div><span style={{ color: '#10b981' }}>Action:</span> {'call tool: sql_query("SELECT quarter, revenue FROM financials'}</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'WHERE year = 2025 ORDER BY quarter")'}</div>
                  <div><span style={{ color: '#fbbf24' }}>Observation:</span> {'[{q1: 2.3M}, {q2: 2.8M}, {q3: 3.1M}, {q4: 3.5M}]'}</div>
                  <div style={{ marginTop: 8 }}><span style={{ color: '#c084fc' }}>Thought:</span> I have the data. Now I need to generate a bar chart.</div>
                  <div><span style={{ color: '#10b981' }}>Action:</span> {'call tool: chart_generator(type="bar", data=[...], title="...")'}</div>
                  <div><span style={{ color: '#fbbf24' }}>Observation:</span> Chart generated successfully. URL: /charts/abc123.png</div>
                  <div style={{ marginTop: 8 }}><span style={{ color: '#c084fc' }}>Thought:</span> Task complete. I have both the data and the visualization.</div>
                  <div><span style={{ color: '#60a5fa' }}>Final Answer:</span> Here is the quarterly revenue breakdown with chart...</div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Chain-of-Thought (CoT) Planning
                </h3>
                <p>
                  For complex multi-step tasks, we use chain-of-thought planning to generate the full plan
                  upfront before execution begins. The planner LLM receives the task, available tools, and
                  constraints, then outputs a structured plan as a directed acyclic graph (DAG) of steps
                  with dependencies.
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '20px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.7, color: '#e2e8f0', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', marginBottom: 8 }}>{'// CoT Plan Output — DAG Structure'}</div>
                  <div>{'{'}</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;plan_id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;plan_7x9k2&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;steps&quot;</span>: {'['}</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;{'{'} <span style={{ color: '#93c5fd' }}>&quot;id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;s1&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;action&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;web_search&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;deps&quot;</span>: [], <span style={{ color: '#93c5fd' }}>&quot;parallel_group&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;A&quot;</span> {'}'},</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;{'{'} <span style={{ color: '#93c5fd' }}>&quot;id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;s2&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;action&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;db_query&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;deps&quot;</span>: [], <span style={{ color: '#93c5fd' }}>&quot;parallel_group&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;A&quot;</span> {'}'},</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;{'{'} <span style={{ color: '#93c5fd' }}>&quot;id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;s3&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;action&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;synthesize&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;deps&quot;</span>: [<span style={{ color: '#fbbf24' }}>&quot;s1&quot;</span>, <span style={{ color: '#fbbf24' }}>&quot;s2&quot;</span>], <span style={{ color: '#93c5fd' }}>&quot;parallel_group&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;B&quot;</span> {'}'},</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;{'{'} <span style={{ color: '#93c5fd' }}>&quot;id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;s4&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;action&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;generate_report&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;deps&quot;</span>: [<span style={{ color: '#fbbf24' }}>&quot;s3&quot;</span>], <span style={{ color: '#93c5fd' }}>&quot;parallel_group&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;C&quot;</span> {'}'}</div>
                  <div>&nbsp;&nbsp;{']'}</div>
                  <div>{'}'}</div>
                </div>
                <p>
                  Steps s1 and s2 have no dependencies and belong to parallel group A, so they execute
                  concurrently. Step s3 depends on both s1 and s2, so it waits for both to complete.
                  This DAG-based execution can reduce total task latency by 40-60% compared to sequential
                  execution.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Tree-of-Thought (ToT) for Complex Reasoning
                </h3>
                <p>
                  For tasks requiring exploration of multiple solution paths (e.g., debugging, creative
                  writing, complex analysis), we use Tree-of-Thought. The system generates multiple
                  candidate approaches, evaluates each with a scoring heuristic, and prunes unpromising
                  branches before expanding the most promising ones.
                </p>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Planning Strategy</th>
                        <th>Best For</th>
                        <th>Steps</th>
                        <th>LLM Calls</th>
                        <th>Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ReAct Loop</td>
                        <td>Simple, linear tasks (lookup, single-tool)</td>
                        <td>3-8</td>
                        <td>3-16</td>
                        <td>5-30s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chain-of-Thought Plan</td>
                        <td>Multi-step tasks with clear dependencies</td>
                        <td>5-15</td>
                        <td>10-40</td>
                        <td>15-120s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tree-of-Thought</td>
                        <td>Ambiguous tasks requiring exploration</td>
                        <td>10-50</td>
                        <td>30-200</td>
                        <td>60-300s</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Plan Validation and Self-Correction
                </h3>
                <p>
                  Every generated plan passes through a validation pipeline before execution:
                </p>
                <ul className="inline-list">
                  <li><strong>Schema validation:</strong> Does the plan conform to the expected JSON schema? Are all referenced tools registered in the Tool Registry?</li>
                  <li><strong>Dependency validation:</strong> Is the DAG acyclic? Are all dependencies satisfiable? Are there unreachable steps?</li>
                  <li><strong>Safety validation:</strong> Does any step invoke a restricted tool or operate on sensitive data? If so, flag for human review.</li>
                  <li><strong>Budget validation:</strong> Will the estimated token cost of this plan exceed the user&apos;s remaining budget?</li>
                </ul>
                <p>
                  If validation fails, the plan is sent back to the Planner LLM with the specific
                  validation errors as feedback. This <strong>self-correction loop</strong> runs up to 3
                  times before escalating to a human or returning a partial result with an explanation.
                </p>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Reliability Math</strong>
                    <br />
                    If a single plan generation has 85% validity rate, and we allow 3 retries with error
                    feedback (each retry has 95% success given specific errors), the overall plan success
                    rate becomes: 1 - (0.15 x 0.05 x 0.05 x 0.05) = 99.998%. This is why self-correction
                    is critical — it transforms an unreliable component into a reliable pipeline.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TOOL USE & FUNCTION CALLING ============ */}
          <section id="tool-framework">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  Tool Use and Function Calling Framework
                </h2>
                <p>
                  Tools are the interface between AI reasoning and real-world actions. The Tool Framework
                  provides a standardized way to register, discover, validate, and execute tools across
                  the platform.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Tool Registry Design
                </h3>
                <p>
                  Every tool is registered with a standardized schema stored in{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>:
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '20px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.7, color: '#e2e8f0', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', marginBottom: 8 }}>{'// Tool Registration Schema'}</div>
                  <div>{'{'}</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;tool_id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;sql_query_v2&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;name&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;SQL Database Query&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;description&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;Execute read-only SQL queries against connected databases&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;parameters&quot;</span>: {'{'}</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;query&quot;</span>: {'{'} <span style={{ color: '#93c5fd' }}>&quot;type&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;string&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;required&quot;</span>: <span style={{ color: '#c084fc' }}>true</span> {'}'},</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;database&quot;</span>: {'{'} <span style={{ color: '#93c5fd' }}>&quot;type&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;string&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;enum&quot;</span>: [<span style={{ color: '#fbbf24' }}>&quot;analytics&quot;</span>, <span style={{ color: '#fbbf24' }}>&quot;users&quot;</span>] {'}'}</div>
                  <div>&nbsp;&nbsp;{'}'},</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;safety_level&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;medium&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;timeout_ms&quot;</span>: <span style={{ color: '#c084fc' }}>30000</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;max_retries&quot;</span>: <span style={{ color: '#c084fc' }}>2</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;execution_mode&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;sandboxed&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;resource_limits&quot;</span>: {'{'} <span style={{ color: '#93c5fd' }}>&quot;cpu&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;0.5&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;memory&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;256Mi&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;network&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;restricted&quot;</span> {'}'}</div>
                  <div>{'}'}</div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Function Calling Pipeline
                </h3>
                <p>
                  When an agent decides to call a tool, the request flows through a multi-stage pipeline:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Parameter Extraction',
                      desc: 'The LLM outputs a structured function call with parameters. These are parsed and validated against the tool\'s JSON schema.',
                    },
                    {
                      title: 'Safety Pre-Check',
                      desc: 'The Safety Layer validates the tool call. SQL queries are checked for write operations. File paths are validated against allowed directories. URLs are checked against allowlists.',
                    },
                    {
                      title: 'Execution Dispatch',
                      desc: 'The validated call is dispatched to the Execution Engine. For sandboxed tools, a fresh container is spun up on Kubernetes with resource limits. For API tools, the call goes through an HTTP client with circuit breakers.',
                    },
                    {
                      title: 'Result Processing',
                      desc: 'Tool output is captured, truncated if needed (max 10KB to avoid blowing up context windows), and formatted for injection back into the agent\'s prompt.',
                    },
                    {
                      title: 'Error Handling',
                      desc: 'If the tool fails (timeout, exception, invalid output), the error is formatted as an observation and returned to the agent. The agent can then retry with different parameters or choose an alternative tool.',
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Latency Budget per Agent Step
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Phase</th>
                        <th>P50 Latency</th>
                        <th>P99 Latency</th>
                        <th>Budget</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Orchestrator routing</td>
                        <td>5ms</td>
                        <td>15ms</td>
                        <td style={{ color: '#10b981' }}>20ms max</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory retrieval</td>
                        <td>20ms</td>
                        <td>80ms</td>
                        <td style={{ color: '#10b981' }}>100ms max</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety pre-check</td>
                        <td>10ms</td>
                        <td>30ms</td>
                        <td style={{ color: '#10b981' }}>50ms max</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM inference</td>
                        <td>1.5s</td>
                        <td>8s</td>
                        <td style={{ color: '#f59e0b' }}>10s max</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool execution</td>
                        <td>500ms</td>
                        <td>5s</td>
                        <td style={{ color: '#f59e0b' }}>30s max</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Result processing</td>
                        <td>5ms</td>
                        <td>20ms</td>
                        <td style={{ color: '#10b981' }}>30ms max</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State persistence</td>
                        <td>10ms</td>
                        <td>50ms</td>
                        <td style={{ color: '#10b981' }}>100ms max</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total per step</td>
                        <td style={{ fontWeight: 700, color: '#60a5fa' }}>~2s</td>
                        <td style={{ fontWeight: 700, color: '#60a5fa' }}>~13s</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>40s hard limit</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Key Insight</strong>
                    <br />
                    LLM inference and tool execution together account for 95% of per-step latency. The
                    orchestration overhead (routing, safety checks, state persistence) is under 300ms total.
                    This means optimization efforts should focus on: (1) prompt caching to reduce LLM latency,
                    (2) tool response caching for repeated queries, and (3) parallel execution of independent
                    steps.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MEMORY SYSTEMS ============ */}
          <section id="memory-systems">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Memory Systems
                </h2>
                <p>
                  Memory is what separates a stateless chatbot from an intelligent agent. The platform
                  implements three distinct memory layers, each with different storage characteristics,
                  access patterns, and retention policies.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Short-Term Memory (Working Memory)
                </h3>
                <p>
                  Short-term memory holds the current session context: the user&apos;s original request,
                  the generated plan, intermediate tool results, and the agent&apos;s reasoning trace. It is
                  stored in <TechTooltip techId="redis">Redis</TechTooltip> for fast read/write access.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> (hash per session)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TTL</td>
                        <td>30 minutes after last activity (configurable)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Max Size</td>
                        <td>512KB per session (compressed)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access Pattern</td>
                        <td>Read on every agent step, write after every step</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eviction</td>
                        <td>Sliding window: oldest observations dropped first, reasoning traces summarized</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 12 }}>
                  When the short-term memory exceeds the LLM&apos;s context window, we apply a{' '}
                  <strong>hierarchical compression</strong> strategy: (1) Drop raw tool outputs older than 5
                  steps, keeping only summaries. (2) Compress reasoning traces into key decisions.
                  (3) Always retain the original user request and current plan.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Long-Term Memory (Semantic Memory)
                </h3>
                <p>
                  Long-term memory stores facts, preferences, and knowledge that persist across sessions.
                  This is backed by a vector database for semantic retrieval and{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> for structured storage.
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '20px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.7, color: '#e2e8f0', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', marginBottom: 8 }}>{'// Long-term memory entry (PostgreSQL + Vector embedding)'}</div>
                  <div>{'{'}</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;memory_id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;mem_9f3k2&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;user_id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;usr_abc123&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;content&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;User prefers Python over JavaScript for data tasks&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;embedding&quot;</span>: [0.023, -0.15, 0.87, ...],  <span style={{ color: '#94a3b8' }}>{'// 1536-dim vector'}</span></div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;source&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;inferred_from_session_42&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;confidence&quot;</span>: <span style={{ color: '#c084fc' }}>0.92</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;created_at&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;2025-12-15T10:30:00Z&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;decay_factor&quot;</span>: <span style={{ color: '#c084fc' }}>0.95</span>  <span style={{ color: '#94a3b8' }}>{'// relevance decays over time'}</span></div>
                  <div>{'}'}</div>
                </div>
                <p>
                  At the start of each session, the Orchestrator performs a semantic search against the
                  user&apos;s long-term memory using the current task as the query. The top-K most relevant
                  memories (typically K=10, max 2KB total) are injected into the system prompt as context.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Episodic Memory (Task History)
                </h3>
                <p>
                  Episodic memory records complete task execution traces — the full sequence of plans,
                  tool calls, results, and outcomes for every completed task. Stored in{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> for full-text search and{' '}
                  <TechTooltip techId="s3">S3</TechTooltip> for archival.
                </p>
                <ul className="inline-list">
                  <li><strong>Few-shot retrieval:</strong> When a new task resembles a past task, the system retrieves the successful execution trace and includes it as a few-shot example in the planner&apos;s prompt. This dramatically improves plan quality for recurring task types.</li>
                  <li><strong>Failure analysis:</strong> Failed task traces are analyzed to build a library of anti-patterns. The planner is instructed to avoid strategies that previously failed for similar tasks.</li>
                  <li><strong>Cost optimization:</strong> By tracking token usage per task type, the system can estimate costs upfront and suggest cheaper execution strategies.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Memory Storage Architecture Summary
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Memory Type</th>
                        <th>Storage</th>
                        <th>Retention</th>
                        <th>Access Latency</th>
                        <th>Size per User</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Short-Term</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td>30 min TTL</td>
                        <td>1-5ms</td>
                        <td>50-512KB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Long-Term</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> + Vector DB</td>
                        <td>Permanent (with decay)</td>
                        <td>10-50ms</td>
                        <td>100-500KB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Episodic</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> + <TechTooltip techId="s3">S3</TechTooltip></td>
                        <td>90 days hot, archive after</td>
                        <td>20-200ms</td>
                        <td>1-50MB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Memory Consistency Challenge</strong>
                    <br />
                    Long-term memories can become stale or contradictory. If a user previously preferred
                    Python but now explicitly asks for JavaScript, the system must update the memory, not
                    override the user&apos;s explicit instruction with a stored preference. We solve this with
                    recency-weighted retrieval: memories from the current session always have priority over
                    stored long-term memories.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ORCHESTRATION PATTERNS ============ */}
          <section id="orchestration-patterns">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔀</span>
                  Orchestration Patterns
                </h2>
                <p>
                  The Orchestrator supports four execution patterns, selected automatically based on
                  the plan structure and task requirements.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  1. Sequential Execution
                </h3>
                <p>
                  Steps execute one after another, with each step&apos;s output feeding into the next step&apos;s
                  input. The simplest pattern, used when every step depends on the previous step&apos;s result.
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '16px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', color: '#e2e8f0' }}>
                  Step 1 (Search) → Step 2 (Analyze) → Step 3 (Summarize) → Step 4 (Format)
                  <br />
                  <span style={{ color: '#94a3b8' }}>Total latency = sum of all step latencies</span>
                  <br />
                  <span style={{ color: '#94a3b8' }}>Example: 3s + 5s + 2s + 1s = 11s total</span>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  2. Parallel Execution
                </h3>
                <p>
                  Independent steps execute concurrently. The Orchestrator dispatches all ready steps
                  simultaneously and waits for all to complete before proceeding to dependent steps.
                  Managed via <TechTooltip techId="kafka">Kafka</TechTooltip> consumer groups with each
                  agent instance consuming from its assigned partition.
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '16px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', color: '#e2e8f0' }}>
                  {'┌─ Step 1a (Web Search)    ─┐'}<br />
                  {'├─ Step 1b (DB Query)       ─┤ → Step 2 (Synthesize) → Step 3 (Report)'}<br />
                  {'└─ Step 1c (API Fetch)     ─┘'}<br />
                  <span style={{ color: '#94a3b8' }}>Total latency = max(1a, 1b, 1c) + step2 + step3</span><br />
                  <span style={{ color: '#94a3b8' }}>Example: max(3s, 2s, 4s) + 5s + 1s = 10s (vs 15s sequential)</span>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  3. Hierarchical Execution
                </h3>
                <p>
                  A supervisor agent delegates sub-tasks to specialist agents, reviews their outputs,
                  and decides whether to accept, retry, or reassign. This pattern is used for complex tasks
                  where sub-task quality must be validated.
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '16px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', color: '#e2e8f0' }}>
                  {'Supervisor Agent'}<br />
                  {'├── Delegates "research" → Research Agent → returns findings'}<br />
                  {'├── Reviews findings (quality check via LLM)'}<br />
                  {'├── Delegates "code" → Code Agent → returns implementation'}<br />
                  {'├── Reviews code (runs tests, checks correctness)'}<br />
                  {'└── Synthesizes final result from validated sub-outputs'}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  4. Competitive Execution (Racing)
                </h3>
                <p>
                  Multiple agents attempt the same task simultaneously using different strategies or
                  models. The first successful result wins, and other executions are cancelled. This
                  trades compute cost for latency and reliability.
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '16px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', color: '#e2e8f0' }}>
                  {'┌─ Agent A (GPT-4, conservative plan)    ─┐'}<br />
                  {'├─ Agent B (Claude, creative plan)        ─┤ → First valid result wins'}<br />
                  {'└─ Agent C (Gemini, tool-heavy plan)      ─┘'}<br />
                  <span style={{ color: '#94a3b8' }}>Latency = min(A, B, C) | Cost = sum(all started) - partial refund for cancelled</span>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Concurrency Limits and Throughput
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Resource</th>
                        <th>Limit</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent sessions per user</td>
                        <td>5</td>
                        <td>Prevent single user from monopolizing resources</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent agents per session</td>
                        <td>10</td>
                        <td>Parallel execution fan-out limit to control cost</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Max steps per task</td>
                        <td>50</td>
                        <td>Prevent infinite loops from hallucinated plans</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM calls per minute per org</td>
                        <td>10,000</td>
                        <td>Upstream provider rate limits + cost control</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool execution containers</td>
                        <td>5,000 global</td>
                        <td>Kubernetes cluster capacity for sandboxed execution</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token budget per task</td>
                        <td>500K tokens</td>
                        <td>Hard cap to prevent runaway costs from recursive plans</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Throughput Calculation</strong>
                    <br />
                    With 50K concurrent sessions and an average task duration of 120 seconds:
                    Throughput = 50,000 / 120 = ~417 tasks completed per second.
                    Over a day: 417 x 86,400 = ~36M tasks/day maximum capacity.
                    At our target of 10M tasks/day, we operate at ~28% capacity, leaving headroom for
                    peaks and growth.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HUMAN-IN-THE-LOOP & SAFETY ============ */}
          <section id="human-in-the-loop">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Human-in-the-Loop and Safety Guardrails
                </h2>
                <p>
                  Safety is not an afterthought — it is a core architectural component. Agents that take
                  real-world actions (sending emails, modifying databases, deploying code) can cause
                  irreversible harm if left unchecked. The safety system operates at multiple layers.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Safety Classification Tiers
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Actions</th>
                        <th>Approval</th>
                        <th>Examples</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Green (Safe)</td>
                        <td>Read-only, no side effects</td>
                        <td>Auto-approved</td>
                        <td>Web search, read database, compute, format data</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fbbf24' }}>Yellow (Caution)</td>
                        <td>Reversible side effects</td>
                        <td>Auto-approved with logging</td>
                        <td>Create draft email, write to staging DB, create file</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f97316' }}>Orange (Review)</td>
                        <td>Significant side effects</td>
                        <td>Human approval required</td>
                        <td>Send email, modify production data, deploy code</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Red (Blocked)</td>
                        <td>Dangerous or disallowed</td>
                        <td>Always blocked</td>
                        <td>Delete production data, access credentials, financial transactions</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Human Approval Flow
                </h3>
                <p>
                  When an agent step is classified as Orange (requires review), the execution pauses:
                </p>
                <ul className="inline-list">
                  <li><strong>Notification:</strong> The user receives a real-time notification (WebSocket push) describing the proposed action, its parameters, and the agent&apos;s reasoning for why this action is necessary.</li>
                  <li><strong>Approval UI:</strong> The user sees the exact tool call with pre-populated parameters, the agent&apos;s justification, and options to Approve, Modify (edit parameters), or Reject.</li>
                  <li><strong>Timeout:</strong> If no response within 5 minutes, the agent skips the step and continues with available information, noting the skipped action in its context.</li>
                  <li><strong>Audit trail:</strong> Every approval decision is logged with timestamp, user identity, original proposal, and final action for compliance purposes.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Content Safety Pipeline
                </h3>
                <p>
                  Every LLM input and output passes through a content safety pipeline:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Input Sanitization',
                      desc: 'User prompts are scanned for prompt injection attempts, jailbreak patterns, and PII that should be masked before sending to external LLM providers.',
                    },
                    {
                      title: 'Output Classification',
                      desc: 'LLM responses are classified for harmful content (violence, PII leakage, bias) using a lightweight classifier model (runs in under 20ms).',
                    },
                    {
                      title: 'Tool Call Validation',
                      desc: 'Every proposed tool call is validated against the tool\'s safety constraints. SQL queries are parsed to block write operations. File paths are validated against sandboxed directories.',
                    },
                    {
                      title: 'Response Filtering',
                      desc: 'Final responses to users are filtered for any leaked system prompts, internal tool names, or sensitive intermediate data that should not be exposed.',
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

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Safety-Capability Trade-off</strong>
                    <br />
                    Overly restrictive safety filters make agents useless (blocking legitimate tool calls).
                    Overly permissive filters create risk. The solution is <strong>configurable policies
                    per organization</strong>: a fintech company may classify all database writes as Red,
                    while an internal DevOps team may classify deployments to staging as Yellow. Policies
                    are stored in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> and cached in{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> for fast per-request lookup.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-AGENT COMMUNICATION ============ */}
          <section id="multi-agent">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Multi-Agent Communication Protocols
                </h2>
                <p>
                  When multiple agents collaborate on a task, they need a structured communication
                  protocol to share context, avoid duplication, resolve conflicts, and coordinate
                  handoffs. We implement three communication patterns.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  1. Shared Blackboard Pattern
                </h3>
                <p>
                  All agents in a multi-agent session read from and write to a shared state object (the
                  &quot;blackboard&quot;) stored in <TechTooltip techId="redis">Redis</TechTooltip>. Each agent
                  reads the current state before acting and writes its results back. The Orchestrator ensures
                  serialized access to prevent write conflicts using optimistic locking (Redis WATCH/MULTI).
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '20px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.7, color: '#e2e8f0', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', marginBottom: 8 }}>{'// Shared Blackboard State Structure'}</div>
                  <div>{'{'}</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;session_id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;sess_x7k2m&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;task&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;Analyze Q4 sales and create executive presentation&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;artifacts&quot;</span>: {'{'}</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;research_findings&quot;</span>: {'{'} <span style={{ color: '#93c5fd' }}>&quot;agent&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;research_agent&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;status&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;complete&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;data&quot;</span>: ... {'}'},</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;data_analysis&quot;</span>: {'{'} <span style={{ color: '#93c5fd' }}>&quot;agent&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;data_agent&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;status&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;in_progress&quot;</span> {'}'},</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;presentation&quot;</span>: {'{'} <span style={{ color: '#93c5fd' }}>&quot;agent&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;writer_agent&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;status&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;waiting&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;depends_on&quot;</span>: [<span style={{ color: '#fbbf24' }}>&quot;research_findings&quot;</span>, <span style={{ color: '#fbbf24' }}>&quot;data_analysis&quot;</span>] {'}'}</div>
                  <div>&nbsp;&nbsp;{'}'},</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;version&quot;</span>: <span style={{ color: '#c084fc' }}>7</span>  <span style={{ color: '#94a3b8' }}>{'// optimistic concurrency control'}</span></div>
                  <div>{'}'}</div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  2. Message Passing (Agent-to-Agent)
                </h3>
                <p>
                  For direct agent-to-agent communication, we use a message queue backed by{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip>. Each agent has an inbox topic. Messages
                  include the sender, a structured payload, and a correlation ID for tracking conversations
                  between agents.
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '20px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.7, color: '#e2e8f0', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', marginBottom: 8 }}>{'// Agent-to-Agent Message'}</div>
                  <div>{'{'}</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;msg_id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;msg_f2k9&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;from&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;research_agent_01&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;to&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;writer_agent_01&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;type&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;handoff&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;correlation_id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;sess_x7k2m&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;payload&quot;</span>: {'{'}</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;findings&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;Q4 revenue grew 15% YoY driven by enterprise segment...&quot;</span>,</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;instructions&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;Incorporate these findings into the executive summary section&quot;</span></div>
                  <div>&nbsp;&nbsp;{'}'}</div>
                  <div>{'}'}</div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  3. Debate Protocol (Adversarial Verification)
                </h3>
                <p>
                  For high-stakes outputs (financial analysis, legal documents, code review), two agents
                  independently produce results, then a third &quot;judge&quot; agent evaluates both, identifies
                  discrepancies, and synthesizes the final output. This pattern catches errors that a
                  single agent would miss.
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '16px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', color: '#e2e8f0' }}>
                  {'Agent A (Analyst) → produces Analysis V1'}<br />
                  {'Agent B (Critic)  → independently produces Analysis V2'}<br />
                  {'Agent C (Judge)   → compares V1 and V2, resolves conflicts → Final Analysis'}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Communication Overhead Analysis
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pattern</th>
                        <th>Msg Overhead</th>
                        <th>Extra LLM Calls</th>
                        <th>Latency Impact</th>
                        <th>Use When</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Blackboard</td>
                        <td>Low</td>
                        <td>0 extra</td>
                        <td>+50ms per read/write</td>
                        <td>Agents work on independent sub-tasks</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Message Passing</td>
                        <td>Medium</td>
                        <td>1-2 per handoff</td>
                        <td>+2-5s per handoff</td>
                        <td>Sequential agent pipeline</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Debate</td>
                        <td>High</td>
                        <td>3-6 extra</td>
                        <td>+15-30s total</td>
                        <td>High-stakes, accuracy-critical tasks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Deadlock Prevention</strong>
                    <br />
                    Multi-agent systems can deadlock when Agent A waits for Agent B&apos;s output while Agent B
                    waits for Agent A&apos;s output. The Orchestrator prevents this by: (1) enforcing a DAG
                    structure in the plan (no circular dependencies), (2) setting per-step timeouts (30s
                    default), and (3) implementing a global task timeout (5 minutes) that terminates all
                    agents and returns the best partial result.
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
                  The platform exposes both REST and WebSocket APIs. REST for task submission and
                  management, WebSocket for real-time streaming of agent progress. Internal service
                  communication uses <TechTooltip techId="grpc">gRPC</TechTooltip> for performance.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Core Endpoints
                </h3>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '20px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.8, color: '#e2e8f0', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', marginBottom: 12 }}>{'// === Task Management ==='}</div>
                  <div><span style={{ color: '#10b981' }}>POST</span> <span style={{ color: '#93c5fd' }}>/v1/tasks</span></div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Submit a new task. Returns task_id + WebSocket URL for streaming.</div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Body: {'{ "prompt": string, "tools": string[], "model": string, "budget_tokens": int }'}</div>
                  <div style={{ marginTop: 8 }}><span style={{ color: '#60a5fa' }}>GET</span> <span style={{ color: '#93c5fd' }}>/v1/tasks/{'{'}<span style={{ color: '#fbbf24' }}>task_id</span>{'}'}</span></div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Get task status, current step, token usage, and result (if complete).</div>
                  <div style={{ marginTop: 8 }}><span style={{ color: '#ef4444' }}>DELETE</span> <span style={{ color: '#93c5fd' }}>/v1/tasks/{'{'}<span style={{ color: '#fbbf24' }}>task_id</span>{'}'}</span></div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Cancel a running task. Terminates all active agents gracefully.</div>

                  <div style={{ color: '#94a3b8', marginTop: 20, marginBottom: 12 }}>{'// === Streaming ==='}</div>
                  <div><span style={{ color: '#c084fc' }}>WSS</span> <span style={{ color: '#93c5fd' }}>/v1/tasks/{'{'}<span style={{ color: '#fbbf24' }}>task_id</span>{'}'}/stream</span></div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Real-time stream of agent events: thoughts, actions, observations, approvals.</div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Events: task.started | step.thinking | step.action | step.result | task.complete</div>

                  <div style={{ color: '#94a3b8', marginTop: 20, marginBottom: 12 }}>{'// === Approvals ==='}</div>
                  <div><span style={{ color: '#10b981' }}>POST</span> <span style={{ color: '#93c5fd' }}>/v1/tasks/{'{'}<span style={{ color: '#fbbf24' }}>task_id</span>{'}'}/approvals/{'{'}<span style={{ color: '#fbbf24' }}>approval_id</span>{'}'}</span></div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Approve or reject a pending human-in-the-loop action.</div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Body: {'{ "decision": "approve" | "reject" | "modify", "modified_params": object }'}</div>

                  <div style={{ color: '#94a3b8', marginTop: 20, marginBottom: 12 }}>{'// === Tool Management ==='}</div>
                  <div><span style={{ color: '#10b981' }}>POST</span> <span style={{ color: '#93c5fd' }}>/v1/tools</span></div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Register a new tool with schema, safety classification, and execution config.</div>
                  <div style={{ marginTop: 8 }}><span style={{ color: '#60a5fa' }}>GET</span> <span style={{ color: '#93c5fd' }}>/v1/tools</span></div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>List all available tools for the authenticated organization.</div>

                  <div style={{ color: '#94a3b8', marginTop: 20, marginBottom: 12 }}>{'// === Memory ==='}</div>
                  <div><span style={{ color: '#60a5fa' }}>GET</span> <span style={{ color: '#93c5fd' }}>/v1/memory/{'{'}<span style={{ color: '#fbbf24' }}>user_id</span>{'}'}</span></div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Retrieve user long-term memories. Supports semantic search via query param.</div>
                  <div style={{ marginTop: 8 }}><span style={{ color: '#ef4444' }}>DELETE</span> <span style={{ color: '#93c5fd' }}>/v1/memory/{'{'}<span style={{ color: '#fbbf24' }}>user_id</span>{'}'}/{'{'}<span style={{ color: '#fbbf24' }}>memory_id</span>{'}'}</span></div>
                  <div style={{ color: '#94a3b8', marginLeft: 24 }}>Delete a specific memory entry (user data control / GDPR compliance).</div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Streaming Event Format
                </h3>
                <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: 12, padding: '20px 24px', margin: '16px 0', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.7, color: '#e2e8f0', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', marginBottom: 8 }}>{'// WebSocket event examples'}</div>
                  <div>{'{'} <span style={{ color: '#93c5fd' }}>&quot;event&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;step.thinking&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;step&quot;</span>: <span style={{ color: '#c084fc' }}>2</span>, <span style={{ color: '#93c5fd' }}>&quot;agent&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;research_agent&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;content&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;I need to search for recent market data...&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;tokens_used&quot;</span>: <span style={{ color: '#c084fc' }}>1247</span>, <span style={{ color: '#93c5fd' }}>&quot;elapsed_ms&quot;</span>: <span style={{ color: '#c084fc' }}>3420</span> {'}'}</div>
                  <div style={{ marginTop: 8 }}>{'{'} <span style={{ color: '#93c5fd' }}>&quot;event&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;step.action&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;step&quot;</span>: <span style={{ color: '#c084fc' }}>2</span>, <span style={{ color: '#93c5fd' }}>&quot;agent&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;research_agent&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;tool&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;web_search&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;params&quot;</span>: {'{'} <span style={{ color: '#93c5fd' }}>&quot;query&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;Q4 2025 SaaS market trends&quot;</span> {'}'} {'}'}</div>
                  <div style={{ marginTop: 8 }}>{'{'} <span style={{ color: '#93c5fd' }}>&quot;event&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;approval.required&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;approval_id&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;apr_9k2m&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;action&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;send_email&quot;</span>, <span style={{ color: '#93c5fd' }}>&quot;reason&quot;</span>: <span style={{ color: '#fbbf24' }}>&quot;Agent wants to send analysis to team@company.com&quot;</span>,</div>
                  <div>&nbsp;&nbsp;<span style={{ color: '#93c5fd' }}>&quot;timeout_sec&quot;</span>: <span style={{ color: '#c084fc' }}>300</span> {'}'}</div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why WebSocket over SSE?</strong>
                    <br />
                    Server-Sent Events (SSE) only support server-to-client communication. We need
                    bidirectional communication because the client must send approval decisions back to
                    the running task without making a separate REST call (which would add latency and
                    complexity). WebSocket provides this naturally, and the client can send approval
                    responses on the same connection that receives progress updates.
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
                  Scaling and Performance
                </h2>
                <p>
                  Scaling an agent orchestration platform differs from traditional web services because the
                  bottleneck is external LLM API throughput, not internal compute. Our scaling strategy
                  addresses each layer independently.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  LLM Provider Management
                </h3>
                <p>
                  The LLM Gateway sits between the orchestrator and external LLM providers, handling
                  rate limiting, load balancing, failover, and cost optimization:
                </p>
                <ul className="inline-list">
                  <li><strong>Multi-provider routing:</strong> Requests are routed across GPT-4, Claude, Gemini, and open-source models based on task complexity, latency requirements, and cost targets. A lightweight classifier (runs in 5ms) scores each request and selects the optimal provider.</li>
                  <li><strong>Rate limit management:</strong> Each provider has different rate limits (tokens/min, requests/min). The gateway maintains a token bucket per provider and queues requests when limits are approached rather than failing.</li>
                  <li><strong>Failover:</strong> If a provider returns 5xx errors or exceeds latency thresholds, traffic is automatically shifted to backup providers. Circuit breakers (half-open after 30s) prevent thundering herd on recovery.</li>
                  <li><strong>Prompt caching:</strong> Identical system prompts and tool descriptions are cached at the provider level (where supported). This reduces input tokens by 60-80% for repeated patterns, saving ~$100K/day at our scale.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Service Scaling Strategy
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th>Scaling Metric</th>
                        <th>Min / Max Replicas</th>
                        <th>Resource Profile</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Gateway</td>
                        <td>Requests per second</td>
                        <td>10 / 100</td>
                        <td>CPU-bound (TLS termination, auth)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Orchestrator</td>
                        <td>Active sessions</td>
                        <td>20 / 200</td>
                        <td>I/O-bound (WebSocket connections)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Planner</td>
                        <td>Planning queue depth</td>
                        <td>10 / 80</td>
                        <td>I/O-bound (LLM API calls)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent Workers</td>
                        <td>Pending step queue</td>
                        <td>50 / 500</td>
                        <td>I/O-bound (LLM + tool calls)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool Executors</td>
                        <td>Pending tool calls</td>
                        <td>100 / 5000</td>
                        <td>Mixed (CPU for code, I/O for APIs)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Classifier</td>
                        <td>Requests per second</td>
                        <td>5 / 50</td>
                        <td>GPU (lightweight ML model)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Token Cost Optimization
                </h3>
                <p>
                  With daily LLM costs of $150K-$600K, every optimization matters:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Optimization</th>
                        <th>Token Reduction</th>
                        <th>Cost Savings</th>
                        <th>Complexity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prompt caching</td>
                        <td>60-80% input tokens</td>
                        <td>~$90K/day</td>
                        <td style={{ color: '#10b981' }}>Low</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model routing (cheap for easy tasks)</td>
                        <td>N/A (cost per token drops)</td>
                        <td>~$60K/day</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context compression</td>
                        <td>40-60% for long sessions</td>
                        <td>~$30K/day</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Early termination</td>
                        <td>15-25% fewer steps</td>
                        <td>~$25K/day</td>
                        <td style={{ color: '#10b981' }}>Low</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool result caching</td>
                        <td>Avoids redundant tool calls</td>
                        <td>~$10K/day</td>
                        <td style={{ color: '#10b981' }}>Low</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>End-to-End Throughput Validation</strong>
                    <br />
                    Target: 10M tasks/day = ~116 tasks/second average.
                    <br />
                    With 200 Orchestrator replicas, each handling 250 concurrent sessions
                    (50K total), and average task duration of 120s:
                    <br />
                    Throughput = 50,000 sessions / 120s = 417 completions/second.
                    <br />
                    This provides 3.6x headroom over the average requirement and handles 10x peaks
                    (1,160 tasks/second) with autoscaling to 500 Orchestrator replicas.
                    <br /><br />
                    LLM bottleneck: 58K peak QPS across all providers. With 3 providers each offering
                    ~30K QPS capacity, total capacity is 90K QPS — sufficient with 55% headroom.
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
                  Every distributed system has bottlenecks. The key is to identify them proactively and
                  design mitigations before they become production incidents.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM provider rate limits</td>
                        <td style={{ color: '#ef4444' }}>Tasks queue up, latency spikes</td>
                        <td>Multi-provider load balancing. Request queuing with priority. Prompt caching to reduce call volume. Fallback to smaller/faster models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM provider outage</td>
                        <td style={{ color: '#ef4444' }}>Complete service degradation</td>
                        <td>Circuit breaker with automatic failover to backup provider. Graceful degradation: inform users of reduced capability. Session checkpointing allows resume on recovery.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="redis">Redis</TechTooltip> session store overload</td>
                        <td style={{ color: '#f59e0b' }}>Session state reads slow down</td>
                        <td>Redis Cluster with 6+ shards. Local read replicas per availability zone. Session state compression (gzip, 60% reduction). Tiered eviction: inactive sessions to <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="kafka">Kafka</TechTooltip> consumer lag</td>
                        <td style={{ color: '#f59e0b' }}>Agent steps delayed</td>
                        <td>Auto-scale consumer groups. Priority queues for premium users. Backpressure: reject new tasks when lag exceeds threshold. Monitor with <TechTooltip techId="prometheus">Prometheus</TechTooltip> alerts on consumer lag.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool execution container storms</td>
                        <td style={{ color: '#f59e0b' }}>Kubernetes pod scheduling delays</td>
                        <td>Pre-warmed container pool (maintain 500 idle containers). <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> node autoscaling. Tool result caching to avoid redundant executions. Container reuse for same-session sequential tool calls.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Runaway agent loops</td>
                        <td style={{ color: '#ef4444' }}>Token budget exhaustion</td>
                        <td>Hard limits: 50 steps, 500K tokens, 5 min timeout per task. Loop detection: if agent repeats same tool call with same params 3 times, force termination. Budget monitoring with real-time alerts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector DB query latency at scale</td>
                        <td style={{ color: '#f59e0b' }}>Memory retrieval slows down</td>
                        <td>HNSW index with 95% recall target. Partition vectors by user_id. Pre-fetch and cache top memories for active users in <TechTooltip techId="redis">Redis</TechTooltip>. Limit to top-10 results (2KB max injection).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Monitoring and Observability
                </h3>
                <p>
                  Agent systems produce uniquely complex traces. A single task may involve 50+ LLM calls
                  across multiple agents, each with different tools and models. We use{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> for metrics and{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip> for dashboards, with custom
                  agent-specific instrumentation:
                </p>
                <ul className="inline-list">
                  <li><strong>Token usage per task/user/org:</strong> Track input and output tokens separately across all LLM calls. Alert when daily spend exceeds budget thresholds (80%, 90%, 100%).</li>
                  <li><strong>Planning success rate:</strong> Track what percentage of generated plans pass validation on the first attempt. Alert if it drops below 80% (indicates model quality regression).</li>
                  <li><strong>Tool invocation failure rate:</strong> Per-tool failure rates and latency distributions. Alert on 5% failure rate for any tool — indicates external service degradation.</li>
                  <li><strong>End-to-end task completion rate:</strong> What percentage of submitted tasks complete successfully vs timeout/error/cancel. Target: 95%+ completion within 5 minutes.</li>
                  <li><strong>Agent step latency distribution:</strong> P50/P95/P99 for each phase (planning, reasoning, tool execution, memory retrieval). Identify latency regressions early.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Trace Visualization</strong>
                    <br />
                    Standard distributed tracing (Jaeger, Zipkin) shows service-to-service spans. For
                    agent systems, we need an additional layer: the <strong>reasoning trace</strong>, showing
                    the agent&apos;s thoughts, tool selection rationale, and decision points. We implement a
                    custom trace viewer in <TechTooltip techId="grafana">Grafana</TechTooltip> that overlays
                    the agent&apos;s reasoning on top of the infrastructure trace, enabling engineers to debug
                    both &quot;why did the agent do this?&quot; and &quot;why was this slow?&quot; from a single view.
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
                  Trade-offs and Decisions
                </h2>
                <p>
                  Every architecture involves trade-offs. An interviewer wants to see that you understand
                  the alternatives and can articulate why you chose one approach over another.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Choice Made</th>
                        <th>Alternative</th>
                        <th>Why This Choice</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan-then-execute vs pure ReAct</td>
                        <td style={{ color: '#10b981' }}>Hybrid: plan for complex, ReAct for simple</td>
                        <td>Always ReAct (no upfront planning)</td>
                        <td>Upfront planning enables parallel execution and cost estimation. Pure ReAct is sequential and unpredictable in length. Hybrid gives the best of both.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Session state in Redis vs DB</td>
                        <td style={{ color: '#10b981' }}><TechTooltip techId="redis">Redis</TechTooltip> with PG backup</td>
                        <td>PostgreSQL only</td>
                        <td>Agent steps read/write state every 1-10s. PG latency (10-50ms) vs Redis (1-5ms) adds up over 30+ steps. PG backup for crash recovery and session resume.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single LLM provider vs multi</td>
                        <td style={{ color: '#10b981' }}>Multi-provider with smart routing</td>
                        <td>Single provider (simpler)</td>
                        <td>No single provider offers 99.9% uptime. Multi-provider gives failover, cost optimization (route easy tasks to cheaper models), and avoids vendor lock-in.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool execution: containers vs VMs</td>
                        <td style={{ color: '#10b981' }}><TechTooltip techId="docker">Docker</TechTooltip> containers on K8s</td>
                        <td>MicroVMs (Firecracker)</td>
                        <td>Containers offer 100-500ms cold start vs 125ms for Firecracker. But K8s gives us orchestration, auto-scaling, and resource management out of the box. Firecracker adds operational complexity we do not need yet.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory: vector DB vs full-text search</td>
                        <td style={{ color: '#10b981' }}>Vector DB for semantic + PG for structured</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> only</td>
                        <td>Vector search captures semantic meaning (&quot;prefers Python&quot; matches &quot;what language for data?&quot;). Full-text search requires exact keyword overlap. Vector DB + PG gives both semantic and structured retrieval.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent communication</td>
                        <td style={{ color: '#10b981' }}>Centralized via Orchestrator</td>
                        <td>Peer-to-peer between agents</td>
                        <td>Centralized routing through the Orchestrator provides a single point for safety validation, monitoring, and deadlock detection. P2P would require every agent to implement these concerns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming protocol</td>
                        <td style={{ color: '#10b981' }}>WebSocket</td>
                        <td>Server-Sent Events (SSE)</td>
                        <td>Need bidirectional communication for human-in-the-loop approvals. SSE is server-to-client only. WebSocket adds connection management complexity but enables approval flows on the same connection.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Strategy</strong>
                    <br />
                    When presenting trade-offs, use the framework: <strong>&quot;We chose X over Y because
                    of constraint Z.&quot;</strong> For example: &quot;We chose multi-provider routing over a
                    single provider because our 99.9% availability requirement means we cannot tolerate
                    any single provider&apos;s downtime. The added complexity of provider abstraction is
                    justified by the reliability improvement.&quot; This demonstrates that your decisions
                    are grounded in requirements, not preferences.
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
                <p>
                  Explore the key technologies and concepts used in this design:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'docker', name: 'Docker', icon: '🐋' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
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

export default AIAgentOrchestration;
