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
  { id: 'agent-architecture', label: 'Agent Architecture' },
  { id: 'communication', label: 'Inter-Agent Communication' },
  { id: 'task-decomposition', label: 'Task Decomposition & Planning' },
  { id: 'shared-memory', label: 'Shared Memory & Knowledge Base' },
  { id: 'conflict-resolution', label: 'Conflict Resolution & Consensus' },
  { id: 'architecture-diagram', label: 'System Architecture' },
  { id: 'api', label: 'API Design' },
  { id: 'evaluation', label: 'Evaluation & Debugging' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function MultiAgentSystem() {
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
            <h1 className="problem-detail__title">Design a Multi-Agent AI System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #79</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">OpenAI, Anthropic, Google, Microsoft, AutoGPT</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Distributed Systems</span>
              <span className="tag tag--scalability">Architecture</span>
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
                    <span className="summary-box__item-value">Design a system where multiple specialized AI agents collaborate to solve complex tasks</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10K concurrent sessions, 50+ agents per task, sub-5s orchestration latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Agent coordination, task decomposition, shared memory, conflict resolution, token budget management</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">LLM APIs, Vector DB, Redis, Kafka, gRPC, Kubernetes, Prometheus</span>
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
                  A multi-agent AI system is an architecture in which multiple specialized AI agents, each with
                  distinct capabilities, knowledge domains, and tool access, collaborate to accomplish tasks that
                  no single agent could handle effectively alone. Rather than building a monolithic general-purpose
                  agent, the system decomposes complex problems into sub-tasks and delegates them to purpose-built
                  agents that communicate through structured protocols.
                </p>
                <p>
                  This paradigm has emerged as a dominant pattern in production AI systems. Companies like OpenAI
                  (with their Assistants API and Swarm framework), Anthropic (with tool-use orchestration and
                  multi-turn workflows), Google (with Vertex AI Agent Builder), and Microsoft (with AutoGen and
                  Semantic Kernel) are all investing heavily in multi-agent architectures. The open-source
                  ecosystem (AutoGPT, CrewAI, LangGraph) has further accelerated adoption.
                </p>
                <p>
                  The fundamental insight is that <strong>specialization beats generalization</strong> at scale.
                  A code-generation agent fine-tuned on programming tasks with access to a code interpreter will
                  outperform a general-purpose agent asked to both write code and analyze financial data. By
                  composing multiple specialized agents behind an orchestrator, the system achieves emergent
                  capabilities that exceed the sum of its parts.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This is not a traditional distributed systems problem. The interviewer expects you to reason about
                    both the infrastructure layer (how agents communicate, scale, and persist state) and the AI layer
                    (how agents reason, plan, and resolve conflicts). Be prepared to discuss token economics, LLM
                    latency budgets, and prompt engineering alongside Kafka topics and gRPC contracts.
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
                  Designing a multi-agent system requires thinking at two distinct levels simultaneously: the
                  <strong> infrastructure level</strong> (how do agents run, communicate, and scale?) and the
                  <strong> cognitive level</strong> (how do agents reason, plan, and collaborate?). Here is the
                  systematic mental model to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Identify the Core Interaction Patterns
                </h3>
                <p>
                  Before choosing any technology, we need to understand how agents interact. Multi-agent systems
                  exhibit a small number of fundamental patterns:
                </p>
                <ul className="inline-list">
                  <li><strong>Orchestrator-Worker:</strong> A central orchestrator decomposes tasks and delegates to specialist agents. The orchestrator synthesizes results. This is the most common pattern in production (used by AutoGen, CrewAI).</li>
                  <li><strong>Peer-to-Peer:</strong> Agents communicate directly with each other without a central coordinator. More resilient but harder to debug and reason about. Used in simulation environments and swarm intelligence.</li>
                  <li><strong>Blackboard:</strong> Agents read from and write to a shared knowledge store. Each agent monitors the blackboard for relevant updates and contributes when it can. Classic AI architecture pattern from the 1980s, now revived with vector databases.</li>
                  <li><strong>Pipeline:</strong> Agents are arranged in a sequential chain where each agent transforms the output of the previous one. Simple but brittle; no feedback loops.</li>
                </ul>
                <p>
                  For our system, we will use a <strong>hybrid orchestrator-blackboard pattern</strong>. The
                  orchestrator handles task decomposition and agent selection, while a shared memory store
                  (blackboard) allows agents to share intermediate results without routing everything through the
                  orchestrator. This gives us the debuggability of centralized coordination with the efficiency
                  of shared state.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Expectation</strong>
                    When you name these patterns and explain why you chose a hybrid, the interviewer knows you
                    understand the design space. Most candidates jump straight to "agents talk to each other"
                    without articulating the architectural pattern. This distinction separates senior from junior
                    answers.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all aspects of a multi-agent system are equally challenging. We rank them to know
                  where to focus design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Decomposition and Planning</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>An LLM must break ambiguous user requests into precise, actionable sub-tasks with correct dependency ordering. Errors here cascade to every downstream agent. No amount of good agent design compensates for a bad plan.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conflict Resolution and Consensus</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>When agents produce contradictory outputs (e.g., a research agent says "use PostgreSQL" while an architecture agent recommends "use MongoDB"), the system needs a principled way to reconcile. This is not a traditional distributed consensus problem; it is a semantic reasoning problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared Memory and Context</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Each agent has a limited context window. The shared memory must surface the right information to the right agent at the right time. Too much context wastes tokens and degrades quality; too little context causes agents to produce irrelevant outputs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token Budget Management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Each LLM call costs tokens (money and latency). A complex task might require 50+ agent invocations. Without budgeting, costs explode and latency becomes unacceptable. Must balance thoroughness with efficiency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent Routing and Selection</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Given 20+ available agents, the orchestrator must select the right subset for each task. Misrouting wastes resources and produces poor results. Requires understanding agent capabilities and matching them to task requirements.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure and Scaling</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Standard</td>
                        <td>Running containers, managing message queues, and auto-scaling are well-understood problems. The challenge is specific to the AI domain constraints, not the infrastructure itself.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Task decomposition and conflict resolution are where 70% of
                  interview depth should focus. These are the uniquely hard problems of multi-agent systems
                  that do not exist in traditional distributed systems.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from the AI Domain
                </h3>
                <p>
                  Multi-agent systems have constraints unlike any traditional web service:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>LLM latency floor:</strong> Even the fastest LLM call takes 500ms-2s for a meaningful
                    response. A pipeline of 5 sequential agent calls means 2.5-10s minimum. This forces us to
                    parallelize agent execution wherever task dependencies allow.
                  </li>
                  <li>
                    <strong>Token economics:</strong> GPT-4-class models cost $10-30 per million input tokens.
                    A complex task with 50 agent calls, each consuming 4K tokens of context, costs $2-6 per
                    task execution. At 10K concurrent sessions, this is $20K-60K per hour in LLM costs alone.
                    Token budgeting is not optional; it is existential.
                  </li>
                  <li>
                    <strong>Non-determinism:</strong> The same agent with the same input may produce different
                    outputs. Traditional retry logic assumes idempotency; LLM calls are inherently stochastic.
                    We need validation and quality checks, not just retries.
                  </li>
                  <li>
                    <strong>Context window limits:</strong> Even with 128K-token windows, agents cannot hold the
                    entire history of a multi-step task. We need a memory architecture that selectively surfaces
                    relevant context.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Constraint-Driven Design Principle</strong>
                    Every architectural decision must be traceable to a specific constraint. We use a vector
                    database for shared memory not because it is trendy, but because agents need semantic
                    retrieval of relevant context within a limited token budget. The constraint forced the
                    choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design the System Top-Down
                </h3>
                <p>
                  With patterns and constraints established, we design from the outside in:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Define Agent Roles and Capabilities',
                      desc: 'Specify each agent type: what it can do, what tools it has access to, what its system prompt contains, and what its output schema looks like. This is the "contract" each agent fulfills.',
                    },
                    {
                      title: 'Design the Orchestrator',
                      desc: 'The orchestrator receives user tasks, creates execution plans, selects agents, manages dependencies, and synthesizes final outputs. It is the brain of the system.',
                    },
                    {
                      title: 'Design Inter-Agent Communication',
                      desc: 'Define message formats, routing protocols, and the communication bus. Choose between synchronous (gRPC) for low-latency agent-to-agent calls and asynchronous (Kafka) for fan-out and event-driven coordination.',
                    },
                    {
                      title: 'Design Shared Memory Architecture',
                      desc: 'Build the knowledge base that agents read from and write to. Combine vector storage for semantic retrieval, structured storage for task state, and episodic memory for conversation history.',
                    },
                    {
                      title: 'Design Safety, Evaluation, and Debugging',
                      desc: 'Instrument every agent call with traces, metrics, and quality scores. Build a safety layer that validates agent outputs before they reach users. This is where production systems differ from prototypes.',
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
                    Candidates often design the agent architecture without discussing how agents share context.
                    Without shared memory, each agent operates in isolation and produces outputs that are
                    inconsistent with the work other agents have done. The shared memory layer is as critical
                    as the agents themselves.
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 20, marginBottom: 12, color: '#60a5fa' }}>
                  Functional Requirements
                </h3>
                <ul className="inline-list">
                  <li>Accept complex user tasks in natural language and decompose them into sub-tasks</li>
                  <li>Maintain a registry of specialized agents with distinct capabilities (research, code generation, data analysis, review, writing, etc.)</li>
                  <li>Dynamically select and invoke the appropriate agents for each sub-task</li>
                  <li>Enable agents to communicate with each other through structured message protocols</li>
                  <li>Provide a shared knowledge base that agents can read from and write to</li>
                  <li>Resolve conflicts when agents produce contradictory outputs</li>
                  <li>Synthesize agent outputs into a coherent final response</li>
                  <li>Support iterative refinement: agents can request re-execution of earlier steps</li>
                  <li>Maintain conversation history and session state across multi-turn interactions</li>
                  <li>Expose tool-use capabilities (web search, code execution, file I/O, API calls) to agents</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Non-Functional Requirements
                </h3>
                <ul className="inline-list">
                  <li><strong>Latency:</strong> End-to-end task completion within 30 seconds for standard tasks; orchestration overhead under 5 seconds excluding LLM inference time</li>
                  <li><strong>Throughput:</strong> Support 10,000 concurrent task sessions with 50+ agent invocations per session</li>
                  <li><strong>Cost Efficiency:</strong> Token budget management to keep average cost per task under $1 for standard complexity</li>
                  <li><strong>Reliability:</strong> Graceful degradation when individual agents fail; task-level retries with quality validation</li>
                  <li><strong>Observability:</strong> Full trace of every agent invocation, including prompts, responses, latency, token counts, and quality scores</li>
                  <li><strong>Safety:</strong> Output validation layer preventing harmful, incorrect, or policy-violating responses from reaching users</li>
                  <li><strong>Extensibility:</strong> Adding a new agent type should require only configuration, not code changes to the orchestrator</li>
                  <li><strong>Determinism (where possible):</strong> Given the same task and temperature=0, the system should produce consistent execution plans even if individual agent outputs vary</li>
                </ul>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Scoping for the Interview</strong>
                    In a 45-minute interview, focus on the orchestrator, agent architecture, shared memory, and
                    conflict resolution. Mention tool-use and safety as important but defer deep dives unless
                    the interviewer asks. The core design challenge is agent coordination, not individual
                    agent implementation.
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
                  <span className="content-section__title-icon">🔢</span>
                  Capacity Estimation
                </h2>
                <p>
                  Capacity estimation for multi-agent systems differs fundamentally from traditional web services.
                  The bottleneck is not CPU or disk I/O but LLM inference cost and latency. Let us derive the
                  numbers.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Sessions</td>
                        <td>10,000</td>
                        <td>Target load for production multi-agent platform</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Agents per Task</td>
                        <td>8-12</td>
                        <td>Orchestrator + 3-5 specialist agents + reviewer + synthesizer, some with retries</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg LLM Calls per Task</td>
                        <td>15-50</td>
                        <td>Each agent may make 2-5 LLM calls (planning, execution, self-verification)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Tokens per LLM Call</td>
                        <td>4,000 input / 1,500 output</td>
                        <td>System prompt (~1K) + task context (~2K) + agent memory (~1K); output varies</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Tokens per Task</td>
                        <td>~165K input / ~45K output</td>
                        <td>30 calls x 5,500 avg tokens per call</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM Cost per Task</td>
                        <td>$0.50 - $2.00</td>
                        <td>At $10/M input, $30/M output tokens (GPT-4 class pricing)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak LLM QPS</td>
                        <td>~5,000</td>
                        <td>10K sessions x 30 calls / 60s avg session duration</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Agent Response Latency</td>
                        <td>800ms - 3s</td>
                        <td>Depends on model size: small models ~800ms, GPT-4 class ~2-3s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>End-to-End Task Latency</td>
                        <td>8-30s</td>
                        <td>Critical path of 4-10 sequential agent calls (parallelism reduces wall-clock time)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Coordination Overhead</td>
                        <td>500ms - 2s</td>
                        <td>Orchestrator planning + message routing + memory reads/writes (non-LLM time)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared Memory Storage</td>
                        <td>~500GB</td>
                        <td>10K sessions x 50KB avg task context, plus vector embeddings (10x overhead for indexing)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hourly LLM Spend (peak)</td>
                        <td>$5,000 - $20,000</td>
                        <td>10K tasks/hour x $0.50-$2.00 per task</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Cost Is the Dominant Constraint</strong>
                    Unlike traditional systems where compute is cheap and engineering time is expensive, multi-agent
                    systems face the opposite: the marginal cost of each LLM call is significant. A poorly designed
                    orchestrator that makes unnecessary agent calls can 10x your costs. Token budget management
                    is not an optimization; it is a core architectural requirement.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  Latency Budget Breakdown
                </h3>
                <p>
                  For a target end-to-end latency of 15 seconds on a standard task, here is how the budget is allocated:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Phase</th>
                        <th>Budget</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task parsing and plan generation</td>
                        <td>2-3s</td>
                        <td>Single LLM call by orchestrator to create execution plan</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent selection and context assembly</td>
                        <td>200-500ms</td>
                        <td>Registry lookup + vector search for relevant memory + prompt construction</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parallel agent execution (wave 1)</td>
                        <td>2-4s</td>
                        <td>Independent sub-tasks run concurrently; wall-clock = slowest agent</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dependent agent execution (wave 2-3)</td>
                        <td>4-8s</td>
                        <td>Agents that depend on wave 1 outputs; 2-3 sequential waves</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conflict resolution (if needed)</td>
                        <td>1-2s</td>
                        <td>Arbiter agent resolves contradictions; skipped if no conflicts</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Output synthesis and safety check</td>
                        <td>1-2s</td>
                        <td>Synthesizer agent + safety validation layer</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AGENT ARCHITECTURE ============ */}
          <section id="agent-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Agent Architecture
                </h2>
                <p>
                  Each agent in the system is a self-contained unit with a defined role, capabilities, tool
                  access, and output contract. The architecture follows the principle of <strong>role
                  specialization</strong>: each agent does one thing well rather than many things adequately.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Agent Definition Schema
                </h3>
                <p>
                  Every agent is defined declaratively through a configuration that specifies its identity,
                  capabilities, and constraints:
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Agent Definition (stored in Agent Registry)
{
  "agent_id": "code-gen-v3",
  "role": "Code Generator",
  "description": "Generates production-quality code from specifications",
  "model": "gpt-4-turbo",
  "temperature": 0.2,
  "max_output_tokens": 4096,
  "system_prompt": "You are a senior software engineer...",
  "capabilities": [
    "code_generation",
    "code_review",
    "refactoring",
    "test_writing"
  ],
  "tools": [
    "code_interpreter",
    "file_system",
    "git_operations"
  ],
  "input_schema": {
    "task_description": "string",
    "language": "string",
    "constraints": "string[]",
    "existing_code_context": "string?"
  },
  "output_schema": {
    "code": "string",
    "explanation": "string",
    "test_cases": "string[]",
    "confidence_score": "float"
  },
  "token_budget": 8000,
  "timeout_ms": 30000,
  "retry_policy": {
    "max_retries": 2,
    "retry_on": ["timeout", "rate_limit", "low_confidence"]
  }
}`}
                </pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Core Agent Types
                </h3>
                <p>
                  The system defines a taxonomy of agent roles. Each role is optimized for a specific class of
                  sub-tasks:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Agent Type</th>
                        <th>Model</th>
                        <th>Avg Latency</th>
                        <th>Token Budget</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Orchestrator</td>
                        <td>GPT-4 class</td>
                        <td>2-3s</td>
                        <td>6,000</td>
                        <td>Task decomposition, plan generation, agent selection, result synthesis</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Research Agent</td>
                        <td>GPT-4 class</td>
                        <td>3-5s</td>
                        <td>10,000</td>
                        <td>Web search, document analysis, fact gathering, citation tracking</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code Agent</td>
                        <td>Specialized code model</td>
                        <td>1-3s</td>
                        <td>8,000</td>
                        <td>Code generation, debugging, refactoring, test writing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Analysis Agent</td>
                        <td>GPT-4 class</td>
                        <td>2-4s</td>
                        <td>8,000</td>
                        <td>Data analysis, reasoning over structured data, calculations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Review Agent</td>
                        <td>GPT-4 class</td>
                        <td>1-2s</td>
                        <td>6,000</td>
                        <td>Quality checks, fact verification, consistency validation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Writing Agent</td>
                        <td>GPT-4 class</td>
                        <td>2-3s</td>
                        <td>8,000</td>
                        <td>Technical writing, summarization, report generation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Agent</td>
                        <td>Fast classifier</td>
                        <td>200-500ms</td>
                        <td>2,000</td>
                        <td>Output validation, policy compliance, PII detection</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Arbiter Agent</td>
                        <td>GPT-4 class</td>
                        <td>2-3s</td>
                        <td>8,000</td>
                        <td>Conflict resolution between agents, tie-breaking, final judgment</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Agent Lifecycle
                </h3>
                <p>
                  Each agent invocation follows a standardized lifecycle that ensures consistency and observability:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Context Assembly',
                      desc: 'The orchestrator assembles the agent\'s input: system prompt + task-specific instructions + relevant shared memory + tool definitions. This is where token budget management happens; context is pruned to fit the budget.',
                    },
                    {
                      title: 'LLM Inference',
                      desc: 'The assembled prompt is sent to the LLM. The agent may perform multi-step reasoning (chain-of-thought) or invoke tools (function calling). Each tool invocation is a sub-step within the agent\'s execution.',
                    },
                    {
                      title: 'Output Validation',
                      desc: 'The agent\'s raw output is validated against its output schema. A confidence score is computed. If the output fails validation or the confidence is below threshold, a retry is triggered.',
                    },
                    {
                      title: 'Memory Write-Back',
                      desc: 'Valid outputs are written to the shared memory store, tagged with the agent ID, task ID, timestamp, and relevance metadata. Other agents can now discover and use this output.',
                    },
                    {
                      title: 'Telemetry Emission',
                      desc: 'Latency, token usage, quality scores, and the full prompt/response pair are emitted to the observability pipeline. This powers debugging, cost tracking, and agent performance evaluation.',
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

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Design Decision: Stateless Agents</strong>
                    Agents themselves are stateless. All state lives in the shared memory store and session
                    context. This means any agent instance can handle any request, enabling horizontal scaling
                    and eliminating the need for sticky sessions. The tradeoff is that context assembly adds
                    200-500ms of overhead per agent call.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INTER-AGENT COMMUNICATION ============ */}
          <section id="communication">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Inter-Agent Communication
                </h2>
                <p>
                  Agents do not communicate directly via shared memory alone. They exchange structured messages
                  through a communication layer that supports multiple interaction patterns. The communication
                  design determines the system's flexibility, debuggability, and performance characteristics.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Message Protocol
                </h3>
                <p>
                  All inter-agent messages follow a standardized envelope format:
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Agent Message Envelope
{
  "message_id": "msg-uuid-v4",
  "session_id": "session-uuid",
  "task_id": "task-uuid",
  "from_agent": "research-agent-v2",
  "to_agent": "orchestrator",        // or "broadcast"
  "message_type": "TASK_RESULT",      // TASK_ASSIGN | TASK_RESULT |
                                       // CLARIFICATION_REQUEST |
                                       // CONFLICT_REPORT | STATUS_UPDATE
  "timestamp": "2026-02-16T10:30:00Z",
  "payload": {
    "sub_task_id": "st-003",
    "status": "completed",
    "result": { ... },
    "confidence": 0.87,
    "tokens_used": { "input": 3200, "output": 1100 },
    "latency_ms": 2340
  },
  "metadata": {
    "trace_id": "trace-uuid",
    "parent_span_id": "span-uuid",
    "priority": "high",
    "ttl_seconds": 300
  }
}`}
                </pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Communication Patterns
                </h3>
                <p>
                  The system supports three communication patterns, each optimized for different interaction types:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pattern</th>
                        <th>Implementation</th>
                        <th>Latency</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Request-Reply</td>
                        <td><TechTooltip techId="grpc">gRPC</TechTooltip> with protobuf</td>
                        <td>5-50ms overhead</td>
                        <td>Orchestrator assigns task to agent and awaits result. Used for synchronous agent execution where the caller needs the result before proceeding.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pub/Sub (Fan-out)</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> topics</td>
                        <td>10-100ms overhead</td>
                        <td>Orchestrator publishes sub-tasks to topic; multiple agents consume independently. Used for parallel execution of independent sub-tasks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared Blackboard</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> pub/sub + vector DB</td>
                        <td>1-10ms overhead</td>
                        <td>Agents write results to shared memory; other agents subscribe to updates on relevant keys. Used for loose coupling where agents react to new information asynchronously.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Communication Bus Architecture
                </h3>
                <p>
                  The communication bus is the backbone of inter-agent coordination. It is implemented as a
                  layered system:
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Communication Bus - Layered Architecture

