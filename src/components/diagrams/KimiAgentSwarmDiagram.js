import React, { useState } from 'react';
import { motion } from 'framer-motion';

const nodes = [
  { id: 'kimi', label: 'Kimi K2.5', sub: 'Orchestrator', x: 340, y: 15, w: 150, h: 55, color: '#f59e0b' },
  // Swarm ring
  { id: 'a1', label: 'Research Agent', sub: 'Web + Docs', x: 50, y: 120, w: 125, h: 45, color: '#3b82f6' },
  { id: 'a2', label: 'Code Agent', sub: 'Frontend', x: 200, y: 120, w: 115, h: 45, color: '#8b5cf6' },
  { id: 'a3', label: 'Code Agent', sub: 'Backend', x: 340, y: 120, w: 115, h: 45, color: '#ec4899' },
  { id: 'a4', label: 'Test Agent', sub: 'QA + Validate', x: 480, y: 120, w: 115, h: 45, color: '#10b981' },
  { id: 'a5', label: 'Design Agent', sub: 'Visual → Code', x: 620, y: 120, w: 125, h: 45, color: '#06b6d4' },
  { id: 'a6', label: 'Data Agent', sub: 'ETL + Schema', x: 50, y: 210, w: 125, h: 45, color: '#ef4444' },
  { id: 'a7', label: 'Docs Agent', sub: 'Documentation', x: 200, y: 210, w: 115, h: 45, color: '#14b8a6' },
  { id: 'a8', label: 'Security Agent', sub: 'Audit + Scan', x: 340, y: 210, w: 115, h: 45, color: '#a855f7' },
  { id: 'a9', label: 'DevOps Agent', sub: 'CI/CD + Deploy', x: 480, y: 210, w: 120, h: 45, color: '#f97316' },
  { id: 'a10', label: 'Review Agent', sub: 'Code Quality', x: 620, y: 210, w: 125, h: 45, color: '#eab308' },
  // Tool layer
  { id: 'bash', label: 'Bash Tool', sub: '', x: 90, y: 300, w: 95, h: 35, color: '#475569' },
  { id: 'files', label: 'File Tools', sub: '', x: 210, y: 300, w: 95, h: 35, color: '#475569' },
  { id: 'web', label: 'Web Search', sub: '', x: 330, y: 300, w: 95, h: 35, color: '#475569' },
  { id: 'mcp', label: 'MCP Tools', sub: '', x: 450, y: 300, w: 95, h: 35, color: '#475569' },
  { id: 'vision', label: 'Vision Input', sub: '', x: 570, y: 300, w: 95, h: 35, color: '#475569' },
];

const connections = [
  { from: 'kimi', to: 'a1' }, { from: 'kimi', to: 'a2' }, { from: 'kimi', to: 'a3' },
  { from: 'kimi', to: 'a4' }, { from: 'kimi', to: 'a5' },
  { from: 'kimi', to: 'a6' }, { from: 'kimi', to: 'a7' }, { from: 'kimi', to: 'a8' },
  { from: 'kimi', to: 'a9' }, { from: 'kimi', to: 'a10' },
  // Cross-agent
  { from: 'a2', to: 'a4', dashed: true }, { from: 'a3', to: 'a4', dashed: true },
  { from: 'a5', to: 'a2', dashed: true }, { from: 'a1', to: 'a7', dashed: true },
  // Tools
  { from: 'a6', to: 'bash', dashed: true }, { from: 'a3', to: 'files', dashed: true },
  { from: 'a1', to: 'web', dashed: true }, { from: 'a9', to: 'mcp', dashed: true },
  { from: 'a5', to: 'vision', dashed: true },
];

function KimiAgentSwarmDiagram() {
  const [hovered, setHovered] = useState(null);

  const getCenter = (id) => {
    const n = nodes.find(n => n.id === id);
    return { x: n.x + n.w / 2, y: n.y + n.h / 2 };
  };

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Kimi K2.5 Agent Swarm Architecture (up to 100 Concurrent Agents)</div>
      <svg viewBox="0 0 800 360" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <marker id="ks-arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="ks-arr-hl" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#f59e0b" />
          </marker>
          <filter id="ks-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Layer labels */}
        <text x="15" y="45" fill="#475569" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">ORCHESTRATOR</text>
        <text x="15" y="145" fill="#475569" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">AGENT SWARM</text>
        <text x="15" y="320" fill="#475569" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">TOOL LAYER</text>
        <line x1="15" y1="90" x2="785" y2="90" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="15" y1="275" x2="785" y2="275" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

        {connections.map((c, i) => {
          const f = getCenter(c.from), t = getCenter(c.to);
          const hl = hovered === c.from || hovered === c.to;
          return (
            <motion.line key={i} x1={f.x} y1={f.y} x2={t.x} y2={t.y}
              stroke={hl ? '#f59e0b' : c.dashed ? '#1e293b' : '#334155'}
              strokeWidth={hl ? 2 : c.dashed ? 1 : 1.5}
              strokeDasharray={c.dashed ? '4 3' : 'none'}
              markerEnd={hl ? 'url(#ks-arr-hl)' : 'url(#ks-arr)'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.03 }}
            />
          );
        })}

        {nodes.map((n, i) => {
          const isH = hovered === n.id;
          return (
            <motion.g key={n.id} onMouseEnter={() => setHovered(n.id)} onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="7"
                fill={isH ? n.color + '25' : '#0f172a'}
                stroke={isH ? n.color : '#334155'} strokeWidth={isH ? 2.5 : 1.5}
                filter={isH ? 'url(#ks-glow)' : 'none'} />
              <text x={n.x + n.w / 2} y={n.sub ? n.y + n.h / 2 - 5 : n.y + n.h / 2 + 4} textAnchor="middle"
                fill={isH ? n.color : '#e2e8f0'} fontSize={n.sub ? '10.5' : '9.5'} fontWeight="600" fontFamily="Inter, sans-serif">
                {n.label}
              </text>
              {n.sub && (
                <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 10} textAnchor="middle"
                  fill="#64748b" fontSize="8.5" fontFamily="Inter, sans-serif">
                  {n.sub}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginTop: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', color: '#94a3b8' }}>
          <svg width="24" height="2"><line x1="0" y1="1" x2="24" y2="1" stroke="#334155" strokeWidth="2" /></svg>
          Orchestration command
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', color: '#94a3b8' }}>
          <svg width="24" height="2"><line x1="0" y1="1" x2="24" y2="1" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 3" /></svg>
          Cross-agent sync / tool access
        </div>
      </div>
    </div>
  );
}

export default KimiAgentSwarmDiagram;
