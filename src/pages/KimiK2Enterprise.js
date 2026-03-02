import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import KimiAgentSwarmDiagram from '../components/diagrams/KimiAgentSwarmDiagram';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'what-is-kimi', label: 'What is Kimi K2.5' },
  { id: 'architecture', label: 'Architecture (MoE 1T)' },
  { id: 'agent-swarm', label: 'Agent Swarm' },
  { id: 'visual-coding', label: 'Visual Coding' },
  { id: 'kimi-code-cli', label: 'Kimi Code CLI' },
  { id: 'benchmarks', label: 'Benchmarks & Performance' },
  { id: 'enterprise-setup', label: 'Enterprise Setup' },
  { id: 'enterprise-examples', label: '50+ Enterprise Examples' },
  { id: 'productivity-metrics', label: 'Productivity Metrics' },
  { id: 'best-practices', label: 'Best Practices' },
  { id: 'pricing', label: 'Pricing & Cost' },
  { id: 'comparison', label: 'Model Comparison' },
  { id: 'references', label: 'References' },
];

function BarChart({ data, title, maxValue, unit = '', color = '#f59e0b' }) {
  return (
    <div style={{ marginBottom: 24 }}>
      {title && <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e2e8f0', marginBottom: 12 }}>{title}</div>}
      {data.map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div style={{ width: 170, fontSize: '0.78rem', color: '#94a3b8', textAlign: 'right', flexShrink: 0 }}>{item.label}</div>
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

// ─── MoE Architecture Diagram ───
function MoEDiagram() {
  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Kimi K2.5 Mixture-of-Experts Architecture</div>
      <svg viewBox="0 0 760 320" style={{ width: '100%', height: 'auto' }}>
        {/* Input */}
        <rect x="30" y="130" width="110" height="50" rx="8" fill="#3b82f615" stroke="#3b82f6" strokeWidth="1.5" />
        <text x="85" y="152" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">Input Token</text>
        <text x="85" y="168" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">Text + Vision</text>

        {/* Router */}
        <rect x="190" y="120" width="100" height="70" rx="8" fill="#f59e0b15" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="240" y="148" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">Router</text>
        <text x="240" y="165" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">Selects 8 of</text>
        <text x="240" y="178" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">384 experts</text>

        {/* Arrow input→router */}
        <line x1="140" y1="155" x2="190" y2="155" stroke="#475569" strokeWidth="1.5" markerEnd="url(#moe-arr)" />

        {/* Expert grid */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
          [0, 1, 2, 3, 4, 5, 6, 7].map((col) => {
            const x = 340 + col * 28;
            const y = 40 + row * 30;
            const isActive = (row === 0 && col < 3) || (row === 1 && col === 0) || (row === 2 && (col === 2 || col === 5)) || (row === 3 && col === 4) || (row === 4 && col === 7);
            return (
              <rect key={`${row}-${col}`} x={x} y={y} width="22" height="22" rx="3"
                fill={isActive ? '#f59e0b30' : '#0f172a'}
                stroke={isActive ? '#f59e0b' : '#1e293b'}
                strokeWidth={isActive ? 1.5 : 0.8}
              />
            );
          })
        ))}

        {/* Expert label */}
        <text x="452" y="30" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">384 Expert Network</text>
        <text x="452" y="300" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">8 active (highlighted) = 32B params per token</text>

        {/* Arrow router→experts */}
        <line x1="290" y1="155" x2="335" y2="155" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#moe-arr-hl)" />

        {/* Output combiner */}
        <rect x="580" y="120" width="100" height="70" rx="8" fill="#10b98115" stroke="#10b981" strokeWidth="1.5" />
        <text x="630" y="148" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">Combiner</text>
        <text x="630" y="165" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">Weighted sum</text>
        <text x="630" y="178" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">of 8 outputs</text>

        {/* Arrow experts→combiner */}
        <line x1="570" y1="155" x2="580" y2="155" stroke="#475569" strokeWidth="1.5" markerEnd="url(#moe-arr)" />

        {/* Output token */}
        <rect x="710" y="130" width="40" height="50" rx="6" fill="#8b5cf615" stroke="#8b5cf6" strokeWidth="1.5" />
        <text x="730" y="160" textAnchor="middle" fill="#8b5cf6" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">Out</text>

        <line x1="680" y1="155" x2="710" y2="155" stroke="#475569" strokeWidth="1.5" markerEnd="url(#moe-arr)" />

        {/* Stats */}
        <text x="85" y="25" fill="#e2e8f0" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">Total: 1.04T params</text>
        <text x="85" y="42" fill="#f59e0b" fontSize="10" fontFamily="Inter, sans-serif">Active: 32B per token</text>
        <text x="85" y="57" fill="#64748b" fontSize="9" fontFamily="Inter, sans-serif">Experts: 384 specialists</text>
        <text x="85" y="72" fill="#64748b" fontSize="9" fontFamily="Inter, sans-serif">Active per step: 8</text>

        <defs>
          <marker id="moe-arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="moe-arr-hl" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#f59e0b" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}

function KimiK2Enterprise() {
  const [activeSection, setActiveSection] = useState('summary');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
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
        <aside style={{ width: 220, flexShrink: 0, position: 'sticky', top: 'calc(var(--nav-height) + 24px)' }} className="toc-sidebar">
          <style>{`@media (max-width: 1024px) { .toc-sidebar { display: none !important; } }`}</style>
          <div className="toc">
            <div className="toc__title">On This Page</div>
            <ul className="toc__list">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={activeSection === item.id ? 'active' : ''}
                    onClick={(e) => { e.preventDefault(); document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' }); }}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="problem-detail" style={{ flex: 1, minWidth: 0 }}>
          <Link to="/problems" className="back-link">&larr; Back to Problems</Link>

          <motion.div className="problem-detail__header"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="problem-detail__difficulty problem-detail__difficulty--hard">Advanced</span>
            <h1 className="problem-detail__title">Kimi K2.5: Enterprise AI with Agent Swarm</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 80 min read</span>
              <span className="problem-detail__meta-item">🏢 Moonshot AI, Open-Source, Enterprise</span>
              <span className="problem-detail__meta-item">🤖 AI Productivity</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">AI Model</span>
              <span className="tag tag--distributed">Agent Swarm</span>
              <span className="tag tag--cloud">Open-Source</span>
              <span className="tag tag--scalability">Visual Coding</span>
              <span className="tag tag--api">MoE Architecture</span>
            </div>
          </motion.div>

          {/* ── SUMMARY ── */}
          <section id="summary">
            <AnimatedSection>
              <div className="summary-box">
                <div className="summary-box__title">Quick Summary</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">Kimi K2.5 is Moonshot AI's open-source, native multimodal agentic model — 1.04T parameters (MoE), 32B active per token, 256K context</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Unique</span>
                    <span className="summary-box__item-value">Agent Swarm: autonomously spawns up to 100 concurrent sub-agents with 1,500+ coordinated tool calls</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Visual</span>
                    <span className="summary-box__item-value">Native multimodal — generates code directly from UI screenshots, wireframes, and video workflows</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Cost</span>
                    <span className="summary-box__item-value">$0.60/M input tokens, $2.50/M output tokens — 5-8x cheaper than Claude while matching benchmarks</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── WHAT IS KIMI ── */}
          <section id="what-is-kimi">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌙</span>
                  What is Kimi K2.5?
                </h2>
                <p>
                  <strong>Kimi K2.5</strong> is an open-source, native multimodal agentic AI model developed by <strong>Moonshot AI</strong>, a Chinese AI company founded by Tsinghua University alumni and backed by Alibaba and Tencent (valued at $4.8B). Released on <strong>January 27, 2026</strong>, it represents one of the most powerful open-weight models available today.
                </p>
                <p>
                  What makes K2.5 unique is its combination of three capabilities rarely found together: <strong>native multimodality</strong> (trained from scratch on visual + text data, not vision bolted on later), <strong>Agent Swarm</strong> (autonomously coordinates up to 100 sub-agents), and <strong>visual coding</strong> (generates functional code from screenshots and UI designs). All of this in an open-source model under a Modified MIT License.
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr><th>Spec</th><th>Value</th><th>Significance</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Architecture</strong></td><td>Mixture-of-Experts (MoE)</td><td>Massive capacity with efficient inference</td></tr>
                      <tr><td><strong>Total Parameters</strong></td><td>1.04 Trillion</td><td>One of the largest open-source models ever released</td></tr>
                      <tr><td><strong>Active Parameters</strong></td><td>32 Billion per token</td><td>Only 8 of 384 experts activated per step — efficient inference</td></tr>
                      <tr><td><strong>Expert Count</strong></td><td>384 specialists</td><td>Deep specialization across knowledge domains</td></tr>
                      <tr><td><strong>Context Window</strong></td><td>256,000 tokens</td><td>Process entire codebases, long documents in a single prompt</td></tr>
                      <tr><td><strong>Training Data</strong></td><td>15T mixed visual + text tokens</td><td>Native multimodal from the ground up</td></tr>
                      <tr><td><strong>Inference Speed</strong></td><td>60-100 tokens/second</td><td>Turbo-level speed despite massive model size</td></tr>
                      <tr><td><strong>License</strong></td><td>Modified MIT</td><td>Open for commercial use, modification, and redistribution</td></tr>
                      <tr><td><strong>Input Types</strong></td><td>Text, images, video, PDFs</td><td>True multimodal — not just text with vision added</td></tr>
                      <tr><td><strong>Max Agents</strong></td><td>100 concurrent sub-agents</td><td>Unmatched parallel agentic capacity</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── ARCHITECTURE ── */}
          <section id="architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏗️</span>
                  Architecture: Mixture-of-Experts (1.04T Parameters)
                </h2>
                <p>
                  Kimi K2.5 uses a <strong>Mixture-of-Experts (MoE)</strong> architecture — instead of activating all parameters for every token (like dense models such as GPT-4), it routes each token to only <strong>8 of 384 specialized experts</strong>. This means the model has the knowledge capacity of a 1T parameter model but the inference cost of a 32B model.
                </p>

                <MoEDiagram />

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why MoE Matters for Enterprise</strong>
                    MoE gives you the best of both worlds: <strong>frontier-level intelligence</strong> (1T parameters of knowledge) with <strong>efficient inference cost</strong> (only 32B active). This means enterprise teams can run K2.5 at a fraction of the cost of dense models while getting comparable or superior performance.
                  </div>
                </div>

                <h3>Native Multimodal Training</h3>
                <p>
                  Unlike models that add vision as a post-training step (e.g., LLaVA, GPT-4V), K2.5 was <strong>co-trained on visual and textual data from scratch</strong> using 15 trillion mixed tokens. This gives it genuinely integrated cross-modal understanding — it doesn't just "describe" images, it <strong>reasons</strong> across modalities.
                </p>

                <h3>Video Processing: MoonViT Encoder</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Feature</th><th>How It Works</th><th>Advantage</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Frame Grouping</strong></td><td>Consecutive frames grouped in 4s, processed through shared MoonViT encoder</td><td>4x longer video processing within the same context window</td></tr>
                      <tr><td><strong>Temporal Averaging</strong></td><td>Patch-level temporal averaging across grouped frames</td><td>Captures motion and changes without redundant frame-by-frame processing</td></tr>
                      <tr><td><strong>Video Input</strong></td><td>Experimental but functional — upload video clips for analysis</td><td>Understand workflows, UI interactions, and processes from video</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── AGENT SWARM ── */}
          <section id="agent-swarm">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🐝</span>
                  Agent Swarm: Self-Orchestrating Multi-Agent System
                </h2>
                <p>
                  Agent Swarm is K2.5's flagship enterprise feature. Unlike frameworks like LangGraph or CrewAI where you define agent roles and workflows upfront, K2.5's Agent Swarm is <strong>fully self-directed</strong> — the model autonomously decides how many agents to spawn, what each should do, and how they coordinate. No predefined configurations needed.
                </p>

                <KimiAgentSwarmDiagram />

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Capability</th><th>Spec</th><th>Comparison</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Max Concurrent Agents</strong></td><td>100</td><td>Claude Code: sequential subagents; GPT: no native multi-agent</td></tr>
                      <tr><td><strong>Max Tool Calls</strong></td><td>1,500+ coordinated</td><td>K2 Thinking: 200-300 sequential</td></tr>
                      <tr><td><strong>Speedup</strong></td><td>Up to 4.5x vs single agent</td><td>Parallelization is automatic, not configured</td></tr>
                      <tr><td><strong>Configuration</strong></td><td>Zero — fully self-directed</td><td>No agent definitions, roles, or workflow configs needed</td></tr>
                      <tr><td><strong>Orchestration</strong></td><td>K2.5 is both orchestrator AND worker</td><td>No external framework required (unlike LangGraph, CrewAI)</td></tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning">
                  <span className="note__icon">🔑</span>
                  <div className="note__content">
                    <strong>Key Difference from Claude Code</strong>
                    Claude Code spawns subagents via the Task tool — you or the lead agent decides when to spawn them and what they should do. K2.5's Agent Swarm is <strong>fully autonomous</strong> — give it a complex task and it self-decomposes, spawns agents, coordinates them, and delivers the result. This is closer to how a real team operates: give the team lead a goal and they figure out the delegation.
                  </div>
                </div>

                <h3>Agent Swarm Use Cases</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 24 }}>
                  {[
                    { title: 'Large-Scale Research', desc: 'Give K2.5 a research topic. It spawns 20+ agents that simultaneously search different sources, cross-reference findings, and synthesize a comprehensive report.', color: '#3b82f6', icon: '🔬' },
                    { title: 'Batch File Processing', desc: 'Upload 50 documents. K2.5 spawns an agent per document to extract, classify, and summarize — then merges all results into a unified report.', color: '#10b981', icon: '📁' },
                    { title: 'Full-Stack Development', desc: 'Describe an app. Swarm spawns frontend, backend, database, testing, and deployment agents that build the entire stack in parallel.', color: '#8b5cf6', icon: '💻' },
                    { title: 'Web Development from Design', desc: 'Upload a Figma screenshot. K2.5\'s visual coding + Agent Swarm generates components, layouts, and styles simultaneously.', color: '#ec4899', icon: '🎨' },
                  ].map((uc, i) => (
                    <motion.div key={i} style={{ background: '#1e293b', borderRadius: 10, padding: 20, border: `1px solid ${uc.color}25` }}
                      whileHover={{ borderColor: uc.color + '60', y: -2 }} transition={{ duration: 0.2 }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{uc.icon}</div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 600, color: uc.color, marginBottom: 6 }}>{uc.title}</div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.6 }}>{uc.desc}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── VISUAL CODING ── */}
          <section id="visual-coding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎨</span>
                  Visual Coding: Design → Code
                </h2>
                <p>
                  K2.5's native multimodal training makes it the industry leader in <strong>visual coding</strong> — generating functional code directly from visual inputs. This isn't OCR + code generation; the model truly understands layout, spacing, components, interactions, and responsive design from visual input.
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Input Type</th><th>What K2.5 Does</th><th>Enterprise Application</th></tr></thead>
                    <tbody>
                      <tr><td><strong>UI Screenshot</strong></td><td>Generates pixel-accurate HTML/CSS/React components from a screenshot</td><td>Rapid prototyping, design handoff without Figma specs</td></tr>
                      <tr><td><strong>Wireframe</strong></td><td>Converts hand-drawn or digital wireframes to functional UI code</td><td>Whiteboard → working prototype in minutes</td></tr>
                      <tr><td><strong>Figma Export</strong></td><td>Reads Figma design images and generates component code with proper naming</td><td>Designer → developer handoff automated</td></tr>
                      <tr><td><strong>Video Workflow</strong></td><td>Watches a video of a UI interaction and generates the interaction code</td><td>Record a workflow, get the automation code</td></tr>
                      <tr><td><strong>Chart/Diagram</strong></td><td>Converts visual diagrams into code structures (ER diagrams → schemas)</td><td>Architecture diagrams → infrastructure code</td></tr>
                      <tr><td><strong>PDF Document</strong></td><td>Extracts structure, tables, and content from PDFs for processing</td><td>Document digitization and data extraction</td></tr>
                    </tbody>
                  </table>
                </div>

                <pre className="code-block"><code>{`# Visual Coding Workflow:
# 1. Upload a screenshot of a dashboard design
# 2. Prompt: "Convert this design to a React component using Tailwind CSS"
# 3. K2.5 analyzes: layout grid, colors, typography, spacing, components
# 4. Generates: Complete React component with proper responsive breakpoints
# 5. Uses Agent Swarm to parallelize: header, sidebar, chart, table components
# 6. Assembles and delivers working code

# This is especially powerful for:
# - Converting legacy UI screenshots to modern React
# - Rapid prototyping from napkin sketches
# - Recreating competitor UIs for analysis
# - Automating design system component generation`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ── KIMI CODE CLI ── */}
          <section id="kimi-code-cli">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⌨️</span>
                  Kimi Code CLI
                </h2>
                <p>
                  <strong>Kimi Code CLI</strong> is Moonshot's open-source terminal-first coding agent — analogous to Claude Code but powered by K2.5. It's a full agentic CLI that reads, writes, edits code, runs shell commands, and iterates on errors.
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Feature</th><th>Kimi Code CLI</th><th>Claude Code</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Model</strong></td><td>Kimi K2.5 (1.04T MoE)</td><td>Claude Opus 4 / Sonnet 4</td></tr>
                      <tr><td><strong>Open Source</strong></td><td style={{ color: '#10b981' }}>Yes</td><td>No (CLI is proprietary)</td></tr>
                      <tr><td><strong>Visual Input</strong></td><td style={{ color: '#10b981' }}>Images + Video</td><td>Images only</td></tr>
                      <tr><td><strong>Agent System</strong></td><td>Agent Swarm (100 concurrent)</td><td>Task tool (sequential subagents)</td></tr>
                      <tr><td><strong>MCP Support</strong></td><td style={{ color: '#10b981' }}>Yes</td><td style={{ color: '#10b981' }}>Yes</td></tr>
                      <tr><td><strong>IDE Integration</strong></td><td>VSCode, Cursor, Zed</td><td>VSCode, JetBrains</td></tr>
                      <tr><td><strong>Tool System</strong></td><td>bash, createfile, insert, view, strreplace, submit</td><td>Read, Write, Edit, Glob, Grep, Bash, Task</td></tr>
                      <tr><td><strong>Context Window</strong></td><td>256K tokens</td><td>200K tokens + compression</td></tr>
                      <tr><td><strong>Cost</strong></td><td>$0.60/M input tokens</td><td>Higher (model-dependent)</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>Installation & Setup</h3>
                <pre className="code-block"><code>{`# Install Kimi Code CLI
npm install -g @anthropic/kimi-cli
# or
pip install kimi-code

# Configure API key
export MOONSHOT_API_KEY=your-api-key

# Or use via third-party providers
export OPENROUTER_API_KEY=your-key
export KIMI_MODEL=moonshotai/kimi-k2.5

# Start interactive session
kimi-code

# Headless mode for CI/CD
kimi-code --headless --prompt "Fix all TypeScript errors in src/"

# With visual input
kimi-code --image design.png --prompt "Convert this to React components"`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ── BENCHMARKS ── */}
          <section id="benchmarks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Benchmarks & Performance
                </h2>

                <h3>Kimi K2.5 vs Frontier Models</h3>
                <BarChart
                  title="Humanity's Last Exam (HLE) — hardest reasoning benchmark"
                  maxValue={55}
                  unit="%"
                  data={[
                    { label: 'Kimi K2.5', value: 50.2, color: '#f59e0b' },
                    { label: 'Claude Opus 4.5', value: 32.0, color: '#8b5cf6' },
                    { label: 'GPT-4o', value: 28.5, color: '#10b981' },
                    { label: 'Gemini 2 Pro', value: 26.0, color: '#3b82f6' },
                  ]}
                />

                <BarChart
                  title="LiveCodeBench — real-world coding benchmark"
                  maxValue={90}
                  unit="%"
                  data={[
                    { label: 'Kimi K2.5', value: 83.1, color: '#f59e0b' },
                    { label: 'Claude Opus 4.5', value: 64.0, color: '#8b5cf6' },
                    { label: 'GPT-4o', value: 58.0, color: '#10b981' },
                  ]}
                />

                <BarChart
                  title="SWE-Bench Verified — real software engineering tasks"
                  maxValue={85}
                  unit="%"
                  data={[
                    { label: 'Claude Opus 4.5', value: 80.9, color: '#8b5cf6' },
                    { label: 'Kimi K2.5', value: 76.8, color: '#f59e0b' },
                    { label: 'GPT-4o', value: 69.0, color: '#10b981' },
                  ]}
                />

                <BarChart
                  title="AIME — Mathematical Reasoning"
                  maxValue={100}
                  unit=""
                  data={[
                    { label: 'Kimi K2.5', value: 96.1, color: '#f59e0b' },
                    { label: 'Claude Opus 4.5', value: 92.8, color: '#8b5cf6' },
                    { label: 'GPT-4o', value: 87.0, color: '#10b981' },
                  ]}
                />

                <div className="note note--info">
                  <span className="note__icon">📈</span>
                  <div className="note__content">
                    <strong>Benchmark Summary</strong>
                    K2.5 leads on reasoning (HLE +18pts), coding competitions (LiveCodeBench +19pts), and math (AIME +3.3pts). Claude leads on real-world software engineering (SWE-Bench +4.1pts). Both are frontier-class models, with K2.5 offering a significant cost advantage at 5-8x cheaper pricing.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── ENTERPRISE SETUP ── */}
          <section id="enterprise-setup">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏢</span>
                  Enterprise Setup
                </h2>

                <h3>API Access Options</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Provider</th><th>How</th><th>Best For</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Moonshot AI Direct</strong></td><td>platform.moonshot.ai — official API</td><td>Direct access, latest features</td></tr>
                      <tr><td><strong>OpenRouter</strong></td><td>openrouter.ai — unified API gateway</td><td>Multi-model switching, pay-per-use</td></tr>
                      <tr><td><strong>Together AI</strong></td><td>together.ai — inference hosting</td><td>High throughput, enterprise SLAs</td></tr>
                      <tr><td><strong>Fireworks AI</strong></td><td>fireworks.ai — fast inference</td><td>Lowest latency inference</td></tr>
                      <tr><td><strong>NVIDIA NIM</strong></td><td>NVIDIA's inference microservices</td><td>On-premise GPU deployment</td></tr>
                      <tr><td><strong>Self-Hosted</strong></td><td>HuggingFace weights + vLLM/TGI</td><td>Full data sovereignty, air-gapped</td></tr>
                    </tbody>
                  </table>
                </div>

                <pre className="code-block"><code>{`# Option 1: Direct Moonshot API
export MOONSHOT_API_KEY=sk-...
curl https://api.moonshot.ai/v1/chat/completions \\
  -H "Authorization: Bearer $MOONSHOT_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "kimi-k2.5",
    "messages": [{"role": "user", "content": "Build a REST API for user auth"}]
  }'

# Option 2: OpenRouter (multi-model switching)
export OPENROUTER_API_KEY=sk-...
# Use OpenAI-compatible endpoint — just change the model name
curl https://openrouter.ai/api/v1/chat/completions \\
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \\
  -d '{"model": "moonshotai/kimi-k2.5", "messages": [...]}'

# Option 3: Self-hosted with vLLM
pip install vllm
python -m vllm.entrypoints.openai.api_server \\
  --model moonshotai/Kimi-K2.5 \\
  --tensor-parallel-size 8 \\
  --max-model-len 262144`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ── 50+ ENTERPRISE EXAMPLES ── */}
          <section id="enterprise-examples">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚀</span>
                  50+ Enterprise Usage Examples
                </h2>

                <h3 style={{ color: '#f59e0b', marginTop: 24 }}>Agent Swarm: Parallel Project Delivery (1-10)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Scenario</th><th>Swarm Strategy</th><th>Outcome</th></tr></thead>
                    <tbody>
                      <tr><td>1</td><td><strong>Full-stack app from description</strong></td><td>50+ agents: frontend, backend, DB, auth, tests, docs, deploy</td><td>Working application in 30 min vs 2 weeks manual</td></tr>
                      <tr><td>2</td><td><strong>Codebase-wide refactoring</strong></td><td>1 agent per file/module, coordinated type changes across 200+ files</td><td>Consistent refactor with zero broken references</td></tr>
                      <tr><td>3</td><td><strong>Multi-language SDK generation</strong></td><td>Spawn agents for Python, JS, Go, Java, Rust SDKs simultaneously</td><td>5 SDK packages generated in parallel from OpenAPI spec</td></tr>
                      <tr><td>4</td><td><strong>Design-to-code pipeline</strong></td><td>Upload 20 Figma screens → 1 agent per screen → assemble</td><td>Entire UI implemented from designs in 1 session</td></tr>
                      <tr><td>5</td><td><strong>Comprehensive security audit</strong></td><td>Swarm agents scan: auth, input validation, secrets, deps, OWASP</td><td>Parallel vulnerability scanning across all attack vectors</td></tr>
                      <tr><td>6</td><td><strong>Database migration + code update</strong></td><td>Agent for schema, agent for migration scripts, agents for code updates</td><td>Zero-downtime migration with code and schema in sync</td></tr>
                      <tr><td>7</td><td><strong>Documentation generation</strong></td><td>Agents for API docs, README, ADRs, runbooks, onboarding guide</td><td>Complete documentation suite generated in parallel</td></tr>
                      <tr><td>8</td><td><strong>Microservice decomposition</strong></td><td>Architect agent identifies boundaries → code agents extract each service</td><td>Clean monolith → microservices extraction</td></tr>
                      <tr><td>9</td><td><strong>Large-scale test generation</strong></td><td>1 agent per module writes unit tests → integration test agent ties them together</td><td>80%+ coverage achieved in single session</td></tr>
                      <tr><td>10</td><td><strong>Cross-platform mobile app</strong></td><td>Agents for iOS, Android, shared logic, API, tests simultaneously</td><td>Cross-platform app with shared business logic</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ color: '#3b82f6', marginTop: 32 }}>Visual Coding Enterprise Scenarios (11-20)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Scenario</th><th>Visual Input</th><th>Output</th></tr></thead>
                    <tbody>
                      <tr><td>11</td><td><strong>Legacy UI modernization</strong></td><td>Screenshots of old Win32/Java Swing app</td><td>Modern React/Next.js equivalent with same functionality</td></tr>
                      <tr><td>12</td><td><strong>Competitor UI analysis</strong></td><td>Screenshots of competitor's product</td><td>Functional clone with code for competitive analysis</td></tr>
                      <tr><td>13</td><td><strong>Figma → Production React</strong></td><td>Exported Figma frames</td><td>Production-ready React components with design system tokens</td></tr>
                      <tr><td>14</td><td><strong>Whiteboard → Architecture</strong></td><td>Photo of whiteboard architecture diagram</td><td>Terraform IaC + Kubernetes manifests matching the diagram</td></tr>
                      <tr><td>15</td><td><strong>ER diagram → Database</strong></td><td>ER diagram image</td><td>SQL schema, migrations, ORM models, and seed data</td></tr>
                      <tr><td>16</td><td><strong>Chart design → Dashboard</strong></td><td>Dashboard design mockup</td><td>Interactive dashboard with real chart libraries (D3, Recharts)</td></tr>
                      <tr><td>17</td><td><strong>Video workflow → Automation</strong></td><td>Screen recording of a repetitive manual process</td><td>Automation script that replicates the workflow</td></tr>
                      <tr><td>18</td><td><strong>Form design → Full CRUD</strong></td><td>Screenshot of a form UI</td><td>Complete form with validation, API endpoint, and database schema</td></tr>
                      <tr><td>19</td><td><strong>Email template → Code</strong></td><td>Design of an HTML email</td><td>Responsive HTML email template with dark mode support</td></tr>
                      <tr><td>20</td><td><strong>PDF report → Generator</strong></td><td>Example PDF report</td><td>Report generation code that produces similar PDFs from data</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ color: '#10b981', marginTop: 32 }}>Code Quality & Engineering (21-35)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Scenario</th><th>Prompt Pattern</th><th>Impact</th></tr></thead>
                    <tbody>
                      <tr><td>21</td><td><strong>TypeScript strict migration</strong></td><td>Swarm: 1 agent per package, parallel strict-mode fix</td><td>500+ type errors fixed in minutes, not days</td></tr>
                      <tr><td>22</td><td><strong>i18n string extraction</strong></td><td>Agents scan files in parallel → extract hardcoded strings → generate translation files</td><td>Complete i18n readiness in single session</td></tr>
                      <tr><td>23</td><td><strong>Accessibility remediation</strong></td><td>Swarm scans all components for WCAG violations → generates fixes</td><td>Full accessibility compliance achieved</td></tr>
                      <tr><td>24</td><td><strong>Performance optimization</strong></td><td>Agents profile: N+1 queries, re-renders, bundle size, images</td><td>30-60% performance improvement</td></tr>
                      <tr><td>25</td><td><strong>Dead code elimination</strong></td><td>Agents trace all imports/exports → identify unused code → remove safely</td><td>15-30% codebase reduction</td></tr>
                      <tr><td>26</td><td><strong>API versioning migration</strong></td><td>Architect agent designs v2 → code agents implement → test agents validate</td><td>Backward-compatible API migration</td></tr>
                      <tr><td>27</td><td><strong>Error handling standardization</strong></td><td>Swarm finds all catch blocks → standardizes to typed error handling</td><td>Consistent, debuggable error handling</td></tr>
                      <tr><td>28</td><td><strong>Dependency consolidation</strong></td><td>Agents audit: duplicates, unused, outdated, vulnerable deps</td><td>Clean, minimal dependency tree</td></tr>
                      <tr><td>29</td><td><strong>Design system migration</strong></td><td>Agents replace inline styles/custom components with design tokens</td><td>Consistent UI from centralized design system</td></tr>
                      <tr><td>30</td><td><strong>Logging standardization</strong></td><td>Replace console.log with structured logger across all files</td><td>Production-ready observability</td></tr>
                      <tr><td>31</td><td><strong>Config externalization</strong></td><td>Find all hardcoded configs → move to env vars / config service</td><td>Environment-agnostic deployments</td></tr>
                      <tr><td>32</td><td><strong>Async/await migration</strong></td><td>Convert all callbacks/promises to async/await pattern</td><td>Modern, readable async code</td></tr>
                      <tr><td>33</td><td><strong>ORM migration</strong></td><td>Migrate raw SQL to Prisma/Drizzle ORM with type safety</td><td>Type-safe database access, no SQL injection risk</td></tr>
                      <tr><td>34</td><td><strong>Monorepo restructuring</strong></td><td>Agents reorganize codebase into Nx/Turborepo monorepo structure</td><td>Shared packages, independent deployments</td></tr>
                      <tr><td>35</td><td><strong>GraphQL schema generation</strong></td><td>Analyze REST endpoints → generate GraphQL schema + resolvers</td><td>REST → GraphQL migration with full resolver implementation</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ color: '#8b5cf6', marginTop: 32 }}>DevOps, Data & Document Processing (36-50)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Scenario</th><th>Prompt Pattern</th><th>Impact</th></tr></thead>
                    <tbody>
                      <tr><td>36</td><td><strong>Multi-cloud Terraform</strong></td><td>Swarm generates AWS + Azure + GCP Terraform modules in parallel</td><td>Cloud-agnostic infrastructure in single session</td></tr>
                      <tr><td>37</td><td><strong>K8s manifest suite</strong></td><td>Agents generate: deployment, service, HPA, PDB, ingress, configmap per service</td><td>Production-ready K8s configs for all services</td></tr>
                      <tr><td>38</td><td><strong>CI/CD pipeline generation</strong></td><td>Analyze repo → generate: lint, test, build, scan, deploy pipeline</td><td>Complete CI/CD from zero config</td></tr>
                      <tr><td>39</td><td><strong>Monitoring dashboard creation</strong></td><td>Agents create Grafana dashboards + Prometheus alert rules per service</td><td>Full observability stack configured</td></tr>
                      <tr><td>40</td><td><strong>Batch document processing</strong></td><td>Upload 100 PDFs → 100 agents extract data simultaneously</td><td>100x throughput vs sequential processing</td></tr>
                      <tr><td>41</td><td><strong>ETL pipeline creation</strong></td><td>Agents build: extractors per source, transform logic, loaders</td><td>Multi-source ETL pipeline in minutes</td></tr>
                      <tr><td>42</td><td><strong>Database schema optimization</strong></td><td>Analyze queries → add indexes → rewrite slow queries → add materialized views</td><td>90%+ reduction in slow queries</td></tr>
                      <tr><td>43</td><td><strong>Incident post-mortem generation</strong></td><td>Feed logs + metrics → AI generates timeline, root cause, prevention plan</td><td>Thorough post-mortems in minutes</td></tr>
                      <tr><td>44</td><td><strong>Compliance documentation</strong></td><td>Agents audit code for SOC2/GDPR → generate evidence documents</td><td>Audit-ready documentation package</td></tr>
                      <tr><td>45</td><td><strong>API documentation suite</strong></td><td>Swarm generates OpenAPI spec + SDK docs + integration guide + changelog</td><td>Complete API documentation ecosystem</td></tr>
                      <tr><td>46</td><td><strong>Load test scenario generation</strong></td><td>Agents create k6 scripts for: normal, spike, stress, soak per endpoint</td><td>Comprehensive performance test suite</td></tr>
                      <tr><td>47</td><td><strong>Office document generation</strong></td><td>Generate: Word reports, Excel with pivot tables, PDF with LaTeX, slide decks</td><td>Professional documents from data automatically</td></tr>
                      <tr><td>48</td><td><strong>Data labeling pipeline</strong></td><td>Swarm agents label data in parallel with cross-validation between agents</td><td>High-quality labeled datasets at scale</td></tr>
                      <tr><td>49</td><td><strong>Log analysis at scale</strong></td><td>Agents process log shards in parallel → identify patterns → generate report</td><td>Terabyte-scale log analysis made tractable</td></tr>
                      <tr><td>50</td><td><strong>Research paper analysis</strong></td><td>Upload 50 papers → agents summarize each → synthesis agent creates literature review</td><td>Comprehensive literature review in hours, not weeks</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── PRODUCTIVITY METRICS ── */}
          <section id="productivity-metrics">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Productivity Metrics
                </h2>

                <h3>Agent Swarm Speedup vs Single Agent</h3>
                <BarChart
                  title="Task completion speedup with Agent Swarm (X times faster)"
                  maxValue={5}
                  unit="x"
                  data={[
                    { label: 'Large-scale research', value: 4.5, color: '#f59e0b' },
                    { label: 'Multi-file refactoring', value: 4.0, color: '#3b82f6' },
                    { label: 'Documentation gen', value: 3.8, color: '#10b981' },
                    { label: 'Test suite creation', value: 3.5, color: '#8b5cf6' },
                    { label: 'Full-stack app', value: 3.0, color: '#ec4899' },
                    { label: 'Code review', value: 2.5, color: '#06b6d4' },
                    { label: 'Single file task', value: 1.0, color: '#64748b' },
                  ]}
                />

                <h3>K2.5 Improvement Over K2 Thinking</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Metric</th><th>K2 Thinking</th><th>K2.5</th><th>Improvement</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Real-world tasks</strong></td><td>Baseline</td><td>+59.3%</td><td style={{ color: '#10b981' }}>59.3% improvement</td></tr>
                      <tr><td><strong>Complex reasoning</strong></td><td>Baseline</td><td>+24.3%</td><td style={{ color: '#10b981' }}>24.3% improvement</td></tr>
                      <tr><td><strong>Max sequential tool calls</strong></td><td>200-300</td><td>1,500+</td><td style={{ color: '#10b981' }}>5-7x more tool calls</td></tr>
                      <tr><td><strong>Max concurrent agents</strong></td><td>1 (sequential)</td><td>100</td><td style={{ color: '#10b981' }}>100x parallelization</td></tr>
                      <tr><td><strong>Visual understanding</strong></td><td>Limited</td><td>Native multimodal</td><td style={{ color: '#10b981' }}>Entirely new capability</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── BEST PRACTICES ── */}
          <section id="best-practices">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">✅</span>
                  Best Practices
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
                  {[
                    { title: 'Leverage Agent Swarm', items: ['Give complex, parallelizable tasks — swarm shines with multi-file work', 'Let K2.5 decide agent decomposition — don\'t micromanage the swarm', 'Use for batch operations: process N files with N agents', 'Monitor swarm progress via tool call logs'], color: '#f59e0b' },
                    { title: 'Visual Coding Workflow', items: ['Provide high-resolution screenshots for best results', 'Specify the target framework (React, Vue, etc.) explicitly', 'Combine visual input with text descriptions for precision', 'Use video input for workflow-to-automation conversion'], color: '#ec4899' },
                    { title: 'Cost Optimization', items: ['K2.5 is already 5-8x cheaper than Claude — great default choice', 'Use instant mode for simple tasks (no extended thinking cost)', 'Batch similar requests to amortize context loading', 'Self-host for highest volume to eliminate per-token costs'], color: '#10b981' },
                    { title: 'When to Choose K2.5 vs Claude', items: ['K2.5: visual coding, parallel agent swarm, batch processing, budget-sensitive', 'Claude: SWE-bench tasks, enterprise security compliance, mature CLI ecosystem', 'K2.5: open-source requirements, on-premise deployment needs', 'Claude: Bedrock/Vertex integration, existing Anthropic contracts'], color: '#3b82f6' },
                  ].map((p, i) => (
                    <div key={i} style={{ background: '#1e293b', borderRadius: 10, padding: 20, border: `1px solid ${p.color}25` }}>
                      <div style={{ fontSize: '0.92rem', fontWeight: 600, color: p.color, marginBottom: 12 }}>{p.title}</div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {p.items.map((item, j) => (
                          <li key={j} style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: 6, paddingLeft: 14, position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 0, color: p.color }}>-</span>{item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── PRICING ── */}
          <section id="pricing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Pricing & Cost Analysis
                </h2>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Model</th><th>Input (per 1M tokens)</th><th>Output (per 1M tokens)</th><th>Blended Rate</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Kimi K2.5</strong></td><td style={{ color: '#10b981' }}>$0.60</td><td style={{ color: '#10b981' }}>$2.50</td><td style={{ color: '#10b981' }}>~$1.20</td></tr>
                      <tr><td>Claude Sonnet 4</td><td>$3.00</td><td>$15.00</td><td>~$6.00</td></tr>
                      <tr><td>Claude Opus 4</td><td>$15.00</td><td>$75.00</td><td>~$30.00</td></tr>
                      <tr><td>GPT-4o</td><td>$2.50</td><td>$10.00</td><td>~$4.50</td></tr>
                    </tbody>
                  </table>
                </div>

                <BarChart
                  title="Cost to process 1 million tokens (input) — USD"
                  maxValue={16}
                  unit="$"
                  data={[
                    { label: 'Kimi K2.5', value: 0.6, color: '#10b981' },
                    { label: 'GPT-4o', value: 2.5, color: '#3b82f6' },
                    { label: 'Claude Sonnet 4', value: 3.0, color: '#8b5cf6' },
                    { label: 'Claude Opus 4', value: 15.0, color: '#f59e0b' },
                  ]}
                />

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Cost Impact</strong>
                    At $0.60/M input tokens, K2.5 is <strong>5x cheaper than Claude Sonnet and 25x cheaper than Claude Opus</strong>. For enterprises processing millions of tokens daily, this translates to massive cost savings while maintaining frontier-level performance on most benchmarks.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── COMPARISON ── */}
          <section id="comparison">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Frontier Model Comparison
                </h2>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr><th>Feature</th><th>Kimi K2.5</th><th>Claude Opus 4</th><th>GPT-4o</th><th>Gemini 2 Pro</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Architecture</strong></td><td>MoE 1.04T (32B active)</td><td>Dense (undisclosed)</td><td>Dense (undisclosed)</td><td>MoE (undisclosed)</td></tr>
                      <tr><td><strong>Open Source</strong></td><td style={{ color: '#10b981' }}>Yes (Modified MIT)</td><td>No</td><td>No</td><td>No</td></tr>
                      <tr><td><strong>Context Window</strong></td><td>256K</td><td>200K</td><td>128K</td><td>2M</td></tr>
                      <tr><td><strong>Native Multimodal</strong></td><td style={{ color: '#10b981' }}>Yes (text + vision co-trained)</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
                      <tr><td><strong>Video Input</strong></td><td style={{ color: '#10b981' }}>Yes (experimental)</td><td>No</td><td>No</td><td style={{ color: '#10b981' }}>Yes</td></tr>
                      <tr><td><strong>Agent Swarm</strong></td><td style={{ color: '#10b981' }}>100 concurrent agents</td><td>Sequential subagents</td><td>No built-in</td><td>No built-in</td></tr>
                      <tr><td><strong>Visual Coding</strong></td><td style={{ color: '#10b981' }}>Industry-leading</td><td>Good</td><td>Good</td><td>Good</td></tr>
                      <tr><td><strong>Coding CLI</strong></td><td>Kimi Code CLI (open-source)</td><td>Claude Code (proprietary)</td><td>No official CLI</td><td>No official CLI</td></tr>
                      <tr><td><strong>MCP Support</strong></td><td style={{ color: '#10b981' }}>Yes</td><td style={{ color: '#10b981' }}>Yes</td><td>No</td><td>No</td></tr>
                      <tr><td><strong>Self-Hostable</strong></td><td style={{ color: '#10b981' }}>Yes (HuggingFace weights)</td><td>No</td><td>No</td><td>No</td></tr>
                      <tr><td><strong>Input Pricing</strong></td><td style={{ color: '#10b981' }}>$0.60/M tokens</td><td>$15.00/M tokens</td><td>$2.50/M tokens</td><td>$1.25/M tokens</td></tr>
                      <tr><td><strong>HLE Score</strong></td><td style={{ color: '#10b981' }}>50.2%</td><td>32.0%</td><td>28.5%</td><td>26.0%</td></tr>
                      <tr><td><strong>SWE-Bench</strong></td><td>76.8%</td><td style={{ color: '#10b981' }}>80.9%</td><td>69.0%</td><td>65.0%</td></tr>
                      <tr><td><strong>Best For</strong></td><td>Visual coding, parallel swarm, cost-sensitive, open-source needs</td><td>Real-world SWE, enterprise compliance, mature ecosystem</td><td>General purpose, broad integration</td><td>Long context, multimodal, Google ecosystem</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── REFERENCES ── */}
          <section id="references">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📚</span>
                  References
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
                  {[
                    { title: 'Official Resources', items: ['Kimi K2.5 Technical Blog', 'Moonshot AI Platform (platform.moonshot.ai)', 'Kimi Code CLI GitHub Repository', 'HuggingFace Model Card (moonshotai/Kimi-K2.5)'], color: '#f59e0b' },
                    { title: 'API & Deployment', items: ['OpenRouter K2.5 Integration', 'Together AI Hosting', 'NVIDIA NIM Deployment Guide', 'vLLM Self-Hosting Guide'], color: '#3b82f6' },
                    { title: 'Benchmarks & Analysis', items: ['Artificial Analysis: K2.5 Performance', 'SWE-Bench Verified Leaderboard', 'LiveCodeBench Results', 'HLE Benchmark Comparison'], color: '#10b981' },
                    { title: 'Related in This Book', items: ['Claude Code Enterprise (Problem #95)', 'n8n + AI Orchestration (Problem #96)', 'Multi-Agent Systems (Problem #81)', 'AI Code Assistant Design (Problem #15)'], color: '#8b5cf6' },
                  ].map((s, i) => (
                    <div key={i} style={{ background: '#1e293b', borderRadius: 10, padding: 18, border: `1px solid ${s.color}25` }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: s.color, marginBottom: 10 }}>{s.title}</div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {s.items.map((item, j) => (
                          <li key={j} style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: 6, paddingLeft: 14, position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 0, color: s.color }}>-</span>{item}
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
                    Kimi K2.5 represents a paradigm shift in open-source AI: <strong>1 trillion parameters, self-orchestrating agent swarms, native visual coding, and 5-8x cheaper than proprietary alternatives</strong>. For enterprises that need open-source flexibility, visual coding capabilities, or massively parallel agent orchestration, K2.5 is the strongest option available. The ideal enterprise strategy is to use K2.5 and Claude Code as <strong>complementary tools</strong> — leveraging each model's strengths for different parts of the development workflow.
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

export default KimiK2Enterprise;