Layer 1: Transport (gRPC / Kafka / Redis Pub/Sub)
  - gRPC for synchronous request-reply (agent <-> orchestrator)
  - Kafka for async fan-out (orchestrator -> agent pool)
  - Redis Pub/Sub for real-time blackboard notifications

Layer 2: Message Router
  - Routes messages based on agent capabilities and load
  - Implements priority queuing (safety checks > user tasks)
  - Dead-letter queue for failed deliveries

Layer 3: Serialization (Protocol Buffers)
  - Typed message schemas for each message_type
  - Backward-compatible schema evolution
  - Compact binary format (50-70% smaller than JSON)

Layer 4: Middleware
  - Authentication (agent identity verification via mTLS)
  - Rate limiting (per-agent, per-session token budgets)
  - Tracing (OpenTelemetry span propagation)
  - Circuit breaking (prevent cascade failures)`}
                </pre>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Kafka for Fan-Out</strong>
                    When the orchestrator identifies 5 independent sub-tasks, it publishes them to a{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> topic partitioned by agent type. Each agent
                    type has a consumer group that pulls tasks. This decouples the orchestrator from agent
                    availability: if the code agent pool is temporarily at capacity, tasks queue in Kafka
                    rather than blocking the orchestrator. The orchestrator awaits completion events on a
                    separate response topic.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Message Flow Example
                </h3>
                <p>
                  Here is a concrete example of how messages flow for a task: &quot;Build a REST API for user
                  management with tests&quot;:
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`1. User -> Orchestrator: TASK_SUBMIT
   "Build a REST API for user management with tests"

