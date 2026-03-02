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
  { id: 'template-engine', label: 'Prompt Template Engine' },
  { id: 'version-control', label: 'Version Control & Registry' },
  { id: 'ab-testing', label: 'A/B Testing & Evaluation' },
  { id: 'cost-optimization', label: 'Cost Optimization' },
  { id: 'prompt-chains', label: 'Prompt Chains & Composition' },
  { id: 'analytics', label: 'Analytics & Observability' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function PromptEngineeringPlatform() {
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
            <span className="problem-detail__difficulty problem-detail__difficulty--medium">
              Medium
            </span>
            <h1 className="problem-detail__title">Design a Prompt Engineering Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #71</span>
              <span className="problem-detail__meta-item">45 min read</span>
              <span className="problem-detail__meta-item">OpenAI, Anthropic, LangChain, Google, Microsoft</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--api">API Design</span>
              <span className="tag tag--database">Testing</span>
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
                    <span className="summary-box__item-value">Design a platform for authoring, versioning, testing, and optimizing LLM prompts at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10K+ prompt templates, 50M+ daily LLM calls, 500+ concurrent prompt engineers</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Template composition, A/B evaluation, cost optimization, multi-model routing</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PostgreSQL, Redis, Kafka, S3, Elasticsearch, Prometheus, Grafana</span>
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
                  <span className="content-section__title-icon">Introduction</span>
                </h2>
                <p>
                  A Prompt Engineering Platform is the backbone of any organization that relies on Large Language
                  Models in production. As LLMs become the core reasoning engine behind products ranging from
                  customer support chatbots to code generation tools, the prompts that drive these models become
                  critical software artifacts that demand the same rigor as source code: version control, testing,
                  deployment pipelines, and observability.
                </p>
                <p>
                  Unlike traditional software where logic is encoded in deterministic code, LLM-powered applications
                  encode their behavior in natural language prompts. A single word change in a system prompt can
                  shift the accuracy of a classification model by 15% or cause a safety guardrail to fail entirely.
                  This makes prompt management a unique engineering challenge that sits at the intersection of
                  <strong> software engineering, machine learning, and linguistics</strong>.
                </p>
                <p>
                  Companies like OpenAI, Anthropic, Google, and Microsoft are investing heavily in tooling that
                  enables teams to iterate on prompts rapidly while maintaining quality, controlling costs, and
                  ensuring safety. A well-designed prompt engineering platform can reduce the time from prompt
                  idea to production deployment from weeks to hours, while providing guardrails that prevent
                  costly mistakes.
                </p>

                <div className="note note--info">
                  <span className="note__icon">Info</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem tests your ability to design systems for a new domain. The interviewer wants to
                    see that you can reason about non-traditional data (prompts as versioned artifacts), evaluation
                    pipelines for non-deterministic outputs, and cost-aware routing across multiple LLM providers.
                    Start by clarifying what "prompt engineering" means in the interviewer's context.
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
                  <span className="content-section__title-icon">Thought Process</span>
                </h2>
                <p>
                  System design is about <strong>deriving the architecture from constraints</strong>, not
                  memorizing solutions. A prompt engineering platform has unique properties that distinguish
                  it from standard CRUD applications. Let us walk through the reasoning step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand What Makes Prompts Different from Code
                </h3>
                <p>
                  Prompts are not code, but they behave like code in important ways. Understanding the
                  differences drives our architecture:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Traditional Code</th>
                        <th>LLM Prompts</th>
                        <th>Design Implication</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Determinism</td>
                        <td>Same input always produces same output</td>
                        <td>Same prompt can produce different outputs (temperature, sampling)</td>
                        <td>Evaluation requires statistical methods, not simple assertions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Versioning</td>
                        <td>Git tracks line-by-line diffs</td>
                        <td>A single word change can alter behavior dramatically</td>
                        <td>Need semantic diffing and impact analysis, not just text diffs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Testing</td>
                        <td>Unit tests with exact expected outputs</td>
                        <td>Outputs are probabilistic and subjective</td>
                        <td>Need evaluation frameworks with automated scoring and human-in-the-loop</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost</td>
                        <td>CPU time is cheap and predictable</td>
                        <td>Each LLM call costs $0.001-$0.10+ depending on model and tokens</td>
                        <td>Cost tracking and optimization are first-class concerns</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Composition</td>
                        <td>Functions call functions</td>
                        <td>Prompts chain into multi-step workflows with branching logic</td>
                        <td>Need a DAG execution engine for prompt chains</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Core Sub-Systems
                </h3>
                <p>
                  From the properties above, we can derive six major subsystems that the platform must provide:
                </p>
                <ul className="inline-list">
                  <li><strong>Template Engine:</strong> Author prompts with variables, conditionals, and few-shot examples. This is the IDE for prompt engineers.</li>
                  <li><strong>Version Control and Registry:</strong> Track every change to every prompt with full history, branching, and rollback. Prompts are deployment artifacts.</li>
                  <li><strong>A/B Testing and Evaluation:</strong> Compare prompt variants using automated scoring and human evaluation. The non-deterministic nature of LLMs demands statistical rigor.</li>
                  <li><strong>Cost Optimization:</strong> Token counting, model routing, and semantic caching. LLM API costs can exceed $100K/month at scale.</li>
                  <li><strong>Prompt Chains:</strong> Compose multi-step workflows where one prompt's output feeds another's input. Most real-world use cases require multiple LLM calls.</li>
                  <li><strong>Analytics and Observability:</strong> Track latency, cost, quality, and safety metrics across all prompt executions in real-time.</li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">Tip</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When you decompose the problem into these six subsystems before drawing any boxes, the
                    interviewer knows you are thinking about the domain deeply. Most candidates jump straight
                    to "microservices with a database" without understanding what makes prompt engineering unique.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Rank Sub-Problems by Difficulty
                </h3>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A/B Testing and Evaluation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Non-deterministic outputs require statistical significance testing. Human evaluation does not scale. Automated metrics (BLEU, ROUGE) often do not correlate with actual quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prompt Chains and Composition</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>DAG execution with error handling, retry logic, conditional branching, and partial results. Each node is a non-deterministic LLM call that can fail or produce unexpected output.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost Optimization</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Semantic caching requires embedding similarity search. Model routing must balance cost, latency, and quality across providers with different pricing and capabilities.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Template Engine</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Jinja-like templating with validation, few-shot management, and token counting. Well-understood problem but requires careful UX design.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Version Control</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Git-like semantics for structured data. Simpler than full Git because prompts are single documents, not file trees. The challenge is deployment integration.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Analytics and Observability</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Standard time-series metrics pipeline. The challenge is correlating prompt versions with quality metrics across asynchronous evaluation pipelines.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">Key</span>
                  <div className="note__content">
                    <strong>Design Priority</strong>
                    The evaluation framework is the hardest problem and where you should spend 40% of your
                    design time. Without reliable evaluation, every other feature is guesswork. You cannot
                    optimize costs if you do not know which cheaper model produces acceptable quality.
                    You cannot A/B test if you cannot measure which variant is better.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Validate Bottom-Up
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Define the services, data stores, and communication patterns. The platform is fundamentally a developer tool with an execution engine attached.',
                    },
                    {
                      title: 'Deep-Dive Each Subsystem',
                      desc: 'Template Engine, Version Control, Evaluation Framework, Cost Optimizer, Chain Executor, Analytics Pipeline. Each has unique data models and access patterns.',
                    },
                    {
                      title: 'Define the API Contract',
                      desc: 'The prompt execution API is the most critical interface. It must support synchronous calls, streaming responses, and batch execution with cost tracking.',
                    },
                    {
                      title: 'Validate with Numbers',
                      desc: 'Does the cache hit rate justify the embedding storage cost? Can the evaluation pipeline process results fast enough for real-time A/B routing? Numbers catch assumptions.',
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
                  <span className="note__icon">Warning</span>
                  <div className="note__content">
                    <strong>Common Mistake</strong>
                    Many candidates treat this as a simple CRUD problem: "store prompts in a database, call
                    OpenAI API, return the result." This misses the entire point. The platform's value is in
                    evaluation, optimization, and observability. The LLM call itself is the easy part.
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
                  <span className="content-section__title-icon">Requirements</span>
                </h2>
                <p>
                  Requirements shape every downstream decision. In an interview, clarify these with the
                  interviewer before designing anything. The scope of "Design a Prompt Engineering Platform"
                  can range from a simple prompt playground to a full production deployment system.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>Functional</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Author prompt templates with variables, conditionals, and few-shot examples</li>
                      <li>Version control prompts with branching, tagging, and rollback</li>
                      <li>Execute prompts against multiple LLM providers (OpenAI, Anthropic, Google, etc.)</li>
                      <li>Run A/B tests comparing prompt variants with statistical significance</li>
                      <li>Evaluate prompt quality with automated scoring and human review</li>
                      <li>Compose multi-step prompt chains with branching logic</li>
                      <li>Track token usage, latency, and cost per prompt execution</li>
                      <li>Cache semantically similar requests to reduce LLM API costs</li>
                      <li>Route requests to optimal model based on cost, quality, and latency constraints</li>
                      <li>Maintain a prompt registry with search, tagging, and access control</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>Non-Functional</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability for the execution path (99.9% uptime SLA)</li>
                      <li>Low additional latency overhead (&lt;50ms beyond LLM response time)</li>
                      <li>Support 50M+ daily prompt executions across all tenants</li>
                      <li>Horizontal scalability for execution, evaluation, and analytics</li>
                      <li>Multi-tenant isolation for security and billing</li>
                      <li>Audit trail for all prompt changes and executions (compliance)</li>
                      <li>Real-time analytics dashboards with less than 30-second lag</li>
                      <li>Support streaming responses for long-form generation</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">Insight</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter</strong>
                    <br />
                    <strong>"Less than 50ms overhead beyond LLM response time"</strong> -- This means our platform
                    cannot be in the hot path of every LLM call with heavy processing. Token counting, cost
                    tracking, and analytics must be done asynchronously. Only the cache lookup and model routing
                    decision happen synchronously.
                    <br /><br />
                    <strong>"50M+ daily executions"</strong> -- At approximately 580 QPS average (with 5x peak
                    factor reaching 2,900 QPS), this is well within the range of a properly designed service
                    cluster. The bottleneck is not our platform, it is the upstream LLM providers. Our
                    platform must gracefully handle provider rate limits and outages.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">Scope</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    We will focus on the six core subsystems: Template Engine, Version Control, A/B Testing
                    and Evaluation, Cost Optimization, Prompt Chains, and Analytics. We will not cover the
                    prompt editor UI in detail, but will note how it integrates with the backend.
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
                  <span className="content-section__title-icon">Capacity Estimation</span>
                </h2>
                <p>
                  Back-of-the-envelope calculations for a prompt engineering platform differ from
                  traditional systems because <strong>the dominant cost is not compute or storage, it is
                  LLM API spend</strong>. Our platform must minimize unnecessary LLM calls while
                  maximizing the value of every token spent.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50M</div>
                    <div className="estimation-card__label">Daily Executions</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Prompt Templates</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~580</div>
                    <div className="estimation-card__label">Avg QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">$150K+</div>
                    <div className="estimation-card__label">Daily LLM Cost</div>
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
                        <td>50M / 86,400s</td>
                        <td><code>~580</code></td>
                        <td>Manageable for a service cluster. The bottleneck is upstream LLM providers, not our platform.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>580 x 5 (peak factor)</td>
                        <td><code>~2,900</code></td>
                        <td>Must implement request queuing and backpressure. LLM rate limits are typically 1K-10K RPM per key.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Tokens per Request</td>
                        <td>~1,500 input + ~500 output</td>
                        <td><code>~2,000 tokens</code></td>
                        <td>Token counting must be fast (sub-millisecond). Use tiktoken or equivalent local tokenizer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Token Volume</td>
                        <td>50M x 2,000 tokens</td>
                        <td><code>100B tokens/day</code></td>
                        <td>At $3/M input tokens (GPT-4 class), daily cost is ~$150K. Even 10% savings through caching saves $15K/day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Storage (Embeddings)</td>
                        <td>10M unique prompts x 1,536 dims x 4 bytes</td>
                        <td><code>~60 GB</code></td>
                        <td>Fits in a Redis cluster with vector search capability. Justifies the infrastructure cost if cache hit rate exceeds 15%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Execution Logs Storage</td>
                        <td>50M x 5KB avg log entry</td>
                        <td><code>~250 GB/day</code></td>
                        <td>Need efficient log storage with time-based retention. Elasticsearch for search, S3 for cold storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A/B Test Evaluations</td>
                        <td>~1,000 concurrent tests x 1,000 samples each</td>
                        <td><code>~1M eval/day</code></td>
                        <td>Evaluation pipeline must be async. LLM-as-judge calls add to cost and must be budgeted separately.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">Key Insight</span>
                  <div className="note__content">
                    <strong>The Cost Equation Drives Everything</strong>
                    At $150K/day in LLM costs, the platform's primary value proposition is cost reduction.
                    A semantic cache with a 30% hit rate saves <strong>$45K per day</strong> ($16.4M per year).
                    A model router that shifts 40% of traffic from GPT-4 to a capable smaller model at 10x
                    lower cost saves another <strong>$54K per day</strong>. The platform pays for itself
                    many times over through intelligent routing and caching alone.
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
                  <span className="content-section__title-icon">Architecture</span>
                </h2>
                <p>
                  The platform follows a layered architecture with clear separation between the authoring
                  plane (where prompt engineers work) and the execution plane (where production traffic flows).
                  This separation ensures that experimentation in the authoring plane never impacts production
                  latency or reliability.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', height: 'auto' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(99,102,241,0.05)" strokeWidth="0.5" />
                      </pattern>
                      <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                      </linearGradient>
                      <linearGradient id="cacheGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#f97316" stopOpacity="0.7" />
                      </linearGradient>
                      <linearGradient id="evalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.7" />
                      </linearGradient>
                    </defs>
                    <rect width="900" height="620" fill="url(#grid)" />

                    {/* Title */}
                    <text x="450" y="28" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">Prompt Engineering Platform - High-Level Architecture</text>

                    {/* Developer / Prompt Editor */}
                    <rect x="30" y="50" width="140" height="50" rx="10" fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="100" y="72" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Developer</text>
                    <text x="100" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9">Prompt Engineer</text>

                    {/* Arrow: Developer -> Prompt Editor */}
                    <line x1="170" y1="75" x2="210" y2="75" stroke="url(#flowGrad)" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Prompt Editor */}
                    <rect x="210" y="50" width="150" height="50" rx="10" fill="rgba(99,102,241,0.2)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="285" y="72" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="600">Prompt Editor</text>
                    <text x="285" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9">Templates + Variables</text>

                    {/* Arrow: Editor -> Template Registry */}
                    <line x1="360" y1="75" x2="400" y2="75" stroke="url(#flowGrad)" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Template Registry */}
                    <rect x="400" y="50" width="150" height="50" rx="10" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="475" y="72" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Template Registry</text>
                    <text x="475" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9">Versioned Prompt Store</text>

                    {/* Arrow: Registry -> A/B Router */}
                    <line x1="550" y1="75" x2="590" y2="75" stroke="url(#flowGrad)" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* A/B Router */}
                    <rect x="590" y="50" width="130" height="50" rx="10" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="655" y="72" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">A/B Router</text>
                    <text x="655" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9">Traffic Splitting</text>

                    {/* Arrow: A/B Router -> LLM Providers */}
                    <line x1="720" y1="75" x2="760" y2="75" stroke="url(#flowGrad)" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* LLM Providers */}
                    <rect x="760" y="45" width="120" height="60" rx="10" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="820" y="67" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">LLM Providers</text>
                    <text x="820" y="82" textAnchor="middle" fill="#94a3b8" fontSize="8">OpenAI / Anthropic</text>
                    <text x="820" y="94" textAnchor="middle" fill="#94a3b8" fontSize="8">Google / Local</text>

                    {/* Version Control - Below Editor */}
                    <rect x="210" y="130" width="150" height="45" rx="8" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" strokeWidth="1.2" />
                    <text x="285" y="150" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Version Control</text>
                    <text x="285" y="164" textAnchor="middle" fill="#94a3b8" fontSize="8">Branch / Tag / Rollback</text>
                    <line x1="285" y1="100" x2="285" y2="130" stroke="#8b5cf6" strokeWidth="1.2" strokeDasharray="4,3" />

                    {/* Cost Tracker - Below A/B Router */}
                    <rect x="590" y="130" width="130" height="45" rx="8" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="1.2" />
                    <text x="655" y="150" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Cost Tracker</text>
                    <text x="655" y="164" textAnchor="middle" fill="#94a3b8" fontSize="8">Token Count / Billing</text>
                    <line x1="655" y1="100" x2="655" y2="130" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4,3" />

                    {/* Cache - Below Registry */}
                    <rect x="400" y="130" width="150" height="45" rx="8" fill="rgba(239,68,68,0.15)" stroke="#f97316" strokeWidth="1.2" />
                    <text x="475" y="150" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="600">Semantic Cache</text>
                    <text x="475" y="164" textAnchor="middle" fill="#94a3b8" fontSize="8">Redis + Embeddings</text>
                    <line x1="475" y1="100" x2="475" y2="130" stroke="#f97316" strokeWidth="1.2" strokeDasharray="4,3" />

                    {/* === Execution Layer === */}
                    <rect x="30" y="210" width="840" height="150" rx="12" fill="rgba(30,41,59,0.5)" stroke="rgba(99,102,241,0.2)" strokeWidth="1" />
                    <text x="60" y="232" fill="#94a3b8" fontSize="10" fontWeight="600">EXECUTION LAYER</text>

                    {/* Template Renderer */}
                    <rect x="50" y="245" width="155" height="50" rx="8" fill="rgba(99,102,241,0.12)" stroke="#6366f1" strokeWidth="1" />
                    <text x="127" y="265" textAnchor="middle" fill="#a5b4fc" fontSize="9.5" fontWeight="600">Template Renderer</text>
                    <text x="127" y="280" textAnchor="middle" fill="#94a3b8" fontSize="8">Variable Injection</text>

                    {/* Chain Executor */}
                    <rect x="225" y="245" width="155" height="50" rx="8" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="302" y="265" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="600">Chain Executor</text>
                    <text x="302" y="280" textAnchor="middle" fill="#94a3b8" fontSize="8">DAG Workflow Engine</text>

                    {/* Model Router */}
                    <rect x="400" y="245" width="155" height="50" rx="8" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1" />
                    <text x="477" y="265" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="600">Model Router</text>
                    <text x="477" y="280" textAnchor="middle" fill="#94a3b8" fontSize="8">Cost / Quality Routing</text>

                    {/* Rate Limiter */}
                    <rect x="575" y="245" width="140" height="50" rx="8" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1" />
                    <text x="645" y="265" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="600">Rate Limiter</text>
                    <text x="645" y="280" textAnchor="middle" fill="#94a3b8" fontSize="8">Per-Tenant Throttle</text>

                    {/* Response Streamer */}
                    <rect x="735" y="245" width="120" height="50" rx="8" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="795" y="265" textAnchor="middle" fill="#c4b5fd" fontSize="9.5" fontWeight="600">Streamer</text>
                    <text x="795" y="280" textAnchor="middle" fill="#94a3b8" fontSize="8">SSE / WebSocket</text>

                    {/* Arrows within execution layer */}
                    <line x1="205" y1="270" x2="225" y2="270" stroke="#6366f1" strokeWidth="1.2" markerEnd="url(#arrowhead)" />
                    <line x1="380" y1="270" x2="400" y2="270" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowhead)" />
                    <line x1="555" y1="270" x2="575" y2="270" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#arrowhead)" />
                    <line x1="715" y1="270" x2="735" y2="270" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Execution layer label for Kafka */}
                    <rect x="50" y="310" width="820" height="35" rx="6" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.2)" strokeWidth="1" />
                    <text x="450" y="332" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Kafka Event Bus - Execution Events, Evaluation Triggers, Analytics Events</text>

                    {/* === Evaluation Pipeline === */}
                    <rect x="30" y="385" width="410" height="120" rx="12" fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.2)" strokeWidth="1" />
                    <text x="60" y="407" fill="#6ee7b7" fontSize="10" fontWeight="600">EVALUATION PIPELINE</text>

                    <rect x="50" y="418" width="115" height="40" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1" />
                    <text x="107" y="435" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="600">Auto Scorer</text>
                    <text x="107" y="448" textAnchor="middle" fill="#94a3b8" fontSize="7">BLEU/ROUGE/Custom</text>

                    <rect x="180" y="418" width="115" height="40" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1" />
                    <text x="237" y="435" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="600">LLM-as-Judge</text>
                    <text x="237" y="448" textAnchor="middle" fill="#94a3b8" fontSize="7">GPT-4 Eval</text>

                    <rect x="310" y="418" width="115" height="40" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1" />
                    <text x="367" y="435" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="600">Human Review</text>
                    <text x="367" y="448" textAnchor="middle" fill="#94a3b8" fontSize="7">Crowdsource / SME</text>

                    {/* Significance Calculator */}
                    <rect x="50" y="468" width="375" height="28" rx="5" fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.15)" strokeWidth="1" />
                    <text x="237" y="486" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="600">Statistical Significance Calculator (Chi-squared / Bootstrap)</text>

                    {/* === Analytics Dashboard === */}
                    <rect x="460" y="385" width="410" height="120" rx="12" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1" />
                    <text x="490" y="407" fill="#c4b5fd" fontSize="10" fontWeight="600">ANALYTICS AND OBSERVABILITY</text>

                    <rect x="480" y="418" width="110" height="40" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="535" y="435" textAnchor="middle" fill="#c4b5fd" fontSize="8.5" fontWeight="600">Latency Metrics</text>
                    <text x="535" y="448" textAnchor="middle" fill="#94a3b8" fontSize="7">p50/p95/p99</text>

                    <rect x="605" y="418" width="110" height="40" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="660" y="435" textAnchor="middle" fill="#c4b5fd" fontSize="8.5" fontWeight="600">Cost Dashboard</text>
                    <text x="660" y="448" textAnchor="middle" fill="#94a3b8" fontSize="7">$/prompt, $/token</text>

                    <rect x="730" y="418" width="120" height="40" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="790" y="435" textAnchor="middle" fill="#c4b5fd" fontSize="8.5" fontWeight="600">Quality Scores</text>
                    <text x="790" y="448" textAnchor="middle" fill="#94a3b8" fontSize="7">Accuracy/Safety</text>

                    <rect x="480" y="468" width="370" height="28" rx="5" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.15)" strokeWidth="1" />
                    <text x="665" y="486" textAnchor="middle" fill="#c4b5fd" fontSize="8.5" fontWeight="600">Prometheus + Grafana - Real-Time Monitoring</text>

                    {/* === Data Layer === */}
                    <rect x="30" y="530" width="840" height="70" rx="12" fill="rgba(30,41,59,0.5)" stroke="rgba(59,130,246,0.2)" strokeWidth="1" />
                    <text x="60" y="552" fill="#94a3b8" fontSize="10" fontWeight="600">DATA LAYER</text>

                    <rect x="50" y="560" width="130" height="30" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="115" y="580" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">PostgreSQL</text>

                    <rect x="200" y="560" width="100" height="30" rx="5" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1" />
                    <text x="250" y="580" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">Redis</text>

                    <rect x="320" y="560" width="130" height="30" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="385" y="580" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="600">Elasticsearch</text>

                    <rect x="470" y="560" width="100" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1" />
                    <text x="520" y="580" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">S3</text>

                    <rect x="590" y="560" width="100" height="30" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="640" y="580" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="600">Kafka</text>

                    <rect x="710" y="560" width="140" height="30" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="780" y="580" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontWeight="600">MongoDB</text>

                    {/* Arrow definitions */}
                    <defs>
                      <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#6366f1" />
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
                      title: 'Authoring Layer (Editor + Registry + Version Control)',
                      desc: 'The developer-facing plane where prompt engineers author templates, manage variables, tag versions, and configure A/B tests. This layer has low QPS (human-speed interactions) but requires strong consistency. Template changes must be immediately visible to the author. We use PostgreSQL for the prompt registry because ACID transactions protect against concurrent edits to the same template.',
                    },
                    {
                      title: 'Execution Layer (Renderer + Router + Rate Limiter + Streamer)',
                      desc: 'The hot path for production traffic. When an application calls the platform to execute a prompt, this layer renders the template with variables, checks the semantic cache, routes to the optimal LLM provider, manages rate limits, and streams the response back. Latency budget: less than 50ms of overhead. This layer is stateless and horizontally scalable. Every component reads from cache or config; no writes to persistent storage on the hot path.',
                    },
                    {
                      title: 'Evaluation Layer (Auto Scorer + LLM-as-Judge + Human Review)',
                      desc: 'Asynchronous pipeline that scores prompt outputs for quality, relevance, and safety. Triggered by Kafka events after each execution. Three scoring tiers: automated metrics (fast, cheap, coarse), LLM-as-judge (medium speed, medium cost, nuanced), and human evaluation (slow, expensive, gold standard). Results feed back into the A/B test significance calculator to determine which prompt variant wins.',
                    },
                    {
                      title: 'Analytics Layer (Prometheus + Grafana + Custom Dashboards)',
                      desc: 'Collects metrics from every layer: execution latency, token counts, costs, cache hit rates, evaluation scores, error rates. Prometheus scrapes metrics every 15 seconds. Grafana provides real-time dashboards. Custom dashboards show prompt-level cost attribution and quality trends over time. This layer is purely read-oriented and can lag behind by up to 30 seconds.',
                    },
                    {
                      title: 'Data Layer (PostgreSQL, Redis, Elasticsearch, S3, Kafka, MongoDB)',
                      desc: 'Polyglot persistence chosen by access pattern. PostgreSQL for prompt metadata and version history (ACID, relational queries). Redis for semantic cache and real-time counters (sub-millisecond lookups). Elasticsearch for prompt search and log analysis (full-text search). S3 for execution logs and evaluation datasets (cheap, durable). Kafka for event streaming between layers (decoupled, durable). MongoDB for flexible evaluation results (schema-less, nested documents).',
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

          {/* ============ PROMPT TEMPLATE ENGINE ============ */}
          <section id="template-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Deep Dive 1</span>
                </h2>
                <h2 className="content-section__title">
                  Prompt Template Engine
                </h2>
                <p>
                  The template engine is the core authoring tool. It transforms a prompt template with
                  placeholders into a fully rendered prompt ready for LLM execution. Unlike simple string
                  interpolation, a production template engine must handle <strong>typed variables, conditional
                  blocks, few-shot example management, and token budget enforcement</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Template Syntax Design
                </h3>
                <p>
                  We use a Jinja2-inspired syntax because it is familiar to most engineers and supports
                  the three constructs we need: variable interpolation, conditionals, and loops for few-shot
                  examples.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Prompt Template</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Template: customer_support_classifier (v3.2.1)
# Variables: {customer_message: string, tone: enum[formal,casual], examples: FewShotSet}

You are a customer support classifier for an e-commerce platform.

{% if tone == "formal" %}
Respond in a professional, formal tone.
{% else %}
Respond in a friendly, conversational tone.
{% endif %}

Classify the customer message into one of: [BILLING, SHIPPING, PRODUCT, ACCOUNT, OTHER].

{% for example in examples %}
Customer: {{ example.input }}
Classification: {{ example.output }}
{% endfor %}

Customer: {{ customer_message }}
Classification:`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Variable System Design
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Variable Type</th>
                        <th>Example</th>
                        <th>Validation</th>
                        <th>Why This Type Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>String</td>
                        <td><code>{"{{ customer_message }}"}</code></td>
                        <td>Max length, regex pattern, required/optional</td>
                        <td>Prevents prompt injection by validating input length and content before rendering</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Enum</td>
                        <td><code>{"{{ tone }}"}</code></td>
                        <td>Must be one of defined values</td>
                        <td>Constrains inputs to known-good values. Prevents unexpected template branches.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FewShotSet</td>
                        <td><code>{"{% for ex in examples %}"}</code></td>
                        <td>Min/max count, token budget per example</td>
                        <td>Controls how many examples are included based on remaining token budget. Critical for staying within context window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Number</td>
                        <td><code>{"{{ max_results }}"}</code></td>
                        <td>Min/max range, integer vs float</td>
                        <td>Used in prompts that instruct the LLM to return a specific count of items.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>JSON</td>
                        <td><code>{"{{ schema }}"}</code></td>
                        <td>JSON Schema validation</td>
                        <td>For prompts that include structured data context. Schema validation prevents malformed JSON from breaking the prompt.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Few-Shot Example Management
                </h3>
                <p>
                  Few-shot examples are the most powerful lever for improving prompt quality, but they
                  consume tokens. The template engine must dynamically select and include examples based
                  on the remaining token budget and relevance to the input.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Example Pool',
                      desc: 'Each template has an associated pool of labeled examples stored in PostgreSQL. A customer support classifier might have 500+ examples spanning all categories. Examples are tagged with metadata (category, difficulty, edge_case).',
                    },
                    {
                      title: 'Dynamic Selection',
                      desc: 'At render time, the engine selects examples based on a strategy: "most diverse" (one per category), "most similar" (embedding similarity to the input), or "most challenging" (edge cases the model struggles with). Selection strategy is configurable per template.',
                    },
                    {
                      title: 'Token Budget Enforcement',
                      desc: 'The engine counts tokens for the system prompt, variable content, and selected examples. If the total exceeds the model\'s context window minus the desired output length, examples are dropped in priority order until the prompt fits. This happens in under 1ms using a pre-computed token count per example.',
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
                  <span className="note__icon">Key</span>
                  <div className="note__content">
                    <strong>Token Budget Formula</strong>
                    <br />
                    <code>available_for_examples = model_context_window - system_prompt_tokens - variable_tokens - desired_output_tokens - safety_margin(100)</code>
                    <br /><br />
                    For a GPT-4 call with 128K context, a 500-token system prompt, 200-token input, and
                    1,000-token desired output: <code>128,000 - 500 - 200 - 1,000 - 100 = 126,200 tokens</code>{' '}
                    available for examples. In practice, you rarely need this many. The engine caps at
                    the configured max_examples (typically 5-20) well before hitting the token limit.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ VERSION CONTROL & REGISTRY ============ */}
          <section id="version-control">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Deep Dive 2</span>
                </h2>
                <h2 className="content-section__title">
                  Version Control and Prompt Registry
                </h2>
                <p>
                  Prompts are deployment artifacts. Like container images or API schemas, they must be
                  versioned, tagged, and deployable through a controlled pipeline. The version control
                  system provides Git-like semantics optimized for structured prompt documents rather
                  than flat files.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Data Model
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Core prompt registry tables (PostgreSQL)

CREATE TABLE prompt_templates (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            VARCHAR(128) UNIQUE NOT NULL,  -- e.g., "customer-support-classifier"
  display_name    VARCHAR(256) NOT NULL,
  description     TEXT,
  owner_team      VARCHAR(64) NOT NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  is_archived     BOOLEAN DEFAULT FALSE
);

CREATE TABLE prompt_versions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id     UUID REFERENCES prompt_templates(id),
  version         VARCHAR(32) NOT NULL,           -- semver: "3.2.1"
  system_prompt   TEXT NOT NULL,
  user_prompt     TEXT NOT NULL,
  variables       JSONB NOT NULL,                 -- schema definition for each variable
  model_config    JSONB NOT NULL,                 -- model, temperature, max_tokens, etc.
  few_shot_config JSONB,                          -- example selection strategy
  token_count     INTEGER NOT NULL,               -- pre-computed base token count
  parent_version  UUID REFERENCES prompt_versions(id),
  created_by      VARCHAR(128) NOT NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  commit_message  TEXT,
  UNIQUE(template_id, version)
);

CREATE TABLE prompt_tags (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id     UUID REFERENCES prompt_templates(id),
  tag_name        VARCHAR(64) NOT NULL,           -- "production", "staging", "canary"
  version_id      UUID REFERENCES prompt_versions(id),
  created_by      VARCHAR(128) NOT NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(template_id, tag_name)
);

CREATE TABLE prompt_deployments (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id     UUID REFERENCES prompt_templates(id),
  version_id      UUID REFERENCES prompt_versions(id),
  environment     VARCHAR(32) NOT NULL,           -- "production", "staging"
  traffic_pct     INTEGER DEFAULT 100,            -- for canary/A/B deploys
  deployed_by     VARCHAR(128) NOT NULL,
  deployed_at     TIMESTAMPTZ DEFAULT NOW(),
  rollback_to     UUID REFERENCES prompt_deployments(id)
);`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Version Lifecycle
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Draft',
                      desc: 'Engineer creates or modifies a prompt template in the editor. Changes are saved as drafts with auto-save. Drafts are not versioned and can be freely edited. Only one draft per template per user.',
                    },
                    {
                      title: 'Commit (Create Version)',
                      desc: 'Engineer commits the draft, creating an immutable version with a semantic version number (major.minor.patch). A commit message describes the change. The version is linked to its parent for history traversal. Token count is computed and stored.',
                    },
                    {
                      title: 'Tag',
                      desc: 'A version is tagged for a specific environment: "staging", "canary", "production". Tags are mutable pointers (like Git tags). Moving the "production" tag from v3.1.0 to v3.2.0 is a deployment. Moving it back is a rollback.',
                    },
                    {
                      title: 'Deploy',
                      desc: 'Deployment creates a deployment record with an optional traffic percentage. A canary deploy might route 5% of traffic to the new version. The execution layer reads the active deployment for each template and routes accordingly.',
                    },
                    {
                      title: 'Rollback',
                      desc: 'If evaluation metrics degrade, the deployment is rolled back by re-pointing the tag to the previous version. Rollback is instant (updating a tag pointer in PostgreSQL) and does not require re-deployment of any service. The rollback_to field creates an audit trail.',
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
                  Prompt Registry and Discovery
                </h3>
                <p>
                  The registry is a searchable catalog of all prompt templates in the organization.
                  It serves the same purpose as a Docker registry or npm registry, but for prompts.
                  Templates are searchable by name, tag, owner team, model, and use case using{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>.
                </p>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">Detail</span>
                  <div className="note__content">
                    <strong>Why Not Just Use Git?</strong>
                    <br />
                    Git stores flat files with line-based diffs. Prompts are structured documents with metadata
                    (variables, model config, few-shot examples). A custom version control system lets us:
                    (1) validate the prompt schema on commit, (2) compute token counts automatically,
                    (3) track model config changes separately from prompt text changes, and (4) integrate
                    deployment tags directly into the versioning model. Git would require external tooling
                    for all of these, adding unnecessary complexity.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ A/B TESTING & EVALUATION ============ */}
          <section id="ab-testing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Deep Dive 3</span>
                </h2>
                <h2 className="content-section__title">
                  A/B Testing and Evaluation Framework
                </h2>
                <p>
                  The evaluation framework is the most critical and most complex subsystem.
                  Because LLM outputs are non-deterministic and often subjective, we cannot
                  use simple equality assertions. Instead, we build a multi-layered evaluation
                  pipeline that combines automated metrics, LLM-based scoring, and human judgment.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Evaluation Metrics
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Type</th>
                        <th>Range</th>
                        <th>When to Use</th>
                        <th>Limitation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exact Match</td>
                        <td>Automated</td>
                        <td>0 or 1</td>
                        <td>Classification tasks with known labels</td>
                        <td>Too strict for generative tasks</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BLEU Score</td>
                        <td>Automated</td>
                        <td>0.0 - 1.0</td>
                        <td>Translation, summarization with reference outputs</td>
                        <td>Does not capture semantic similarity well</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ROUGE Score</td>
                        <td>Automated</td>
                        <td>0.0 - 1.0</td>
                        <td>Summarization (recall-oriented)</td>
                        <td>High ROUGE does not guarantee quality</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Similarity</td>
                        <td>Automated</td>
                        <td>0.0 - 1.0</td>
                        <td>Open-ended generation against reference</td>
                        <td>Requires embedding model; adds latency and cost</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM-as-Judge (Accuracy)</td>
                        <td>LLM-Eval</td>
                        <td>1 - 5</td>
                        <td>Factual correctness, instruction following</td>
                        <td>Costs $0.01-0.05 per evaluation; introduces evaluator bias</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM-as-Judge (Relevance)</td>
                        <td>LLM-Eval</td>
                        <td>1 - 5</td>
                        <td>Whether the output addresses the user query</td>
                        <td>Subjective; may disagree with domain experts</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Score</td>
                        <td>LLM-Eval</td>
                        <td>Pass/Fail</td>
                        <td>Detecting harmful, biased, or inappropriate content</td>
                        <td>Must be calibrated against human labels regularly</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Preference</td>
                        <td>Human</td>
                        <td>A/B/Tie</td>
                        <td>Gold standard for subjective quality</td>
                        <td>Expensive ($0.10-1.00 per eval), slow (hours to days)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  A/B Test Configuration
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - A/B Test Config</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "test_id": "ab_classifier_v3_vs_v4",
  "template_slug": "customer-support-classifier",
  "variants": [
    {
      "name": "control",
      "version": "3.2.1",
      "traffic_pct": 50
    },
    {
      "name": "treatment",
      "version": "4.0.0",
      "traffic_pct": 50
    }
  ],
  "evaluation": {
    "primary_metric": "exact_match_accuracy",
    "secondary_metrics": ["latency_p99", "cost_per_call", "safety_score"],
    "min_sample_size": 1000,
    "significance_level": 0.05,
    "max_duration_hours": 72
  },
  "guardrails": {
    "max_cost_increase_pct": 20,
    "min_safety_score": 0.95,
    "auto_rollback_on_safety_failure": true
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Statistical Significance Calculation
                </h3>
                <p>
                  Because LLM outputs are stochastic, we need statistical rigor to determine if one
                  prompt variant is truly better than another or if the difference is due to random
                  variation.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Significance Calculator</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`import numpy as np
from scipy import stats

def calculate_significance(control_scores, treatment_scores, alpha=0.05):
    """
    Determine if treatment is significantly better than control.
    Uses Welch's t-test (does not assume equal variance).
    """
    n_control = len(control_scores)
    n_treatment = len(treatment_scores)

    # Check minimum sample size
    if n_control < 30 or n_treatment < 30:
        return {"significant": False, "reason": "insufficient_samples"}

    # Welch's t-test (two-tailed)
    t_stat, p_value = stats.ttest_ind(
        treatment_scores, control_scores, equal_var=False
    )

    # Effect size (Cohen's d)
    pooled_std = np.sqrt(
        (np.std(control_scores)**2 + np.std(treatment_scores)**2) / 2
    )
    cohens_d = (np.mean(treatment_scores) - np.mean(control_scores)) / pooled_std

    return {
        "significant": p_value < alpha,
        "p_value": round(p_value, 6),
        "effect_size": round(cohens_d, 4),
        "control_mean": round(np.mean(control_scores), 4),
        "treatment_mean": round(np.mean(treatment_scores), 4),
        "improvement_pct": round(
            (np.mean(treatment_scores) - np.mean(control_scores))
            / np.mean(control_scores) * 100, 2
        ),
        "samples": {"control": n_control, "treatment": n_treatment}
    }

# Example result:
# {
#   "significant": True,
#   "p_value": 0.0023,
#   "effect_size": 0.34,
#   "control_mean": 0.823,
#   "treatment_mean": 0.871,
#   "improvement_pct": 5.83,
#   "samples": {"control": 1247, "treatment": 1253}
# }`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">Warning</span>
                  <div className="note__content">
                    <strong>Evaluation Pitfall: LLM-as-Judge Bias</strong>
                    <br />
                    When using one LLM to judge another's output, the evaluator may have systematic biases.
                    GPT-4 tends to prefer verbose responses. Claude tends to prefer responses that
                    acknowledge uncertainty. To mitigate this: (1) use multiple evaluator models and average
                    scores, (2) calibrate against a human-labeled golden set of at least 200 examples, and
                    (3) randomize the order in which variants are presented to the evaluator to prevent
                    position bias.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COST OPTIMIZATION ============ */}
          <section id="cost-optimization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Deep Dive 4</span>
                </h2>
                <h2 className="content-section__title">
                  Cost Optimization
                </h2>
                <p>
                  At $150K per day in LLM API costs, even small optimizations translate to massive savings.
                  The cost optimization layer has three strategies: <strong>token counting and budgeting,
                  intelligent model routing, and semantic caching</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Token Counting and Cost Attribution
                </h3>
                <p>
                  Every prompt execution is metered. Token counts are computed locally using the
                  model-specific tokenizer (tiktoken for OpenAI, SentencePiece for others) before
                  the request is sent. This enables real-time cost estimation without waiting for the
                  provider's response headers.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Input Cost (per 1M tokens)</th>
                        <th>Output Cost (per 1M tokens)</th>
                        <th>Typical Use Case</th>
                        <th>Relative Cost Index</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPT-4o</td>
                        <td>$2.50</td>
                        <td>$10.00</td>
                        <td>Complex reasoning, multi-step analysis</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>1.0x (baseline)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Claude 3.5 Sonnet</td>
                        <td>$3.00</td>
                        <td>$15.00</td>
                        <td>Long-form generation, analysis</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>1.2x</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPT-4o-mini</td>
                        <td>$0.15</td>
                        <td>$0.60</td>
                        <td>Classification, extraction, simple tasks</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.06x</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Claude 3.5 Haiku</td>
                        <td>$0.80</td>
                        <td>$4.00</td>
                        <td>Fast classification, routing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>0.32x</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gemini 1.5 Flash</td>
                        <td>$0.075</td>
                        <td>$0.30</td>
                        <td>High-volume simple tasks</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.03x</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Intelligent Model Routing
                </h3>
                <p>
                  Not every prompt needs the most powerful (and expensive) model. The model router
                  analyzes the prompt and routes to the cheapest model that meets quality requirements.
                  Routing decisions are based on three signals:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: 'Complexity',
                      title: 'Task Complexity Classifier',
                      desc: 'A small, fast model (or heuristic) classifies each request as simple/medium/complex. Simple tasks (classification, extraction) route to GPT-4o-mini. Complex tasks (multi-step reasoning, creative writing) route to GPT-4o or Claude. This single optimization can reduce costs by 40-60% with less than 2% quality degradation.',
                    },
                    {
                      icon: 'History',
                      title: 'Historical Performance',
                      desc: 'For each prompt template, we track which model achieves acceptable quality scores from the evaluation pipeline. If GPT-4o-mini scores above 0.9 on the customer-support-classifier template, all traffic for that template routes to GPT-4o-mini. No need to send it to GPT-4o at 16x the cost.',
                    },
                    {
                      icon: 'Budget',
                      title: 'Cost Budget Enforcement',
                      desc: 'Each team has a daily/monthly LLM cost budget. When a team approaches their budget limit, the router automatically downgrades to cheaper models or enables more aggressive caching. Budget alerts fire at 80% and 95% utilization via the analytics pipeline.',
                    },
                    {
                      icon: 'Fallback',
                      title: 'Provider Failover',
                      desc: 'If OpenAI returns a 429 (rate limit) or 500 (server error), the router automatically fails over to Anthropic or Google. Failover is transparent to the caller. The router maintains a health score per provider based on recent error rates and latency.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Semantic Caching
                </h3>
                <p>
                  Many prompt executions are semantically identical even if the exact text differs.
                  "What is the capital of France?" and "Tell me France's capital city" should return cached
                  results. The semantic cache uses embedding similarity to match incoming requests against
                  previously cached responses.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Semantic Cache Lookup</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`async def semantic_cache_lookup(prompt_text, template_id, threshold=0.95):
    """
    Check if a semantically similar prompt has been executed recently.
    Uses Redis with vector similarity search (RediSearch).
    """
    # Generate embedding for the incoming prompt
    embedding = await embed_model.encode(prompt_text)  # ~2ms

    # Search Redis for similar cached prompts (cosine similarity)
    results = await redis.ft("prompt_cache").search(
        query=f"@template_id:{template_id} => "
              f"[KNN 1 @embedding $vec AS score]",
        query_params={"vec": embedding.tobytes()},
    )

    if results.total > 0 and float(results.docs[0].score) >= threshold:
        # Cache HIT - return cached response
        cached = json.loads(results.docs[0].response)
        metrics.increment("cache.hit", tags={"template": template_id})
        return {
            "response": cached["response"],
            "cached": True,
            "similarity": float(results.docs[0].score),
            "original_cost": cached["cost"],
            "saved_cost": cached["cost"],  # We saved this much
        }

    # Cache MISS - will proceed to LLM call
    metrics.increment("cache.miss", tags={"template": template_id})
    return None

# Cache hit rates by template type (observed):
# Classification:     65-80%  (limited output space)
# FAQ/Knowledge:      40-55%  (many repeated questions)
# Summarization:      15-25%  (unique inputs)
# Creative writing:    5-10%  (highly unique inputs)`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">Math</span>
                  <div className="note__content">
                    <strong>Cache ROI Calculation</strong>
                    <br />
                    With 50M daily executions at an average cost of $0.003 per call:
                    <br />
                    - At 30% cache hit rate: 15M hits x $0.003 = <strong>$45,000 saved per day</strong>
                    <br />
                    - Cache infrastructure cost (Redis cluster with vector search): ~$2,000/day
                    <br />
                    - Net savings: <strong>$43,000 per day</strong> ($15.7M per year)
                    <br />
                    - ROI: 22.5x the infrastructure cost
                    <br /><br />
                    The cache pays for itself even at a 5% hit rate. Below 5%, the embedding computation
                    cost exceeds the savings, and the cache should be disabled for that template.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PROMPT CHAINS & COMPOSITION ============ */}
          <section id="prompt-chains">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Deep Dive 5</span>
                </h2>
                <h2 className="content-section__title">
                  Prompt Chains and Composition
                </h2>
                <p>
                  Most real-world LLM applications require multiple prompt calls orchestrated in sequence
                  or parallel. A customer support system might: (1) classify the intent, (2) retrieve
                  relevant knowledge, (3) generate a draft response, (4) check for safety, and (5) polish
                  the tone. This is a <strong>prompt chain</strong> -- a directed acyclic graph (DAG) where
                  each node is a prompt execution and edges define data flow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Chain Definition Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Prompt Chain Definition</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Chain: customer_support_pipeline
