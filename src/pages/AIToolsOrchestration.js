import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'what-is-n8n', label: 'What is n8n' },
  { id: 'ai-capabilities', label: 'AI Capabilities' },
  { id: 'architecture', label: 'Architecture & Nodes' },
  { id: 'claude-n8n', label: 'Claude Code + n8n' },
  { id: 'mcp-integration', label: 'MCP Integration' },
  { id: 'multi-agent', label: 'Multi-Agent Workflows' },
  { id: 'enterprise-patterns', label: 'Enterprise Patterns' },
  { id: 'enterprise-examples', label: '40+ Real Examples' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'setup-guide', label: 'Setup Guide' },
  { id: 'pricing', label: 'Pricing & Cost' },
  { id: 'comparison', label: 'Tool Comparison' },
  { id: 'best-practices', label: 'Best Practices' },
  { id: 'references', label: 'References' },
];

// ─── Reusable Bar Chart ───
function BarChart({ data, title, maxValue, unit = '', color = '#3b82f6' }) {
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

// ─── n8n Workflow Architecture Diagram ───
function N8nArchitectureDiagram() {
  const [hovered, setHovered] = useState(null);

  const nodes = [
    { id: 'trigger', label: 'Trigger', sub: 'Webhook / Cron / Event', x: 50, y: 30, w: 150, h: 50, color: '#10b981' },
    { id: 'preprocess', label: 'Pre-Process', sub: 'Filter / Transform', x: 260, y: 30, w: 140, h: 50, color: '#06b6d4' },
    { id: 'agent', label: 'AI Agent', sub: 'Claude / GPT / Gemini', x: 460, y: 30, w: 140, h: 50, color: '#8b5cf6' },
    { id: 'llm', label: 'LLM Provider', sub: 'Anthropic / OpenAI', x: 460, y: 130, w: 140, h: 45, color: '#f59e0b' },
    { id: 'memory', label: 'Memory', sub: 'Redis / PostgreSQL', x: 310, y: 130, w: 120, h: 45, color: '#ec4899' },
    { id: 'tools', label: 'Agent Tools', sub: 'Search / Code / API', x: 610, y: 130, w: 130, h: 45, color: '#ef4444' },
    { id: 'rag', label: 'RAG Pipeline', sub: 'Vector Store + Docs', x: 160, y: 130, w: 130, h: 45, color: '#3b82f6' },
    { id: 'action', label: 'Action Nodes', sub: 'Slack / Jira / GitHub', x: 160, y: 230, w: 140, h: 50, color: '#f97316' },
    { id: 'output', label: 'Output', sub: 'Response / Notify', x: 460, y: 230, w: 140, h: 50, color: '#14b8a6' },
    { id: 'human', label: 'Human Review', sub: 'Approval Gate', x: 310, y: 230, w: 130, h: 50, color: '#a855f7' },
  ];

  const arrows = [
    { from: 'trigger', to: 'preprocess' }, { from: 'preprocess', to: 'agent' },
    { from: 'agent', to: 'llm', dashed: true }, { from: 'agent', to: 'memory', dashed: true },
    { from: 'agent', to: 'tools', dashed: true }, { from: 'preprocess', to: 'rag' },
    { from: 'rag', to: 'agent', dashed: true }, { from: 'agent', to: 'human' },
    { from: 'human', to: 'action' }, { from: 'human', to: 'output' },
    { from: 'action', to: 'output' },
  ];

  const getCenter = (id) => {
    const n = nodes.find(n => n.id === id);
    return { x: n.x + n.w / 2, y: n.y + n.h / 2 };
  };

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">n8n AI Workflow Architecture</div>
      <svg viewBox="0 0 790 310" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <marker id="n8-arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="n8-arr-hl" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
          </marker>
        </defs>

        {arrows.map((a, i) => {
          const f = getCenter(a.from), t = getCenter(a.to);
          const hl = hovered === a.from || hovered === a.to;
          return (
            <motion.line key={i} x1={f.x} y1={f.y} x2={t.x} y2={t.y}
              stroke={hl ? '#3b82f6' : '#334155'} strokeWidth={hl ? 2 : 1.5}
              strokeDasharray={a.dashed ? '5 4' : 'none'}
              markerEnd={hl ? 'url(#n8-arr-hl)' : 'url(#n8-arr)'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
            />
          );
        })}

        {nodes.map((n, i) => {
          const isH = hovered === n.id;
          return (
            <motion.g key={n.id} onMouseEnter={() => setHovered(n.id)} onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="8"
                fill={isH ? n.color + '25' : '#0f172a'}
                stroke={isH ? n.color : '#334155'} strokeWidth={isH ? 2.5 : 1.5} />
              <text x={n.x + n.w / 2} y={n.y + n.h / 2 - 6} textAnchor="middle"
                fill={isH ? n.color : '#e2e8f0'} fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
                {n.label}
              </text>
              <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 10} textAnchor="middle"
                fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">
                {n.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

// ─── MCP Bridge Diagram ───
function MCPBridgeDiagram() {
  const [hovered, setHovered] = useState(null);

  const nodes = [
    { id: 'claude', label: 'Claude Code', sub: 'CLI Agent', x: 30, y: 60, w: 130, h: 50, color: '#f59e0b' },
    { id: 'cursor', label: 'Cursor / IDE', sub: 'Editor Agent', x: 30, y: 150, w: 130, h: 50, color: '#8b5cf6' },
    { id: 'mcp', label: 'MCP Protocol', sub: 'Tool Discovery', x: 230, y: 105, w: 140, h: 50, color: '#3b82f6' },
    { id: 'n8n', label: 'n8n Server', sub: 'MCP Server Node', x: 440, y: 105, w: 140, h: 50, color: '#ef4444' },
    { id: 'slack', label: 'Slack', sub: 'Messaging', x: 640, y: 30, w: 110, h: 40, color: '#10b981' },
    { id: 'jira', label: 'Jira', sub: 'Tickets', x: 640, y: 80, w: 110, h: 40, color: '#06b6d4' },
    { id: 'github', label: 'GitHub', sub: 'PRs & Issues', x: 640, y: 130, w: 110, h: 40, color: '#ec4899' },
    { id: 'db', label: 'Database', sub: 'PostgreSQL', x: 640, y: 180, w: 110, h: 40, color: '#f97316' },
  ];

  const arrows = [
    { from: 'claude', to: 'mcp' }, { from: 'cursor', to: 'mcp' },
    { from: 'mcp', to: 'n8n' },
    { from: 'n8n', to: 'slack' }, { from: 'n8n', to: 'jira' },
    { from: 'n8n', to: 'github' }, { from: 'n8n', to: 'db' },
  ];

  const getCenter = (id) => {
    const n = nodes.find(n => n.id === id);
    return { x: n.x + n.w / 2, y: n.y + n.h / 2 };
  };

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">MCP Bridge: AI Coding Tools ↔ n8n ↔ Enterprise Tools</div>
      <svg viewBox="0 0 790 240" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <marker id="mcp-arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="mcp-arr-hl" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
          </marker>
        </defs>

        {/* Zone labels */}
        <rect x="15" y="15" width="160" height="200" rx="8" fill="#f59e0b08" stroke="#f59e0b20" strokeWidth="1" />
        <text x="95" y="215" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">AI CLIENTS</text>
        <rect x="210" y="15" width="385" height="200" rx="8" fill="#3b82f608" stroke="#3b82f620" strokeWidth="1" />
        <text x="400" y="215" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">MCP + n8n MIDDLEWARE</text>
        <rect x="620" y="15" width="150" height="200" rx="8" fill="#10b98108" stroke="#10b98120" strokeWidth="1" />
        <text x="695" y="215" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">ENTERPRISE TOOLS</text>

        {arrows.map((a, i) => {
          const f = getCenter(a.from), t = getCenter(a.to);
          const hl = hovered === a.from || hovered === a.to;
          return (
            <motion.line key={i} x1={f.x} y1={f.y} x2={t.x} y2={t.y}
              stroke={hl ? '#3b82f6' : '#334155'} strokeWidth={hl ? 2 : 1.5}
              markerEnd={hl ? 'url(#mcp-arr-hl)' : 'url(#mcp-arr)'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
            />
          );
        })}

        {nodes.map((n, i) => {
          const isH = hovered === n.id;
          return (
            <motion.g key={n.id} onMouseEnter={() => setHovered(n.id)} onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="7"
                fill={isH ? n.color + '25' : '#0f172a'}
                stroke={isH ? n.color : '#334155'} strokeWidth={isH ? 2.5 : 1.5} />
              <text x={n.x + n.w / 2} y={n.y + n.h / 2 - 5} textAnchor="middle"
                fill={isH ? n.color : '#e2e8f0'} fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
                {n.label}
              </text>
              <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 9} textAnchor="middle"
                fill="#64748b" fontSize="8" fontFamily="Inter, sans-serif">
                {n.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

function AIToolsOrchestration() {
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
        {/* Sidebar TOC */}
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

        {/* Main */}
        <main className="problem-detail" style={{ flex: 1, minWidth: 0 }}>
          <Link to="/problems" className="back-link">&larr; Back to Problems</Link>

          <motion.div className="problem-detail__header"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="problem-detail__difficulty problem-detail__difficulty--hard">Advanced</span>
            <h1 className="problem-detail__title">n8n + AI Tools: Enterprise Workflow Orchestration</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 n8n, Anthropic, OpenAI, Enterprise</span>
              <span className="problem-detail__meta-item">🔗 AI + Automation</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">Automation</span>
              <span className="tag tag--distributed">Multi-Agent</span>
              <span className="tag tag--cloud">Enterprise</span>
              <span className="tag tag--api">API Integration</span>
              <span className="tag tag--scalability">Workflow</span>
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
                    <span className="summary-box__item-value">n8n is an open-source workflow automation platform with native AI agent capabilities, connecting 400+ tools with LLMs for enterprise automation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why Combine</span>
                    <span className="summary-box__item-value">AI coding tools (Claude Code, Cursor) handle code; n8n orchestrates the broader business workflow — together they automate the full SDLC and business processes</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Tech</span>
                    <span className="summary-box__item-value">n8n AI Agent nodes, MCP protocol, LangChain integration, RAG pipelines, multi-agent orchestration, 400+ enterprise integrations</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Proven At</span>
                    <span className="summary-box__item-value">Delivery Hero (200 hrs/mo saved), StepStone (25x faster), Vodafone (GBP 2.2M saved/year)</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── WHAT IS N8N ── */}
          <section id="what-is-n8n">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  What is n8n?
                </h2>
                <p>
                  <strong>n8n</strong> (pronounced "n-eight-n", short for "nodemation") is a <strong>fair-code, open-source workflow automation platform</strong> that lets you connect any service to any other service with AI-powered intelligence in between. With <strong>174,700+ GitHub stars</strong> and 400+ built-in integrations, it's the leading open-source alternative to Zapier and Make — but with a critical difference: <strong>native AI agent capabilities</strong>.
                </p>
                <p>
                  While tools like Zapier execute simple "if-this-then-that" automations, n8n allows you to build <strong>AI-powered workflows</strong> where an AI agent reasons about the task, decides which tools to call, maintains conversational memory, and retrieves context from your knowledge base — all within a visual, drag-and-drop canvas.
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Description</th>
                        <th>Enterprise Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>400+ Integrations</strong></td>
                        <td>Slack, Jira, GitHub, Salesforce, PostgreSQL, Stripe, AWS, and hundreds more</td>
                        <td>Connects your entire enterprise toolchain without custom code</td>
                      </tr>
                      <tr>
                        <td><strong>AI Agent Nodes</strong></td>
                        <td>Native LangChain-based AI agents that reason, use tools, and maintain memory</td>
                        <td>Intelligent automation that adapts, not just executes</td>
                      </tr>
                      <tr>
                        <td><strong>Self-Hostable</strong></td>
                        <td>Run on your own infrastructure — Docker, K8s, bare metal</td>
                        <td>Full data sovereignty, GDPR/HIPAA compliance</td>
                      </tr>
                      <tr>
                        <td><strong>Visual + Code</strong></td>
                        <td>Drag-and-drop canvas plus custom JavaScript/Python code nodes</td>
                        <td>Business analysts design flows, engineers extend with code</td>
                      </tr>
                      <tr>
                        <td><strong>MCP Support</strong></td>
                        <td>Both MCP server (expose workflows as tools) and MCP client (use external tools)</td>
                        <td>Bridges AI coding tools with enterprise services</td>
                      </tr>
                      <tr>
                        <td><strong>220 exec/sec</strong></td>
                        <td>Single-instance throughput with 20-50ms response times</td>
                        <td>Production-grade performance for enterprise workloads</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── AI CAPABILITIES ── */}
          <section id="ai-capabilities">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  AI Capabilities
                </h2>
                <p>
                  n8n's AI system is built on <strong>LangChain</strong> and provides a complete AI toolkit — from simple LLM calls to sophisticated multi-agent orchestration with RAG and persistent memory.
                </p>

                <h3>AI Node Types</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Node Type</th>
                        <th>How It Works</th>
                        <th>Memory</th>
                        <th>Tools</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>AI Agent</strong></td>
                        <td>Reasoning loop: think → select tool → execute → observe → repeat</td>
                        <td>Yes</td>
                        <td>Yes</td>
                        <td>Complex tasks requiring decisions, tool use, multi-step reasoning</td>
                      </tr>
                      <tr>
                        <td><strong>Basic LLM Chain</strong></td>
                        <td>Single-pass LLM call with optional output parsing</td>
                        <td>No</td>
                        <td>No</td>
                        <td>Classification, summarization, extraction, formatting</td>
                      </tr>
                      <tr>
                        <td><strong>Q&A Chain</strong></td>
                        <td>Query → retrieve from vector store → generate answer with context</td>
                        <td>No</td>
                        <td>No</td>
                        <td>RAG-based knowledge base Q&A, document search</td>
                      </tr>
                      <tr>
                        <td><strong>Summarization Chain</strong></td>
                        <td>Process document(s) → generate structured summary</td>
                        <td>No</td>
                        <td>No</td>
                        <td>Long document processing, meeting notes, report generation</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>Supported LLM Providers</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 24 }}>
                  {[
                    { name: 'Anthropic Claude', desc: 'Opus, Sonnet, Haiku', color: '#f59e0b' },
                    { name: 'OpenAI GPT', desc: 'GPT-4o, GPT-4, 3.5', color: '#10b981' },
                    { name: 'Google Gemini', desc: 'Pro, Flash', color: '#3b82f6' },
                    { name: 'AWS Bedrock', desc: 'Multi-provider', color: '#f97316' },
                    { name: 'Azure OpenAI', desc: 'Enterprise GPT', color: '#06b6d4' },
                    { name: 'Ollama (Local)', desc: 'Llama, Mistral, etc.', color: '#8b5cf6' },
                    { name: 'HuggingFace', desc: '1000s of models', color: '#ec4899' },
                    { name: 'Cohere', desc: 'Command, Embed', color: '#ef4444' },
                  ].map((p, i) => (
                    <div key={i} style={{ background: '#1e293b', borderRadius: 8, padding: '12px 14px', border: `1px solid ${p.color}25` }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: p.color }}>{p.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{p.desc}</div>
                    </div>
                  ))}
                </div>

                <h3>RAG (Retrieval-Augmented Generation) Pipeline</h3>
                <div className="note note--info">
                  <span className="note__icon">📚</span>
                  <div className="note__content">
                    <strong>Full RAG Support</strong>
                    n8n provides end-to-end RAG: <strong>Ingest</strong> (PDF/CSV/web → chunk → embed → store in Pinecone/Qdrant/PGVector) → <strong>Retrieve</strong> (user query → semantic search → relevant chunks) → <strong>Generate</strong> (context + query → Claude/GPT → grounded answer). Vector stores can also be used directly as AI Agent tools.
                  </div>
                </div>

                <h3>Memory Options</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr><th>Memory Type</th><th>Storage</th><th>Persistence</th><th>Best For</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Window Buffer</strong></td><td>In-memory</td><td>Session only</td><td>Short conversations, quick agents</td></tr>
                      <tr><td><strong>PostgreSQL</strong></td><td>Database</td><td>Permanent</td><td>Long-term conversation history, audit trails</td></tr>
                      <tr><td><strong>Redis</strong></td><td>Cache</td><td>Configurable TTL</td><td>Fast session context, high-throughput agents</td></tr>
                      <tr><td><strong>Motorhead</strong></td><td>External server</td><td>Permanent</td><td>Shared memory across multiple agents</td></tr>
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
                  Architecture & Node System
                </h2>
                <N8nArchitectureDiagram />
                <p>
                  n8n workflows follow a <strong>node-based directed graph</strong> architecture. Each node performs a specific operation — from receiving a webhook trigger, to processing data, to calling an AI agent, to posting results to Slack. Nodes are connected by edges that define data flow.
                </p>

                <h3>Node Categories</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr><th>Category</th><th>Key Nodes</th><th>Purpose</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Triggers</strong></td><td>Webhook, Cron, Email, Kafka, GitHub, Slack</td><td>Start workflows from external events</td></tr>
                      <tr><td><strong>AI / LLM</strong></td><td>AI Agent, LLM Chain, Q&A Chain, Summarize</td><td>AI reasoning, generation, and retrieval</td></tr>
                      <tr><td><strong>Data</strong></td><td>PostgreSQL, MongoDB, Redis, Airtable</td><td>Read/write data to databases</td></tr>
                      <tr><td><strong>Communication</strong></td><td>Slack, Teams, Discord, Email, Telegram</td><td>Send notifications and messages</td></tr>
                      <tr><td><strong>DevOps</strong></td><td>GitHub, GitLab, Jira, Jenkins, Linear</td><td>Development workflow automation</td></tr>
                      <tr><td><strong>Logic</strong></td><td>If, Switch, Merge, Split, Loop, Wait</td><td>Control flow and data routing</td></tr>
                      <tr><td><strong>Transform</strong></td><td>Code (JS/Python), Set, Aggregate, Sort</td><td>Data transformation and enrichment</td></tr>
                      <tr><td><strong>Files</strong></td><td>S3, Google Drive, OneDrive, FTP</td><td>File operations and storage</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── CLAUDE CODE + N8N ── */}
          <section id="claude-n8n">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤝</span>
                  Claude Code + n8n: The Power Combination
                </h2>
                <p>
                  The combination of <strong>Claude Code</strong> (agentic coding) and <strong>n8n</strong> (workflow automation) creates a <strong>full-stack AI automation system</strong>. Claude Code handles code-level tasks — writing, refactoring, debugging, reviewing. n8n handles business-level orchestration — connecting services, routing data, managing approvals, and triggering actions across your enterprise toolchain.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 24 }}>
                  {[
                    {
                      title: 'Claude Code handles...',
                      items: ['Reading and understanding codebases', 'Writing and editing code files', 'Running tests and fixing errors', 'Creating git commits and PRs', 'Code review and security audit', 'Multi-file refactoring'],
                      color: '#f59e0b', icon: '💻'
                    },
                    {
                      title: 'n8n handles...',
                      items: ['Triggering workflows from events', 'Routing data between 400+ services', 'AI-powered ticket triage and routing', 'Automated notifications (Slack/Email)', 'Human-in-the-loop approvals', 'Scheduling and cron-based automation'],
                      color: '#ef4444', icon: '⚡'
                    },
                    {
                      title: 'Together they deliver...',
                      items: ['End-to-end SDLC automation', 'PR opened → AI review → Slack notification → Jira update', 'Bug reported → AI diagnosis → code fix → PR → deploy', 'New ticket → AI estimates → assign → implement → test', 'Incident alert → AI root cause → fix → deploy → report', 'Full business process automation with AI intelligence'],
                      color: '#10b981', icon: '🔗'
                    },
                  ].map((card, i) => (
                    <motion.div key={i} style={{ background: '#1e293b', borderRadius: 10, padding: 20, border: `1px solid ${card.color}25` }}
                      whileHover={{ borderColor: card.color + '60' }}>
                      <div style={{ fontSize: '1.3rem', marginBottom: 6 }}>{card.icon}</div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 600, color: card.color, marginBottom: 10 }}>{card.title}</div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {card.items.map((item, j) => (
                          <li key={j} style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: 5, paddingLeft: 14, position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 0, color: card.color }}>-</span>{item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                <h3>Integration Pattern: Claude Code + n8n via MCP</h3>
                <pre className="code-block"><code>{`// Claude Code can connect to n8n via MCP to trigger workflows
// .claude/mcp_servers.json
{
  "servers": {
    "n8n": {
      "command": "npx",
      "args": ["@anthropic/mcp-server-n8n"],
      "env": {
        "N8N_HOST": "https://your-n8n-instance.com",
        "N8N_API_KEY": "your-api-key"
      }
    }
  }
}

// Now Claude Code can:
// "Trigger the deployment workflow on n8n"
// "Create a Jira ticket via n8n for this bug I just fixed"
// "Send a Slack notification via n8n that the refactoring is complete"
// "Run the data migration workflow on n8n and wait for results"`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ── MCP INTEGRATION ── */}
          <section id="mcp-integration">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  MCP Integration Deep Dive
                </h2>
                <p>
                  <strong>Model Context Protocol (MCP)</strong> is the bridge that connects AI coding tools to enterprise services through n8n. n8n supports MCP in both directions:
                </p>

                <MCPBridgeDiagram />

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr><th>Direction</th><th>n8n Node</th><th>What It Does</th><th>Use Case</th></tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>n8n as MCP Server</strong></td>
                        <td>MCP Server Trigger</td>
                        <td>Exposes n8n workflows as MCP tools that any AI client can discover and call</td>
                        <td>Claude Code triggers a deployment workflow, Cursor creates Jira tickets</td>
                      </tr>
                      <tr>
                        <td><strong>n8n as MCP Client</strong></td>
                        <td>MCP Client Tool</td>
                        <td>Connects n8n AI agents to external MCP servers for tool access</td>
                        <td>n8n agent queries a database MCP server, calls a custom company API</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>Exposing n8n Workflows as MCP Tools</h3>
                <pre className="code-block"><code>{`# Example: Expose "Create Jira Ticket" workflow as MCP tool
#
# 1. In n8n, create a workflow:
#    MCP Server Trigger → Jira Node (Create Issue) → Response
#
# 2. The MCP Server Trigger automatically exposes this as a tool:
#    Tool name: "create_jira_ticket"
#    Parameters: { title, description, priority, assignee }
#
# 3. Any MCP client (Claude Code, Cursor) can now:
#    - Discover the tool via MCP protocol
#    - Call it with parameters
#    - Get the result (ticket ID, URL)
#
# This means Claude Code can say:
# "I've fixed the bug. Let me create a Jira ticket for the fix."
# → Calls n8n MCP tool → Jira ticket created automatically`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ── MULTI-AGENT WORKFLOWS ── */}
          <section id="multi-agent">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Multi-Agent Workflows
                </h2>
                <p>
                  n8n supports <strong>multi-agent orchestration</strong> natively. You can build supervisor-worker patterns where a master agent delegates to specialized sub-agents, each with their own tools, memory, and LLM configuration.
                </p>

                <h3>Multi-Agent Patterns</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr><th>Pattern</th><th>How It Works</th><th>Example</th></tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Supervisor → Workers</strong></td>
                        <td>Master agent receives task, delegates to specialized sub-agents via AI Agent Tool nodes</td>
                        <td>Content request → Supervisor → Research Agent + Writing Agent + Review Agent</td>
                      </tr>
                      <tr>
                        <td><strong>Sequential Pipeline</strong></td>
                        <td>Agents execute in sequence, each building on the previous output</td>
                        <td>Extract → Classify → Enrich → Store → Notify</td>
                      </tr>
                      <tr>
                        <td><strong>Parallel Processing</strong></td>
                        <td>Split input and process in parallel with multiple agents, merge results</td>
                        <td>Document → [Summarize | Extract Entities | Classify Sentiment] → Merge</td>
                      </tr>
                      <tr>
                        <td><strong>Human-in-the-Loop</strong></td>
                        <td>Agent processes to a decision point, pauses for human approval, then continues</td>
                        <td>AI drafts email → Slack approval → Send or revise</td>
                      </tr>
                      <tr>
                        <td><strong>Workflow-as-Tool</strong></td>
                        <td>One n8n workflow calls another as a tool, enabling modular composition</td>
                        <td>Main workflow → calls "lookup customer" workflow → uses result in next step</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>n8n + Claude Code Multi-Agent Architecture</h3>
                <pre className="code-block"><code>{`# Enterprise SDLC Automation Pipeline:
#
# Layer 1: n8n Orchestration (Business Logic)
# ├── GitHub Webhook (PR opened)
# ├── n8n AI Agent (classify PR: feature/bugfix/refactor)
# ├── Route to appropriate workflow:
# │   ├── Feature: Estimate → Assign → Track
# │   ├── Bugfix: Prioritize → Alert on-call
# │   └── Refactor: Check coverage → Approve
# │
# Layer 2: Claude Code (Code Intelligence)
# ├── Review code changes for quality
# ├── Check for security vulnerabilities
# ├── Verify test coverage
# ├── Suggest improvements
# │
# Layer 3: n8n Actions (Enterprise Integration)
# ├── Post review to GitHub PR
# ├── Update Jira ticket status
# ├── Send Slack notification to team
# ├── Update project dashboard
# └── Trigger deployment if approved`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ── ENTERPRISE PATTERNS ── */}
          <section id="enterprise-patterns">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏢</span>
                  Enterprise Architecture Patterns
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 24 }}>
                  {[
                    { title: 'AI-Powered DevOps', desc: 'PR opened → Claude Code reviews code → n8n routes review to Slack → team approves → n8n triggers deployment pipeline → monitors health → alerts on issues', color: '#3b82f6', icon: '🔄' },
                    { title: 'Intelligent Ticket Routing', desc: 'Jira ticket created → n8n AI Agent classifies priority/type → auto-assigns to correct team → estimates effort → sends Slack notification with context', color: '#8b5cf6', icon: '🎫' },
                    { title: 'Automated Incident Response', desc: 'Datadog alert → n8n triggers Claude Code diagnosis → identifies root cause in codebase → generates fix PR → posts incident report to Slack', color: '#ef4444', icon: '🚨' },
                    { title: 'Knowledge Base Q&A Bot', desc: 'Slack message → n8n AI Agent with RAG → searches company docs vector store → Claude generates accurate answer → posts in thread', color: '#10b981', icon: '📚' },
                    { title: 'Content Pipeline', desc: 'Brief submitted → n8n research agent gathers data → writing agent drafts content → review agent checks quality → human approves → publishes', color: '#f59e0b', icon: '📝' },
                    { title: 'Data Pipeline + AI', desc: 'Scheduled trigger → n8n ETL extracts data → AI classifies and enriches → stores in data warehouse → generates weekly AI-powered insights report', color: '#06b6d4', icon: '📊' },
                  ].map((p, i) => (
                    <motion.div key={i} style={{ background: '#1e293b', borderRadius: 10, padding: 20, border: `1px solid ${p.color}25` }}
                      whileHover={{ borderColor: p.color + '60', y: -2 }} transition={{ duration: 0.2 }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{p.icon}</div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 600, color: p.color, marginBottom: 8 }}>{p.title}</div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.6 }}>{p.desc}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── 40+ ENTERPRISE EXAMPLES ── */}
          <section id="enterprise-examples">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚀</span>
                  40+ Real Enterprise Automation Examples
                </h2>

                <h3 style={{ color: '#3b82f6', marginTop: 24 }}>DevOps & CI/CD Automation (1-10)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Automation</th><th>Workflow</th><th>Impact</th></tr></thead>
                    <tbody>
                      <tr><td>1</td><td><strong>AI-powered PR review</strong></td><td>GitHub webhook → Claude reviews diff → posts comment → updates Jira</td><td>Review time reduced 70%</td></tr>
                      <tr><td>2</td><td><strong>Auto-fix failing CI</strong></td><td>CI failure webhook → Claude Code diagnoses → pushes fix → re-triggers CI</td><td>90% of lint/type errors auto-fixed</td></tr>
                      <tr><td>3</td><td><strong>Dependency update bot</strong></td><td>Weekly cron → check outdated deps → Claude Code updates → runs tests → creates PR</td><td>Zero manual dependency maintenance</td></tr>
                      <tr><td>4</td><td><strong>Release notes generation</strong></td><td>Tag pushed → fetch commits → AI generates changelog → posts to Slack → updates docs</td><td>Professional release notes in seconds</td></tr>
                      <tr><td>5</td><td><strong>Infrastructure drift detection</strong></td><td>Hourly cron → terraform plan → AI analyzes drift → alerts DevOps team on Slack</td><td>Drift caught within 1 hour, not weeks</td></tr>
                      <tr><td>6</td><td><strong>Deployment approval workflow</strong></td><td>PR merged → AI risk assessment → Slack approval request → deploy on approve</td><td>Safe deployments with AI risk scoring</td></tr>
                      <tr><td>7</td><td><strong>Post-deploy health check</strong></td><td>Deploy complete → health endpoint check → AI analyzes metrics → rollback if degraded</td><td>Automated rollback on degradation</td></tr>
                      <tr><td>8</td><td><strong>Security vulnerability alerting</strong></td><td>Snyk/Dependabot alert → AI assesses severity → creates prioritized Jira tickets</td><td>Immediate triage of security alerts</td></tr>
                      <tr><td>9</td><td><strong>Docker image optimization</strong></td><td>New Dockerfile committed → AI analyzes layers → suggests optimizations → creates PR</td><td>30-60% smaller images automatically</td></tr>
                      <tr><td>10</td><td><strong>Runbook automation</strong></td><td>PagerDuty alert → match to runbook → AI executes remediation steps → reports outcome</td><td>MTTR reduced from hours to minutes</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ color: '#10b981', marginTop: 32 }}>Customer & Support Automation (11-20)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Automation</th><th>Workflow</th><th>Impact</th></tr></thead>
                    <tbody>
                      <tr><td>11</td><td><strong>Intelligent ticket triage</strong></td><td>New ticket → AI classifies (bug/feature/question) → prioritizes → assigns → notifies</td><td>Instant triage, no manual sorting</td></tr>
                      <tr><td>12</td><td><strong>AI support chatbot</strong></td><td>Slack/web message → RAG over docs → Claude generates answer → escalates if unsure</td><td>80% of questions answered instantly</td></tr>
                      <tr><td>13</td><td><strong>Customer sentiment monitoring</strong></td><td>New review/ticket → AI sentiment analysis → alert on negative → auto-respond to positive</td><td>Real-time sentiment tracking</td></tr>
                      <tr><td>14</td><td><strong>Support email auto-responder</strong></td><td>Email received → AI classifies intent → drafts response → human approval → send</td><td>Response time from hours to minutes</td></tr>
                      <tr><td>15</td><td><strong>Feature request aggregation</strong></td><td>Collect requests from multiple channels → AI clusters similar ones → creates roadmap items</td><td>Data-driven product decisions</td></tr>
                      <tr><td>16</td><td><strong>SLA violation predictor</strong></td><td>Monitor open tickets → AI predicts SLA breach risk → escalates preemptively</td><td>SLA violations reduced 60%</td></tr>
                      <tr><td>17</td><td><strong>Multi-language support</strong></td><td>Ticket in any language → AI translates → routes to correct team → translates response back</td><td>Global support without multilingual staff</td></tr>
                      <tr><td>18</td><td><strong>Customer churn prediction</strong></td><td>Weekly: analyze usage data → AI identifies at-risk accounts → triggers retention workflow</td><td>Proactive retention, reduced churn</td></tr>
                      <tr><td>19</td><td><strong>Bug report enrichment</strong></td><td>Bug report → AI extracts repro steps → searches codebase for related code → adds context</td><td>Engineers get enriched bug reports</td></tr>
                      <tr><td>20</td><td><strong>NPS follow-up automation</strong></td><td>NPS survey completed → AI personalizes follow-up based on score and comments → send</td><td>Personalized engagement at scale</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ color: '#8b5cf6', marginTop: 32 }}>Data & Analytics Automation (21-30)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Automation</th><th>Workflow</th><th>Impact</th></tr></thead>
                    <tbody>
                      <tr><td>21</td><td><strong>AI-powered ETL pipeline</strong></td><td>Scheduled extract → AI cleans/transforms → loads to warehouse → generates summary</td><td>Self-healing data pipelines</td></tr>
                      <tr><td>22</td><td><strong>Automated reporting</strong></td><td>Weekly cron → query databases → AI generates insights report → email to stakeholders</td><td>Zero-effort weekly reporting</td></tr>
                      <tr><td>23</td><td><strong>Anomaly detection alerts</strong></td><td>Stream metrics → AI detects anomalies → classifies severity → alerts appropriate team</td><td>Proactive issue detection</td></tr>
                      <tr><td>24</td><td><strong>Data quality monitoring</strong></td><td>Hourly: run data quality checks → AI analyzes failures → creates remediation tasks</td><td>Continuous data quality assurance</td></tr>
                      <tr><td>25</td><td><strong>Competitive intelligence</strong></td><td>Daily: scrape competitor sites → AI analyzes changes → generates briefing → posts to Slack</td><td>Always-on competitive monitoring</td></tr>
                      <tr><td>26</td><td><strong>Document processing pipeline</strong></td><td>Upload PDF/invoice → OCR extraction → AI classification → store structured data → notify</td><td>Automated document handling</td></tr>
                      <tr><td>27</td><td><strong>Log analysis automation</strong></td><td>Error log spike → AI analyzes patterns → identifies root cause → suggests fix → alerts</td><td>Intelligent log monitoring</td></tr>
                      <tr><td>28</td><td><strong>Data catalog enrichment</strong></td><td>New table created → AI generates descriptions, tags, and lineage → updates data catalog</td><td>Self-documenting data warehouse</td></tr>
                      <tr><td>29</td><td><strong>A/B test analysis</strong></td><td>Experiment ends → fetch results → AI performs statistical analysis → generates report</td><td>Instant experiment insights</td></tr>
                      <tr><td>30</td><td><strong>Customer data enrichment</strong></td><td>New lead → enrich from multiple APIs → AI scores and categorizes → routes to sales</td><td>Rich leads delivered instantly</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ color: '#f59e0b', marginTop: 32 }}>HR, Sales & Business Operations (31-42)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Automation</th><th>Workflow</th><th>Impact</th></tr></thead>
                    <tbody>
                      <tr><td>31</td><td><strong>Employee onboarding</strong></td><td>New hire → create accounts (Slack, GitHub, Jira, email) → assign onboarding tasks → schedule meetings</td><td>30-min onboarding vs 2-day manual</td></tr>
                      <tr><td>32</td><td><strong>Employee offboarding</strong></td><td>Termination → revoke all access → backup data → update systems → notify IT/HR</td><td>Zero-gap security on departures</td></tr>
                      <tr><td>33</td><td><strong>AI meeting summarizer</strong></td><td>Meeting ends → transcription → AI generates summary + action items → posts to Slack → creates Jira tickets</td><td>Never miss an action item</td></tr>
                      <tr><td>34</td><td><strong>Invoice processing</strong></td><td>Invoice received → OCR → AI extracts fields → matches to PO → routes for approval → books in accounting</td><td>Touchless invoice processing</td></tr>
                      <tr><td>35</td><td><strong>Contract review assistant</strong></td><td>Contract uploaded → AI analyzes clauses → flags risks → generates summary → notifies legal</td><td>Hours of legal review saved per contract</td></tr>
                      <tr><td>36</td><td><strong>Sales outreach personalization</strong></td><td>New lead → AI researches company → generates personalized email → queues for review → sends</td><td>10x more personalized outreach</td></tr>
                      <tr><td>37</td><td><strong>Expense report automation</strong></td><td>Receipt uploaded → OCR → AI categorizes → checks policy → routes for approval</td><td>Automated expense compliance</td></tr>
                      <tr><td>38</td><td><strong>PTO and scheduling</strong></td><td>PTO request → check coverage → AI suggests alternatives if conflict → approve/deny → update calendar</td><td>Intelligent scheduling</td></tr>
                      <tr><td>39</td><td><strong>Sales forecast automation</strong></td><td>Weekly: pull pipeline data → AI generates forecast with confidence intervals → email to leadership</td><td>Data-driven sales forecasting</td></tr>
                      <tr><td>40</td><td><strong>Compliance monitoring</strong></td><td>Continuous: monitor systems for compliance violations → AI classifies severity → auto-remediate or escalate</td><td>Real-time compliance assurance</td></tr>
                      <tr><td>41</td><td><strong>Social media management</strong></td><td>Content calendar trigger → AI generates posts → human review → schedule across platforms → track engagement</td><td>Consistent brand presence, less effort</td></tr>
                      <tr><td>42</td><td><strong>Vendor management</strong></td><td>Contract renewal approaching → AI reviews usage/performance → generates renegotiation brief → alerts procurement</td><td>Proactive vendor optimization</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── CASE STUDIES ── */}
          <section id="case-studies">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Real Enterprise Case Studies
                </h2>

                <div style={{ display: 'grid', gap: 20, marginBottom: 24 }}>
                  {[
                    { company: 'Delivery Hero', industry: 'Food Delivery / Tech', challenge: 'Manual IT account recovery causing extended employee lockouts, slow provisioning', solution: 'n8n workflow automating account recovery, provisioning, and access control', result: 'Lockout time: 35 → 20 min. 200 hours saved per month from a single workflow', color: '#ef4444' },
                    { company: 'StepStone', industry: 'Job Marketplace', challenge: 'Connecting marketplace data sources took 2 weeks per integration', solution: 'n8n workflows for API connection and data transformation', result: 'Integration time: 2 weeks → 2 hours (25x faster). 200+ mission-critical processes on n8n', color: '#3b82f6' },
                    { company: 'Vodafone', industry: 'Telecom', challenge: 'Manual security threat intelligence processing — slow and expensive', solution: 'Automated security threat intelligence workflows with n8n', result: 'Eliminated GBP 2.2 million in annual operational costs. Threat response: hours → minutes', color: '#10b981' },
                  ].map((cs, i) => (
                    <div key={i} style={{ background: '#1e293b', borderRadius: 12, padding: 24, border: `1px solid ${cs.color}30` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <div style={{ fontSize: '1.1rem', fontWeight: 700, color: cs.color }}>{cs.company}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b', background: '#0f172a', padding: '4px 10px', borderRadius: 20 }}>{cs.industry}</div>
                      </div>
                      <div style={{ display: 'grid', gap: 8 }}>
                        <div><span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#94a3b8' }}>Challenge: </span><span style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>{cs.challenge}</span></div>
                        <div><span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#94a3b8' }}>Solution: </span><span style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>{cs.solution}</span></div>
                        <div><span style={{ fontSize: '0.78rem', fontWeight: 600, color: cs.color }}>Result: </span><span style={{ fontSize: '0.82rem', color: '#e2e8f0', fontWeight: 500 }}>{cs.result}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── SETUP GUIDE ── */}
          <section id="setup-guide">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Setup Guide
                </h2>

                <h3>Self-Hosted Installation (Docker)</h3>
                <pre className="code-block"><code>{`# Quick start with Docker
docker run -it --rm --name n8n \\
  -p 5678:5678 \\
  -v n8n_data:/home/node/.n8n \\
  n8nio/n8n

# Production setup with Docker Compose
# docker-compose.yml
version: '3'
services:
  n8n:
    image: n8nio/n8n
    restart: always
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=\${N8N_PASSWORD}
      - DB_TYPE=postgresdb
      - DB_POSTGRESDB_HOST=postgres
      - DB_POSTGRESDB_DATABASE=n8n
    volumes:
      - n8n_data:/home/node/.n8n
    depends_on:
      - postgres

  postgres:
    image: postgres:16
    restart: always
    environment:
      - POSTGRES_DB=n8n
      - POSTGRES_PASSWORD=\${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  n8n_data:
  postgres_data:`}</code></pre>

                <h3>Connecting Claude as AI Provider</h3>
                <pre className="code-block"><code>{`# In n8n UI:
# 1. Go to Credentials → New Credential → Anthropic
# 2. Enter your Anthropic API key
# 3. Create a workflow:
#    Webhook Trigger → AI Agent Node → Slack Node
# 4. In AI Agent Node:
#    - Model: Anthropic Chat Model (claude-sonnet-4-20250514)
#    - Tools: HTTP Request, Code, Calculator
#    - Memory: PostgreSQL (for persistent conversations)
# 5. Activate the workflow`}</code></pre>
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
                    <thead>
                      <tr><th>Plan</th><th>Price</th><th>Executions</th><th>Key Features</th><th>Best For</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Community (Self-Hosted)</strong></td><td style={{ color: '#10b981' }}>Free</td><td>Unlimited</td><td>Full platform, all nodes, AI agents</td><td>Developers, small teams, POCs</td></tr>
                      <tr><td><strong>Starter (Cloud)</strong></td><td>EUR 24/mo</td><td>2,500/mo</td><td>Cloud-hosted, basic support</td><td>Small businesses, simple automations</td></tr>
                      <tr><td><strong>Pro (Cloud)</strong></td><td>EUR 60/mo</td><td>10,000/mo</td><td>Team collaboration, advanced features</td><td>Growing teams, moderate workloads</td></tr>
                      <tr><td><strong>Business</strong></td><td>EUR 800/mo</td><td>40,000/mo</td><td>SSO/SAML, Git, multi-env, audit logs</td><td>Enterprise teams, compliance needs</td></tr>
                      <tr><td><strong>Enterprise</strong></td><td>Custom</td><td>Unlimited</td><td>Dedicated support, SLA, custom integrations</td><td>Large organizations</td></tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Key Pricing Advantage</strong>
                    Unlike Zapier (which charges per task/step), n8n charges per <strong>workflow execution</strong> — regardless of how many nodes/steps are in the workflow. A 50-step AI workflow counts as 1 execution. Self-hosted Community edition is genuinely free with unlimited executions.
                  </div>
                </div>

                <h3>Total Cost of Ownership</h3>
                <BarChart
                  title="Monthly cost comparison: n8n vs alternatives (50,000 executions)"
                  maxValue={3000}
                  unit="$"
                  data={[
                    { label: 'n8n Self-Hosted', value: 150, color: '#10b981' },
                    { label: 'n8n Cloud Business', value: 800, color: '#3b82f6' },
                    { label: 'Zapier Business', value: 2500, color: '#f59e0b' },
                    { label: 'Make Enterprise', value: 1800, color: '#8b5cf6' },
                  ]}
                />
              </div>
            </AnimatedSection>
          </section>

          {/* ── COMPARISON ── */}
          <section id="comparison">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Automation Platform Comparison
                </h2>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead>
                      <tr><th>Feature</th><th>n8n</th><th>Zapier</th><th>Make (Integromat)</th><th>LangChain</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Type</strong></td><td>Workflow + AI platform</td><td>Workflow automation</td><td>Workflow automation</td><td>AI framework (code)</td></tr>
                      <tr><td><strong>Open Source</strong></td><td style={{ color: '#10b981' }}>Yes (fair-code)</td><td>No</td><td>No</td><td style={{ color: '#10b981' }}>Yes</td></tr>
                      <tr><td><strong>Self-Hostable</strong></td><td style={{ color: '#10b981' }}>Yes, free</td><td>No</td><td>No</td><td>N/A (library)</td></tr>
                      <tr><td><strong>AI Agents</strong></td><td style={{ color: '#10b981' }}>Native (LangChain-based)</td><td>Limited</td><td>Limited AI nodes</td><td style={{ color: '#10b981' }}>Core feature</td></tr>
                      <tr><td><strong>RAG Support</strong></td><td style={{ color: '#10b981' }}>Full pipeline (vector stores, embeddings)</td><td>No</td><td>No</td><td style={{ color: '#10b981' }}>Full</td></tr>
                      <tr><td><strong>MCP Support</strong></td><td style={{ color: '#10b981' }}>Server + Client</td><td>No</td><td>No</td><td>Via libraries</td></tr>
                      <tr><td><strong>Visual Builder</strong></td><td style={{ color: '#10b981' }}>Yes</td><td>Yes</td><td>Yes</td><td>No (code only)</td></tr>
                      <tr><td><strong>Custom Code</strong></td><td style={{ color: '#10b981' }}>JS + Python nodes</td><td>Limited</td><td>Limited</td><td style={{ color: '#10b981' }}>Full</td></tr>
                      <tr><td><strong>Integrations</strong></td><td>400+</td><td>7,000+</td><td>1,500+</td><td>LLM providers</td></tr>
                      <tr><td><strong>Pricing Model</strong></td><td>Per workflow execution</td><td>Per task (step)</td><td>Per operation</td><td>Free (API costs)</td></tr>
                      <tr><td><strong>Best For</strong></td><td>AI + automation for technical teams</td><td>Simple automation for non-technical users</td><td>Complex automation, affordable</td><td>Custom AI applications (code)</td></tr>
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
                    { title: 'Start Simple, Add AI Gradually', items: ['Build the workflow without AI first', 'Add AI nodes where human judgment was needed', 'Measure improvement before adding more AI', 'Not everything needs an AI agent — use chains for simple tasks'], color: '#3b82f6' },
                    { title: 'Cost Control', items: ['Pre-filter data before sending to LLMs', 'Use cheaper models (Haiku) for classification', 'Cache AI responses to avoid duplicate calls', 'Monitor token usage per workflow execution'], color: '#f59e0b' },
                    { title: 'Reliability', items: ['Always add error handling nodes', 'Use human-in-the-loop for critical decisions', 'Set up retry logic for external API calls', 'Monitor workflow execution health in real-time'], color: '#10b981' },
                    { title: 'Security', items: ['Self-host for sensitive data workflows', 'Use credential management for all API keys', 'Enable audit logging for compliance', 'Separate dev/staging/prod workflow environments'], color: '#ef4444' },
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
                    { title: 'n8n Resources', items: ['n8n Official Documentation', 'n8n AI Platform Guide', 'n8n Community Forum', 'n8n GitHub Repository (174K+ stars)'], color: '#ef4444' },
                    { title: 'AI Integration Guides', items: ['n8n + Anthropic Claude setup', 'Building RAG pipelines in n8n', 'Multi-agent orchestration patterns', 'MCP Server/Client configuration'], color: '#3b82f6' },
                    { title: 'Enterprise Case Studies', items: ['Delivery Hero: 200 hrs/mo saved', 'StepStone: 25x faster integrations', 'Vodafone: GBP 2.2M cost reduction', 'Enterprise deployment best practices'], color: '#10b981' },
                    { title: 'Related in This Book', items: ['Claude Code Enterprise (Problem #95)', 'AI Agent Orchestration (Problem #18)', 'CI/CD Pipeline Design (Problem #19)', 'Notification System (Problem #43)'], color: '#f59e0b' },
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
              </div>
            </AnimatedSection>
          </section>
        </main>
      </div>
    </div>
  );
}

export default AIToolsOrchestration;