2. Orchestrator (internal): LLM call to decompose task
   Plan: [design_api, write_code, write_tests, review_code]
   Dependencies: write_code depends on design_api
                 write_tests depends on write_code
                 review_code depends on write_code

3. Orchestrator -> Kafka(design-tasks): TASK_ASSIGN
   { sub_task: "design_api", agent_type: "analysis" }

4. Analysis Agent -> Orchestrator: TASK_RESULT
   { result: { endpoints: [...], schemas: {...} }, confidence: 0.92 }

5. Orchestrator -> Kafka(code-tasks): TASK_ASSIGN (x2, parallel)
   { sub_task: "write_code", context: design_result }
   { sub_task: "write_tests", context: design_result }

6. Code Agent -> Shared Memory: MEMORY_WRITE
   { key: "api_code", value: "...", agent: "code-gen-v3" }

7. Code Agent -> Orchestrator: TASK_RESULT
   { result: { code: "...", files: [...] }, confidence: 0.88 }

8. Review Agent -> Orchestrator: TASK_RESULT
   { result: { issues: [...], approved: true }, confidence: 0.95 }

9. Orchestrator -> User: TASK_COMPLETE
   { synthesized_result: { ... } }`}
                </pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TASK DECOMPOSITION & PLANNING ============ */}
          <section id="task-decomposition">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗂️</span>
                  Task Decomposition and Planning
                </h2>
                <p>
                  Task decomposition is the single most critical function of the orchestrator. A bad plan
                  produces bad results regardless of how good individual agents are. The orchestrator must
                  convert an ambiguous natural language request into a precise, dependency-aware execution plan.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Hierarchical Task Network (HTN)
                </h3>
                <p>
                  We model task decomposition as a Hierarchical Task Network. The orchestrator performs recursive
                  decomposition: a high-level task is broken into sub-tasks, which may themselves be decomposed
                  further until reaching atomic actions that a single agent can execute.
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Hierarchical Task Network - Example

Root Task: "Analyze our Q4 sales data and create a presentation"
|
├── Sub-Task 1: "Gather and clean Q4 sales data"
│   ├── Atomic: "Query sales database for Q4 records"    -> Data Agent
│   └── Atomic: "Clean and validate data"                -> Data Agent
|
├── Sub-Task 2: "Perform statistical analysis"
│   ├── Atomic: "Calculate key metrics (revenue, growth)" -> Analysis Agent
│   ├── Atomic: "Identify trends and anomalies"           -> Analysis Agent
│   └── Atomic: "Generate visualizations"                 -> Code Agent
|
├── Sub-Task 3: "Research industry benchmarks"
│   └── Atomic: "Find Q4 industry comparisons"           -> Research Agent
|
└── Sub-Task 4: "Create presentation"
    ├── Atomic: "Write executive summary"                 -> Writing Agent
    ├── Atomic: "Compile slides with data + narrative"    -> Writing Agent
    └── Atomic: "Review for accuracy and consistency"     -> Review Agent

Dependencies:
  Sub-Task 2 depends on Sub-Task 1
  Sub-Task 4 depends on Sub-Tasks 2 and 3
  Sub-Tasks 1 and 3 are independent (can run in parallel)`}
                </pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Plan Graph Representation
                </h3>
                <p>
                  The execution plan is represented as a directed acyclic graph (DAG) where nodes are sub-tasks
                  and edges are dependencies. This representation enables the scheduler to identify which tasks
                  can run in parallel and which must be sequential.
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Plan Graph Data Structure
{
  "plan_id": "plan-uuid",
  "task_id": "task-uuid",
  "created_at": "2026-02-16T10:30:00Z",
  "nodes": [
    {
      "node_id": "n1",
      "sub_task": "Query sales database for Q4 records",
      "agent_type": "data",
      "estimated_tokens": 3000,
      "estimated_latency_ms": 2000,
      "dependencies": [],
      "status": "pending"
    },
    {
      "node_id": "n2",
      "sub_task": "Clean and validate data",
      "agent_type": "data",
      "estimated_tokens": 2500,
      "dependencies": ["n1"],
      "status": "pending"
    },
    {
      "node_id": "n3",
      "sub_task": "Find Q4 industry comparisons",
      "agent_type": "research",
      "estimated_tokens": 5000,
      "dependencies": [],
      "status": "pending"
    }
    // ... more nodes
  ],
  "edges": [
    { "from": "n1", "to": "n2" },
    { "from": "n2", "to": "n4" },
    { "from": "n3", "to": "n7" }
    // ... more edges
  ],
  "estimated_total_tokens": 45000,
  "estimated_total_latency_ms": 18000,
  "critical_path": ["n1", "n2", "n4", "n5", "n7", "n8", "n9"]
}`}
                </pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Adaptive Re-Planning
                </h3>
                <p>
                  Plans are not static. The orchestrator monitors execution and re-plans when conditions change:
                </p>
                <ul className="inline-list">
                  <li><strong>Agent failure:</strong> If an agent fails or returns low-confidence results, the orchestrator can reassign the sub-task to a different agent or decompose it further into simpler steps.</li>
                  <li><strong>New information:</strong> If an agent discovers that the task is more complex than anticipated (e.g., the sales data spans multiple databases), it sends a CLARIFICATION_REQUEST and the orchestrator re-plans with the new information.</li>
                  <li><strong>Budget exhaustion:</strong> If the token budget is being consumed faster than expected, the orchestrator can simplify remaining sub-tasks, switch to cheaper models for non-critical agents, or terminate low-priority branches.</li>
                  <li><strong>Conflict detection:</strong> If two agents produce contradictory results, the orchestrator inserts an arbiter step into the plan to resolve the conflict before downstream agents consume the disputed information.</li>
                </ul>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Plan Quality Metrics</strong>
                    The orchestrator tracks plan quality over time: what percentage of plans complete successfully
                    without re-planning? What is the average number of re-plans per task? Plans that require
                    frequent re-planning indicate that the decomposition prompt needs improvement. This is a
                    feedback loop for continuous system improvement.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SHARED MEMORY & KNOWLEDGE BASE ============ */}
          <section id="shared-memory">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Shared Memory and Knowledge Base
                </h2>
                <p>
                  The shared memory layer is the central nervous system of the multi-agent architecture. It
                  enables agents to share context, build on each other&apos;s work, and maintain coherence across
                  a complex multi-step task. Without it, each agent operates in isolation and the system
                  produces fragmented, inconsistent outputs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Three-Tier Memory Architecture
                </h3>
                <p>
                  We use a three-tier memory system, each tier optimized for a different access pattern:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Storage</th>
                        <th>Access Pattern</th>
                        <th>Latency</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Store (Semantic Memory)</td>
                        <td>Pinecone / pgvector</td>
                        <td>Similarity search</td>
                        <td>10-50ms</td>
                        <td>Retrieve contextually relevant information from past agent outputs, documents, and knowledge bases. Agents query with natural language and get the most relevant chunks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Structured DB (Task State)</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                        <td>Key-value and relational queries</td>
                        <td>1-5ms</td>
                        <td>Store task execution state, plan graphs, agent outputs with metadata, and session data. Supports complex queries like &quot;all outputs from code agents in this session.&quot;</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Episodic Memory (Conversation)</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> (with TTL)</td>
                        <td>Ordered sequence reads</td>
                        <td>0.5-2ms</td>
                        <td>Store the running conversation history and recent agent interactions for the current session. Fast sequential access for building agent context windows. Auto-expires after session ends.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Context Assembly Pipeline
                </h3>
                <p>
                  When an agent is invoked, the shared memory layer assembles its context through a multi-step
                  pipeline. This is where token budget management is enforced:
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Context Assembly Pipeline

function assembleAgentContext(agent, subTask, session) {
  const budget = agent.token_budget;
  let remaining = budget;
  const context = [];

  // 1. System prompt (fixed cost, always included)
  context.push(agent.system_prompt);          // ~1000 tokens
  remaining -= 1000;

  // 2. Task-specific instructions (from orchestrator)
  context.push(subTask.instructions);          // ~500 tokens
  remaining -= 500;

  // 3. Episodic memory (recent conversation turns)
  const recentTurns = redis.getRange(
    session.id, -10, -1                        // last 10 turns
  );
  const turnTokens = countTokens(recentTurns);
  if (turnTokens <= remaining * 0.3) {         // cap at 30% of budget
    context.push(recentTurns);
    remaining -= turnTokens;
  } else {
    // Summarize older turns, keep only last 3 verbatim
    const summary = summarize(recentTurns.slice(0, -3));
    context.push(summary, ...recentTurns.slice(-3));
    remaining -= countTokens(summary) + countTokens(recentTurns.slice(-3));
  }

  // 4. Semantic memory (relevant knowledge)
  const relevantChunks = vectorDB.search(
    subTask.description,
    topK: Math.floor(remaining / 500),         // ~500 tokens per chunk
    filter: { session_id: session.id }
  );
  context.push(...relevantChunks);
  remaining -= countTokens(relevantChunks);

  // 5. Dependent task outputs (from plan graph)
  for (const depId of subTask.dependencies) {
    const depOutput = postgres.getTaskOutput(depId);
    if (remaining >= countTokens(depOutput)) {
      context.push(depOutput);
      remaining -= countTokens(depOutput);
    } else {
      // Summarize if output is too large
      context.push(summarize(depOutput, maxTokens: remaining));
      break;
    }
  }

  // 6. Tool definitions (if agent has tool access)
  if (agent.tools.length > 0) {
    context.push(formatToolDefinitions(agent.tools));
    remaining -= countTokens(formatToolDefinitions(agent.tools));
  }

  return { context, tokens_used: budget - remaining };
}`}
                </pre>

                <div className="note note--warning">
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Context Window Trap</strong>
                    A common failure mode is stuffing the entire shared memory into every agent&apos;s context.
                    This wastes tokens, increases latency, and actually degrades agent quality. LLMs perform
                    worse with irrelevant context (the &quot;lost in the middle&quot; problem). The context assembly
                    pipeline must be selective: retrieve only what is relevant to the specific sub-task.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Memory Write Protocol
                </h3>
                <p>
                  When an agent completes a sub-task, its output is written to shared memory with structured
                  metadata that enables efficient retrieval by other agents:
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Memory Write Protocol
{
  "write_type": "AGENT_OUTPUT",
  "session_id": "session-uuid",
  "task_id": "task-uuid",
  "sub_task_id": "st-003",
  "agent_id": "code-gen-v3",
  "timestamp": "2026-02-16T10:30:15Z",
  "content": {
    "text": "Generated REST API with 5 endpoints...",
    "structured_data": { "files": [...], "endpoints": [...] },
    "embedding": [0.023, -0.041, ...],   // pre-computed for vector search
    "summary": "REST API implementation for user CRUD operations"
  },
  "metadata": {
    "confidence": 0.88,
    "tokens_generated": 1100,
    "tags": ["code", "api", "python", "fastapi"],
    "ttl_hours": 24,
    "visibility": "session"    // "session" | "global" | "agent-only"
  }
}`}
                </pre>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Pre-Computed Embeddings</strong>
                    Agent outputs are embedded at write time, not at query time. This means that when a
                    downstream agent needs to search for relevant context, the vector search returns results
                    in 10-50ms instead of the 200-500ms it would take to embed and then search. At 30 memory
                    reads per task execution, this saves 6-15 seconds of latency per task.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONFLICT RESOLUTION & CONSENSUS ============ */}
          <section id="conflict-resolution">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Conflict Resolution and Consensus
                </h2>
                <p>
                  When multiple agents work on related sub-tasks, they inevitably produce outputs that conflict.
                  A research agent might recommend one approach while a code agent finds it impractical to
                  implement. A data analysis agent might report metrics that contradict a review agent&apos;s
                  findings. The system needs principled mechanisms to detect and resolve these conflicts.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Conflict Detection
                </h3>
                <p>
                  Conflicts are detected at two levels:
                </p>
                <ul className="inline-list">
                  <li><strong>Structural conflicts:</strong> Detected automatically when agents produce outputs that violate schema constraints (e.g., two agents both claim to produce the &quot;final&quot; implementation of the same function). These are caught by the orchestrator&apos;s plan execution engine.</li>
                  <li><strong>Semantic conflicts:</strong> Detected by the review agent or a dedicated conflict-detection prompt. When an agent&apos;s output references or contradicts another agent&apos;s output, the review agent flags it. This requires an LLM call and adds 1-2s of latency.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Resolution Strategies
                </h3>
                <p>
                  The system supports three conflict resolution strategies, applied based on the type and severity
                  of the conflict:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Mechanism</th>
                        <th>When to Use</th>
                        <th>Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Confidence-Based Priority</td>
                        <td>Accept the output with the highest confidence score; discard the other</td>
                        <td>When agents produce alternatives and one is clearly more confident. Fast and cheap. Works well when confidence scores are well-calibrated.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Zero (no LLM call)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Voting (Multi-Agent Jury)</td>
                        <td>Send conflicting outputs to 3 independent agents; majority wins</td>
                        <td>When confidence scores are close and the decision is consequential. Provides statistical robustness through independent evaluation.</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>3 additional LLM calls</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Arbiter Agent</td>
                        <td>A specialized arbiter agent reviews both outputs with full context and makes a reasoned decision</td>
                        <td>When the conflict requires deep reasoning or domain expertise to resolve. The arbiter has access to both outputs, the original task, and relevant shared memory.</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>1 expensive LLM call (large context)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Arbiter Agent Deep Dive
                </h3>
                <p>
                  The arbiter agent is the most sophisticated conflict resolution mechanism. It receives a
                  structured conflict report and produces a reasoned resolution:
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Arbiter Agent Input
{
  "conflict_type": "contradictory_recommendations",
  "agent_a": {
    "id": "research-agent-v2",
    "output": "Use PostgreSQL for the user service because...",
    "confidence": 0.85,
    "reasoning": "ACID compliance, mature ecosystem..."
  },
  "agent_b": {
    "id": "architecture-agent-v1",
    "output": "Use MongoDB for the user service because...",
    "confidence": 0.82,
    "reasoning": "Flexible schema, horizontal scaling..."
  },
  "task_context": "Building a user management service for a startup...",
  "resolution_criteria": [
    "Alignment with stated requirements",
    "Scalability for projected growth",
    "Team expertise considerations",
    "Operational complexity"
  ]
}

// Arbiter Agent Output
{
  "resolution": "Use PostgreSQL with JSONB columns for flexible fields",
  "reasoning": "The user service requires ACID for financial data (research
    agent's point) while needing schema flexibility for user profiles
    (architecture agent's point). PostgreSQL with JSONB satisfies both
    constraints without the operational overhead of running two databases.",
  "confidence": 0.91,
  "dissent_acknowledged": true,
  "dissent_note": "If write throughput exceeds 50K QPS, reconsider MongoDB."
}`}
                </pre>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Not Always Use the Arbiter?</strong>
                    The arbiter agent is expensive: it consumes a large context window (both conflicting outputs
                    plus task context) and uses a powerful model. For a system processing 10K tasks/hour, using
                    the arbiter for every minor disagreement would add $2,000-5,000/hour in LLM costs. The
                    tiered approach (confidence-based first, voting for medium stakes, arbiter for high stakes)
                    keeps costs under control while ensuring quality for consequential decisions.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SYSTEM ARCHITECTURE DIAGRAM ============ */}
          <section id="architecture-diagram">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏗️</span>
                  System Architecture
                </h2>
                <p>
                  The following diagram shows the complete multi-agent system architecture, from user input
                  to final output, including the safety layer, monitoring, and all major subsystems.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ marginTop: 24, marginBottom: 24, overflowX: 'auto' }}>
                  <svg viewBox="0 0 960 720" style={{ width: '100%', maxWidth: 960, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(148, 163, 184, 0.1)' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="0.5" />
                      </pattern>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowhead-amber" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                      </marker>
                    </defs>
                    <rect width="960" height="720" fill="url(#grid)" />

                    {/* Title */}
                    <text x="480" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Multi-Agent AI System Architecture</text>

                    {/* User Task Input */}
                    <rect x="380" y="48" width="200" height="44" rx="22" fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="480" y="75" textAnchor="middle" fill="#a5b4fc" fontSize="13" fontWeight="600">User Task</text>

                    {/* Arrow: User -> Orchestrator */}
                    <line x1="480" y1="92" x2="480" y2="128" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Orchestrator */}
                    <rect x="340" y="130" width="280" height="60" rx="10" fill="rgba(96,165,250,0.12)" stroke="#60a5fa" strokeWidth="2" />
                    <text x="480" y="155" textAnchor="middle" fill="#60a5fa" fontSize="14" fontWeight="700">Orchestrator</text>
                    <text x="480" y="175" textAnchor="middle" fill="#94a3b8" fontSize="10">Task Decomposition | Plan Graph | Agent Selection</text>

                    {/* Arrow: Orchestrator -> Agent Pool */}
                    <line x1="480" y1="190" x2="480" y2="230" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Agent Pool Box */}
                    <rect x="60" y="232" width="840" height="120" rx="10" fill="rgba(16,185,129,0.06)" stroke="#10b981" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="480" y="252" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="600">Agent Pool</text>

                    {/* Individual Agents */}
                    <rect x="85" y="262" width="140" height="72" rx="8" fill="rgba(96,165,250,0.1)" stroke="#60a5fa" strokeWidth="1" />
                    <text x="155" y="285" textAnchor="middle" fill="#60a5fa" fontSize="11" fontWeight="600">Research Agent</text>
                    <text x="155" y="302" textAnchor="middle" fill="#94a3b8" fontSize="9">Web search, docs</text>
                    <text x="155" y="318" textAnchor="middle" fill="#64748b" fontSize="9">Latency: 3-5s</text>

                    <rect x="250" y="262" width="140" height="72" rx="8" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="320" y="285" textAnchor="middle" fill="#8b5cf6" fontSize="11" fontWeight="600">Code Agent</text>
                    <text x="320" y="302" textAnchor="middle" fill="#94a3b8" fontSize="9">Generate, debug, test</text>
                    <text x="320" y="318" textAnchor="middle" fill="#64748b" fontSize="9">Latency: 1-3s</text>

                    <rect x="415" y="262" width="140" height="72" rx="8" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="485" y="285" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600">Analysis Agent</text>
                    <text x="485" y="302" textAnchor="middle" fill="#94a3b8" fontSize="9">Data, reasoning</text>
                    <text x="485" y="318" textAnchor="middle" fill="#64748b" fontSize="9">Latency: 2-4s</text>

                    <rect x="580" y="262" width="140" height="72" rx="8" fill="rgba(236,72,153,0.1)" stroke="#ec4899" strokeWidth="1" />
                    <text x="650" y="285" textAnchor="middle" fill="#ec4899" fontSize="11" fontWeight="600">Review Agent</text>
                    <text x="650" y="302" textAnchor="middle" fill="#94a3b8" fontSize="9">Quality, validation</text>
                    <text x="650" y="318" textAnchor="middle" fill="#64748b" fontSize="9">Latency: 1-2s</text>

                    <rect x="745" y="262" width="130" height="72" rx="8" fill="rgba(20,184,166,0.1)" stroke="#14b8a6" strokeWidth="1" />
                    <text x="810" y="285" textAnchor="middle" fill="#14b8a6" fontSize="11" fontWeight="600">Writing Agent</text>
                    <text x="810" y="302" textAnchor="middle" fill="#94a3b8" fontSize="9">Docs, summaries</text>
                    <text x="810" y="318" textAnchor="middle" fill="#64748b" fontSize="9">Latency: 2-3s</text>

                    {/* Arrow: Agent Pool -> Communication Bus */}
                    <line x1="480" y1="352" x2="480" y2="388" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    {/* Communication Bus */}
                    <rect x="160" y="390" width="640" height="44" rx="8" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="480" y="416" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="600">Communication Bus (gRPC + Kafka + Redis Pub/Sub)</text>

                    {/* Arrows down from Communication Bus */}
                    <line x1="300" y1="434" x2="300" y2="470" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowhead-amber)" />
                    <line x1="480" y1="434" x2="480" y2="470" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowhead-amber)" />
                    <line x1="660" y1="434" x2="660" y2="470" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowhead-amber)" />

                    {/* Shared Memory */}
                    <rect x="160" y="472" width="240" height="64" rx="8" fill="rgba(96,165,250,0.1)" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="280" y="497" textAnchor="middle" fill="#60a5fa" fontSize="12" fontWeight="600">Shared Memory</text>
                    <text x="280" y="517" textAnchor="middle" fill="#94a3b8" fontSize="9">Vector DB | PostgreSQL | Redis</text>

                    {/* Tool Registry */}
                    <rect x="420" y="472" width="180" height="64" rx="8" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="510" y="497" textAnchor="middle" fill="#8b5cf6" fontSize="12" fontWeight="600">Tool Registry</text>
                    <text x="510" y="517" textAnchor="middle" fill="#94a3b8" fontSize="9">Search | Code Exec | APIs</text>

                    {/* Conflict Resolution */}
                    <rect x="620" y="472" width="180" height="64" rx="8" fill="rgba(236,72,153,0.1)" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="710" y="497" textAnchor="middle" fill="#ec4899" fontSize="12" fontWeight="600">Conflict Resolution</text>
                    <text x="710" y="517" textAnchor="middle" fill="#94a3b8" fontSize="9">Voting | Arbiter | Priority</text>

                    {/* Arrow: Shared Memory -> Output Synthesizer */}
                    <line x1="280" y1="536" x2="280" y2="560" stroke="#60a5fa" strokeWidth="1" />
                    <line x1="280" y1="560" x2="480" y2="560" stroke="#60a5fa" strokeWidth="1" />
                    <line x1="480" y1="560" x2="480" y2="580" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Tool -> Synthesizer */}
                    <line x1="510" y1="536" x2="510" y2="560" stroke="#8b5cf6" strokeWidth="1" />
                    <line x1="510" y1="560" x2="480" y2="560" stroke="#8b5cf6" strokeWidth="1" />

                    {/* Conflict -> Synthesizer */}
                    <line x1="710" y1="536" x2="710" y2="560" stroke="#ec4899" strokeWidth="1" />
                    <line x1="710" y1="560" x2="480" y2="560" stroke="#ec4899" strokeWidth="1" />

                    {/* Output Synthesizer */}
                    <rect x="340" y="582" width="280" height="50" rx="8" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="480" y="605" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="600">Output Synthesizer</text>
                    <text x="480" y="621" textAnchor="middle" fill="#94a3b8" fontSize="9">Merge | Format | Coherence Check</text>

                    {/* Arrow: Synthesizer -> Safety Layer */}
                    <line x1="480" y1="632" x2="480" y2="658" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    {/* Safety Layer */}
                    <rect x="340" y="660" width="280" height="44" rx="8" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="480" y="686" textAnchor="middle" fill="#ef4444" fontSize="12" fontWeight="600">Safety Layer (PII | Policy | Hallucination Check)</text>

                    {/* Monitoring Sidebar */}
                    <rect x="8" y="390" width="130" height="190" rx="8" fill="rgba(245,158,11,0.06)" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="73" y="414" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600">Monitoring</text>
                    <text x="73" y="436" textAnchor="middle" fill="#94a3b8" fontSize="9">Prometheus</text>
                    <text x="73" y="454" textAnchor="middle" fill="#94a3b8" fontSize="9">Grafana</text>
                    <text x="73" y="472" textAnchor="middle" fill="#94a3b8" fontSize="9">OpenTelemetry</text>
                    <text x="73" y="496" textAnchor="middle" fill="#94a3b8" fontSize="9">Token Tracking</text>
                    <text x="73" y="514" textAnchor="middle" fill="#94a3b8" fontSize="9">Latency Traces</text>
                    <text x="73" y="538" textAnchor="middle" fill="#94a3b8" fontSize="9">Cost Dashboard</text>
                    <text x="73" y="562" textAnchor="middle" fill="#94a3b8" fontSize="9">Agent Quality</text>

                    {/* Dashed lines from monitoring */}
                    <line x1="138" y1="450" x2="160" y2="450" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="3,3" />
                    <line x1="138" y1="500" x2="160" y2="500" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="3,3" />

                    {/* Legend */}
                    <rect x="720" y="650" width="220" height="60" rx="6" fill="rgba(15,23,42,0.8)" stroke="rgba(148,163,184,0.15)" strokeWidth="1" />
                    <circle cx="740" cy="665" r="4" fill="#60a5fa" />
                    <text x="752" y="669" fill="#94a3b8" fontSize="9">Sync (gRPC)</text>
                    <circle cx="830" cy="665" r="4" fill="#10b981" />
                    <text x="842" y="669" fill="#94a3b8" fontSize="9">Async (Kafka)</text>
                    <circle cx="740" cy="685" r="4" fill="#f59e0b" />
                    <text x="752" y="689" fill="#94a3b8" fontSize="9">Bus/Events</text>
                    <circle cx="830" cy="685" r="4" fill="#ef4444" />
                    <text x="842" y="689" fill="#94a3b8" fontSize="9">Safety Gate</text>
                    <circle cx="740" cy="700" r="4" fill="#8b5cf6" />
                    <text x="752" y="704" fill="#94a3b8" fontSize="9">Tool Access</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 20, marginBottom: 16, color: '#60a5fa' }}>
                  Component Responsibilities
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Responsibility</th>
                        <th>Technology</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Orchestrator</td>
                        <td>Receives user tasks, generates execution plans (DAGs), selects agents, manages execution flow, handles re-planning</td>
                        <td>Python service + GPT-4 class model</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent Pool</td>
                        <td>Pool of containerized agent instances, auto-scaled by <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> based on queue depth</td>
                        <td><TechTooltip techId="docker">Docker</TechTooltip> + K8s HPA</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Communication Bus</td>
                        <td>Routes messages between agents, orchestrator, and memory; handles async fan-out and sync request-reply</td>
                        <td><TechTooltip techId="grpc">gRPC</TechTooltip> + <TechTooltip techId="kafka">Kafka</TechTooltip> + <TechTooltip techId="redis">Redis</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared Memory</td>
                        <td>Three-tier memory: semantic (vector), structured (relational), episodic (cache)</td>
                        <td>Pinecone + <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> + <TechTooltip techId="redis">Redis</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tool Registry</td>
                        <td>Manages available tools (web search, code execution, file I/O, APIs) and enforces per-agent access policies</td>
                        <td>Plugin system with sandboxed execution</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Output Synthesizer</td>
                        <td>Merges outputs from multiple agents into a coherent response; resolves formatting and structural conflicts</td>
                        <td>Dedicated LLM call with agent outputs as context</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Layer</td>
                        <td>Validates final output for PII, policy violations, hallucinations, and harmful content before delivery to user</td>
                        <td>Fast classifier model + rule engine</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring</td>
                        <td>Collects metrics on latency, tokens, costs, agent quality; powers dashboards and alerting</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip> + OpenTelemetry</td>
                      </tr>
                    </tbody>
                  </table>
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
                  The multi-agent system exposes two API surfaces: the external API for client applications
                  and the internal API for agent-to-orchestrator communication.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  External API (Client-Facing)
                </h3>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// POST /v1/tasks - Submit a new task