name: customer_support_pipeline
version: "2.1.0"
description: "End-to-end customer support response generation"

nodes:
  classify:
    template: customer-support-classifier@production
    inputs:
      customer_message: "{{ chain.input.message }}"
    outputs: [category, confidence]

  route:
    type: conditional
    condition: "classify.confidence > 0.8"
    true_branch: retrieve_knowledge
    false_branch: escalate_to_human

  retrieve_knowledge:
    template: knowledge-retriever@production
    inputs:
      query: "{{ chain.input.message }}"
      category: "{{ classify.category }}"
    outputs: [relevant_docs]

  generate_response:
    template: response-generator@production
    depends_on: [retrieve_knowledge]
    inputs:
      message: "{{ chain.input.message }}"
      category: "{{ classify.category }}"
      context: "{{ retrieve_knowledge.relevant_docs }}"
    outputs: [draft_response]

  safety_check:
    template: safety-checker@production
    depends_on: [generate_response]
    inputs:
      response: "{{ generate_response.draft_response }}"
    outputs: [is_safe, violations]

  finalize:
    type: conditional
    condition: "safety_check.is_safe == true"
    true_branch: output_response
    false_branch: regenerate_safe

  output_response:
    type: output
    value: "{{ generate_response.draft_response }}"

  escalate_to_human:
    type: output
    value: null
    metadata:
      escalation_reason: "Low classifier confidence"

  regenerate_safe:
    template: safe-response-generator@production
    inputs:
      original: "{{ generate_response.draft_response }}"
      violations: "{{ safety_check.violations }}"
    outputs: [safe_response]`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Chain Execution Engine
                </h3>
                <p>
                  The chain executor is a DAG runner that manages the lifecycle of a multi-step workflow.
                  It handles parallel execution of independent nodes, error propagation, retry logic, and
                  partial result caching.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Implementation</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parallel Execution</td>
                        <td>Nodes with no dependencies run concurrently via async task pool</td>
                        <td>A 5-node chain with 2 parallel branches completes in 3 sequential steps instead of 5. Saves 40% latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conditional Branching</td>
                        <td>Evaluate conditions against previous node outputs using a safe expression parser</td>
                        <td>Enables dynamic workflows: skip expensive LLM calls when a cheap classifier provides high-confidence results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node-Level Retry</td>
                        <td>Exponential backoff with jitter, max 3 retries per node</td>
                        <td>LLM API calls fail transiently (rate limits, timeouts). Retrying individual nodes avoids restarting the entire chain.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Partial Caching</td>
                        <td>Cache results per node. On chain re-execution, skip nodes with cached results.</td>
                        <td>If the safety check fails and we regenerate, we do not re-run the classifier or retriever. Only changed nodes execute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timeout and Circuit Breaker</td>
                        <td>Per-node timeout (default 30s). Circuit breaker opens after 5 consecutive failures.</td>
                        <td>Prevents a single slow LLM provider from blocking the entire chain. Failed nodes return a fallback response.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Execution Tracing</td>
                        <td>Each node logs input, output, latency, tokens, cost, and model used</td>
                        <td>Full observability into which step of the chain is the bottleneck. Essential for debugging and optimization.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">Key</span>
                  <div className="note__content">
                    <strong>Chain Cost Estimation</strong>
                    <br />
                    The example customer support chain has 3-4 LLM calls per execution. At $0.003 per call
                    average, each customer interaction costs ~$0.012. For a company handling 100K support
                    tickets per day, that is $1,200/day in LLM costs -- likely cheaper than a single human
                    support agent. The chain executor tracks cost per chain execution and breaks it down
                    by node, enabling targeted optimization of the most expensive steps.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ANALYTICS & OBSERVABILITY ============ */}
          <section id="analytics">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Deep Dive 6</span>
                </h2>
                <h2 className="content-section__title">
                  Analytics and Observability
                </h2>
                <p>
                  Observability for a prompt engineering platform goes beyond traditional APM (Application
                  Performance Monitoring). In addition to latency and error rates, we must track
                  <strong> cost attribution, quality metrics, cache effectiveness, and model performance
                  drift</strong>. This is the dashboard that prompt engineers and engineering managers
                  live in daily.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Metrics Pipeline Architecture
                </h3>
                <p>
                  Every prompt execution emits events to{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> which are consumed by three sinks:
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> for time-series metrics,
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> for searchable logs,
                  and <TechTooltip techId="s3">S3</TechTooltip> for long-term archival.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dashboard Panel</th>
                        <th>Metrics</th>
                        <th>Data Source</th>
                        <th>Alert Threshold</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Overview</td>
                        <td>p50, p95, p99 end-to-end latency per template</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> histogram</td>
                        <td>p99 &gt; 10s triggers page</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost Attribution</td>
                        <td>$ per template, $ per team, $ per model, daily/weekly trends</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> aggregations</td>
                        <td>Team budget &gt; 80% triggers alert</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Scores</td>
                        <td>Accuracy, relevance, safety scores per template version</td>
                        <td><TechTooltip techId="mongodb">MongoDB</TechTooltip> evaluation results</td>
                        <td>Quality drop &gt; 5% triggers review</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Effectiveness</td>
                        <td>Hit rate, miss rate, saved cost, latency improvement</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> INFO + Prometheus</td>
                        <td>Hit rate &lt; 10% for classification templates triggers investigation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Provider Health</td>
                        <td>Error rate, rate limit hits, latency per provider</td>
                        <td>Prometheus counters</td>
                        <td>Error rate &gt; 5% triggers failover</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token Usage</td>
                        <td>Input tokens, output tokens, context utilization per template</td>
                        <td>Prometheus + PostgreSQL</td>
                        <td>Context utilization &gt; 90% triggers warning (risk of truncation)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A/B Test Status</td>
                        <td>Active tests, sample progress, significance status</td>
                        <td>PostgreSQL + MongoDB</td>
                        <td>Test running &gt; 72 hours without significance triggers review</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Execution Event Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Execution Event</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "event_id": "evt_a1b2c3d4",
  "timestamp": "2026-02-16T14:30:00.123Z",
  "template_slug": "customer-support-classifier",
  "template_version": "3.2.1",
  "tenant_id": "team_support",
  "execution": {
    "model": "gpt-4o-mini",
    "provider": "openai",
    "input_tokens": 847,
    "output_tokens": 12,
    "total_tokens": 859,
    "latency_ms": 234,
    "cost_usd": 0.000134,
    "cached": false,
    "cache_similarity": 0.82
  },
  "chain": {
    "chain_id": "customer_support_pipeline",
    "node": "classify",
    "step": 1,
    "total_steps": 4
  },
  "ab_test": {
    "test_id": "ab_classifier_v3_vs_v4",
    "variant": "control"
  },
  "evaluation": {
    "auto_score": 1.0,
    "llm_judge_pending": true,
    "safety_score": "pass"
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Quality Drift Detection
                </h3>
                <p>
                  LLM providers update their models without notice. A model update can silently degrade
                  prompt quality. The analytics pipeline continuously monitors quality scores per template
                  and alerts when scores drift outside the expected range.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Drift Detection</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def detect_quality_drift(template_id, window_hours=24):
    """
    Compare recent quality scores against historical baseline.
    Uses a sliding window with Kolmogorov-Smirnov test.
    """
    recent = get_scores(template_id, hours=window_hours)
    baseline = get_scores(template_id, hours=168)  # 7-day baseline

    if len(recent) < 100 or len(baseline) < 500:
        return {"drift_detected": False, "reason": "insufficient_data"}

    # KS test: are the distributions significantly different?
    ks_stat, p_value = stats.ks_2samp(recent, baseline)

    mean_shift = np.mean(recent) - np.mean(baseline)

    return {
        "drift_detected": p_value < 0.01 and mean_shift < -0.02,
        "p_value": round(p_value, 6),
        "mean_shift": round(mean_shift, 4),
        "recent_mean": round(np.mean(recent), 4),
        "baseline_mean": round(np.mean(baseline), 4),
        "recommendation": "investigate" if mean_shift < -0.05
                         else "monitor"
    }`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">Insight</span>
                  <div className="note__content">
                    <strong>Grafana Dashboard Layout</strong>
                    <br />
                    The{' '}<TechTooltip techId="grafana">Grafana</TechTooltip> dashboard is organized into four rows:
                    (1) Top row: real-time cost burn rate with daily/weekly comparison.
                    (2) Second row: latency heatmap by template and provider.
                    (3) Third row: quality scores with drift alerts highlighted in red.
                    (4) Bottom row: cache hit rate and provider health status.
                    Each panel links to drill-down views for individual templates and time ranges.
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
                  <span className="content-section__title-icon">API Design</span>
                </h2>
                <p>
                  The API is the contract between the prompt engineering platform and its consumers:
                  application developers who integrate prompts into their products, and prompt engineers
                  who manage templates. We separate the API into two planes: the <strong>Management API</strong>{' '}
                  (CRUD for templates, versions, tests) and the <strong>Execution API</strong> (running
                  prompts in production).
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Execution API Endpoints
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
                        <td><code>/api/v1/execute</code></td>
                        <td>Execute a prompt template</td>
                        <td>Accepts template_slug + variables. Returns rendered response with token count, cost, and latency metadata. Supports streaming via SSE.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/execute/batch</code></td>
                        <td>Batch execute multiple prompts</td>
                        <td>Accepts array of execution requests. Executes in parallel with per-request error handling. Returns results in order. Rate limited per tenant.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/chains/run</code></td>
                        <td>Execute a prompt chain</td>
                        <td>Accepts chain_id + input variables. Orchestrates the full DAG execution. Returns final output plus per-node traces for debugging.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/execute/stream</code></td>
                        <td>Stream a prompt response (SSE)</td>
                        <td>Server-Sent Events for real-time token streaming. Client receives tokens as they arrive from the LLM. Critical for chat-style applications.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Management API Endpoints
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
                        <td><code>/api/v1/templates</code></td>
                        <td>Create a new prompt template</td>
                        <td>Validates template syntax, computes token count, creates initial version. Returns template_id and slug.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/templates/:slug/versions</code></td>
                        <td>Create a new version</td>
                        <td>Immutable version creation with commit message. Validates backward compatibility of variable schema.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/api/v1/templates/:slug/tags/:tag</code></td>
                        <td>Move a tag to a version</td>
                        <td>Atomic tag update. Moving "production" tag is a deployment. Audit logged.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/tests</code></td>
                        <td>Create an A/B test</td>
                        <td>Validates variant versions exist and traffic percentages sum to 100. Automatically starts traffic splitting.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/tests/:id/results</code></td>
                        <td>Get A/B test results</td>
                        <td>Returns per-variant metrics, significance calculation, and recommendation (promote/rollback/continue).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/analytics/cost</code></td>
                        <td>Get cost analytics</td>
                        <td>Filterable by template, team, model, date range. Returns breakdown with trends.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Execute API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Execute Response</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "execution_id": "exec_7f8a9b0c",
  "template": {
    "slug": "customer-support-classifier",
    "version": "3.2.1"
  },
  "response": {
    "content": "BILLING",
    "finish_reason": "stop"
  },
  "metadata": {
    "model": "gpt-4o-mini",
    "provider": "openai",
    "input_tokens": 847,
    "output_tokens": 3,
    "total_tokens": 850,
    "latency_ms": 187,
    "cost_usd": 0.000129,
    "cached": false,
    "cache_similarity": 0.72
  },
  "ab_test": {
    "test_id": "ab_classifier_v3_vs_v4",
    "variant": "control"
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">Design Choice</span>
                  <div className="note__content">
                    <strong>Why Include Cost in Every Response?</strong>
                    <br />
                    Exposing cost_usd in every execution response creates cost awareness at the application
                    level. Developers can log and aggregate costs for their feature, set client-side budgets,
                    and make informed decisions about when to use caching or cheaper models. This transparency
                    is what differentiates a prompt platform from a raw LLM API wrapper.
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
                  <span className="content-section__title-icon">Bottlenecks</span>
                </h2>
                <p>
                  A prompt engineering platform has unique failure modes that differ from traditional
                  web services. The primary risk is not internal system overload -- it is upstream
                  LLM provider failures cascading into the platform's reliability.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM Provider Rate Limits</td>
                        <td>OpenAI/Anthropic enforce per-key RPM and TPM limits. Traffic spikes exceed limits.</td>
                        <td>Request queuing with backpressure. Multiple API keys with round-robin. Automatic failover to alternative providers. Pre-flight rate limit checks.</td>
                        <td>429 errors cascade to all consumers. Applications receive errors instead of responses.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Computation Bottleneck</td>
                        <td>Semantic cache requires embedding every incoming request. At 2,900 peak QPS, embedding model becomes the bottleneck.</td>
                        <td>Batch embedding requests. Use a fast local model (not an API call). Cache embeddings for identical text. Skip cache for templates with low hit rate.</td>
                        <td>Cache lookup adds 50-100ms latency instead of 2ms, negating the latency benefit.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Evaluation Pipeline Lag</td>
                        <td>LLM-as-judge evaluations are expensive and slow. 50M daily executions cannot all be evaluated.</td>
                        <td>Sample-based evaluation (evaluate 1-5% of executions). Priority sampling for A/B test traffic. Batch evaluations during off-peak hours.</td>
                        <td>A/B tests take weeks to reach significance. Quality drift goes undetected for days.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory for Cache</td>
                        <td>Embedding vectors (1,536 dims x 4 bytes = 6KB each) consume significant memory. 10M cached prompts need 60GB.</td>
                        <td>TTL-based eviction (24h for most templates). LRU eviction for memory pressure. Tiered caching: Redis for hot, disk-based vector DB for warm.</td>
                        <td>Cache eviction rate increases, hit rate drops, cost savings decrease.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chain Execution Cascading Failures</td>
                        <td>A 5-node chain has 5 opportunities for failure. One slow node blocks downstream nodes.</td>
                        <td>Per-node timeouts (30s default). Circuit breaker per node. Fallback responses for non-critical nodes. Partial result return for optional nodes.</td>
                        <td>Entire chain fails because one optional safety check timed out. User sees error instead of response.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag on Analytics</td>
                        <td>During traffic spikes, analytics consumers fall behind. Dashboards show stale data.</td>
                        <td>Auto-scale consumer instances. Increase partition count. Accept 30-60s lag for analytics (non-critical path). Alert if lag exceeds 5 minutes.</td>
                        <td>Dashboards show stale metrics. Cost alerts fire late. A/B test decisions are based on incomplete data.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">Interview Gold</span>
                  <div className="note__content">
                    <strong>The Upstream Dependency Problem</strong>
                    Unlike most systems where you control all components, a prompt platform depends on
                    external LLM providers. Say: "The biggest risk in this design is upstream provider
                    reliability. Our 99.9% SLA cannot exceed the provider's SLA. We mitigate this with
                    multi-provider failover, aggressive caching, and graceful degradation." This shows
                    you understand the unique operational challenge of AI infrastructure.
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
                  <span className="content-section__title-icon">Trade-offs</span>
                </h2>
                <p>
                  Every architectural decision in this platform involves explicit trade-offs. The ability
                  to articulate what you gain and what you sacrifice for each decision is what
                  distinguishes a senior engineer from someone reciting a textbook answer.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic caching with embeddings</td>
                        <td>30%+ reduction in LLM API costs ($45K/day at scale)</td>
                        <td>2-5ms overhead per request for embedding + similarity search. Risk of serving stale cached responses.</td>
                        <td>$45K/day savings vs. $2K/day cache infrastructure cost. 22x ROI. Staleness is mitigated with TTL and cache invalidation on template version change.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom version control (not Git)</td>
                        <td>Structured schema validation, integrated deployment tags, token counting on commit</td>
                        <td>Familiarity of Git workflows. Must build and maintain custom tooling.</td>
                        <td>Git cannot validate prompt syntax, compute token counts, or manage deployment tags natively. The custom system reduces errors and automates what Git cannot.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-provider model routing</td>
                        <td>Cost optimization (40-60% savings), provider failover, best-fit model per task</td>
                        <td>Complexity of maintaining adapters for multiple providers. Inconsistent behavior across models.</td>
                        <td>Provider lock-in is the biggest risk for AI infrastructure. If OpenAI has an outage or raises prices 5x, we can shift traffic to Anthropic in seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM-as-judge evaluation</td>
                        <td>Scalable quality assessment without human reviewers</td>
                        <td>Evaluator bias, cost of evaluation calls (adds 5-10% to total LLM spend), not a ground truth</td>
                        <td>Human evaluation costs $0.50+ per sample and takes hours. LLM-as-judge costs $0.01 and takes seconds. For 1M evaluations/day, humans would cost $500K/day vs $10K for LLM judges.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Asynchronous evaluation pipeline</td>
                        <td>Zero impact on execution latency. Can evaluate using expensive methods without blocking users.</td>
                        <td>Evaluation results are delayed by seconds to minutes. A/B test decisions are not instantaneous.</td>
                        <td>Adding 200ms for inline evaluation to every request at 50M daily executions would degrade the UX for every user. Async evaluation affects only the speed of A/B test convergence, which operates on hours-to-days timescales.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DAG-based prompt chains</td>
                        <td>Complex multi-step workflows with conditional logic and parallel execution</td>
                        <td>Debugging complexity. Harder to reason about than simple sequential calls. Potential for cascading failures.</td>
                        <td>Real-world LLM applications almost always require multiple calls. Without a proper orchestration engine, developers build ad-hoc chain logic in application code, leading to duplicated effort and inconsistent error handling across teams.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sample-based evaluation (1-5%)</td>
                        <td>99% reduction in evaluation costs. Feasible at 50M daily executions.</td>
                        <td>Cannot evaluate every response. Rare failure modes may go undetected.</td>
                        <td>Evaluating 100% of 50M executions with LLM-as-judge would cost $500K/day just for evaluation. At 1% sampling (500K evaluations), we spend $5K/day and still achieve statistical significance for A/B tests within 24 hours.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">Critical</span>
                  <div className="note__content">
                    <strong>The Accuracy-Cost-Latency Triangle</strong>
                    <br />
                    Every prompt execution sits on a triangle: you can optimize for accuracy (use the best
                    model with many few-shot examples), cost (use the cheapest model with no examples), or
                    latency (use the fastest model with minimal context). You cannot maximize all three
                    simultaneously.
                    <br /><br />
                    The platform's value is in letting teams explicitly choose their position on this
                    triangle per template, per environment. A safety-critical medical triage prompt uses
                    GPT-4 with 20 few-shot examples (high accuracy, high cost). A log classification
                    prompt uses GPT-4o-mini with no examples (low cost, acceptable accuracy). The platform
                    enforces and tracks these choices through model routing rules and cost budgets.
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
                  <span className="content-section__title-icon">References</span>
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>"Prompt Engineering Guide" - DAIR.AI (comprehensive prompt techniques and best practices)</li>
                  <li><span>2.</span>"LangChain: Building applications with LLMs through composability" - LangChain Documentation</li>
                  <li><span>3.</span>"Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena" - Zheng et al. (NeurIPS 2023)</li>
                  <li><span>4.</span>"Designing Data-Intensive Applications" by Martin Kleppmann - Chapters on stream processing and batch computation</li>
                  <li><span>5.</span>"GPTCache: An Open-Source Semantic Cache for LLM Applications" - Zilliz</li>
                  <li><span>6.</span>"FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance" - Chen et al. (Stanford, 2023)</li>
                  <li><span>7.</span>"Anthropic Prompt Engineering Guide" - Anthropic Documentation</li>
                  <li><span>8.</span>"OpenAI Cookbook: Techniques to improve reliability" - OpenAI</li>
                  <li><span>9.</span>"MLOps: Continuous delivery and automation pipelines in machine learning" - Google Cloud Architecture Center</li>
                  <li><span>10.</span>"The Shift from Models to Compound AI Systems" - Zaharia et al. (Berkeley AI Research, 2024)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'postgresql', name: 'PostgreSQL', icon: 'DB' },
                    { id: 'redis', name: 'Redis', icon: 'Cache' },
                    { id: 'kafka', name: 'Kafka', icon: 'Stream' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: 'Search' },
                    { id: 's3', name: 'AWS S3', icon: 'Store' },
                    { id: 'prometheus', name: 'Prometheus', icon: 'Metrics' },
                    { id: 'grafana', name: 'Grafana', icon: 'Dash' },
                    { id: 'docker', name: 'Docker', icon: 'Container' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: 'Orch' },
                    { id: 'grpc', name: 'gRPC', icon: 'RPC' },
                    { id: 'mongodb', name: 'MongoDB', icon: 'Doc' },
                    { id: 'langchain', name: 'LangChain', icon: 'Chain' },
                  ].map((tech) => (
                    <Link
                      to={`/tech/${tech.id}`}
                      key={tech.id}
                      className="card"
                      style={{ padding: 16, textDecoration: 'none' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#6366f1', background: 'rgba(99,102,241,0.1)', padding: '4px 8px', borderRadius: 6 }}>
                          {tech.icon}
                        </span>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                          {tech.name}
                        </span>
                        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          View
                        </span>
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

export default PromptEngineeringPlatform;
