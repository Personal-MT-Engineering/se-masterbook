import React, { useState } from 'react';
import { motion } from 'framer-motion';

const agents = [
  { id: 'lead', label: 'Lead Agent', sub: 'Orchestrator', x: 400, y: 30, w: 140, h: 55, color: '#f59e0b' },
  { id: 'pm', label: 'PM Agent', sub: 'Project Manager', x: 80, y: 170, w: 130, h: 50, color: '#8b5cf6' },
  { id: 'arch', label: 'Architect Agent', sub: 'System Design', x: 260, y: 170, w: 135, h: 50, color: '#ec4899' },
  { id: 'backend', label: 'Backend Agent', sub: 'APIs & Services', x: 440, y: 170, w: 130, h: 50, color: '#3b82f6' },
  { id: 'frontend', label: 'Frontend Agent', sub: 'UI & Components', x: 620, y: 170, w: 135, h: 50, color: '#06b6d4' },
  { id: 'test', label: 'Test Agent', sub: 'QA & Validation', x: 80, y: 310, w: 130, h: 50, color: '#10b981' },
  { id: 'devops', label: 'DevOps Agent', sub: 'CI/CD & Deploy', x: 260, y: 310, w: 130, h: 50, color: '#ef4444' },
  { id: 'infra', label: 'Infra Agent', sub: 'Cloud & IaC', x: 440, y: 310, w: 130, h: 50, color: '#f97316' },
  { id: 'security', label: 'Security Agent', sub: 'Audit & Scan', x: 620, y: 310, w: 135, h: 50, color: '#a855f7' },
  { id: 'docs', label: 'Docs Agent', sub: 'Documentation', x: 170, y: 430, w: 130, h: 50, color: '#14b8a6' },
  { id: 'db', label: 'Database Agent', sub: 'Schema & Migration', x: 350, y: 430, w: 145, h: 50, color: '#eab308' },
  { id: 'review', label: 'Review Agent', sub: 'Code Review', x: 540, y: 430, w: 130, h: 50, color: '#6366f1' },
];

const connections = [
  // Lead to all tier-1 agents
  { from: 'lead', to: 'pm', animated: true },
  { from: 'lead', to: 'arch', animated: true },
  { from: 'lead', to: 'backend', animated: true },
  { from: 'lead', to: 'frontend', animated: true },
  // Lead to tier-2 agents
  { from: 'lead', to: 'test', animated: true },
  { from: 'lead', to: 'devops', animated: true },
  { from: 'lead', to: 'infra', animated: true },
  { from: 'lead', to: 'security', animated: true },
  // Cross-agent communication
  { from: 'arch', to: 'backend', animated: false, dashed: true },
  { from: 'arch', to: 'frontend', animated: false, dashed: true },
  { from: 'backend', to: 'test', animated: false, dashed: true },
  { from: 'frontend', to: 'test', animated: false, dashed: true },
  { from: 'backend', to: 'db', animated: false, dashed: true },
  { from: 'devops', to: 'infra', animated: false, dashed: true },
  { from: 'security', to: 'review', animated: false, dashed: true },
  { from: 'test', to: 'review', animated: false, dashed: true },
  { from: 'pm', to: 'docs', animated: false, dashed: true },
];

function ClaudeCodeAgentDiagram() {
  const [hoveredNode, setHoveredNode] = useState(null);

  const getNodeCenter = (id) => {
    const node = agents.find((n) => n.id === id);
    return { x: node.x + node.w / 2, y: node.y + node.h / 2 };
  };

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Claude Code Multi-Agent Enterprise Architecture</div>
      <svg viewBox="0 0 840 510" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <marker id="cc-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="cc-arrow-active" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
          </marker>
          <filter id="cc-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Tier labels */}
        <text x="15" y="55" fill="#475569" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">ORCHESTRATION</text>
        <text x="15" y="195" fill="#475569" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">TIER 1 AGENTS</text>
        <text x="15" y="335" fill="#475569" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">TIER 2 AGENTS</text>
        <text x="15" y="455" fill="#475569" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">SUPPORT AGENTS</text>

        {/* Tier dividers */}
        <line x1="15" y1="120" x2="825" y2="120" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="15" y1="270" x2="825" y2="270" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="15" y1="400" x2="825" y2="400" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

        {/* Connections */}
        {connections.map((conn, i) => {
          const from = getNodeCenter(conn.from);
          const to = getNodeCenter(conn.to);
          const isHighlighted = hoveredNode === conn.from || hoveredNode === conn.to;

          return (
            <motion.line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isHighlighted ? '#3b82f6' : conn.dashed ? '#1e293b' : '#334155'}
              strokeWidth={isHighlighted ? 2.5 : conn.dashed ? 1 : 1.5}
              strokeDasharray={conn.dashed ? '4 4' : conn.animated ? '6 4' : 'none'}
              markerEnd={isHighlighted ? 'url(#cc-arrow-active)' : 'url(#cc-arrow)'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: i * 0.04 }}
            />
          );
        })}

        {/* Agent Nodes */}
        {agents.map((node, i) => {
          const isHovered = hoveredNode === node.id;

          return (
            <motion.g
              key={node.id}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: 'pointer' }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="8"
                fill={isHovered ? node.color + '30' : '#0f172a'}
                stroke={isHovered ? node.color : '#334155'}
                strokeWidth={isHovered ? 2.5 : 1.5}
                filter={isHovered ? 'url(#cc-glow)' : 'none'}
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + node.h / 2 - 6}
                textAnchor="middle"
                fill={isHovered ? node.color : '#e2e8f0'}
                fontSize="12"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                {node.label}
              </text>
              <text
                x={node.x + node.w / 2}
                y={node.y + node.h / 2 + 10}
                textAnchor="middle"
                fill="#64748b"
                fontSize="9"
                fontFamily="Inter, sans-serif"
              >
                {node.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: '#94a3b8' }}>
          <svg width="24" height="2"><line x1="0" y1="1" x2="24" y2="1" stroke="#334155" strokeWidth="2" /></svg>
          Direct command
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: '#94a3b8' }}>
          <svg width="24" height="2"><line x1="0" y1="1" x2="24" y2="1" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 4" /></svg>
          Cross-agent sync
        </div>
      </div>
    </div>
  );
}

export default ClaudeCodeAgentDiagram;