// Initiates multi-agent processing
{
  "task": "Analyze our Q4 sales data and create a presentation",
  "context": {
    "data_sources": ["s3://company-data/sales-q4.csv"],
    "preferences": {
      "output_format": "markdown",
      "detail_level": "executive"
    }
  },
  "config": {
    "max_budget_tokens": 200000,
    "max_budget_usd": 2.00,
    "timeout_seconds": 120,
    "model_preference": "quality"   // "quality" | "speed" | "cost"
  }
}

// Response: 202 Accepted
{
  "task_id": "task-uuid",
  "session_id": "session-uuid",
  "status": "planning",
  "estimated_completion_seconds": 25,
  "stream_url": "wss://api.example.com/v1/tasks/task-uuid/stream"
}

// GET /v1/tasks/{task_id}/status - Poll task status
{
  "task_id": "task-uuid",
  "status": "executing",       // planning | executing | synthesizing | completed | failed
  "progress": {
    "total_steps": 8,
    "completed_steps": 5,
    "current_step": "Writing executive summary",
    "tokens_used": 85000,
    "cost_usd": 0.92
  },
  "agents_active": ["writing-agent-v2", "review-agent-v1"]
}

// WebSocket: /v1/tasks/{task_id}/stream - Real-time updates
// Streams incremental agent outputs as they complete
{
  "event": "agent_completed",
  "agent": "analysis-agent-v1",
  "sub_task": "Calculate key metrics",
  "partial_result": "Revenue grew 23% QoQ...",
  "progress": 0.625
}

