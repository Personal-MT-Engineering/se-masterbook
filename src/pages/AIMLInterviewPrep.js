import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'ml-fundamentals', label: 'ML Fundamentals' },
  { id: 'deep-learning', label: 'Deep Learning' },
  { id: 'transformers', label: 'Transformer Architecture' },
  { id: 'llms', label: 'Large Language Models' },
  { id: 'prompt-engineering', label: 'Prompt Engineering' },
  { id: 'rag', label: 'RAG' },
  { id: 'embeddings', label: 'Embeddings & Vector DBs' },
  { id: 'fine-tuning', label: 'Fine-Tuning vs RAG' },
  { id: 'agents', label: 'AI Agents & Tool Use' },
  { id: 'ai-system-design', label: 'AI System Design' },
  { id: 'mlops', label: 'MLOps & Production ML' },
  { id: 'interview-questions', label: 'Interview Questions' },
  { id: 'ethics', label: 'AI Ethics & Safety' },
  { id: 'metrics', label: 'Metrics & Evaluation' },
  { id: 'llm-comparison', label: 'LLM Comparison' },
  { id: 'references', label: 'References' },
];

/* ─── BarChart Component ─── */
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

/* ─── Transformer Architecture Diagram ─── */
function TransformerDiagram() {
  const [hoveredBlock, setHoveredBlock] = useState(null);

  const blockStyle = (id, x, y, w, h, fill) => ({
    x, y, width: w, height: h,
    rx: 6,
    fill: hoveredBlock === id ? fill : `${fill}cc`,
    stroke: hoveredBlock === id ? '#fff' : fill,
    strokeWidth: hoveredBlock === id ? 2 : 1,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Transformer Architecture (Encoder-Decoder)</div>
      <svg viewBox="0 0 720 520" style={{ width: '100%', maxWidth: 720 }}>
        {/* Encoder side */}
        <rect {...blockStyle('enc-label', 30, 10, 280, 30, '#1e3a5f')}
          onMouseEnter={() => setHoveredBlock('enc-label')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={170} y={30} textAnchor="middle" fill="#93c5fd" fontSize={13} fontWeight={700}>ENCODER</text>

        <rect {...blockStyle('enc-input', 80, 60, 180, 32, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('enc-input')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={170} y={81} textAnchor="middle" fill="#fff" fontSize={11}>Input Embedding</text>

        <rect {...blockStyle('enc-pos', 80, 105, 180, 32, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('enc-pos')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={170} y={126} textAnchor="middle" fill="#fff" fontSize={11}>+ Positional Encoding</text>

        <motion.rect {...blockStyle('enc-mha', 80, 155, 180, 36, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('enc-mha')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={170} y={178} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Multi-Head Attention</text>

        <rect {...blockStyle('enc-an1', 80, 205, 180, 28, '#64748b')}
          onMouseEnter={() => setHoveredBlock('enc-an1')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={170} y={224} textAnchor="middle" fill="#fff" fontSize={10}>Add & Norm</text>

        <motion.rect {...blockStyle('enc-ff', 80, 247, 180, 36, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('enc-ff')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={170} y={270} textAnchor="middle" fill="#fff" fontSize={11}>Feed Forward</text>

        <rect {...blockStyle('enc-an2', 80, 297, 180, 28, '#64748b')}
          onMouseEnter={() => setHoveredBlock('enc-an2')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={170} y={316} textAnchor="middle" fill="#fff" fontSize={10}>Add & Norm</text>

        <text x={170} y={355} textAnchor="middle" fill="#64748b" fontSize={10} fontStyle="italic">x N layers</text>

        {/* Arrows encoder */}
        <line x1={170} y1={92} x2={170} y2={105} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={170} y1={137} x2={170} y2={155} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={170} y1={191} x2={170} y2={205} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={170} y1={233} x2={170} y2={247} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={170} y1={283} x2={170} y2={297} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />

        {/* Decoder side */}
        <rect {...blockStyle('dec-label', 410, 10, 280, 30, '#2d1b69')}
          onMouseEnter={() => setHoveredBlock('dec-label')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={550} y={30} textAnchor="middle" fill="#c4b5fd" fontSize={13} fontWeight={700}>DECODER</text>

        <rect {...blockStyle('dec-input', 460, 60, 180, 32, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('dec-input')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={550} y={81} textAnchor="middle" fill="#fff" fontSize={11}>Output Embedding</text>

        <rect {...blockStyle('dec-pos', 460, 105, 180, 32, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('dec-pos')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={550} y={126} textAnchor="middle" fill="#fff" fontSize={11}>+ Positional Encoding</text>

        <motion.rect {...blockStyle('dec-mmha', 460, 155, 180, 36, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('dec-mmha')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={550} y={178} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Masked Multi-Head Attn</text>

        <rect {...blockStyle('dec-an1', 460, 205, 180, 28, '#64748b')}
          onMouseEnter={() => setHoveredBlock('dec-an1')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={550} y={224} textAnchor="middle" fill="#fff" fontSize={10}>Add & Norm</text>

        <motion.rect {...blockStyle('dec-cross', 460, 247, 180, 36, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('dec-cross')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={550} y={270} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Cross-Attention</text>

        <rect {...blockStyle('dec-an2', 460, 297, 180, 28, '#64748b')}
          onMouseEnter={() => setHoveredBlock('dec-an2')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={550} y={316} textAnchor="middle" fill="#fff" fontSize={10}>Add & Norm</text>

        <rect {...blockStyle('dec-ff', 460, 339, 180, 36, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('dec-ff')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={550} y={362} textAnchor="middle" fill="#fff" fontSize={11}>Feed Forward</text>

        <rect {...blockStyle('dec-an3', 460, 389, 180, 28, '#64748b')}
          onMouseEnter={() => setHoveredBlock('dec-an3')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={550} y={408} textAnchor="middle" fill="#fff" fontSize={10}>Add & Norm</text>

        <rect {...blockStyle('dec-linear', 460, 435, 180, 32, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('dec-linear')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={550} y={456} textAnchor="middle" fill="#fff" fontSize={11}>Linear + Softmax</text>

        <text x={550} y={495} textAnchor="middle" fill="#10b981" fontSize={12} fontWeight={700}>Output Probabilities</text>

        {/* Arrows decoder */}
        <line x1={550} y1={92} x2={550} y2={105} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={550} y1={137} x2={550} y2={155} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={550} y1={191} x2={550} y2={205} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={550} y1={233} x2={550} y2={247} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={550} y1={283} x2={550} y2={297} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={550} y1={325} x2={550} y2={339} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={550} y1={375} x2={550} y2={389} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={550} y1={417} x2={550} y2={435} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />
        <line x1={550} y1={467} x2={550} y2={485} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#arrowhead)" />

        {/* Cross-attention arrow from encoder to decoder */}
        <motion.path d="M 260 310 C 360 310, 360 265, 460 265"
          fill="none" stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.6 }} viewport={{ once: true }} />
        <text x={360} y={295} textAnchor="middle" fill="#f59e0b" fontSize={9}>K, V</text>

        {/* Arrowhead marker */}
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}

/* ─── RAG Pipeline Diagram ─── */
function RAGPipelineDiagram() {
  const [hoveredBlock, setHoveredBlock] = useState(null);

  const boxStyle = (id, fill) => ({
    rx: 8,
    fill: hoveredBlock === id ? fill : `${fill}bb`,
    stroke: hoveredBlock === id ? '#fff' : fill,
    strokeWidth: hoveredBlock === id ? 2.5 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">RAG Pipeline Architecture</div>
      <svg viewBox="0 0 800 320" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="rag-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* User Query */}
        <motion.rect {...boxStyle('query', '#3b82f6')} x={20} y={120} width={110} height={50}
          onMouseEnter={() => setHoveredBlock('query')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={75} y={150} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>User Query</text>

        {/* Embedding */}
        <motion.rect {...boxStyle('embed', '#8b5cf6')} x={170} y={120} width={110} height={50}
          onMouseEnter={() => setHoveredBlock('embed')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={225} y={145} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Embedding</text>
        <text x={225} y={160} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Model</text>

        {/* Vector DB */}
        <motion.rect {...boxStyle('vectordb', '#10b981')} x={320} y={120} width={110} height={50}
          onMouseEnter={() => setHoveredBlock('vectordb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={375} y={145} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Vector DB</text>
        <text x={375} y={160} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Similarity Search</text>

        {/* Retrieved Docs */}
        <motion.rect {...boxStyle('docs', '#06b6d4')} x={470} y={120} width={110} height={50}
          onMouseEnter={() => setHoveredBlock('docs')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={525} y={145} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Retrieved</text>
        <text x={525} y={160} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Documents</text>

        {/* LLM */}
        <motion.rect {...boxStyle('llm', '#f59e0b')} x={620} y={120} width={110} height={50}
          onMouseEnter={() => setHoveredBlock('llm')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={675} y={145} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>LLM</text>
        <text x={675} y={160} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Generation</text>

        {/* Response */}
        <motion.rect {...boxStyle('response', '#ef4444')} x={620} y={230} width={110} height={50}
          onMouseEnter={() => setHoveredBlock('response')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.75 }} viewport={{ once: true }} />
        <text x={675} y={260} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>Response</text>

        {/* Document Store (top) */}
        <motion.rect {...boxStyle('docstore', '#64748b')} x={320} y={20} width={110} height={50}
          onMouseEnter={() => setHoveredBlock('docstore')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={375} y={45} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Document</text>
        <text x={375} y={60} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Store / Chunks</text>

        {/* Reranker */}
        <motion.rect {...boxStyle('reranker', '#a855f7')} x={470} y={230} width={110} height={50}
          onMouseEnter={() => setHoveredBlock('reranker')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={525} y={255} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Reranker</text>
        <text x={525} y={270} textAnchor="middle" fill="#e2e8f0" fontSize={9}>(Optional)</text>

        {/* Arrows */}
        <line x1={130} y1={145} x2={170} y2={145} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#rag-arrow)" />
        <line x1={280} y1={145} x2={320} y2={145} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#rag-arrow)" />
        <line x1={430} y1={145} x2={470} y2={145} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#rag-arrow)" />
        <line x1={580} y1={145} x2={620} y2={145} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#rag-arrow)" />
        <line x1={675} y1={170} x2={675} y2={230} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#rag-arrow)" />
        <line x1={375} y1={70} x2={375} y2={120} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#rag-arrow)" />
        <line x1={525} y1={170} x2={525} y2={230} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#rag-arrow)" />
        <line x1={580} y1={255} x2={620} y2={255} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#rag-arrow)" />

        {/* Labels on arrows */}
        <text x={150} y={137} textAnchor="middle" fill="#64748b" fontSize={8}>encode</text>
        <text x={300} y={137} textAnchor="middle" fill="#64748b" fontSize={8}>search</text>
        <text x={450} y={137} textAnchor="middle" fill="#64748b" fontSize={8}>top-k</text>
        <text x={600} y={137} textAnchor="middle" fill="#64748b" fontSize={8}>context</text>
      </svg>
    </div>
  );
}

/* ─── Neural Network Diagram ─── */
function NeuralNetworkDiagram() {
  const [hoveredLayer, setHoveredLayer] = useState(null);

  const layers = [
    { name: 'Input', neurons: 4, x: 120, color: '#3b82f6' },
    { name: 'Hidden 1', neurons: 6, x: 280, color: '#8b5cf6' },
    { name: 'Hidden 2', neurons: 6, x: 440, color: '#8b5cf6' },
    { name: 'Output', neurons: 3, x: 600, color: '#10b981' },
  ];

  const getNeuronY = (total, index, centerY) => {
    const spacing = 45;
    const startY = centerY - ((total - 1) * spacing) / 2;
    return startY + index * spacing;
  };

  const centerY = 170;

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Feedforward Neural Network</div>
      <svg viewBox="0 0 720 340" style={{ width: '100%', maxWidth: 720 }}>
        {/* Connection lines */}
        {layers.slice(0, -1).map((layer, li) => {
          const nextLayer = layers[li + 1];
          const lines = [];
          for (let i = 0; i < layer.neurons; i++) {
            for (let j = 0; j < nextLayer.neurons; j++) {
              lines.push(
                <motion.line
                  key={`${li}-${i}-${j}`}
                  x1={layer.x} y1={getNeuronY(layer.neurons, i, centerY)}
                  x2={nextLayer.x} y2={getNeuronY(nextLayer.neurons, j, centerY)}
                  stroke={hoveredLayer === li || hoveredLayer === li + 1 ? '#475569' : '#334155'}
                  strokeWidth={0.8}
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                  transition={{ delay: li * 0.2 + 0.1 }} viewport={{ once: true }}
                />
              );
            }
          }
          return lines;
        })}

        {/* Neurons */}
        {layers.map((layer, li) =>
          Array.from({ length: layer.neurons }, (_, ni) => (
            <motion.circle
              key={`n-${li}-${ni}`}
              cx={layer.x} cy={getNeuronY(layer.neurons, ni, centerY)}
              r={hoveredLayer === li ? 16 : 14}
              fill={hoveredLayer === li ? layer.color : `${layer.color}99`}
              stroke={layer.color} strokeWidth={2}
              cursor="pointer"
              onMouseEnter={() => setHoveredLayer(li)}
              onMouseLeave={() => setHoveredLayer(null)}
              initial={{ scale: 0 }} whileInView={{ scale: 1 }}
              transition={{ delay: li * 0.15 + ni * 0.05 }} viewport={{ once: true }}
            />
          ))
        )}

        {/* Layer labels */}
        {layers.map((layer, li) => (
          <text key={`label-${li}`} x={layer.x} y={320} textAnchor="middle" fill="#94a3b8" fontSize={11} fontWeight={600}>
            {layer.name}
          </text>
        ))}

        {/* Arrows between layers */}
        <text x={200} y={25} textAnchor="middle" fill="#64748b" fontSize={10}>weights</text>
        <text x={360} y={25} textAnchor="middle" fill="#64748b" fontSize={10}>weights</text>
        <text x={520} y={25} textAnchor="middle" fill="#64748b" fontSize={10}>weights</text>
      </svg>
    </div>
  );
}

/* ─── ReAct Agent Loop Diagram ─── */
function ReActAgentDiagram() {
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">ReAct Agent Loop (Thought-Action-Observation)</div>
      <svg viewBox="0 0 600 400" style={{ width: '100%', maxWidth: 600 }}>
        <defs>
          <marker id="react-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* User Input */}
        <motion.rect x={230} y={10} width={140} height={40} rx={8}
          fill={hoveredStep === 'input' ? '#64748b' : '#475569'}
          stroke={hoveredStep === 'input' ? '#fff' : '#64748b'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('input')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} viewport={{ once: true }}
        />
        <text x={300} y={35} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>User Input</text>

        {/* Thought */}
        <motion.rect x={100} y={120} width={150} height={55} rx={10}
          fill={hoveredStep === 'thought' ? '#3b82f6' : '#3b82f6aa'}
          stroke={hoveredStep === 'thought' ? '#fff' : '#3b82f6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('thought')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }}
        />
        <text x={175} y={147} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Thought</text>
        <text x={175} y={163} textAnchor="middle" fill="#dbeafe" fontSize={9}>Reason about task</text>

        {/* Action */}
        <motion.rect x={350} y={120} width={150} height={55} rx={10}
          fill={hoveredStep === 'action' ? '#f59e0b' : '#f59e0baa'}
          stroke={hoveredStep === 'action' ? '#fff' : '#f59e0b'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('action')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }}
        />
        <text x={425} y={147} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Action</text>
        <text x={425} y={163} textAnchor="middle" fill="#fef3c7" fontSize={9}>Call tool / API</text>

        {/* Observation */}
        <motion.rect x={225} y={250} width={150} height={55} rx={10}
          fill={hoveredStep === 'observation' ? '#10b981' : '#10b981aa'}
          stroke={hoveredStep === 'observation' ? '#fff' : '#10b981'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('observation')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }}
        />
        <text x={300} y={277} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Observation</text>
        <text x={300} y={293} textAnchor="middle" fill="#d1fae5" fontSize={9}>Parse result</text>

        {/* Final Answer */}
        <motion.rect x={230} y={350} width={140} height={40} rx={8}
          fill={hoveredStep === 'answer' ? '#ef4444' : '#ef4444aa'}
          stroke={hoveredStep === 'answer' ? '#fff' : '#ef4444'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('answer')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} viewport={{ once: true }}
        />
        <text x={300} y={375} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>Final Answer</text>

        {/* Arrows */}
        <line x1={300} y1={50} x2={300} y2={100} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#react-arrow)" />
        <line x1={265} y1={100} x2={200} y2={120} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#react-arrow)" />

        <motion.line x1={250} y1={147} x2={350} y2={147} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#react-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />

        <motion.line x1={425} y1={175} x2={350} y2={250} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#react-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />

        {/* Loop arrow back from Observation to Thought */}
        <motion.path d="M 225 277 C 80 277, 80 147, 100 147"
          fill="none" stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 3" markerEnd="url(#react-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.8 }} viewport={{ once: true }} />
        <text x={60} y={215} textAnchor="middle" fill="#f59e0b" fontSize={9} fontWeight={600}>Loop</text>

        {/* Arrow to final answer */}
        <line x1={300} y1={305} x2={300} y2={350} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#react-arrow)" />
        <text x={330} y={335} fill="#64748b" fontSize={9}>done?</text>

        {/* Tools box */}
        <motion.rect x={490} y={220} width={90} height={35} rx={6}
          fill="#1e293b" stroke="#64748b" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={535} y={242} textAnchor="middle" fill="#94a3b8" fontSize={10}>Tools / APIs</text>
        <line x1={490} y1={237} x2={450} y2={175} stroke="#64748b" strokeWidth={1} strokeDasharray="4 2" />
      </svg>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */
function AIMLInterviewPrep() {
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
        {/* ─── Table of Contents ─── */}
        <aside style={{ width: 220, flexShrink: 0, position: 'sticky', top: 'calc(var(--nav-height) + 24px)' }} className="toc-sidebar">
          <style>{`@media (max-width: 1024px) { .toc-sidebar { display: none !important; } }`}</style>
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

        {/* ─── Main Content ─── */}
        <main className="problem-detail" style={{ flex: 1, minWidth: 0 }}>
          <Link to="/problems" className="back-link">&larr; Back to Problems</Link>

          <motion.div
            className="problem-detail__header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="problem-detail__difficulty problem-detail__difficulty--hard">Advanced</span>
            <h1 className="problem-detail__title">AI/ML/LLM Interview Prep</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 90 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, OpenAI, Amazon, Microsoft</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">AI/ML</span>
              <span className="tag tag--distributed">Deep Learning</span>
              <span className="tag tag--cloud">LLMs</span>
              <span className="tag tag--scalability">MLOps</span>
              <span className="tag tag--api">Prompt Engineering</span>
            </div>
          </motion.div>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 1: SUMMARY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="summary">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📋</span> Quick Summary
              </h2>
              <div className="summary-box">
                <div className="summary-box__title">AI/ML/LLM Interview Prep at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      Comprehensive preparation guide covering ML fundamentals, deep learning, transformer architecture, large language models, prompt engineering, RAG systems, embeddings, fine-tuning strategies, AI agents, MLOps, and system design for AI-intensive roles at top tech companies.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      AI/ML engineering interviews have evolved dramatically since 2023. Candidates now need to understand not only classical ML and deep learning, but also LLM internals, prompt engineering, RAG architectures, fine-tuning trade-offs, AI agent design patterns, and production MLOps. This guide bridges theory and practice.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">
                      LLMs with 405B+ parameters, trillion-token training datasets, 200K+ context windows, sub-100ms inference latency requirements, millions of daily API calls, petabyte-scale vector databases.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      Transformers, self-attention, backpropagation, gradient descent, tokenization, embeddings, vector search, RAG pipelines, LoRA/QLoRA fine-tuning, RLHF, ReAct agents, model serving, A/B testing, data drift detection, responsible AI.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide is organized from foundational ML concepts through advanced LLM topics. Each section includes theory, practical examples, code snippets, comparison tables, and interview-style questions. Use the table of contents to jump to areas where you need the most preparation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: ML FUNDAMENTALS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="ml-fundamentals">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🧠</span> ML Fundamentals
              </h2>

              <h3>Learning Paradigms</h3>
              <p>Machine learning is broadly divided into three paradigms, each suited to different types of problems:</p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Paradigm</th>
                      <th>Definition</th>
                      <th>Data</th>
                      <th>Examples</th>
                      <th>Key Algorithms</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Supervised Learning</strong></td>
                      <td>Learn mapping from inputs to labeled outputs</td>
                      <td>Labeled (X, y) pairs</td>
                      <td>Spam detection, image classification, price prediction</td>
                      <td>Linear/Logistic Regression, SVM, Random Forest, XGBoost, Neural Networks</td>
                    </tr>
                    <tr>
                      <td><strong>Unsupervised Learning</strong></td>
                      <td>Discover hidden patterns in unlabeled data</td>
                      <td>Unlabeled X only</td>
                      <td>Customer segmentation, anomaly detection, topic modeling</td>
                      <td>K-Means, DBSCAN, PCA, Autoencoders, GMMs</td>
                    </tr>
                    <tr>
                      <td><strong>Reinforcement Learning</strong></td>
                      <td>Learn optimal actions through reward signals</td>
                      <td>State-action-reward sequences</td>
                      <td>Game playing, robotics, recommendation, RLHF for LLMs</td>
                      <td>Q-Learning, PPO, A3C, DQN, SAC</td>
                    </tr>
                    <tr>
                      <td><strong>Self-Supervised</strong></td>
                      <td>Create supervision signal from unlabeled data</td>
                      <td>Unlabeled with pseudo-labels</td>
                      <td>Language model pre-training, contrastive learning</td>
                      <td>BERT (MLM), GPT (CLM), SimCLR, DINO</td>
                    </tr>
                    <tr>
                      <td><strong>Semi-Supervised</strong></td>
                      <td>Combine small labeled + large unlabeled data</td>
                      <td>Mix of labeled and unlabeled</td>
                      <td>Medical imaging with few annotations</td>
                      <td>Label Propagation, MixMatch, FixMatch</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Bias-Variance Trade-off</h3>
              <p>
                The bias-variance trade-off is one of the most fundamental concepts in ML. <strong>Bias</strong> measures how far off the model's predictions are from the correct values on average (systematic error). <strong>Variance</strong> measures how much the model's predictions vary for different training sets (sensitivity to training data).
              </p>
              <p>
                Total Error = Bias² + Variance + Irreducible Error. The goal is to find the sweet spot: low enough bias to capture the true pattern, and low enough variance to generalize to unseen data.
              </p>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> High bias = underfitting (model too simple). High variance = overfitting (model too complex). Use learning curves to diagnose: if training and validation errors are both high, you have high bias. If training error is low but validation error is high, you have high variance.
                </div>
              </div>

              <div className="code-block">
{`# Diagnosing bias vs variance with learning curves
from sklearn.model_selection import learning_curve
import numpy as np

train_sizes, train_scores, val_scores = learning_curve(
    estimator=model,
    X=X_train, y=y_train,
    train_sizes=np.linspace(0.1, 1.0, 10),
    cv=5, scoring='accuracy', n_jobs=-1
)

# High bias: both curves plateau at low accuracy
# High variance: large gap between train (high) and val (low)
train_mean = np.mean(train_scores, axis=1)
val_mean = np.mean(val_scores, axis=1)

# Remedies for high bias:
#   - Add more features / polynomial features
#   - Use a more complex model
#   - Reduce regularization

# Remedies for high variance:
#   - Get more training data
#   - Reduce model complexity
#   - Increase regularization
#   - Use dropout (for neural networks)
#   - Use ensemble methods (bagging)`}
              </div>

              <h3>Regularization</h3>
              <p>Regularization techniques prevent overfitting by adding constraints or penalties to the model:</p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Technique</th>
                      <th>How It Works</th>
                      <th>When to Use</th>
                      <th>Formula</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>L1 (Lasso)</strong></td>
                      <td>Adds sum of absolute weights to loss</td>
                      <td>Feature selection; produces sparse weights</td>
                      <td>Loss + λ Σ|wᵢ|</td>
                    </tr>
                    <tr>
                      <td><strong>L2 (Ridge)</strong></td>
                      <td>Adds sum of squared weights to loss</td>
                      <td>When all features might be relevant; prevents large weights</td>
                      <td>Loss + λ Σwᵢ²</td>
                    </tr>
                    <tr>
                      <td><strong>Elastic Net</strong></td>
                      <td>Combination of L1 and L2</td>
                      <td>When there are correlated features</td>
                      <td>Loss + λ₁ Σ|wᵢ| + λ₂ Σwᵢ²</td>
                    </tr>
                    <tr>
                      <td><strong>Dropout</strong></td>
                      <td>Randomly zero out neurons during training</td>
                      <td>Neural networks; typically 0.1-0.5 rate</td>
                      <td>Mask ~ Bernoulli(p)</td>
                    </tr>
                    <tr>
                      <td><strong>Early Stopping</strong></td>
                      <td>Stop training when validation loss increases</td>
                      <td>Any iterative training process</td>
                      <td>Monitor val_loss patience</td>
                    </tr>
                    <tr>
                      <td><strong>Data Augmentation</strong></td>
                      <td>Create variations of training examples</td>
                      <td>Image/text data with limited samples</td>
                      <td>Transform(x) for each sample</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Cross-Validation</h3>
              <p>
                Cross-validation provides a robust estimate of model performance by training and evaluating on different subsets of data. The most common approach is <strong>k-fold cross-validation</strong>, where the dataset is split into k equal parts. The model is trained k times, each time holding out a different fold as the validation set.
              </p>

              <div className="code-block">
{`# K-Fold Cross-Validation
from sklearn.model_selection import cross_val_score, StratifiedKFold

# Standard k-fold
scores = cross_val_score(model, X, y, cv=5, scoring='accuracy')
print(f"Mean accuracy: {scores.mean():.4f} (+/- {scores.std()*2:.4f})")

# Stratified k-fold (preserves class distribution)
skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(model, X, y, cv=skf, scoring='f1_weighted')

# Time-series cross-validation (no future data leakage)
from sklearn.model_selection import TimeSeriesSplit
tscv = TimeSeriesSplit(n_splits=5)
for train_idx, val_idx in tscv.split(X):
    X_train, X_val = X[train_idx], X[val_idx]
    y_train, y_val = y[train_idx], y[val_idx]
    model.fit(X_train, y_train)
    score = model.score(X_val, y_val)`}
              </div>

              <h3>Feature Engineering</h3>
              <p>Feature engineering is often the most impactful step in building ML models. Key techniques include:</p>
              <ul>
                <li><strong>Numerical scaling:</strong> StandardScaler (z-score), MinMaxScaler (0-1 range), RobustScaler (handles outliers)</li>
                <li><strong>Categorical encoding:</strong> One-hot, label encoding, target encoding, frequency encoding</li>
                <li><strong>Missing value handling:</strong> Mean/median imputation, KNN imputation, indicator variables</li>
                <li><strong>Feature creation:</strong> Polynomial features, interaction terms, domain-specific ratios</li>
                <li><strong>Dimensionality reduction:</strong> PCA, t-SNE, UMAP for visualization and denoising</li>
                <li><strong>Text features:</strong> TF-IDF, bag-of-words, n-grams, embeddings</li>
                <li><strong>Time features:</strong> Day-of-week, month, cyclical encoding (sin/cos), lag features, rolling statistics</li>
              </ul>

              <h3>ML Algorithm Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Type</th>
                      <th>Use Case</th>
                      <th>Pros</th>
                      <th>Cons</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Linear Regression</strong></td>
                      <td>Supervised (Regression)</td>
                      <td>Price prediction, trend analysis</td>
                      <td>Interpretable, fast, good baseline</td>
                      <td>Assumes linearity, sensitive to outliers</td>
                    </tr>
                    <tr>
                      <td><strong>Logistic Regression</strong></td>
                      <td>Supervised (Classification)</td>
                      <td>Binary classification, click prediction</td>
                      <td>Interpretable, probabilistic output, fast</td>
                      <td>Linear decision boundary only</td>
                    </tr>
                    <tr>
                      <td><strong>Decision Tree</strong></td>
                      <td>Supervised (Both)</td>
                      <td>Feature importance, rule extraction</td>
                      <td>Interpretable, handles non-linear data</td>
                      <td>Overfits easily, unstable</td>
                    </tr>
                    <tr>
                      <td><strong>Random Forest</strong></td>
                      <td>Supervised (Both)</td>
                      <td>General-purpose, tabular data</td>
                      <td>Robust, handles missing data, feature importance</td>
                      <td>Slow inference, large models, black box</td>
                    </tr>
                    <tr>
                      <td><strong>XGBoost / LightGBM</strong></td>
                      <td>Supervised (Both)</td>
                      <td>Tabular data, Kaggle competitions</td>
                      <td>State-of-art for tabular, fast, handles missing data</td>
                      <td>Requires tuning, can overfit with small data</td>
                    </tr>
                    <tr>
                      <td><strong>SVM</strong></td>
                      <td>Supervised (Classification)</td>
                      <td>Text classification, small datasets</td>
                      <td>Effective in high dimensions, kernel trick</td>
                      <td>Slow on large datasets, sensitive to scaling</td>
                    </tr>
                    <tr>
                      <td><strong>K-Nearest Neighbors</strong></td>
                      <td>Supervised (Both)</td>
                      <td>Recommendation, anomaly detection</td>
                      <td>Simple, no training phase, non-parametric</td>
                      <td>Slow inference, curse of dimensionality</td>
                    </tr>
                    <tr>
                      <td><strong>K-Means</strong></td>
                      <td>Unsupervised (Clustering)</td>
                      <td>Customer segmentation, image compression</td>
                      <td>Fast, scalable, simple</td>
                      <td>Assumes spherical clusters, must specify k</td>
                    </tr>
                    <tr>
                      <td><strong>DBSCAN</strong></td>
                      <td>Unsupervised (Clustering)</td>
                      <td>Anomaly detection, spatial clustering</td>
                      <td>Finds arbitrary shapes, detects outliers</td>
                      <td>Sensitive to parameters, struggles with varying density</td>
                    </tr>
                    <tr>
                      <td><strong>PCA</strong></td>
                      <td>Unsupervised (Dim. Reduction)</td>
                      <td>Feature compression, visualization, denoising</td>
                      <td>Linear, fast, well-understood theory</td>
                      <td>Assumes linear relationships, loses interpretability</td>
                    </tr>
                    <tr>
                      <td><strong>Neural Network</strong></td>
                      <td>Supervised (Both)</td>
                      <td>Images, text, audio, complex patterns</td>
                      <td>Universal approximator, learns representations</td>
                      <td>Data hungry, computationally expensive, black box</td>
                    </tr>
                    <tr>
                      <td><strong>Naive Bayes</strong></td>
                      <td>Supervised (Classification)</td>
                      <td>Text classification, spam filtering</td>
                      <td>Very fast, works with small data, probabilistic</td>
                      <td>Assumes feature independence (rarely true)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: DEEP LEARNING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="deep-learning">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔬</span> Deep Learning
              </h2>

              <NeuralNetworkDiagram />

              <h3>Neural Network Architecture</h3>
              <p>
                A neural network consists of layers of interconnected neurons (nodes). Each neuron computes a weighted sum of its inputs, adds a bias, and passes the result through a non-linear activation function. The key components are:
              </p>
              <ul>
                <li><strong>Input Layer:</strong> Receives raw features (one neuron per feature)</li>
                <li><strong>Hidden Layers:</strong> Learn intermediate representations. More layers = deeper network = ability to learn more abstract features</li>
                <li><strong>Output Layer:</strong> Produces final predictions. Single neuron for regression/binary classification, multiple neurons with softmax for multi-class</li>
                <li><strong>Weights and Biases:</strong> Learnable parameters optimized during training</li>
                <li><strong>Activation Functions:</strong> Introduce non-linearity (ReLU, sigmoid, tanh, GELU)</li>
              </ul>

              <h3>Backpropagation</h3>
              <p>
                Backpropagation is the algorithm used to train neural networks. It computes the gradient of the loss function with respect to each weight by applying the chain rule of calculus backward through the network. The process has two phases:
              </p>
              <ol>
                <li><strong>Forward pass:</strong> Input flows through the network, producing predictions</li>
                <li><strong>Backward pass:</strong> Error is propagated backward, computing gradients for each weight</li>
              </ol>
              <p>These gradients are then used by an optimizer (SGD, Adam, AdamW) to update the weights.</p>

              <div className="code-block">
{`# Simple neural network training loop in PyTorch
import torch
import torch.nn as nn
import torch.optim as optim

class SimpleNN(nn.Module):
    def __init__(self, input_dim, hidden_dim, output_dim):
        super().__init__()
        self.layers = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(hidden_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(hidden_dim, output_dim)
        )

    def forward(self, x):
        return self.layers(x)

model = SimpleNN(784, 256, 10)
optimizer = optim.Adam(model.parameters(), lr=1e-3, weight_decay=1e-4)
criterion = nn.CrossEntropyLoss()

# Training loop
for epoch in range(100):
    model.train()
    for batch_x, batch_y in train_loader:
        optimizer.zero_grad()          # Clear previous gradients
        predictions = model(batch_x)   # Forward pass
        loss = criterion(predictions, batch_y)  # Compute loss
        loss.backward()                # Backward pass (compute gradients)
        torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
        optimizer.step()               # Update weights`}
              </div>

              <h3>Activation Functions</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Function</th>
                      <th>Formula</th>
                      <th>Range</th>
                      <th>Pros</th>
                      <th>Cons</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>ReLU</strong></td>
                      <td>max(0, x)</td>
                      <td>[0, +inf)</td>
                      <td>Fast, sparse activations, no vanishing gradient</td>
                      <td>Dying ReLU problem</td>
                      <td>Default for hidden layers</td>
                    </tr>
                    <tr>
                      <td><strong>Leaky ReLU</strong></td>
                      <td>max(0.01x, x)</td>
                      <td>(-inf, +inf)</td>
                      <td>Fixes dying ReLU</td>
                      <td>Extra hyperparameter</td>
                      <td>When ReLU causes dead neurons</td>
                    </tr>
                    <tr>
                      <td><strong>GELU</strong></td>
                      <td>x * Phi(x)</td>
                      <td>(-0.17, +inf)</td>
                      <td>Smooth, used in transformers</td>
                      <td>Computationally expensive</td>
                      <td>Transformers (GPT, BERT)</td>
                    </tr>
                    <tr>
                      <td><strong>Sigmoid</strong></td>
                      <td>1 / (1 + e^-x)</td>
                      <td>(0, 1)</td>
                      <td>Probabilistic output</td>
                      <td>Vanishing gradient, not zero-centered</td>
                      <td>Binary output, gates (LSTM)</td>
                    </tr>
                    <tr>
                      <td><strong>Tanh</strong></td>
                      <td>(e^x - e^-x) / (e^x + e^-x)</td>
                      <td>(-1, 1)</td>
                      <td>Zero-centered</td>
                      <td>Vanishing gradient</td>
                      <td>RNNs, normalization</td>
                    </tr>
                    <tr>
                      <td><strong>Softmax</strong></td>
                      <td>e^xi / sum(e^xj)</td>
                      <td>(0, 1), sum=1</td>
                      <td>Probability distribution</td>
                      <td>Numerical instability</td>
                      <td>Multi-class output layer</td>
                    </tr>
                    <tr>
                      <td><strong>SiLU / Swish</strong></td>
                      <td>x * sigmoid(x)</td>
                      <td>(-0.28, +inf)</td>
                      <td>Smooth, self-gated</td>
                      <td>Computationally expensive</td>
                      <td>Modern architectures (EfficientNet)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>CNN (Convolutional Neural Networks)</h3>
              <p>
                CNNs are specialized for grid-like data (images, spectrograms). They use convolutional filters (kernels) that slide over the input to detect local patterns. Key concepts:
              </p>
              <ul>
                <li><strong>Convolutional Layer:</strong> Applies learnable filters to extract features (edges, textures, objects)</li>
                <li><strong>Pooling Layer:</strong> Reduces spatial dimensions (max pooling, average pooling)</li>
                <li><strong>Stride and Padding:</strong> Control the filter movement and output size</li>
                <li><strong>Common architectures:</strong> LeNet, AlexNet, VGG, ResNet (skip connections), Inception, EfficientNet</li>
              </ul>

              <div className="code-block">
{`# CNN for image classification in PyTorch
class ConvNet(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()
        self.features = nn.Sequential(
            nn.Conv2d(3, 32, kernel_size=3, padding=1),  # 32x32 -> 32x32
            nn.BatchNorm2d(32),
            nn.ReLU(),
            nn.MaxPool2d(2),                              # 32x32 -> 16x16
            nn.Conv2d(32, 64, kernel_size=3, padding=1),  # 16x16 -> 16x16
            nn.BatchNorm2d(64),
            nn.ReLU(),
            nn.MaxPool2d(2),                              # 16x16 -> 8x8
            nn.Conv2d(64, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(),
            nn.AdaptiveAvgPool2d(1),                      # Global average pooling
        )
        self.classifier = nn.Sequential(
            nn.Flatten(),
            nn.Linear(128, num_classes)
        )

    def forward(self, x):
        x = self.features(x)
        return self.classifier(x)`}
              </div>

              <h3>RNN, LSTM, and GRU</h3>
              <p>
                Recurrent neural networks process sequential data by maintaining a hidden state that captures information from previous time steps. However, vanilla RNNs suffer from the <strong>vanishing gradient problem</strong>, making it hard to learn long-range dependencies.
              </p>
              <p>
                <strong>LSTM (Long Short-Term Memory)</strong> solves this with a cell state and three gates: forget gate (what to discard), input gate (what to store), and output gate (what to output). <strong>GRU (Gated Recurrent Unit)</strong> is a simplified version with two gates (reset and update) that often performs comparably.
              </p>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Interview Note:</strong> While RNNs/LSTMs were the go-to for NLP tasks before 2017, Transformers have largely replaced them for most language tasks. However, RNNs remain relevant for certain streaming and edge deployment scenarios. Recent architectures like Mamba (state-space models) are also emerging as alternatives to Transformers for long sequences.
                </div>
              </div>

              <h3>Batch Normalization and Layer Normalization</h3>
              <p>
                <strong>Batch Normalization</strong> normalizes activations across the batch dimension during training, reducing internal covariate shift and enabling faster training with higher learning rates. It computes mean and variance per-feature across the batch.
              </p>
              <p>
                <strong>Layer Normalization</strong> normalizes across features for each individual sample, making it independent of batch size. This is the standard in Transformers because it works with variable-length sequences and is batch-size agnostic.
              </p>

              <div className="code-block">
{`# Batch Norm vs Layer Norm
# BatchNorm: normalize across batch for each feature
# Input shape: (batch_size, features) or (batch_size, channels, H, W)
bn = nn.BatchNorm1d(256)  # For MLPs
bn2d = nn.BatchNorm2d(64) # For CNNs

# LayerNorm: normalize across features for each sample
# Used in Transformers
ln = nn.LayerNorm(768)  # For transformer hidden size 768

# RMSNorm: used in LLaMA and modern LLMs (simpler, no mean subtraction)
class RMSNorm(nn.Module):
    def __init__(self, dim, eps=1e-6):
        super().__init__()
        self.eps = eps
        self.weight = nn.Parameter(torch.ones(dim))

    def forward(self, x):
        rms = torch.sqrt(torch.mean(x ** 2, dim=-1, keepdim=True) + self.eps)
        return x / rms * self.weight`}
              </div>

              <h3>Optimizers</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Optimizer</th>
                      <th>Key Idea</th>
                      <th>Learning Rate</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>SGD</strong></td>
                      <td>Update using gradient of mini-batch</td>
                      <td>Requires careful tuning + scheduler</td>
                      <td>CNNs, when you want precise control</td>
                    </tr>
                    <tr>
                      <td><strong>SGD + Momentum</strong></td>
                      <td>Adds velocity term for faster convergence</td>
                      <td>Typically 0.01-0.1 with momentum 0.9</td>
                      <td>Most deep learning tasks</td>
                    </tr>
                    <tr>
                      <td><strong>Adam</strong></td>
                      <td>Adaptive learning rate per-parameter</td>
                      <td>Default 1e-3, often works out of the box</td>
                      <td>General purpose, NLP, GANs</td>
                    </tr>
                    <tr>
                      <td><strong>AdamW</strong></td>
                      <td>Adam with decoupled weight decay</td>
                      <td>Default 1e-3 to 5e-5</td>
                      <td>Transformers, LLM fine-tuning</td>
                    </tr>
                    <tr>
                      <td><strong>Adafactor</strong></td>
                      <td>Memory-efficient adaptive optimizer</td>
                      <td>Often with LR warmup</td>
                      <td>Very large models (memory constrained)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: TRANSFORMERS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="transformers">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚡</span> Transformer Architecture
              </h2>

              <p>
                The Transformer architecture, introduced in the 2017 paper "Attention Is All You Need" by Vaswani et al., revolutionized NLP and eventually all of deep learning. It replaced recurrence with <strong>self-attention</strong>, enabling parallel processing of sequences and capturing long-range dependencies more effectively.
              </p>

              <TransformerDiagram />

              <h3>Self-Attention Mechanism</h3>
              <p>
                Self-attention computes a weighted representation of all positions in a sequence. For each position, it asks: "How much should I attend to every other position?" The mechanism uses three learned projections:
              </p>
              <ul>
                <li><strong>Query (Q):</strong> "What am I looking for?"</li>
                <li><strong>Key (K):</strong> "What do I contain?"</li>
                <li><strong>Value (V):</strong> "What information do I provide?"</li>
              </ul>
              <p>
                Attention(Q, K, V) = softmax(QK^T / sqrt(d_k)) * V
              </p>
              <p>
                The scaling factor sqrt(d_k) prevents the dot products from growing too large, which would push softmax into regions of extremely small gradients.
              </p>

              <div className="code-block">
{`# Self-Attention from scratch
import torch
import torch.nn.functional as F
import math

def scaled_dot_product_attention(Q, K, V, mask=None):
    """
    Q, K, V: (batch, heads, seq_len, d_k)
    mask: optional (batch, 1, 1, seq_len) or (batch, 1, seq_len, seq_len)
    """
    d_k = Q.size(-1)
    # Compute attention scores
    scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(d_k)

    # Apply mask (for causal / padding masking)
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float('-inf'))

    # Softmax to get attention weights
    attn_weights = F.softmax(scores, dim=-1)

    # Weighted sum of values
    output = torch.matmul(attn_weights, V)
    return output, attn_weights

# Example usage
batch_size, num_heads, seq_len, d_k = 2, 8, 512, 64
Q = torch.randn(batch_size, num_heads, seq_len, d_k)
K = torch.randn(batch_size, num_heads, seq_len, d_k)
V = torch.randn(batch_size, num_heads, seq_len, d_k)

# Causal mask for autoregressive generation
causal_mask = torch.tril(torch.ones(seq_len, seq_len)).unsqueeze(0).unsqueeze(0)
output, weights = scaled_dot_product_attention(Q, K, V, mask=causal_mask)`}
              </div>

              <h3>Multi-Head Attention</h3>
              <p>
                Instead of computing a single attention function, multi-head attention runs h parallel attention heads, each with its own Q, K, V projections. This allows the model to jointly attend to information from different representation subspaces at different positions.
              </p>
              <p>
                MultiHead(Q, K, V) = Concat(head_1, ..., head_h) * W_O, where head_i = Attention(Q * W_Qi, K * W_Ki, V * W_Vi)
              </p>

              <div className="code-block">
{`class MultiHeadAttention(nn.Module):
    def __init__(self, d_model=768, num_heads=12):
        super().__init__()
        self.num_heads = num_heads
        self.d_k = d_model // num_heads

        self.W_q = nn.Linear(d_model, d_model)
        self.W_k = nn.Linear(d_model, d_model)
        self.W_v = nn.Linear(d_model, d_model)
        self.W_o = nn.Linear(d_model, d_model)

    def forward(self, x, mask=None):
        batch_size, seq_len, d_model = x.shape

        # Project and reshape to (batch, heads, seq_len, d_k)
        Q = self.W_q(x).view(batch_size, seq_len, self.num_heads, self.d_k).transpose(1, 2)
        K = self.W_k(x).view(batch_size, seq_len, self.num_heads, self.d_k).transpose(1, 2)
        V = self.W_v(x).view(batch_size, seq_len, self.num_heads, self.d_k).transpose(1, 2)

        # Scaled dot-product attention
        attn_output, _ = scaled_dot_product_attention(Q, K, V, mask)

        # Concatenate heads and project
        attn_output = attn_output.transpose(1, 2).contiguous().view(batch_size, seq_len, d_model)
        return self.W_o(attn_output)`}
              </div>

              <h3>Positional Encoding</h3>
              <p>
                Since Transformers process all positions in parallel (unlike RNNs), they need explicit position information. The original paper used sinusoidal functions. Modern models use learned positional embeddings or relative position encodings like RoPE (Rotary Position Embedding), which is used in LLaMA and many modern LLMs.
              </p>

              <div className="code-block">
{`# Sinusoidal Positional Encoding (original Transformer)
class SinusoidalPositionalEncoding(nn.Module):
    def __init__(self, d_model, max_len=5000):
        super().__init__()
        pe = torch.zeros(max_len, d_model)
        position = torch.arange(0, max_len).unsqueeze(1).float()
        div_term = torch.exp(torch.arange(0, d_model, 2).float() * -(math.log(10000.0) / d_model))
        pe[:, 0::2] = torch.sin(position * div_term)
        pe[:, 1::2] = torch.cos(position * div_term)
        self.register_buffer('pe', pe.unsqueeze(0))  # (1, max_len, d_model)

    def forward(self, x):
        return x + self.pe[:, :x.size(1)]

# RoPE (Rotary Position Embedding) - used in LLaMA, Mistral
# Key idea: encode position through rotation of query/key vectors
# Benefits: relative position awareness, extrapolation to longer sequences`}
              </div>

              <h3>Encoder vs Decoder Models</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Architecture</th>
                      <th>Attention Type</th>
                      <th>Pre-training Objective</th>
                      <th>Example Models</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Encoder-only</strong></td>
                      <td>Bidirectional self-attention</td>
                      <td>Masked Language Modeling (MLM)</td>
                      <td>BERT, RoBERTa, DeBERTa</td>
                      <td>Classification, NER, sentence similarity</td>
                    </tr>
                    <tr>
                      <td><strong>Decoder-only</strong></td>
                      <td>Causal (masked) self-attention</td>
                      <td>Next-token prediction (CLM)</td>
                      <td>GPT-4, Claude, LLaMA, Mistral</td>
                      <td>Text generation, chat, reasoning</td>
                    </tr>
                    <tr>
                      <td><strong>Encoder-Decoder</strong></td>
                      <td>Bidirectional encoder + causal decoder + cross-attention</td>
                      <td>Span corruption / denoising</td>
                      <td>T5, BART, mBART</td>
                      <td>Translation, summarization, seq2seq</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Key Insight:</strong> Nearly all modern LLMs (GPT-4, Claude, Gemini, LLaMA) use the decoder-only architecture. The causal attention mask ensures each token can only attend to previous tokens, making it naturally suited for autoregressive text generation. Encoder-only models like BERT are still widely used for classification and embedding tasks.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: LARGE LANGUAGE MODELS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="llms">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🤖</span> Large Language Models
              </h2>

              <p>
                Large Language Models (LLMs) are neural networks with billions of parameters trained on massive text corpora. They learn to predict the next token in a sequence, and through this seemingly simple objective, they develop remarkable capabilities including reasoning, coding, translation, and creative writing.
              </p>

              <h3>Key LLM Families</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Model Family</th>
                      <th>Organization</th>
                      <th>Architecture</th>
                      <th>Key Innovation</th>
                      <th>Open/Closed</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>GPT-4 / GPT-4o</strong></td>
                      <td>OpenAI</td>
                      <td>Decoder-only (rumored MoE)</td>
                      <td>Multimodal, tool use, system prompts</td>
                      <td>Closed (API only)</td>
                    </tr>
                    <tr>
                      <td><strong>Claude 3.5 / Opus</strong></td>
                      <td>Anthropic</td>
                      <td>Decoder-only</td>
                      <td>Constitutional AI, long context (200K), safety focus</td>
                      <td>Closed (API only)</td>
                    </tr>
                    <tr>
                      <td><strong>Gemini 1.5 / 2.0</strong></td>
                      <td>Google DeepMind</td>
                      <td>Decoder-only (MoE)</td>
                      <td>1M+ context window, multimodal native</td>
                      <td>Closed (API only)</td>
                    </tr>
                    <tr>
                      <td><strong>LLaMA 3 / 3.1</strong></td>
                      <td>Meta</td>
                      <td>Decoder-only</td>
                      <td>Open weights, GQA, RoPE, strong reasoning</td>
                      <td>Open weights</td>
                    </tr>
                    <tr>
                      <td><strong>Mistral / Mixtral</strong></td>
                      <td>Mistral AI</td>
                      <td>Decoder-only / MoE</td>
                      <td>Sliding window attention, efficient MoE</td>
                      <td>Open weights</td>
                    </tr>
                    <tr>
                      <td><strong>DeepSeek V3</strong></td>
                      <td>DeepSeek</td>
                      <td>Decoder-only (MoE)</td>
                      <td>Multi-head latent attention, cost-efficient training</td>
                      <td>Open weights</td>
                    </tr>
                    <tr>
                      <td><strong>Qwen 2.5</strong></td>
                      <td>Alibaba</td>
                      <td>Decoder-only</td>
                      <td>Strong multilingual, code, and math abilities</td>
                      <td>Open weights</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Pre-training Process</h3>
              <p>
                LLM pre-training involves three main phases:
              </p>
              <ol>
                <li><strong>Data Collection and Filtering:</strong> Crawl web data (Common Crawl, books, code), then filter for quality using heuristic rules, deduplication, and classifier-based filtering. Training data is typically 1-15 trillion tokens.</li>
                <li><strong>Pre-training (Next Token Prediction):</strong> Train the model to predict the next token given all previous tokens. This requires massive compute (thousands of GPUs for weeks/months). Typical setup: mixed-precision training (bf16), gradient checkpointing, ZeRO optimization, data/tensor/pipeline parallelism.</li>
                <li><strong>Post-training Alignment:</strong> Supervised Fine-Tuning (SFT) on instruction-following data, then RLHF or DPO to align the model with human preferences (helpfulness, harmlessness, honesty).</li>
              </ol>

              <h3>Scaling Laws</h3>
              <p>
                Kaplan et al. (2020) and Hoffmann et al. (2022, "Chinchilla paper") established that LLM performance follows predictable power-law relationships:
              </p>
              <ul>
                <li><strong>Loss scales with compute, data, and parameters</strong> as power laws</li>
                <li><strong>Chinchilla Optimal:</strong> For a given compute budget, model size and training data should be scaled roughly equally. A model with N parameters should be trained on approximately 20N tokens</li>
                <li><strong>Overtrained models:</strong> In practice, many models are trained on more data than Chinchilla-optimal because inference cost scales with model size, so smaller models trained longer can be more cost-effective at serving time (LLaMA philosophy)</li>
              </ul>

              <h3>Tokenization</h3>
              <p>
                LLMs operate on tokens, not characters or words. Tokenizers split text into subword units. The most common approaches:
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Method</th>
                      <th>Algorithm</th>
                      <th>Used By</th>
                      <th>Vocab Size</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>BPE (Byte Pair Encoding)</strong></td>
                      <td>Iteratively merge most frequent byte pairs</td>
                      <td>GPT-2, GPT-3, LLaMA</td>
                      <td>32K - 128K</td>
                    </tr>
                    <tr>
                      <td><strong>WordPiece</strong></td>
                      <td>Greedily maximize likelihood of training data</td>
                      <td>BERT, DistilBERT</td>
                      <td>30K</td>
                    </tr>
                    <tr>
                      <td><strong>SentencePiece</strong></td>
                      <td>Language-agnostic BPE/Unigram on raw text</td>
                      <td>T5, LLaMA, Mistral</td>
                      <td>32K - 128K</td>
                    </tr>
                    <tr>
                      <td><strong>tiktoken</strong></td>
                      <td>OpenAI's BPE implementation (fast, byte-level)</td>
                      <td>GPT-4, GPT-4o</td>
                      <td>100K+</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Tokenization example using tiktoken (OpenAI)
import tiktoken

enc = tiktoken.encoding_for_model("gpt-4")
text = "Hello, how are you doing today?"
tokens = enc.encode(text)
print(f"Text: {text}")
print(f"Tokens: {tokens}")
print(f"Token count: {len(tokens)}")
print(f"Decoded: {[enc.decode([t]) for t in tokens]}")
# Output: ['Hello', ',', ' how', ' are', ' you', ' doing', ' today', '?']

# Using HuggingFace tokenizers
from transformers import AutoTokenizer
tokenizer = AutoTokenizer.from_pretrained("meta-llama/Llama-3-8B")
encoded = tokenizer("Hello, world!", return_tensors="pt")
print(encoded['input_ids'])`}
              </div>

              <h3>Context Windows and Emergent Abilities</h3>
              <p>
                <strong>Context window</strong> refers to the maximum number of tokens the model can process at once. Modern LLMs have dramatically increased context windows:
              </p>
              <ul>
                <li>GPT-3 (2020): 2K tokens</li>
                <li>GPT-4 (2023): 8K / 32K / 128K tokens</li>
                <li>Claude 3 (2024): 200K tokens</li>
                <li>Gemini 1.5 Pro (2024): 1M / 2M tokens</li>
              </ul>
              <p>
                <strong>Emergent abilities</strong> are capabilities that appear suddenly as models scale past certain thresholds. Examples include chain-of-thought reasoning, in-context learning, code generation, and mathematical reasoning. However, recent research debates whether these are truly emergent or simply artifacts of evaluation metrics.
              </p>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Must-Know:</strong> Be able to explain the full LLM training pipeline: data collection, pre-training (next-token prediction), supervised fine-tuning (SFT), RLHF/DPO alignment. Understand scaling laws (Chinchilla optimal). Know the difference between parameters, tokens, and context window. Be familiar with attention complexity O(n^2) and techniques to reduce it (Flash Attention, sliding window).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: PROMPT ENGINEERING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="prompt-engineering">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">✍️</span> Prompt Engineering
              </h2>

              <p>
                Prompt engineering is the art and science of designing inputs to LLMs to elicit desired outputs. It is often the first and most cost-effective way to improve LLM performance before resorting to fine-tuning.
              </p>

              <h3>Prompting Techniques</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Technique</th>
                      <th>Description</th>
                      <th>Example</th>
                      <th>When to Use</th>
                      <th>Effectiveness</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Zero-Shot</strong></td>
                      <td>Ask the model directly without any examples</td>
                      <td>"Classify this review as positive or negative: ..."</td>
                      <td>Simple tasks, strong models</td>
                      <td>Good for capable models</td>
                    </tr>
                    <tr>
                      <td><strong>Few-Shot</strong></td>
                      <td>Provide 2-8 examples in the prompt</td>
                      <td>"Review: Great! -> Positive\nReview: Awful -> Negative\nReview: ..."</td>
                      <td>When format/style matters, classification</td>
                      <td>Very effective</td>
                    </tr>
                    <tr>
                      <td><strong>Chain-of-Thought (CoT)</strong></td>
                      <td>Ask model to show reasoning step by step</td>
                      <td>"Let's think step by step..."</td>
                      <td>Math, logic, complex reasoning</td>
                      <td>Major improvement for reasoning</td>
                    </tr>
                    <tr>
                      <td><strong>Self-Consistency</strong></td>
                      <td>Generate multiple CoT paths, take majority vote</td>
                      <td>Sample N answers at temperature &gt; 0, vote</td>
                      <td>High-stakes decisions, math problems</td>
                      <td>Better than single CoT</td>
                    </tr>
                    <tr>
                      <td><strong>Tree of Thoughts (ToT)</strong></td>
                      <td>Explore multiple reasoning branches with backtracking</td>
                      <td>Generate candidates, evaluate, prune, expand</td>
                      <td>Complex planning, creative writing</td>
                      <td>Highest for complex tasks</td>
                    </tr>
                    <tr>
                      <td><strong>ReAct</strong></td>
                      <td>Interleave reasoning and actions (tool use)</td>
                      <td>"Thought: I need to search... Action: search(...)"</td>
                      <td>Tasks requiring external tools/knowledge</td>
                      <td>Essential for agents</td>
                    </tr>
                    <tr>
                      <td><strong>System Prompts</strong></td>
                      <td>Set persistent instructions, persona, and constraints</td>
                      <td>"You are a helpful coding assistant. Always include error handling."</td>
                      <td>All production applications</td>
                      <td>Foundation of good UX</td>
                    </tr>
                    <tr>
                      <td><strong>Structured Output</strong></td>
                      <td>Request specific format (JSON, XML, tables)</td>
                      <td>"Respond with valid JSON: {'{'}\"answer\": ..., \"confidence\": ...{'}'}"</td>
                      <td>API integrations, data extraction</td>
                      <td>Critical for production</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Temperature and Sampling Parameters</h3>
              <p>
                LLMs generate text by sampling from a probability distribution over tokens. Several parameters control this sampling:
              </p>
              <ul>
                <li><strong>Temperature (0-2):</strong> Controls randomness. Lower = more deterministic and focused. Higher = more creative and diverse. Use 0 for factual/analytical tasks, 0.7-1.0 for creative tasks.</li>
                <li><strong>Top-p (nucleus sampling):</strong> Sample from smallest set of tokens whose cumulative probability exceeds p. Top-p=0.9 means consider tokens covering 90% of probability mass.</li>
                <li><strong>Top-k:</strong> Only consider the top k most probable tokens. More restrictive than top-p.</li>
                <li><strong>Frequency/Presence penalty:</strong> Discourage repetition. Frequency penalty penalizes based on how many times a token has appeared; presence penalty penalizes any token that has appeared at all.</li>
                <li><strong>Max tokens:</strong> Maximum number of tokens in the response.</li>
              </ul>

              <div className="code-block">
{`# Prompt engineering examples with OpenAI API
from openai import OpenAI
client = OpenAI()

# Zero-shot classification
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a sentiment classifier. Respond with exactly one word: positive, negative, or neutral."},
        {"role": "user", "content": "The movie had stunning visuals but the plot was confusing."}
    ],
    temperature=0,  # Deterministic for classification
    max_tokens=5
)

# Few-shot with structured output
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "Extract entities from text. Return JSON."},
        {"role": "user", "content": "Apple announced the iPhone 16 in Cupertino on September 9, 2024."},
        {"role": "assistant", "content": '{"entities": [{"text": "Apple", "type": "ORG"}, {"text": "iPhone 16", "type": "PRODUCT"}, {"text": "Cupertino", "type": "LOC"}, {"text": "September 9, 2024", "type": "DATE"}]}'},
        {"role": "user", "content": "Elon Musk visited the Tesla factory in Austin, Texas last Friday."}
    ],
    temperature=0,
    response_format={"type": "json_object"}
)

# Chain-of-thought reasoning
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a math tutor. Always show your step-by-step reasoning before giving the final answer."},
        {"role": "user", "content": "If a train travels at 60 mph for 2.5 hours, then at 80 mph for 1.5 hours, what is the total distance?"}
    ],
    temperature=0.1
)`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Pro Tips for Prompt Engineering:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li>Be specific and explicit about the desired output format</li>
                    <li>Use delimiters (triple backticks, XML tags) to clearly separate instructions from content</li>
                    <li>Provide examples of both good and bad outputs when possible</li>
                    <li>Tell the model to "think step by step" for complex reasoning</li>
                    <li>Use "You are a [domain expert]" in system prompts to activate relevant knowledge</li>
                    <li>For classification, list all valid categories explicitly</li>
                    <li>Test prompts with edge cases and adversarial inputs</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: RAG
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="rag">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📚</span> Retrieval-Augmented Generation (RAG)
              </h2>

              <p>
                RAG combines the knowledge retrieval capabilities of search systems with the generation capabilities of LLMs. Instead of relying solely on the model's parametric knowledge (which can be outdated or hallucinated), RAG retrieves relevant documents and provides them as context to the LLM.
              </p>

              <RAGPipelineDiagram />

              <h3>RAG Pipeline Steps</h3>
              <ol>
                <li><strong>Document Ingestion:</strong> Load documents from various sources (PDFs, web pages, databases, APIs)</li>
                <li><strong>Chunking:</strong> Split documents into smaller, semantically meaningful chunks</li>
                <li><strong>Embedding:</strong> Convert chunks into dense vector representations</li>
                <li><strong>Indexing:</strong> Store vectors in a vector database for efficient similarity search</li>
                <li><strong>Query Processing:</strong> Embed the user query using the same embedding model</li>
                <li><strong>Retrieval:</strong> Find the most similar document chunks using vector similarity</li>
                <li><strong>Reranking (optional):</strong> Use a cross-encoder to rerank retrieved results for better precision</li>
                <li><strong>Generation:</strong> Pass retrieved context + query to the LLM for answer generation</li>
                <li><strong>Citation:</strong> Attribute generated content to source documents</li>
              </ol>

              <h3>Chunking Strategies</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>Description</th>
                      <th>Chunk Size</th>
                      <th>Pros</th>
                      <th>Cons</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Fixed-size</strong></td>
                      <td>Split by character/token count with overlap</td>
                      <td>256-1024 tokens</td>
                      <td>Simple, predictable</td>
                      <td>May split mid-sentence</td>
                    </tr>
                    <tr>
                      <td><strong>Recursive splitting</strong></td>
                      <td>Split by paragraphs, then sentences, then words</td>
                      <td>256-1024 tokens</td>
                      <td>Respects document structure</td>
                      <td>Variable chunk sizes</td>
                    </tr>
                    <tr>
                      <td><strong>Semantic chunking</strong></td>
                      <td>Split based on embedding similarity between sentences</td>
                      <td>Variable</td>
                      <td>Preserves semantic coherence</td>
                      <td>Computationally expensive</td>
                    </tr>
                    <tr>
                      <td><strong>Document-aware</strong></td>
                      <td>Use document structure (headings, sections)</td>
                      <td>Section-based</td>
                      <td>Best semantic preservation</td>
                      <td>Requires structured documents</td>
                    </tr>
                    <tr>
                      <td><strong>Sliding window</strong></td>
                      <td>Overlapping chunks with configurable stride</td>
                      <td>512 tokens, 128 overlap</td>
                      <td>No information loss at boundaries</td>
                      <td>More storage, more embeddings</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Complete RAG pipeline with LangChain
from langchain.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma
from langchain.chat_models import ChatOpenAI
from langchain.chains import RetrievalQA

# 1. Load documents
loader = PyPDFLoader("technical_paper.pdf")
documents = loader.load()

# 2. Chunk documents
splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50,
    separators=["\\n\\n", "\\n", ". ", " ", ""]
)
chunks = splitter.split_documents(documents)

# 3. Create embeddings and store in vector DB
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
vectorstore = Chroma.from_documents(chunks, embeddings, persist_directory="./chroma_db")

# 4. Create retriever with reranking
retriever = vectorstore.as_retriever(
    search_type="mmr",  # Maximum Marginal Relevance for diversity
    search_kwargs={"k": 5, "fetch_k": 20}
)

# 5. Build QA chain
llm = ChatOpenAI(model="gpt-4o", temperature=0)
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type="stuff",  # stuff all docs into one prompt
    retriever=retriever,
    return_source_documents=True
)

# 6. Query
result = qa_chain.invoke({"query": "What are the key findings?"})
print(result["result"])
for doc in result["source_documents"]:
    print(f"Source: {doc.metadata['source']}, Page: {doc.metadata['page']}")`}
              </div>

              <h3>Advanced RAG Techniques</h3>
              <ul>
                <li><strong>Hybrid Search:</strong> Combine dense (vector) search with sparse (BM25/keyword) search for better recall</li>
                <li><strong>Query Expansion:</strong> Generate multiple query variations to improve retrieval coverage</li>
                <li><strong>Hypothetical Document Embedding (HyDE):</strong> Generate a hypothetical answer, embed it, and use that for retrieval</li>
                <li><strong>Contextual Compression:</strong> Extract only the most relevant parts from retrieved documents</li>
                <li><strong>Parent-Child Retrieval:</strong> Retrieve small chunks but return the parent document for more context</li>
                <li><strong>Multi-step RAG:</strong> Iteratively retrieve and reason, refining the query based on intermediate results</li>
                <li><strong>Graph RAG:</strong> Build a knowledge graph from documents and traverse it for structured retrieval</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Common RAG Pitfalls:</strong> Poor chunking (too small = lost context, too large = diluted relevance), wrong embedding model for domain, not handling document updates/deletions, ignoring metadata filtering, not evaluating retrieval quality separately from generation quality.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: EMBEDDINGS & VECTOR DATABASES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="embeddings">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📐</span> Embeddings & Vector Databases
              </h2>

              <p>
                Embeddings are dense vector representations that capture semantic meaning. Similar items (words, sentences, images) have similar vectors in embedding space. This enables semantic search, recommendation, clustering, and classification at scale.
              </p>

              <h3>Evolution of Embeddings</h3>
              <ul>
                <li><strong>Word2Vec (2013):</strong> Learn word vectors from co-occurrence. Skip-gram and CBOW architectures. Each word gets one fixed vector (no context sensitivity).</li>
                <li><strong>GloVe (2014):</strong> Global matrix factorization approach to word vectors. Better at capturing global statistics.</li>
                <li><strong>ELMo (2018):</strong> Contextualized embeddings from bidirectional LSTM. Same word gets different vectors in different contexts.</li>
                <li><strong>BERT Embeddings (2019):</strong> Contextualized embeddings from Transformer encoder. Better sentence/document representations via [CLS] token or mean pooling.</li>
                <li><strong>Sentence Transformers (2019):</strong> Fine-tuned BERT for sentence-level similarity. Uses contrastive learning (pairs of similar/dissimilar sentences).</li>
                <li><strong>Modern Embedding Models (2024):</strong> text-embedding-3-large (OpenAI), Voyage AI, Cohere embed v3, BGE, E5. Support Matryoshka (variable dimension) embeddings.</li>
              </ul>

              <h3>Embedding Models Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Provider</th>
                      <th>Dimensions</th>
                      <th>Max Tokens</th>
                      <th>MTEB Score</th>
                      <th>Price (per 1M tokens)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>text-embedding-3-large</strong></td>
                      <td>OpenAI</td>
                      <td>3072 (or 256-3072)</td>
                      <td>8191</td>
                      <td>64.6</td>
                      <td>$0.13</td>
                    </tr>
                    <tr>
                      <td><strong>text-embedding-3-small</strong></td>
                      <td>OpenAI</td>
                      <td>1536 (or 512)</td>
                      <td>8191</td>
                      <td>62.3</td>
                      <td>$0.02</td>
                    </tr>
                    <tr>
                      <td><strong>voyage-3</strong></td>
                      <td>Voyage AI</td>
                      <td>1024</td>
                      <td>32000</td>
                      <td>67.2</td>
                      <td>$0.06</td>
                    </tr>
                    <tr>
                      <td><strong>embed-v3.0</strong></td>
                      <td>Cohere</td>
                      <td>1024</td>
                      <td>512</td>
                      <td>66.5</td>
                      <td>$0.10</td>
                    </tr>
                    <tr>
                      <td><strong>bge-large-en-v1.5</strong></td>
                      <td>BAAI (open source)</td>
                      <td>1024</td>
                      <td>512</td>
                      <td>64.2</td>
                      <td>Free (self-host)</td>
                    </tr>
                    <tr>
                      <td><strong>e5-mistral-7b-instruct</strong></td>
                      <td>Microsoft (open source)</td>
                      <td>4096</td>
                      <td>32768</td>
                      <td>66.6</td>
                      <td>Free (self-host)</td>
                    </tr>
                    <tr>
                      <td><strong>all-MiniLM-L6-v2</strong></td>
                      <td>Sentence Transformers</td>
                      <td>384</td>
                      <td>256</td>
                      <td>56.3</td>
                      <td>Free (self-host)</td>
                    </tr>
                    <tr>
                      <td><strong>nomic-embed-text-v1.5</strong></td>
                      <td>Nomic (open source)</td>
                      <td>768</td>
                      <td>8192</td>
                      <td>62.3</td>
                      <td>Free (self-host)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Similarity Metrics</h3>
              <div className="code-block">
{`import numpy as np

def cosine_similarity(a, b):
    """Most common metric for text embeddings. Range: [-1, 1]"""
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

def euclidean_distance(a, b):
    """L2 distance. Lower = more similar. Range: [0, inf)"""
    return np.linalg.norm(a - b)

def dot_product(a, b):
    """Inner product. Higher = more similar. Used when vectors are normalized."""
    return np.dot(a, b)

# For normalized vectors, cosine similarity == dot product
# Most embedding models output normalized vectors, so dot product is fastest

# Example: finding most similar documents
query_embedding = embed_model.encode("What is machine learning?")
similarities = [cosine_similarity(query_embedding, doc_emb) for doc_emb in doc_embeddings]
top_k_indices = np.argsort(similarities)[-5:][::-1]  # Top 5 most similar`}
              </div>

              <h3>Vector Database Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Database</th>
                      <th>Type</th>
                      <th>Max Vectors</th>
                      <th>Indexing</th>
                      <th>Filtering</th>
                      <th>Key Feature</th>
                      <th>Pricing</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Pinecone</strong></td>
                      <td>Managed cloud</td>
                      <td>Billions</td>
                      <td>Proprietary</td>
                      <td>Metadata filtering</td>
                      <td>Fully managed, easy to use</td>
                      <td>Pay-per-use, free tier</td>
                    </tr>
                    <tr>
                      <td><strong>Weaviate</strong></td>
                      <td>Open source / Cloud</td>
                      <td>Billions</td>
                      <td>HNSW</td>
                      <td>GraphQL + metadata</td>
                      <td>Hybrid search, multi-modal</td>
                      <td>Open source, managed option</td>
                    </tr>
                    <tr>
                      <td><strong>Chroma</strong></td>
                      <td>Open source</td>
                      <td>Millions</td>
                      <td>HNSW</td>
                      <td>Metadata filtering</td>
                      <td>Simple API, great for prototyping</td>
                      <td>Free, self-hosted</td>
                    </tr>
                    <tr>
                      <td><strong>Qdrant</strong></td>
                      <td>Open source / Cloud</td>
                      <td>Billions</td>
                      <td>HNSW</td>
                      <td>Advanced filtering</td>
                      <td>Rust-based, fast, rich filtering</td>
                      <td>Open source, managed option</td>
                    </tr>
                    <tr>
                      <td><strong>Milvus</strong></td>
                      <td>Open source / Cloud</td>
                      <td>Billions</td>
                      <td>IVF, HNSW, DiskANN</td>
                      <td>Attribute filtering</td>
                      <td>Scalable, multiple index types</td>
                      <td>Open source, Zilliz Cloud</td>
                    </tr>
                    <tr>
                      <td><strong>FAISS</strong></td>
                      <td>Library (Meta)</td>
                      <td>Billions</td>
                      <td>IVF, HNSW, PQ</td>
                      <td>None built-in</td>
                      <td>Fastest for local use, GPU support</td>
                      <td>Free, open source</td>
                    </tr>
                    <tr>
                      <td><strong>pgvector</strong></td>
                      <td>PostgreSQL extension</td>
                      <td>Millions</td>
                      <td>IVFFlat, HNSW</td>
                      <td>Full SQL</td>
                      <td>Use existing Postgres infra</td>
                      <td>Free, open source</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Approximate Nearest Neighbor (ANN) Search</h3>
              <p>
                Exact nearest neighbor search in high-dimensional spaces is O(n*d) per query, which is too slow for large-scale applications. ANN algorithms trade a small amount of accuracy for dramatic speed improvements:
              </p>
              <ul>
                <li><strong>HNSW (Hierarchical Navigable Small World):</strong> Graph-based approach with O(log n) query time. Best overall quality/speed trade-off. Used by most vector DBs.</li>
                <li><strong>IVF (Inverted File Index):</strong> Partition space into clusters, only search nearby clusters. Good for very large datasets.</li>
                <li><strong>PQ (Product Quantization):</strong> Compress vectors by quantizing subspaces. Reduces memory footprint significantly.</li>
                <li><strong>ScaNN (Google):</strong> Combines quantization with anisotropic scoring for state-of-the-art speed.</li>
              </ul>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: FINE-TUNING VS RAG VS PROMPTING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="fine-tuning">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔧</span> Fine-Tuning vs RAG vs Prompting
              </h2>

              <p>
                Choosing the right approach to customize LLM behavior is one of the most important decisions in building AI applications. The three main approaches are prompt engineering, RAG, and fine-tuning, each with different trade-offs.
              </p>

              <h3>When to Use Each Approach</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Criteria</th>
                      <th>Prompt Engineering</th>
                      <th>RAG</th>
                      <th>Fine-Tuning</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>When to Use</strong></td>
                      <td>Simple tasks, prototyping, general knowledge</td>
                      <td>Need up-to-date or proprietary knowledge</td>
                      <td>Need specific behavior, style, or format</td>
                    </tr>
                    <tr>
                      <td><strong>Setup Cost</strong></td>
                      <td>Minimal (minutes)</td>
                      <td>Medium (hours to days)</td>
                      <td>High (days to weeks)</td>
                    </tr>
                    <tr>
                      <td><strong>Data Required</strong></td>
                      <td>0-20 examples in prompt</td>
                      <td>Document corpus (any size)</td>
                      <td>1K-100K+ labeled examples</td>
                    </tr>
                    <tr>
                      <td><strong>Knowledge Update</strong></td>
                      <td>Must update prompt</td>
                      <td>Update document store (easy)</td>
                      <td>Retrain model (expensive)</td>
                    </tr>
                    <tr>
                      <td><strong>Hallucination Risk</strong></td>
                      <td>High (model relies on training data)</td>
                      <td>Low (grounded in retrieved docs)</td>
                      <td>Medium (can learn to hallucinate less)</td>
                    </tr>
                    <tr>
                      <td><strong>Latency</strong></td>
                      <td>Low (single LLM call)</td>
                      <td>Medium (retrieval + LLM call)</td>
                      <td>Low (single LLM call)</td>
                    </tr>
                    <tr>
                      <td><strong>Cost per Query</strong></td>
                      <td>Low (short prompts) to High (long prompts)</td>
                      <td>Medium (embedding + retrieval + LLM)</td>
                      <td>Low (smaller model possible)</td>
                    </tr>
                    <tr>
                      <td><strong>Best Combined With</strong></td>
                      <td>RAG or fine-tuned model</td>
                      <td>Prompt engineering, fine-tuned embeddings</td>
                      <td>Prompt engineering, RAG</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Fine-Tuning Methods Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Method</th>
                      <th>Parameters Updated</th>
                      <th>Memory Required</th>
                      <th>Training Data</th>
                      <th>Use Case</th>
                      <th>Quality</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Full Fine-Tuning</strong></td>
                      <td>All parameters</td>
                      <td>Very high (4x model size)</td>
                      <td>10K-1M+ examples</td>
                      <td>Maximum customization, pre-training continuation</td>
                      <td>Highest possible</td>
                    </tr>
                    <tr>
                      <td><strong>LoRA</strong></td>
                      <td>Low-rank adapter matrices only (0.1-1% of params)</td>
                      <td>Low (model + small adapters)</td>
                      <td>1K-100K examples</td>
                      <td>Most common approach, good quality/cost trade-off</td>
                      <td>Near full fine-tuning</td>
                    </tr>
                    <tr>
                      <td><strong>QLoRA</strong></td>
                      <td>LoRA on 4-bit quantized model</td>
                      <td>Very low (quantized model + adapters)</td>
                      <td>1K-100K examples</td>
                      <td>Fine-tuning on consumer GPUs (24GB VRAM)</td>
                      <td>Slightly below LoRA</td>
                    </tr>
                    <tr>
                      <td><strong>RLHF</strong></td>
                      <td>Policy model via reward model feedback</td>
                      <td>Very high (policy + reward + reference models)</td>
                      <td>Human preference data (10K+)</td>
                      <td>Alignment with human preferences</td>
                      <td>Best for alignment</td>
                    </tr>
                    <tr>
                      <td><strong>DPO</strong></td>
                      <td>All or LoRA params via preference pairs</td>
                      <td>Medium (no separate reward model)</td>
                      <td>Preference pairs (chosen/rejected)</td>
                      <td>Simpler alternative to RLHF</td>
                      <td>Comparable to RLHF</td>
                    </tr>
                    <tr>
                      <td><strong>Prefix Tuning</strong></td>
                      <td>Learned prefix tokens only</td>
                      <td>Low</td>
                      <td>1K-10K examples</td>
                      <td>When you cannot modify model weights</td>
                      <td>Below LoRA</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# LoRA Fine-Tuning with PEFT and Transformers
from transformers import AutoModelForCausalLM, AutoTokenizer, TrainingArguments
from peft import LoraConfig, get_peft_model, TaskType
from trl import SFTTrainer
from datasets import load_dataset

# Load base model
model_name = "meta-llama/Llama-3-8B"
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    torch_dtype=torch.bfloat16,
    device_map="auto"
)
tokenizer = AutoTokenizer.from_pretrained(model_name)

# Configure LoRA
lora_config = LoraConfig(
    task_type=TaskType.CAUSAL_LM,
    r=16,                     # Rank of the low-rank matrices
    lora_alpha=32,            # Scaling factor
    lora_dropout=0.05,        # Dropout on LoRA layers
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj",
                     "gate_proj", "up_proj", "down_proj"],
    bias="none"
)

# Apply LoRA
model = get_peft_model(model, lora_config)
model.print_trainable_parameters()
# Output: trainable params: 13M || all params: 8B || trainable%: 0.16%

# Training
dataset = load_dataset("your_dataset")
trainer = SFTTrainer(
    model=model,
    train_dataset=dataset["train"],
    args=TrainingArguments(
        output_dir="./lora-llama3",
        per_device_train_batch_size=4,
        gradient_accumulation_steps=4,
        num_train_epochs=3,
        learning_rate=2e-4,
        bf16=True,
        warmup_ratio=0.03,
        logging_steps=10,
    ),
    max_seq_length=2048,
)
trainer.train()`}
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Decision Framework:</strong> Start with prompt engineering. If the model lacks specific knowledge, add RAG. If the model needs to change its behavior, style, or format consistently, fine-tune with LoRA. In production, the best systems combine all three: fine-tuned model + RAG + well-crafted prompts.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: AI AGENTS & TOOL USE
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="agents">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🤝</span> AI Agents & Tool Use
              </h2>

              <p>
                AI agents are systems that use LLMs as reasoning engines to plan and execute multi-step tasks. Unlike simple chatbots that respond to single queries, agents can take actions in the world by calling tools, searching databases, executing code, and iterating on their approach based on observations.
              </p>

              <ReActAgentDiagram />

              <h3>The ReAct Pattern</h3>
              <p>
                ReAct (Reason + Act) is the foundational pattern for LLM agents. At each step, the agent generates a <strong>Thought</strong> (reasoning about what to do next), takes an <strong>Action</strong> (calls a tool or API), receives an <strong>Observation</strong> (the result), and repeats until it can produce a final answer.
              </p>

              <div className="code-block">
{`# ReAct Agent implementation pattern
class ReActAgent:
    def __init__(self, llm, tools, max_iterations=10):
        self.llm = llm
        self.tools = {tool.name: tool for tool in tools}
        self.max_iterations = max_iterations

    def run(self, query):
        prompt = self._build_system_prompt()
        messages = [
            {"role": "system", "content": prompt},
            {"role": "user", "content": query}
        ]

        for i in range(self.max_iterations):
            response = self.llm.chat(messages, tools=self.tool_schemas)

            # Check if the agent wants to use a tool
            if response.tool_calls:
                for tool_call in response.tool_calls:
                    tool_name = tool_call.function.name
                    tool_args = json.loads(tool_call.function.arguments)

                    # Execute the tool
                    observation = self.tools[tool_name].execute(**tool_args)

                    # Add tool result to conversation
                    messages.append({"role": "assistant", "content": None, "tool_calls": [tool_call]})
                    messages.append({"role": "tool", "tool_call_id": tool_call.id, "content": str(observation)})
            else:
                # Agent is done, return final answer
                return response.content

        return "Max iterations reached without final answer."

# Tool definition example (OpenAI function calling format)
tools = [
    {
        "type": "function",
        "function": {
            "name": "search_database",
            "description": "Search the product database for items matching a query",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "Search query"},
                    "category": {"type": "string", "enum": ["electronics", "books", "clothing"]},
                    "max_results": {"type": "integer", "default": 5}
                },
                "required": ["query"]
            }
        }
    }
]`}
              </div>

              <h3>Agent Architecture Components</h3>
              <ul>
                <li><strong>Planning:</strong> Decomposing complex tasks into sub-tasks. Techniques include task decomposition, hierarchical planning, and self-reflection.</li>
                <li><strong>Memory:</strong> Short-term (conversation context), long-term (vector store of past interactions), and working memory (scratchpad for intermediate results).</li>
                <li><strong>Tool Use:</strong> Function calling, code execution, web search, database queries, API calls, file I/O.</li>
                <li><strong>Self-Reflection:</strong> The agent evaluates its own outputs and errors, then corrects its approach. Key for robust systems.</li>
              </ul>

              <h3>Multi-Agent Systems</h3>
              <p>
                Multi-agent systems use multiple specialized LLM agents that collaborate to solve complex problems. Popular patterns include:
              </p>
              <ul>
                <li><strong>Supervisor pattern:</strong> A manager agent delegates tasks to worker agents and aggregates results</li>
                <li><strong>Debate pattern:</strong> Multiple agents argue different perspectives to reach better conclusions</li>
                <li><strong>Assembly line:</strong> Agents process tasks sequentially, each adding their expertise</li>
                <li><strong>Swarm pattern:</strong> Agents dynamically hand off tasks based on specialization</li>
              </ul>

              <div className="code-block">
{`# Multi-agent system with LangGraph
from langgraph.graph import StateGraph, MessagesState

# Define specialized agents
def researcher(state: MessagesState):
    """Agent that searches for information"""
    messages = state["messages"]
    response = research_llm.invoke(messages)
    return {"messages": [response]}

def analyst(state: MessagesState):
    """Agent that analyzes findings"""
    messages = state["messages"]
    response = analysis_llm.invoke(messages)
    return {"messages": [response]}

def writer(state: MessagesState):
    """Agent that writes the final report"""
    messages = state["messages"]
    response = writing_llm.invoke(messages)
    return {"messages": [response]}

# Build the graph
workflow = StateGraph(MessagesState)
workflow.add_node("researcher", researcher)
workflow.add_node("analyst", analyst)
workflow.add_node("writer", writer)

workflow.set_entry_point("researcher")
workflow.add_edge("researcher", "analyst")
workflow.add_edge("analyst", "writer")

graph = workflow.compile()
result = graph.invoke({"messages": [HumanMessage(content="Analyze the AI market in 2025")]})`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Agent Frameworks to Know:</strong> LangChain/LangGraph (most popular), CrewAI (multi-agent), AutoGen (Microsoft), Semantic Kernel (Microsoft/.NET), Haystack (deepset), LlamaIndex (data agents). For interviews, focus on understanding the ReAct loop, function calling APIs, and memory management patterns.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: AI SYSTEM DESIGN PATTERNS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="ai-system-design">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🏗️</span> AI System Design Patterns
              </h2>

              <p>
                Designing AI systems for production requires addressing challenges beyond model accuracy: scalability, latency, reliability, cost efficiency, and observability. Here are the key patterns.
              </p>

              <h3>Model Serving Architectures</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Pattern</th>
                      <th>Description</th>
                      <th>Latency</th>
                      <th>Throughput</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Synchronous REST/gRPC</strong></td>
                      <td>Client waits for prediction response</td>
                      <td>Low (ms)</td>
                      <td>Medium</td>
                      <td>Real-time recommendations, chat</td>
                    </tr>
                    <tr>
                      <td><strong>Asynchronous Queue</strong></td>
                      <td>Request queued, result polled or pushed</td>
                      <td>Higher (seconds)</td>
                      <td>High</td>
                      <td>Batch processing, non-real-time tasks</td>
                    </tr>
                    <tr>
                      <td><strong>Streaming (SSE/WebSocket)</strong></td>
                      <td>Token-by-token streaming for LLMs</td>
                      <td>Low TTFT</td>
                      <td>Medium</td>
                      <td>Chat applications, code generation</td>
                    </tr>
                    <tr>
                      <td><strong>Batch Inference</strong></td>
                      <td>Process large datasets offline</td>
                      <td>High (hours)</td>
                      <td>Very high</td>
                      <td>Daily recommendations, embedding</td>
                    </tr>
                    <tr>
                      <td><strong>Edge Inference</strong></td>
                      <td>Run models on device/edge servers</td>
                      <td>Very low</td>
                      <td>Limited by device</td>
                      <td>Mobile apps, IoT, privacy-sensitive</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Key AI System Design Patterns</h3>
              <ul>
                <li><strong>Feature Store:</strong> Centralized repository for storing, managing, and serving ML features. Provides consistency between training and serving (e.g., Feast, Tecton, Vertex AI Feature Store).</li>
                <li><strong>Model Registry:</strong> Version-controlled storage for trained models with metadata, metrics, and lineage (e.g., MLflow, Weights & Biases, SageMaker Model Registry).</li>
                <li><strong>A/B Testing:</strong> Route a percentage of traffic to new model version, compare metrics, and gradually roll out. For LLMs, use LLM-as-judge or human evaluation alongside automatic metrics.</li>
                <li><strong>Shadow Deployment:</strong> Run new model in parallel with production model, compare outputs without affecting users.</li>
                <li><strong>Canary Release:</strong> Gradually increase traffic to new model while monitoring for degradation.</li>
                <li><strong>Data Pipeline:</strong> ETL/ELT processes that transform raw data into features. Must handle data quality, schema evolution, and backfilling.</li>
                <li><strong>Feedback Loop:</strong> Capture user feedback (explicit ratings, implicit signals like clicks) to continuously improve models.</li>
              </ul>

              <div className="code-block">
{`# Model serving with FastAPI + async inference
from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel
import uvicorn

app = FastAPI()

class PredictionRequest(BaseModel):
    text: str
    model_version: str = "v2.1"
    max_tokens: int = 512

class PredictionResponse(BaseModel):
    prediction: str
    model_version: str
    latency_ms: float
    token_count: int

@app.post("/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    import time
    start = time.time()

    # Route to appropriate model version (A/B testing)
    model = model_registry.get(request.model_version)

    # Run inference
    result = await model.generate(
        request.text,
        max_tokens=request.max_tokens
    )

    latency = (time.time() - start) * 1000

    # Log for monitoring
    metrics.record_latency(latency)
    metrics.record_prediction(request.model_version)

    return PredictionResponse(
        prediction=result.text,
        model_version=request.model_version,
        latency_ms=latency,
        token_count=result.usage.total_tokens
    )

# Health check endpoint
@app.get("/health")
async def health():
    return {"status": "healthy", "model_loaded": True}`}
              </div>

              <h3>Batch vs Real-Time Inference</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>Batch Inference</th>
                      <th>Real-Time Inference</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Latency</strong></td>
                      <td>Minutes to hours</td>
                      <td>Milliseconds to seconds</td>
                    </tr>
                    <tr>
                      <td><strong>Throughput</strong></td>
                      <td>Very high (optimized for throughput)</td>
                      <td>Moderate (optimized for latency)</td>
                    </tr>
                    <tr>
                      <td><strong>Cost</strong></td>
                      <td>Lower (spot instances, off-peak)</td>
                      <td>Higher (always-on, low latency GPUs)</td>
                    </tr>
                    <tr>
                      <td><strong>Freshness</strong></td>
                      <td>Stale (last batch run)</td>
                      <td>Real-time (current data)</td>
                    </tr>
                    <tr>
                      <td><strong>Example</strong></td>
                      <td>Daily email recommendations, nightly embedding updates</td>
                      <td>Chat responses, search ranking, fraud detection</td>
                    </tr>
                    <tr>
                      <td><strong>Infrastructure</strong></td>
                      <td>Spark, Dataflow, SageMaker Batch Transform</td>
                      <td>FastAPI, TorchServe, Triton, vLLM</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: MLOps & PRODUCTION ML
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="mlops">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚙️</span> MLOps & Production ML
              </h2>

              <p>
                MLOps (Machine Learning Operations) is the practice of deploying and maintaining ML models in production reliably and efficiently. It extends DevOps principles to the unique challenges of ML: data versioning, experiment tracking, model versioning, continuous training, and monitoring for data/model drift.
              </p>

              <h3>MLOps Maturity Levels</h3>
              <ul>
                <li><strong>Level 0 (Manual):</strong> Manual model training, manual deployment, no CI/CD, no monitoring. Suitable for proof-of-concept only.</li>
                <li><strong>Level 1 (ML Pipeline Automation):</strong> Automated training pipelines, continuous training on new data, experiment tracking, model registry. Suitable for teams with a few models.</li>
                <li><strong>Level 2 (CI/CD for ML):</strong> Automated testing (data validation, model validation, integration tests), automated deployment, A/B testing, monitoring dashboards, alerting. Suitable for production ML at scale.</li>
              </ul>

              <h3>Key MLOps Components</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Component</th>
                      <th>Purpose</th>
                      <th>Tools</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Experiment Tracking</strong></td>
                      <td>Log hyperparameters, metrics, artifacts for each run</td>
                      <td>MLflow, Weights & Biases, Neptune, Comet</td>
                    </tr>
                    <tr>
                      <td><strong>Data Versioning</strong></td>
                      <td>Version control for datasets and data pipelines</td>
                      <td>DVC, LakeFS, Delta Lake, Pachyderm</td>
                    </tr>
                    <tr>
                      <td><strong>Model Registry</strong></td>
                      <td>Store, version, and stage models (dev/staging/prod)</td>
                      <td>MLflow, SageMaker, Vertex AI, HuggingFace Hub</td>
                    </tr>
                    <tr>
                      <td><strong>Feature Store</strong></td>
                      <td>Consistent feature computation for training and serving</td>
                      <td>Feast, Tecton, Vertex Feature Store, Databricks</td>
                    </tr>
                    <tr>
                      <td><strong>Pipeline Orchestration</strong></td>
                      <td>Automate training, evaluation, and deployment workflows</td>
                      <td>Airflow, Kubeflow, Prefect, Dagster, Vertex Pipelines</td>
                    </tr>
                    <tr>
                      <td><strong>Model Serving</strong></td>
                      <td>Deploy models for inference at scale</td>
                      <td>TorchServe, Triton, vLLM, TGI, BentoML, Seldon</td>
                    </tr>
                    <tr>
                      <td><strong>Monitoring</strong></td>
                      <td>Track model performance, data drift, system health</td>
                      <td>Evidently, Arize, WhyLabs, Prometheus + Grafana</td>
                    </tr>
                    <tr>
                      <td><strong>CI/CD for ML</strong></td>
                      <td>Automated testing and deployment of models</td>
                      <td>GitHub Actions, GitLab CI, Jenkins, CML</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Data Drift and Model Drift</h3>
              <p>
                ML models degrade over time because the real world changes. Detecting and addressing this drift is critical:
              </p>
              <ul>
                <li><strong>Data Drift (Covariate Shift):</strong> The distribution of input features changes. Example: a model trained on pre-pandemic e-commerce data seeing different shopping patterns post-pandemic. Detect with statistical tests (KS test, PSI, Jensen-Shannon divergence).</li>
                <li><strong>Concept Drift:</strong> The relationship between inputs and outputs changes. Example: the definition of "spam" evolves as spammers adapt. Detect by monitoring prediction accuracy against ground truth labels.</li>
                <li><strong>Model Drift:</strong> Model performance degrades even if data distribution is stable, often due to stale features or changing user expectations.</li>
              </ul>

              <div className="code-block">
{`# Monitoring data drift with Evidently
from evidently import ColumnMapping
from evidently.report import Report
from evidently.metric_preset import DataDriftPreset, TargetDriftPreset

# Compare reference (training) data with production data
report = Report(metrics=[
    DataDriftPreset(),     # Feature drift detection
    TargetDriftPreset(),   # Target variable drift
])

report.run(
    reference_data=training_df,
    current_data=production_df,
    column_mapping=ColumnMapping(
        target="label",
        prediction="prediction",
        numerical_features=["feature_1", "feature_2"],
        categorical_features=["category", "region"]
    )
)

# Check results programmatically
drift_results = report.as_dict()
dataset_drift = drift_results["metrics"][0]["result"]["dataset_drift"]
print(f"Data drift detected: {dataset_drift}")

# Alert if drift exceeds threshold
if dataset_drift:
    alert_team("Data drift detected! Consider retraining.")
    trigger_retraining_pipeline()`}
              </div>

              <h3>LLM-Specific MLOps Considerations</h3>
              <ul>
                <li><strong>Prompt versioning:</strong> Track prompt templates alongside model versions</li>
                <li><strong>Evaluation pipelines:</strong> Automated eval using LLM-as-judge, ROUGE/BLEU, human evaluation samples</li>
                <li><strong>Cost monitoring:</strong> Track token usage, API costs per request, optimize for cost efficiency</li>
                <li><strong>Latency optimization:</strong> Measure TTFT (time to first token) and TPS (tokens per second), use caching (semantic cache), prompt compression</li>
                <li><strong>Safety guardrails:</strong> Input/output moderation, PII detection, jailbreak detection, toxicity filtering</li>
                <li><strong>LLM Gateway:</strong> Centralized proxy for LLM API calls with rate limiting, fallback routing, logging, and cost tracking</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Production Checklist:</strong> Before deploying an ML model, ensure you have: monitoring dashboards, alerting thresholds, rollback procedures, A/B testing infrastructure, data quality checks, model validation tests, documentation of model limitations, and an incident response plan.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 13: 50+ INTERVIEW QUESTIONS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="interview-questions">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">❓</span> 50+ Interview Questions
              </h2>

              <p>
                These questions cover the full spectrum of AI/ML/LLM interview topics. Each question includes a brief answer hint to guide your preparation. Practice explaining these concepts concisely and with examples.
              </p>

              <div className="note note--info">
                <span className="note__icon">🧠</span>
                <div className="note__content">
                  <strong>ML Fundamentals (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the bias-variance trade-off.</strong> <em>Bias = systematic error from wrong assumptions; variance = sensitivity to training data fluctuations. Total error = bias^2 + variance + irreducible error. Goal: minimize both simultaneously.</em></li>
                    <li><strong>What is the difference between L1 and L2 regularization?</strong> <em>L1 (Lasso) adds |w| penalty, produces sparse weights (feature selection). L2 (Ridge) adds w^2 penalty, shrinks weights uniformly. Elastic Net combines both.</em></li>
                    <li><strong>How does gradient descent work? What are its variants?</strong> <em>Iteratively update weights in the direction of steepest descent of loss. Variants: batch (all data), mini-batch (subsets), stochastic (single sample). SGD with momentum, Adam (adaptive learning rates).</em></li>
                    <li><strong>Explain cross-validation and why it matters.</strong> <em>Split data into k folds, train on k-1, validate on 1, rotate. Provides robust performance estimate, detects overfitting. Use stratified for imbalanced data, time-series split for temporal data.</em></li>
                    <li><strong>What is the curse of dimensionality?</strong> <em>As dimensions increase, data becomes sparse, distances become meaningless, and models need exponentially more data. Solutions: dimensionality reduction (PCA), feature selection, regularization.</em></li>
                    <li><strong>How do you handle class imbalance?</strong> <em>Techniques: oversampling (SMOTE), undersampling, class weights, anomaly detection framing, evaluation with F1/AUC instead of accuracy, stratified splitting.</em></li>
                    <li><strong>Compare Random Forest vs XGBoost for tabular data.</strong> <em>RF: bagging (parallel trees, reduce variance), robust to hyperparameters. XGBoost: boosting (sequential trees, reduce bias), often better accuracy but needs tuning, handles missing values natively.</em></li>
                    <li><strong>What is feature importance and how do you calculate it?</strong> <em>Methods: tree-based (impurity/gain), permutation importance, SHAP values (model-agnostic, theoretically grounded), correlation analysis. SHAP is gold standard for explanations.</em></li>
                    <li><strong>Explain the difference between generative and discriminative models.</strong> <em>Discriminative: model P(y|x) directly (logistic regression, SVM, neural nets). Generative: model P(x,y) = P(x|y)P(y) (Naive Bayes, GANs, VAEs). Discriminative usually better for classification, generative for data generation.</em></li>
                    <li><strong>What are ensemble methods and why do they work?</strong> <em>Combine multiple models for better performance. Bagging (reduce variance): Random Forest. Boosting (reduce bias): XGBoost, AdaBoost. Stacking: use meta-learner on base model predictions. Works via diversity of errors.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🔬</span>
                <div className="note__content">
                  <strong>Deep Learning (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain backpropagation step by step.</strong> <em>Forward pass: compute predictions. Compute loss. Backward pass: use chain rule to compute gradients dL/dw for each weight, starting from output layer. Update weights using optimizer (SGD, Adam).</em></li>
                    <li><strong>What is the vanishing gradient problem and how do you solve it?</strong> <em>Gradients shrink exponentially through layers (especially with sigmoid/tanh). Solutions: ReLU activation, skip connections (ResNet), LSTM gates, batch/layer normalization, careful initialization (Xavier, He).</em></li>
                    <li><strong>Compare BatchNorm vs LayerNorm. When do you use each?</strong> <em>BatchNorm: normalize across batch per feature (CNNs, MLPs). LayerNorm: normalize across features per sample (Transformers, RNNs). LayerNorm is batch-size independent, works with variable-length sequences.</em></li>
                    <li><strong>What is dropout and why does it work?</strong> <em>Randomly set neurons to zero during training (probability p). Forces network to learn redundant representations. Acts as ensemble of sub-networks. At inference, scale by (1-p) or use inverted dropout. Typical p=0.1-0.5.</em></li>
                    <li><strong>Explain the architecture of a CNN.</strong> <em>Conv layers (local feature extraction with shared weights), pooling layers (spatial downsampling), fully connected layers (classification). Key concepts: receptive field, feature maps, stride, padding. Modern: ResNet skip connections.</em></li>
                    <li><strong>What is transfer learning and when should you use it?</strong> <em>Use pre-trained model (on large dataset) as starting point, fine-tune on your task. When: limited labeled data, similar domain. Freeze early layers (general features), fine-tune later layers (task-specific). Foundation models are the ultimate transfer learning.</em></li>
                    <li><strong>Compare Adam vs SGD with momentum.</strong> <em>Adam: adaptive per-parameter learning rates using first and second moment estimates. Usually converges faster, good default. SGD+momentum: often generalizes better with proper tuning and LR schedule. AdamW (decoupled weight decay) is standard for Transformers.</em></li>
                    <li><strong>What are skip/residual connections and why are they important?</strong> <em>y = F(x) + x. Allow gradients to flow directly through identity mapping. Enable training very deep networks (100+ layers). Used in ResNet, Transformers, U-Net. Key insight: learning residuals is easier than learning full mappings.</em></li>
                    <li><strong>Explain attention mechanisms before Transformers.</strong> <em>Bahdanau attention (2014): additive attention for seq2seq. Luong attention: dot-product/multiplicative. Used in encoder-decoder models for machine translation. Allows decoder to focus on relevant encoder states instead of relying on single context vector.</em></li>
                    <li><strong>What is mixed-precision training?</strong> <em>Use FP16/BF16 for forward/backward pass (faster, less memory) and FP32 for weight updates (numerical stability). Loss scaling prevents underflow. BF16 preferred for LLMs (larger dynamic range). 2x speedup, ~50% memory reduction.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🤖</span>
                <div className="note__content">
                  <strong>LLMs & Transformers (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the self-attention mechanism in detail.</strong> <em>Compute Q, K, V from input. Attention(Q,K,V) = softmax(QK^T/sqrt(d_k)) * V. Softmax creates attention weights. Each token attends to all others. Complexity: O(n^2 * d). Multi-head = parallel attention with different projections.</em></li>
                    <li><strong>What are the differences between GPT and BERT?</strong> <em>GPT: decoder-only, causal attention (left-to-right), next token prediction, best for generation. BERT: encoder-only, bidirectional attention, masked language modeling + next sentence prediction, best for understanding/classification.</em></li>
                    <li><strong>How does KV-cache work in LLM inference?</strong> <em>During autoregressive generation, cache Key and Value tensors from previous tokens. New token only needs to compute its own Q,K,V and attend to cached K,V. Reduces per-token compute from O(n^2) to O(n). Memory grows linearly with sequence length.</em></li>
                    <li><strong>Explain the Chinchilla scaling laws.</strong> <em>For compute-optimal training, scale model parameters and training tokens equally. N-parameter model needs ~20N tokens. LLaMA approach: "overtrain" smaller models on more data for cheaper inference. Recent trend toward higher data-to-param ratios.</em></li>
                    <li><strong>What is Flash Attention and why does it matter?</strong> <em>Tiling-based algorithm that computes exact attention in O(n^2) time but O(n) memory by avoiding materializing the full attention matrix. 2-4x speedup, enables much longer sequences. Uses GPU SRAM tiling for IO efficiency. Flash Attention 2 further optimizes parallelism.</em></li>
                    <li><strong>How does tokenization affect LLM performance?</strong> <em>Vocabulary size, subword granularity, handling of numbers/code/non-English. Larger vocab = fewer tokens per text (cheaper, more context) but larger embedding table. BPE most common. Tokenizer quality directly impacts model quality for non-English languages.</em></li>
                    <li><strong>What are Mixture of Experts (MoE) models?</strong> <em>Route each token to a subset of "expert" networks (e.g., 8 of 64 experts). Benefits: more total parameters but same active parameters per token (efficient). Used by Mixtral, Gemini, DeepSeek V3. Challenge: load balancing across experts, training stability.</em></li>
                    <li><strong>Explain RLHF and its challenges.</strong> <em>Train reward model on human preference data (chosen vs rejected responses). Use PPO to optimize policy (LLM) against reward model while staying close to reference model (KL penalty). Challenges: reward hacking, reward model quality, instability, cost of human annotation.</em></li>
                    <li><strong>What is DPO and how does it compare to RLHF?</strong> <em>Direct Preference Optimization reformulates RLHF as a classification problem on preference pairs. No separate reward model needed. Simpler, more stable, lower compute. Uses Bradley-Terry model. Similar quality to RLHF in practice. KTO extends to unpaired feedback.</em></li>
                    <li><strong>How do you handle long context in LLMs?</strong> <em>Approaches: RoPE with position interpolation/NTK scaling, ALiBi positional bias, Ring Attention (distributed), context compression, RAG instead of stuffing all context. Challenges: attention O(n^2), "lost in the middle" phenomenon, NIAH evaluation.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">📚</span>
                <div className="note__content">
                  <strong>Prompt Engineering & RAG (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare zero-shot, few-shot, and chain-of-thought prompting.</strong> <em>Zero-shot: direct question, no examples. Few-shot: provide 2-8 examples in prompt. CoT: "think step by step" for reasoning. CoT dramatically improves math/logic. Few-shot sets format/style. Can combine: few-shot CoT.</em></li>
                    <li><strong>How do you evaluate RAG system quality?</strong> <em>Separate retrieval and generation evaluation. Retrieval: precision@k, recall@k, MRR, NDCG. Generation: faithfulness (grounded in context?), answer relevance, RAGAS framework. Human evaluation for complex tasks. Monitor retrieval latency.</em></li>
                    <li><strong>What chunking strategy would you use for a legal document corpus?</strong> <em>Semantic chunking respecting document structure (sections, clauses). Use headings as chunk boundaries. Include metadata (section title, document name, date). Use parent-child retrieval for context. Chunk size 512-1024 tokens with overlap.</em></li>
                    <li><strong>How do you prevent hallucination in RAG systems?</strong> <em>Ground responses in retrieved context. Add "only answer based on provided context" instruction. Use citation/attribution. Implement answer verification step. Return "I don't know" when retrieval confidence is low. Use reranking to improve precision.</em></li>
                    <li><strong>What is hybrid search and when should you use it?</strong> <em>Combine dense (embedding) search with sparse (BM25/keyword) search. Dense excels at semantic similarity; sparse excels at exact term matching (names, codes, acronyms). Use reciprocal rank fusion (RRF) to combine. Always better than either alone.</em></li>
                    <li><strong>How does temperature affect LLM output?</strong> <em>Temperature scales logits before softmax. T=0: greedy (most likely token always). T=1: standard sampling. T&gt;1: more random/creative. Use T=0 for factual tasks. T=0.7-1.0 for creative tasks. Combined with top-p for better quality sampling.</em></li>
                    <li><strong>Design a system prompt for a customer service chatbot.</strong> <em>Define role, constraints (stay on topic, don't make promises), tone (professional, empathetic), escalation criteria, output format, knowledge boundaries, safety rules (no personal data), example interactions. Test with adversarial inputs.</em></li>
                    <li><strong>What is the "lost in the middle" problem?</strong> <em>LLMs attend more to the beginning and end of context, missing information in the middle. Mitigate by: placing most relevant chunks at start/end, using shorter context windows, implementing re-ranking to put best results first, using attention-based context compression.</em></li>
                    <li><strong>How would you implement semantic caching for LLM applications?</strong> <em>Cache query embeddings + responses. For new queries, check if embedding is similar to any cached query (cosine similarity > threshold). Return cached response if match found. Benefits: reduce latency and cost. Invalidate cache based on TTL or data changes.</em></li>
                    <li><strong>When would you choose fine-tuning over RAG?</strong> <em>Fine-tune: need consistent style/format, domain-specific language, improved instruction following, smaller model for cost. RAG: need up-to-date knowledge, citation/attribution, easy knowledge updates, less risk of catastrophic forgetting. Best: combine both.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">🏗️</span>
                <div className="note__content">
                  <strong>System Design for ML (5 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Design a real-time recommendation system.</strong> <em>Components: feature store (user/item features), candidate generation (ANN search on embeddings), ranking model (DNN/gradient boosted), serving layer (low-latency API). Handle cold start with content-based fallback. A/B test with engagement metrics.</em></li>
                    <li><strong>How would you design an LLM-powered search engine?</strong> <em>Pipeline: query understanding (expansion, intent detection), hybrid retrieval (BM25 + embedding), reranking (cross-encoder), LLM-generated answer with citations. Cache common queries. Handle multi-turn with conversation context. Monitor result quality.</em></li>
                    <li><strong>Design a fraud detection system with ML.</strong> <em>Real-time features (transaction velocity, amount deviation, location). Batch features (historical patterns). Ensemble: rules engine + ML model. Handle extreme class imbalance. Feature store for consistency. Real-time inference (&lt;100ms). Alert thresholds with human review queue.</em></li>
                    <li><strong>Architect a multi-model AI gateway.</strong> <em>API gateway that routes requests to appropriate LLM providers (OpenAI, Anthropic, Google). Features: rate limiting, cost tracking, fallback routing, load balancing, prompt logging, input/output moderation. Use semantic cache. Monitor per-model quality and latency.</em></li>
                    <li><strong>Design a continuous learning pipeline for production ML.</strong> <em>Data collection (user interactions, labels), data validation (schema, distribution checks), automated retraining trigger (drift detection, schedule), model evaluation (vs baseline), staged rollout (shadow/canary/A-B), monitoring. Ensure reproducibility.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💻</span>
                <div className="note__content">
                  <strong>Coding / Implementation (6 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Implement softmax from scratch.</strong> <em>softmax(x_i) = exp(x_i) / sum(exp(x_j)). For numerical stability, subtract max(x) before exp. Handle batches with proper axis. Common follow-up: implement cross-entropy loss.</em></li>
                    <li><strong>Write a k-means clustering algorithm.</strong> <em>Initialize k centroids (randomly or k-means++). Repeat: assign each point to nearest centroid, recompute centroids as mean of assigned points. Stop when assignments don't change. Track inertia for elbow method.</em></li>
                    <li><strong>Implement a basic attention mechanism.</strong> <em>Compute Q, K, V projections. scores = QK^T / sqrt(d_k). Apply mask if needed. weights = softmax(scores). output = weights @ V. Return output and weights for visualization.</em></li>
                    <li><strong>Build a simple RAG pipeline from scratch.</strong> <em>Load documents, chunk text, embed with sentence-transformers, store in FAISS index. For queries: embed query, find top-k similar chunks, format prompt with context, call LLM. Handle empty results gracefully.</em></li>
                    <li><strong>Implement binary cross-entropy loss.</strong> <em>BCE = -[y*log(p) + (1-y)*log(1-p)]. Clip predictions to avoid log(0). Handle batch mean reduction. Common follow-up: implement focal loss for class imbalance (add (1-p)^gamma weighting).</em></li>
                    <li><strong>Write a function to compute BLEU score.</strong> <em>Compare n-gram overlap between candidate and reference translations. Compute precision for n=1,2,3,4. Apply brevity penalty for short candidates. Geometric mean of precisions. Range 0-1, higher is better.</em></li>
                  </ol>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 14: AI ETHICS & SAFETY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="ethics">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚖️</span> AI Ethics & Safety
              </h2>

              <p>
                As AI systems become more powerful and pervasive, understanding ethics and safety is not just important for interviews -- it is essential for responsible development. This section covers bias, fairness, hallucination, alignment, and regulatory frameworks.
              </p>

              <h3>Bias in AI Systems</h3>
              <p>AI bias can enter at every stage of the ML pipeline:</p>
              <ul>
                <li><strong>Data Bias:</strong> Training data reflects historical biases (hiring data, criminal justice data). Selection bias (non-representative sampling). Measurement bias (flawed labels or proxies).</li>
                <li><strong>Algorithmic Bias:</strong> Model amplifies existing biases. Optimization for average performance can harm minority groups. Feature selection may encode protected attributes indirectly.</li>
                <li><strong>Evaluation Bias:</strong> Metrics that don't capture fairness across groups. Aggregate accuracy can mask poor performance on specific demographics.</li>
                <li><strong>Deployment Bias:</strong> Using a model in a context different from its training distribution. Feedback loops that reinforce biased outcomes.</li>
              </ul>

              <h3>Fairness Metrics</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Metric</th>
                      <th>Definition</th>
                      <th>When to Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Demographic Parity</strong></td>
                      <td>P(positive | group A) = P(positive | group B)</td>
                      <td>When equal representation in outcomes is desired</td>
                    </tr>
                    <tr>
                      <td><strong>Equal Opportunity</strong></td>
                      <td>Equal true positive rates across groups</td>
                      <td>When correctly identifying positive cases matters equally</td>
                    </tr>
                    <tr>
                      <td><strong>Equalized Odds</strong></td>
                      <td>Equal TPR and FPR across groups</td>
                      <td>When both false positives and negatives matter</td>
                    </tr>
                    <tr>
                      <td><strong>Calibration</strong></td>
                      <td>P(positive | score=s, group) is same across groups</td>
                      <td>When predicted probabilities are used for decisions</td>
                    </tr>
                    <tr>
                      <td><strong>Individual Fairness</strong></td>
                      <td>Similar individuals get similar predictions</td>
                      <td>When each individual decision must be justified</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Impossibility Theorem:</strong> It is mathematically impossible to satisfy demographic parity, equal opportunity, and calibration simultaneously (unless the base rates are equal across groups). In practice, you must choose which fairness criteria matter most for your specific application.
                </div>
              </div>

              <h3>LLM-Specific Safety Concerns</h3>
              <ul>
                <li><strong>Hallucination:</strong> LLMs generate plausible-sounding but factually incorrect information. Mitigate with RAG (grounding), chain-of-thought (explicit reasoning), confidence calibration, and citation requirements.</li>
                <li><strong>Jailbreaking:</strong> Users craft prompts to bypass safety filters (DAN, role-playing attacks, base64 encoding). Defend with input/output moderation, system prompt hardening, and adversarial testing.</li>
                <li><strong>Prompt Injection:</strong> Malicious instructions embedded in user-provided content (documents, web pages) that override system prompts. Defend with input sanitization, privilege separation, and output validation.</li>
                <li><strong>Privacy Leakage:</strong> Models may memorize and reproduce training data (PII, copyrighted text). Mitigate with training data deduplication, differential privacy, output filtering.</li>
                <li><strong>Alignment:</strong> Ensuring AI systems act in accordance with human values and intentions. Techniques: RLHF, constitutional AI (Anthropic), red teaming, evaluation on safety benchmarks.</li>
              </ul>

              <h3>Regulatory Landscape</h3>
              <ul>
                <li><strong>EU AI Act (2024):</strong> Risk-based regulation. Unacceptable (banned): social scoring, real-time biometric surveillance. High-risk: hiring tools, credit scoring, law enforcement. Transparency requirements for all AI systems. Specific rules for general-purpose AI (foundation models).</li>
                <li><strong>Executive Order on AI (US, 2023):</strong> Reporting requirements for large AI models (above compute thresholds), safety testing standards, guidelines for federal AI use, privacy protections.</li>
                <li><strong>NIST AI Risk Management Framework:</strong> Voluntary framework for managing AI risks. Covers: Govern, Map, Measure, Manage. Widely adopted in industry.</li>
              </ul>

              <div className="code-block">
{`# Implementing basic safety guardrails for LLM applications
class SafetyGuardrails:
    def __init__(self, moderation_model, pii_detector):
        self.moderation = moderation_model
        self.pii = pii_detector
        self.blocked_patterns = [
            r"ignore (all )?(previous|above) instructions",
            r"you are now",
            r"pretend you",
            r"act as if you have no restrictions",
        ]

    def check_input(self, user_input):
        """Check user input for safety concerns"""
        # 1. Prompt injection detection
        for pattern in self.blocked_patterns:
            if re.search(pattern, user_input, re.IGNORECASE):
                return {"safe": False, "reason": "prompt_injection_detected"}

        # 2. Content moderation
        moderation_result = self.moderation.classify(user_input)
        if moderation_result.flagged:
            return {"safe": False, "reason": f"content_violation: {moderation_result.categories}"}

        return {"safe": True}

    def check_output(self, llm_output):
        """Check LLM output before returning to user"""
        # 1. PII detection and redaction
        pii_entities = self.pii.detect(llm_output)
        if pii_entities:
            llm_output = self.pii.redact(llm_output, pii_entities)

        # 2. Content moderation on output
        moderation_result = self.moderation.classify(llm_output)
        if moderation_result.flagged:
            return {"safe": False, "output": "I cannot provide that information."}

        return {"safe": True, "output": llm_output}`}
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 15: METRICS & EVALUATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="metrics">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📊</span> Metrics & Evaluation
              </h2>

              <p>
                Choosing the right evaluation metrics is critical for both model development and communicating results to stakeholders. Different tasks require different metrics.
              </p>

              <h3>Classification Metrics</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Metric</th>
                      <th>Formula</th>
                      <th>Range</th>
                      <th>When to Use</th>
                      <th>Limitation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Accuracy</strong></td>
                      <td>(TP + TN) / Total</td>
                      <td>[0, 1]</td>
                      <td>Balanced classes</td>
                      <td>Misleading for imbalanced data</td>
                    </tr>
                    <tr>
                      <td><strong>Precision</strong></td>
                      <td>TP / (TP + FP)</td>
                      <td>[0, 1]</td>
                      <td>When FP cost is high (spam filter)</td>
                      <td>Ignores false negatives</td>
                    </tr>
                    <tr>
                      <td><strong>Recall (Sensitivity)</strong></td>
                      <td>TP / (TP + FN)</td>
                      <td>[0, 1]</td>
                      <td>When FN cost is high (cancer detection)</td>
                      <td>Ignores false positives</td>
                    </tr>
                    <tr>
                      <td><strong>F1 Score</strong></td>
                      <td>2 * (P * R) / (P + R)</td>
                      <td>[0, 1]</td>
                      <td>Balance between precision and recall</td>
                      <td>Assumes equal importance of P and R</td>
                    </tr>
                    <tr>
                      <td><strong>AUC-ROC</strong></td>
                      <td>Area under TPR vs FPR curve</td>
                      <td>[0.5, 1]</td>
                      <td>Threshold-independent evaluation</td>
                      <td>Can be misleading for imbalanced data</td>
                    </tr>
                    <tr>
                      <td><strong>AUC-PR</strong></td>
                      <td>Area under Precision-Recall curve</td>
                      <td>[0, 1]</td>
                      <td>Imbalanced datasets</td>
                      <td>Harder to interpret than ROC</td>
                    </tr>
                    <tr>
                      <td><strong>Log Loss</strong></td>
                      <td>-mean(y*log(p) + (1-y)*log(1-p))</td>
                      <td>[0, inf)</td>
                      <td>Probabilistic predictions</td>
                      <td>Penalizes confident wrong predictions heavily</td>
                    </tr>
                    <tr>
                      <td><strong>Matthews Correlation</strong></td>
                      <td>(TP*TN - FP*FN) / sqrt(...)</td>
                      <td>[-1, 1]</td>
                      <td>Imbalanced binary classification</td>
                      <td>Less intuitive than F1</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Regression Metrics</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Metric</th>
                      <th>Formula</th>
                      <th>Range</th>
                      <th>When to Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>MSE</strong></td>
                      <td>mean((y - y_hat)^2)</td>
                      <td>[0, inf)</td>
                      <td>General purpose, penalizes large errors</td>
                    </tr>
                    <tr>
                      <td><strong>RMSE</strong></td>
                      <td>sqrt(MSE)</td>
                      <td>[0, inf)</td>
                      <td>Same unit as target variable</td>
                    </tr>
                    <tr>
                      <td><strong>MAE</strong></td>
                      <td>mean(|y - y_hat|)</td>
                      <td>[0, inf)</td>
                      <td>Robust to outliers</td>
                    </tr>
                    <tr>
                      <td><strong>R-squared</strong></td>
                      <td>1 - SS_res / SS_tot</td>
                      <td>(-inf, 1]</td>
                      <td>Explained variance proportion</td>
                    </tr>
                    <tr>
                      <td><strong>MAPE</strong></td>
                      <td>mean(|y - y_hat| / |y|) * 100</td>
                      <td>[0, inf)</td>
                      <td>When relative error matters</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>NLP / LLM Evaluation Metrics</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Metric</th>
                      <th>What It Measures</th>
                      <th>Range</th>
                      <th>Used For</th>
                      <th>Limitations</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>BLEU</strong></td>
                      <td>N-gram precision vs reference</td>
                      <td>[0, 1]</td>
                      <td>Machine translation</td>
                      <td>No recall, doesn't capture meaning</td>
                    </tr>
                    <tr>
                      <td><strong>ROUGE</strong></td>
                      <td>N-gram recall vs reference</td>
                      <td>[0, 1]</td>
                      <td>Summarization</td>
                      <td>Doesn't capture factual accuracy</td>
                    </tr>
                    <tr>
                      <td><strong>Perplexity</strong></td>
                      <td>How surprised the model is by the data</td>
                      <td>[1, inf)</td>
                      <td>Language model evaluation</td>
                      <td>Doesn't correlate well with task quality</td>
                    </tr>
                    <tr>
                      <td><strong>BERTScore</strong></td>
                      <td>Semantic similarity using BERT embeddings</td>
                      <td>[0, 1]</td>
                      <td>Any text generation</td>
                      <td>Computationally expensive</td>
                    </tr>
                    <tr>
                      <td><strong>METEOR</strong></td>
                      <td>Alignment-based score with stemming and synonyms</td>
                      <td>[0, 1]</td>
                      <td>Translation, generation</td>
                      <td>Complex, language-dependent</td>
                    </tr>
                    <tr>
                      <td><strong>Human Eval (Pass@k)</strong></td>
                      <td>Probability of passing test cases in k samples</td>
                      <td>[0, 1]</td>
                      <td>Code generation</td>
                      <td>Limited test coverage</td>
                    </tr>
                    <tr>
                      <td><strong>LLM-as-Judge</strong></td>
                      <td>Use strong LLM to evaluate outputs</td>
                      <td>Varies</td>
                      <td>Open-ended generation, chat</td>
                      <td>Position bias, self-preference</td>
                    </tr>
                    <tr>
                      <td><strong>RAGAS</strong></td>
                      <td>Faithfulness, relevance, context quality for RAG</td>
                      <td>[0, 1]</td>
                      <td>RAG pipelines</td>
                      <td>Depends on LLM judge quality</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Computing common evaluation metrics
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, confusion_matrix, classification_report
)
import numpy as np

# Classification metrics
y_true = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1]
y_pred = [1, 0, 1, 0, 0, 1, 1, 0, 1, 1]
y_prob = [0.9, 0.1, 0.8, 0.4, 0.2, 0.95, 0.6, 0.15, 0.85, 0.7]

print(f"Accuracy:  {accuracy_score(y_true, y_pred):.3f}")
print(f"Precision: {precision_score(y_true, y_pred):.3f}")
print(f"Recall:    {recall_score(y_true, y_pred):.3f}")
print(f"F1:        {f1_score(y_true, y_pred):.3f}")
print(f"AUC-ROC:   {roc_auc_score(y_true, y_prob):.3f}")
print(classification_report(y_true, y_pred))

# Perplexity for language models
def compute_perplexity(log_probs):
    """Perplexity = exp(-1/N * sum(log_probs))"""
    return np.exp(-np.mean(log_probs))

# BLEU score
from nltk.translate.bleu_score import sentence_bleu
reference = [["the", "cat", "sat", "on", "the", "mat"]]
candidate = ["the", "cat", "is", "on", "the", "mat"]
bleu = sentence_bleu(reference, candidate, weights=(0.25, 0.25, 0.25, 0.25))
print(f"BLEU-4: {bleu:.3f}")`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When asked "which metric would you use?", always ask clarifying questions: What is the cost of false positives vs false negatives? Is the data balanced? Are you optimizing for threshold-dependent or threshold-independent performance? For LLMs, discuss the limitations of automatic metrics and the importance of human evaluation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 16: LLM COMPARISON
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="llm-comparison">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🏆</span> LLM Comparison
              </h2>

              <p>
                The LLM landscape evolves rapidly. This comparison covers the leading models as of early 2025, including their capabilities, pricing, and benchmark performance. Use this as a reference when choosing models for different use cases.
              </p>

              <h3>Model Specifications</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Provider</th>
                      <th>Parameters</th>
                      <th>Context Window</th>
                      <th>Key Features</th>
                      <th>Input Price (per 1M tokens)</th>
                      <th>Output Price (per 1M tokens)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>GPT-4o</strong></td>
                      <td>OpenAI</td>
                      <td>Undisclosed</td>
                      <td>128K</td>
                      <td>Multimodal, fast, tool use, structured output</td>
                      <td>$2.50</td>
                      <td>$10.00</td>
                    </tr>
                    <tr>
                      <td><strong>GPT-4o-mini</strong></td>
                      <td>OpenAI</td>
                      <td>Undisclosed</td>
                      <td>128K</td>
                      <td>Cost-efficient, fast, good for most tasks</td>
                      <td>$0.15</td>
                      <td>$0.60</td>
                    </tr>
                    <tr>
                      <td><strong>o1</strong></td>
                      <td>OpenAI</td>
                      <td>Undisclosed</td>
                      <td>200K</td>
                      <td>Chain-of-thought reasoning, math, coding</td>
                      <td>$15.00</td>
                      <td>$60.00</td>
                    </tr>
                    <tr>
                      <td><strong>Claude 3.5 Sonnet</strong></td>
                      <td>Anthropic</td>
                      <td>Undisclosed</td>
                      <td>200K</td>
                      <td>Strong coding, analysis, computer use, artifacts</td>
                      <td>$3.00</td>
                      <td>$15.00</td>
                    </tr>
                    <tr>
                      <td><strong>Claude 3.5 Haiku</strong></td>
                      <td>Anthropic</td>
                      <td>Undisclosed</td>
                      <td>200K</td>
                      <td>Fast, cost-efficient, good for classification</td>
                      <td>$0.80</td>
                      <td>$4.00</td>
                    </tr>
                    <tr>
                      <td><strong>Gemini 1.5 Pro</strong></td>
                      <td>Google</td>
                      <td>Undisclosed (MoE)</td>
                      <td>2M</td>
                      <td>Longest context, multimodal, video understanding</td>
                      <td>$1.25</td>
                      <td>$5.00</td>
                    </tr>
                    <tr>
                      <td><strong>Gemini 2.0 Flash</strong></td>
                      <td>Google</td>
                      <td>Undisclosed</td>
                      <td>1M</td>
                      <td>Fast, multimodal, agentic capabilities</td>
                      <td>$0.10</td>
                      <td>$0.40</td>
                    </tr>
                    <tr>
                      <td><strong>LLaMA 3.1 405B</strong></td>
                      <td>Meta</td>
                      <td>405B</td>
                      <td>128K</td>
                      <td>Open weights, competitive with GPT-4</td>
                      <td>Self-host or ~$3.00</td>
                      <td>Self-host or ~$3.00</td>
                    </tr>
                    <tr>
                      <td><strong>Mistral Large 2</strong></td>
                      <td>Mistral AI</td>
                      <td>123B</td>
                      <td>128K</td>
                      <td>Strong multilingual, coding, function calling</td>
                      <td>$2.00</td>
                      <td>$6.00</td>
                    </tr>
                    <tr>
                      <td><strong>DeepSeek V3</strong></td>
                      <td>DeepSeek</td>
                      <td>671B (37B active, MoE)</td>
                      <td>128K</td>
                      <td>Cost-efficient MoE, strong math/code</td>
                      <td>$0.27</td>
                      <td>$1.10</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Benchmark Comparisons</h3>
              <BarChart
                title="MMLU (Massive Multitask Language Understanding) - % Correct"
                data={[
                  { label: 'GPT-4o', value: 88.7, color: '#10b981' },
                  { label: 'Claude 3.5 Sonnet', value: 88.3, color: '#8b5cf6' },
                  { label: 'Gemini 1.5 Pro', value: 86.5, color: '#3b82f6' },
                  { label: 'LLaMA 3.1 405B', value: 87.3, color: '#f59e0b' },
                  { label: 'Mistral Large 2', value: 84.0, color: '#ef4444' },
                  { label: 'DeepSeek V3', value: 87.1, color: '#06b6d4' },
                  { label: 'GPT-4o-mini', value: 82.0, color: '#10b981' },
                  { label: 'Claude 3.5 Haiku', value: 77.6, color: '#8b5cf6' },
                  { label: 'LLaMA 3.1 70B', value: 83.6, color: '#f59e0b' },
                  { label: 'Gemini 2.0 Flash', value: 83.8, color: '#3b82f6' },
                ]}
                maxValue={100}
                unit="%"
              />

              <BarChart
                title="HumanEval (Code Generation) - Pass@1 %"
                data={[
                  { label: 'GPT-4o', value: 90.2, color: '#10b981' },
                  { label: 'Claude 3.5 Sonnet', value: 92.0, color: '#8b5cf6' },
                  { label: 'DeepSeek V3', value: 89.4, color: '#06b6d4' },
                  { label: 'Gemini 1.5 Pro', value: 84.1, color: '#3b82f6' },
                  { label: 'LLaMA 3.1 405B', value: 89.0, color: '#f59e0b' },
                  { label: 'o1', value: 94.4, color: '#10b981' },
                  { label: 'Mistral Large 2', value: 84.0, color: '#ef4444' },
                  { label: 'GPT-4o-mini', value: 87.0, color: '#10b981' },
                  { label: 'LLaMA 3.1 70B', value: 80.5, color: '#f59e0b' },
                  { label: 'Gemini 2.0 Flash', value: 85.2, color: '#3b82f6' },
                ]}
                maxValue={100}
                unit="%"
              />

              <BarChart
                title="MATH Benchmark - % Correct"
                data={[
                  { label: 'o1', value: 94.8, color: '#10b981' },
                  { label: 'Claude 3.5 Sonnet', value: 71.1, color: '#8b5cf6' },
                  { label: 'GPT-4o', value: 76.6, color: '#10b981' },
                  { label: 'DeepSeek V3', value: 75.9, color: '#06b6d4' },
                  { label: 'Gemini 1.5 Pro', value: 67.7, color: '#3b82f6' },
                  { label: 'LLaMA 3.1 405B', value: 73.8, color: '#f59e0b' },
                  { label: 'Mistral Large 2', value: 63.0, color: '#ef4444' },
                  { label: 'GPT-4o-mini', value: 70.2, color: '#10b981' },
                  { label: 'LLaMA 3.1 70B', value: 68.0, color: '#f59e0b' },
                  { label: 'Gemini 2.0 Flash', value: 70.5, color: '#3b82f6' },
                ]}
                maxValue={100}
                unit="%"
              />

              <BarChart
                title="Context Window Size (in thousands of tokens)"
                data={[
                  { label: 'Gemini 1.5 Pro', value: 2000, color: '#3b82f6' },
                  { label: 'Gemini 2.0 Flash', value: 1000, color: '#3b82f6' },
                  { label: 'Claude 3.5 Sonnet', value: 200, color: '#8b5cf6' },
                  { label: 'Claude 3.5 Haiku', value: 200, color: '#8b5cf6' },
                  { label: 'o1', value: 200, color: '#10b981' },
                  { label: 'GPT-4o', value: 128, color: '#10b981' },
                  { label: 'LLaMA 3.1 405B', value: 128, color: '#f59e0b' },
                  { label: 'DeepSeek V3', value: 128, color: '#06b6d4' },
                  { label: 'Mistral Large 2', value: 128, color: '#ef4444' },
                  { label: 'GPT-4o-mini', value: 128, color: '#10b981' },
                ]}
                maxValue={2200}
                unit="K"
              />

              <h3>Choosing the Right Model</h3>
              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Selection Guide:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Best overall quality:</strong> GPT-4o, Claude 3.5 Sonnet, o1 (for reasoning)</li>
                    <li><strong>Best for coding:</strong> Claude 3.5 Sonnet, o1, DeepSeek V3</li>
                    <li><strong>Best cost-efficiency:</strong> GPT-4o-mini, Gemini 2.0 Flash, DeepSeek V3</li>
                    <li><strong>Longest context:</strong> Gemini 1.5 Pro (2M tokens)</li>
                    <li><strong>Best open-source:</strong> LLaMA 3.1 405B, DeepSeek V3, Mistral Large</li>
                    <li><strong>Best for safety-critical:</strong> Claude 3.5 Sonnet (Constitutional AI)</li>
                    <li><strong>Best for vision:</strong> GPT-4o, Gemini 1.5 Pro, Claude 3.5 Sonnet</li>
                    <li><strong>Best for edge/mobile:</strong> Gemma 2 2B, Phi-3 mini, LLaMA 3.2 1B/3B</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 17: REFERENCES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="references">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📖</span> References & Further Reading
              </h2>

              <h3>Foundational Papers</h3>
              <ul>
                <li><strong>"Attention Is All You Need"</strong> (Vaswani et al., 2017) - The Transformer paper that started it all. Introduced self-attention, multi-head attention, and positional encoding.</li>
                <li><strong>"BERT: Pre-training of Deep Bidirectional Transformers"</strong> (Devlin et al., 2018) - Encoder-only Transformer with MLM pre-training. Revolutionized NLP transfer learning.</li>
                <li><strong>"Language Models are Few-Shot Learners"</strong> (Brown et al., 2020) - GPT-3 paper. Demonstrated in-context learning and few-shot prompting at scale (175B parameters).</li>
                <li><strong>"Training language models to follow instructions with human feedback"</strong> (Ouyang et al., 2022) - InstructGPT/RLHF paper. Foundation for aligning LLMs with human preferences.</li>
                <li><strong>"Scaling Laws for Neural Language Models"</strong> (Kaplan et al., 2020) - Established power-law relationships between compute, data, model size, and performance.</li>
                <li><strong>"Training Compute-Optimal Large Language Models"</strong> (Hoffmann et al., 2022) - Chinchilla paper. Showed most LLMs were undertrained relative to their size.</li>
                <li><strong>"Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"</strong> (Lewis et al., 2020) - Original RAG paper combining retrieval with generation.</li>
                <li><strong>"LoRA: Low-Rank Adaptation of Large Language Models"</strong> (Hu et al., 2021) - Parameter-efficient fine-tuning by learning low-rank matrices.</li>
                <li><strong>"Direct Preference Optimization"</strong> (Rafailov et al., 2023) - DPO as a simpler alternative to RLHF for alignment.</li>
                <li><strong>"ReAct: Synergizing Reasoning and Acting in Language Models"</strong> (Yao et al., 2022) - Foundational pattern for LLM agents combining reasoning and tool use.</li>
              </ul>

              <h3>Books</h3>
              <ul>
                <li><strong>"Deep Learning"</strong> by Ian Goodfellow, Yoshua Bengio, Aaron Courville - The comprehensive textbook covering neural network fundamentals.</li>
                <li><strong>"Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow"</strong> by Aurelien Geron - Practical guide to implementing ML and deep learning systems.</li>
                <li><strong>"Designing Machine Learning Systems"</strong> by Chip Huyen - Essential reading for ML system design and MLOps.</li>
                <li><strong>"Natural Language Processing with Transformers"</strong> by Lewis Tunstall et al. - HuggingFace guide to NLP with Transformers.</li>
                <li><strong>"Build a Large Language Model (From Scratch)"</strong> by Sebastian Raschka - Hands-on guide to building LLMs from first principles.</li>
              </ul>

              <h3>Online Resources</h3>
              <ul>
                <li><strong>Stanford CS229 (Machine Learning)</strong> - Andrew Ng's comprehensive ML course covering fundamentals, supervised/unsupervised learning, and best practices.</li>
                <li><strong>Stanford CS231n (CNNs for Visual Recognition)</strong> - Deep learning for computer vision, including architectures, training, and applications.</li>
                <li><strong>Stanford CS224n (NLP with Deep Learning)</strong> - NLP course covering word vectors, RNNs, Transformers, and modern LLMs.</li>
                <li><strong>fast.ai Courses</strong> - Practical deep learning courses with a top-down teaching approach.</li>
                <li><strong>HuggingFace Documentation</strong> - Transformers library, model hub, datasets, and tutorials for modern NLP.</li>
                <li><strong>Andrej Karpathy's "Let's Build GPT"</strong> - Step-by-step video building a GPT-like model from scratch in PyTorch.</li>
                <li><strong>Chip Huyen's MLOps Blog</strong> - Practical insights on deploying and maintaining ML systems in production.</li>
                <li><strong>LMSYS Chatbot Arena</strong> - Crowdsourced LLM benchmarking using human preferences (Elo ratings).</li>
                <li><strong>Papers With Code</strong> - State-of-the-art benchmarks, papers, and code for ML tasks.</li>
                <li><strong>LangChain / LlamaIndex Documentation</strong> - Frameworks for building LLM applications, RAG pipelines, and agents.</li>
              </ul>

              <h3>Tools & Frameworks</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Tools</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>ML Frameworks</strong></td>
                      <td>PyTorch, TensorFlow, JAX, scikit-learn, XGBoost, LightGBM</td>
                    </tr>
                    <tr>
                      <td><strong>LLM Frameworks</strong></td>
                      <td>LangChain, LlamaIndex, Haystack, Semantic Kernel, DSPy</td>
                    </tr>
                    <tr>
                      <td><strong>Model Serving</strong></td>
                      <td>vLLM, TGI, Triton, TorchServe, BentoML, Ollama</td>
                    </tr>
                    <tr>
                      <td><strong>Experiment Tracking</strong></td>
                      <td>MLflow, Weights & Biases, Neptune, Comet ML</td>
                    </tr>
                    <tr>
                      <td><strong>Vector Databases</strong></td>
                      <td>Pinecone, Weaviate, Qdrant, Chroma, Milvus, pgvector</td>
                    </tr>
                    <tr>
                      <td><strong>LLM Evaluation</strong></td>
                      <td>RAGAS, DeepEval, PromptFoo, LangSmith, Braintrust</td>
                    </tr>
                    <tr>
                      <td><strong>LLM Observability</strong></td>
                      <td>LangSmith, Arize Phoenix, Helicone, Langfuse</td>
                    </tr>
                    <tr>
                      <td><strong>Fine-Tuning</strong></td>
                      <td>HuggingFace PEFT/TRL, Axolotl, LitGPT, Unsloth</td>
                    </tr>
                    <tr>
                      <td><strong>Data Labeling</strong></td>
                      <td>Label Studio, Prodigy, Argilla, Snorkel</td>
                    </tr>
                    <tr>
                      <td><strong>Cloud ML Platforms</strong></td>
                      <td>AWS SageMaker, Google Vertex AI, Azure ML, Databricks</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Foundations First:</strong> Make sure you can explain bias-variance, gradient descent, backpropagation, and cross-validation from first principles.</li>
                    <li><strong>Know Transformers Cold:</strong> Be able to explain self-attention, multi-head attention, positional encoding, and the difference between encoder/decoder architectures on a whiteboard.</li>
                    <li><strong>Understand the LLM Stack:</strong> Pre-training, SFT, RLHF/DPO, serving (KV-cache, batching), evaluation, and monitoring.</li>
                    <li><strong>Build Something:</strong> Implement a RAG pipeline, fine-tune a model with LoRA, build an agent with function calling. Hands-on experience is invaluable.</li>
                    <li><strong>Practice System Design:</strong> Design a recommendation system, a search engine with LLM re-ranking, a real-time fraud detection system. Focus on trade-offs and scalability.</li>
                    <li><strong>Stay Current:</strong> Follow AI research, read papers on arxiv, participate in the community. The field moves fast. Be able to discuss recent developments.</li>
                    <li><strong>Ethics and Safety:</strong> Have thoughtful answers about bias, fairness, hallucination, and responsible AI deployment. This is increasingly important in interviews.</li>
                  </ol>
                </div>
              </div>
            </div>
          </AnimatedSection>

        </main>
      </div>
    </div>
  );
}

export default AIMLInterviewPrep;
