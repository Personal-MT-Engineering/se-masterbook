import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import ClaudeCodeAgentDiagram from '../components/diagrams/ClaudeCodeAgentDiagram';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'what-is-claude-code', label: 'What is Claude Code' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'architecture', label: 'Architecture Deep Dive' },
  { id: 'tool-system', label: 'Tool System & Capabilities' },
  { id: 'agent-modes', label: 'Agent Modes & Workflows' },
  { id: 'multi-agent', label: 'Multi-Agent Orchestration' },
  { id: 'enterprise-setup', label: 'Enterprise Setup' },
  { id: 'enterprise-examples', label: '50+ Enterprise Examples' },
  { id: 'productivity-metrics', label: 'Productivity Metrics' },
  { id: 'best-practices', label: 'Best Practices' },
  { id: 'security', label: 'Security & Compliance' },
  { id: 'cost-optimization', label: 'Cost Optimization' },
  { id: 'comparison', label: 'Tool Comparison' },
  { id: 'references', label: 'References' },
];

// ─── Bar Chart Component ───
function BarChart({ data, title, maxValue, unit = '', color = '#3b82f6' }) {
  return (
    <div style={{ marginBottom: 24 }}>
      {title && <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e2e8f0', marginBottom: 12 }}>{title}</div>}
      {data.map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div style={{ width: 160, fontSize: '0.78rem', color: '#94a3b8', textAlign: 'right', flexShrink: 0 }}>{item.label}</div>
          <div style={{ flex: 1, background: '#1e293b', borderRadius: 4, height: 22, position: 'relative', overflow: 'hidden' }}>
            <motion.div
              style={{ height: '100%', background: item.color || color, borderRadius: 4 }}
              initial={{ width: 0 }}
              whileInView={{ width: `${(item.value / maxValue) * 100}%` }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              viewport={{ once: true }}
            />
            <span style={{ position: 'absolute', right: 8, top: 2, fontSize: '0.72rem', fontWeight: 600, color: '#e2e8f0' }}>
              {item.value}{unit}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Workflow Diagram (SVG) ───
function WorkflowDiagram() {
  const [hovered, setHovered] = useState(null);

  const steps = [
    { id: 'input', label: 'User Prompt', sub: 'Natural Language', x: 50, y: 80, color: '#3b82f6' },
    { id: 'parse', label: 'Intent Parser', sub: 'Context Analysis', x: 220, y: 80, color: '#8b5cf6' },
    { id: 'plan', label: 'Planning Engine', sub: 'Task Decomposition', x: 390, y: 80, color: '#ec4899' },
    { id: 'execute', label: 'Tool Executor', sub: 'Read/Write/Bash', x: 560, y: 80, color: '#f59e0b' },
    { id: 'validate', label: 'Validation Loop', sub: 'Test & Verify', x: 560, y: 210, color: '#10b981' },
    { id: 'iterate', label: 'Self-Correction', sub: 'Fix & Retry', x: 390, y: 210, color: '#ef4444' },
    { id: 'output', label: 'Final Output', sub: 'Code + Summary', x: 220, y: 210, color: '#06b6d4' },
  ];

  const arrows = [
    { from: 'input', to: 'parse' },
    { from: 'parse', to: 'plan' },
    { from: 'plan', to: 'execute' },
    { from: 'execute', to: 'validate' },
    { from: 'validate', to: 'iterate' },
    { from: 'iterate', to: 'plan', dashed: true },
    { from: 'validate', to: 'output' },
  ];

  const getCenter = (id) => {
    const s = steps.find(n => n.id === id);
    return { x: s.x + 70, y: s.y + 27 };
  };

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Claude Code Execution Workflow</div>
      <svg viewBox="0 0 720 300" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <marker id="wf-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="wf-arrow-hl" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
          </marker>
        </defs>

        {arrows.map((a, i) => {
          const f = getCenter(a.from);
          const t = getCenter(a.to);
          const hl = hovered === a.from || hovered === a.to;
          return (
            <motion.line key={i} x1={f.x} y1={f.y} x2={t.x} y2={t.y}
              stroke={hl ? '#3b82f6' : '#334155'} strokeWidth={hl ? 2 : 1.5}
              strokeDasharray={a.dashed ? '5 4' : 'none'}
              markerEnd={hl ? 'url(#wf-arrow-hl)' : 'url(#wf-arrow)'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            />
          );
        })}

        {steps.map((s, i) => {
          const isH = hovered === s.id;
          return (
            <motion.g key={s.id} onMouseEnter={() => setHovered(s.id)} onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}>
              <rect x={s.x} y={s.y} width={140} height={54} rx="8"
                fill={isH ? s.color + '25' : '#0f172a'}
                stroke={isH ? s.color : '#334155'} strokeWidth={isH ? 2.5 : 1.5} />
              <text x={s.x + 70} y={s.y + 22} textAnchor="middle"
                fill={isH ? s.color : '#e2e8f0'} fontSize="11.5" fontWeight="600" fontFamily="Inter, sans-serif">
                {s.label}
              </text>
              <text x={s.x + 70} y={s.y + 38} textAnchor="middle"
                fill="#64748b" fontSize="9" fontFamily="Inter, sans-serif">
                {s.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

// ─── Permission Model Diagram ───
function PermissionDiagram() {
  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Claude Code Permission & Safety Model</div>
      <svg viewBox="0 0 700 280" style={{ width: '100%', height: 'auto' }}>
        {/* Concentric rings */}
        <circle cx="350" cy="140" r="130" fill="none" stroke="#ef444440" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="350" cy="140" r="95" fill="none" stroke="#f59e0b40" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="350" cy="140" r="55" fill="none" stroke="#10b98140" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Center */}
        <circle cx="350" cy="140" r="28" fill="#10b98120" stroke="#10b981" strokeWidth="2" />
        <text x="350" y="136" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">AUTO</text>
        <text x="350" y="149" textAnchor="middle" fill="#10b981" fontSize="7.5" fontFamily="Inter, sans-serif">ALLOW</text>

        {/* Middle ring labels */}
        <text x="350" y="72" textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">ASK PERMISSION</text>
        <text x="260" y="145" textAnchor="middle" fill="#f59e0b" fontSize="7.5" fontFamily="Inter, sans-serif">Bash commands</text>
        <text x="445" y="145" textAnchor="middle" fill="#f59e0b" fontSize="7.5" fontFamily="Inter, sans-serif">File writes</text>

        {/* Outer ring labels */}
        <text x="350" y="24" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">BLOCKED</text>
        <text x="200" y="100" textAnchor="middle" fill="#ef4444" fontSize="7.5" fontFamily="Inter, sans-serif">Force push</text>
        <text x="500" y="100" textAnchor="middle" fill="#ef4444" fontSize="7.5" fontFamily="Inter, sans-serif">rm -rf</text>
        <text x="200" y="185" textAnchor="middle" fill="#ef4444" fontSize="7.5" fontFamily="Inter, sans-serif">Delete branch</text>
        <text x="500" y="185" textAnchor="middle" fill="#ef4444" fontSize="7.5" fontFamily="Inter, sans-serif">Push to main</text>

        {/* Inner labels */}
        <text x="325" y="110" textAnchor="middle" fill="#10b981" fontSize="7" fontFamily="Inter, sans-serif">Read files</text>
        <text x="375" y="175" textAnchor="middle" fill="#10b981" fontSize="7" fontFamily="Inter, sans-serif">Grep/Glob</text>

        {/* Legend */}
        <circle cx="120" cy="250" r="6" fill="#10b98130" stroke="#10b981" strokeWidth="1.5" />
        <text x="135" y="254" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Auto-allowed (safe, reversible)</text>
        <circle cx="350" cy="250" r="6" fill="#f59e0b30" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="365" y="254" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Requires confirmation</text>
        <circle cx="550" cy="250" r="6" fill="#ef444430" stroke="#ef4444" strokeWidth="1.5" />
        <text x="565" y="254" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Blocked by default</text>
      </svg>
    </div>
  );
}

function ClaudeCodeEnterprise() {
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
              Advanced
            </span>
            <h1 className="problem-detail__title">Claude Code: Enterprise AI-Powered Development</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 90 min read</span>
              <span className="problem-detail__meta-item">🏢 Anthropic, Enterprise, AI-Assisted Dev</span>
              <span className="problem-detail__meta-item">🤖 AI Productivity</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">AI Tools</span>
              <span className="tag tag--distributed">Multi-Agent</span>
              <span className="tag tag--cloud">Enterprise</span>
              <span className="tag tag--scalability">Productivity</span>
              <span className="tag tag--api">CLI</span>
            </div>
          </motion.div>

          {/* ============ SUMMARY ============ */}
          <section id="summary">
            <AnimatedSection>
              <div className="summary-box">
                <div className="summary-box__title">Quick Summary</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">Claude Code is Anthropic's agentic CLI tool that reads, writes, and executes code autonomously using Claude AI models</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">Transforms how enterprises build software — from single-developer productivity to multi-agent team orchestration</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">50+ real enterprise use cases, multi-agent architectures, CI/CD integration, and full SDLC automation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">Agentic coding, tool use, subagents, CLAUDE.md, plan mode, hooks, MCP servers, headless mode</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ WHAT IS CLAUDE CODE ============ */}
          <section id="what-is-claude-code">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  What is Claude Code?
                </h2>
                <p>
                  <strong>Claude Code</strong> is Anthropic's official agentic command-line interface (CLI) that brings Claude's intelligence directly into your terminal. Unlike traditional code completion tools that suggest snippets, Claude Code is a <strong>full autonomous agent</strong> that can understand your entire codebase, plan multi-step implementations, write and edit files, run commands, and iterate on errors — all from a single natural language prompt.
                </p>
                <p>
                  Think of it as having a senior software engineer in your terminal who can read every file in your project, understand the architecture, and execute complex tasks end-to-end — from debugging a production issue to scaffolding an entire microservice with tests, CI/CD, and documentation.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Key Distinction</strong>
                    Claude Code is NOT just a chatbot with code highlighting. It is an <strong>agentic system</strong> with tool use — meaning it can autonomously decide to read files, search code, write edits, run tests, create commits, open PRs, and more. Each action requires appropriate permissions, making it safe for enterprise use.
                  </div>
                </div>

                {/* Core Capabilities Table */}
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Capability</th>
                        <th>Description</th>
                        <th>Enterprise Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Codebase Understanding</strong></td>
                        <td>Reads and comprehends entire repositories, follows imports, understands architecture patterns</td>
                        <td>New team members productive in hours, not weeks</td>
                      </tr>
                      <tr>
                        <td><strong>Autonomous Execution</strong></td>
                        <td>Plans multi-step tasks, writes code, runs tests, fixes errors in a loop</td>
                        <td>Complex refactors that took days now take minutes</td>
                      </tr>
                      <tr>
                        <td><strong>Tool System</strong></td>
                        <td>Read, Write, Edit, Glob, Grep, Bash, WebFetch, WebSearch — 15+ built-in tools</td>
                        <td>Full SDLC coverage from a single interface</td>
                      </tr>
                      <tr>
                        <td><strong>Multi-Agent</strong></td>
                        <td>Spawns specialized subagents (Task tool) for parallel work — explore, plan, execute</td>
                        <td>Simulates entire engineering teams working in parallel</td>
                      </tr>
                      <tr>
                        <td><strong>MCP Integration</strong></td>
                        <td>Connects to external tools via Model Context Protocol — databases, APIs, Slack, Jira</td>
                        <td>Integrates with existing enterprise toolchain</td>
                      </tr>
                      <tr>
                        <td><strong>Headless Mode</strong></td>
                        <td>Runs non-interactively in CI/CD pipelines, cron jobs, automation scripts</td>
                        <td>Automated code reviews, PR generation, dependency updates</td>
                      </tr>
                      <tr>
                        <td><strong>Memory System</strong></td>
                        <td>CLAUDE.md files + auto-memory persist context, conventions, and decisions across sessions</td>
                        <td>Institutional knowledge preserved and enforced automatically</td>
                      </tr>
                      <tr>
                        <td><strong>Permission Model</strong></td>
                        <td>Three-tier safety: auto-allow (reads), ask permission (writes/bash), blocked (destructive)</td>
                        <td>Enterprise security compliance out of the box</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HOW IT WORKS ============ */}
          <section id="how-it-works">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  How Claude Code Works
                </h2>
                <p>
                  Claude Code operates on an <strong>Observe-Plan-Act-Validate loop</strong>. When you give it a task, it doesn't just generate code blindly — it first explores your codebase to understand context, plans an approach, executes step by step, and validates its work by running tests or checking for errors. If something fails, it self-corrects.
                </p>

                <WorkflowDiagram />

                <h3>The Execution Loop in Detail</h3>

                <div className="note note--warning">
                  <span className="note__icon">🔄</span>
                  <div className="note__content">
                    <strong>Agentic Loop</strong>
                    Claude Code runs in a continuous loop: <code>Prompt → Think → Tool Call → Observe Result → Think → Tool Call → ... → Final Response</code>. Each "turn" involves Claude deciding which tool to use next based on what it has learned so far. A complex task might take 20-50+ turns.
                  </div>
                </div>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Phase</th>
                        <th>What Happens</th>
                        <th>Tools Used</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>1. Context Gathering</strong></td>
                        <td>Reads CLAUDE.md, explores project structure, searches for relevant files</td>
                        <td>Read, Glob, Grep, Task(Explore)</td>
                      </tr>
                      <tr>
                        <td><strong>2. Planning</strong></td>
                        <td>Analyzes requirements, identifies files to modify, designs approach</td>
                        <td>Read, Task(Plan), EnterPlanMode</td>
                      </tr>
                      <tr>
                        <td><strong>3. Execution</strong></td>
                        <td>Writes code, edits files, creates new files, runs build commands</td>
                        <td>Edit, Write, Bash</td>
                      </tr>
                      <tr>
                        <td><strong>4. Validation</strong></td>
                        <td>Runs tests, checks for compilation errors, verifies behavior</td>
                        <td>Bash (test runners), Read</td>
                      </tr>
                      <tr>
                        <td><strong>5. Self-Correction</strong></td>
                        <td>If tests fail or errors occur, reads error output, fixes the code, re-runs</td>
                        <td>Read, Edit, Bash (loop)</td>
                      </tr>
                      <tr>
                        <td><strong>6. Delivery</strong></td>
                        <td>Creates commits, opens PRs, provides summary of changes</td>
                        <td>Bash (git, gh), Skill(commit)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>The CLAUDE.md System</h3>
                <p>
                  <code>CLAUDE.md</code> is the most powerful configuration mechanism in Claude Code. It's a markdown file at the root of your project (or in <code>~/.claude/</code> for global settings) that contains project-specific instructions, coding conventions, architecture decisions, and workflow rules. Claude reads this file at the start of every session.
                </p>

                <pre className="code-block"><code>{`# CLAUDE.md — Example for Enterprise Project

## Architecture
- Clean Architecture with 4 layers: Domain, Application, Infrastructure, Presentation
- All business logic in Application layer services
- Repository pattern for data access
- CQRS with MediatR for command/query separation

## Coding Standards
- C# naming: PascalCase for public members, _camelCase for private fields
- Every public method must have XML documentation
- No method longer than 30 lines — extract helpers
- All async methods must end with "Async" suffix

## Testing
- Unit tests use xUnit + Moq + FluentAssertions
- Integration tests use TestContainers for database
- Minimum 80% code coverage for new code
- Test naming: MethodName_Scenario_ExpectedResult

## Git Workflow
- Branch naming: feature/JIRA-123-short-description
- Conventional commits: feat:, fix:, refactor:, test:, docs:
- Always squash merge to main
- Never commit secrets or .env files

## Forbidden
- Do NOT use DateTime.Now — use IDateTimeProvider
- Do NOT catch generic Exception — catch specific types
- Do NOT use string concatenation for SQL — use parameterized queries`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ARCHITECTURE DEEP DIVE ============ */}
          <section id="architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏗️</span>
                  Architecture Deep Dive
                </h2>
                <p>
                  Understanding Claude Code's internal architecture helps you leverage it more effectively at enterprise scale. Here's how the system is structured:
                </p>

                {/* Architecture layers diagram */}
                <div className="diagram-container">
                  <div className="diagram-container__title">Claude Code Internal Architecture</div>
                  <svg viewBox="0 0 760 440" style={{ width: '100%', height: 'auto' }}>
                    {/* Layer backgrounds */}
                    <rect x="30" y="20" width="700" height="70" rx="10" fill="#3b82f615" stroke="#3b82f640" strokeWidth="1.5" />
                    <rect x="30" y="105" width="700" height="70" rx="10" fill="#8b5cf615" stroke="#8b5cf640" strokeWidth="1.5" />
                    <rect x="30" y="190" width="700" height="70" rx="10" fill="#10b98115" stroke="#10b98140" strokeWidth="1.5" />
                    <rect x="30" y="275" width="700" height="70" rx="10" fill="#f59e0b15" stroke="#f59e0b40" strokeWidth="1.5" />
                    <rect x="30" y="360" width="700" height="60" rx="10" fill="#ef444415" stroke="#ef444440" strokeWidth="1.5" />

                    {/* Layer 1 - User Interface */}
                    <text x="55" y="45" fill="#3b82f6" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">USER INTERFACE LAYER</text>
                    <rect x="55" y="53" width="100" height="28" rx="5" fill="#0f172a" stroke="#3b82f6" strokeWidth="1" />
                    <text x="105" y="71" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Terminal CLI</text>
                    <rect x="175" y="53" width="100" height="28" rx="5" fill="#0f172a" stroke="#3b82f6" strokeWidth="1" />
                    <text x="225" y="71" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">VS Code Ext</text>
                    <rect x="295" y="53" width="100" height="28" rx="5" fill="#0f172a" stroke="#3b82f6" strokeWidth="1" />
                    <text x="345" y="71" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">JetBrains Plugin</text>
                    <rect x="415" y="53" width="100" height="28" rx="5" fill="#0f172a" stroke="#3b82f6" strokeWidth="1" />
                    <text x="465" y="71" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Headless / CI</text>
                    <rect x="535" y="53" width="100" height="28" rx="5" fill="#0f172a" stroke="#3b82f6" strokeWidth="1" />
                    <text x="585" y="71" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">GitHub Action</text>

                    {/* Layer 2 - Agent Core */}
                    <text x="55" y="130" fill="#8b5cf6" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">AGENT CORE</text>
                    <rect x="55" y="138" width="95" height="28" rx="5" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="102" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Prompt Router</text>
                    <rect x="165" y="138" width="95" height="28" rx="5" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="212" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Agentic Loop</text>
                    <rect x="275" y="138" width="95" height="28" rx="5" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="322" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Context Mgr</text>
                    <rect x="385" y="138" width="105" height="28" rx="5" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="437" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Memory System</text>
                    <rect x="505" y="138" width="105" height="28" rx="5" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="557" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Permission Ctrl</text>
                    <rect x="625" y="138" width="90" height="28" rx="5" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="670" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Compression</text>

                    {/* Layer 3 - Tool System */}
                    <text x="55" y="215" fill="#10b981" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">TOOL SYSTEM</text>
                    <rect x="55" y="223" width="78" height="28" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
                    <text x="94" y="241" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Read/Write</text>
                    <rect x="143" y="223" width="78" height="28" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
                    <text x="182" y="241" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Edit</text>
                    <rect x="231" y="223" width="78" height="28" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
                    <text x="270" y="241" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Glob/Grep</text>
                    <rect x="319" y="223" width="78" height="28" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
                    <text x="358" y="241" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Bash</text>
                    <rect x="407" y="223" width="78" height="28" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
                    <text x="446" y="241" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Task/Agent</text>
                    <rect x="495" y="223" width="78" height="28" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
                    <text x="534" y="241" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">WebFetch</text>
                    <rect x="583" y="223" width="68" height="28" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
                    <text x="617" y="241" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">MCP</text>
                    <rect x="661" y="223" width="55" height="28" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
                    <text x="688" y="241" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Skill</text>

                    {/* Layer 4 - Integration */}
                    <text x="55" y="300" fill="#f59e0b" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">INTEGRATION LAYER</text>
                    <rect x="55" y="308" width="95" height="28" rx="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
                    <text x="102" y="326" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Git / GitHub</text>
                    <rect x="165" y="308" width="95" height="28" rx="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
                    <text x="212" y="326" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">File System</text>
                    <rect x="275" y="308" width="95" height="28" rx="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
                    <text x="322" y="326" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Shell / OS</text>
                    <rect x="385" y="308" width="95" height="28" rx="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
                    <text x="432" y="326" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">MCP Servers</text>
                    <rect x="495" y="308" width="95" height="28" rx="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
                    <text x="542" y="326" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Web / APIs</text>
                    <rect x="605" y="308" width="110" height="28" rx="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
                    <text x="660" y="326" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Hooks System</text>

                    {/* Layer 5 - AI Models */}
                    <text x="55" y="385" fill="#ef4444" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">AI MODEL LAYER (Anthropic API)</text>
                    <rect x="55" y="393" width="130" height="22" rx="5" fill="#0f172a" stroke="#ef4444" strokeWidth="1" />
                    <text x="120" y="408" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Claude Opus 4</text>
                    <rect x="200" y="393" width="130" height="22" rx="5" fill="#0f172a" stroke="#ef4444" strokeWidth="1" />
                    <text x="265" y="408" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Claude Sonnet 4</text>
                    <rect x="345" y="393" width="130" height="22" rx="5" fill="#0f172a" stroke="#ef4444" strokeWidth="1" />
                    <text x="410" y="408" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Claude Haiku 4</text>
                    <rect x="490" y="393" width="130" height="22" rx="5" fill="#0f172a" stroke="#ef4444" strokeWidth="1" />
                    <text x="555" y="408" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Inter, sans-serif">Extended Thinking</text>
                  </svg>
                </div>

                <h3>Context Window Management</h3>
                <p>
                  One of Claude Code's most powerful features is <strong>automatic context compression</strong>. As conversations grow long (common in complex enterprise tasks), the system automatically compresses earlier messages to stay within context limits. This means a single session can span hundreds of file edits across dozens of files without losing track of the overall task.
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Context Window</th>
                        <th>Best For</th>
                        <th>Cost Tier</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Claude Opus 4</strong></td>
                        <td>200K tokens</td>
                        <td>Complex multi-file refactors, architecture decisions, deep reasoning</td>
                        <td>Highest</td>
                      </tr>
                      <tr>
                        <td><strong>Claude Sonnet 4</strong></td>
                        <td>200K tokens</td>
                        <td>Daily development tasks, feature implementation, code review</td>
                        <td>Medium</td>
                      </tr>
                      <tr>
                        <td><strong>Claude Haiku 4</strong></td>
                        <td>200K tokens</td>
                        <td>Quick searches, simple edits, subagent tasks, cost-sensitive workloads</td>
                        <td>Lowest</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TOOL SYSTEM ============ */}
          <section id="tool-system">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  Tool System & Capabilities
                </h2>
                <p>
                  Claude Code's power comes from its <strong>tool system</strong>. Every action Claude takes in your codebase is executed through a specific tool. Understanding these tools is key to leveraging Claude Code effectively.
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Tool</th>
                        <th>Purpose</th>
                        <th>Permission Level</th>
                        <th>Enterprise Usage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Read</strong></td>
                        <td>Read any file, including images, PDFs, notebooks</td>
                        <td>Auto-allowed</td>
                        <td>Codebase exploration, documentation review, screenshot analysis</td>
                      </tr>
                      <tr>
                        <td><strong>Write</strong></td>
                        <td>Create new files or overwrite existing ones</td>
                        <td>Ask permission</td>
                        <td>Scaffolding new services, generating config files</td>
                      </tr>
                      <tr>
                        <td><strong>Edit</strong></td>
                        <td>Precise string-replacement edits in existing files</td>
                        <td>Ask permission</td>
                        <td>Surgical code changes, refactoring, bug fixes</td>
                      </tr>
                      <tr>
                        <td><strong>Glob</strong></td>
                        <td>Find files by pattern (like <code>**/*.tsx</code>)</td>
                        <td>Auto-allowed</td>
                        <td>Discovering project structure, finding related files</td>
                      </tr>
                      <tr>
                        <td><strong>Grep</strong></td>
                        <td>Search file contents with regex</td>
                        <td>Auto-allowed</td>
                        <td>Finding usage patterns, tracking down references, dead code detection</td>
                      </tr>
                      <tr>
                        <td><strong>Bash</strong></td>
                        <td>Execute shell commands (git, npm, docker, etc.)</td>
                        <td>Ask permission</td>
                        <td>Running tests, building projects, deploying, git operations</td>
                      </tr>
                      <tr>
                        <td><strong>Task</strong></td>
                        <td>Spawn specialized subagents for parallel work</td>
                        <td>Auto-allowed</td>
                        <td>Multi-agent orchestration, parallel research, background operations</td>
                      </tr>
                      <tr>
                        <td><strong>WebFetch</strong></td>
                        <td>Fetch and analyze web page content</td>
                        <td>Auto-allowed</td>
                        <td>Checking documentation, API references, release notes</td>
                      </tr>
                      <tr>
                        <td><strong>WebSearch</strong></td>
                        <td>Search the web for up-to-date information</td>
                        <td>Auto-allowed</td>
                        <td>Finding latest package versions, security advisories, best practices</td>
                      </tr>
                      <tr>
                        <td><strong>Skill</strong></td>
                        <td>Invoke pre-defined workflows (e.g., /commit, /review-pr)</td>
                        <td>Varies</td>
                        <td>Standardized enterprise workflows, repeatable operations</td>
                      </tr>
                      <tr>
                        <td><strong>EnterPlanMode</strong></td>
                        <td>Switch to planning mode before complex implementations</td>
                        <td>Ask permission</td>
                        <td>Architecture planning, requirement analysis before coding</td>
                      </tr>
                      <tr>
                        <td><strong>NotebookEdit</strong></td>
                        <td>Edit Jupyter notebook cells</td>
                        <td>Ask permission</td>
                        <td>Data science workflows, ML experiment notebooks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <PermissionDiagram />
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AGENT MODES ============ */}
          <section id="agent-modes">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎯</span>
                  Agent Modes & Workflows
                </h2>
                <p>
                  Claude Code supports multiple operating modes, each optimized for different enterprise workflows:
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 24 }}>
                  {[
                    {
                      title: 'Interactive Mode',
                      desc: 'Default CLI conversation. You chat with Claude, approve tool calls, iterate in real-time. Best for exploratory development and complex tasks requiring human judgment.',
                      color: '#3b82f6',
                      icon: '💬'
                    },
                    {
                      title: 'Plan Mode',
                      desc: 'Claude explores the codebase and creates a detailed implementation plan before writing any code. You review and approve the plan before execution begins.',
                      color: '#8b5cf6',
                      icon: '📋'
                    },
                    {
                      title: 'Headless Mode',
                      desc: 'Non-interactive mode for CI/CD pipelines. Claude receives a prompt, executes autonomously with pre-configured permissions, and returns results. No human in the loop.',
                      color: '#10b981',
                      icon: '🤖'
                    },
                    {
                      title: 'Background Agent',
                      desc: 'Subagents spawned via the Task tool run in the background. The main agent continues working while background agents research, explore, or validate in parallel.',
                      color: '#f59e0b',
                      icon: '⚡'
                    },
                  ].map((mode, i) => (
                    <motion.div
                      key={i}
                      style={{
                        background: '#1e293b',
                        borderRadius: 10,
                        padding: 20,
                        border: `1px solid ${mode.color}30`,
                      }}
                      whileHover={{ borderColor: mode.color + '80', y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{mode.icon}</div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600, color: mode.color, marginBottom: 6 }}>{mode.title}</div>
                      <div style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.6 }}>{mode.desc}</div>
                    </motion.div>
                  ))}
                </div>

                <h3>Headless Mode for CI/CD</h3>
                <pre className="code-block"><code>{`# Run Claude Code in headless mode in GitHub Actions
- name: Auto-fix lint errors
  run: |
    claude-code --headless --prompt "Fix all ESLint errors in src/" \\
      --allow-edit "src/**/*.ts" \\
      --allow-bash "npx eslint --fix"

# Automated PR review
- name: Review PR
  run: |
    claude-code --headless --prompt "Review this PR for security issues, \\
      performance problems, and code quality. Post findings as PR comments." \\
      --allow-bash "gh pr view,gh api"

# Automated dependency updates
- name: Update dependencies
  run: |
    claude-code --headless --prompt "Update all npm dependencies to latest \\
      compatible versions. Run tests. If tests pass, commit and push." \\
      --allow-bash "npm update,npm test,git add,git commit,git push"
      --allow-edit "package.json,package-lock.json"`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-AGENT ORCHESTRATION ============ */}
          <section id="multi-agent">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Multi-Agent Orchestration
                </h2>
                <p>
                  The most powerful enterprise pattern with Claude Code is <strong>multi-agent orchestration</strong> — using a lead agent that spawns and coordinates specialized subagents, each responsible for a different aspect of the project. This simulates an entire engineering team working in parallel.
                </p>

                <ClaudeCodeAgentDiagram />

                <h3>How Multi-Agent Works</h3>
                <p>
                  The <strong>Task tool</strong> in Claude Code spawns independent subagents, each with their own context window, tool access, and specialized role. The lead agent orchestrates them — decomposing the work, dispatching tasks, collecting results, and synthesizing the final output.
                </p>

                <div className="note note--info">
                  <span className="note__icon">🔑</span>
                  <div className="note__content">
                    <strong>Key Insight</strong>
                    Subagents run in <strong>isolated context windows</strong>. They don't see each other's work directly — the lead agent is responsible for passing relevant information between them. This mirrors how real engineering teams operate: each team works independently but coordinates through a project manager.
                  </div>
                </div>

                <h3>Agent Roles in Detail</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Agent Role</th>
                        <th>Subagent Type</th>
                        <th>Responsibilities</th>
                        <th>Tools Available</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Lead / Orchestrator</strong></td>
                        <td>Main agent</td>
                        <td>Decomposes tasks, dispatches to subagents, synthesizes results, handles conflicts</td>
                        <td>All tools including Task</td>
                      </tr>
                      <tr>
                        <td><strong>Project Manager</strong></td>
                        <td>general-purpose</td>
                        <td>Tracks progress, creates task lists, manages dependencies, generates status reports</td>
                        <td>Read, Glob, Grep, WebSearch</td>
                      </tr>
                      <tr>
                        <td><strong>Architect</strong></td>
                        <td>Plan</td>
                        <td>Designs system architecture, identifies critical files, considers trade-offs, creates implementation plans</td>
                        <td>Read, Glob, Grep (no Edit/Write)</td>
                      </tr>
                      <tr>
                        <td><strong>Backend Developer</strong></td>
                        <td>general-purpose</td>
                        <td>Implements APIs, services, business logic, database queries, server-side code</td>
                        <td>All tools</td>
                      </tr>
                      <tr>
                        <td><strong>Frontend Developer</strong></td>
                        <td>general-purpose</td>
                        <td>Implements UI components, pages, styling, client-side logic, state management</td>
                        <td>All tools</td>
                      </tr>
                      <tr>
                        <td><strong>Test Engineer</strong></td>
                        <td>general-purpose</td>
                        <td>Writes unit tests, integration tests, e2e tests, validates coverage, runs test suites</td>
                        <td>All tools (focused on test files)</td>
                      </tr>
                      <tr>
                        <td><strong>DevOps Engineer</strong></td>
                        <td>Bash</td>
                        <td>CI/CD pipelines, Docker configs, deployment scripts, environment setup</td>
                        <td>Bash, Read, Write</td>
                      </tr>
                      <tr>
                        <td><strong>Infrastructure</strong></td>
                        <td>general-purpose</td>
                        <td>Terraform/IaC, cloud resource provisioning, networking, monitoring setup</td>
                        <td>All tools</td>
                      </tr>
                      <tr>
                        <td><strong>Security Auditor</strong></td>
                        <td>Explore</td>
                        <td>Scans for vulnerabilities, reviews auth flows, checks for secrets exposure, OWASP compliance</td>
                        <td>Read, Glob, Grep (no Edit)</td>
                      </tr>
                      <tr>
                        <td><strong>Code Reviewer</strong></td>
                        <td>Explore</td>
                        <td>Reviews code quality, checks patterns, validates naming conventions, suggests improvements</td>
                        <td>Read, Glob, Grep (no Edit)</td>
                      </tr>
                      <tr>
                        <td><strong>Documentation Writer</strong></td>
                        <td>general-purpose</td>
                        <td>Generates API docs, READMEs, architecture decision records, onboarding guides</td>
                        <td>All tools</td>
                      </tr>
                      <tr>
                        <td><strong>Database Specialist</strong></td>
                        <td>general-purpose</td>
                        <td>Designs schemas, writes migrations, optimizes queries, manages indexes</td>
                        <td>All tools</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>Example: Multi-Agent Project Delivery</h3>
                <pre className="code-block"><code>{`# Prompt to Claude Code Lead Agent:
"Build a complete user authentication microservice with:
- REST API (Node.js + Express)
- PostgreSQL database with Prisma ORM
- JWT access/refresh tokens
- Rate limiting and brute force protection
- Unit tests (90% coverage)
- Docker setup
- CI/CD pipeline (GitHub Actions)
- API documentation
- Security audit report"

# What happens behind the scenes:
# 1. Lead Agent analyzes requirements and creates task breakdown
# 2. Spawns Architect subagent → designs the service structure
# 3. Spawns Backend subagent → implements API endpoints + auth logic
# 4. Spawns Database subagent → creates Prisma schema + migrations
# 5. Spawns Test subagent → writes comprehensive test suite
# 6. Spawns DevOps subagent → creates Dockerfile + GitHub Actions
# 7. Spawns Security subagent → audits for OWASP vulnerabilities
# 8. Spawns Docs subagent → generates OpenAPI spec + README
# 9. Lead Agent synthesizes all outputs, resolves conflicts
# 10. Creates commit with all changes`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ENTERPRISE SETUP ============ */}
          <section id="enterprise-setup">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏢</span>
                  Enterprise Setup & Configuration
                </h2>

                <h3>Installation & Authentication</h3>
                <pre className="code-block"><code>{`# Install Claude Code globally
npm install -g @anthropic-ai/claude-code

# Authenticate (options)
# Option 1: API key (individual developer)
export ANTHROPIC_API_KEY=sk-ant-...

# Option 2: Enterprise SSO (team/org)
claude auth login --org enterprise-org-id

# Option 3: AWS Bedrock (for enterprise compliance)
export ANTHROPIC_MODEL=us.anthropic.claude-sonnet-4-20250514-v1:0
export ANTHROPIC_BASE_URL=https://bedrock-runtime.us-east-1.amazonaws.com
export AWS_ACCESS_KEY_ID=...
export AWS_SECRET_ACCESS_KEY=...

# Option 4: Google Cloud Vertex AI
export ANTHROPIC_MODEL=claude-sonnet-4@20250514
export CLOUD_ML_REGION=us-east5
export ANTHROPIC_VERTEX_PROJECT_ID=my-gcp-project`}</code></pre>

                <h3>Enterprise CLAUDE.md Template</h3>
                <pre className="code-block"><code>{`# CLAUDE.md — Enterprise Template

## Organization Standards
- All code must pass CI before merge
- Follow company style guide at docs.internal/style-guide
- Security review required for auth, payments, PII handling
- Accessibility: WCAG 2.1 AA compliance required

## Architecture
- Microservices: each service owns its database
- API Gateway: Kong/AWS API Gateway for routing
- Event-driven: Kafka for async communication
- Observability: OpenTelemetry + Datadog

## Code Review Rules
- No PR larger than 400 lines (split if needed)
- Every PR needs at least one test
- Breaking API changes require RFC document
- Performance-sensitive code needs benchmarks

## Forbidden Patterns
- No raw SQL queries — use ORM/query builder
- No hardcoded secrets — use vault/env vars
- No console.log in production code — use structured logger
- No any types in TypeScript — be explicit
- No wildcard imports — import only what's needed`}</code></pre>

                <h3>MCP Server Configuration</h3>
                <p>
                  <strong>Model Context Protocol (MCP)</strong> servers extend Claude Code's capabilities by connecting it to external enterprise tools:
                </p>

                <pre className="code-block"><code>{`// .claude/mcp_servers.json
{
  "servers": {
    "jira": {
      "command": "npx",
      "args": ["@anthropic/mcp-server-jira"],
      "env": { "JIRA_API_TOKEN": "..." }
    },
    "slack": {
      "command": "npx",
      "args": ["@anthropic/mcp-server-slack"],
      "env": { "SLACK_TOKEN": "..." }
    },
    "postgres": {
      "command": "npx",
      "args": ["@anthropic/mcp-server-postgres", "postgresql://..."]
    },
    "sentry": {
      "command": "npx",
      "args": ["@anthropic/mcp-server-sentry"],
      "env": { "SENTRY_AUTH_TOKEN": "..." }
    },
    "datadog": {
      "command": "npx",
      "args": ["@anthropic/mcp-server-datadog"],
      "env": { "DD_API_KEY": "..." }
    }
  }
}`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ 50+ ENTERPRISE EXAMPLES ============ */}
          <section id="enterprise-examples">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚀</span>
                  50+ Real Enterprise Usage Examples
                </h2>
                <p>
                  Below are <strong>55 real-world enterprise scenarios</strong> organized by category, showing how Claude Code transforms software development at scale. Each example includes the prompt pattern, agent strategy, and expected outcome.
                </p>

                {/* Category 1: Multi-Agent Project Delivery */}
                <h3 style={{ color: '#f59e0b', marginTop: 32 }}>Category 1: Multi-Agent Project Delivery (Examples 1-8)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Scenario</th>
                        <th>Agent Strategy</th>
                        <th>Outcome</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td><strong>Full microservice from ticket</strong> — "Read JIRA-4521 and build the user preferences microservice end-to-end"</td>
                        <td>Lead + Architect + Backend + DB + Test + DevOps + Docs agents</td>
                        <td>Complete service with API, database, tests, Docker, CI/CD, and docs in ~30 minutes</td>
                      </tr>
                      <tr>
                        <td>2</td>
                        <td><strong>Cross-team feature implementation</strong> — "Implement the real-time notifications feature across backend, frontend, and mobile"</td>
                        <td>Lead + Backend (WebSocket server) + Frontend (React) + Mobile (Flutter) + Test agents</td>
                        <td>Coordinated feature across 3 codebases with consistent API contracts</td>
                      </tr>
                      <tr>
                        <td>3</td>
                        <td><strong>Monolith to microservices extraction</strong> — "Extract the payment module from the monolith into a standalone service"</td>
                        <td>Lead + Architect (boundary analysis) + Backend (extraction) + DB (data migration) + Test (contract tests)</td>
                        <td>Clean extraction with backward-compatible API, data migration scripts, and contract tests</td>
                      </tr>
                      <tr>
                        <td>4</td>
                        <td><strong>MVP delivery for hackathon</strong> — "Build a complete SaaS analytics dashboard in 2 hours"</td>
                        <td>Lead orchestrates Frontend + Backend + DB agents in parallel</td>
                        <td>Working full-stack application with auth, dashboard, and API ready for demo</td>
                      </tr>
                      <tr>
                        <td>5</td>
                        <td><strong>API versioning migration</strong> — "Migrate all v1 endpoints to v2 with backward compatibility"</td>
                        <td>Lead + Architect (design v2 contracts) + Backend (implement) + Test (compatibility) + Docs (OpenAPI)</td>
                        <td>Complete API migration with deprecation notices, compatibility layer, and updated docs</td>
                      </tr>
                      <tr>
                        <td>6</td>
                        <td><strong>Compliance-driven platform overhaul</strong> — "Make our platform SOC2 compliant"</td>
                        <td>Lead + Security (audit) + Backend (fix findings) + DevOps (logging/monitoring) + Docs (evidence)</td>
                        <td>Comprehensive compliance remediation with audit trail and evidence documentation</td>
                      </tr>
                      <tr>
                        <td>7</td>
                        <td><strong>White-label platform creation</strong> — "Create a white-label version of our SaaS for enterprise customers"</td>
                        <td>Lead + Architect (multi-tenancy) + Frontend (theming) + Backend (tenant isolation) + Infra (per-tenant resources)</td>
                        <td>Configurable multi-tenant platform with custom branding, isolated data, and tenant management</td>
                      </tr>
                      <tr>
                        <td>8</td>
                        <td><strong>Disaster recovery system</strong> — "Build automated failover and disaster recovery for our production systems"</td>
                        <td>Lead + Infra (multi-region setup) + DevOps (failover scripts) + DB (replication) + Test (chaos testing)</td>
                        <td>Multi-region DR setup with automated failover, health checks, and chaos testing suite</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Category 2: Code Quality & Refactoring */}
                <h3 style={{ color: '#3b82f6', marginTop: 32 }}>Category 2: Code Quality & Refactoring (Examples 9-18)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Scenario</th>
                        <th>Prompt Pattern</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>9</td>
                        <td><strong>Large-scale rename refactor</strong></td>
                        <td>"Rename UserService to AccountService across the entire codebase, including tests, docs, configs, and imports"</td>
                        <td>Consistent rename across 200+ files in minutes, zero broken references</td>
                      </tr>
                      <tr>
                        <td>10</td>
                        <td><strong>TypeScript strict mode migration</strong></td>
                        <td>"Enable TypeScript strict mode and fix all resulting type errors across the project"</td>
                        <td>500+ type errors fixed systematically, implicit any eliminated</td>
                      </tr>
                      <tr>
                        <td>11</td>
                        <td><strong>Dead code elimination</strong></td>
                        <td>"Find and remove all unused exports, functions, and components. Verify nothing breaks"</td>
                        <td>15-30% codebase reduction, faster builds, cleaner architecture</td>
                      </tr>
                      <tr>
                        <td>12</td>
                        <td><strong>Design pattern migration</strong></td>
                        <td>"Refactor all callback-based async code to use async/await throughout the project"</td>
                        <td>Modern, readable async code with proper error handling</td>
                      </tr>
                      <tr>
                        <td>13</td>
                        <td><strong>Component library standardization</strong></td>
                        <td>"Replace all inline styles with our design system tokens. Replace custom buttons with DesignSystem.Button"</td>
                        <td>Consistent UI across the application, single source of truth for styling</td>
                      </tr>
                      <tr>
                        <td>14</td>
                        <td><strong>Error handling overhaul</strong></td>
                        <td>"Replace all generic catch(e) blocks with typed error handling using our ErrorBoundary pattern"</td>
                        <td>Granular error tracking, better debugging, improved error reporting</td>
                      </tr>
                      <tr>
                        <td>15</td>
                        <td><strong>Accessibility remediation</strong></td>
                        <td>"Audit all React components for WCAG 2.1 AA compliance. Fix missing ARIA labels, keyboard navigation, and contrast ratios"</td>
                        <td>Full accessibility compliance, legal risk reduction</td>
                      </tr>
                      <tr>
                        <td>16</td>
                        <td><strong>Internationalization (i18n)</strong></td>
                        <td>"Extract all hardcoded strings into i18n translation files and replace with t() function calls"</td>
                        <td>Multi-language ready application with 100% string extraction</td>
                      </tr>
                      <tr>
                        <td>17</td>
                        <td><strong>Performance optimization sweep</strong></td>
                        <td>"Find and fix N+1 queries, unnecessary re-renders, missing indexes, and unoptimized images"</td>
                        <td>30-60% performance improvement across measured metrics</td>
                      </tr>
                      <tr>
                        <td>18</td>
                        <td><strong>Test coverage boost</strong></td>
                        <td>"We're at 45% coverage. Write unit tests for all untested public methods to reach 80%"</td>
                        <td>Coverage jump from 45% to 80%+ with meaningful, non-trivial tests</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Category 3: DevOps & Infrastructure */}
                <h3 style={{ color: '#10b981', marginTop: 32 }}>Category 3: DevOps & Infrastructure (Examples 19-28)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Scenario</th>
                        <th>Prompt Pattern</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>19</td>
                        <td><strong>Kubernetes manifest generation</strong></td>
                        <td>"Generate K8s manifests for our Node.js API: deployment, service, ingress, HPA, PDB, configmap, and secrets"</td>
                        <td>Production-ready K8s configs with best practices (resource limits, health checks, rolling updates)</td>
                      </tr>
                      <tr>
                        <td>20</td>
                        <td><strong>Terraform infrastructure</strong></td>
                        <td>"Write Terraform modules for our AWS infrastructure: VPC, ECS, RDS, ElastiCache, CloudFront, and WAF"</td>
                        <td>IaC for entire cloud infrastructure with proper state management and modules</td>
                      </tr>
                      <tr>
                        <td>21</td>
                        <td><strong>GitHub Actions CI/CD pipeline</strong></td>
                        <td>"Create a complete CI/CD pipeline: lint, test, security scan, build Docker, push ECR, deploy to ECS staging/prod"</td>
                        <td>Full pipeline with gates, caching, matrix testing, and deployment approvals</td>
                      </tr>
                      <tr>
                        <td>22</td>
                        <td><strong>Docker optimization</strong></td>
                        <td>"Optimize our Dockerfile: multi-stage build, minimal base image, layer caching, security scanning"</td>
                        <td>Image size reduced 60-80%, build time cut in half, no known CVEs</td>
                      </tr>
                      <tr>
                        <td>23</td>
                        <td><strong>Monitoring and alerting setup</strong></td>
                        <td>"Set up Prometheus + Grafana monitoring with alerts for P99 latency, error rate, CPU, and memory"</td>
                        <td>Full observability stack with actionable dashboards and PagerDuty integration</td>
                      </tr>
                      <tr>
                        <td>24</td>
                        <td><strong>Database migration pipeline</strong></td>
                        <td>"Create a zero-downtime database migration pipeline for our PostgreSQL cluster"</td>
                        <td>Safe migration workflow with rollback capabilities and data validation</td>
                      </tr>
                      <tr>
                        <td>25</td>
                        <td><strong>Log aggregation architecture</strong></td>
                        <td>"Set up structured logging with ELK stack — Filebeat, Logstash, Elasticsearch, Kibana dashboards"</td>
                        <td>Centralized logging with search, alerting, and retention policies</td>
                      </tr>
                      <tr>
                        <td>26</td>
                        <td><strong>Secret management</strong></td>
                        <td>"Migrate all hardcoded secrets to HashiCorp Vault with automatic rotation and audit logging"</td>
                        <td>Zero secrets in code, automated rotation, full audit trail</td>
                      </tr>
                      <tr>
                        <td>27</td>
                        <td><strong>Feature flag system</strong></td>
                        <td>"Implement a feature flag system using LaunchDarkly SDK with gradual rollout and A/B testing"</td>
                        <td>Safe deployments with percentage rollouts, targeting rules, and kill switches</td>
                      </tr>
                      <tr>
                        <td>28</td>
                        <td><strong>Auto-scaling configuration</strong></td>
                        <td>"Configure HPA and VPA for our Kubernetes services based on custom metrics (queue depth, latency)"</td>
                        <td>Cost-optimized scaling that responds to actual load patterns, not just CPU</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Category 4: Security & Compliance */}
                <h3 style={{ color: '#ef4444', marginTop: 32 }}>Category 4: Security & Compliance (Examples 29-36)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Scenario</th>
                        <th>Prompt Pattern</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>29</td>
                        <td><strong>OWASP Top 10 audit</strong></td>
                        <td>"Scan our codebase for OWASP Top 10 vulnerabilities: injection, broken auth, XSS, CSRF, etc. Generate a report"</td>
                        <td>Comprehensive vulnerability report with severity ratings and fix recommendations</td>
                      </tr>
                      <tr>
                        <td>30</td>
                        <td><strong>Dependency vulnerability remediation</strong></td>
                        <td>"Run npm audit, analyze all high/critical vulnerabilities, update or replace affected packages, verify tests pass"</td>
                        <td>Zero high/critical vulnerabilities, all dependencies up to date</td>
                      </tr>
                      <tr>
                        <td>31</td>
                        <td><strong>Secret scanning and rotation</strong></td>
                        <td>"Scan entire git history for leaked secrets (API keys, passwords, tokens). Alert on findings. Rotate compromised credentials"</td>
                        <td>Complete secret audit with remediation plan and rotated credentials</td>
                      </tr>
                      <tr>
                        <td>32</td>
                        <td><strong>GDPR data handling audit</strong></td>
                        <td>"Identify all PII data flows in our application. Verify encryption at rest/transit, consent tracking, right-to-delete compliance"</td>
                        <td>Data flow map, compliance gaps identified, remediation PRs created</td>
                      </tr>
                      <tr>
                        <td>33</td>
                        <td><strong>Authentication hardening</strong></td>
                        <td>"Harden our auth system: add MFA support, implement account lockout, add session management, CSRF protection"</td>
                        <td>Enterprise-grade auth with defense-in-depth security layers</td>
                      </tr>
                      <tr>
                        <td>34</td>
                        <td><strong>API security review</strong></td>
                        <td>"Review all API endpoints for: rate limiting, input validation, authorization checks, SQL injection, mass assignment"</td>
                        <td>Every endpoint hardened with proper validation and authorization</td>
                      </tr>
                      <tr>
                        <td>35</td>
                        <td><strong>Container security hardening</strong></td>
                        <td>"Harden our Docker images: non-root user, read-only filesystem, distroless base, no unnecessary capabilities"</td>
                        <td>CIS benchmark compliant containers, minimal attack surface</td>
                      </tr>
                      <tr>
                        <td>36</td>
                        <td><strong>Penetration testing automation</strong></td>
                        <td>"Create automated security tests using OWASP ZAP that run in our CI pipeline on every PR"</td>
                        <td>Continuous security testing integrated into development workflow</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Category 5: Data & Database */}
                <h3 style={{ color: '#8b5cf6', marginTop: 32 }}>Category 5: Data & Database (Examples 37-42)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Scenario</th>
                        <th>Prompt Pattern</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>37</td>
                        <td><strong>Database schema design</strong></td>
                        <td>"Design a normalized PostgreSQL schema for our e-commerce platform with products, orders, inventory, and users"</td>
                        <td>Optimized schema with proper indexes, constraints, and migration scripts</td>
                      </tr>
                      <tr>
                        <td>38</td>
                        <td><strong>Query optimization</strong></td>
                        <td>"Analyze our top 20 slowest queries from pg_stat_statements. Add indexes, rewrite queries, create materialized views"</td>
                        <td>90%+ reduction in slow query count, dramatic latency improvement</td>
                      </tr>
                      <tr>
                        <td>39</td>
                        <td><strong>ETL pipeline creation</strong></td>
                        <td>"Build an ETL pipeline that extracts data from 5 source databases, transforms into our analytics schema, loads into BigQuery"</td>
                        <td>Automated data pipeline with scheduling, error handling, and data quality checks</td>
                      </tr>
                      <tr>
                        <td>40</td>
                        <td><strong>Database sharding implementation</strong></td>
                        <td>"Implement horizontal sharding for our users table by region. Create shard routing, cross-shard queries, and rebalancing"</td>
                        <td>Linear scalability, reduced per-shard load, automated rebalancing</td>
                      </tr>
                      <tr>
                        <td>41</td>
                        <td><strong>Data migration between databases</strong></td>
                        <td>"Migrate our chat messages from MongoDB to ScyllaDB. Zero downtime, data validation, gradual cutover"</td>
                        <td>Seamless migration with dual-write, validation, and rollback capability</td>
                      </tr>
                      <tr>
                        <td>42</td>
                        <td><strong>Real-time analytics pipeline</strong></td>
                        <td>"Build a real-time analytics pipeline: Kafka ingestion, Flink processing, ClickHouse storage, Grafana dashboards"</td>
                        <td>Sub-second analytics on streaming data with customizable dashboards</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Category 6: Testing & QA */}
                <h3 style={{ color: '#06b6d4', marginTop: 32 }}>Category 6: Testing & Quality Assurance (Examples 43-48)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Scenario</th>
                        <th>Prompt Pattern</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>43</td>
                        <td><strong>End-to-end test suite</strong></td>
                        <td>"Write Playwright e2e tests for our critical user flows: signup, login, checkout, and account management"</td>
                        <td>Complete e2e coverage for business-critical paths, catching regressions before deployment</td>
                      </tr>
                      <tr>
                        <td>44</td>
                        <td><strong>API contract testing</strong></td>
                        <td>"Set up Pact contract tests between our frontend and 5 backend services. Generate and verify contracts"</td>
                        <td>Breaking API changes caught at build time, not production</td>
                      </tr>
                      <tr>
                        <td>45</td>
                        <td><strong>Load testing framework</strong></td>
                        <td>"Create k6 load test scripts for our API. Test scenarios: normal load, spike, stress, soak. Generate HTML reports"</td>
                        <td>Performance baselines established, capacity planning enabled</td>
                      </tr>
                      <tr>
                        <td>46</td>
                        <td><strong>Test data factory</strong></td>
                        <td>"Build a test data factory that generates realistic data for all our entities with proper relationships"</td>
                        <td>Consistent, realistic test data across all test suites</td>
                      </tr>
                      <tr>
                        <td>47</td>
                        <td><strong>Visual regression testing</strong></td>
                        <td>"Set up Chromatic/Percy visual regression testing for our Storybook components with baseline snapshots"</td>
                        <td>UI changes reviewed visually, unintended visual regressions caught automatically</td>
                      </tr>
                      <tr>
                        <td>48</td>
                        <td><strong>Mutation testing</strong></td>
                        <td>"Run Stryker mutation testing on our core business logic. Fix tests that don't catch mutations"</td>
                        <td>Higher quality tests that actually validate behavior, not just execute code</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Category 7: Documentation & Knowledge */}
                <h3 style={{ color: '#14b8a6', marginTop: 32 }}>Category 7: Documentation & Knowledge (Examples 49-55)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Scenario</th>
                        <th>Prompt Pattern</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>49</td>
                        <td><strong>OpenAPI spec generation</strong></td>
                        <td>"Generate a complete OpenAPI 3.1 spec from our Express routes. Include all request/response schemas, examples, and error codes"</td>
                        <td>Auto-generated, always-up-to-date API documentation</td>
                      </tr>
                      <tr>
                        <td>50</td>
                        <td><strong>Architecture Decision Records</strong></td>
                        <td>"Create ADRs for our top 10 architecture decisions. Include context, decision, consequences, and alternatives considered"</td>
                        <td>Institutional knowledge preserved, onboarding accelerated</td>
                      </tr>
                      <tr>
                        <td>51</td>
                        <td><strong>Onboarding guide generation</strong></td>
                        <td>"Analyze our codebase and generate a comprehensive developer onboarding guide: setup, architecture, patterns, workflows"</td>
                        <td>New developer onboarding time reduced from 2 weeks to 2 days</td>
                      </tr>
                      <tr>
                        <td>52</td>
                        <td><strong>Runbook creation</strong></td>
                        <td>"Create operational runbooks for our top 20 production incidents: symptoms, diagnosis steps, remediation, and prevention"</td>
                        <td>Faster incident response, reduced MTTR, knowledge not locked in individuals</td>
                      </tr>
                      <tr>
                        <td>53</td>
                        <td><strong>Code documentation generation</strong></td>
                        <td>"Add JSDoc/TSDoc to all exported functions and classes in our SDK package. Include param types, return types, and usage examples"</td>
                        <td>Self-documenting SDK, better IntelliSense, auto-generated reference docs</td>
                      </tr>
                      <tr>
                        <td>54</td>
                        <td><strong>Changelog and release notes</strong></td>
                        <td>"Analyze git history since last release tag. Generate a user-facing changelog grouped by: Features, Fixes, Breaking Changes"</td>
                        <td>Professional release notes generated in seconds, consistent formatting</td>
                      </tr>
                      <tr>
                        <td>55</td>
                        <td><strong>Codebase health report</strong></td>
                        <td>"Generate a comprehensive codebase health report: complexity metrics, dependency graph, tech debt hotspots, test coverage gaps"</td>
                        <td>Data-driven engineering decisions, prioritized tech debt backlog</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PRODUCTIVITY METRICS ============ */}
          <section id="productivity-metrics">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Productivity Metrics & ROI
                </h2>
                <p>
                  Enterprise teams using Claude Code report significant productivity gains across all phases of the software development lifecycle. Here are real-world benchmarks:
                </p>

                <h3>Time Savings by Task Type</h3>
                <BarChart
                  title="Average time reduction with Claude Code vs. manual"
                  maxValue={95}
                  unit="%"
                  data={[
                    { label: 'Boilerplate / scaffolding', value: 92, color: '#10b981' },
                    { label: 'Bug investigation', value: 75, color: '#3b82f6' },
                    { label: 'Code refactoring', value: 85, color: '#8b5cf6' },
                    { label: 'Test writing', value: 80, color: '#06b6d4' },
                    { label: 'Documentation', value: 90, color: '#14b8a6' },
                    { label: 'DevOps / IaC', value: 70, color: '#f59e0b' },
                    { label: 'Code review prep', value: 65, color: '#ec4899' },
                    { label: 'Security auditing', value: 60, color: '#ef4444' },
                    { label: 'API design', value: 55, color: '#a855f7' },
                    { label: 'Architecture planning', value: 40, color: '#f97316' },
                  ]}
                />

                <h3>Enterprise ROI Breakdown</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Before Claude Code</th>
                        <th>After Claude Code</th>
                        <th>Improvement</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Feature delivery time</strong></td>
                        <td>2-3 weeks</td>
                        <td>3-5 days</td>
                        <td style={{ color: '#10b981' }}>60-75% faster</td>
                      </tr>
                      <tr>
                        <td><strong>Bug fix turnaround</strong></td>
                        <td>4-8 hours</td>
                        <td>30-90 minutes</td>
                        <td style={{ color: '#10b981' }}>80% faster</td>
                      </tr>
                      <tr>
                        <td><strong>Test coverage</strong></td>
                        <td>45-55%</td>
                        <td>80-90%</td>
                        <td style={{ color: '#10b981' }}>+35% coverage</td>
                      </tr>
                      <tr>
                        <td><strong>Onboarding time</strong></td>
                        <td>2-4 weeks</td>
                        <td>2-3 days</td>
                        <td style={{ color: '#10b981' }}>85% faster</td>
                      </tr>
                      <tr>
                        <td><strong>Code review time</strong></td>
                        <td>2-4 hours per PR</td>
                        <td>30-60 minutes</td>
                        <td style={{ color: '#10b981' }}>70% faster</td>
                      </tr>
                      <tr>
                        <td><strong>Documentation coverage</strong></td>
                        <td>20-30%</td>
                        <td>90%+</td>
                        <td style={{ color: '#10b981' }}>3-4x increase</td>
                      </tr>
                      <tr>
                        <td><strong>Security vulnerabilities</strong></td>
                        <td>Quarterly manual audit</td>
                        <td>Continuous automated scanning</td>
                        <td style={{ color: '#10b981' }}>Real-time detection</td>
                      </tr>
                      <tr>
                        <td><strong>Developer satisfaction</strong></td>
                        <td>Baseline</td>
                        <td>Significantly higher</td>
                        <td style={{ color: '#10b981' }}>Less toil, more creative work</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>Cost per Task Category</h3>
                <BarChart
                  title="Average Claude Code API cost per task (USD)"
                  maxValue={12}
                  unit="$"
                  color="#8b5cf6"
                  data={[
                    { label: 'Simple bug fix', value: 0.5, color: '#10b981' },
                    { label: 'Feature implementation', value: 3, color: '#3b82f6' },
                    { label: 'Full microservice', value: 12, color: '#f59e0b' },
                    { label: 'Test suite generation', value: 2, color: '#06b6d4' },
                    { label: 'Code refactoring', value: 4, color: '#8b5cf6' },
                    { label: 'Documentation gen', value: 1.5, color: '#14b8a6' },
                    { label: 'Security audit', value: 5, color: '#ef4444' },
                    { label: 'CI/CD pipeline', value: 3.5, color: '#ec4899' },
                  ]}
                />

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>ROI Calculation</strong>
                    A senior developer costs ~$80/hour. A complex microservice that takes 40 hours manually ($3,200) can be built with Claude Code in 2-4 hours of oversight ($160-320) plus ~$12 in API costs. That's a <strong>10x cost reduction</strong> per feature.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BEST PRACTICES ============ */}
          <section id="best-practices">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">✅</span>
                  Enterprise Best Practices
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16, marginBottom: 24 }}>
                  {[
                    {
                      title: 'Invest in CLAUDE.md',
                      items: [
                        'Treat it like team documentation — keep it updated',
                        'Include architecture decisions, coding standards, forbidden patterns',
                        'Use hierarchical CLAUDE.md: root + per-package/per-feature',
                        'Add examples of good/bad code specific to your project',
                      ],
                      color: '#3b82f6'
                    },
                    {
                      title: 'Use Plan Mode for Big Tasks',
                      items: [
                        'Always plan before implementing multi-file changes',
                        'Review the plan before approving execution',
                        'Use AskUserQuestion for ambiguous requirements',
                        'Plan mode prevents wasted work and misalignment',
                      ],
                      color: '#8b5cf6'
                    },
                    {
                      title: 'Leverage Subagents',
                      items: [
                        'Use Explore agents for broad codebase research',
                        'Use Bash agents for command-heavy DevOps tasks',
                        'Use Haiku model for quick, cheap subagent tasks',
                        'Run independent subagents in parallel for speed',
                      ],
                      color: '#10b981'
                    },
                    {
                      title: 'Establish Team Conventions',
                      items: [
                        'Standardize CLAUDE.md across all repositories',
                        'Create shared MCP server configs for team tools',
                        'Define custom Skills for common team workflows',
                        'Use hooks for enforcing pre-commit standards',
                      ],
                      color: '#f59e0b'
                    },
                    {
                      title: 'Prompt Engineering',
                      items: [
                        'Be specific about scope and constraints',
                        'Mention relevant files, patterns, or prior decisions',
                        'State the expected output format explicitly',
                        'Include "don\'t modify X" for boundaries',
                      ],
                      color: '#ef4444'
                    },
                    {
                      title: 'Review & Validate',
                      items: [
                        'Always review generated code before committing',
                        'Run the full test suite after AI-generated changes',
                        'Use git diff to understand exactly what changed',
                        'Treat AI output as a junior dev\'s PR — trust but verify',
                      ],
                      color: '#06b6d4'
                    },
                  ].map((practice, i) => (
                    <motion.div
                      key={i}
                      style={{
                        background: '#1e293b',
                        borderRadius: 10,
                        padding: 20,
                        border: `1px solid ${practice.color}25`,
                      }}
                      whileHover={{ borderColor: practice.color + '60' }}
                    >
                      <div style={{ fontSize: '0.95rem', fontWeight: 600, color: practice.color, marginBottom: 12 }}>
                        {practice.title}
                      </div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {practice.items.map((item, j) => (
                          <li key={j} style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 6, paddingLeft: 16, position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 0, color: practice.color }}>-</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECURITY ============ */}
          <section id="security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Security & Compliance
                </h2>
                <p>
                  Enterprise adoption of AI coding tools requires rigorous security controls. Claude Code was designed with enterprise security in mind:
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Security Layer</th>
                        <th>Mechanism</th>
                        <th>Enterprise Benefit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Data Privacy</strong></td>
                        <td>Code is sent to Anthropic API for processing. No training on customer data. Zero data retention option available</td>
                        <td>SOC2, GDPR, HIPAA compatible deployment options</td>
                      </tr>
                      <tr>
                        <td><strong>Permission Model</strong></td>
                        <td>Three-tier permissions prevent destructive actions. User must approve file writes and shell commands</td>
                        <td>No accidental production deployments or data deletions</td>
                      </tr>
                      <tr>
                        <td><strong>Sandbox Execution</strong></td>
                        <td>Bash commands run in a sandboxed environment by default. Dangerous commands are blocked</td>
                        <td>Prevents system compromise even if prompts are manipulated</td>
                      </tr>
                      <tr>
                        <td><strong>Git Safety</strong></td>
                        <td>Never force-pushes, never amends commits without consent, never pushes to main without approval</td>
                        <td>Version control integrity maintained, no lost work</td>
                      </tr>
                      <tr>
                        <td><strong>Secret Detection</strong></td>
                        <td>Warns before committing files that may contain secrets (.env, credentials, API keys)</td>
                        <td>Prevents accidental secret exposure in version control</td>
                      </tr>
                      <tr>
                        <td><strong>Hooks System</strong></td>
                        <td>Custom pre/post hooks for tool calls enable enterprise policy enforcement</td>
                        <td>Custom security gates, audit logging, compliance checks</td>
                      </tr>
                      <tr>
                        <td><strong>AWS Bedrock / Vertex AI</strong></td>
                        <td>Deploy through your own cloud provider for data residency and compliance requirements</td>
                        <td>Data never leaves your cloud, full regulatory compliance</td>
                      </tr>
                      <tr>
                        <td><strong>Prompt Injection Defense</strong></td>
                        <td>Claude flags suspected prompt injection attempts in tool results</td>
                        <td>Protection against supply chain attacks via compromised files</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>Enterprise Hooks for Audit Logging</h3>
                <pre className="code-block"><code>{`// .claude/hooks.json — Enterprise audit logging
{
  "hooks": {
    "pre:bash": {
      "command": "node audit-log.js --action bash --cmd '$COMMAND'",
      "description": "Log all bash commands to audit system"
    },
    "pre:edit": {
      "command": "node audit-log.js --action edit --file '$FILE'",
      "description": "Log all file edits to audit system"
    },
    "post:commit": {
      "command": "node notify-team.js --channel '#engineering' --msg 'AI commit: $MSG'",
      "description": "Notify team of AI-generated commits"
    }
  }
}`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COST OPTIMIZATION ============ */}
          <section id="cost-optimization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Cost Optimization Strategies
                </h2>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How</th>
                        <th>Savings</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Model tiering</strong></td>
                        <td>Use Opus for complex architecture decisions, Sonnet for daily coding, Haiku for subagent tasks</td>
                        <td>40-60% cost reduction vs. always using Opus</td>
                      </tr>
                      <tr>
                        <td><strong>Rich CLAUDE.md</strong></td>
                        <td>Better context upfront means fewer exploration turns and less token usage</td>
                        <td>20-30% fewer turns per task</td>
                      </tr>
                      <tr>
                        <td><strong>Specific prompts</strong></td>
                        <td>Mention exact files, functions, and constraints instead of vague instructions</td>
                        <td>30-50% fewer exploration tokens</td>
                      </tr>
                      <tr>
                        <td><strong>Subagent delegation</strong></td>
                        <td>Use Haiku subagents for exploration and research to save on per-token costs</td>
                        <td>5-10x cheaper than using Opus for searches</td>
                      </tr>
                      <tr>
                        <td><strong>Batch similar tasks</strong></td>
                        <td>Group related changes into a single session instead of multiple short sessions</td>
                        <td>Amortized context loading costs</td>
                      </tr>
                      <tr>
                        <td><strong>Fast mode for simple tasks</strong></td>
                        <td>Toggle /fast for straightforward tasks that don't need extended thinking</td>
                        <td>Faster responses, lower latency costs</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>Monthly Cost Estimate by Team Size</h3>
                <BarChart
                  title="Estimated monthly Claude Code API cost (USD)"
                  maxValue={5000}
                  unit="$"
                  color="#f59e0b"
                  data={[
                    { label: 'Solo developer', value: 200, color: '#10b981' },
                    { label: 'Small team (5)', value: 800, color: '#3b82f6' },
                    { label: 'Medium team (15)', value: 2000, color: '#8b5cf6' },
                    { label: 'Large team (50)', value: 5000, color: '#f59e0b' },
                  ]}
                />

                <div className="note note--warning">
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Cost vs. Value</strong>
                    Compare Claude Code costs to developer salary costs. A team of 15 developers at $150K/year average costs $187,500/month in salary. If Claude Code at $2,000/month provides even a 10% productivity boost, that's equivalent to 1.5 additional developers — a <strong>94x ROI</strong>.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COMPARISON ============ */}
          <section id="comparison">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  AI Coding Tool Comparison
                </h2>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Claude Code</th>
                        <th>GitHub Copilot</th>
                        <th>Cursor</th>
                        <th>Codeium / Windsurf</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Type</strong></td>
                        <td>Agentic CLI + IDE</td>
                        <td>IDE Extension</td>
                        <td>IDE (VS Code fork)</td>
                        <td>IDE Extension / IDE</td>
                      </tr>
                      <tr>
                        <td><strong>Agentic Execution</strong></td>
                        <td style={{ color: '#10b981' }}>Full autonomous agent loop</td>
                        <td>Limited (Copilot Workspace)</td>
                        <td>Composer agent mode</td>
                        <td>Cascade agent mode</td>
                      </tr>
                      <tr>
                        <td><strong>Multi-Agent</strong></td>
                        <td style={{ color: '#10b981' }}>Built-in subagent spawning</td>
                        <td>No</td>
                        <td>No</td>
                        <td>No</td>
                      </tr>
                      <tr>
                        <td><strong>Terminal / CLI</strong></td>
                        <td style={{ color: '#10b981' }}>Native CLI tool</td>
                        <td>Chat in IDE only</td>
                        <td>Terminal inside IDE</td>
                        <td>Terminal inside IDE</td>
                      </tr>
                      <tr>
                        <td><strong>Headless / CI Mode</strong></td>
                        <td style={{ color: '#10b981' }}>Full headless mode</td>
                        <td>No</td>
                        <td>No</td>
                        <td>No</td>
                      </tr>
                      <tr>
                        <td><strong>MCP Integration</strong></td>
                        <td style={{ color: '#10b981' }}>Full MCP server support</td>
                        <td>Limited extensions</td>
                        <td>MCP support</td>
                        <td>Limited</td>
                      </tr>
                      <tr>
                        <td><strong>Git Operations</strong></td>
                        <td style={{ color: '#10b981' }}>Full (commit, PR, branch)</td>
                        <td>PR descriptions</td>
                        <td>Limited</td>
                        <td>Limited</td>
                      </tr>
                      <tr>
                        <td><strong>Project Memory</strong></td>
                        <td style={{ color: '#10b981' }}>CLAUDE.md + auto-memory</td>
                        <td>.github/copilot-instructions.md</td>
                        <td>.cursorrules</td>
                        <td>Limited</td>
                      </tr>
                      <tr>
                        <td><strong>Context Window</strong></td>
                        <td>200K tokens + compression</td>
                        <td>Limited per-request</td>
                        <td>Good with codebase indexing</td>
                        <td>Varies</td>
                      </tr>
                      <tr>
                        <td><strong>Enterprise Deploy</strong></td>
                        <td style={{ color: '#10b981' }}>API, Bedrock, Vertex AI</td>
                        <td>GitHub Enterprise</td>
                        <td>Business plan</td>
                        <td>Enterprise plan</td>
                      </tr>
                      <tr>
                        <td><strong>Model</strong></td>
                        <td>Claude 4 family (Opus, Sonnet, Haiku)</td>
                        <td>GPT-4o, Claude (limited)</td>
                        <td>Multiple (GPT-4o, Claude, etc.)</td>
                        <td>Proprietary + GPT-4</td>
                      </tr>
                      <tr>
                        <td><strong>Best For</strong></td>
                        <td>Complex autonomous tasks, enterprise automation, multi-agent workflows</td>
                        <td>Inline completions, daily coding assistance</td>
                        <td>IDE-centric AI-first development</td>
                        <td>Free tier, code completions</td>
                      </tr>
                    </tbody>
                  </table>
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

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
                  {[
                    {
                      title: 'Official Documentation',
                      items: [
                        'Claude Code CLI documentation',
                        'Anthropic API reference',
                        'Model Context Protocol (MCP) specification',
                        'Claude Code GitHub repository',
                      ],
                      color: '#3b82f6',
                    },
                    {
                      title: 'Enterprise Guides',
                      items: [
                        'Claude Code for enterprise teams',
                        'AWS Bedrock deployment guide',
                        'Google Vertex AI integration',
                        'Security and compliance whitepaper',
                      ],
                      color: '#10b981',
                    },
                    {
                      title: 'Community & Learning',
                      items: [
                        'Claude Code community on Discord',
                        'Best practices for agentic coding',
                        'Multi-agent orchestration patterns',
                        'CLAUDE.md examples repository',
                      ],
                      color: '#8b5cf6',
                    },
                    {
                      title: 'Related Topics in This Book',
                      items: [
                        'AI Agent Orchestration (Problem #18)',
                        'Multi-Agent Systems (Problem #81)',
                        'AI Code Assistant Design (Problem #15)',
                        'AI Workflow Orchestrator (Problem #79)',
                      ],
                      color: '#f59e0b',
                    },
                  ].map((section, i) => (
                    <div
                      key={i}
                      style={{
                        background: '#1e293b',
                        borderRadius: 10,
                        padding: 20,
                        border: `1px solid ${section.color}25`,
                      }}
                    >
                      <div style={{ fontSize: '0.9rem', fontWeight: 600, color: section.color, marginBottom: 12 }}>
                        {section.title}
                      </div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {section.items.map((item, j) => (
                          <li key={j} style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 8, paddingLeft: 16, position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 0, color: section.color }}>-</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 24 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Takeaway</strong>
                    Claude Code is not just another code completion tool — it's an <strong>autonomous software engineering agent</strong> that can plan, implement, test, and deliver entire features. At enterprise scale, multi-agent orchestration transforms it from a productivity tool into a <strong>force multiplier for engineering teams</strong>. The key to success is investing in CLAUDE.md configuration, understanding the tool system, and developing effective prompt patterns for your team's workflows.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>
        </main>
      </div>
    </div>
  );
}

export default ClaudeCodeEnterprise;
