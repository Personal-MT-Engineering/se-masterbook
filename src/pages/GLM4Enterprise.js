import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'what-is-glm', label: 'What is GLM-4.7' },
  { id: 'architecture', label: 'MoE Architecture' },
  { id: 'thinking', label: 'Preserved Thinking' },
  { id: 'tool-use', label: 'Tool Use & Agents' },
  { id: 'codegeex', label: 'CodeGeeX & AutoGLM' },
  { id: 'benchmarks', label: 'Benchmarks' },
  { id: 'model-family', label: 'GLM Model Family' },
  { id: 'enterprise-setup', label: 'Enterprise Setup' },
  { id: 'enterprise-examples', label: '50+ Enterprise Examples' },
  { id: 'productivity', label: 'Productivity & ROI' },
  { id: 'pricing', label: 'Pricing & Cost' },
  { id: 'comparison', label: 'Model Comparison' },
  { id: 'best-practices', label: 'Best Practices' },
  { id: 'references', label: 'References' },
];

function BarChart({ data, title, maxValue, unit = '', color = '#10b981' }) {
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

// ─── Preserved Thinking Diagram ───
function ThinkingDiagram() {
  const [hovered, setHovered] = useState(null);

  const steps = [
    { id: 'user', label: 'User Prompt', sub: 'Turn 1', x: 30, y: 30, w: 115, h: 50, color: '#3b82f6' },
    { id: 'think1', label: 'Think', sub: 'Reasoning', x: 175, y: 30, w: 90, h: 50, color: '#f59e0b' },
    { id: 'tool1', label: 'Tool Call', sub: 'File Read', x: 295, y: 30, w: 100, h: 50, color: '#10b981' },
    { id: 'think2', label: 'Think', sub: 'Analyze Result', x: 425, y: 30, w: 100, h: 50, color: '#f59e0b' },
    { id: 'tool2', label: 'Tool Call', sub: 'Code Edit', x: 555, y: 30, w: 100, h: 50, color: '#10b981' },
    { id: 'resp1', label: 'Response', sub: 'Turn 1 Done', x: 685, y: 30, w: 100, h: 50, color: '#8b5cf6' },
    // Turn 2
    { id: 'user2', label: 'User Follow-up', sub: 'Turn 2', x: 30, y: 130, w: 115, h: 50, color: '#3b82f6' },
    { id: 'think3', label: 'Think', sub: 'Prior Context!', x: 175, y: 130, w: 105, h: 50, color: '#ef4444' },
    { id: 'tool3', label: 'Tool Call', sub: 'Run Tests', x: 310, y: 130, w: 100, h: 50, color: '#10b981' },
    { id: 'think4', label: 'Think', sub: 'Fix Errors', x: 440, y: 130, w: 100, h: 50, color: '#f59e0b' },
    { id: 'resp2', label: 'Response', sub: 'Turn 2 Done', x: 570, y: 130, w: 100, h: 50, color: '#8b5cf6' },
  ];

  const arrows = [
    { from: 'user', to: 'think1' }, { from: 'think1', to: 'tool1' },
    { from: 'tool1', to: 'think2' }, { from: 'think2', to: 'tool2' },
    { from: 'tool2', to: 'resp1' },
    { from: 'user2', to: 'think3' }, { from: 'think3', to: 'tool3' },
    { from: 'tool3', to: 'think4' }, { from: 'think4', to: 'resp2' },
    // Preserved thinking arrow
    { from: 'think2', to: 'think3', dashed: true, cross: true },
  ];

  const getCenter = (id) => {
    const s = steps.find(n => n.id === id);
    return { x: s.x + s.w / 2, y: s.y + s.h / 2 };
  };

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">GLM-4.7 Preserved Thinking: Reasoning Persists Across Turns</div>
      <svg viewBox="0 0 820 210" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <marker id="th-arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="th-arr-hl" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
          </marker>
        </defs>

        {/* Turn labels */}
        <text x="15" y="18" fill="#475569" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">TURN 1</text>
        <text x="15" y="118" fill="#475569" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">TURN 2</text>
        <line x1="15" y1="100" x2="805" y2="100" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

        {arrows.map((a, i) => {
          const f = getCenter(a.from), t = getCenter(a.to);
          const hl = hovered === a.from || hovered === a.to;
          const isCross = a.cross;
          return (
            <motion.line key={i}
              x1={f.x} y1={f.y} x2={t.x} y2={t.y}
              stroke={isCross ? '#ef4444' : hl ? '#3b82f6' : '#334155'}
              strokeWidth={isCross ? 2.5 : hl ? 2 : 1.5}
              strokeDasharray={a.dashed ? '6 4' : 'none'}
              markerEnd={isCross ? 'url(#th-arr-hl)' : 'url(#th-arr)'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
            />
          );
        })}

        {steps.map((s, i) => {
          const isH = hovered === s.id;
          return (
            <motion.g key={s.id} onMouseEnter={() => setHovered(s.id)} onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}>
              <rect x={s.x} y={s.y} width={s.w} height={s.h} rx="7"
                fill={isH ? s.color + '25' : '#0f172a'}
                stroke={isH ? s.color : '#334155'} strokeWidth={isH ? 2.5 : 1.5} />
              <text x={s.x + s.w / 2} y={s.y + s.h / 2 - 6} textAnchor="middle"
                fill={isH ? s.color : '#e2e8f0'} fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
                {s.label}
              </text>
              <text x={s.x + s.w / 2} y={s.y + s.h / 2 + 9} textAnchor="middle"
                fill="#64748b" fontSize="8" fontFamily="Inter, sans-serif">
                {s.sub}
              </text>
            </motion.g>
          );
        })}

        {/* Legend */}
        <line x1="630" y1="195" x2="660" y2="195" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="6 4" />
        <text x="668" y="199" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Preserved Thinking (context carried across turns)</text>
      </svg>
    </div>
  );
}

