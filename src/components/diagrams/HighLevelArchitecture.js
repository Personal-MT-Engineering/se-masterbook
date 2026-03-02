import React, { useState } from 'react';
import { motion } from 'framer-motion';

const nodes = [
  { id: 'clients', label: 'Clients', sub: 'Mobile / Web', x: 400, y: 30, w: 120, h: 50, color: '#3b82f6' },
  { id: 'cdn', label: 'CDN', sub: 'CloudFront', x: 120, y: 130, w: 110, h: 50, color: '#06b6d4' },
  { id: 'lb', label: 'Load Balancer', sub: 'L7 / ALB', x: 400, y: 130, w: 120, h: 50, color: '#f59e0b' },
  { id: 'apigw', label: 'API Gateway', sub: 'Auth + Rate Limit', x: 680, y: 130, w: 130, h: 50, color: '#ec4899' },
  { id: 'user-svc', label: 'User Service', sub: '', x: 100, y: 260, w: 110, h: 45, color: '#8b5cf6' },
  { id: 'post-svc', label: 'Post Service', sub: '', x: 260, y: 260, w: 110, h: 45, color: '#8b5cf6' },
  { id: 'feed-svc', label: 'Feed Service', sub: '', x: 420, y: 260, w: 110, h: 45, color: '#8b5cf6' },
  { id: 'media-svc', label: 'Media Service', sub: '', x: 580, y: 260, w: 115, h: 45, color: '#8b5cf6' },
  { id: 'notif-svc', label: 'Notification Svc', sub: '', x: 740, y: 260, w: 120, h: 45, color: '#8b5cf6' },
  { id: 'kafka', label: 'Kafka', sub: 'Event Bus', x: 400, y: 365, w: 120, h: 45, color: '#ef4444' },
  { id: 'redis', label: 'Redis Cache', sub: 'Feed + Session', x: 120, y: 365, w: 120, h: 45, color: '#ef4444' },
  { id: 'userdb', label: 'User DB', sub: 'PostgreSQL', x: 100, y: 465, w: 110, h: 45, color: '#10b981' },
  { id: 'postdb', label: 'Post DB', sub: 'Cassandra', x: 260, y: 465, w: 110, h: 45, color: '#10b981' },
  { id: 'feeddb', label: 'Feed DB', sub: 'Cassandra', x: 420, y: 465, w: 110, h: 45, color: '#10b981' },
  { id: 's3', label: 'AWS S3', sub: 'Media Storage', x: 580, y: 465, w: 115, h: 45, color: '#10b981' },
  { id: 'search', label: 'Elasticsearch', sub: 'Search Index', x: 740, y: 465, w: 120, h: 45, color: '#10b981' },
];

const connections = [
  { from: 'clients', to: 'cdn', animated: true },
  { from: 'clients', to: 'lb', animated: true },
  { from: 'lb', to: 'apigw', animated: true },
  { from: 'apigw', to: 'user-svc', animated: false },
  { from: 'apigw', to: 'post-svc', animated: false },
  { from: 'apigw', to: 'feed-svc', animated: false },
  { from: 'apigw', to: 'media-svc', animated: false },
  { from: 'apigw', to: 'notif-svc', animated: false },
  { from: 'post-svc', to: 'kafka', animated: true },
  { from: 'feed-svc', to: 'kafka', animated: true },
  { from: 'notif-svc', to: 'kafka', animated: true },
  { from: 'feed-svc', to: 'redis', animated: true },
  { from: 'user-svc', to: 'userdb', animated: false },
  { from: 'post-svc', to: 'postdb', animated: false },
  { from: 'feed-svc', to: 'feeddb', animated: false },
  { from: 'media-svc', to: 's3', animated: false },
  { from: 'notif-svc', to: 'search', animated: false },
  { from: 'cdn', to: 's3', animated: true },
];

function HighLevelArchitecture() {
  const [hoveredNode, setHoveredNode] = useState(null);

  const getNodeCenter = (id) => {
    const node = nodes.find((n) => n.id === id);
    return { x: node.x + node.w / 2, y: node.y + node.h / 2 };
  };

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">High-Level System Architecture</div>
      <svg viewBox="0 0 900 540" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="arrowhead-active" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
          </marker>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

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
              stroke={isHighlighted ? '#3b82f6' : '#334155'}
              strokeWidth={isHighlighted ? 2 : 1}
              strokeDasharray={conn.animated ? '6 4' : 'none'}
              markerEnd={isHighlighted ? 'url(#arrowhead-active)' : 'url(#arrowhead)'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: i * 0.05 }}
              style={conn.animated ? {
                animation: 'flowAnimation 2s linear infinite',
              } : {}}
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node, i) => {
          const isHovered = hoveredNode === node.id;
          return (
            <motion.g
              key={node.id}
              className="arch-node"
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx={8}
                fill={isHovered ? node.color + '33' : '#1e293b'}
                stroke={isHovered ? node.color : '#334155'}
                strokeWidth={isHovered ? 2 : 1}
                filter={isHovered ? 'url(#glow)' : 'none'}
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + (node.sub ? node.h / 2 - 4 : node.h / 2 + 4)}
                textAnchor="middle"
                fill={isHovered ? '#f1f5f9' : '#cbd5e1'}
                fontSize={11}
                fontWeight={600}
                fontFamily="Inter, sans-serif"
              >
                {node.label}
              </text>
              {node.sub && (
                <text
                  x={node.x + node.w / 2}
                  y={node.y + node.h / 2 + 12}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize={9}
                  fontFamily="Inter, sans-serif"
                >
                  {node.sub}
                </text>
              )}
            </motion.g>
          );
        })}

        {/* Layer Labels */}
        <text x={15} y={50} fill="#475569" fontSize={10} fontWeight={700} fontFamily="Inter, sans-serif" transform="rotate(-90, 15, 50)">
          CLIENT
        </text>
        <text x={15} y={155} fill="#475569" fontSize={10} fontWeight={700} fontFamily="Inter, sans-serif" transform="rotate(-90, 15, 155)">
          EDGE
        </text>
        <text x={15} y={280} fill="#475569" fontSize={10} fontWeight={700} fontFamily="Inter, sans-serif" transform="rotate(-90, 15, 280)">
          SERVICES
        </text>
        <text x={15} y={400} fill="#475569" fontSize={10} fontWeight={700} fontFamily="Inter, sans-serif" transform="rotate(-90, 15, 400)">
          INFRA
        </text>
        <text x={15} y={490} fill="#475569" fontSize={10} fontWeight={700} fontFamily="Inter, sans-serif" transform="rotate(-90, 15, 490)">
          DATA
        </text>

        {/* Divider lines */}
        <line x1={40} y1={105} x2={880} y2={105} stroke="#1e293b" strokeWidth={1} strokeDasharray="4 4" />
        <line x1={40} y1={225} x2={880} y2={225} stroke="#1e293b" strokeWidth={1} strokeDasharray="4 4" />
        <line x1={40} y1={340} x2={880} y2={340} stroke="#1e293b" strokeWidth={1} strokeDasharray="4 4" />
        <line x1={40} y1={440} x2={880} y2={440} stroke="#1e293b" strokeWidth={1} strokeDasharray="4 4" />
      </svg>
    </div>
  );
}

export default HighLevelArchitecture;
