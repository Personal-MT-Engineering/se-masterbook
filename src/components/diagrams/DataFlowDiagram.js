import React, { useState } from 'react';
import { motion } from 'framer-motion';

const steps = [
  { id: 1, label: 'User uploads photo', icon: '📷', x: 50, y: 120, w: 160, color: '#3b82f6' },
  { id: 2, label: 'API Gateway validates & routes', icon: '🚪', x: 260, y: 120, w: 180, color: '#f59e0b' },
  { id: 3, label: 'Media Service processes image', icon: '🖼️', x: 490, y: 50, w: 180, color: '#8b5cf6' },
  { id: 4, label: 'Store in S3 + generate thumbnails', icon: '🪣', x: 720, y: 50, w: 180, color: '#10b981' },
  { id: 5, label: 'Post Service saves metadata', icon: '📝', x: 490, y: 190, w: 180, color: '#8b5cf6' },
  { id: 6, label: 'Event published to Kafka', icon: '📨', x: 720, y: 190, w: 180, color: '#ef4444' },
  { id: 7, label: 'Feed Service updates follower feeds', icon: '📰', x: 490, y: 320, w: 180, color: '#8b5cf6' },
  { id: 8, label: 'Notification Service alerts followers', icon: '🔔', x: 720, y: 320, w: 180, color: '#ec4899' },
  { id: 9, label: 'Feed cached in Redis', icon: '⚡', x: 260, y: 320, w: 180, color: '#ef4444' },
  { id: 10, label: 'CDN caches media', icon: '🌐', x: 50, y: 320, w: 160, color: '#06b6d4' },
];

const arrows = [
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 2, to: 5 },
  { from: 3, to: 4 },
  { from: 5, to: 6 },
  { from: 6, to: 7 },
  { from: 6, to: 8 },
  { from: 7, to: 9 },
  { from: 4, to: 10 },
];

function DataFlowDiagram() {
  const [activeStep, setActiveStep] = useState(null);

  const getCenter = (step) => ({
    x: step.x + step.w / 2,
    y: step.y + 25,
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Photo Upload Data Flow</div>
      <svg viewBox="0 0 950 420" style={{ width: '100%', height: 'auto' }}>
        <defs>
          <marker id="flow-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
          </marker>
        </defs>

        {/* Arrows */}
        {arrows.map((arrow, i) => {
          const from = getCenter(steps.find((s) => s.id === arrow.from));
          const to = getCenter(steps.find((s) => s.id === arrow.to));
          const isActive =
            activeStep === arrow.from || activeStep === arrow.to;

          return (
            <motion.line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isActive ? '#3b82f6' : '#334155'}
              strokeWidth={isActive ? 2.5 : 1.5}
              strokeDasharray="8 4"
              markerEnd="url(#flow-arrow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{ animation: 'flowAnimation 1.5s linear infinite' }}
            />
          );
        })}

        {/* Step Nodes */}
        {steps.map((step) => {
          const isActive = activeStep === step.id;
          return (
            <motion.g
              key={step.id}
              onMouseEnter={() => setActiveStep(step.id)}
              onMouseLeave={() => setActiveStep(null)}
              style={{ cursor: 'pointer' }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: step.id * 0.08 }}
            >
              <rect
                x={step.x}
                y={step.y}
                width={step.w}
                height={50}
                rx={10}
                fill={isActive ? step.color + '25' : '#1e293b'}
                stroke={isActive ? step.color : '#334155'}
                strokeWidth={isActive ? 2 : 1}
              />
              {/* Step number badge */}
              <circle
                cx={step.x + 20}
                cy={step.y}
                r={12}
                fill={step.color}
              />
              <text
                x={step.x + 20}
                y={step.y + 4}
                textAnchor="middle"
                fill="white"
                fontSize={10}
                fontWeight={700}
                fontFamily="Inter, sans-serif"
              >
                {step.id}
              </text>
              <text
                x={step.x + step.w / 2}
                y={step.y + 20}
                textAnchor="middle"
                fill="#f1f5f9"
                fontSize={14}
              >
                {step.icon}
              </text>
              <text
                x={step.x + step.w / 2}
                y={step.y + 38}
                textAnchor="middle"
                fill={isActive ? '#f1f5f9' : '#94a3b8'}
                fontSize={9}
                fontWeight={500}
                fontFamily="Inter, sans-serif"
              >
                {step.label}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

export default DataFlowDiagram;