// ─── Agentic Loop Diagram ───
function AgenticLoopDiagram() {
  const [hovered, setHovered] = useState(null);

  const nodes = [
    { id: 'prompt', label: 'User Task', sub: 'Natural Language', x: 50, y: 90, w: 120, h: 50, color: '#3b82f6' },
    { id: 'think', label: 'Interleaved Think', sub: 'Reason Before Act', x: 220, y: 30, w: 140, h: 50, color: '#f59e0b' },
    { id: 'decide', label: 'Tool Selection', sub: 'Which Tool Next?', x: 420, y: 30, w: 130, h: 50, color: '#8b5cf6' },
    { id: 'execute', label: 'Execute Tool', sub: 'File/Bash/Web/Code', x: 600, y: 30, w: 130, h: 50, color: '#10b981' },
    { id: 'observe', label: 'Observe Result', sub: 'Parse Output', x: 600, y: 140, w: 130, h: 50, color: '#06b6d4' },
    { id: 'rethink', label: 'Think Again', sub: 'Next Step?', x: 420, y: 140, w: 130, h: 50, color: '#f59e0b' },
    { id: 'done', label: 'Final Response', sub: 'Deliver Result', x: 220, y: 140, w: 140, h: 50, color: '#ec4899' },
  ];

  const arrows = [
    { from: 'prompt', to: 'think' },
    { from: 'think', to: 'decide' },
    { from: 'decide', to: 'execute' },
    { from: 'execute', to: 'observe' },
    { from: 'observe', to: 'rethink' },
    { from: 'rethink', to: 'decide', dashed: true },
    { from: 'rethink', to: 'done' },
  ];

  const getCenter = (id) => {
    const n = nodes.find(n => n.id === id);
    return { x: n.x + n.w / 2, y: n.y + n.h / 2 };
  };

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">GLM-4.7 Agentic Loop with Interleaved Thinking</div>
      <svg viewBox="0 0 780 220" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <marker id="al-arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="al-arr-hl" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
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
              markerEnd={hl ? 'url(#al-arr-hl)' : 'url(#al-arr)'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            />
          );
        })}

        {nodes.map((n, i) => {
          const isH = hovered === n.id;
          return (
            <motion.g key={n.id} onMouseEnter={() => setHovered(n.id)} onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}>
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

        {/* Loop label */}
        <text x="490" y="106" textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">LOOP</text>
      </svg>
    </div>
  );
}

function GLM4Enterprise() {
  const [activeSection, setActiveSection] = useState('summary');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); }); },
      { rootMargin: '-100px 0px -60% 0px' }
    );
    tocItems.forEach((item) => { const el = document.getElementById(item.id); if (el) observer.observe(el); });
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
            <h1 className="problem-detail__title">GLM-4.7: Agentic Coding with Preserved Thinking</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 85 min read</span>
              <span className="problem-detail__meta-item">🏢 Zhipu AI (Z.ai), Open-Source, Enterprise</span>
              <span className="problem-detail__meta-item">🤖 AI Productivity</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">AI Model</span>
              <span className="tag tag--distributed">Agentic Coding</span>
              <span className="tag tag--cloud">Open-Source</span>
              <span className="tag tag--scalability">Tool Use</span>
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
                    <span className="summary-box__item-value">GLM-4.7 is Z.ai's open-source MoE model (355B total, 32B active) designed for agentic coding, tool use, and complex reasoning with 200K context</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Unique</span>
                    <span className="summary-box__item-value">Preserved Thinking — reasoning persists across multi-turn conversations, preventing information loss in long coding sessions</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Performance</span>
                    <span className="summary-box__item-value">Beats Claude Sonnet 4.5 on LiveCodeBench (+21pts), AIME (+9pts), BrowseComp (+28pts). Competitive with GPT-5 on reasoning</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Cost</span>
                    <span className="summary-box__item-value">$0.60/M input, $2.20/M output. Free tier available (GLM-4.7-Flash). MIT license — fully open-source</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── WHAT IS GLM ── */}
          <section id="what-is-glm">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧪</span>
                  What is GLM-4.7?
                </h2>
                <p>
                  <strong>GLM-4.7</strong> is a frontier-class large language model developed by <strong>Zhipu AI</strong> (internationally rebranded as <strong>Z.ai</strong>), released on <strong>December 22, 2025</strong>. Zhipu AI was founded in 2019 at Tsinghua University by professors Tang Jie and Li Juanzi, backed by Alibaba, Tencent, and Saudi Aramco's Prosperity7. In January 2026, Z.ai became the <strong>first major Chinese LLM company to IPO</strong> on the Hong Kong Stock Exchange (HKEX: 2513).
                </p>
                <p>
                  GLM-4.7 is specifically optimized for <strong>agentic coding, tool use, and complex reasoning</strong> in real-world development environments. Its killer feature is <strong>Preserved Thinking</strong> — reasoning blocks persist across multi-turn conversations, ensuring the model never loses context in long coding sessions. Combined with native function calling, web browsing (BrowseComp: 52.0% vs Claude's 24.1%), and full MIT open-source licensing, GLM-4.7 represents one of the strongest open-source coding models available.
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Spec</th><th>Value</th><th>Significance</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Architecture</strong></td><td>Mixture-of-Experts (MoE)</td><td>Frontier intelligence at efficient inference cost</td></tr>
                      <tr><td><strong>Total Parameters</strong></td><td>~355 Billion</td><td>Deep knowledge across domains</td></tr>
                      <tr><td><strong>Active Parameters</strong></td><td>~32 Billion per token</td><td>Cost-efficient inference — only fraction activated</td></tr>
                      <tr><td><strong>Context Window (Input)</strong></td><td>200,000 tokens</td><td>Entire codebases, documentation in a single prompt</td></tr>
                      <tr><td><strong>Max Output</strong></td><td>128,000 tokens</td><td>Generate full applications in a single response</td></tr>
                      <tr><td><strong>License</strong></td><td>MIT (fully open)</td><td>Free commercial use, modification, redistribution</td></tr>
                      <tr><td><strong>Inference Speed</strong></td><td>1,500+ tokens/sec (Cerebras)</td><td>20x faster than Claude Sonnet 4.5 on specialized hardware</td></tr>
                      <tr><td><strong>Free Tier</strong></td><td>GLM-4.7-Flash</td><td>Completely free API — all features included</td></tr>
                      <tr><td><strong>IPO Status</strong></td><td>HKEX: 2513 (Jan 2026)</td><td>First Chinese LLM company publicly traded — enterprise stability</td></tr>
                      <tr><td><strong>Tool Use Score</strong></td><td>tau2-Bench: 87.4%</td><td>Surpasses Claude Sonnet 4.5 (87.2%) on real-world tool tasks</td></tr>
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
                  MoE Architecture
                </h2>
                <p>
                  GLM-4.7 uses a <strong>Mixture-of-Experts (MoE)</strong> Transformer architecture — the same approach used by DeepSeek-V3 and Mixtral. Only ~32 billion of the 355 billion total parameters activate per token, delivering frontier-class intelligence at a fraction of the compute cost of dense models.
                </p>

                <div className="diagram-container">
                  <div className="diagram-container__title">GLM-4.7 MoE Architecture: 355B Total, 32B Active</div>
                  <svg viewBox="0 0 760 240" style={{ width: '100%', height: 'auto' }}>
                    <rect x="30" y="80" width="100" height="60" rx="8" fill="#3b82f615" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="80" y="107" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">Input</text>
                    <text x="80" y="123" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">200K context</text>

                    <line x1="130" y1="110" x2="175" y2="110" stroke="#475569" strokeWidth="1.5" markerEnd="url(#gl-arr)" />

                    <rect x="175" y="70" width="110" height="80" rx="8" fill="#f59e0b15" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="230" y="100" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">Gating</text>
                    <text x="230" y="115" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">Router</text>
                    <text x="230" y="133" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="Inter, sans-serif">Select top-K experts</text>

                    <line x1="285" y1="110" x2="330" y2="110" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#gl-arr-hl)" />

                    {/* Expert blocks */}
                    {[0, 1, 2, 3, 4].map((row) => (
                      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((col) => {
                        const x = 335 + col * 24;
                        const y = 40 + row * 28;
                        const isActive = (row === 0 && col < 2) || (row === 1 && col === 4) || (row === 2 && col === 7) || (row === 3 && col === 1) || (row === 4 && col === 9);
                        return (
                          <rect key={`${row}-${col}`} x={x} y={y} width="18" height="20" rx="3"
                            fill={isActive ? '#10b98130' : '#0f172a'}
                            stroke={isActive ? '#10b981' : '#1e293b'}
                            strokeWidth={isActive ? 1.5 : 0.8} />
                        );
                      })
                    ))}
                    <text x="455" y="28" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">Expert Pool (355B total)</text>
                    <text x="455" y="210" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="Inter, sans-serif">Active experts (green) = 32B params</text>

                    <line x1="580" y1="110" x2="615" y2="110" stroke="#475569" strokeWidth="1.5" markerEnd="url(#gl-arr)" />

                    <rect x="615" y="80" width="110" height="60" rx="8" fill="#8b5cf615" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="670" y="107" textAnchor="middle" fill="#8b5cf6" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">Output</text>
                    <text x="670" y="123" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">128K max</text>

                    <defs>
                      <marker id="gl-arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569" /></marker>
                      <marker id="gl-arr-hl" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#f59e0b" /></marker>
                    </defs>
                  </svg>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── PRESERVED THINKING ── */}
          <section id="thinking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Preserved Thinking: GLM-4.7's Killer Feature
                </h2>
                <p>
                  Most AI models reason once per response. GLM-4.7 introduces <strong>three layers of thinking</strong> that fundamentally change how long coding sessions work:
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Thinking Feature</th><th>How It Works</th><th>Why It Matters for Coding</th></tr></thead>
                    <tbody>
                      <tr>
                        <td><strong>Interleaved Thinking</strong></td>
                        <td>Model reasons before every response AND every tool call — not just once at the start</td>
                        <td>Every file read, code edit, and bash command is preceded by deliberate reasoning</td>
                      </tr>
                      <tr>
                        <td><strong>Preserved Thinking</strong></td>
                        <td>Reasoning blocks persist across multi-turn conversations — turn 2 remembers turn 1's reasoning chain</td>
                        <td>Long refactoring sessions never lose context — the model remembers WHY it made earlier decisions</td>
                      </tr>
                      <tr>
                        <td><strong>Turn-level Control</strong></td>
                        <td>Per-turn toggle to enable/disable thinking — fast for simple queries, deep for complex ones</td>
                        <td>Quick file reads don't waste tokens on thinking; complex debugging gets full reasoning</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <ThinkingDiagram />

                <div className="note note--warning">
                  <span className="note__icon">🔑</span>
                  <div className="note__content">
                    <strong>Why This Matters</strong>
                    Other models often "forget" their reasoning between turns. If you're in turn 5 of a complex refactoring, Claude or GPT might repeat work or contradict earlier decisions. GLM-4.7's Preserved Thinking ensures the model's reasoning chain is <strong>cumulative</strong> — each turn builds on the reasoning from previous turns. This is especially critical for multi-file, multi-step coding tasks.
                  </div>
                </div>

                <pre className="code-block"><code>{`# Enable Preserved Thinking with SGLang:
python -m sglang.launch_server \\
  --model-path zai-org/GLM-4.7 \\
  --reasoning-parser glm47 \\
  --chat-template-kwargs '{"enable_thinking": true, "clear_thinking": false}'

# Turn-level control in API calls:
{
  "model": "glm-4.7",
  "messages": [...],
  "extra_body": {
    "enable_thinking": true,    // Enable for this turn
    "clear_thinking": false     // Preserve reasoning from prior turns
  }
}`}</code></pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ── TOOL USE & AGENTS ── */}
          <section id="tool-use">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  Tool Use & Agent Capabilities
                </h2>
                <p>
                  GLM-4.7 excels at <strong>agentic tool use</strong> — it can autonomously decide which tools to call, in what order, and how to interpret the results. Its tau2-Bench score of <strong>87.4%</strong> surpasses Claude Sonnet 4.5 (87.2%), making it one of the most reliable models for real-world tool execution.
                </p>

                <AgenticLoopDiagram />

                <h3>Agent Framework Compatibility</h3>
                <p>
                  GLM-4.7 is tested and compatible with major agentic coding frameworks. Z.ai validated it on 100 real programming tasks using a Claude Code-based environment with clear gains in task completion rates.
                </p>

                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Framework</th><th>Integration</th><th>Use Case</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Claude Code</strong></td><td>Drop-in model replacement via OpenAI-compatible API</td><td>Full agentic coding — read, write, edit, bash, git</td></tr>
                      <tr><td><strong>Kilo Code</strong></td><td>Native support</td><td>VS Code extension agentic coding</td></tr>
                      <tr><td><strong>Cline</strong></td><td>Native support</td><td>Autonomous coding agent in VS Code</td></tr>
                      <tr><td><strong>Roo Code</strong></td><td>Native support</td><td>AI pair programming agent</td></tr>
                      <tr><td><strong>Custom Pipelines</strong></td><td>OpenAI-compatible API + function calling</td><td>Enterprise-specific agentic workflows</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>Web Browsing Capabilities</h3>
                <div className="note note--info">
                  <span className="note__icon">🌐</span>
                  <div className="note__content">
                    <strong>Industry-Leading Web Browsing</strong>
                    GLM-4.7 scores <strong>52.0% on BrowseComp</strong> (vs Claude Sonnet 4.5 at 24.1%) — more than double Claude's web browsing capability. With context management enabled, it reaches <strong>67.5%</strong>. This makes it the strongest model for tasks requiring real-time web research, documentation lookup, and information retrieval.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── CODEGEEX & AUTOGLM ── */}
          <section id="codegeex">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⌨️</span>
                  CodeGeeX & AutoGLM
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16, marginBottom: 24 }}>
                  <motion.div style={{ background: '#1e293b', borderRadius: 10, padding: 20, border: '1px solid #3b82f625' }}
                    whileHover={{ borderColor: '#3b82f660' }}>
                    <div style={{ fontSize: '1.3rem', marginBottom: 6 }}>💻</div>
                    <div style={{ fontSize: '1rem', fontWeight: 600, color: '#3b82f6', marginBottom: 10 }}>CodeGeeX — AI Coding Assistant</div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {['IDE extension for VS Code and JetBrains', 'Inline code completion powered by GLM models', 'Code generation, explanation, and refactoring', 'AIPC version developed with Intel for on-device inference', 'Multi-language support across 20+ programming languages', 'Free to use for individual developers'].map((item, j) => (
                        <li key={j} style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 5, paddingLeft: 14, position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, color: '#3b82f6' }}>-</span>{item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div style={{ background: '#1e293b', borderRadius: 10, padding: 20, border: '1px solid #10b98125' }}
                    whileHover={{ borderColor: '#10b98160' }}>
                    <div style={{ fontSize: '1.3rem', marginBottom: 6 }}>📱</div>
                    <div style={{ fontSize: '1rem', fontWeight: 600, color: '#10b981', marginBottom: 10 }}>AutoGLM — Autonomous Device Agent</div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {['Phone/web automation via natural language commands', 'AutoGLM-Phone-9B: open-source mobile agent model', 'Screen perception using vision-language models', 'ADB-based device control for Android automation', 'Multi-step, multi-app task chain execution', 'Published as academic paper (arXiv 2411.00820)'].map((item, j) => (
                        <li key={j} style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 5, paddingLeft: 14, position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, color: '#10b981' }}>-</span>{item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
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

                <h3>Coding Benchmarks</h3>
                <BarChart title="LiveCodeBench v6 — Real-World Coding" maxValue={92} unit="%"
                  data={[
                    { label: 'Gemini 3.0 Pro', value: 90.7, color: '#06b6d4' },
                    { label: 'GPT-5-High', value: 87.0, color: '#3b82f6' },
                    { label: 'GLM-4.7', value: 84.9, color: '#10b981' },
                    { label: 'DeepSeek-V3.2', value: 83.3, color: '#8b5cf6' },
                    { label: 'Kimi K2 Thinking', value: 83.1, color: '#f59e0b' },
                    { label: 'Claude Sonnet 4.5', value: 64.0, color: '#ec4899' },
                  ]}
                />

                <BarChart title="SWE-Bench Verified — Real GitHub Issue Resolution" maxValue={80} unit="%"
                  data={[
                    { label: 'Claude Sonnet 4.5', value: 77.2, color: '#ec4899' },
                    { label: 'Gemini 3.0 Pro', value: 76.2, color: '#06b6d4' },
                    { label: 'GPT-5-High', value: 74.9, color: '#3b82f6' },
                    { label: 'GLM-4.7', value: 73.8, color: '#10b981' },
                    { label: 'DeepSeek-V3.2', value: 73.1, color: '#8b5cf6' },
                    { label: 'Kimi K2 Thinking', value: 71.3, color: '#f59e0b' },
                  ]}
                />

                <BarChart title="AIME 2025 — Mathematical Reasoning" maxValue={100} unit=""
                  data={[
                    { label: 'GLM-4.7', value: 95.7, color: '#10b981' },
                    { label: 'Gemini 3.0 Pro', value: 95.0, color: '#06b6d4' },
                    { label: 'GPT-5-High', value: 94.6, color: '#3b82f6' },
                    { label: 'Kimi K2 Thinking', value: 94.5, color: '#f59e0b' },
                    { label: 'DeepSeek-V3.2', value: 93.1, color: '#8b5cf6' },
                    { label: 'Claude Sonnet 4.5', value: 87.0, color: '#ec4899' },
                  ]}
                />

                <BarChart title="BrowseComp — Web Browsing Capability" maxValue={60} unit="%"
                  data={[
                    { label: 'GPT-5-High', value: 54.9, color: '#3b82f6' },
                    { label: 'GLM-4.7', value: 52.0, color: '#10b981' },
                    { label: 'DeepSeek-V3.2', value: 51.4, color: '#8b5cf6' },
                    { label: 'Claude Sonnet 4.5', value: 24.1, color: '#ec4899' },
                  ]}
                />

                <BarChart title="tau2-Bench — Real-World Tool Use" maxValue={92} unit="%"
                  data={[
                    { label: 'Gemini 3.0 Pro', value: 90.7, color: '#06b6d4' },
                    { label: 'GLM-4.7', value: 87.4, color: '#10b981' },
                    { label: 'Claude Sonnet 4.5', value: 87.2, color: '#ec4899' },
                    { label: 'DeepSeek-V3.2', value: 85.3, color: '#8b5cf6' },
                    { label: 'GPT-5-High', value: 82.4, color: '#3b82f6' },
                    { label: 'Kimi K2 Thinking', value: 74.3, color: '#f59e0b' },
                  ]}
                />
              </div>
            </AnimatedSection>
          </section>

          {/* ── MODEL FAMILY ── */}
          <section id="model-family">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗂️</span>
                  GLM Model Family
                </h2>

                <h3>Current Generation (GLM-4.7)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Model</th><th>Params</th><th>Active</th><th>Context</th><th>Cost (Input/Output per 1M)</th><th>Focus</th></tr></thead>
                    <tbody>
                      <tr><td><strong>GLM-4.7</strong></td><td>355B</td><td>32B</td><td>200K</td><td>$0.60 / $2.20</td><td>Flagship coding + reasoning</td></tr>
                      <tr><td><strong>GLM-4.7-FlashX</strong></td><td>—</td><td>—</td><td>200K</td><td>$0.07 / $0.40</td><td>Lightweight, affordable</td></tr>
                      <tr><td><strong>GLM-4.7-Flash</strong></td><td>30B</td><td>~3B</td><td>200K</td><td style={{ color: '#10b981' }}>FREE</td><td>Local deployment, zero cost</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>Vision Models (GLM-V)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Model</th><th>Cost</th><th>Capabilities</th></tr></thead>
                    <tbody>
                      <tr><td><strong>GLM-4.6V</strong></td><td>$0.30 / $0.90</td><td>Flagship multimodal — images, video, charts, GUI understanding</td></tr>
                      <tr><td><strong>GLM-4.1V-Thinking</strong></td><td>—</td><td>Chain-of-thought reasoning over visual inputs</td></tr>
                      <tr><td><strong>GLM-4.6V-Flash</strong></td><td style={{ color: '#10b981' }}>FREE</td><td>Free multimodal — all vision features</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>Next Generation (GLM-5 — Feb 2026)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Model</th><th>Params</th><th>Active</th><th>Cost</th><th>Notable</th></tr></thead>
                    <tbody>
                      <tr><td><strong>GLM-5</strong></td><td>744B</td><td>44B</td><td>$1.00 / $3.20</td><td>Trained entirely on Huawei Ascend chips (zero NVIDIA GPUs)</td></tr>
                      <tr><td><strong>GLM-5-Code</strong></td><td>—</td><td>—</td><td>$1.20 / $5.00</td><td>Coding-specialized variant</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>Ecosystem Tools</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Tool</th><th>Type</th><th>Description</th></tr></thead>
                    <tbody>
                      <tr><td><strong>CodeGeeX</strong></td><td>IDE Extension</td><td>AI coding assistant for VS Code / JetBrains, AIPC version with Intel</td></tr>
                      <tr><td><strong>AutoGLM</strong></td><td>Device Agent</td><td>Phone/web automation via natural language commands</td></tr>
                      <tr><td><strong>CogVideo / CogView</strong></td><td>Media Generation</td><td>AI video and image generation models</td></tr>
                      <tr><td><strong>Zhipu Qingyan</strong></td><td>Consumer App</td><td>ChatGPT-like conversational AI application</td></tr>
                    </tbody>
                  </table>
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
                    <thead><tr><th>Provider</th><th>Endpoint</th><th>Best For</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Z.ai Direct</strong></td><td>api.z.ai</td><td>Official API, latest features, context caching (80% discount)</td></tr>
                      <tr><td><strong>Cerebras</strong></td><td>cerebras.ai</td><td>Ultra-fast inference — 1,500+ tokens/sec (20x faster)</td></tr>
                      <tr><td><strong>Together AI</strong></td><td>together.ai</td><td>High throughput, enterprise SLAs</td></tr>
                      <tr><td><strong>NVIDIA NIM</strong></td><td>build.nvidia.com</td><td>On-premise GPU deployment</td></tr>
                      <tr><td><strong>OpenRouter</strong></td><td>openrouter.ai</td><td>Multi-model switching, unified API</td></tr>
                      <tr><td><strong>Ollama (Self-Hosted)</strong></td><td>Local</td><td>One-command local deployment, full data sovereignty</td></tr>
                    </tbody>
                  </table>
                </div>

                <pre className="code-block"><code>{`# Option 1: Z.ai Direct API (OpenAI-compatible)
export ZAI_API_KEY=your-api-key
curl https://api.z.ai/api/paas/v4/chat/completions \\
  -H "Authorization: Bearer $ZAI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "glm-4.7",
    "messages": [{"role": "user", "content": "Refactor this function for performance"}],
    "tools": [{"type": "function", "function": {...}}]
  }'

# Option 2: Cerebras (ultra-fast — 1,500+ tok/sec)
export CEREBRAS_API_KEY=your-key
# Same OpenAI-compatible API, just change the base URL

# Option 3: Ollama (one-command local deployment)
ollama run glm-4.7

# Option 4: vLLM with Preserved Thinking
python -m vllm.entrypoints.openai.api_server \\
  --model zai-org/GLM-4.7 \\
  --tool-call-parser glm47 \\
  --enable-auto-tool-choice \\
  --tensor-parallel-size 4

# Option 5: Use as Claude Code backend
export ANTHROPIC_BASE_URL=https://api.z.ai/api/paas/v4
export ANTHROPIC_MODEL=glm-4.7
claude  # Now Claude Code uses GLM-4.7 as its model`}</code></pre>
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

                <h3 style={{ color: '#10b981', marginTop: 24 }}>Agentic Coding with Preserved Thinking (1-12)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Scenario</th><th>Why GLM-4.7 Excels</th><th>Outcome</th></tr></thead>
                    <tbody>
                      <tr><td>1</td><td><strong>Multi-turn refactoring session</strong> — 20+ turn conversation restructuring a data layer</td><td>Preserved Thinking keeps reasoning context across all turns</td><td>Consistent, coherent refactoring without contradictions</td></tr>
                      <tr><td>2</td><td><strong>Full microservice from ticket</strong> — read Jira, design, implement, test, deploy</td><td>Interleaved thinking before every tool call ensures deliberate actions</td><td>Working service with tests, Docker, CI/CD in single session</td></tr>
                      <tr><td>3</td><td><strong>Complex debugging session</strong> — production bug across 5 services</td><td>Preserved reasoning chain tracks hypotheses across investigation turns</td><td>Root cause identified and fixed without re-exploring</td></tr>
                      <tr><td>4</td><td><strong>API migration (v1 → v2)</strong> — backward-compatible migration across 50+ endpoints</td><td>Long context (200K) + preserved thinking tracks all migration decisions</td><td>Zero-breaking-change migration with complete docs</td></tr>
                      <tr><td>5</td><td><strong>Framework migration</strong> — React class → hooks across entire frontend</td><td>200K context fits entire frontend; thinking preserves pattern decisions</td><td>Consistent migration applying same patterns throughout</td></tr>
                      <tr><td>6</td><td><strong>Database schema evolution</strong> — 3-phase migration with data transformation</td><td>Each turn builds on prior reasoning about data integrity constraints</td><td>Zero-downtime schema migration with verified data integrity</td></tr>
                      <tr><td>7</td><td><strong>Cross-service feature</strong> — implement feature touching backend, frontend, mobile</td><td>Reasoning persists across file changes in different services</td><td>Coordinated feature across all codebases</td></tr>
                      <tr><td>8</td><td><strong>Performance optimization sprint</strong> — profile, identify, fix across full stack</td><td>Thinking chain tracks which optimizations interact/conflict</td><td>40-60% latency reduction with no regressions</td></tr>
                      <tr><td>9</td><td><strong>Security vulnerability remediation</strong> — OWASP audit + fix cycle</td><td>Preserved thinking tracks which vulns are related/chained</td><td>All critical/high vulnerabilities patched systematically</td></tr>
                      <tr><td>10</td><td><strong>Test-driven development</strong> — write tests, then implement until green</td><td>Interleaved thinking reasons about test failures before each fix</td><td>Red → green cycle with deliberate, reasoned implementations</td></tr>
                      <tr><td>11</td><td><strong>Monolith decomposition planning</strong> — analyze dependencies, design boundaries</td><td>Long reasoning chains for architectural analysis</td><td>Clean service boundaries with dependency map</td></tr>
                      <tr><td>12</td><td><strong>Code review with deep analysis</strong> — review 500-line PR with context</td><td>200K context + reasoning captures nuanced cross-file implications</td><td>Thorough review catching subtle bugs and design issues</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ color: '#3b82f6', marginTop: 32 }}>Tool Use & Web Browsing (13-22)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Scenario</th><th>Tools Used</th><th>Outcome</th></tr></thead>
                    <tbody>
                      <tr><td>13</td><td><strong>Research + implement latest library</strong></td><td>Web browse (find docs) → code (implement) → bash (test)</td><td>Latest API integrated correctly using live documentation</td></tr>
                      <tr><td>14</td><td><strong>Security advisory response</strong></td><td>Web browse (CVE details) → grep (find affected code) → edit (patch)</td><td>Zero-day patch applied within minutes of advisory</td></tr>
                      <tr><td>15</td><td><strong>Competitive feature analysis</strong></td><td>Web browse (competitor docs) → analyze → implement equivalent</td><td>Feature parity achieved with competitor's public APIs</td></tr>
                      <tr><td>16</td><td><strong>Stack Overflow → fix pipeline</strong></td><td>Web browse (find solutions) → test (validate) → edit (apply)</td><td>Obscure bugs solved using community knowledge</td></tr>
                      <tr><td>17</td><td><strong>Real-time documentation lookup</strong></td><td>Web browse during coding to check API signatures, deprecations</td><td>Always uses latest API, no stale knowledge</td></tr>
                      <tr><td>18</td><td><strong>Package evaluation</strong></td><td>Web browse (compare packages) → analyze (tradeoffs) → recommend</td><td>Data-driven package selection with download/maintenance metrics</td></tr>
                      <tr><td>19</td><td><strong>Regulatory compliance check</strong></td><td>Web browse (latest regulations) → grep (find violations) → fix</td><td>Code updated to comply with latest regulatory requirements</td></tr>
                      <tr><td>20</td><td><strong>Open-source license audit</strong></td><td>Web browse (check licenses) → analyze dependency tree → report</td><td>Complete license compliance report for legal team</td></tr>
                      <tr><td>21</td><td><strong>API changelog analysis</strong></td><td>Web browse (fetch changelogs) → diff (identify breaking changes) → migrate</td><td>Proactive migration before deprecated APIs are removed</td></tr>
                      <tr><td>22</td><td><strong>Best practice verification</strong></td><td>Web browse current best practices → compare against codebase → suggest</td><td>Codebase aligned with current industry standards</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ color: '#8b5cf6', marginTop: 32 }}>Code Quality & Refactoring (23-35)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Scenario</th><th>Prompt Pattern</th><th>Impact</th></tr></thead>
                    <tbody>
                      <tr><td>23</td><td><strong>TypeScript strict mode migration</strong></td><td>"Enable strict mode and fix all resulting type errors"</td><td>500+ errors resolved systematically with preserved context</td></tr>
                      <tr><td>24</td><td><strong>Design pattern introduction</strong></td><td>"Refactor data access layer to use Repository pattern"</td><td>Clean abstraction layer with consistent implementation</td></tr>
                      <tr><td>25</td><td><strong>Dead code elimination</strong></td><td>"Find and remove all unused exports and unreachable code"</td><td>15-25% codebase reduction, faster builds</td></tr>
                      <tr><td>26</td><td><strong>Error handling standardization</strong></td><td>"Replace all try-catch with our typed error handling pattern"</td><td>Consistent, trackable error handling across project</td></tr>
                      <tr><td>27</td><td><strong>Logging standardization</strong></td><td>"Replace console.log with structured logger using our conventions"</td><td>Production-ready observability</td></tr>
                      <tr><td>28</td><td><strong>Component library migration</strong></td><td>"Migrate from Material UI v4 to v5 across all components"</td><td>Complete library migration without visual regressions</td></tr>
                      <tr><td>29</td><td><strong>i18n extraction</strong></td><td>"Extract all hardcoded strings to translation files"</td><td>Multi-language ready application</td></tr>
                      <tr><td>30</td><td><strong>Accessibility audit and fix</strong></td><td>"Audit for WCAG 2.1 AA. Fix all violations"</td><td>Full accessibility compliance</td></tr>
                      <tr><td>31</td><td><strong>ORM migration</strong></td><td>"Migrate raw SQL to Prisma with full type safety"</td><td>Type-safe DB access, no SQL injection risk</td></tr>
                      <tr><td>32</td><td><strong>Test suite generation</strong></td><td>"Write tests for all untested public methods to reach 80% coverage"</td><td>Coverage jump with meaningful, non-trivial tests</td></tr>
                      <tr><td>33</td><td><strong>Dependency cleanup</strong></td><td>"Audit deps: remove unused, update outdated, replace deprecated"</td><td>Clean, minimal dependency tree with zero vulns</td></tr>
                      <tr><td>34</td><td><strong>Config externalization</strong></td><td>"Move all hardcoded config to env vars / config service"</td><td>Environment-agnostic, 12-factor compliant</td></tr>
                      <tr><td>35</td><td><strong>API documentation generation</strong></td><td>"Generate OpenAPI 3.1 spec from Express routes with examples"</td><td>Auto-generated, accurate API documentation</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ color: '#f59e0b', marginTop: 32 }}>DevOps, Infrastructure & Data (36-50)</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>#</th><th>Scenario</th><th>Prompt Pattern</th><th>Impact</th></tr></thead>
                    <tbody>
                      <tr><td>36</td><td><strong>Terraform infrastructure</strong></td><td>"Write Terraform for our AWS stack: VPC, ECS, RDS, ElastiCache"</td><td>Complete IaC with best practices and modules</td></tr>
                      <tr><td>37</td><td><strong>K8s manifest generation</strong></td><td>"Generate production K8s manifests with HPA, PDB, health checks"</td><td>Production-ready configs for all services</td></tr>
                      <tr><td>38</td><td><strong>CI/CD pipeline creation</strong></td><td>"Build GitHub Actions: lint, test, security scan, build, deploy"</td><td>Full pipeline with caching and matrix testing</td></tr>
                      <tr><td>39</td><td><strong>Docker optimization</strong></td><td>"Multi-stage build, minimal base image, layer caching"</td><td>60-80% smaller images, 50% faster builds</td></tr>
                      <tr><td>40</td><td><strong>Monitoring setup</strong></td><td>"Set up Prometheus + Grafana with alerts for SLOs"</td><td>Full observability stack with actionable dashboards</td></tr>
                      <tr><td>41</td><td><strong>Database migration pipeline</strong></td><td>"Zero-downtime PostgreSQL migration with rollback"</td><td>Safe migration workflow with data validation</td></tr>
                      <tr><td>42</td><td><strong>ETL pipeline</strong></td><td>"Build ETL: extract from 5 sources, transform, load to warehouse"</td><td>Automated data pipeline with error handling</td></tr>
                      <tr><td>43</td><td><strong>Query optimization</strong></td><td>"Analyze slow queries, add indexes, rewrite for performance"</td><td>90%+ slow query reduction</td></tr>
                      <tr><td>44</td><td><strong>Disaster recovery setup</strong></td><td>"Multi-region failover with automated health checks"</td><td>DR system with tested failover procedures</td></tr>
                      <tr><td>45</td><td><strong>Secret management</strong></td><td>"Migrate secrets to Vault with rotation and audit logging"</td><td>Zero secrets in code, automated rotation</td></tr>
                      <tr><td>46</td><td><strong>Load testing</strong></td><td>"Create k6 scripts: normal, spike, stress, soak scenarios"</td><td>Performance baselines and capacity planning</td></tr>
                      <tr><td>47</td><td><strong>Log aggregation</strong></td><td>"Set up structured logging with ELK stack and alerting"</td><td>Centralized, searchable log system</td></tr>
                      <tr><td>48</td><td><strong>Compliance documentation</strong></td><td>"Generate SOC2 evidence documents from our codebase"</td><td>Audit-ready documentation package</td></tr>
                      <tr><td>49</td><td><strong>Frontend performance</strong></td><td>"Analyze bundle, optimize images, add lazy loading, code split"</td><td>50%+ improvement in Core Web Vitals</td></tr>
                      <tr><td>50</td><td><strong>Incident runbook creation</strong></td><td>"Create runbooks for top 20 incident types with remediation steps"</td><td>Reduced MTTR, knowledge preserved</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ── PRODUCTIVITY ── */}
          <section id="productivity">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Productivity & ROI
                </h2>

                <h3>GLM-4.7 Improvement Over GLM-4.6</h3>
                <BarChart title="Benchmark improvement (percentage points gained)" maxValue={18} unit=" pts"
                  data={[
                    { label: 'Terminal Bench 2.0', value: 16.5, color: '#10b981' },
                    { label: 'SWE-bench Multilingual', value: 12.9, color: '#3b82f6' },
                    { label: 'BrowseComp', value: 6.9, color: '#8b5cf6' },
                    { label: 'SWE-bench Verified', value: 5.8, color: '#f59e0b' },
                    { label: 'GPQA-Diamond', value: 4.7, color: '#ec4899' },
                    { label: 'HLE', value: 7.6, color: '#06b6d4' },
                  ]}
                />

                <h3>Speed Advantage</h3>
                <div className="table-responsive">
                  <table className="comparison-table">
                    <thead><tr><th>Deployment</th><th>Speed (tokens/sec)</th><th>Comparison</th></tr></thead>
                    <tbody>
                      <tr><td><strong>GLM-4.7 on Cerebras</strong></td><td style={{ color: '#10b981' }}>1,500+</td><td>20x faster than Claude Sonnet 4.5</td></tr>
                      <tr><td>GLM-4.7 on NVIDIA A100</td><td>~80-120</td><td>Standard GPU inference</td></tr>
                      <tr><td>Claude Sonnet 4.5</td><td>~70-80</td><td>Anthropic API</td></tr>
                      <tr><td>GPT-4o</td><td>~100-150</td><td>OpenAI API</td></tr>
                    </tbody>
                  </table>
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
                    <thead><tr><th>Model</th><th>Input ($/1M)</th><th>Output ($/1M)</th><th>Free Tier?</th></tr></thead>
                    <tbody>
                      <tr><td><strong>GLM-4.7</strong></td><td style={{ color: '#10b981' }}>$0.60</td><td style={{ color: '#10b981' }}>$2.20</td><td>No (but Flash is free)</td></tr>
                      <tr><td><strong>GLM-4.7-FlashX</strong></td><td style={{ color: '#10b981' }}>$0.07</td><td style={{ color: '#10b981' }}>$0.40</td><td>No</td></tr>
                      <tr><td><strong>GLM-4.7-Flash</strong></td><td style={{ color: '#10b981', fontWeight: 700 }}>FREE</td><td style={{ color: '#10b981', fontWeight: 700 }}>FREE</td><td style={{ color: '#10b981' }}>Yes — all features</td></tr>
                      <tr><td>Claude Sonnet 4.5</td><td>$3.00</td><td>$15.00</td><td>No</td></tr>
                      <tr><td>GPT-4o</td><td>$2.50</td><td>$10.00</td><td>No</td></tr>
                      <tr><td>Kimi K2.5</td><td>$0.60</td><td>$2.50</td><td>No</td></tr>
                      <tr><td>DeepSeek-V3.2</td><td>$0.27</td><td>$1.10</td><td>Limited</td></tr>
                    </tbody>
                  </table>
                </div>

                <BarChart title="Input cost per 1M tokens (USD) — lower is better" maxValue={3.5} unit="$"
                  data={[
                    { label: 'GLM-4.7-Flash', value: 0, color: '#10b981' },
                    { label: 'GLM-4.7-FlashX', value: 0.07, color: '#14b8a6' },
                    { label: 'DeepSeek-V3.2', value: 0.27, color: '#8b5cf6' },
                    { label: 'GLM-4.7 / Kimi K2.5', value: 0.6, color: '#f59e0b' },
                    { label: 'GPT-4o', value: 2.5, color: '#3b82f6' },
                    { label: 'Claude Sonnet 4.5', value: 3.0, color: '#ec4899' },
                  ]}
                />

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Free Tier Advantage</strong>
                    GLM-4.7-Flash is <strong>completely free</strong> with all features included — function calling, code generation, 200K context. For prototyping, development, and cost-sensitive workloads, this is unmatched. No other frontier-class model offers a genuinely free production-ready API tier.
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
                      <tr><th>Feature</th><th>GLM-4.7</th><th>Claude Sonnet 4.5</th><th>GPT-5</th><th>DeepSeek-V3.2</th><th>Kimi K2.5</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Architecture</strong></td><td>MoE 355B/32B</td><td>Dense (undisclosed)</td><td>Dense (undisclosed)</td><td>MoE 671B/37B</td><td>MoE 1T/32B</td></tr>
                      <tr><td><strong>Open Source</strong></td><td style={{ color: '#10b981' }}>MIT</td><td>No</td><td>No</td><td style={{ color: '#10b981' }}>MIT-like</td><td style={{ color: '#10b981' }}>Modified MIT</td></tr>
                      <tr><td><strong>Context</strong></td><td>200K in / 128K out</td><td>200K</td><td>128K</td><td>128K</td><td>256K</td></tr>
                      <tr><td><strong>Free Tier</strong></td><td style={{ color: '#10b981' }}>Yes (Flash)</td><td>No</td><td>No</td><td>Limited</td><td>No</td></tr>
                      <tr><td><strong>Preserved Thinking</strong></td><td style={{ color: '#10b981' }}>Yes (unique)</td><td>No</td><td>No</td><td>No</td><td>No</td></tr>
                      <tr><td><strong>Web Browsing</strong></td><td style={{ color: '#10b981' }}>52.0% BrowseComp</td><td>24.1%</td><td>54.9%</td><td>51.4%</td><td>—</td></tr>
                      <tr><td><strong>Tool Use</strong></td><td style={{ color: '#10b981' }}>87.4% tau2</td><td>87.2%</td><td>82.4%</td><td>85.3%</td><td>74.3%</td></tr>
                      <tr><td><strong>LiveCodeBench</strong></td><td>84.9%</td><td>64.0%</td><td>87.0%</td><td>83.3%</td><td>83.1%</td></tr>
                      <tr><td><strong>SWE-Bench</strong></td><td>73.8%</td><td style={{ color: '#10b981' }}>77.2%</td><td>74.9%</td><td>73.1%</td><td>76.8%</td></tr>
                      <tr><td><strong>AIME 2025</strong></td><td style={{ color: '#10b981' }}>95.7</td><td>87.0</td><td>94.6</td><td>93.1</td><td>94.5</td></tr>
                      <tr><td><strong>Input Cost</strong></td><td>$0.60/M</td><td>$3.00/M</td><td>~$2.50/M</td><td style={{ color: '#10b981' }}>$0.27/M</td><td>$0.60/M</td></tr>
                      <tr><td><strong>Agent Swarm</strong></td><td>No (single agent)</td><td>Subagents</td><td>No</td><td>No</td><td style={{ color: '#10b981' }}>100 agents</td></tr>
                      <tr><td><strong>Vision</strong></td><td>Separate GLM-V models</td><td>Built-in</td><td>Built-in</td><td>No</td><td style={{ color: '#10b981' }}>Native multimodal</td></tr>
                      <tr><td><strong>Best For</strong></td><td>Agentic coding, tool use, web browsing, cost-sensitive</td><td>SWE tasks, enterprise compliance</td><td>General purpose, broad capabilities</td><td>Deep reasoning, cheapest</td><td>Visual coding, parallel swarm</td></tr>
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
                    { title: 'Leverage Preserved Thinking', items: ['Enable for multi-turn coding sessions (clear_thinking: false)', 'Disable for simple one-shot queries to save tokens', 'Use for complex debugging where hypothesis tracking matters', 'Ideal for long refactoring sessions spanning many files'], color: '#f59e0b' },
                    { title: 'Maximize Tool Use', items: ['GLM-4.7 excels at tool-augmented tasks — leverage function calling', 'Web browsing is 2x better than Claude — use for docs/research', 'Use in Claude Code or Cline for full agentic coding', 'Combine tools for research → implement → test pipelines'], color: '#10b981' },
                    { title: 'Cost Optimization', items: ['Start with GLM-4.7-Flash (free) for prototyping and dev', 'Use FlashX ($0.07/M) for production low-complexity tasks', 'Upgrade to full GLM-4.7 ($0.60/M) only for complex coding', 'Enable context caching for 80% input cost reduction'], color: '#3b82f6' },
                    { title: 'When to Choose GLM-4.7', items: ['Long multi-turn coding sessions (preserved thinking)', 'Tasks requiring web research during coding', 'Budget-sensitive enterprise deployments', 'Open-source / self-hosted requirements (MIT license)'], color: '#8b5cf6' },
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
                    { title: 'Official Resources', items: ['Z.ai Documentation (docs.z.ai)', 'GLM-4.7 HuggingFace Model Card', 'Z.ai GitHub (zai-org)', 'CodeGeeX IDE Extension'], color: '#10b981' },
                    { title: 'API & Deployment', items: ['Z.ai API (api.z.ai)', 'Cerebras ultra-fast inference', 'NVIDIA NIM deployment', 'Ollama local deployment'], color: '#3b82f6' },
                    { title: 'Ecosystem', items: ['AutoGLM phone/web agent', 'CogVideo / CogView generation', 'GLM-V vision models', 'ChatGLM consumer app'], color: '#f59e0b' },
                    { title: 'Related in This Book', items: ['Claude Code Enterprise (#95)', 'n8n + AI Orchestration (#96)', 'Kimi K2.5 Enterprise (#97)', 'AI Code Assistant Design (#15)'], color: '#8b5cf6' },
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
                    GLM-4.7 stands out with three unique enterprise advantages: <strong>Preserved Thinking</strong> for maintaining reasoning across long coding sessions, <strong>industry-leading web browsing</strong> for research-augmented coding, and a <strong>genuinely free tier</strong> (GLM-4.7-Flash) that makes it the lowest barrier-to-entry frontier model. As the first publicly-traded Chinese AI company (HKEX: 2513), Z.ai brings enterprise stability that startups cannot match. The ideal strategy is using GLM-4.7 alongside Claude Code and Kimi K2.5 as <strong>complementary tools</strong> — each model excels at different aspects of the development workflow.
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

export default GLM4Enterprise;