// GET /v1/tasks/{task_id}/trace - Full execution trace
// Returns detailed trace for debugging and transparency
{
  "task_id": "task-uuid",
  "plan": { "nodes": [...], "edges": [...] },
  "execution_log": [
    {
      "step": 1,
      "agent": "orchestrator",
      "action": "plan_generation",
      "latency_ms": 2100,
      "tokens": { "input": 2000, "output": 800 }
    },
    // ... full trace
  ],
  "total_cost_usd": 1.47,
  "total_latency_ms": 18200
}`}
                </pre>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Internal API (Agent-to-Orchestrator, via gRPC)
                </h3>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Protocol Buffer definitions for internal communication

service OrchestratorService {
  // Agent reports task completion
  rpc ReportResult(TaskResult) returns (Acknowledgment);

  // Agent requests clarification from orchestrator
  rpc RequestClarification(ClarificationRequest) returns (ClarificationResponse);

  // Agent reports a conflict with another agent's output
  rpc ReportConflict(ConflictReport) returns (ConflictResolution);

  // Agent requests additional context from shared memory
  rpc FetchContext(ContextRequest) returns (ContextResponse);
}

service AgentService {
  // Orchestrator assigns a sub-task to an agent
  rpc AssignTask(TaskAssignment) returns (TaskAcceptance);

  // Orchestrator requests agent to stop current work
  rpc CancelTask(CancelRequest) returns (Acknowledgment);

  // Health check for agent pool management
  rpc HealthCheck(Empty) returns (HealthStatus);
}

message TaskAssignment {
  string sub_task_id = 1;
  string task_description = 2;
  bytes context = 3;            // Serialized context from assembly pipeline
  int32 token_budget = 4;
  int32 timeout_ms = 5;
  repeated string allowed_tools = 6;
  map<string, string> metadata = 7;
}`}
                </pre>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Streaming vs Polling</strong>
                    The external API supports both WebSocket streaming and REST polling. Streaming is preferred
                    for interactive clients (chat interfaces) where users want to see progress in real-time.
                    Polling is simpler for batch integrations and webhook-based workflows. Both share the same
                    underlying event system powered by <TechTooltip techId="kafka">Kafka</TechTooltip>.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EVALUATION & DEBUGGING ============ */}
          <section id="evaluation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Evaluation and Debugging
                </h2>
                <p>
                  Multi-agent systems are notoriously difficult to debug. When the final output is wrong, the
                  error could originate from any agent in the chain, from the orchestrator&apos;s plan, from a
                  conflict resolution gone wrong, or from insufficient context in shared memory. A comprehensive
                  observability and evaluation framework is essential for production operation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Conversation Traces
                </h3>
                <p>
                  Every task execution produces a complete trace that captures every decision point and agent
                  interaction. This is implemented using OpenTelemetry with custom span attributes for AI-specific
                  metadata:
                </p>
                <pre className="code-block" style={{ marginTop: 12 }}>
{`// Trace Structure (OpenTelemetry-compatible)
Trace: task-uuid
├── Span: orchestrator.plan_generation
│   ├── Attributes: { model: "gpt-4", tokens_in: 2000, tokens_out: 800 }
│   ├── Events: [{ name: "plan_created", plan_nodes: 8 }]
│   └── Duration: 2100ms
├── Span: orchestrator.agent_selection
│   └── Duration: 45ms
├── Span: agent.research-v2.execute [PARALLEL GROUP 1]
│   ├── Child Span: llm.inference
│   │   └── Attributes: { model: "gpt-4", tokens_in: 4200, tokens_out: 1500 }
│   ├── Child Span: tool.web_search
│   │   └── Attributes: { query: "Q4 industry benchmarks", results: 8 }
│   ├── Child Span: memory.write
│   │   └── Attributes: { key: "research_results", tokens: 1500 }
│   └── Duration: 4200ms
├── Span: agent.code-v3.execute [PARALLEL GROUP 1]
│   ├── Child Span: llm.inference
│   ├── Child Span: tool.code_interpreter
│   ├── Child Span: memory.write
│   └── Duration: 3100ms
├── Span: conflict_resolution.arbiter
│   ├── Attributes: { conflict_type: "contradictory_metrics", resolution: "..." }
│   └── Duration: 2300ms
├── Span: agent.writing-v2.execute [SEQUENTIAL - depends on above]
│   └── Duration: 2800ms
├── Span: synthesizer.merge
│   └── Duration: 1500ms
└── Span: safety.validate
    ├── Attributes: { checks_passed: true, pii_detected: false }
    └── Duration: 350ms

Total Duration: 18,200ms
Total Tokens: 165,000 input / 42,000 output
Total Cost: $1.47`}
                </pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Agent Performance Metrics
                </h3>
                <p>
                  Each agent type is continuously evaluated on multiple dimensions. These metrics drive agent
                  selection, model upgrades, and system optimization:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Description</th>
                        <th>Target</th>
                        <th>Alert Threshold</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Success Rate</td>
                        <td>Percentage of sub-tasks completed without errors or retries</td>
                        <td style={{ color: '#10b981' }}>&gt; 92%</td>
                        <td style={{ color: '#ef4444' }}>&lt; 85%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Confidence Score</td>
                        <td>Mean self-reported confidence across agent outputs</td>
                        <td style={{ color: '#10b981' }}>&gt; 0.85</td>
                        <td style={{ color: '#ef4444' }}>&lt; 0.75</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>P50 / P95 / P99 Latency</td>
                        <td>End-to-end agent execution time including LLM inference</td>
                        <td style={{ color: '#10b981' }}>2s / 5s / 10s</td>
                        <td style={{ color: '#ef4444' }}>P95 &gt; 8s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tokens per Sub-Task</td>
                        <td>Average total tokens consumed per agent invocation</td>
                        <td style={{ color: '#10b981' }}>&lt; 5,500</td>
                        <td style={{ color: '#ef4444' }}>&gt; 8,000</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retry Rate</td>
                        <td>Percentage of agent calls that require at least one retry</td>
                        <td style={{ color: '#10b981' }}>&lt; 8%</td>
                        <td style={{ color: '#ef4444' }}>&gt; 15%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conflict Rate</td>
                        <td>Percentage of tasks with at least one inter-agent conflict</td>
                        <td style={{ color: '#10b981' }}>&lt; 12%</td>
                        <td style={{ color: '#ef4444' }}>&gt; 25%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Override Rate</td>
                        <td>Percentage of final outputs that users explicitly reject or edit</td>
                        <td style={{ color: '#10b981' }}>&lt; 5%</td>
                        <td style={{ color: '#ef4444' }}>&gt; 10%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost per Successful Task</td>
                        <td>Total LLM cost divided by number of successfully completed tasks</td>
                        <td style={{ color: '#10b981' }}>&lt; $1.00</td>
                        <td style={{ color: '#ef4444' }}>&gt; $2.50</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Debugging Challenges and Solutions
                </h3>
                <p>
                  Multi-agent systems present unique debugging challenges that do not exist in traditional
                  software:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Challenge</th>
                        <th>Why It Is Hard</th>
                        <th>Solution</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Non-Deterministic Reproduction</td>
                        <td>The same task may produce different execution paths and agent outputs due to LLM stochasticity. You cannot simply &quot;reproduce the bug.&quot;</td>
                        <td>Log complete prompts and responses for every agent call. Enable &quot;replay mode&quot; that uses cached LLM responses to deterministically replay a trace.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascading Error Attribution</td>
                        <td>An error in the final output might originate from agent A&apos;s research, which was consumed by agent B&apos;s analysis, which was synthesized by agent C. Finding the root cause requires tracing back through the dependency chain.</td>
                        <td>Implement &quot;blame propagation&quot; in traces. Each agent output carries provenance metadata that links it to the source inputs. The trace viewer highlights the causal chain.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Emergent Behavior</td>
                        <td>The interaction between agents produces behaviors that no single agent exhibits in isolation. These are impossible to catch with unit tests on individual agents.</td>
                        <td>Integration test suites that run multi-agent tasks end-to-end with known-good reference outputs. Automated regression detection compares new runs against baselines.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context Leakage</td>
                        <td>Information from one session accidentally appears in another session&apos;s agent context due to shared memory contamination or embedding similarity.</td>
                        <td>Strict session-scoped memory isolation. All shared memory queries filter by session_id. Periodic memory audits check for cross-session data leakage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Observability Stack</strong>
                    In production, the observability stack for a multi-agent system consists of{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> for metrics collection,{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip> for dashboards (agent latency heatmaps,
                    token cost burn-down charts, success rate time series), and OpenTelemetry for distributed
                    traces. The custom addition is an &quot;Agent Trace Viewer&quot; that visualizes the plan DAG
                    execution with timing, token counts, and quality scores overlaid on each node.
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
                  Scaling a multi-agent system involves both traditional infrastructure scaling and AI-specific
                  optimizations. The bottleneck shifts depending on load: at low scale, LLM latency dominates;
                  at high scale, orchestrator throughput and memory contention become critical.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>What It Solves</th>
                        <th>Implementation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent Pool Auto-Scaling</td>
                        <td>Agent instance shortage during peak load</td>
                        <td><TechTooltip techId="kubernetes">Kubernetes</TechTooltip> HPA scales agent pods based on Kafka consumer lag. When the code-agent topic has &gt; 100 pending messages, scale up code agent pods. Scale down when lag drops below 10.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Tiering</td>
                        <td>LLM cost and latency at scale</td>
                        <td>Route non-critical sub-tasks to smaller, cheaper models (GPT-3.5-class). Reserve GPT-4-class for planning, conflict resolution, and synthesis. Dynamic tier selection based on sub-task complexity score. Reduces avg cost per task by 40-60%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prompt Caching</td>
                        <td>Redundant LLM calls with identical system prompts</td>
                        <td>Cache the KV-cache prefix for agent system prompts (supported by Anthropic and OpenAI). For agents that share the same system prompt, the first 1000+ tokens of each request are a cache hit, reducing latency by 30-50% and cost by 25%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parallel Execution Waves</td>
                        <td>Sequential agent execution bottleneck</td>
                        <td>The scheduler identifies independent sub-tasks in the plan DAG and executes them in parallel waves. A task with 8 sub-tasks and 3 dependency levels runs in 3 waves instead of 8 sequential calls, reducing wall-clock latency by 50-70%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Sharding</td>
                        <td>Shared memory contention at high concurrency</td>
                        <td>Shard the <TechTooltip techId="redis">Redis</TechTooltip> episodic memory by session_id. Shard the <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> task state by task_id. Vector DB handles sharding internally. Each shard handles ~3K concurrent sessions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Result Caching</td>
                        <td>Redundant agent work across similar tasks</td>
                        <td>Cache agent outputs for common sub-tasks (e.g., &quot;list best practices for REST API design&quot;). Use semantic similarity to identify cacheable results. Cache hit rate of 15-25% for enterprise workloads with recurring patterns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-LLM Provider</td>
                        <td>Single provider rate limits and availability</td>
                        <td>Maintain connections to multiple LLM providers (OpenAI, Anthropic, Google). Route requests based on availability, latency, and cost. Automatic failover when a provider returns 429 or 503 errors.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Scaling Milestones
                </h3>
                <p>
                  The architecture evolves as the system scales:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scale</th>
                        <th>Architecture Changes</th>
                        <th>Key Metric</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>100 tasks/hour</td>
                        <td>Single orchestrator, shared agent pool, single Redis and PostgreSQL instance</td>
                        <td>Focus on correctness, not performance</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1K tasks/hour</td>
                        <td>Add model tiering, prompt caching, parallel execution waves. Still single orchestrator.</td>
                        <td>Cost per task must be under $2.00</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>10K tasks/hour</td>
                        <td>Multiple orchestrator instances (stateless, load-balanced). Kafka for all async communication. Redis cluster. Memory sharding.</td>
                        <td>P95 latency must stay under 30s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>100K tasks/hour</td>
                        <td>Multi-region deployment. Dedicated agent pools per region. Result caching with semantic deduplication. Custom fine-tuned models for high-frequency agent types.</td>
                        <td>Cost per task must be under $0.50</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The LLM Rate Limit Wall</strong>
                    At 10K+ concurrent sessions, you will hit LLM provider rate limits before you hit
                    infrastructure limits. OpenAI and Anthropic both have per-organization rate limits
                    (typically 10K-100K RPM for enterprise accounts). The multi-provider strategy is not
                    optional at this scale; it is a hard requirement. Plan for it from day one.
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
                  Multi-agent systems have unique bottleneck profiles that differ from traditional web services.
                  The following are the most critical bottlenecks, ordered by impact:
                </p>

                {[
                  {
                    title: 'LLM Inference Latency (The Dominant Bottleneck)',
                    problem: 'Every agent call requires an LLM inference that takes 800ms-3s. A task with 30 agent calls and a critical path of 10 sequential calls means 8-30s of pure inference time that cannot be optimized away.',
                    mitigation: 'Maximize parallelism in the plan DAG. Use smaller models for non-critical agents. Implement speculative execution: start likely-needed agents before the plan is fully confirmed. Use streaming to begin downstream processing before the upstream agent finishes.',
                  },
                  {
                    title: 'Token Budget Exhaustion',
                    problem: 'Complex tasks can consume 500K+ tokens, costing $5-15 per execution. Without budgeting, a single runaway task can consume the hourly budget of 100 normal tasks.',
                    mitigation: 'Enforce per-task and per-agent token budgets. Implement a token "circuit breaker" that terminates agents exceeding 150% of their budget. Use progressive summarization to compress context as it grows. Fall back to cheaper models when budget runs low.',
                  },
                  {
                    title: 'Orchestrator Planning Quality',
                    problem: 'A bad plan produces bad results regardless of agent quality. If the orchestrator misunderstands the task or creates incorrect dependencies, all downstream work is wasted. Planning errors are the most expensive failure mode because they waste the most tokens.',
                    mitigation: 'Use the most capable model for planning (do not economize here). Implement plan validation: check that the DAG is acyclic, that all required agent types are available, and that the estimated token budget fits within limits. Enable the orchestrator to self-critique its plan before execution begins.',
                  },
                  {
                    title: 'Shared Memory Staleness',
                    problem: 'When agents execute in parallel, agent B might read shared memory before agent A has written its results. Agent B then works with stale context, producing outputs that do not account for agent A\'s findings.',
                    mitigation: 'The plan DAG explicitly encodes dependencies. Agents only execute after their dependencies have written to shared memory. For truly parallel agents (no dependencies), accept that they work independently and reconcile in the synthesis step.',
                  },
                  {
                    title: 'Cascade Failures from Agent Errors',
                    problem: 'If agent A produces an incorrect output that agent B consumes as context, agent B\'s output is also incorrect. The error propagates through the dependency chain, and the final output is wrong in ways that are hard to trace.',
                    mitigation: 'Implement confidence thresholds at each step. If an agent\'s confidence is below 0.7, the orchestrator triggers a review agent before passing the output downstream. Build "checkpoint validation" into the plan: at key junctures, a review agent verifies the accumulated state before proceeding.',
                  },
                ].map((item, i) => (
                  <div key={i} style={{ marginTop: i === 0 ? 16 : 28 }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 10, color: '#f59e0b' }}>
                      {i + 1}. {item.title}
                    </h3>
                    <p><strong>Problem:</strong> {item.problem}</p>
                    <p style={{ marginTop: 8 }}><strong>Mitigation:</strong> {item.mitigation}</p>
                  </div>
                ))}

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Hidden Bottleneck: Prompt Engineering</strong>
                    The highest-impact bottleneck is often not technical but operational: the quality of agent
                    system prompts. A poorly written system prompt for the orchestrator can cause 50% of plans
                    to require re-planning. A vague capability description in the agent registry causes the
                    orchestrator to select wrong agents. Invest heavily in prompt engineering and A/B testing
                    of agent prompts. This is the &quot;tuning&quot; equivalent of traditional performance optimization.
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
                  Every design decision in a multi-agent system involves trade-offs. Here are the most impactful
                  decisions and the reasoning behind each choice:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Option A</th>
                        <th>Option B</th>
                        <th>Our Choice and Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Coordination Pattern</td>
                        <td>Centralized Orchestrator</td>
                        <td>Peer-to-Peer Agents</td>
                        <td><strong>Centralized.</strong> Easier to debug, trace, and enforce budgets. P2P is more resilient but the coordination overhead and non-determinism make it impractical for production systems that need reliable, auditable outputs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent Statefulness</td>
                        <td>Stateful Agents (maintain own memory)</td>
                        <td>Stateless Agents (external memory)</td>
                        <td><strong>Stateless.</strong> Enables horizontal scaling and eliminates sticky sessions. The 200-500ms overhead for context assembly is acceptable given that LLM inference takes 800ms-3s anyway. Stateful agents would require session affinity and complicate failover.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Planning Approach</td>
                        <td>Static Plan (plan once, execute)</td>
                        <td>Adaptive Plan (re-plan during execution)</td>
                        <td><strong>Adaptive.</strong> Static plans fail when agents discover unexpected complexity or produce errors. Adaptive re-planning costs 1-2 additional LLM calls but prevents cascading failures. The cost of a bad plan (all downstream agents wasted) far exceeds the cost of re-planning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Selection</td>
                        <td>Single Model for All Agents</td>
                        <td>Model per Agent Role</td>
                        <td><strong>Model per role.</strong> The orchestrator and arbiter need GPT-4-class reasoning. The safety agent needs a fast classifier. The code agent benefits from a code-specialized model. Single-model is simpler but wastes 40-60% of budget on over-powered models for simple tasks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Architecture</td>
                        <td>Single Unified Store</td>
                        <td>Three-Tier Specialized Stores</td>
                        <td><strong>Three-tier.</strong> Vector search, key-value access, and sequential reads have fundamentally different performance characteristics. A single store optimized for one pattern degrades the others. The operational complexity of three stores is managed by abstracting them behind a unified memory API.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conflict Resolution</td>
                        <td>Always Use Arbiter (highest quality)</td>
                        <td>Tiered Strategy (confidence, voting, arbiter)</td>
                        <td><strong>Tiered.</strong> The arbiter costs 8,000+ tokens per invocation. At 10K tasks/hour with a 12% conflict rate, always using the arbiter adds $1,200-4,800/hour. The tiered approach resolves 70% of conflicts at zero cost (confidence-based) and reserves the arbiter for the 30% that truly need it.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Communication Protocol</td>
                        <td>All Synchronous (gRPC)</td>
                        <td>All Asynchronous (Kafka)</td>
                        <td><strong>Hybrid.</strong> Synchronous for request-reply patterns where the caller blocks anyway (orchestrator to agent). Asynchronous for fan-out and events where we want decoupling and backpressure. Pure sync cannot handle load spikes; pure async adds unnecessary latency for simple calls.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Articulating trade-offs is the single most impressive thing you can do in a system design
                    interview. Do not just present your design as the only option. For each major decision,
                    name the alternative, explain why it is a reasonable choice, and then explain why you
                    chose differently given your specific constraints. This demonstrates senior-level thinking.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Open Questions for Future Evolution
                </h3>
                <ul className="inline-list">
                  <li><strong>Agent self-improvement:</strong> Can agents learn from past executions and improve their own prompts? This requires a feedback loop from evaluation metrics back to prompt engineering, which is an active area of research.</li>
                  <li><strong>Dynamic agent creation:</strong> Instead of a fixed set of agent types, can the orchestrator synthesize new agents on-the-fly by composing capabilities? This is the &quot;meta-agent&quot; pattern and is the frontier of multi-agent research.</li>
                  <li><strong>Multi-modal agents:</strong> As LLMs gain native vision, audio, and video capabilities, agents will need to process and produce multi-modal outputs. The shared memory and communication protocols must evolve to handle non-text data efficiently.</li>
                  <li><strong>Federated multi-agent systems:</strong> Multiple organizations running their own agent pools that collaborate on shared tasks. This requires trust, authentication, and privacy-preserving protocols between agent pools.</li>
                </ul>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REFERENCES ============ */}
          <section id="references">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📚</span>
                  References
                </h2>
                <p>
                  The following references provide deeper exploration of the concepts and technologies
                  discussed in this design:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation</strong> — Wu et al. (Microsoft Research, 2023). Foundational paper on multi-agent conversation frameworks.
                  </li>
                  <li>
                    <strong>LangGraph Documentation</strong> — LangChain&apos;s framework for building stateful, multi-actor applications with LLMs. Implements many of the patterns described here.
                  </li>
                  <li>
                    <strong>CrewAI Framework</strong> — Open-source framework for orchestrating role-playing AI agents. Demonstrates the orchestrator-worker pattern in production.
                  </li>
                  <li>
                    <strong>Anthropic&apos;s Multi-Agent Research</strong> — Publications on tool use, constitutional AI for agent safety, and multi-turn agent evaluation methodologies.
                  </li>
                  <li>
                    <strong>OpenAI Swarm</strong> — Experimental framework for lightweight multi-agent orchestration, demonstrating handoff patterns between agents.
                  </li>
                  <li>
                    <strong>Voyager: An Open-Ended Embodied Agent with LLMs</strong> — Demonstrates hierarchical task decomposition and skill libraries for agents operating in complex environments.
                  </li>
                  <li>
                    <strong>Chain-of-Thought Prompting Elicits Reasoning in Large Language Models</strong> — Wei et al. (Google, 2022). Foundational technique used in agent reasoning and planning.
                  </li>
                  <li>
                    <strong>Designing Distributed Systems</strong> — Brendan Burns (O&apos;Reilly). Covers infrastructure patterns (sidecar, ambassador, adapter) applicable to agent deployment.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Related Technologies
                </h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: 12,
                  marginTop: 12,
                }}>
                  {[
                    { name: 'Redis', icon: '🔴', path: '/tech/redis' },
                    { name: 'Kafka', icon: '📨', path: '/tech/kafka' },
                    { name: 'PostgreSQL', icon: '🐘', path: '/tech/postgresql' },
                    { name: 'Kubernetes', icon: '☸️', path: '/tech/kubernetes' },
                    { name: 'gRPC', icon: '🔗', path: '/tech/grpc' },
                    { name: 'Docker', icon: '🐳', path: '/tech/docker' },
                    { name: 'Prometheus', icon: '📊', path: '/tech/prometheus' },
                    { name: 'Grafana', icon: '📈', path: '/tech/grafana' },
                    { name: 'Elasticsearch', icon: '🔍', path: '/tech/elasticsearch' },
                    { name: 'MongoDB', icon: '🍃', path: '/tech/mongodb' },
                    { name: 'PyTorch', icon: '🔥', path: '/tech/pytorch' },
                    { name: 'LangChain', icon: '🦜', path: '/tech/langchain' },
                  ].map((tech) => (
                    <Link
                      key={tech.name}
                      to={tech.path}
                      style={{
                        display: 'block',
                        padding: '12px 16px',
                        borderRadius: 8,
                        background: 'rgba(96, 165, 250, 0.06)',
                        border: '1px solid rgba(96, 165, 250, 0.15)',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                      }}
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

export default MultiAgentSystem;
