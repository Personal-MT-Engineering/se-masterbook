import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'relational-vs-nosql', label: 'Relational vs NoSQL' },
  { id: 'acid-properties', label: 'ACID Properties' },
  { id: 'base-properties', label: 'BASE Properties' },
  { id: 'sql-fundamentals', label: 'SQL Fundamentals' },
  { id: 'indexing-deep-dive', label: 'Indexing Deep Dive' },
  { id: 'transactions-isolation', label: 'Transactions & Isolation' },
  { id: 'replication-strategies', label: 'Replication Strategies' },
  { id: 'sharding-partitioning', label: 'Sharding & Partitioning' },
  { id: 'query-optimization', label: 'Query Optimization' },
  { id: 'cap-theorem', label: 'CAP Theorem' },
  { id: 'specialized-databases', label: 'Specialized Databases' },
  { id: 'newsql-modern', label: 'NewSQL & Modern DBs' },
  { id: 'connection-pooling', label: 'Connection Pooling' },
  { id: 'interview-questions', label: 'Interview Questions' },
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

/* ─── B+ Tree Structure Diagram ─── */
function BPlusTreeDiagram() {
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
      <div className="diagram-container__title">B+ Tree Index Structure</div>
      <svg viewBox="0 0 760 420" style={{ width: '100%', maxWidth: 760 }}>
        <defs>
          <marker id="bptree-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Root node */}
        <motion.rect {...blockStyle('root', 280, 20, 200, 45, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('root')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={380} y={40} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Root Node</text>
        <text x={380} y={56} textAnchor="middle" fill="#fef3c7" fontSize={10}>[ 30 | 60 ]</text>

        {/* Internal nodes */}
        <motion.rect {...blockStyle('int1', 60, 120, 180, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('int1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={150} y={140} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Internal Node</text>
        <text x={150} y={156} textAnchor="middle" fill="#e2e8f0" fontSize={10}>[ 10 | 20 ]</text>

        <motion.rect {...blockStyle('int2', 290, 120, 180, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('int2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={380} y={140} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Internal Node</text>
        <text x={380} y={156} textAnchor="middle" fill="#e2e8f0" fontSize={10}>[ 40 | 50 ]</text>

        <motion.rect {...blockStyle('int3', 520, 120, 180, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('int3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={610} y={140} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Internal Node</text>
        <text x={610} y={156} textAnchor="middle" fill="#e2e8f0" fontSize={10}>[ 70 | 80 ]</text>

        {/* Leaf nodes */}
        <motion.rect {...blockStyle('leaf1', 10, 240, 100, 50, '#10b981')}
          onMouseEnter={() => setHoveredBlock('leaf1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={60} y={260} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Leaf</text>
        <text x={60} y={278} textAnchor="middle" fill="#d1fae5" fontSize={9}>1,5,8</text>

        <motion.rect {...blockStyle('leaf2', 120, 240, 100, 50, '#10b981')}
          onMouseEnter={() => setHoveredBlock('leaf2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={170} y={260} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Leaf</text>
        <text x={170} y={278} textAnchor="middle" fill="#d1fae5" fontSize={9}>10,15,18</text>

        <motion.rect {...blockStyle('leaf3', 230, 240, 100, 50, '#10b981')}
          onMouseEnter={() => setHoveredBlock('leaf3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={280} y={260} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Leaf</text>
        <text x={280} y={278} textAnchor="middle" fill="#d1fae5" fontSize={9}>20,25,28</text>

        <motion.rect {...blockStyle('leaf4', 340, 240, 100, 50, '#10b981')}
          onMouseEnter={() => setHoveredBlock('leaf4')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={390} y={260} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Leaf</text>
        <text x={390} y={278} textAnchor="middle" fill="#d1fae5" fontSize={9}>30,35,38</text>

        <motion.rect {...blockStyle('leaf5', 450, 240, 100, 50, '#10b981')}
          onMouseEnter={() => setHoveredBlock('leaf5')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.65 }} viewport={{ once: true }} />
        <text x={500} y={260} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Leaf</text>
        <text x={500} y={278} textAnchor="middle" fill="#d1fae5" fontSize={9}>40,45,48</text>

        <motion.rect {...blockStyle('leaf6', 560, 240, 100, 50, '#10b981')}
          onMouseEnter={() => setHoveredBlock('leaf6')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
        <text x={610} y={260} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Leaf</text>
        <text x={610} y={278} textAnchor="middle" fill="#d1fae5" fontSize={9}>60,65,70</text>

        {/* Linked leaf pointers */}
        <motion.line x1={110} y1={270} x2={120} y2={270} stroke="#10b981" strokeWidth={2} strokeDasharray="4 2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <motion.line x1={220} y1={270} x2={230} y2={270} stroke="#10b981" strokeWidth={2} strokeDasharray="4 2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.85 }} viewport={{ once: true }} />
        <motion.line x1={330} y1={270} x2={340} y2={270} stroke="#10b981" strokeWidth={2} strokeDasharray="4 2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.9 }} viewport={{ once: true }} />
        <motion.line x1={440} y1={270} x2={450} y2={270} stroke="#10b981" strokeWidth={2} strokeDasharray="4 2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.95 }} viewport={{ once: true }} />
        <motion.line x1={550} y1={270} x2={560} y2={270} stroke="#10b981" strokeWidth={2} strokeDasharray="4 2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.0 }} viewport={{ once: true }} />

        {/* Root to internal node arrows */}
        <line x1={330} y1={65} x2={150} y2={120} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#bptree-arrow)" />
        <line x1={380} y1={65} x2={380} y2={120} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#bptree-arrow)" />
        <line x1={430} y1={65} x2={610} y2={120} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#bptree-arrow)" />

        {/* Internal to leaf arrows */}
        <line x1={100} y1={165} x2={60} y2={240} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#bptree-arrow)" />
        <line x1={150} y1={165} x2={170} y2={240} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#bptree-arrow)" />
        <line x1={200} y1={165} x2={280} y2={240} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#bptree-arrow)" />

        <line x1={340} y1={165} x2={390} y2={240} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#bptree-arrow)" />
        <line x1={420} y1={165} x2={500} y2={240} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#bptree-arrow)" />

        <line x1={560} y1={165} x2={610} y2={240} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#bptree-arrow)" />

        {/* Data pointers from leaves */}
        <text x={60} y={310} textAnchor="middle" fill="#64748b" fontSize={9}>Data Ptrs</text>
        <text x={170} y={310} textAnchor="middle" fill="#64748b" fontSize={9}>Data Ptrs</text>
        <text x={280} y={310} textAnchor="middle" fill="#64748b" fontSize={9}>Data Ptrs</text>
        <text x={390} y={310} textAnchor="middle" fill="#64748b" fontSize={9}>Data Ptrs</text>
        <text x={500} y={310} textAnchor="middle" fill="#64748b" fontSize={9}>Data Ptrs</text>
        <text x={610} y={310} textAnchor="middle" fill="#64748b" fontSize={9}>Data Ptrs</text>

        {/* Legend */}
        <rect x={180} y={345} width={14} height={14} rx={3} fill="#f59e0b" />
        <text x={200} y={356} fill="#94a3b8" fontSize={10}>Root (search keys)</text>

        <rect x={320} y={345} width={14} height={14} rx={3} fill="#8b5cf6" />
        <text x={340} y={356} fill="#94a3b8" fontSize={10}>Internal (guide search)</text>

        <rect x={490} y={345} width={14} height={14} rx={3} fill="#10b981" />
        <text x={510} y={356} fill="#94a3b8" fontSize={10}>Leaf (data + linked list)</text>

        <text x={380} y={400} textAnchor="middle" fill="#64748b" fontSize={10} fontStyle="italic">
          Leaf nodes form a doubly-linked list for efficient range scans
        </text>
      </svg>
    </div>
  );
}

/* ─── MVCC Flow Diagram ─── */
function MVCCFlowDiagram() {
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
      <div className="diagram-container__title">MVCC (Multi-Version Concurrency Control) Flow</div>
      <svg viewBox="0 0 800 380" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="mvcc-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Timeline */}
        <line x1={80} y1={30} x2={750} y2={30} stroke="#475569" strokeWidth={2} />
        <text x={400} y={20} textAnchor="middle" fill="#94a3b8" fontSize={11} fontWeight={600}>Time</text>
        <polygon points="750,25 760,30 750,35" fill="#475569" />

        {/* Time markers */}
        <line x1={150} y1={25} x2={150} y2={35} stroke="#64748b" strokeWidth={1.5} />
        <text x={150} y={50} textAnchor="middle" fill="#64748b" fontSize={9}>t1</text>

        <line x1={300} y1={25} x2={300} y2={35} stroke="#64748b" strokeWidth={1.5} />
        <text x={300} y={50} textAnchor="middle" fill="#64748b" fontSize={9}>t2</text>

        <line x1={450} y1={25} x2={450} y2={35} stroke="#64748b" strokeWidth={1.5} />
        <text x={450} y={50} textAnchor="middle" fill="#64748b" fontSize={9}>t3</text>

        <line x1={600} y1={25} x2={600} y2={35} stroke="#64748b" strokeWidth={1.5} />
        <text x={600} y={50} textAnchor="middle" fill="#64748b" fontSize={9}>t4</text>

        {/* Transaction A */}
        <text x={30} y={100} textAnchor="middle" fill="#3b82f6" fontSize={11} fontWeight={700}>Tx A</text>
        <motion.rect {...boxStyle('txA-begin', '#3b82f6')} x={120} y={75} width={80} height={35}
          onMouseEnter={() => setHoveredBlock('txA-begin')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={160} y={97} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>BEGIN</text>

        <motion.rect {...boxStyle('txA-read', '#3b82f6')} x={270} y={75} width={80} height={35}
          onMouseEnter={() => setHoveredBlock('txA-read')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={310} y={90} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>READ</text>
        <text x={310} y={103} textAnchor="middle" fill="#dbeafe" fontSize={8}>sees v1</text>

        <motion.rect {...boxStyle('txA-read2', '#3b82f6')} x={420} y={75} width={80} height={35}
          onMouseEnter={() => setHoveredBlock('txA-read2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={460} y={90} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>READ</text>
        <text x={460} y={103} textAnchor="middle" fill="#dbeafe" fontSize={8}>still sees v1</text>

        <motion.rect {...boxStyle('txA-commit', '#3b82f6')} x={570} y={75} width={80} height={35}
          onMouseEnter={() => setHoveredBlock('txA-commit')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={610} y={97} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>COMMIT</text>

        {/* Arrows for Tx A */}
        <line x1={200} y1={92} x2={270} y2={92} stroke="#3b82f6" strokeWidth={1.5} markerEnd="url(#mvcc-arrow)" />
        <line x1={350} y1={92} x2={420} y2={92} stroke="#3b82f6" strokeWidth={1.5} markerEnd="url(#mvcc-arrow)" />
        <line x1={500} y1={92} x2={570} y2={92} stroke="#3b82f6" strokeWidth={1.5} markerEnd="url(#mvcc-arrow)" />

        {/* Transaction B */}
        <text x={30} y={180} textAnchor="middle" fill="#f59e0b" fontSize={11} fontWeight={700}>Tx B</text>
        <motion.rect {...boxStyle('txB-begin', '#f59e0b')} x={195} y={155} width={80} height={35}
          onMouseEnter={() => setHoveredBlock('txB-begin')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={235} y={177} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>BEGIN</text>

        <motion.rect {...boxStyle('txB-write', '#f59e0b')} x={345} y={155} width={80} height={35}
          onMouseEnter={() => setHoveredBlock('txB-write')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={385} y={167} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>WRITE</text>
        <text x={385} y={182} textAnchor="middle" fill="#fef3c7" fontSize={8}>creates v2</text>

        <motion.rect {...boxStyle('txB-commit', '#f59e0b')} x={495} y={155} width={80} height={35}
          onMouseEnter={() => setHoveredBlock('txB-commit')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={535} y={177} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>COMMIT</text>

        {/* Arrows for Tx B */}
        <line x1={275} y1={172} x2={345} y2={172} stroke="#f59e0b" strokeWidth={1.5} markerEnd="url(#mvcc-arrow)" />
        <line x1={425} y1={172} x2={495} y2={172} stroke="#f59e0b" strokeWidth={1.5} markerEnd="url(#mvcc-arrow)" />

        {/* Version Store */}
        <motion.rect {...boxStyle('v-store', '#64748b')} x={220} y={250} width={360} height={55}
          onMouseEnter={() => setHoveredBlock('v-store')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={400} y={272} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Version Store</text>
        <text x={400} y={292} textAnchor="middle" fill="#e2e8f0" fontSize={10}>v1 (xmin=100) | v2 (xmin=200, xmax=null)</text>

        {/* Arrows to version store */}
        <line x1={310} y1={110} x2={350} y2={250} stroke="#3b82f6" strokeWidth={1} strokeDasharray="5 3" />
        <line x1={385} y1={190} x2={400} y2={250} stroke="#f59e0b" strokeWidth={1} strokeDasharray="5 3" />

        {/* Snapshot explanation */}
        <motion.rect x={150} y={330} width={500} height={35} rx={6}
          fill="#1e293b" stroke="#475569" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={400} y={352} textAnchor="middle" fill="#94a3b8" fontSize={10}>
          Tx A snapshot taken at t1: only sees versions committed before t1 (v1)
        </text>
      </svg>
    </div>
  );
}

/* ─── Replication Topologies Diagram ─── */
function ReplicationTopologiesDiagram() {
  const [hoveredBlock, setHoveredBlock] = useState(null);

  const nodeStyle = (id, fill) => ({
    fill: hoveredBlock === id ? fill : `${fill}aa`,
    stroke: hoveredBlock === id ? '#fff' : fill,
    strokeWidth: hoveredBlock === id ? 2.5 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Replication Topologies: Single-Leader, Multi-Leader, Leaderless</div>
      <svg viewBox="0 0 800 340" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="repl-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* === Single-Leader === */}
        <text x={130} y={25} textAnchor="middle" fill="#e2e8f0" fontSize={13} fontWeight={700}>Single-Leader</text>

        {/* Leader */}
        <motion.circle {...nodeStyle('sl-leader', '#f59e0b')} cx={130} cy={80} r={24}
          onMouseEnter={() => setHoveredBlock('sl-leader')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={130} y={76} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={700}>Leader</text>
        <text x={130} y={88} textAnchor="middle" fill="#fef3c7" fontSize={8}>R/W</text>

        {/* Followers */}
        <motion.circle {...nodeStyle('sl-f1', '#3b82f6')} cx={50} cy={180} r={20}
          onMouseEnter={() => setHoveredBlock('sl-f1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={50} y={176} textAnchor="middle" fill="#fff" fontSize={8} fontWeight={600}>F1</text>
        <text x={50} y={187} textAnchor="middle" fill="#dbeafe" fontSize={7}>Read</text>

        <motion.circle {...nodeStyle('sl-f2', '#3b82f6')} cx={130} cy={200} r={20}
          onMouseEnter={() => setHoveredBlock('sl-f2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={130} y={196} textAnchor="middle" fill="#fff" fontSize={8} fontWeight={600}>F2</text>
        <text x={130} y={207} textAnchor="middle" fill="#dbeafe" fontSize={7}>Read</text>

        <motion.circle {...nodeStyle('sl-f3', '#3b82f6')} cx={210} cy={180} r={20}
          onMouseEnter={() => setHoveredBlock('sl-f3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={210} y={176} textAnchor="middle" fill="#fff" fontSize={8} fontWeight={600}>F3</text>
        <text x={210} y={187} textAnchor="middle" fill="#dbeafe" fontSize={7}>Read</text>

        {/* Single-leader arrows */}
        <line x1={115} y1={102} x2={60} y2={162} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#repl-arrow)" />
        <line x1={130} y1={104} x2={130} y2={180} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#repl-arrow)" />
        <line x1={145} y1={102} x2={200} y2={162} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#repl-arrow)" />

        <text x={130} y={250} textAnchor="middle" fill="#64748b" fontSize={9}>Writes to leader only</text>
        <text x={130} y={265} textAnchor="middle" fill="#64748b" fontSize={9}>Reads from any replica</text>

        {/* === Multi-Leader === */}
        <text x={400} y={25} textAnchor="middle" fill="#e2e8f0" fontSize={13} fontWeight={700}>Multi-Leader</text>

        {/* Leaders */}
        <motion.circle {...nodeStyle('ml-l1', '#f59e0b')} cx={340} cy={90} r={22}
          onMouseEnter={() => setHoveredBlock('ml-l1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={340} y={86} textAnchor="middle" fill="#fff" fontSize={8} fontWeight={700}>L1</text>
        <text x={340} y={97} textAnchor="middle" fill="#fef3c7" fontSize={7}>R/W</text>

        <motion.circle {...nodeStyle('ml-l2', '#f59e0b')} cx={460} cy={90} r={22}
          onMouseEnter={() => setHoveredBlock('ml-l2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={460} y={86} textAnchor="middle" fill="#fff" fontSize={8} fontWeight={700}>L2</text>
        <text x={460} y={97} textAnchor="middle" fill="#fef3c7" fontSize={7}>R/W</text>

        {/* Bidirectional sync */}
        <motion.line x1={362} y1={85} x2={438} y2={85} stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.6 }} viewport={{ once: true }} />
        <motion.line x1={438} y1={95} x2={362} y2={95} stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.6 }} viewport={{ once: true }} />

        {/* Followers */}
        <motion.circle {...nodeStyle('ml-f1', '#3b82f6')} cx={340} cy={190} r={18}
          onMouseEnter={() => setHoveredBlock('ml-f1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={340} y={194} textAnchor="middle" fill="#fff" fontSize={8}>F1</text>

        <motion.circle {...nodeStyle('ml-f2', '#3b82f6')} cx={460} cy={190} r={18}
          onMouseEnter={() => setHoveredBlock('ml-f2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={460} y={194} textAnchor="middle" fill="#fff" fontSize={8}>F2</text>

        <line x1={340} y1={112} x2={340} y2={172} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#repl-arrow)" />
        <line x1={460} y1={112} x2={460} y2={172} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#repl-arrow)" />

        <text x={400} y={250} textAnchor="middle" fill="#64748b" fontSize={9}>Writes to any leader</text>
        <text x={400} y={265} textAnchor="middle" fill="#64748b" fontSize={9}>Conflict resolution needed</text>

        {/* === Leaderless === */}
        <text x={670} y={25} textAnchor="middle" fill="#e2e8f0" fontSize={13} fontWeight={700}>Leaderless</text>

        {/* All nodes equal */}
        <motion.circle {...nodeStyle('ll-n1', '#10b981')} cx={620} cy={90} r={22}
          onMouseEnter={() => setHoveredBlock('ll-n1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={620} y={86} textAnchor="middle" fill="#fff" fontSize={8} fontWeight={700}>N1</text>
        <text x={620} y={97} textAnchor="middle" fill="#d1fae5" fontSize={7}>R/W</text>

        <motion.circle {...nodeStyle('ll-n2', '#10b981')} cx={720} cy={90} r={22}
          onMouseEnter={() => setHoveredBlock('ll-n2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={720} y={86} textAnchor="middle" fill="#fff" fontSize={8} fontWeight={700}>N2</text>
        <text x={720} y={97} textAnchor="middle" fill="#d1fae5" fontSize={7}>R/W</text>

        <motion.circle {...nodeStyle('ll-n3', '#10b981')} cx={670} cy={190} r={22}
          onMouseEnter={() => setHoveredBlock('ll-n3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={670} y={186} textAnchor="middle" fill="#fff" fontSize={8} fontWeight={700}>N3</text>
        <text x={670} y={197} textAnchor="middle" fill="#d1fae5" fontSize={7}>R/W</text>

        {/* Bidirectional arrows between all nodes */}
        <line x1={640} y1={85} x2={700} y2={85} stroke="#10b981" strokeWidth={1.2} strokeDasharray="4 2" />
        <line x1={632} y1={108} x2={658} y2={172} stroke="#10b981" strokeWidth={1.2} strokeDasharray="4 2" />
        <line x1={708} y1={108} x2={682} y2={172} stroke="#10b981" strokeWidth={1.2} strokeDasharray="4 2" />

        <text x={670} y={250} textAnchor="middle" fill="#64748b" fontSize={9}>{'Quorum: W + R > N'}</text>
        <text x={670} y={265} textAnchor="middle" fill="#64748b" fontSize={9}>No single point of failure</text>

        {/* Dividers */}
        <line x1={265} y1={15} x2={265} y2={280} stroke="#334155" strokeWidth={1} strokeDasharray="4 4" />
        <line x1={535} y1={15} x2={535} y2={280} stroke="#334155" strokeWidth={1} strokeDasharray="4 4" />

        {/* Bottom summary */}
        <rect x={60} y={290} width={680} height={35} rx={6} fill="#1e293b" stroke="#334155" strokeWidth={1} />
        <text x={400} y={312} textAnchor="middle" fill="#94a3b8" fontSize={10}>
          Trade-offs: Single-leader (simple, consistent) | Multi-leader (multi-DC, conflicts) | Leaderless (high availability, tunable consistency)
        </text>
      </svg>
    </div>
  );
}

/* ─── Database Selection Decision Tree Diagram ─── */
function DatabaseSelectionDiagram() {
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Database Selection Decision Tree</div>
      <svg viewBox="0 0 720 480" style={{ width: '100%', maxWidth: 720 }}>
        <defs>
          <marker id="db-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Start */}
        <motion.rect x={270} y={10} width={180} height={40} rx={20}
          fill={hoveredStep === 'start' ? '#64748b' : '#475569'}
          stroke={hoveredStep === 'start' ? '#fff' : '#64748b'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('start')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} viewport={{ once: true }}
        />
        <text x={360} y={35} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>What is your data model?</text>

        {/* Branch: Structured */}
        <motion.rect x={50} y={100} width={150} height={45} rx={8}
          fill={hoveredStep === 'structured' ? '#3b82f6' : '#3b82f6aa'}
          stroke={hoveredStep === 'structured' ? '#fff' : '#3b82f6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('structured')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }}
        />
        <text x={125} y={120} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Structured /</text>
        <text x={125} y={135} textAnchor="middle" fill="#dbeafe" fontSize={10}>Relational?</text>

        {/* Branch: Key-Value */}
        <motion.rect x={270} y={100} width={150} height={45} rx={8}
          fill={hoveredStep === 'kv' ? '#f59e0b' : '#f59e0baa'}
          stroke={hoveredStep === 'kv' ? '#fff' : '#f59e0b'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('kv')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }}
        />
        <text x={345} y={120} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Simple lookups /</text>
        <text x={345} y={135} textAnchor="middle" fill="#fef3c7" fontSize={10}>Caching?</text>

        {/* Branch: Relationships */}
        <motion.rect x={500} y={100} width={170} height={45} rx={8}
          fill={hoveredStep === 'graph' ? '#8b5cf6' : '#8b5cf6aa'}
          stroke={hoveredStep === 'graph' ? '#fff' : '#8b5cf6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('graph')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }}
        />
        <text x={585} y={120} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Complex</text>
        <text x={585} y={135} textAnchor="middle" fill="#e2e8f0" fontSize={10}>Relationships?</text>

        {/* Arrows from start */}
        <line x1={310} y1={50} x2={150} y2={100} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#db-arrow)" />
        <line x1={360} y1={50} x2={345} y2={100} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#db-arrow)" />
        <line x1={410} y1={50} x2={560} y2={100} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#db-arrow)" />

        {/* Sub-question: ACID needed? */}
        <motion.rect x={10} y={200} width={120} height={40} rx={8}
          fill={hoveredStep === 'acid-yes' ? '#10b981' : '#10b981aa'}
          stroke={hoveredStep === 'acid-yes' ? '#fff' : '#10b981'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('acid-yes')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }}
        />
        <text x={70} y={216} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>ACID needed?</text>
        <text x={70} y={230} textAnchor="middle" fill="#d1fae5" fontSize={9}>Yes</text>

        <motion.rect x={150} y={200} width={120} height={40} rx={8}
          fill={hoveredStep === 'scale' ? '#06b6d4' : '#06b6d4aa'}
          stroke={hoveredStep === 'scale' ? '#fff' : '#06b6d4'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('scale')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }}
        />
        <text x={210} y={216} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Need massive</text>
        <text x={210} y={230} textAnchor="middle" fill="#cffafe" fontSize={9}>scale?</text>

        <line x1={100} y1={145} x2={70} y2={200} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#db-arrow)" />
        <line x1={150} y1={145} x2={210} y2={200} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#db-arrow)" />

        {/* Results row */}
        <motion.rect x={10} y={290} width={110} height={45} rx={6}
          fill={hoveredStep === 'pg' ? '#10b981' : '#1e293b'}
          stroke="#10b981" strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('pg')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} viewport={{ once: true }}
        />
        <text x={65} y={310} textAnchor="middle" fill="#10b981" fontSize={10} fontWeight={700}>PostgreSQL</text>
        <text x={65} y={325} textAnchor="middle" fill="#94a3b8" fontSize={8}>MySQL, Oracle</text>

        <motion.rect x={140} y={290} width={110} height={45} rx={6}
          fill={hoveredStep === 'newsql' ? '#06b6d4' : '#1e293b'}
          stroke="#06b6d4" strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('newsql')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} viewport={{ once: true }}
        />
        <text x={195} y={310} textAnchor="middle" fill="#06b6d4" fontSize={10} fontWeight={700}>CockroachDB</text>
        <text x={195} y={325} textAnchor="middle" fill="#94a3b8" fontSize={8}>Spanner, TiDB</text>

        <motion.rect x={270} y={290} width={110} height={45} rx={6}
          fill={hoveredStep === 'redis' ? '#f59e0b' : '#1e293b'}
          stroke="#f59e0b" strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('redis')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} viewport={{ once: true }}
        />
        <text x={325} y={310} textAnchor="middle" fill="#f59e0b" fontSize={10} fontWeight={700}>Redis</text>
        <text x={325} y={325} textAnchor="middle" fill="#94a3b8" fontSize={8}>Memcached, DynamoDB</text>

        <motion.rect x={400} y={290} width={110} height={45} rx={6}
          fill={hoveredStep === 'doc' ? '#ef4444' : '#1e293b'}
          stroke="#ef4444" strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('doc')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} viewport={{ once: true }}
        />
        <text x={455} y={310} textAnchor="middle" fill="#ef4444" fontSize={10} fontWeight={700}>MongoDB</text>
        <text x={455} y={325} textAnchor="middle" fill="#94a3b8" fontSize={8}>Couchbase, Firestore</text>

        <motion.rect x={530} y={290} width={110} height={45} rx={6}
          fill={hoveredStep === 'neo' ? '#8b5cf6' : '#1e293b'}
          stroke="#8b5cf6" strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('neo')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} viewport={{ once: true }}
        />
        <text x={585} y={310} textAnchor="middle" fill="#8b5cf6" fontSize={10} fontWeight={700}>Neo4j</text>
        <text x={585} y={325} textAnchor="middle" fill="#94a3b8" fontSize={8}>Neptune, TigerGraph</text>

        {/* Arrows to results */}
        <line x1={70} y1={240} x2={65} y2={290} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#db-arrow)" />
        <line x1={210} y1={240} x2={195} y2={290} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#db-arrow)" />
        <line x1={345} y1={145} x2={325} y2={290} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#db-arrow)" />
        <line x1={585} y1={145} x2={585} y2={290} stroke="#94a3b8" strokeWidth={1.2} markerEnd="url(#db-arrow)" />

        {/* Additional path for Document store */}
        <text x={345} y={200} textAnchor="middle" fill="#64748b" fontSize={9}>Flexible schema?</text>
        <line x1={345} y1={210} x2={455} y2={290} stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 2" markerEnd="url(#db-arrow)" />

        {/* Bottom row: specialized */}
        <text x={360} y={380} textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight={600}>Also consider specialized databases:</text>

        <motion.rect x={80} y={400} width={120} height={35} rx={6}
          fill="#1e293b" stroke="#64748b" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
        <text x={140} y={417} textAnchor="middle" fill="#94a3b8" fontSize={9}>Time-Series</text>
        <text x={140} y={430} textAnchor="middle" fill="#64748b" fontSize={8}>InfluxDB, TimescaleDB</text>

        <motion.rect x={220} y={400} width={120} height={35} rx={6}
          fill="#1e293b" stroke="#64748b" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.75 }} viewport={{ once: true }} />
        <text x={280} y={417} textAnchor="middle" fill="#94a3b8" fontSize={9}>Search</text>
        <text x={280} y={430} textAnchor="middle" fill="#64748b" fontSize={8}>Elasticsearch, Solr</text>

        <motion.rect x={360} y={400} width={120} height={35} rx={6}
          fill="#1e293b" stroke="#64748b" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <text x={420} y={417} textAnchor="middle" fill="#94a3b8" fontSize={9}>Column-Family</text>
        <text x={420} y={430} textAnchor="middle" fill="#64748b" fontSize={8}>Cassandra, HBase</text>

        <motion.rect x={500} y={400} width={120} height={35} rx={6}
          fill="#1e293b" stroke="#64748b" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.85 }} viewport={{ once: true }} />
        <text x={560} y={417} textAnchor="middle" fill="#94a3b8" fontSize={9}>Vector DB</text>
        <text x={560} y={430} textAnchor="middle" fill="#64748b" fontSize={8}>Pinecone, Milvus</text>
      </svg>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */
function DatabaseFundamentals() {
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
            <h1 className="problem-detail__title">Database & Storage Fundamentals</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 85 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Amazon, Microsoft, Stripe</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">Databases</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">SQL & NoSQL</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">Storage Engines</span>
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
                <div className="summary-box__title">Database & Storage Fundamentals at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      Comprehensive guide covering relational and NoSQL databases, ACID and BASE properties, SQL mastery, indexing internals, transactions and isolation levels, replication strategies, sharding patterns, query optimization, the CAP theorem, specialized databases, NewSQL systems, and connection pooling for production environments.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      Every software system depends on durable, consistent, and performant data storage. Database knowledge is fundamental to system design interviews, backend engineering roles, and building production-grade applications. Understanding trade-offs between different database models, replication strategies, and consistency guarantees separates senior engineers from juniors.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">
                      Petabyte-scale data warehouses, millions of transactions per second, sub-millisecond key-value lookups, globally distributed databases spanning dozens of regions, trillion-row tables with billions of index entries.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      B+ tree and LSM tree storage engines, MVCC concurrency control, write-ahead logging, quorum-based replication, consistent hashing for sharding, query plan optimization, connection pooling, and the interplay of the CAP theorem with real-world database choices.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide is organized from foundational database concepts through advanced distributed database topics. Each section includes theory, practical examples, SQL code snippets, comparison tables, and interview-style questions. Use the table of contents to jump to the areas where you need the most preparation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: RELATIONAL vs NoSQL
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="relational-vs-nosql">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🗄️</span> Relational vs NoSQL
              </h2>

              <p>
                The database landscape divides broadly into relational (SQL) databases and NoSQL databases. Each paradigm excels in different use cases and makes different trade-offs regarding schema flexibility, scalability, consistency, and query power.
              </p>

              <h3>Database Type Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Data Model</th>
                      <th>Schema</th>
                      <th>Scalability</th>
                      <th>Best For</th>
                      <th>Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Relational</strong></td>
                      <td>Tables with rows and columns, relations via foreign keys</td>
                      <td>Fixed schema (schema-on-write)</td>
                      <td>Primarily vertical; horizontal with read replicas and sharding</td>
                      <td>Structured data, complex queries, ACID transactions, joins</td>
                      <td>PostgreSQL, MySQL, Oracle, SQL Server</td>
                    </tr>
                    <tr>
                      <td><strong>Document</strong></td>
                      <td>JSON/BSON documents with nested fields</td>
                      <td>Flexible (schema-on-read)</td>
                      <td>Horizontal (auto-sharding)</td>
                      <td>Content management, catalogs, user profiles, semi-structured data</td>
                      <td>MongoDB, Couchbase, Firestore, DynamoDB</td>
                    </tr>
                    <tr>
                      <td><strong>Key-Value</strong></td>
                      <td>Simple key-value pairs, values are opaque blobs</td>
                      <td>Schema-less</td>
                      <td>Excellent horizontal scaling</td>
                      <td>Caching, session stores, simple lookups, leaderboards</td>
                      <td>Redis, Memcached, DynamoDB, etcd</td>
                    </tr>
                    <tr>
                      <td><strong>Column-Family</strong></td>
                      <td>Rows grouped into column families, wide rows</td>
                      <td>Flexible columns per row</td>
                      <td>Massive horizontal scaling</td>
                      <td>Time-series, event logging, IoT data, high write throughput</td>
                      <td>Cassandra, HBase, ScyllaDB, Bigtable</td>
                    </tr>
                    <tr>
                      <td><strong>Graph</strong></td>
                      <td>Nodes, edges, and properties</td>
                      <td>Flexible</td>
                      <td>Moderate (complex for sharding)</td>
                      <td>Social networks, fraud detection, recommendations, knowledge graphs</td>
                      <td>Neo4j, Amazon Neptune, TigerGraph, ArangoDB</td>
                    </tr>
                    <tr>
                      <td><strong>Time-Series</strong></td>
                      <td>Timestamped data points with tags/fields</td>
                      <td>Semi-structured</td>
                      <td>Good horizontal scaling for append-heavy workloads</td>
                      <td>Metrics, monitoring, IoT sensors, financial ticks</td>
                      <td>InfluxDB, TimescaleDB, Prometheus, QuestDB</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>When to Choose Each Type</h3>
              <ul>
                <li><strong>Relational (PostgreSQL, MySQL):</strong> Choose when you need ACID transactions, complex joins, ad hoc queries, strong schema enforcement, and data integrity is paramount. Ideal for financial systems, ERP, CRM, and any application where data relationships are well-defined and you need SQL query power.</li>
                <li><strong>Document (MongoDB, Firestore):</strong> Choose when your data has varying structure, you need rapid iteration on schema, or you are building content management systems, product catalogs, or user profiles. Good when you read/write entire documents at once and rarely need cross-document joins.</li>
                <li><strong>Key-Value (Redis, DynamoDB):</strong> Choose for extremely high throughput, low-latency lookups, caching layers, session management, or rate limiting. Best when access patterns are simple primary key lookups with no need for complex queries.</li>
                <li><strong>Column-Family (Cassandra, HBase):</strong> Choose for massive write throughput, time-series data, event logging, and workloads that span multiple data centers. Excellent when you know your query patterns upfront and need linear scalability.</li>
                <li><strong>Graph (Neo4j, Neptune):</strong> Choose when relationships between entities are the primary concern: social networks, recommendation engines, fraud detection rings, or knowledge graphs. Graph databases excel at multi-hop traversals that would require expensive recursive joins in relational systems.</li>
                <li><strong>Time-Series (InfluxDB, TimescaleDB):</strong> Choose for metrics, monitoring, IoT sensor data, or any workload dominated by time-ordered append-only writes with time-range queries. These databases optimize for high ingestion rates and time-windowed aggregations.</li>
              </ul>

              <DatabaseSelectionDiagram />

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Polyglot Persistence:</strong> Most production systems use multiple database types. For example, an e-commerce platform might use PostgreSQL for orders and inventory (ACID), Redis for caching and sessions (speed), Elasticsearch for product search (full-text), and Cassandra for clickstream analytics (write throughput). Choose the right tool for each workload.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: ACID PROPERTIES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="acid-properties">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔒</span> ACID Properties
              </h2>

              <p>
                ACID is the gold standard for transaction guarantees in relational databases. Understanding each property deeply, including edge cases and implementation mechanisms, is critical for system design interviews.
              </p>

              <h3>Atomicity</h3>
              <p>
                A transaction is an indivisible unit of work. Either all operations within the transaction succeed, or none do. If any part fails, the entire transaction is rolled back, leaving the database in its previous consistent state.
              </p>
              <ul>
                <li><strong>Implementation:</strong> Write-ahead logging (WAL). Before any data page is modified, the change is first recorded in a sequential log. On crash recovery, uncommitted transactions found in the log are rolled back.</li>
                <li><strong>Example:</strong> A bank transfer debits Account A and credits Account B. If the credit fails after the debit succeeds, atomicity ensures the debit is also rolled back. Without atomicity, money would vanish.</li>
              </ul>

              <div className="code-block">
{`-- Atomic bank transfer using a transaction
BEGIN TRANSACTION;

UPDATE accounts SET balance = balance - 500.00
WHERE account_id = 'A001';

UPDATE accounts SET balance = balance + 500.00
WHERE account_id = 'B002';

-- If any statement fails, the entire transaction is rolled back
COMMIT;

-- Savepoints for partial rollback within a transaction
BEGIN;
  INSERT INTO orders (customer_id, total) VALUES (42, 99.99);
  SAVEPOINT sp1;
  INSERT INTO order_items (order_id, product_id, qty) VALUES (1001, 5, 2);
  -- If this fails, rollback to savepoint, not the entire transaction
  ROLLBACK TO sp1;
  INSERT INTO order_items (order_id, product_id, qty) VALUES (1001, 7, 1);
COMMIT;`}
              </div>

              <h3>Consistency</h3>
              <p>
                A transaction must transition the database from one valid state to another valid state. All integrity constraints (primary keys, foreign keys, CHECK constraints, triggers) must be satisfied before and after the transaction.
              </p>
              <ul>
                <li><strong>Application-level consistency:</strong> The database enforces constraints, but application logic must also ensure business rules are maintained (e.g., account balance must not go negative).</li>
                <li><strong>Example:</strong> If a CHECK constraint requires balance &gt;= 0, any transaction that would make the balance negative is rejected.</li>
              </ul>

              <h3>Isolation</h3>
              <p>
                Concurrent transactions execute as if they were running sequentially. Each transaction sees a consistent snapshot of the database, unaffected by other concurrent operations. The level of isolation is configurable (see Transactions & Isolation Levels section).
              </p>
              <ul>
                <li><strong>Implementation:</strong> MVCC (Multi-Version Concurrency Control) in PostgreSQL and MySQL InnoDB. Pessimistic locking (two-phase locking) in some systems. Optimistic concurrency control for low-contention workloads.</li>
                <li><strong>Example:</strong> Two users simultaneously booking the last seat on a flight. Isolation prevents both bookings from succeeding -- one will be rolled back or blocked until the other completes.</li>
              </ul>

              <h3>Durability</h3>
              <p>
                Once a transaction is committed, its effects are permanent, even in the event of power failure, crashes, or hardware faults. The committed data will survive system restarts.
              </p>
              <ul>
                <li><strong>Implementation:</strong> Write-ahead log (WAL) flushed to disk before commit acknowledgment. Replication to standby servers for additional durability. Checksums on data pages to detect corruption.</li>
                <li><strong>Example:</strong> After a successful online purchase, the order record persists even if the database server crashes immediately after. The WAL ensures the committed transaction can be replayed during recovery.</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>ACID is not free:</strong> Strong ACID guarantees come with performance costs. Synchronous WAL flushing adds write latency. Strict isolation can cause lock contention and reduced throughput. Many systems offer tunable consistency: you can relax isolation levels or use asynchronous replication to trade consistency for performance.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: BASE PROPERTIES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="base-properties">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🌊</span> BASE Properties
              </h2>

              <p>
                BASE is the consistency model adopted by many NoSQL and distributed databases. It trades strict consistency for availability and partition tolerance, following the principles of the CAP theorem.
              </p>

              <h3>Basically Available</h3>
              <p>
                The system guarantees availability in terms of the CAP theorem. Every request receives a response (success or failure), even during partial network failures. The system may return stale data rather than no data.
              </p>
              <ul>
                <li><strong>Example:</strong> In a Cassandra cluster, if some nodes are down, the remaining nodes continue serving requests. A read may return slightly stale data if the most up-to-date replica is unreachable.</li>
                <li><strong>Trade-off:</strong> You always get an answer, but the answer might not reflect the most recent write.</li>
              </ul>

              <h3>Soft State</h3>
              <p>
                The state of the system may change over time, even without input. Data may be temporarily inconsistent between replicas, and the system does not guarantee that all replicas have the same data at any given instant.
              </p>
              <ul>
                <li><strong>Example:</strong> After a write to DynamoDB, different replicas may briefly hold different values for the same key. A subsequent read from a different replica may return an older value.</li>
                <li><strong>Implication:</strong> Applications must be designed to handle temporary inconsistencies gracefully.</li>
              </ul>

              <h3>Eventual Consistency</h3>
              <p>
                If no new updates are made, all replicas will eventually converge to the same value. The convergence time depends on network latency, replication configuration, and system load. In practice, this usually happens within milliseconds to seconds.
              </p>
              <ul>
                <li><strong>Strong eventual consistency:</strong> Systems using CRDTs (Conflict-free Replicated Data Types) guarantee convergence without requiring conflict resolution protocols.</li>
                <li><strong>Tunable consistency:</strong> Many systems (Cassandra, DynamoDB) let you tune consistency per request. You can request strong consistency (read from quorum) or eventual consistency (read from any single replica) depending on the use case.</li>
              </ul>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Property</th>
                      <th>ACID</th>
                      <th>BASE</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Consistency Model</strong></td>
                      <td>Strong consistency (linearizable)</td>
                      <td>Eventual consistency</td>
                    </tr>
                    <tr>
                      <td><strong>Availability</strong></td>
                      <td>May sacrifice availability for consistency</td>
                      <td>Prioritizes availability</td>
                    </tr>
                    <tr>
                      <td><strong>Transaction Scope</strong></td>
                      <td>Multi-table, multi-row transactions</td>
                      <td>Usually single-item or partition-scoped</td>
                    </tr>
                    <tr>
                      <td><strong>Scale</strong></td>
                      <td>Vertical or limited horizontal</td>
                      <td>Horizontal scaling (distributed)</td>
                    </tr>
                    <tr>
                      <td><strong>Use Case</strong></td>
                      <td>Banking, e-commerce orders, inventory</td>
                      <td>Social feeds, analytics, caching, IoT</td>
                    </tr>
                    <tr>
                      <td><strong>Data Integrity</strong></td>
                      <td>Schema-enforced, constraint-checked</td>
                      <td>Application-level validation</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Insight:</strong> ACID vs BASE is not a binary choice. Modern databases like CockroachDB and Spanner offer ACID guarantees with horizontal scalability. DynamoDB provides per-request tunable consistency. The best architecture often uses ACID for critical paths (payments, inventory) and BASE for non-critical paths (analytics, social feeds).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: SQL FUNDAMENTALS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="sql-fundamentals">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📝</span> SQL Fundamentals
              </h2>

              <p>
                SQL remains the lingua franca of data. Mastering joins, subqueries, CTEs, and window functions is essential for interviews and day-to-day backend work. This section covers each with practical examples.
              </p>

              <h3>JOIN Types</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Join Type</th>
                      <th>Returns</th>
                      <th>NULL Behavior</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>INNER JOIN</strong></td>
                      <td>Only matching rows from both tables</td>
                      <td>Excludes rows with no match</td>
                      <td>Most common: fetch related data that exists in both tables</td>
                    </tr>
                    <tr>
                      <td><strong>LEFT JOIN</strong></td>
                      <td>All rows from left table + matching from right</td>
                      <td>NULLs for right-side columns when no match</td>
                      <td>Find all items, even those without related records</td>
                    </tr>
                    <tr>
                      <td><strong>RIGHT JOIN</strong></td>
                      <td>All rows from right table + matching from left</td>
                      <td>NULLs for left-side columns when no match</td>
                      <td>Rarely used; equivalent to LEFT JOIN with tables swapped</td>
                    </tr>
                    <tr>
                      <td><strong>FULL OUTER JOIN</strong></td>
                      <td>All rows from both tables</td>
                      <td>NULLs on either side when no match</td>
                      <td>Data reconciliation, finding mismatches between datasets</td>
                    </tr>
                    <tr>
                      <td><strong>CROSS JOIN</strong></td>
                      <td>Cartesian product of both tables</td>
                      <td>N/A (every row paired with every row)</td>
                      <td>Generating combinations, test data, matrix operations</td>
                    </tr>
                    <tr>
                      <td><strong>SELF JOIN</strong></td>
                      <td>Table joined with itself</td>
                      <td>Depends on join type used</td>
                      <td>Hierarchical data, finding pairs within same table</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`-- INNER JOIN: Orders with customer details
SELECT o.order_id, c.name, o.total, o.created_at
FROM orders o
INNER JOIN customers c ON o.customer_id = c.id
WHERE o.created_at >= '2025-01-01';

-- LEFT JOIN: All customers, even those with no orders
SELECT c.name, COUNT(o.order_id) AS order_count
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.name
ORDER BY order_count DESC;

-- FULL OUTER JOIN: Reconcile two datasets
SELECT COALESCE(a.id, b.id) AS entity_id,
       a.value AS system_a_value,
       b.value AS system_b_value,
       CASE WHEN a.value IS NULL THEN 'Missing in A'
            WHEN b.value IS NULL THEN 'Missing in B'
            WHEN a.value <> b.value THEN 'Mismatch'
            ELSE 'Match'
       END AS status
FROM system_a a
FULL OUTER JOIN system_b b ON a.id = b.id;

-- SELF JOIN: Find employees and their managers
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;`}
              </div>

              <h3>Subqueries</h3>
              <div className="code-block">
{`-- Scalar subquery: Find customers who spent above average
SELECT name, total_spent
FROM customers
WHERE total_spent > (SELECT AVG(total_spent) FROM customers);

-- EXISTS subquery: Customers who have placed at least one order
SELECT c.name
FROM customers c
WHERE EXISTS (
  SELECT 1 FROM orders o WHERE o.customer_id = c.id
);

-- IN subquery: Products in categories with more than 100 items
SELECT product_name, category_id
FROM products
WHERE category_id IN (
  SELECT category_id FROM products
  GROUP BY category_id
  HAVING COUNT(*) > 100
);

-- Correlated subquery: Rank each order within its customer
SELECT order_id, customer_id, total,
  (SELECT COUNT(*) FROM orders o2
   WHERE o2.customer_id = o1.customer_id AND o2.total >= o1.total
  ) AS rank_within_customer
FROM orders o1
ORDER BY customer_id, rank_within_customer;`}
              </div>

              <h3>Common Table Expressions (CTEs)</h3>
              <div className="code-block">
{`-- Basic CTE: Monthly revenue calculation
WITH monthly_revenue AS (
  SELECT DATE_TRUNC('month', created_at) AS month,
         SUM(total) AS revenue,
         COUNT(*) AS order_count
  FROM orders
  WHERE created_at >= '2025-01-01'
  GROUP BY DATE_TRUNC('month', created_at)
),
revenue_growth AS (
  SELECT month, revenue, order_count,
         LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
         ROUND(
           (revenue - LAG(revenue) OVER (ORDER BY month)) * 100.0
           / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 2
         ) AS growth_pct
  FROM monthly_revenue
)
SELECT * FROM revenue_growth ORDER BY month;

-- Recursive CTE: Organizational hierarchy
WITH RECURSIVE org_tree AS (
  -- Base case: top-level managers (no manager_id)
  SELECT id, name, manager_id, 1 AS depth, name::TEXT AS path
  FROM employees
  WHERE manager_id IS NULL

  UNION ALL

  -- Recursive case: find direct reports
  SELECT e.id, e.name, e.manager_id, ot.depth + 1,
         ot.path || ' > ' || e.name
  FROM employees e
  INNER JOIN org_tree ot ON e.manager_id = ot.id
)
SELECT * FROM org_tree ORDER BY path;`}
              </div>

              <h3>Window Functions</h3>
              <p>
                Window functions perform calculations across a set of rows related to the current row, without collapsing the result set. They are essential for ranking, running totals, moving averages, and gap analysis.
              </p>

              <div className="code-block">
{`-- ROW_NUMBER, RANK, DENSE_RANK comparison
SELECT employee_id, department, salary,
  ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS row_num,
  RANK()       OVER (PARTITION BY department ORDER BY salary DESC) AS rank,
  DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dense_rank
FROM employees;

-- Running total and moving average
SELECT order_date, daily_revenue,
  SUM(daily_revenue) OVER (ORDER BY order_date) AS running_total,
  AVG(daily_revenue) OVER (
    ORDER BY order_date
    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
  ) AS moving_avg_7d
FROM daily_sales;

-- LAG and LEAD: Compare with previous/next values
SELECT month, revenue,
  LAG(revenue, 1) OVER (ORDER BY month) AS prev_month,
  LEAD(revenue, 1) OVER (ORDER BY month) AS next_month,
  revenue - LAG(revenue, 1) OVER (ORDER BY month) AS mom_change
FROM monthly_revenue;

-- NTILE: Divide into quartiles
SELECT customer_id, total_spent,
  NTILE(4) OVER (ORDER BY total_spent DESC) AS spending_quartile
FROM customers;

-- FIRST_VALUE / LAST_VALUE within each partition
SELECT department, employee_name, salary,
  FIRST_VALUE(employee_name) OVER (
    PARTITION BY department ORDER BY salary DESC
  ) AS highest_paid,
  salary - FIRST_VALUE(salary) OVER (
    PARTITION BY department ORDER BY salary DESC
  ) AS gap_from_top
FROM employees;`}
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> Window functions are heavily tested. Practice writing queries with PARTITION BY + ORDER BY, know the difference between ROW_NUMBER vs RANK vs DENSE_RANK (especially with ties), and understand frame specifications (ROWS BETWEEN ... AND ...). The ability to compute running totals, percentiles, and gap analysis in a single query demonstrates SQL proficiency.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: INDEXING DEEP DIVE
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="indexing-deep-dive">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📇</span> Indexing Deep Dive
              </h2>

              <p>
                Indexes are the most important tool for database performance. Understanding index internals -- how they are structured, how the query planner uses them, and when they help or hurt -- is critical for designing performant systems.
              </p>

              <BPlusTreeDiagram />

              <h3>Index Type Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Index Type</th>
                      <th>Structure</th>
                      <th>Read Performance</th>
                      <th>Write Performance</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>B-tree</strong></td>
                      <td>Balanced tree; every leaf at same depth</td>
                      <td>Excellent O(log n)</td>
                      <td>Good O(log n)</td>
                      <td>General-purpose, range queries, equality. Default in most RDBMS.</td>
                    </tr>
                    <tr>
                      <td><strong>B+ tree</strong></td>
                      <td>B-tree variant; data only in leaves, leaves linked</td>
                      <td>Excellent O(log n) + linked list scan</td>
                      <td>Good O(log n)</td>
                      <td>Range scans, ordered data. Used by PostgreSQL, MySQL InnoDB, Oracle.</td>
                    </tr>
                    <tr>
                      <td><strong>LSM tree</strong></td>
                      <td>Log-structured merge tree; memtable + sorted SSTables</td>
                      <td>Moderate (may check multiple levels + bloom filter)</td>
                      <td>Excellent (sequential writes)</td>
                      <td>Write-heavy workloads. Used by RocksDB, Cassandra, LevelDB, HBase.</td>
                    </tr>
                    <tr>
                      <td><strong>Hash Index</strong></td>
                      <td>Hash table mapping keys to row locations</td>
                      <td>O(1) for equality lookups</td>
                      <td>O(1) amortized</td>
                      <td>Equality-only lookups (no range). Memory indexes in Redis, PostgreSQL hash index.</td>
                    </tr>
                    <tr>
                      <td><strong>Bitmap Index</strong></td>
                      <td>Bit array per distinct value</td>
                      <td>Excellent for low-cardinality + AND/OR</td>
                      <td>Poor (lock entire bitmap on update)</td>
                      <td>Data warehousing, OLAP, columns with few distinct values (gender, status).</td>
                    </tr>
                    <tr>
                      <td><strong>GIN (Generalized Inverted)</strong></td>
                      <td>Inverted index mapping values to rows</td>
                      <td>Excellent for containment queries</td>
                      <td>Moderate (batch updates)</td>
                      <td>Full-text search, JSONB, arrays, hstore in PostgreSQL.</td>
                    </tr>
                    <tr>
                      <td><strong>GiST (Generalized Search Tree)</strong></td>
                      <td>Balanced tree supporting arbitrary indexing schemes</td>
                      <td>Good for geometric/spatial queries</td>
                      <td>Moderate</td>
                      <td>PostGIS spatial queries, range types, full-text search in PostgreSQL.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Read Latency by Index Type (microseconds, lower is better)"
                data={[
                  { label: 'Hash Index (equality)', value: 1, color: '#10b981' },
                  { label: 'B+ Tree (equality)', value: 5, color: '#3b82f6' },
                  { label: 'B+ Tree (range scan)', value: 12, color: '#3b82f6' },
                  { label: 'Bitmap (low card.)', value: 3, color: '#8b5cf6' },
                  { label: 'GIN (containment)', value: 8, color: '#f59e0b' },
                  { label: 'LSM (point lookup)', value: 15, color: '#ef4444' },
                  { label: 'Full Table Scan', value: 500, color: '#64748b' },
                ]}
                maxValue={500}
                unit="us"
              />

              <h3>Covering Index</h3>
              <p>
                A covering index includes all columns needed by a query, so the database can answer the query entirely from the index without accessing the base table (called an "index-only scan"). This can dramatically reduce I/O.
              </p>
              <div className="code-block">
{`-- Covering index for a common query pattern
-- Query: SELECT email, name FROM users WHERE status = 'active';

-- Standard index (still needs table lookup for email and name)
CREATE INDEX idx_users_status ON users(status);

-- Covering index (includes all columns needed by the query)
CREATE INDEX idx_users_status_covering ON users(status) INCLUDE (email, name);

-- PostgreSQL: verify index-only scan in EXPLAIN
EXPLAIN (ANALYZE, BUFFERS) SELECT email, name FROM users WHERE status = 'active';
-- Should show "Index Only Scan" instead of "Index Scan"`}
              </div>

              <h3>Composite Index</h3>
              <p>
                A composite (multi-column) index covers multiple columns. The column order matters significantly: the index can be used for queries that filter on a <strong>leftmost prefix</strong> of the indexed columns.
              </p>
              <div className="code-block">
{`-- Composite index on (country, city, zip_code)
CREATE INDEX idx_location ON addresses(country, city, zip_code);

-- These queries CAN use the index:
SELECT * FROM addresses WHERE country = 'US';                         -- uses index
SELECT * FROM addresses WHERE country = 'US' AND city = 'Seattle';    -- uses index
SELECT * FROM addresses WHERE country = 'US' AND city = 'Seattle'
  AND zip_code = '98101';                                             -- uses index (fully)

-- These queries CANNOT effectively use the index:
SELECT * FROM addresses WHERE city = 'Seattle';           -- skips leftmost column
SELECT * FROM addresses WHERE zip_code = '98101';         -- skips leftmost columns

-- Rule of thumb for column order:
-- 1. Equality conditions first (= comparisons)
-- 2. Range conditions last (>, <, BETWEEN, LIKE 'prefix%')
-- 3. Most selective columns first within equality group`}
              </div>

              <h3>B-tree vs LSM Tree Trade-offs</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>B-tree / B+ tree</th>
                      <th>LSM Tree</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Write Pattern</strong></td>
                      <td>Random I/O (in-place updates)</td>
                      <td>Sequential I/O (append-only)</td>
                    </tr>
                    <tr>
                      <td><strong>Write Amplification</strong></td>
                      <td>Lower for updates</td>
                      <td>Higher (compaction rewrites data)</td>
                    </tr>
                    <tr>
                      <td><strong>Read Amplification</strong></td>
                      <td>Lower (single tree traversal)</td>
                      <td>Higher (check memtable + multiple SSTables)</td>
                    </tr>
                    <tr>
                      <td><strong>Space Amplification</strong></td>
                      <td>Moderate (page splits leave gaps)</td>
                      <td>Variable (depends on compaction strategy)</td>
                    </tr>
                    <tr>
                      <td><strong>Write Throughput</strong></td>
                      <td>Moderate</td>
                      <td>High (batch sequential writes)</td>
                    </tr>
                    <tr>
                      <td><strong>Read Latency</strong></td>
                      <td>Predictable (O(log n))</td>
                      <td>Variable (mitigated with bloom filters)</td>
                    </tr>
                    <tr>
                      <td><strong>Used By</strong></td>
                      <td>PostgreSQL, MySQL InnoDB, Oracle, SQL Server</td>
                      <td>RocksDB, Cassandra, LevelDB, HBase, CockroachDB</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Index Anti-Patterns:</strong> Over-indexing increases write latency and storage. Unused indexes waste space and slow down writes. Indexes on low-cardinality columns (boolean, status with 3 values) are rarely helpful for B-tree indexes (consider bitmap or partial indexes). Always measure with EXPLAIN ANALYZE before and after adding an index.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: TRANSACTIONS & ISOLATION LEVELS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="transactions-isolation">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔄</span> Transactions & Isolation Levels
              </h2>

              <p>
                Transaction isolation defines the degree to which one transaction's operations are visible to other concurrent transactions. Higher isolation prevents more anomalies but reduces concurrency and throughput.
              </p>

              <MVCCFlowDiagram />

              <h3>Isolation Level Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Isolation Level</th>
                      <th>Dirty Read</th>
                      <th>Non-Repeatable Read</th>
                      <th>Phantom Read</th>
                      <th>Performance</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Read Uncommitted</strong></td>
                      <td>Possible</td>
                      <td>Possible</td>
                      <td>Possible</td>
                      <td>Highest throughput</td>
                      <td>Approximate counts, analytics where precision does not matter</td>
                    </tr>
                    <tr>
                      <td><strong>Read Committed</strong></td>
                      <td>Prevented</td>
                      <td>Possible</td>
                      <td>Possible</td>
                      <td>Good</td>
                      <td>Default in PostgreSQL, Oracle. Most OLTP workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Repeatable Read</strong></td>
                      <td>Prevented</td>
                      <td>Prevented</td>
                      <td>Possible (prevented in PostgreSQL via SSI)</td>
                      <td>Moderate</td>
                      <td>Default in MySQL InnoDB. Financial reports, batch processing</td>
                    </tr>
                    <tr>
                      <td><strong>Serializable</strong></td>
                      <td>Prevented</td>
                      <td>Prevented</td>
                      <td>Prevented</td>
                      <td>Lowest (highest contention)</td>
                      <td>Financial transactions, inventory management, critical writes</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Anomaly Definitions</h3>
              <ul>
                <li><strong>Dirty Read:</strong> Transaction A reads data that Transaction B has written but not yet committed. If B rolls back, A has read data that never existed. Example: A reads an account balance of $500 that B is modifying; B rolls back, but A already used the $500 value.</li>
                <li><strong>Non-Repeatable Read:</strong> Transaction A reads a row, Transaction B modifies and commits it, then A re-reads the same row and gets a different value. Example: A reads a price of $10, B updates it to $15 and commits, A re-reads and sees $15.</li>
                <li><strong>Phantom Read:</strong> Transaction A reads a set of rows matching a condition, Transaction B inserts or deletes rows matching that condition and commits, then A re-executes the same query and gets a different set of rows. Example: A counts 10 orders in January, B inserts a new January order, A re-counts and gets 11.</li>
                <li><strong>Write Skew:</strong> Two transactions each read overlapping data, make decisions based on that data, and write to disjoint rows, but the combined result violates a constraint. Only preventable at Serializable isolation. Example: Two doctors simultaneously check that at least one doctor is on call, each decides they can go off call, resulting in zero doctors on call.</li>
              </ul>

              <h3>MVCC (Multi-Version Concurrency Control)</h3>
              <p>
                MVCC is the mechanism used by PostgreSQL, MySQL InnoDB, Oracle, and most modern databases to implement isolation without blocking readers. Instead of locking rows, MVCC keeps multiple versions of each row, and each transaction sees a consistent snapshot.
              </p>

              <div className="code-block">
{`-- Demonstrating isolation levels in PostgreSQL

-- Session 1: Read Committed (default)
BEGIN;
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
SELECT balance FROM accounts WHERE id = 1;  -- Returns 1000

-- Session 2: Updates and commits
UPDATE accounts SET balance = 1200 WHERE id = 1;
COMMIT;

-- Session 1: Re-reads (sees the committed update)
SELECT balance FROM accounts WHERE id = 1;  -- Returns 1200 (non-repeatable read!)
COMMIT;

-- Session 1: Repeatable Read
BEGIN;
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
SELECT balance FROM accounts WHERE id = 1;  -- Returns 1200

-- Session 2: Updates and commits
UPDATE accounts SET balance = 1500 WHERE id = 1;
COMMIT;

-- Session 1: Re-reads (still sees snapshot from start of transaction)
SELECT balance FROM accounts WHERE id = 1;  -- Still returns 1200!
COMMIT;

-- Serializable: Detect write skew
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
BEGIN;
SELECT COUNT(*) FROM doctors WHERE on_call = true;  -- Returns 2
-- Application logic: "OK, at least 2 on call, I can go off call"
UPDATE doctors SET on_call = false WHERE id = 42;
COMMIT;  -- May fail with serialization error if concurrent transaction
         -- also tried to go off call`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>PostgreSQL Serializable:</strong> PostgreSQL implements Serializable Snapshot Isolation (SSI), which is optimistic -- transactions proceed without blocking but may be aborted if a serialization conflict is detected at commit time. Your application must handle serialization failures by retrying the transaction.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: REPLICATION STRATEGIES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="replication-strategies">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔁</span> Replication Strategies
              </h2>

              <p>
                Replication copies data across multiple nodes for fault tolerance, higher read throughput, and geographic distribution. The choice of replication topology determines consistency guarantees, failover behavior, and write latency.
              </p>

              <ReplicationTopologiesDiagram />

              <h3>Replication Strategy Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>Write Target</th>
                      <th>Consistency</th>
                      <th>Failover</th>
                      <th>Complexity</th>
                      <th>Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Single-Leader</strong></td>
                      <td>One leader only</td>
                      <td>Strong (sync) or eventual (async)</td>
                      <td>Leader election needed (downtime)</td>
                      <td>Simple</td>
                      <td>PostgreSQL streaming replication, MySQL replication, Redis Sentinel</td>
                    </tr>
                    <tr>
                      <td><strong>Multi-Leader</strong></td>
                      <td>Multiple leaders (typically one per datacenter)</td>
                      <td>Eventual (conflict resolution needed)</td>
                      <td>Other leaders continue operating</td>
                      <td>High (conflict resolution)</td>
                      <td>CockroachDB, MySQL Group Replication, Active-Active PostgreSQL (BDR)</td>
                    </tr>
                    <tr>
                      <td><strong>Leaderless</strong></td>
                      <td>Any node (quorum-based)</td>
                      <td>Tunable (W + R &gt; N for strong)</td>
                      <td>No single point of failure</td>
                      <td>Moderate (quorum, read repair, anti-entropy)</td>
                      <td>Cassandra, DynamoDB, Riak, Voldemort</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Synchronous vs Asynchronous Replication</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>Synchronous</th>
                      <th>Asynchronous</th>
                      <th>Semi-Synchronous</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Write Latency</strong></td>
                      <td>Higher (waits for replica ACK)</td>
                      <td>Lower (fire-and-forget to replicas)</td>
                      <td>Moderate (waits for 1 replica ACK)</td>
                    </tr>
                    <tr>
                      <td><strong>Data Loss Risk</strong></td>
                      <td>None (zero data loss on failover)</td>
                      <td>Possible (replica may lag behind)</td>
                      <td>Minimal (at most 1 transaction)</td>
                    </tr>
                    <tr>
                      <td><strong>Availability</strong></td>
                      <td>Lower (blocked if replica is down)</td>
                      <td>Higher (leader continues if replicas fail)</td>
                      <td>Moderate</td>
                    </tr>
                    <tr>
                      <td><strong>Use Case</strong></td>
                      <td>Financial systems, compliance</td>
                      <td>Analytics replicas, cross-region</td>
                      <td>Most production systems (PostgreSQL default)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Replication Lag and Read-After-Write Consistency</h3>
              <p>
                In async replication, followers may lag behind the leader. This causes <strong>stale reads</strong> when a client writes to the leader and then reads from a follower. Solutions:
              </p>
              <ul>
                <li><strong>Read-your-writes consistency:</strong> After a write, route the user's subsequent reads to the leader (or to a replica known to be up-to-date).</li>
                <li><strong>Monotonic reads:</strong> Ensure a user always reads from the same replica, so they never see time go backward.</li>
                <li><strong>Causal consistency:</strong> If operation B depends on operation A, ensure anyone who sees B also sees A.</li>
                <li><strong>WAL position tracking:</strong> After a write, record the WAL position. On reads, only use replicas that have reached at least that WAL position.</li>
              </ul>

              <div className="code-block">
{`-- PostgreSQL: Check replication lag
SELECT client_addr, state,
  pg_wal_lsn_diff(pg_current_wal_lsn(), sent_lsn) AS send_lag_bytes,
  pg_wal_lsn_diff(sent_lsn, write_lsn) AS write_lag_bytes,
  pg_wal_lsn_diff(write_lsn, flush_lsn) AS flush_lag_bytes,
  pg_wal_lsn_diff(flush_lsn, replay_lsn) AS replay_lag_bytes
FROM pg_stat_replication;

-- MySQL: Check replication status
SHOW REPLICA STATUS\\G
-- Key fields: Seconds_Behind_Source, Read_Source_Log_Pos, Exec_Source_Log_Pos`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Conflict Resolution in Multi-Leader:</strong> When the same data is modified on multiple leaders, conflicts arise. Common resolution strategies: Last-Writer-Wins (LWW, uses timestamps -- simple but can lose data), merge function (application-specific logic), CRDTs (mathematically guaranteed convergence), or flagging for manual resolution.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: SHARDING & PARTITIONING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="sharding-partitioning">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🧩</span> Sharding & Partitioning
              </h2>

              <p>
                When a single database node cannot handle the data volume or throughput requirements, you split (partition) the data across multiple nodes. Sharding is horizontal partitioning across separate database instances.
              </p>

              <h3>Partitioning Strategies</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>How It Works</th>
                      <th>Pros</th>
                      <th>Cons</th>
                      <th>Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Range Partitioning</strong></td>
                      <td>Partition by contiguous ranges of the key (e.g., A-M, N-Z)</td>
                      <td>Good for range queries; simple to understand</td>
                      <td>Hotspots if data distribution is skewed</td>
                      <td>Date-based partitioning (one partition per month)</td>
                    </tr>
                    <tr>
                      <td><strong>Hash Partitioning</strong></td>
                      <td>Hash the key, assign to shard based on hash % num_shards</td>
                      <td>Even distribution, no hotspots</td>
                      <td>Range queries require scatter-gather across all shards</td>
                      <td>User ID hashed to determine shard</td>
                    </tr>
                    <tr>
                      <td><strong>Directory-Based</strong></td>
                      <td>Lookup table maps keys to partitions</td>
                      <td>Flexible, can handle arbitrary mapping</td>
                      <td>Lookup service is a single point of failure and bottleneck</td>
                      <td>Custom shard mapping for multi-tenant SaaS</td>
                    </tr>
                    <tr>
                      <td><strong>Consistent Hashing</strong></td>
                      <td>Keys and nodes mapped to a ring; key assigned to next node clockwise</td>
                      <td>Minimal data movement when adding/removing nodes</td>
                      <td>More complex implementation; virtual nodes needed for balance</td>
                      <td>DynamoDB, Cassandra partition assignment</td>
                    </tr>
                    <tr>
                      <td><strong>Vertical Partitioning</strong></td>
                      <td>Split columns across tables/databases (normalization)</td>
                      <td>Reduces row size, improves cache efficiency</td>
                      <td>Requires joins across partitions</td>
                      <td>Separate user_profile and user_preferences tables</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Resharding Challenges</h3>
              <p>
                Adding or removing shards requires migrating data between nodes. This is one of the hardest operational challenges in distributed databases.
              </p>
              <ul>
                <li><strong>Hash-based resharding:</strong> With simple modular hashing (hash % N), changing N requires moving nearly all keys. Consistent hashing reduces this to only 1/N of the data on average.</li>
                <li><strong>Double-write during migration:</strong> During resharding, write to both old and new shard locations, then switch reads over once migration is complete.</li>
                <li><strong>Ghost table approach:</strong> Create the new shard layout as shadow tables, copy data in background, replay changes from binlog/WAL, then do an atomic cutover (used by gh-ost, pt-online-schema-change).</li>
                <li><strong>Vitess approach:</strong> Vitess (YouTube's MySQL sharding layer) automates resharding by splitting and merging shards with minimal downtime using filtered replication.</li>
              </ul>

              <div className="code-block">
{`-- PostgreSQL declarative partitioning (range-based)
CREATE TABLE orders (
  order_id    BIGSERIAL,
  customer_id BIGINT NOT NULL,
  total       DECIMAL(10,2) NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL,
  status      VARCHAR(20) DEFAULT 'pending'
) PARTITION BY RANGE (created_at);

-- Create monthly partitions
CREATE TABLE orders_2025_01 PARTITION OF orders
  FOR VALUES FROM ('2025-01-01') TO ('2025-02-01');
CREATE TABLE orders_2025_02 PARTITION OF orders
  FOR VALUES FROM ('2025-02-01') TO ('2025-03-01');
CREATE TABLE orders_2025_03 PARTITION OF orders
  FOR VALUES FROM ('2025-03-01') TO ('2025-04-01');

-- Hash partitioning for even distribution
CREATE TABLE sessions (
  session_id  UUID PRIMARY KEY,
  user_id     BIGINT NOT NULL,
  data        JSONB,
  expires_at  TIMESTAMPTZ
) PARTITION BY HASH (session_id);

CREATE TABLE sessions_p0 PARTITION OF sessions
  FOR VALUES WITH (MODULUS 4, REMAINDER 0);
CREATE TABLE sessions_p1 PARTITION OF sessions
  FOR VALUES WITH (MODULUS 4, REMAINDER 1);
CREATE TABLE sessions_p2 PARTITION OF sessions
  FOR VALUES WITH (MODULUS 4, REMAINDER 2);
CREATE TABLE sessions_p3 PARTITION OF sessions
  FOR VALUES WITH (MODULUS 4, REMAINDER 3);

-- Queries automatically route to correct partition
EXPLAIN SELECT * FROM orders WHERE created_at = '2025-02-15';
-- Shows: Scan on orders_2025_02 (partition pruning)`}
              </div>

              <h3>Cross-Shard Queries and Joins</h3>
              <p>
                Sharding complicates queries that span multiple partitions. Cross-shard joins require a scatter-gather pattern, and cross-shard transactions require distributed consensus (2PC or Saga pattern).
              </p>
              <ul>
                <li><strong>Shard key selection:</strong> Choose the shard key so that most queries are single-shard. For e-commerce, sharding orders by customer_id means all of a customer's orders are on one shard.</li>
                <li><strong>Secondary indexes:</strong> Global secondary indexes span all shards (writes must update index on multiple shards). Local secondary indexes are per-shard (queries must fan out).</li>
                <li><strong>Denormalization:</strong> Copy frequently joined data into the same shard to avoid cross-shard joins.</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Shard Nothing Prematurely:</strong> Sharding introduces operational complexity, cross-shard query limitations, and resharding pain. Start with a single well-optimized database, add read replicas, and only shard when you have exhausted vertical scaling options. Many applications never need sharding -- PostgreSQL can handle terabytes with proper indexing and partitioning.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: QUERY OPTIMIZATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="query-optimization">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚡</span> Query Optimization
              </h2>

              <p>
                Query optimization is the art and science of making database queries execute efficiently. Understanding EXPLAIN plans, index selection, and common anti-patterns is essential for any engineer working with databases.
              </p>

              <h3>Reading EXPLAIN Plans</h3>
              <div className="code-block">
{`-- PostgreSQL EXPLAIN ANALYZE with all details
EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
SELECT c.name, COUNT(o.id) AS order_count, SUM(o.total) AS total_spent
FROM customers c
JOIN orders o ON c.id = o.customer_id
WHERE o.created_at >= '2025-01-01'
  AND c.country = 'US'
GROUP BY c.name
HAVING SUM(o.total) > 1000
ORDER BY total_spent DESC
LIMIT 20;

-- Key things to look for in the plan:
-- 1. Seq Scan vs Index Scan (sequential = full table scan, bad for large tables)
-- 2. Actual rows vs estimated rows (large discrepancy = stale statistics)
-- 3. Nested Loop vs Hash Join vs Merge Join
-- 4. Sort method: quicksort vs external merge (external = spilling to disk)
-- 5. Buffers: shared hit (cache) vs shared read (disk I/O)

-- Example output interpretation:
-- Limit (actual time=2.3..2.5 rows=20)
--   -> Sort (actual time=2.3..2.4 rows=20)
--     Sort Key: total_spent DESC
--     Sort Method: top-N heapsort  Memory: 27kB
--     -> HashAggregate (actual time=1.8..2.1 rows=156)
--       Filter: (sum(o.total) > 1000)
--       -> Hash Join (actual time=0.5..1.5 rows=4521)
--         Hash Cond: (o.customer_id = c.id)
--         -> Index Scan on idx_orders_created on orders o
--             Index Cond: (created_at >= '2025-01-01')
--             Rows: 8932
--         -> Hash
--           -> Seq Scan on customers c
--             Filter: (country = 'US')
--             Rows: 2104`}
              </div>

              <h3>Common Query Anti-Patterns</h3>
              <ul>
                <li><strong>N+1 Problem:</strong> Executing 1 query to fetch a list, then N additional queries to fetch related data for each item. Fix: use a JOIN or batch the IDs into an IN clause.</li>
                <li><strong>SELECT *:</strong> Fetching all columns when you only need a few. Prevents covering index optimization and transfers unnecessary data. Always specify columns explicitly.</li>
                <li><strong>Functions on indexed columns:</strong> {'WHERE UPPER(email) = \'FOO@BAR.COM\''} cannot use a B-tree index on email. Fix: create a functional index CREATE INDEX ON users(UPPER(email)) or normalize data at write time.</li>
                <li><strong>Missing LIMIT on unbounded queries:</strong> {'SELECT * FROM logs WHERE level = \'ERROR\''} may return millions of rows. Always add LIMIT or paginate.</li>
                <li><strong>OR conditions that prevent index use:</strong> {'WHERE status = \'A\' OR status = \'B\''} may cause a sequential scan. Fix: rewrite as WHERE status IN ('A', 'B') or use UNION ALL.</li>
                <li><strong>Implicit type casting:</strong> {"WHERE user_id = '123'"} (comparing integer column to string) may prevent index use. Ensure types match.</li>
              </ul>

              <div className="code-block">
{`-- N+1 Problem
-- BAD: 1 + N queries
SELECT id, name FROM authors;  -- Returns 100 authors
-- For each author:
SELECT * FROM books WHERE author_id = ?;  -- 100 separate queries!

-- GOOD: 1 or 2 queries
-- Option 1: JOIN
SELECT a.name, b.title, b.published_at
FROM authors a
JOIN books b ON a.id = b.author_id;

-- Option 2: Batch with IN
SELECT * FROM books WHERE author_id IN (1, 2, 3, 4, 5);

-- Denormalization for read performance
-- Instead of joining users and addresses on every read:
-- Store frequently accessed address fields directly on the user row
ALTER TABLE users
  ADD COLUMN city VARCHAR(100),
  ADD COLUMN country VARCHAR(50);
-- Trade-off: faster reads but data duplication; updates must change both places`}
              </div>

              <h3>Index Selection Strategies</h3>
              <ul>
                <li><strong>Analyze query patterns:</strong> Use pg_stat_statements (PostgreSQL) or slow query log (MySQL) to find the most frequent and slowest queries.</li>
                <li><strong>Partial indexes:</strong> Index only rows that matter. CREATE INDEX idx_active_users ON users(email) WHERE status = 'active' -- smaller index, faster lookups for active users.</li>
                <li><strong>Expression indexes:</strong> CREATE INDEX idx_lower_email ON users(LOWER(email)) for case-insensitive lookups.</li>
                <li><strong>Multicolumn index order:</strong> Put high-selectivity equality columns first, range columns last.</li>
                <li><strong>Index-only scans:</strong> Use INCLUDE to add frequently selected columns to the index.</li>
              </ul>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Optimization Checklist:</strong> 1) Run EXPLAIN ANALYZE. 2) Check for sequential scans on large tables. 3) Verify estimated vs actual row counts (run ANALYZE if stale). 4) Look for missing indexes on JOIN and WHERE columns. 5) Check for disk-based sorts (increase work_mem). 6) Monitor pg_stat_user_tables for unused indexes. 7) Use connection pooling to reduce connection overhead.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: CAP THEOREM
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cap-theorem">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔺</span> CAP Theorem for Databases
              </h2>

              <p>
                The CAP theorem (Brewer's theorem) states that a distributed data store can provide at most two of three guarantees simultaneously: <strong>Consistency</strong> (every read receives the most recent write), <strong>Availability</strong> (every request receives a response), and <strong>Partition Tolerance</strong> (the system continues operating despite network partitions).
              </p>

              <h3>Understanding CAP</h3>
              <ul>
                <li><strong>Partition Tolerance is mandatory</strong> in distributed systems. Network partitions will happen. The real choice is between C and A during a partition.</li>
                <li><strong>CP (Consistency + Partition Tolerance):</strong> During a partition, the system sacrifices availability to maintain consistency. Nodes on the minority side of the partition refuse to serve requests. Example: a banking system that refuses transactions during a network split rather than risk inconsistent balances.</li>
                <li><strong>AP (Availability + Partition Tolerance):</strong> During a partition, the system continues serving requests but may return stale data. Nodes on both sides of the partition accept reads and writes, resolving conflicts later. Example: a social media feed that shows slightly stale posts rather than going offline.</li>
              </ul>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Behavior During Partition</th>
                      <th>Database Examples</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>CP</strong></td>
                      <td>Rejects writes/reads on minority partition; ensures consistency</td>
                      <td>PostgreSQL, MySQL (single leader), HBase, MongoDB (default), etcd, ZooKeeper, Redis Cluster</td>
                      <td>Financial data, inventory counts, leader election, configuration stores</td>
                    </tr>
                    <tr>
                      <td><strong>AP</strong></td>
                      <td>Continues serving; may return stale or conflicting data</td>
                      <td>Cassandra, DynamoDB (eventual), CouchDB, Riak, Voldemort</td>
                      <td>Social feeds, shopping carts, session stores, analytics, DNS</td>
                    </tr>
                    <tr>
                      <td><strong>Tunable</strong></td>
                      <td>Configurable per request (consistency level)</td>
                      <td>Cassandra (quorum), DynamoDB (strong/eventual), CockroachDB, Spanner</td>
                      <td>Systems that need both depending on the operation</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Beyond CAP: PACELC</h3>
              <p>
                The PACELC model extends CAP by considering what happens when there is <em>no</em> partition. If there is a <strong>P</strong>artition, choose between <strong>A</strong>vailability and <strong>C</strong>onsistency (CAP). <strong>E</strong>lse (normal operation), choose between <strong>L</strong>atency and <strong>C</strong>onsistency.
              </p>
              <ul>
                <li><strong>PA/EL (DynamoDB default, Cassandra with ONE):</strong> During partition, choose availability. During normal operation, choose low latency. Sacrifice consistency in both cases.</li>
                <li><strong>PC/EC (PostgreSQL, VoltDB):</strong> During partition, choose consistency. During normal operation, also choose consistency over latency.</li>
                <li><strong>PA/EC (Rarely seen):</strong> Choose availability during partition but consistency during normal operations.</li>
                <li><strong>PC/EL (CockroachDB, Spanner):</strong> Choose consistency during partition and low latency during normal operations (achieved through sophisticated protocols like TrueTime in Spanner).</li>
              </ul>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Nuance:</strong> CAP is often oversimplified. In reality: (1) Consistency in CAP means linearizability, not ACID consistency. (2) Availability in CAP means every non-failing node must respond. (3) The CAP choice only matters during partitions -- most of the time, systems can provide all three. (4) Many modern databases (Spanner, CockroachDB) blur the lines through clever engineering.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: SPECIALIZED DATABASES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="specialized-databases">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🎯</span> Specialized Databases
              </h2>

              <p>
                While general-purpose databases like PostgreSQL handle most workloads, specialized databases are optimized for specific data models and access patterns. Using the right specialized database can provide orders-of-magnitude performance improvements.
              </p>

              <h3>Time-Series Databases</h3>
              <p>
                Optimized for timestamped data with high ingestion rates and time-range queries. Key features: automatic data downsampling, retention policies, efficient time-windowed aggregations.
              </p>
              <ul>
                <li><strong>InfluxDB:</strong> Purpose-built time-series DB with its own query language (Flux). Handles millions of writes per second. Schema-on-write with tags (indexed) and fields (not indexed). Best for metrics and IoT.</li>
                <li><strong>TimescaleDB:</strong> PostgreSQL extension for time-series. Full SQL support with time-series optimizations (hypertables, continuous aggregates, compression). Best when you need SQL compatibility plus time-series performance.</li>
                <li><strong>Prometheus:</strong> Pull-based monitoring system with built-in time-series database. PromQL for querying. Best for infrastructure monitoring and alerting.</li>
                <li><strong>QuestDB:</strong> High-performance time-series with SQL support. Columnar storage optimized for time-series. Extremely fast ingestion (millions of rows/sec).</li>
              </ul>

              <h3>Graph Databases</h3>
              <p>
                Optimized for traversing relationships between entities. Queries that would require expensive recursive joins in relational databases are natural and efficient in graph databases.
              </p>
              <ul>
                <li><strong>Neo4j:</strong> The most popular graph database. Uses Cypher query language. ACID compliant. Best for social networks, recommendation engines, and knowledge graphs. Index-free adjacency for O(1) traversals.</li>
                <li><strong>Amazon Neptune:</strong> Managed graph database supporting both property graph (Gremlin) and RDF (SPARQL). Best for cloud-native applications on AWS.</li>
                <li><strong>TigerGraph:</strong> Distributed graph database designed for deep-link analytics at scale. GSQL query language. Best for large-scale fraud detection and supply chain analysis.</li>
              </ul>

              <h3>Search Databases</h3>
              <p>
                Optimized for full-text search, filtering, and aggregations on semi-structured data. Built on inverted indexes with sophisticated text analysis pipelines.
              </p>
              <ul>
                <li><strong>Elasticsearch:</strong> The dominant search engine. Distributed, near-real-time search with powerful aggregation framework. RESTful API. Best for log analytics (ELK stack), product search, and observability. Uses Lucene under the hood.</li>
                <li><strong>OpenSearch:</strong> AWS-backed fork of Elasticsearch. API-compatible with Elasticsearch. Includes built-in security, alerting, and SQL support.</li>
                <li><strong>Apache Solr:</strong> Mature search platform built on Lucene. Strong for enterprise search, e-commerce catalogs. More configuration-driven than Elasticsearch.</li>
                <li><strong>Typesense:</strong> Lightweight, open-source search engine with typo tolerance. Simpler to operate than Elasticsearch. Best for small-to-medium search applications.</li>
              </ul>

              <h3>NoSQL Database Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Database</th>
                      <th>Type</th>
                      <th>Consistency</th>
                      <th>Scaling</th>
                      <th>Query Language</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>MongoDB</strong></td>
                      <td>Document</td>
                      <td>Strong (single doc), tunable (replicas)</td>
                      <td>Auto-sharding, replica sets</td>
                      <td>MQL (MongoDB Query Language)</td>
                      <td>General purpose NoSQL, content mgmt, catalogs</td>
                    </tr>
                    <tr>
                      <td><strong>Cassandra</strong></td>
                      <td>Column-Family</td>
                      <td>Tunable (per query)</td>
                      <td>Linear horizontal, multi-DC</td>
                      <td>CQL (Cassandra Query Language)</td>
                      <td>Write-heavy, time-series, IoT, messaging</td>
                    </tr>
                    <tr>
                      <td><strong>DynamoDB</strong></td>
                      <td>Key-Value / Document</td>
                      <td>Eventual or strong (per request)</td>
                      <td>Fully managed, auto-scaling</td>
                      <td>PartiQL, DynamoDB API</td>
                      <td>Serverless apps, gaming, session stores</td>
                    </tr>
                    <tr>
                      <td><strong>Redis</strong></td>
                      <td>Key-Value (in-memory)</td>
                      <td>Strong (single node), eventual (cluster)</td>
                      <td>Redis Cluster (hash slots)</td>
                      <td>Redis commands</td>
                      <td>Caching, sessions, rate limiting, pub/sub, leaderboards</td>
                    </tr>
                    <tr>
                      <td><strong>Neo4j</strong></td>
                      <td>Graph</td>
                      <td>ACID (single instance), causal (cluster)</td>
                      <td>Read replicas, sharding (5.x)</td>
                      <td>Cypher</td>
                      <td>Social graphs, fraud detection, recommendations</td>
                    </tr>
                    <tr>
                      <td><strong>Elasticsearch</strong></td>
                      <td>Search (inverted index)</td>
                      <td>Near-real-time (1s refresh)</td>
                      <td>Horizontal (shard-based)</td>
                      <td>Query DSL, SQL plugin</td>
                      <td>Full-text search, log analytics, observability</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Read Throughput by Database Type (thousands of ops/sec)"
                data={[
                  { label: 'Redis (in-memory)', value: 1000, color: '#ef4444' },
                  { label: 'DynamoDB (on-demand)', value: 400, color: '#f59e0b' },
                  { label: 'Cassandra (3-node)', value: 200, color: '#06b6d4' },
                  { label: 'MongoDB (replica set)', value: 150, color: '#10b981' },
                  { label: 'PostgreSQL (tuned)', value: 80, color: '#3b82f6' },
                  { label: 'Elasticsearch', value: 60, color: '#8b5cf6' },
                  { label: 'Neo4j (traversal)', value: 40, color: '#64748b' },
                ]}
                maxValue={1000}
                unit="K"
              />

              <BarChart
                title="Write Throughput by Database Type (thousands of ops/sec)"
                data={[
                  { label: 'Redis (in-memory)', value: 800, color: '#ef4444' },
                  { label: 'Cassandra (3-node)', value: 300, color: '#06b6d4' },
                  { label: 'DynamoDB (on-demand)', value: 250, color: '#f59e0b' },
                  { label: 'MongoDB (replica set)', value: 100, color: '#10b981' },
                  { label: 'PostgreSQL (tuned)', value: 50, color: '#3b82f6' },
                  { label: 'Elasticsearch', value: 30, color: '#8b5cf6' },
                  { label: 'Neo4j', value: 25, color: '#64748b' },
                ]}
                maxValue={800}
                unit="K"
              />

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Throughput numbers are approximate</strong> and vary dramatically based on hardware, configuration, data size, access patterns, and consistency settings. Redis is in-memory and will always outperform disk-based databases for simple operations. Cassandra and DynamoDB optimize for write throughput at the cost of query flexibility. PostgreSQL provides the richest query capabilities at the cost of raw throughput. Always benchmark with your specific workload.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 13: NewSQL & MODERN DATABASES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="newsql-modern">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🚀</span> NewSQL & Modern Databases
              </h2>

              <p>
                NewSQL databases aim to combine the scalability of NoSQL systems with the ACID guarantees and SQL interface of traditional relational databases. They represent the cutting edge of database engineering.
              </p>

              <h3>Key NewSQL Systems</h3>

              <h4>Google Spanner</h4>
              <ul>
                <li><strong>Architecture:</strong> Globally distributed, strongly consistent, SQL database. Uses TrueTime API (atomic clocks + GPS) for external consistency (linearizability across datacenters).</li>
                <li><strong>Consistency:</strong> External consistency (stronger than linearizability). Every transaction has a globally meaningful timestamp.</li>
                <li><strong>Scale:</strong> Handles petabytes across global datacenters with automatic sharding and rebalancing.</li>
                <li><strong>Trade-offs:</strong> Higher write latency (cross-region commits), Google Cloud only, expensive.</li>
                <li><strong>Use cases:</strong> Global financial systems, ad tech, gaming backends.</li>
              </ul>

              <h4>CockroachDB</h4>
              <ul>
                <li><strong>Architecture:</strong> Open-source, distributed SQL database inspired by Spanner. Uses Raft consensus for replication. Built on RocksDB (LSM tree storage engine).</li>
                <li><strong>Consistency:</strong> Serializable isolation by default. Uses hybrid logical clocks (HLC) instead of TrueTime.</li>
                <li><strong>Scale:</strong> Automatic sharding (ranges) and rebalancing. Multi-region deployments with locality-aware queries.</li>
                <li><strong>Migration:</strong> PostgreSQL wire-compatible. Many applications can switch from PostgreSQL to CockroachDB with minimal code changes.</li>
                <li><strong>Use cases:</strong> Multi-region applications, fintech, SaaS platforms needing horizontal SQL scaling.</li>
              </ul>

              <h4>TiDB</h4>
              <ul>
                <li><strong>Architecture:</strong> Open-source, MySQL-compatible distributed SQL database. Separates compute (TiDB servers) from storage (TiKV, built on RocksDB). Uses Raft for consensus.</li>
                <li><strong>Consistency:</strong> Snapshot isolation with optional serializable. Supports distributed ACID transactions.</li>
                <li><strong>HTAP:</strong> Hybrid Transactional/Analytical Processing. TiFlash columnar engine handles analytics without affecting OLTP performance.</li>
                <li><strong>Use cases:</strong> Large-scale MySQL replacements, real-time analytics on transactional data.</li>
              </ul>

              <h4>Vitess</h4>
              <ul>
                <li><strong>Architecture:</strong> Database clustering system for horizontal scaling of MySQL. Originally built by YouTube. Adds sharding, connection pooling, and query routing on top of standard MySQL.</li>
                <li><strong>Key benefit:</strong> Keep using MySQL but gain horizontal scalability. Handles schema migrations, resharding, and failover automatically.</li>
                <li><strong>Use cases:</strong> Large MySQL deployments needing sharding without rewriting the application.</li>
              </ul>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Database</th>
                      <th>Compatibility</th>
                      <th>Consistency</th>
                      <th>Storage Engine</th>
                      <th>Deployment</th>
                      <th>License</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Spanner</strong></td>
                      <td>GoogleSQL / PostgreSQL interface</td>
                      <td>External consistency (TrueTime)</td>
                      <td>Custom (Colossus)</td>
                      <td>Google Cloud only</td>
                      <td>Proprietary (managed)</td>
                    </tr>
                    <tr>
                      <td><strong>CockroachDB</strong></td>
                      <td>PostgreSQL wire protocol</td>
                      <td>Serializable (HLC)</td>
                      <td>Pebble (RocksDB-like)</td>
                      <td>Self-hosted or CockroachDB Cloud</td>
                      <td>BSL (free core, enterprise paid)</td>
                    </tr>
                    <tr>
                      <td><strong>TiDB</strong></td>
                      <td>MySQL wire protocol</td>
                      <td>Snapshot isolation (Raft)</td>
                      <td>TiKV (RocksDB) + TiFlash (columnar)</td>
                      <td>Self-hosted or TiDB Cloud</td>
                      <td>Apache 2.0</td>
                    </tr>
                    <tr>
                      <td><strong>Vitess</strong></td>
                      <td>MySQL (sharding layer)</td>
                      <td>Per-shard MySQL isolation</td>
                      <td>MySQL InnoDB</td>
                      <td>Self-hosted (Kubernetes-native)</td>
                      <td>Apache 2.0</td>
                    </tr>
                    <tr>
                      <td><strong>YugabyteDB</strong></td>
                      <td>PostgreSQL wire protocol</td>
                      <td>Serializable (Raft)</td>
                      <td>DocDB (RocksDB-based)</td>
                      <td>Self-hosted or Yugabyte Cloud</td>
                      <td>Apache 2.0 (core)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>When to Choose NewSQL:</strong> Consider NewSQL when you need (1) SQL and ACID guarantees, (2) horizontal scalability beyond what a single PostgreSQL/MySQL can handle, and (3) multi-region deployments with strong consistency. If you do not need all three, a well-tuned traditional RDBMS with read replicas is simpler and often sufficient.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 14: CONNECTION POOLING & PERFORMANCE
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="connection-pooling">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔌</span> Connection Pooling & Performance
              </h2>

              <p>
                Database connections are expensive resources. Each connection consumes memory on the database server (typically 5-10 MB per connection in PostgreSQL), and establishing a new connection involves TCP handshake, authentication, and process forking. Connection pooling is essential for production systems.
              </p>

              <h3>Why Connection Pooling Matters</h3>
              <ul>
                <li><strong>Connection cost:</strong> PostgreSQL forks a new process per connection (~10ms overhead, ~5MB memory). With 1000 application instances each opening 10 connections, you need 10,000 connections -- far beyond what most databases can handle.</li>
                <li><strong>max_connections limit:</strong> PostgreSQL defaults to 100 connections. Even tuned, most PostgreSQL servers should not exceed 200-500 connections. Beyond that, context switching overhead degrades performance.</li>
                <li><strong>Serverless amplification:</strong> Serverless functions (Lambda, Cloud Functions) can spawn thousands of instances, each wanting its own connection. Without pooling, this instantly exhausts the connection limit.</li>
              </ul>

              <h3>PgBouncer</h3>
              <p>
                The most popular external connection pooler for PostgreSQL. Sits between application and database, multiplexing many client connections onto fewer database connections.
              </p>

              <div className="code-block">
{`# PgBouncer configuration (pgbouncer.ini)
[databases]
mydb = host=127.0.0.1 port=5432 dbname=mydb

[pgbouncer]
listen_addr = 0.0.0.0
listen_port = 6432
auth_type = md5
auth_file = /etc/pgbouncer/userlist.txt

# Pool mode:
# session    - connection assigned for full session (least flexible)
# transaction - connection assigned per transaction (most common)
# statement  - connection assigned per statement (most aggressive)
pool_mode = transaction

# Pool sizing
default_pool_size = 20       # connections per user/database pair
min_pool_size = 5            # minimum idle connections to keep
max_client_conn = 1000       # max client connections to PgBouncer
max_db_connections = 50      # max connections TO the database

# Timeouts
server_idle_timeout = 300
client_idle_timeout = 0
query_timeout = 30`}
              </div>

              <h3>Pool Modes Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Mode</th>
                      <th>Connection Reuse</th>
                      <th>Features Supported</th>
                      <th>Multiplexing</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Session</strong></td>
                      <td>After client disconnects</td>
                      <td>All PostgreSQL features</td>
                      <td>Minimal</td>
                      <td>Applications using session-level features (LISTEN/NOTIFY, prepared statements, temp tables)</td>
                    </tr>
                    <tr>
                      <td><strong>Transaction</strong></td>
                      <td>After each transaction commits/rollback</td>
                      <td>Most features (no session-level state between txns)</td>
                      <td>Good</td>
                      <td>Most web applications (recommended default)</td>
                    </tr>
                    <tr>
                      <td><strong>Statement</strong></td>
                      <td>After each statement</td>
                      <td>Only autocommit queries (no multi-statement txns)</td>
                      <td>Maximum</td>
                      <td>Simple read-heavy workloads, pgBouncer for analytics</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Prepared Statements and Pool Compatibility</h3>
              <p>
                Prepared statements are pre-compiled query plans stored on the server. They improve performance by avoiding repeated parsing and planning, and protect against SQL injection. However, they can conflict with connection pooling.
              </p>
              <div className="code-block">
{`-- PostgreSQL prepared statement
PREPARE get_user(BIGINT) AS
  SELECT id, name, email FROM users WHERE id = $1;

EXECUTE get_user(42);

-- In transaction pool mode, prepared statements created in one transaction
-- may not exist in the next (different server connection).
-- Solutions:
-- 1. Use PgBouncer's "prepared statements" tracking (PgBouncer 1.21+)
-- 2. Use application-level connection pools (HikariCP, SQLAlchemy)
-- 3. Use DEALLOCATE ALL at transaction boundaries

-- Application-level pooling (Python SQLAlchemy example)
from sqlalchemy import create_engine

engine = create_engine(
    "postgresql://user:pass@pgbouncer:6432/mydb",
    pool_size=20,           # connections in pool
    max_overflow=10,        # extra connections if pool exhausted
    pool_timeout=30,        # seconds to wait for connection
    pool_recycle=1800,      # recycle connections after 30 minutes
    pool_pre_ping=True,     # verify connection is alive before use
)`}
              </div>

              <h3>Performance Tuning Essentials</h3>
              <ul>
                <li><strong>shared_buffers:</strong> PostgreSQL's shared memory cache. Set to 25% of system RAM (e.g., 4GB for a 16GB server). Caches frequently accessed data pages.</li>
                <li><strong>effective_cache_size:</strong> Tells the query planner how much OS cache to expect. Set to 50-75% of system RAM. Does not allocate memory, just guides planning.</li>
                <li><strong>work_mem:</strong> Memory per query operation (sort, hash join). Default 4MB is often too low. Set higher for complex analytical queries (64MB-256MB), but multiply by max_connections to ensure you do not exceed RAM.</li>
                <li><strong>maintenance_work_mem:</strong> Memory for VACUUM, CREATE INDEX. Set to 512MB-1GB for faster maintenance operations.</li>
                <li><strong>wal_buffers:</strong> WAL buffer size. Set to 64MB for write-heavy workloads.</li>
                <li><strong>checkpoint_completion_target:</strong> Spread checkpoints over time. Set to 0.9 for smoother I/O.</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Connection Pool Sizing Formula:</strong> A good starting point for pool size is: pool_size = (2 * num_cores) + num_effective_spindles. For SSDs, this simplifies to roughly 2 * num_cores. More connections does NOT mean more throughput -- past the optimal point, context switching overhead causes throughput to decrease. A 4-core database server often performs best with 8-20 connections.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 15: 50+ INTERVIEW QUESTIONS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="interview-questions">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">❓</span> 50+ Interview Questions
              </h2>

              <p>
                These questions cover the full spectrum of database and storage topics encountered in backend and system design interviews. Each question includes a brief answer hint to guide your preparation. Practice explaining these concepts concisely with examples.
              </p>

              <div className="note note--info">
                <span className="note__icon">🗄️</span>
                <div className="note__content">
                  <strong>SQL & Data Modeling (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the difference between INNER JOIN, LEFT JOIN, and FULL OUTER JOIN with examples.</strong> <em>INNER: only matching rows. LEFT: all from left + matches from right (NULLs when no match). FULL OUTER: all rows from both sides (NULLs on either side). Use LEFT for "find items without related records" (WHERE right.id IS NULL).</em></li>
                    <li><strong>What is normalization and when would you denormalize?</strong> <em>Normalization: organize data to reduce redundancy (1NF-5NF). Denormalize when read performance matters more than write consistency -- pre-computed aggregates, materialized views, embedding related data. Common in read-heavy systems and data warehouses.</em></li>
                    <li><strong>Write a SQL query to find the second-highest salary in each department.</strong> <em>Use DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) and filter for rank = 2. Alternative: use a correlated subquery counting distinct salaries above current. Discuss RANK vs DENSE_RANK for handling ties.</em></li>
                    <li><strong>Explain window functions and give 3 practical examples.</strong> <em>Perform calculations across related rows without collapsing result set. Examples: running totals (SUM OVER ORDER BY date), ranking within groups (RANK OVER PARTITION BY dept ORDER BY salary), moving averages (AVG OVER ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).</em></li>
                    <li><strong>What is a CTE and how does it differ from a subquery?</strong> <em>CTE (WITH clause) is a named temporary result set. More readable than nested subqueries. Can be recursive (for hierarchies, graphs). PostgreSQL materializes CTEs by default (barrier to optimization), but in PostgreSQL 12+ you can use NOT MATERIALIZED hint.</em></li>
                    <li><strong>Explain the difference between DELETE, TRUNCATE, and DROP.</strong> <em>DELETE: row-by-row removal, logged, can have WHERE clause, triggers fire, space not immediately reclaimed. TRUNCATE: removes all rows, minimally logged, faster, resets identity. DROP: removes entire table including schema. DELETE can be rolled back in a transaction; TRUNCATE behavior varies by RDBMS.</em></li>
                    <li><strong>What are database constraints and why are they important?</strong> <em>PRIMARY KEY (unique + not null), FOREIGN KEY (referential integrity), UNIQUE, CHECK (business rules), NOT NULL, DEFAULT. Push validation to the database level -- it is the last line of defense. Application bugs can bypass app-level validation, but database constraints always hold.</em></li>
                    <li><strong>Explain the difference between a view and a materialized view.</strong> <em>View: stored query, executed on each access (always fresh, no storage cost). Materialized view: cached query result stored on disk (fast reads, needs periodic refresh). Use materialized views for expensive aggregations queried frequently. PostgreSQL supports REFRESH MATERIALIZED VIEW CONCURRENTLY.</em></li>
                    <li><strong>How would you design a schema for a social media "likes" feature?</strong> <em>Likes table: (user_id, post_id, created_at) with composite primary key or unique constraint on (user_id, post_id). Index on post_id for counting likes per post. Denormalize like_count on posts table for read performance. Use transactions to update both atomically. Consider soft-delete for unlike tracking.</em></li>
                    <li><strong>What is the difference between HAVING and WHERE?</strong> <em>WHERE filters rows before aggregation (works on individual rows). HAVING filters groups after aggregation (works on aggregate results). WHERE cannot use aggregate functions; HAVING can. Example: WHERE price &gt; 10 (filter rows), HAVING COUNT(*) &gt; 5 (filter groups).</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">📇</span>
                <div className="note__content">
                  <strong>Indexing & Performance (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain how a B+ tree index works and why it is the default.</strong> <em>Balanced tree with keys in internal nodes (guide search) and data pointers in leaf nodes (linked list). O(log n) lookups. Leaf linking enables efficient range scans. Optimal for mixed read/write workloads with both point and range queries. Self-balancing on inserts.</em></li>
                    <li><strong>What is the difference between a clustered and non-clustered index?</strong> <em>Clustered: table data physically ordered by the index key (only one per table, it IS the table). Non-clustered: separate structure with pointers to heap/clustered index. PostgreSQL uses heap tables with separate indexes; InnoDB clusters by primary key.</em></li>
                    <li><strong>When should you NOT create an index?</strong> <em>Small tables (full scan is fast), columns with very low cardinality (boolean), tables with heavy write and rare read, columns rarely used in WHERE/JOIN/ORDER BY, wide indexes that approach row size. Over-indexing slows writes and wastes storage.</em></li>
                    <li><strong>What is a covering index and how does it improve performance?</strong> <em>Index that includes all columns needed by a query (via INCLUDE clause). Enables index-only scan -- the database never needs to access the main table. Dramatic improvement for frequently queried column sets. Trade-off: larger index size.</em></li>
                    <li><strong>Explain the LSM tree and compare it to B-tree.</strong> <em>LSM: writes go to in-memory memtable, flushed to sorted SSTables, merged via compaction. Sequential writes (fast), higher read amplification (check multiple levels). B-tree: in-place updates, random I/O. LSM better for write-heavy; B-tree better for read-heavy. RocksDB uses LSM; PostgreSQL uses B-tree.</em></li>
                    <li><strong>How would you diagnose a slow query?</strong> <em>1) Enable pg_stat_statements for query stats. 2) Run EXPLAIN (ANALYZE, BUFFERS). 3) Look for Seq Scans on large tables. 4) Check estimated vs actual rows (ANALYZE if stale). 5) Look for external sorts (increase work_mem). 6) Check for lock waits (pg_stat_activity). 7) Add missing indexes or rewrite query.</em></li>
                    <li><strong>What is a partial index and when would you use one?</strong> <em>Index with a WHERE clause, only indexing rows that match the condition. Example: CREATE INDEX idx_active ON users(email) WHERE active = true. Smaller, faster, lower maintenance. Use when queries always filter on the same condition and most rows do not match.</em></li>
                    <li><strong>Explain the N+1 query problem and how to fix it.</strong> <em>Loading a list (1 query) then fetching related data for each item (N queries). Fix: eager loading with JOIN, batch loading with IN clause, or using ORM features like Django select_related / prefetch_related or SQLAlchemy joinedload. Can reduce N+1 queries to 1-2.</em></li>
                    <li><strong>What are bitmap indexes and when are they useful?</strong> <em>Store a bitmap per distinct value, where each bit represents a row. Efficient for combining multiple low-cardinality filters with AND/OR operations. Used in data warehouses (Oracle, Vertica). Poor for OLTP -- locking granularity is the entire bitmap. PostgreSQL uses bitmap index scans combining B-tree indexes at query time.</em></li>
                    <li><strong>How does a hash index differ from a B-tree index?</strong> <em>Hash: O(1) equality lookups, cannot do range queries or ORDER BY. B-tree: O(log n) lookups but supports range, ordering, prefix matching. Hash indexes are rarely used in PostgreSQL (non-crash-safe until v10, limited use cases). Redis and Memcached are essentially hash indexes.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🔄</span>
                <div className="note__content">
                  <strong>Transactions & Consistency (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain ACID properties with a real-world example.</strong> <em>Bank transfer: Atomicity (debit + credit together or neither), Consistency (balance constraints maintained), Isolation (concurrent transfers do not see intermediate states), Durability (committed transfer survives crash). Implementation: WAL for A+D, constraints for C, MVCC for I.</em></li>
                    <li><strong>What are the four SQL isolation levels and their trade-offs?</strong> <em>Read Uncommitted (dirty reads allowed, maximum throughput), Read Committed (no dirty reads, default in PostgreSQL), Repeatable Read (consistent snapshot, default in MySQL), Serializable (no anomalies, highest contention). Each higher level prevents more anomalies but reduces concurrency.</em></li>
                    <li><strong>Explain MVCC and how PostgreSQL implements it.</strong> <em>Each row has xmin (creating transaction) and xmax (deleting transaction). Readers see rows where xmin is committed and before their snapshot, and xmax is not set or not yet committed. No read locks needed. Dead tuples require VACUUM. Each transaction gets a snapshot of active transaction IDs.</em></li>
                    <li><strong>What is a write skew anomaly and how do you prevent it?</strong> <em>Two transactions read overlapping data, make decisions, write to disjoint rows, combined result violates invariant. Example: two doctors going off call simultaneously. Only Serializable isolation prevents it. Alternative: explicit locking (SELECT FOR UPDATE on the set of rows being checked).</em></li>
                    <li><strong>What is two-phase commit (2PC) and what are its problems?</strong> <em>Coordinator sends PREPARE to all participants, waits for votes, then sends COMMIT or ABORT. Problems: blocking if coordinator fails, high latency (2 round trips), locks held during entire protocol. Alternative: Saga pattern (compensating transactions), or Raft-based consensus.</em></li>
                    <li><strong>Explain the difference between optimistic and pessimistic concurrency control.</strong> <em>Pessimistic: lock resources before modifying (SELECT FOR UPDATE). Safe but can deadlock and reduces throughput. Optimistic: proceed without locking, check for conflicts at commit time (version columns, CAS operations). Better for low-contention workloads. Most MVCC is optimistic for readers.</em></li>
                    <li><strong>What is a deadlock and how do databases handle them?</strong> <em>Two or more transactions each hold locks that the other needs. Database detects cycles in the wait-for graph and kills one transaction (the victim). Prevention: always acquire locks in the same order. Detection: PostgreSQL checks for deadlocks every deadlock_timeout (default 1s). Application must retry killed transaction.</em></li>
                    <li><strong>Explain the WAL (Write-Ahead Log) and why it matters.</strong> <em>Before modifying data pages, changes are first written to a sequential append-only log. Benefits: atomicity (replay or undo on crash), durability (log flushed to disk before commit), performance (sequential writes faster than random). Used for replication (stream WAL to replicas). PostgreSQL: pg_wal directory.</em></li>
                    <li><strong>What is the difference between BASE and ACID?</strong> <em>ACID: strong consistency, transactions, schema-enforced integrity. BASE: eventual consistency, high availability, partition tolerance. ACID for correctness-critical data (money, inventory). BASE for scale and availability (social feeds, analytics). Modern systems often mix: ACID for writes, BASE for reads.</em></li>
                    <li><strong>How do distributed transactions work across microservices?</strong> <em>Options: 2PC (strong consistency, blocking), Saga pattern (compensating transactions, eventual consistency), outbox pattern (publish events from transaction log). Saga is most common in microservices. Outbox + CDC ensures reliable event publishing without distributed locks.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">🌐</span>
                <div className="note__content">
                  <strong>Distributed Databases & Replication (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the CAP theorem and why partition tolerance is mandatory.</strong> <em>CAP: choose 2 of Consistency, Availability, Partition tolerance. In distributed systems, network partitions are inevitable (cables cut, routers fail). So the real choice during a partition is C vs A. CP: reject requests to maintain consistency. AP: serve requests but risk stale data. PACELC extends this to normal operation: latency vs consistency.</em></li>
                    <li><strong>Compare single-leader, multi-leader, and leaderless replication.</strong> <em>Single-leader: simple, consistent, bottleneck on writes. Multi-leader: multi-DC writes, conflict resolution needed (LWW, merge, CRDT). Leaderless: quorum (W+R&gt;N), no SPOF, sloppy quorums for availability. Choice depends on consistency requirements and geographic distribution.</em></li>
                    <li><strong>What is quorum consensus and how does it work?</strong> <em>For N replicas, write to W nodes and read from R nodes. If W + R &gt; N, at least one read node has the latest write. Common configs: N=3, W=2, R=2 (strong consistency). W=1, R=1 (eventual consistency, highest availability). W=N, R=1 (fast reads, slow writes). Cassandra and DynamoDB use quorum reads.</em></li>
                    <li><strong>How would you handle replication lag in a read replica setup?</strong> <em>Problems: stale reads after writes. Solutions: read-your-writes (route user to leader after write), monotonic reads (sticky sessions to same replica), causal consistency (track WAL positions). Application can check pg_last_wal_replay_lsn() to verify replica freshness.</em></li>
                    <li><strong>What is the split-brain problem and how do you prevent it?</strong> <em>Both sides of a network partition believe they are the leader. Can cause data corruption. Prevention: fencing (STONITH -- Shoot The Other Node In The Head), quorum-based leader election (need majority to be leader), epoch/term numbers (stale leader's writes rejected).</em></li>
                    <li><strong>Explain consistent hashing and why it is used for sharding.</strong> <em>Hash both keys and nodes onto a ring. Each key is assigned to the next clockwise node. When a node is added/removed, only 1/N of keys move. Virtual nodes improve balance. Used by DynamoDB, Cassandra, Memcached. Avoids the "move everything" problem of modular hashing.</em></li>
                    <li><strong>What is the difference between horizontal and vertical partitioning?</strong> <em>Horizontal (sharding): split rows across nodes by partition key. Each shard has all columns but a subset of rows. Vertical: split columns across tables. Each partition has all rows but a subset of columns. Horizontal for scale-out; vertical for reducing row width and separating hot/cold data.</em></li>
                    <li><strong>How does Google Spanner achieve global strong consistency?</strong> <em>TrueTime API provides globally synchronized timestamps using atomic clocks + GPS. Transactions assigned real-time timestamps. Commit wait ensures no two events with causal relationship get out-of-order timestamps. Paxos-based replication within each shard. Trade-off: higher write latency (cross-region commits).</em></li>
                    <li><strong>What is Change Data Capture (CDC) and how is it used?</strong> <em>Capture row-level changes from the database transaction log (WAL/binlog) and stream them to downstream systems. Tools: Debezium, Maxwell, pg_logical. Use cases: real-time ETL, cache invalidation, event sourcing, microservice synchronization, search index updates. Avoids dual-write problems.</em></li>
                    <li><strong>Compare CockroachDB and PostgreSQL for a multi-region application.</strong> <em>PostgreSQL: single-leader, strong single-region, add read replicas for scale. Cross-region writes have high latency. CockroachDB: distributed SQL, automatic sharding, multi-region writes with serializable isolation. More complex ops, slightly higher single-node latency. Choose CockroachDB if you truly need multi-region writes with consistency.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">🎯</span>
                <div className="note__content">
                  <strong>Database Selection & Design (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>How would you choose between PostgreSQL and MongoDB for a new project?</strong> <em>PostgreSQL: need joins, ACID transactions, complex queries, strong schema, reporting. MongoDB: flexible schema, rapid prototyping, document-oriented data, horizontal scaling needs, no complex joins. PostgreSQL with JSONB columns provides a middle ground -- relational + document capabilities.</em></li>
                    <li><strong>Design the database schema for a URL shortener.</strong> <em>Table: urls (short_code PK, original_url, created_at, expires_at, user_id, click_count). Index on original_url for dedup check. Partition by created_at for TTL. Use Redis for hot URL caching. Consider base62 encoding for short codes. Separate analytics table for click events.</em></li>
                    <li><strong>When would you use Redis vs Memcached?</strong> <em>Redis: data structures (lists, sets, sorted sets, hashes), persistence (RDB/AOF), pub/sub, Lua scripting, atomic operations, streams. Memcached: simpler, multi-threaded (better per-node throughput for simple cache), no persistence. Redis for anything beyond simple cache; Memcached for pure caching at scale.</em></li>
                    <li><strong>How would you design a database for an e-commerce product catalog?</strong> <em>Products table (core fields), categories (tree structure with parent_id or ltree), product_attributes (EAV pattern or JSONB for variable attributes), inventory (separate table, strong consistency), pricing (history table for audit trail). Use Elasticsearch for product search. Materialized views for category aggregations.</em></li>
                    <li><strong>What is the difference between OLTP and OLAP databases?</strong> <em>OLTP: transactional, row-oriented, low-latency single-record operations, normalized schema. OLAP: analytical, column-oriented, batch aggregations, star/snowflake schema. OLTP: PostgreSQL, MySQL. OLAP: Snowflake, BigQuery, Redshift, ClickHouse. HTAP (TiDB) bridges both.</em></li>
                    <li><strong>How would you implement a rate limiter using Redis?</strong> <em>Sliding window: ZADD sorted set with timestamp scores, ZRANGEBYSCORE to count, ZREMRANGEBYSCORE to clean. Token bucket: store token count and last refill time. Fixed window: INCR key with TTL. Redis atomic operations prevent race conditions. Lua scripts for complex logic.</em></li>
                    <li><strong>What is event sourcing and how does it relate to databases?</strong> <em>Store every state change as an immutable event rather than current state. Append-only event log. Current state derived by replaying events (or from materialized snapshots). Benefits: full audit trail, temporal queries, event replay. Databases: EventStoreDB, Kafka (as event log), PostgreSQL with append-only tables.</em></li>
                    <li><strong>How do you handle schema migrations in production?</strong> <em>Use migration tools (Flyway, Liquibase, Alembic, Django migrations). Rules: never drop columns in production immediately (deprecate first), add columns as nullable, use background migrations for large tables, online DDL (pg_repack, gh-ost). Blue-green deployment for major schema changes.</em></li>
                    <li><strong>What is connection pooling and why is it important?</strong> <em>Reuse database connections across requests instead of creating new ones. Each PostgreSQL connection costs ~5-10MB memory + fork overhead. Pool (PgBouncer, pgpool, HikariCP) multiplexes many client connections onto fewer DB connections. Essential for serverless/microservices. Transaction-mode pooling most common.</em></li>
                    <li><strong>Design a database for a multi-tenant SaaS application.</strong> <em>Options: shared database, shared schema (tenant_id column on every table -- simplest, best for scale), separate schema per tenant (PostgreSQL schemas -- good isolation), separate database per tenant (strongest isolation, hardest to manage). Row-level security for data isolation. Consider sharding by tenant_id for large tenants.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💻</span>
                <div className="note__content">
                  <strong>Hands-On & Coding (6 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Write a query to find duplicate rows in a table.</strong> <em>SELECT columns, COUNT(*) FROM table GROUP BY columns HAVING COUNT(*) &gt; 1. For identifying specific duplicates: use window function ROW_NUMBER() OVER (PARTITION BY dup_columns ORDER BY id) and delete where row_num &gt; 1.</em></li>
                    <li><strong>Implement pagination: compare OFFSET vs cursor-based.</strong> <em>OFFSET: simple but O(offset + limit) -- scans and discards rows. Cursor-based: WHERE id &gt; last_seen_id ORDER BY id LIMIT n -- consistent O(limit), handles inserts/deletes. Always use cursor-based for large datasets. Encode cursor as opaque token (base64 of last ID).</em></li>
                    <li><strong>Write a query to compute a running total partitioned by category.</strong> <em>SELECT category, date, amount, SUM(amount) OVER (PARTITION BY category ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total FROM transactions. ROWS BETWEEN is key -- RANGE BETWEEN has different behavior with duplicates.</em></li>
                    <li><strong>Implement optimistic locking in SQL.</strong> <em>Add version column. UPDATE table SET data = new_data, version = version + 1 WHERE id = X AND version = expected_version. If zero rows affected, someone else modified the row -- retry. Alternative: use updated_at timestamp. Essential for high-concurrency systems without pessimistic locks.</em></li>
                    <li><strong>Write a recursive CTE to traverse a tree structure.</strong> <em>WITH RECURSIVE tree AS (SELECT id, name, parent_id, 0 AS depth FROM nodes WHERE parent_id IS NULL UNION ALL SELECT n.id, n.name, n.parent_id, t.depth + 1 FROM nodes n JOIN tree t ON n.parent_id = t.id) SELECT * FROM tree ORDER BY depth, name. Add depth limit to prevent infinite loops.</em></li>
                    <li><strong>Design and implement a simple key-value store in SQL.</strong> <em>CREATE TABLE kv_store (key TEXT PRIMARY KEY, value JSONB, version INT DEFAULT 1, created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()). GET: SELECT value FROM kv_store WHERE key = $1. PUT: INSERT ... ON CONFLICT (key) DO UPDATE. DELETE: DELETE FROM kv_store WHERE key = $1. Add TTL with expires_at column and background cleanup.</em></li>
                  </ol>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 16: REFERENCES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="references">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📖</span> References & Further Reading
              </h2>

              <h3>Essential Books</h3>
              <ul>
                <li><strong>"Designing Data-Intensive Applications"</strong> by Martin Kleppmann - The definitive guide to database internals, replication, partitioning, and distributed systems. Essential reading for every backend engineer and system design interviews.</li>
                <li><strong>"Database Internals"</strong> by Alex Petrov - Deep dive into storage engines (B-trees, LSM trees), distributed database protocols (Paxos, Raft, Gossip), and database implementation details.</li>
                <li><strong>"High Performance MySQL"</strong> by Silvia Botros and Jeremy Tinley - Comprehensive guide to MySQL optimization, replication, and scaling.</li>
                <li><strong>"PostgreSQL 14 Internals"</strong> by Egor Rogov - Deep understanding of PostgreSQL MVCC, indexing, query planning, and buffer management.</li>
                <li><strong>"The Art of PostgreSQL"</strong> by Dimitri Fontaine - Practical SQL mastery with advanced PostgreSQL features.</li>
                <li><strong>"SQL Performance Explained"</strong> by Markus Winand - Visual explanation of SQL indexing and query optimization across different databases.</li>
              </ul>

              <h3>Foundational Papers</h3>
              <ul>
                <li><strong>"A Relational Model of Data for Large Shared Data Banks"</strong> (E.F. Codd, 1970) - The paper that started relational databases.</li>
                <li><strong>"Spanner: Google's Globally-Distributed Database"</strong> (Corbett et al., 2012) - How Google achieves global strong consistency with TrueTime.</li>
                <li><strong>"Dynamo: Amazon's Highly Available Key-value Store"</strong> (DeCandia et al., 2007) - Foundation for DynamoDB, Cassandra, and Riak. Introduced consistent hashing, vector clocks, and quorum-based consistency.</li>
                <li><strong>"Bigtable: A Distributed Storage System for Structured Data"</strong> (Chang et al., 2006) - Google's wide-column store that inspired HBase and Cassandra.</li>
                <li><strong>"The Log-Structured Merge-Tree (LSM-Tree)"</strong> (O'Neil et al., 1996) - Foundation for modern write-optimized storage engines (RocksDB, LevelDB).</li>
                <li><strong>"CockroachDB: The Resilient Geo-Distributed SQL Database"</strong> (Taft et al., 2020) - Architecture of CockroachDB, including its use of Raft and hybrid logical clocks.</li>
                <li><strong>"Raft: In Search of an Understandable Consensus Algorithm"</strong> (Ongaro and Ousterhout, 2014) - The consensus algorithm used by CockroachDB, TiDB, etcd, and many distributed databases.</li>
              </ul>

              <h3>Online Resources</h3>
              <ul>
                <li><strong>use-the-index-luke.com</strong> - Markus Winand's visual guide to SQL indexing across all major databases.</li>
                <li><strong>PostgreSQL Documentation</strong> - The gold standard of database documentation. Covers every feature in detail with examples.</li>
                <li><strong>CMU Database Group Courses (Andy Pavlo)</strong> - CMU 15-445 (Database Systems) and 15-721 (Advanced Database Systems) lecture videos and notes.</li>
                <li><strong>Jepsen.io</strong> - Kyle Kingsbury's rigorous testing of distributed database consistency claims. Essential reading before choosing a distributed database.</li>
                <li><strong>pganalyze Blog</strong> - Practical PostgreSQL performance tuning, EXPLAIN plan analysis, and monitoring guides.</li>
                <li><strong>Architecture of Open Source Applications (aosabook.org)</strong> - Chapters on SQLite, PostgreSQL, and other database internals.</li>
              </ul>

              <h3>Tools & Ecosystem</h3>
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
                      <td><strong>Relational Databases</strong></td>
                      <td>PostgreSQL, MySQL, MariaDB, Oracle, SQL Server, SQLite</td>
                    </tr>
                    <tr>
                      <td><strong>NewSQL / Distributed SQL</strong></td>
                      <td>CockroachDB, TiDB, YugabyteDB, Spanner, Vitess, PlanetScale</td>
                    </tr>
                    <tr>
                      <td><strong>Document Databases</strong></td>
                      <td>MongoDB, Couchbase, Firestore, DynamoDB, RavenDB, FerretDB</td>
                    </tr>
                    <tr>
                      <td><strong>Key-Value / Cache</strong></td>
                      <td>Redis, Memcached, etcd, DynamoDB, Valkey, KeyDB</td>
                    </tr>
                    <tr>
                      <td><strong>Column-Family</strong></td>
                      <td>Cassandra, ScyllaDB, HBase, Bigtable, Amazon Keyspaces</td>
                    </tr>
                    <tr>
                      <td><strong>Graph Databases</strong></td>
                      <td>Neo4j, Amazon Neptune, TigerGraph, ArangoDB, JanusGraph</td>
                    </tr>
                    <tr>
                      <td><strong>Time-Series</strong></td>
                      <td>InfluxDB, TimescaleDB, Prometheus, QuestDB, TDengine</td>
                    </tr>
                    <tr>
                      <td><strong>Search Engines</strong></td>
                      <td>Elasticsearch, OpenSearch, Solr, Typesense, Meilisearch</td>
                    </tr>
                    <tr>
                      <td><strong>OLAP / Data Warehouses</strong></td>
                      <td>Snowflake, BigQuery, Redshift, ClickHouse, DuckDB, Databricks</td>
                    </tr>
                    <tr>
                      <td><strong>Connection Poolers</strong></td>
                      <td>PgBouncer, pgpool-II, Odyssey, ProxySQL, HikariCP</td>
                    </tr>
                    <tr>
                      <td><strong>Migration Tools</strong></td>
                      <td>Flyway, Liquibase, Alembic, Atlas, golang-migrate, Prisma Migrate</td>
                    </tr>
                    <tr>
                      <td><strong>Monitoring</strong></td>
                      <td>pganalyze, Datadog Database Monitoring, pg_stat_statements, Percona PMM</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>SQL Mastery:</strong> Practice writing complex queries with JOINs, window functions, CTEs, and subqueries. LeetCode SQL problems and HackerRank SQL challenges are excellent preparation.</li>
                    <li><strong>Understand Trade-offs:</strong> Be able to discuss ACID vs BASE, B-tree vs LSM, CP vs AP, vertical vs horizontal scaling. Every database decision involves trade-offs -- interviewers want to hear your reasoning, not just your answer.</li>
                    <li><strong>Know Your Indexes:</strong> Understand when to add an index, when NOT to, how composite indexes work (leftmost prefix rule), covering indexes, and how to read EXPLAIN plans.</li>
                    <li><strong>Read DDIA:</strong> "Designing Data-Intensive Applications" is the single best resource for database and distributed systems knowledge. Many interview questions come directly from concepts in this book.</li>
                    <li><strong>Practice System Design:</strong> Design schemas for common applications (social network, e-commerce, messaging). Discuss sharding strategies, replication choices, and caching layers.</li>
                    <li><strong>Hands-On Experience:</strong> Set up PostgreSQL locally. Run EXPLAIN ANALYZE on queries. Configure replication. Benchmark with pgbench. Practical experience is more valuable than theory alone.</li>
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

export default DatabaseFundamentals;
