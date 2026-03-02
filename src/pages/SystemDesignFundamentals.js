import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'cap-theorem', label: 'CAP Theorem & PACELC' },
  { id: 'consistency-models', label: 'Consistency Models' },
  { id: 'consensus-algorithms', label: 'Consensus Algorithms' },
  { id: 'replication-strategies', label: 'Replication Strategies' },
  { id: 'partitioning-sharding', label: 'Partitioning & Sharding' },
  { id: 'load-balancing', label: 'Load Balancing' },
  { id: 'caching-strategies', label: 'Caching Strategies' },
  { id: 'cdns', label: 'CDNs & Edge Computing' },
  { id: 'message-queues', label: 'Message Queues & Streaming' },
  { id: 'rate-limiting', label: 'Rate Limiting & Throttling' },
  { id: 'circuit-breakers', label: 'Circuit Breakers & Resilience' },
  { id: 'distributed-transactions', label: 'Distributed Transactions' },
  { id: 'crdts', label: 'CRDTs & Eventual Consistency' },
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

/* ─── CAP Theorem Triangle Diagram ─── */
function CAPTheoremDiagram() {
  const [hoveredBlock, setHoveredBlock] = useState(null);

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">CAP Theorem Triangle</div>
      <svg viewBox="0 0 700 480" style={{ width: '100%', maxWidth: 700 }}>
        <defs>
          <marker id="cap-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Triangle edges */}
        <motion.line x1={350} y1={60} x2={120} y2={380} stroke="#475569" strokeWidth={2}
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} />
        <motion.line x1={350} y1={60} x2={580} y2={380} stroke="#475569" strokeWidth={2}
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }} />
        <motion.line x1={120} y1={380} x2={580} y2={380} stroke="#475569" strokeWidth={2}
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.4 }} viewport={{ once: true }} />

        {/* Consistency vertex */}
        <motion.circle cx={350} cy={55} r={hoveredBlock === 'c' ? 38 : 34}
          fill={hoveredBlock === 'c' ? '#3b82f6' : '#3b82f6aa'}
          stroke={hoveredBlock === 'c' ? '#fff' : '#3b82f6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredBlock('c')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }}
        />
        <text x={350} y={60} textAnchor="middle" fill="#fff" fontSize={15} fontWeight={700}>C</text>

        {/* Availability vertex */}
        <motion.circle cx={115} cy={385} r={hoveredBlock === 'a' ? 38 : 34}
          fill={hoveredBlock === 'a' ? '#10b981' : '#10b981aa'}
          stroke={hoveredBlock === 'a' ? '#fff' : '#10b981'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredBlock('a')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }}
        />
        <text x={115} y={390} textAnchor="middle" fill="#fff" fontSize={15} fontWeight={700}>A</text>

        {/* Partition Tolerance vertex */}
        <motion.circle cx={585} cy={385} r={hoveredBlock === 'p' ? 38 : 34}
          fill={hoveredBlock === 'p' ? '#f59e0b' : '#f59e0baa'}
          stroke={hoveredBlock === 'p' ? '#fff' : '#f59e0b'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredBlock('p')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }}
        />
        <text x={585} y={390} textAnchor="middle" fill="#fff" fontSize={15} fontWeight={700}>P</text>

        {/* Vertex labels */}
        <text x={350} y={15} textAnchor="middle" fill="#93c5fd" fontSize={12} fontWeight={600}>Consistency</text>
        <text x={50} y={420} textAnchor="middle" fill="#6ee7b7" fontSize={12} fontWeight={600}>Availability</text>
        <text x={650} y={420} textAnchor="middle" fill="#fcd34d" fontSize={12} fontWeight={600}>Partition</text>
        <text x={650} y={436} textAnchor="middle" fill="#fcd34d" fontSize={12} fontWeight={600}>Tolerance</text>

        {/* Edge labels - tradeoff regions */}
        <motion.rect x={175} y={185} width={100} height={40} rx={8}
          fill={hoveredBlock === 'cp' ? '#8b5cf6' : '#8b5cf6aa'}
          stroke={hoveredBlock === 'cp' ? '#fff' : '#8b5cf6'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredBlock('cp')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }}
        />
        <text x={225} y={202} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>CP Systems</text>
        <text x={225} y={216} textAnchor="middle" fill="#e2e8f0" fontSize={8}>HBase, MongoDB</text>

        <motion.rect x={420} y={185} width={100} height={40} rx={8}
          fill={hoveredBlock === 'ap' ? '#ef4444' : '#ef4444aa'}
          stroke={hoveredBlock === 'ap' ? '#fff' : '#ef4444'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredBlock('ap')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }}
        />
        <text x={470} y={202} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>AP Systems</text>
        <text x={470} y={216} textAnchor="middle" fill="#e2e8f0" fontSize={8}>Cassandra, DynamoDB</text>

        <motion.rect x={300} y={400} width={100} height={40} rx={8}
          fill={hoveredBlock === 'ca' ? '#06b6d4' : '#06b6d4aa'}
          stroke={hoveredBlock === 'ca' ? '#fff' : '#06b6d4'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredBlock('ca')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.9 }} viewport={{ once: true }}
        />
        <text x={350} y={417} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>CA Systems</text>
        <text x={350} y={431} textAnchor="middle" fill="#e2e8f0" fontSize={8}>PostgreSQL, MySQL</text>

        {/* Center text */}
        <text x={350} y={270} textAnchor="middle" fill="#94a3b8" fontSize={11} fontStyle="italic">Pick Two</text>
        <text x={350} y={288} textAnchor="middle" fill="#64748b" fontSize={9}>(in presence of network partitions,</text>
        <text x={350} y={302} textAnchor="middle" fill="#64748b" fontSize={9}>choose Consistency or Availability)</text>

        {/* PACELC annotation */}
        <motion.rect x={20} y={455} width={660} height={20} rx={4} fill="#1e293b"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1 }} viewport={{ once: true }} />
        <text x={350} y={469} textAnchor="middle" fill="#94a3b8" fontSize={10}>
          PACELC: if Partition, choose A or C; Else, choose Latency or Consistency
        </text>
      </svg>
    </div>
  );
}

/* ─── Consistent Hashing Ring Diagram ─── */
function ConsistentHashingDiagram() {
  const [hoveredBlock, setHoveredBlock] = useState(null);

  const ringCx = 300;
  const ringCy = 220;
  const ringR = 160;

  const nodeAngle = (deg) => {
    const rad = (deg - 90) * (Math.PI / 180);
    return { x: ringCx + ringR * Math.cos(rad), y: ringCy + ringR * Math.sin(rad) };
  };

  const nodes = [
    { id: 'n1', label: 'Node A', angle: 30, color: '#3b82f6' },
    { id: 'n2', label: 'Node B', angle: 120, color: '#10b981' },
    { id: 'n3', label: 'Node C', angle: 210, color: '#f59e0b' },
    { id: 'n4', label: 'Node D', angle: 300, color: '#8b5cf6' },
  ];

  const vnodes = [
    { id: 'vn1a', angle: 60, color: '#3b82f6' },
    { id: 'vn2a', angle: 150, color: '#10b981' },
    { id: 'vn3a', angle: 240, color: '#f59e0b' },
    { id: 'vn4a', angle: 330, color: '#8b5cf6' },
  ];

  const keys = [
    { id: 'k1', label: 'Key1', angle: 45 },
    { id: 'k2', label: 'Key2', angle: 170 },
    { id: 'k3', label: 'Key3', angle: 275 },
  ];

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Consistent Hashing Ring with Virtual Nodes</div>
      <svg viewBox="0 0 600 460" style={{ width: '100%', maxWidth: 600 }}>
        <defs>
          <marker id="hash-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Hash ring */}
        <motion.circle cx={ringCx} cy={ringCy} r={ringR}
          fill="none" stroke="#475569" strokeWidth={3} strokeDasharray="8 4"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.2 }} viewport={{ once: true }}
        />

        {/* Direction arrow on ring */}
        <text x={ringCx} y={ringCy - ringR - 12} textAnchor="middle" fill="#64748b" fontSize={10}>clockwise lookup</text>

        {/* Physical nodes */}
        {nodes.map((node, i) => {
          const pos = nodeAngle(node.angle);
          return (
            <g key={node.id}>
              <motion.circle cx={pos.x} cy={pos.y}
                r={hoveredBlock === node.id ? 20 : 16}
                fill={hoveredBlock === node.id ? node.color : `${node.color}bb`}
                stroke={hoveredBlock === node.id ? '#fff' : node.color}
                strokeWidth={2} cursor="pointer"
                onMouseEnter={() => setHoveredBlock(node.id)} onMouseLeave={() => setHoveredBlock(null)}
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 + i * 0.15 }} viewport={{ once: true }}
              />
              <text x={pos.x} y={pos.y + 4} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={700}>
                {node.label.split(' ')[1]}
              </text>
            </g>
          );
        })}

        {/* Virtual nodes (smaller) */}
        {vnodes.map((vn, i) => {
          const pos = nodeAngle(vn.angle);
          return (
            <g key={vn.id}>
              <motion.circle cx={pos.x} cy={pos.y} r={8}
                fill={`${vn.color}66`} stroke={vn.color} strokeWidth={1.5} strokeDasharray="3 2"
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 + i * 0.1 }} viewport={{ once: true }}
              />
              <text x={pos.x} y={pos.y + 3} textAnchor="middle" fill={vn.color} fontSize={6} fontWeight={600}>V</text>
            </g>
          );
        })}

        {/* Keys */}
        {keys.map((key, i) => {
          const innerR = ringR - 30;
          const innerPos = {
            x: ringCx + innerR * Math.cos((key.angle - 90) * Math.PI / 180),
            y: ringCy + innerR * Math.sin((key.angle - 90) * Math.PI / 180),
          };
          const outerPos = nodeAngle(key.angle);
          return (
            <g key={key.id}>
              <motion.rect x={innerPos.x - 18} y={innerPos.y - 8} width={36} height={16} rx={3}
                fill={hoveredBlock === key.id ? '#ef4444' : '#ef444488'}
                stroke={hoveredBlock === key.id ? '#fff' : '#ef4444'} strokeWidth={1}
                cursor="pointer"
                onMouseEnter={() => setHoveredBlock(key.id)} onMouseLeave={() => setHoveredBlock(null)}
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.1 }} viewport={{ once: true }}
              />
              <text x={innerPos.x} y={innerPos.y + 3} textAnchor="middle" fill="#fff" fontSize={7} fontWeight={600}>{key.label}</text>
              {/* Arrow from key to ring */}
              <line x1={innerPos.x + (outerPos.x - innerPos.x) * 0.4} y1={innerPos.y + (outerPos.y - innerPos.y) * 0.4}
                x2={innerPos.x + (outerPos.x - innerPos.x) * 0.8} y2={innerPos.y + (outerPos.y - innerPos.y) * 0.8}
                stroke="#ef4444" strokeWidth={1} strokeDasharray="3 2" markerEnd="url(#hash-arrow)" />
            </g>
          );
        })}

        {/* Legend */}
        <rect x={20} y={410} width={560} height={40} rx={6} fill="#1e293b" />
        <circle cx={50} cy={430} r={8} fill="#3b82f6" />
        <text x={65} y={434} fill="#94a3b8" fontSize={9}>Physical Node</text>
        <circle cx={170} cy={430} r={5} fill="#3b82f666" stroke="#3b82f6" strokeWidth={1} strokeDasharray="2 1" />
        <text x={182} y={434} fill="#94a3b8" fontSize={9}>Virtual Node</text>
        <rect x={280} y={424} width={20} height={12} rx={2} fill="#ef444488" stroke="#ef4444" strokeWidth={1} />
        <text x={307} y={434} fill="#94a3b8" fontSize={9}>Key (routed clockwise to nearest node)</text>
      </svg>
    </div>
  );
}

/* ─── Raft Consensus Flow Diagram ─── */
function RaftConsensusDiagram() {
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
      <div className="diagram-container__title">Raft Consensus: Leader Election & Log Replication</div>
      <svg viewBox="0 0 760 440" style={{ width: '100%', maxWidth: 760 }}>
        <defs>
          <marker id="raft-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Phase 1: Election */}
        <rect x={10} y={10} width={360} height={200} rx={10} fill="#0f172a" stroke="#334155" strokeWidth={1} />
        <text x={190} y={32} textAnchor="middle" fill="#93c5fd" fontSize={13} fontWeight={700}>Phase 1: Leader Election</text>

        {/* Follower -> Candidate */}
        <motion.rect {...boxStyle('follower', '#64748b')} x={30} y={55} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('follower')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={80} y={79} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Follower</text>

        <motion.rect {...boxStyle('candidate', '#f59e0b')} x={180} y={55} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('candidate')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={230} y={79} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Candidate</text>

        <motion.rect {...boxStyle('leader', '#10b981')} x={180} y={140} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('leader')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={230} y={164} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Leader</text>

        {/* Arrows for election */}
        <line x1={130} y1={75} x2={178} y2={75} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#raft-arrow)" />
        <text x={154} y={67} textAnchor="middle" fill="#94a3b8" fontSize={8}>timeout</text>

        <line x1={230} y1={95} x2={230} y2={138} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#raft-arrow)" />
        <text x={255} y={118} fill="#94a3b8" fontSize={8}>majority</text>
        <text x={255} y={128} fill="#94a3b8" fontSize={8}>votes</text>

        {/* Self-vote arrow */}
        <motion.path d="M 280 60 C 310 40, 340 60, 310 75"
          fill="none" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4 2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.5 }} viewport={{ once: true }} />
        <text x={320} y={48} fill="#f59e0b" fontSize={7}>RequestVote</text>

        {/* Phase 2: Log Replication */}
        <rect x={390} y={10} width={360} height={200} rx={10} fill="#0f172a" stroke="#334155" strokeWidth={1} />
        <text x={570} y={32} textAnchor="middle" fill="#93c5fd" fontSize={13} fontWeight={700}>Phase 2: Log Replication</text>

        {/* Leader in phase 2 */}
        <motion.rect {...boxStyle('leader2', '#10b981')} x={520} y={50} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('leader2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={570} y={74} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Leader</text>

        {/* Followers */}
        <motion.rect {...boxStyle('f1', '#64748b')} x={420} y={130} width={90} height={35}
          onMouseEnter={() => setHoveredBlock('f1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
        <text x={465} y={152} textAnchor="middle" fill="#fff" fontSize={10}>Follower 1</text>

        <motion.rect {...boxStyle('f2', '#64748b')} x={530} y={140} width={90} height={35}
          onMouseEnter={() => setHoveredBlock('f2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.75 }} viewport={{ once: true }} />
        <text x={575} y={162} textAnchor="middle" fill="#fff" fontSize={10}>Follower 2</text>

        <motion.rect {...boxStyle('f3', '#64748b')} x={640} y={130} width={90} height={35}
          onMouseEnter={() => setHoveredBlock('f3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <text x={685} y={152} textAnchor="middle" fill="#fff" fontSize={10}>Follower 3</text>

        {/* AppendEntries arrows */}
        <line x1={545} y1={90} x2={475} y2={128} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#raft-arrow)" />
        <line x1={570} y1={90} x2={575} y2={138} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#raft-arrow)" />
        <line x1={595} y1={90} x2={675} y2={128} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#raft-arrow)" />
        <text x={430} y={112} fill="#10b981" fontSize={8}>AppendEntries</text>

        {/* Log visualization */}
        <rect x={30} y={230} width={700} height={190} rx={10} fill="#0f172a" stroke="#334155" strokeWidth={1} />
        <text x={380} y={252} textAnchor="middle" fill="#93c5fd" fontSize={13} fontWeight={700}>Replicated Log (Commit Process)</text>

        {/* Log entries */}
        {['Term 1: SET x=1', 'Term 1: SET y=2', 'Term 2: DEL z', 'Term 2: SET x=5', 'Term 3: SET w=7'].map((entry, i) => {
          const xPos = 55 + i * 135;
          const committed = i < 3;
          return (
            <g key={`log-${i}`}>
              <motion.rect x={xPos} y={270} width={120} height={32} rx={4}
                fill={committed ? '#10b98133' : '#f59e0b22'}
                stroke={committed ? '#10b981' : '#f59e0b'} strokeWidth={1.5}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }} viewport={{ once: true }}
              />
              <text x={xPos + 60} y={290} textAnchor="middle" fill="#e2e8f0" fontSize={9}>{entry}</text>
              <text x={xPos + 60} y={318} textAnchor="middle" fill={committed ? '#10b981' : '#f59e0b'} fontSize={8} fontWeight={600}>
                {committed ? 'Committed' : 'Uncommitted'}
              </text>
            </g>
          );
        })}

        {/* Commit index arrow */}
        <motion.line x1={388} y1={335} x2={388} y2={355} stroke="#ef4444" strokeWidth={2}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1.4 }} viewport={{ once: true }} />
        <text x={388} y={370} textAnchor="middle" fill="#ef4444" fontSize={9} fontWeight={600}>Commit Index</text>
        <text x={388} y={385} textAnchor="middle" fill="#64748b" fontSize={8}>(majority replicated = committed)</text>

        {/* State machine note */}
        <motion.rect x={50} y={395} width={250} height={18} rx={3} fill="#1e293b"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1.5 }} viewport={{ once: true }} />
        <text x={175} y={408} textAnchor="middle" fill="#94a3b8" fontSize={8}>Committed entries applied to state machine</text>
      </svg>
    </div>
  );
}

/* ─── Sharding Strategies Diagram ─── */
function ShardingStrategiesDiagram() {
  const [hoveredBlock, setHoveredBlock] = useState(null);

  const boxStyle = (id, fill) => ({
    rx: 6,
    fill: hoveredBlock === id ? fill : `${fill}bb`,
    stroke: hoveredBlock === id ? '#fff' : fill,
    strokeWidth: hoveredBlock === id ? 2 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Sharding Strategies: Range vs Hash Partitioning</div>
      <svg viewBox="0 0 740 400" style={{ width: '100%', maxWidth: 740 }}>
        <defs>
          <marker id="shard-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Range-based sharding */}
        <rect x={10} y={10} width={350} height={380} rx={10} fill="#0f172a" stroke="#334155" strokeWidth={1} />
        <text x={185} y={35} textAnchor="middle" fill="#93c5fd" fontSize={14} fontWeight={700}>Range-Based Sharding</text>

        {/* Data source */}
        <motion.rect {...boxStyle('range-src', '#64748b')} x={120} y={50} width={130} height={35}
          onMouseEnter={() => setHoveredBlock('range-src')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={185} y={72} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>User Data (A-Z)</text>

        {/* Range shards */}
        {[
          { id: 'rs1', label: 'A - F', y: 120, color: '#3b82f6' },
          { id: 'rs2', label: 'G - M', y: 175, color: '#10b981' },
          { id: 'rs3', label: 'N - S', y: 230, color: '#f59e0b' },
          { id: 'rs4', label: 'T - Z', y: 285, color: '#8b5cf6' },
        ].map((shard, i) => (
          <g key={shard.id}>
            <motion.rect {...boxStyle(shard.id, shard.color)} x={100} y={shard.y} width={170} height={40}
              onMouseEnter={() => setHoveredBlock(shard.id)} onMouseLeave={() => setHoveredBlock(null)}
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} viewport={{ once: true }} />
            <text x={185} y={shard.y + 24} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Shard {i + 1}: {shard.label}</text>
            <line x1={185} y1={85} x2={185} y2={shard.y} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 2" markerEnd="url(#shard-arrow)" />
          </g>
        ))}

        {/* Hotspot warning */}
        <motion.rect x={30} y={340} width={310} height={40} rx={6} fill="#ef444422" stroke="#ef4444" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <text x={185} y={358} textAnchor="middle" fill="#ef4444" fontSize={9} fontWeight={600}>Risk: Hotspots if data is skewed</text>
        <text x={185} y={372} textAnchor="middle" fill="#f87171" fontSize={8}>(e.g., most users start with S-T)</text>

        {/* Hash-based sharding */}
        <rect x={380} y={10} width={350} height={380} rx={10} fill="#0f172a" stroke="#334155" strokeWidth={1} />
        <text x={555} y={35} textAnchor="middle" fill="#93c5fd" fontSize={14} fontWeight={700}>Hash-Based Sharding</text>

        {/* Data source */}
        <motion.rect {...boxStyle('hash-src', '#64748b')} x={490} y={50} width={130} height={35}
          onMouseEnter={() => setHoveredBlock('hash-src')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={555} y={72} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>User Data (A-Z)</text>

        {/* Hash function */}
        <motion.rect {...boxStyle('hash-fn', '#ef4444')} x={490} y={110} width={130} height={30}
          onMouseEnter={() => setHoveredBlock('hash-fn')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={555} y={129} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>hash(key) % N</text>

        <line x1={555} y1={85} x2={555} y2={108} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#shard-arrow)" />

        {/* Hash shards */}
        {[
          { id: 'hs1', label: 'hash=0', y: 170, color: '#3b82f6' },
          { id: 'hs2', label: 'hash=1', y: 220, color: '#10b981' },
          { id: 'hs3', label: 'hash=2', y: 270, color: '#f59e0b' },
          { id: 'hs4', label: 'hash=3', y: 320, color: '#8b5cf6' },
        ].map((shard, i) => (
          <g key={shard.id}>
            <motion.rect {...boxStyle(shard.id, shard.color)} x={470} y={shard.y} width={170} height={35}
              onMouseEnter={() => setHoveredBlock(shard.id)} onMouseLeave={() => setHoveredBlock(null)}
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }} viewport={{ once: true }} />
            <text x={555} y={shard.y + 22} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Shard {i + 1}: {shard.label}</text>
            <line x1={555} y1={140} x2={555} y2={shard.y} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 2" markerEnd="url(#shard-arrow)" />
          </g>
        ))}

        {/* Advantage note */}
        <motion.rect x={400} y={365} width={310} height={20} rx={4} fill="#10b98122" stroke="#10b981" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1 }} viewport={{ once: true }} />
        <text x={555} y={379} textAnchor="middle" fill="#10b981" fontSize={9} fontWeight={600}>Uniform distribution, but no range queries</text>
      </svg>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */
function SystemDesignFundamentals() {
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
            <h1 className="problem-detail__title">Distributed Systems & System Design Theory</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 85 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Amazon, Netflix, Uber</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud Architecture</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">Reliability</span>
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
                <div className="summary-box__title">Distributed Systems & System Design at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      A comprehensive guide to the foundational theory behind distributed systems and large-scale system design. Covers consistency models, consensus algorithms, replication, partitioning, load balancing, caching, message queues, resilience patterns, distributed transactions, and CRDTs.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      System design interviews at top tech companies require deep understanding of distributed systems theory -- not just knowing the names, but understanding the trade-offs, failure modes, and when to apply each pattern. This guide bridges academic theory with practical engineering decisions.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">
                      Millions of requests per second, petabytes of data, 99.999% availability targets, sub-10ms latency at P99, globally distributed across dozens of data centers, handling network partitions and hardware failures gracefully.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      CAP theorem, PACELC, Paxos, Raft, consistent hashing, leader-follower replication, quorum reads/writes, circuit breakers, Saga pattern, CRDTs, event sourcing, exactly-once delivery, idempotency, backpressure, rate limiting.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide is organized from foundational theorems through practical patterns. Each section includes theory, diagrams, comparison tables, code examples, and interview tips. Use the table of contents to navigate to areas where you need the most preparation. The final section contains 50+ interview questions with detailed answer hints.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: CAP THEOREM & PACELC
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cap-theorem">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔺</span> CAP Theorem & PACELC
              </h2>

              <p>
                The <strong>CAP theorem</strong> (Brewer's theorem, 2000) states that a distributed data store can provide at most two of three guarantees simultaneously: <strong>Consistency</strong> (every read receives the most recent write), <strong>Availability</strong> (every request receives a non-error response), and <strong>Partition Tolerance</strong> (the system continues to operate despite network partitions between nodes).
              </p>
              <p>
                Since network partitions are inevitable in distributed systems, the real choice is between <strong>CP</strong> (consistency + partition tolerance) and <strong>AP</strong> (availability + partition tolerance). CA systems only exist in single-node or non-partitioned environments.
              </p>

              <CAPTheoremDiagram />

              <h3>Understanding the Trade-offs</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Choice</th>
                      <th>During Partition</th>
                      <th>Trade-off</th>
                      <th>Example Systems</th>
                      <th>Use Cases</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>CP</strong></td>
                      <td>Reject writes or reads that cannot be guaranteed consistent</td>
                      <td>Sacrifice availability for consistency</td>
                      <td>HBase, MongoDB (default), Redis Cluster, etcd, ZooKeeper</td>
                      <td>Financial transactions, inventory management, leader election</td>
                    </tr>
                    <tr>
                      <td><strong>AP</strong></td>
                      <td>Accept writes/reads even if nodes are partitioned (may return stale data)</td>
                      <td>Sacrifice consistency for availability</td>
                      <td>Cassandra, DynamoDB, CouchDB, Riak</td>
                      <td>Social media feeds, shopping carts, DNS, session stores</td>
                    </tr>
                    <tr>
                      <td><strong>CA</strong></td>
                      <td>Not applicable (no partition tolerance)</td>
                      <td>Only works without network partitions</td>
                      <td>Single-node PostgreSQL, single-node MySQL</td>
                      <td>Traditional RDBMS on a single server</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>PACELC Extension</h3>
              <p>
                The <strong>PACELC theorem</strong> (Abadi, 2012) extends CAP by addressing the trade-offs that exist even when the system is running normally (no partition). The theorem states: if there is a <strong>P</strong>artition, choose between <strong>A</strong>vailability and <strong>C</strong>onsistency; <strong>E</strong>lse (normal operation), choose between <strong>L</strong>atency and <strong>C</strong>onsistency.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>System</th>
                      <th>During Partition (PA/PC)</th>
                      <th>Normal Operation (EL/EC)</th>
                      <th>Classification</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>DynamoDB</strong></td>
                      <td>PA (choose availability)</td>
                      <td>EL (choose low latency)</td>
                      <td>PA/EL</td>
                    </tr>
                    <tr>
                      <td><strong>Cassandra</strong></td>
                      <td>PA (choose availability)</td>
                      <td>EL (choose low latency)</td>
                      <td>PA/EL</td>
                    </tr>
                    <tr>
                      <td><strong>MongoDB</strong></td>
                      <td>PC (choose consistency)</td>
                      <td>EC (choose consistency)</td>
                      <td>PC/EC</td>
                    </tr>
                    <tr>
                      <td><strong>HBase</strong></td>
                      <td>PC (choose consistency)</td>
                      <td>EC (choose consistency)</td>
                      <td>PC/EC</td>
                    </tr>
                    <tr>
                      <td><strong>Cosmos DB</strong></td>
                      <td>Configurable</td>
                      <td>Configurable (5 consistency levels)</td>
                      <td>Tunable</td>
                    </tr>
                    <tr>
                      <td><strong>CockroachDB</strong></td>
                      <td>PC (choose consistency)</td>
                      <td>EC (choose consistency)</td>
                      <td>PC/EC</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When discussing CAP, emphasize that it is about the <em>behavior during network partitions</em>, not a permanent binary choice. Many modern databases (Cosmos DB, CockroachDB, YugabyteDB) offer tunable consistency levels, allowing you to make the trade-off on a per-query or per-table basis. Also mention PACELC to show deeper understanding.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: CONSISTENCY MODELS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="consistency-models">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔄</span> Consistency Models
              </h2>

              <p>
                Consistency models define the contract between a distributed data store and its clients regarding the ordering and visibility of writes. Stronger consistency models are easier to reason about but typically come at the cost of higher latency and lower availability. Choosing the right consistency model is one of the most important architectural decisions in distributed systems.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Guarantees</th>
                      <th>Performance</th>
                      <th>Use Cases</th>
                      <th>Example Systems</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Linearizable (Strict)</strong></td>
                      <td>Operations appear instantaneous; global total order; real-time guarantee</td>
                      <td>Highest latency; requires coordination across all nodes</td>
                      <td>Leader election, distributed locks, financial ledgers</td>
                      <td>etcd, ZooKeeper, Spanner</td>
                    </tr>
                    <tr>
                      <td><strong>Sequential</strong></td>
                      <td>All processes see same order; may not respect real-time</td>
                      <td>High latency; requires global ordering</td>
                      <td>Replicated state machines, total-order broadcast</td>
                      <td>ZooKeeper (with sync)</td>
                    </tr>
                    <tr>
                      <td><strong>Causal</strong></td>
                      <td>Causally related operations ordered; concurrent operations unordered</td>
                      <td>Moderate latency; tracks causal dependencies</td>
                      <td>Social media (comment after post), collaborative editing</td>
                      <td>MongoDB (causal sessions), COPS</td>
                    </tr>
                    <tr>
                      <td><strong>Read-Your-Writes</strong></td>
                      <td>Client always sees its own writes</td>
                      <td>Low latency with sticky sessions</td>
                      <td>User profile updates, settings changes</td>
                      <td>DynamoDB (with sessions), Cassandra (LOCAL_QUORUM)</td>
                    </tr>
                    <tr>
                      <td><strong>Monotonic Reads</strong></td>
                      <td>Once a value is read, subsequent reads never return older values</td>
                      <td>Low latency; pin to replica or use version vectors</td>
                      <td>Chat applications, notification feeds</td>
                      <td>Cassandra, Riak</td>
                    </tr>
                    <tr>
                      <td><strong>Eventual</strong></td>
                      <td>If no new writes, all replicas converge to same value eventually</td>
                      <td>Lowest latency; no coordination needed</td>
                      <td>DNS, CDN caches, shopping carts, analytics counters</td>
                      <td>DynamoDB, Cassandra (ONE), S3</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Linearizability vs Serializability</h3>
              <p>
                These two concepts are commonly confused but are fundamentally different:
              </p>
              <ul>
                <li><strong>Linearizability</strong> is a <em>recency guarantee</em> on single objects: once a write completes, all subsequent reads see that write. It concerns the real-time ordering of individual operations.</li>
                <li><strong>Serializability</strong> is an <em>isolation guarantee</em> for transactions: transactions appear to execute one at a time in some serial order. It concerns the logical ordering of multi-object transactions.</li>
                <li><strong>Strict serializability</strong> (= linearizable + serializable) provides both guarantees and is the strongest possible consistency model. Google Spanner achieves this using TrueTime.</li>
              </ul>

              <h3>Quorum Reads and Writes</h3>
              <p>
                Quorum-based systems use voting to achieve configurable consistency. With <strong>N</strong> replicas, <strong>W</strong> write acknowledgments, and <strong>R</strong> read replicas:
              </p>
              <div className="code-block">
{`# Quorum formula
# W + R > N  => Strong consistency (guaranteed overlap)
# W + R <= N => Eventual consistency (possible stale reads)

# Common configurations:
# N=3, W=2, R=2  => Strong consistency (2+2 > 3)
# N=3, W=3, R=1  => Strong consistency (3+1 > 3), fast reads, slow writes
# N=3, W=1, R=3  => Strong consistency (1+3 > 3), fast writes, slow reads
# N=3, W=1, R=1  => Eventual consistency (1+1 <= 3), fastest

# Sloppy quorums (Dynamo-style):
# During partition, accept writes on ANY available nodes
# "Hinted handoff" delivers writes to correct nodes later
# Increases availability but weakens consistency guarantee

# Example: DynamoDB-style quorum write
def quorum_write(key, value, replicas, W):
    acks = 0
    for replica in replicas:
        try:
            replica.write(key, value, timestamp=time.now())
            acks += 1
            if acks >= W:
                return "Success"
        except ReplicaUnavailable:
            continue
    return "Failure: insufficient acks"

def quorum_read(key, replicas, R):
    responses = []
    for replica in replicas:
        try:
            responses.append(replica.read(key))
            if len(responses) >= R:
                # Return value with highest timestamp
                return max(responses, key=lambda r: r.timestamp)
        except ReplicaUnavailable:
            continue
    return "Failure: insufficient responses"`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Common Pitfall:</strong> Even with W + R &gt; N, you do not get linearizability if you use sloppy quorums (writes go to nodes outside the designated replica set). Sloppy quorums trade consistency for availability, similar to Dynamo. Also, quorum reads/writes alone do not prevent read-write conflicts for transactions -- you still need consensus or locking for that.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: CONSENSUS ALGORITHMS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="consensus-algorithms">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🤝</span> Consensus Algorithms
              </h2>

              <p>
                Consensus algorithms allow a collection of machines to work as a coherent group that can survive the failure of some members. They ensure that all non-faulty nodes agree on the same values, even in the presence of network delays, partitions, and node crashes. Consensus is the foundation of replicated state machines, distributed databases, and coordination services.
              </p>

              <RaftConsensusDiagram />

              <h3>Algorithm Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Year</th>
                      <th>Approach</th>
                      <th>Leader</th>
                      <th>Fault Tolerance</th>
                      <th>Used By</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Paxos</strong></td>
                      <td>1989</td>
                      <td>Proposer-Acceptor-Learner; two-phase protocol</td>
                      <td>Optional (Multi-Paxos uses stable leader)</td>
                      <td>{'< N/2 failures'}</td>
                      <td>Google Chubby, Spanner, Megastore</td>
                    </tr>
                    <tr>
                      <td><strong>Raft</strong></td>
                      <td>2014</td>
                      <td>Leader-based; log replication; term-based election</td>
                      <td>Required (strong leader)</td>
                      <td>{'< N/2 failures'}</td>
                      <td>etcd, Consul, CockroachDB, TiKV</td>
                    </tr>
                    <tr>
                      <td><strong>ZAB</strong></td>
                      <td>2008</td>
                      <td>Leader-based; atomic broadcast; epoch-based</td>
                      <td>Required</td>
                      <td>{'< N/2 failures'}</td>
                      <td>Apache ZooKeeper</td>
                    </tr>
                    <tr>
                      <td><strong>Viewstamped Replication</strong></td>
                      <td>1988</td>
                      <td>View-based; leader (primary) election</td>
                      <td>Required</td>
                      <td>{'< N/2 failures'}</td>
                      <td>Academic; influenced Raft</td>
                    </tr>
                    <tr>
                      <td><strong>PBFT</strong></td>
                      <td>1999</td>
                      <td>Three-phase protocol for Byzantine faults</td>
                      <td>Rotating</td>
                      <td>{'< N/3 Byzantine faults'}</td>
                      <td>Blockchain systems, Hyperledger</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Raft in Detail</h3>
              <p>
                Raft decomposes consensus into three sub-problems: <strong>leader election</strong>, <strong>log replication</strong>, and <strong>safety</strong>. Each server is in one of three states: Follower, Candidate, or Leader.
              </p>
              <ol>
                <li><strong>Leader Election:</strong> When a follower does not receive a heartbeat within the election timeout, it becomes a candidate, increments the term number, votes for itself, and requests votes from other nodes. A candidate becomes leader if it receives votes from a majority.</li>
                <li><strong>Log Replication:</strong> The leader receives client requests, appends them as entries to its log, and sends AppendEntries RPCs to followers. Once a majority of followers acknowledge an entry, it is committed.</li>
                <li><strong>Safety:</strong> Raft guarantees that committed entries are durable and will eventually be applied by all servers. The election restriction ensures that only candidates with all committed entries can win elections.</li>
              </ol>

              <div className="code-block">
{`# Raft simplified pseudocode

class RaftNode:
    def __init__(self, node_id, peers):
        self.state = 'follower'
        self.current_term = 0
        self.voted_for = None
        self.log = []
        self.commit_index = 0
        self.peers = peers
        self.id = node_id

    def on_election_timeout(self):
        """Follower hasn't heard from leader - start election"""
        self.state = 'candidate'
        self.current_term += 1
        self.voted_for = self.id
        votes = 1  # Vote for self

        for peer in self.peers:
            response = peer.request_vote(
                term=self.current_term,
                candidate_id=self.id,
                last_log_index=len(self.log) - 1,
                last_log_term=self.log[-1].term if self.log else 0
            )
            if response.vote_granted:
                votes += 1

        if votes > len(self.peers) // 2:
            self.state = 'leader'
            self.send_heartbeats()  # Establish authority

    def append_entries(self, command):
        """Leader receives client request"""
        assert self.state == 'leader'
        entry = LogEntry(term=self.current_term, command=command)
        self.log.append(entry)

        # Replicate to followers
        acks = 1  # Self
        for peer in self.peers:
            if peer.replicate(entry):
                acks += 1

        # Commit if majority acknowledged
        if acks > len(self.peers) // 2:
            self.commit_index = len(self.log) - 1
            self.apply_to_state_machine(entry)`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Paxos vs Raft:</strong> Paxos and Raft are equivalent in terms of safety and fault tolerance (both require majority quorum). The key difference is that Raft was designed for understandability -- it uses a strong leader, sequential log entries, and simpler reconfiguration. Paxos allows more flexibility (leaderless operation, out-of-order commits) but is notoriously complex to implement correctly. In practice, most new systems choose Raft.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: REPLICATION STRATEGIES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="replication-strategies">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📦</span> Replication Strategies
              </h2>

              <p>
                Replication is the process of maintaining copies of data on multiple machines to provide redundancy, increase read throughput, and reduce latency by placing data geographically closer to users. The three main replication topologies are leader-follower, multi-leader, and leaderless.
              </p>

              <h3>Leader-Follower (Primary-Secondary)</h3>
              <p>
                One designated leader handles all writes. Followers replicate the leader's log and serve read queries. This is the most common replication topology.
              </p>
              <ul>
                <li><strong>Synchronous replication:</strong> Leader waits for follower ACK before confirming write. Guarantees follower is up-to-date, but increases write latency and reduces availability (one slow follower blocks writes).</li>
                <li><strong>Asynchronous replication:</strong> Leader confirms write immediately, replicates in background. Low write latency, but followers may lag. Data loss possible if leader fails before replication.</li>
                <li><strong>Semi-synchronous:</strong> One follower is synchronous (for durability), rest are asynchronous. Common compromise. Used by MySQL with semi-sync replication.</li>
              </ul>

              <h3>Multi-Leader (Active-Active)</h3>
              <p>
                Multiple nodes accept writes simultaneously. Used for multi-datacenter deployments where each datacenter has its own leader. The main challenge is <strong>write conflict resolution</strong>.
              </p>
              <ul>
                <li><strong>Conflict resolution strategies:</strong> Last-writer-wins (LWW) using timestamps, merge/CRDT-based resolution, application-level resolution, conflict-free replicated data types</li>
                <li><strong>Use cases:</strong> Multi-datacenter writes, collaborative editing (Google Docs), offline-capable applications</li>
                <li><strong>Challenges:</strong> Write conflicts, conflict detection is hard with async replication, auto-increment IDs collide</li>
              </ul>

              <h3>Leaderless (Dynamo-Style)</h3>
              <p>
                All replicas accept reads and writes directly. Uses quorum-based consistency (W + R &gt; N). Made popular by Amazon's Dynamo paper (2007) and used in Cassandra, Riak, and DynamoDB.
              </p>
              <ul>
                <li><strong>Anti-entropy:</strong> Background process compares replicas and repairs inconsistencies using Merkle trees</li>
                <li><strong>Read repair:</strong> When a read detects stale data on a replica, it writes the newer value back</li>
                <li><strong>Hinted handoff:</strong> If a replica is down during a write, another node temporarily stores the write and forwards it when the replica recovers</li>
              </ul>

              <BarChart
                title="Replication Latency Comparison (P99, milliseconds)"
                maxValue={250}
                unit="ms"
                data={[
                  { label: 'Sync (same region)', value: 5, color: '#10b981' },
                  { label: 'Semi-sync (same AZ)', value: 12, color: '#3b82f6' },
                  { label: 'Async (same region)', value: 2, color: '#10b981' },
                  { label: 'Sync (cross-region)', value: 120, color: '#f59e0b' },
                  { label: 'Async (cross-region)', value: 45, color: '#3b82f6' },
                  { label: 'Multi-leader (cross-DC)', value: 80, color: '#8b5cf6' },
                  { label: 'Leaderless quorum (W=2)', value: 8, color: '#10b981' },
                ]}
              />

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Design Decision Framework:</strong> Choose <strong>leader-follower</strong> for simple read-scaling with strong consistency needs. Choose <strong>multi-leader</strong> when you need writes in multiple datacenters with low latency. Choose <strong>leaderless</strong> when you need high write availability and can tolerate eventual consistency. For most OLTP workloads, leader-follower with async replication is the default starting point.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: PARTITIONING & SHARDING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="partitioning-sharding">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔀</span> Partitioning & Sharding
              </h2>

              <p>
                Partitioning (sharding) divides a large dataset across multiple nodes so that each node stores only a subset of the data. This is essential when a single machine cannot store or process the entire dataset. The goal is to spread data and query load evenly while minimizing cross-partition queries.
              </p>

              <ShardingStrategiesDiagram />

              <h3>Sharding Strategies Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>How It Works</th>
                      <th>Pros</th>
                      <th>Cons</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Range Partitioning</strong></td>
                      <td>Assign contiguous ranges of keys to each partition</td>
                      <td>Efficient range queries; data locality</td>
                      <td>Hotspots if access is skewed; uneven distribution</td>
                      <td>Time-series data, alphabetical lookups, sequential scans</td>
                    </tr>
                    <tr>
                      <td><strong>Hash Partitioning</strong></td>
                      <td>Apply hash function to key, assign to partition based on hash value</td>
                      <td>Uniform distribution; no hotspots</td>
                      <td>No efficient range queries; all range scans become scatter-gather</td>
                      <td>Key-value stores, user data by ID, session stores</td>
                    </tr>
                    <tr>
                      <td><strong>Consistent Hashing</strong></td>
                      <td>Hash keys and nodes onto a ring; key goes to next clockwise node</td>
                      <td>Minimal redistribution when adding/removing nodes</td>
                      <td>More complex; still no range queries</td>
                      <td>Dynamo-style systems, CDNs, distributed caches</td>
                    </tr>
                    <tr>
                      <td><strong>Directory-Based</strong></td>
                      <td>Lookup service maps each key to its partition</td>
                      <td>Maximum flexibility; supports any mapping</td>
                      <td>Directory is a bottleneck and single point of failure</td>
                      <td>Complex sharding logic, migration-heavy workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Geo Partitioning</strong></td>
                      <td>Partition by geographic region</td>
                      <td>Data locality for users; compliance (data residency)</td>
                      <td>Cross-region queries are expensive; uneven load</td>
                      <td>Global applications with data sovereignty requirements</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <ConsistentHashingDiagram />

              <h3>Consistent Hashing Deep Dive</h3>
              <div className="code-block">
{`# Consistent Hashing implementation
import hashlib
from bisect import bisect_right

class ConsistentHash:
    def __init__(self, nodes=None, virtual_nodes=150):
        self.virtual_nodes = virtual_nodes
        self.ring = {}       # hash -> node
        self.sorted_keys = []  # sorted hash positions

        if nodes:
            for node in nodes:
                self.add_node(node)

    def _hash(self, key):
        """Generate hash position on the ring"""
        return int(hashlib.md5(key.encode()).hexdigest(), 16) % (2**32)

    def add_node(self, node):
        """Add a node with virtual nodes for better distribution"""
        for i in range(self.virtual_nodes):
            virtual_key = f"{node}:vn{i}"
            h = self._hash(virtual_key)
            self.ring[h] = node
            self.sorted_keys.append(h)
        self.sorted_keys.sort()

    def remove_node(self, node):
        """Remove a node - only 1/N keys need reassignment"""
        for i in range(self.virtual_nodes):
            virtual_key = f"{node}:vn{i}"
            h = self._hash(virtual_key)
            del self.ring[h]
            self.sorted_keys.remove(h)

    def get_node(self, key):
        """Find which node a key belongs to"""
        if not self.ring:
            return None
        h = self._hash(key)
        idx = bisect_right(self.sorted_keys, h)
        if idx == len(self.sorted_keys):
            idx = 0  # Wrap around the ring
        return self.ring[self.sorted_keys[idx]]

# Usage
ch = ConsistentHash(['node-A', 'node-B', 'node-C'])
print(ch.get_node('user:123'))   # -> node-B
print(ch.get_node('order:456'))  # -> node-A
ch.add_node('node-D')  # Only ~1/N keys redistributed`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Virtual Nodes:</strong> Without virtual nodes, nodes with different capacities or hash positions can end up with very uneven key distribution. Virtual nodes (vnodes) assign multiple positions on the ring to each physical node (typically 100-200). This provides better load balancing and smoother rebalancing when nodes are added or removed. Cassandra uses vnodes by default (num_tokens=256).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: LOAD BALANCING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="load-balancing">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚖️</span> Load Balancing
              </h2>

              <p>
                Load balancers distribute incoming traffic across multiple backend servers to ensure no single server is overwhelmed. They improve throughput, reduce latency, and increase fault tolerance.
              </p>

              <h3>L4 vs L7 Load Balancing</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>L4 (Transport Layer)</th>
                      <th>L7 (Application Layer)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Operates On</strong></td>
                      <td>TCP/UDP packets (IP + port)</td>
                      <td>HTTP/HTTPS requests (headers, URL, cookies)</td>
                    </tr>
                    <tr>
                      <td><strong>Routing Logic</strong></td>
                      <td>Based on IP, port, protocol</td>
                      <td>Based on URL path, headers, cookies, request body</td>
                    </tr>
                    <tr>
                      <td><strong>Performance</strong></td>
                      <td>Very fast; minimal processing per packet</td>
                      <td>Slower; must parse HTTP protocol</td>
                    </tr>
                    <tr>
                      <td><strong>SSL Termination</strong></td>
                      <td>Pass-through (no decryption)</td>
                      <td>Terminates SSL, can inspect content</td>
                    </tr>
                    <tr>
                      <td><strong>Content Routing</strong></td>
                      <td>Not possible</td>
                      <td>/api/* to backend A, /static/* to CDN</td>
                    </tr>
                    <tr>
                      <td><strong>Examples</strong></td>
                      <td>AWS NLB, HAProxy (TCP mode), IPVS</td>
                      <td>AWS ALB, NGINX, HAProxy (HTTP mode), Envoy</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Load Balancing Algorithms</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>How It Works</th>
                      <th>Pros</th>
                      <th>Cons</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Round Robin</strong></td>
                      <td>Rotate through servers sequentially</td>
                      <td>Simple, stateless, fair with homogeneous servers</td>
                      <td>Ignores server load and capacity</td>
                      <td>Homogeneous servers, stateless services</td>
                    </tr>
                    <tr>
                      <td><strong>Weighted Round Robin</strong></td>
                      <td>Round robin with capacity-proportional weights</td>
                      <td>Accounts for heterogeneous capacities</td>
                      <td>Weights must be configured manually</td>
                      <td>Mixed server sizes, gradual rollouts</td>
                    </tr>
                    <tr>
                      <td><strong>Least Connections</strong></td>
                      <td>Route to server with fewest active connections</td>
                      <td>Adapts to varying request durations</td>
                      <td>Requires tracking connection state</td>
                      <td>Long-lived connections, WebSockets</td>
                    </tr>
                    <tr>
                      <td><strong>Consistent Hashing</strong></td>
                      <td>Hash key onto ring, route to nearest node</td>
                      <td>Minimal disruption when nodes change</td>
                      <td>More complex implementation</td>
                      <td>Distributed caches, CDNs, stateful services</td>
                    </tr>
                    <tr>
                      <td><strong>Power of Two Choices</strong></td>
                      <td>Pick 2 random servers, route to less loaded one</td>
                      <td>Near-optimal with minimal state</td>
                      <td>Slightly more complex than random</td>
                      <td>Modern large-scale LBs (Envoy, Maglev)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Load balancer implementations

class RoundRobinLB:
    def __init__(self, servers):
        self.servers = servers
        self.index = 0

    def get_server(self):
        server = self.servers[self.index % len(self.servers)]
        self.index += 1
        return server

class LeastConnectionsLB:
    def __init__(self, servers):
        self.connections = {s: 0 for s in servers}

    def get_server(self):
        return min(self.connections, key=self.connections.get)

    def on_request_start(self, server):
        self.connections[server] += 1

    def on_request_end(self, server):
        self.connections[server] -= 1

import random

class PowerOfTwoChoicesLB:
    """Near-optimal with minimal state tracking"""
    def __init__(self, servers):
        self.servers = servers
        self.connections = {s: 0 for s in servers}

    def get_server(self):
        a, b = random.sample(self.servers, 2)
        return a if self.connections[a] <= self.connections[b] else b`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> The "Power of Two Choices" algorithm is surprisingly effective. By picking two random servers and choosing the less loaded one, it reduces max load from O(log n / log log n) to O(log log n). It is used by Envoy proxy and Google Maglev.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: CACHING STRATEGIES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="caching-strategies">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚡</span> Caching Strategies
              </h2>

              <p>
                Caching stores copies of frequently accessed data in a faster storage layer to reduce latency, database load, and network bandwidth. The choice of caching strategy depends on the read/write ratio, consistency requirements, and data access patterns.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>Read Path</th>
                      <th>Write Path</th>
                      <th>Consistency</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Cache-Aside</strong></td>
                      <td>App checks cache; on miss reads DB and populates cache</td>
                      <td>App writes to DB; cache invalidated or TTL expires</td>
                      <td>Eventual (stale until TTL)</td>
                      <td>General purpose; read-heavy workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Read-Through</strong></td>
                      <td>Cache auto-loads from DB on miss</td>
                      <td>Same as cache-aside write path</td>
                      <td>Eventual</td>
                      <td>Simplifies application code</td>
                    </tr>
                    <tr>
                      <td><strong>Write-Through</strong></td>
                      <td>Always read from cache</td>
                      <td>Write to cache AND DB synchronously</td>
                      <td>Strong (cache always current)</td>
                      <td>Read-heavy with strict consistency</td>
                    </tr>
                    <tr>
                      <td><strong>Write-Back</strong></td>
                      <td>Always read from cache</td>
                      <td>Write to cache only; async flush to DB</td>
                      <td>Eventual (cache ahead of DB)</td>
                      <td>Write-heavy; can tolerate data loss</td>
                    </tr>
                    <tr>
                      <td><strong>Write-Around</strong></td>
                      <td>App checks cache; on miss reads DB</td>
                      <td>Write to DB only; skip cache</td>
                      <td>Eventual</td>
                      <td>Data written once, rarely read immediately</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Cache Eviction Policies</h3>
              <ul>
                <li><strong>LRU (Least Recently Used):</strong> Evict entry not accessed for the longest time. Most common. O(1) with hash map + doubly linked list.</li>
                <li><strong>LFU (Least Frequently Used):</strong> Evict entry with fewest accesses. Better for stable patterns.</li>
                <li><strong>TTL (Time to Live):</strong> Entries expire after a fixed time. Simple but may evict hot data.</li>
                <li><strong>W-TinyLFU:</strong> Admission filter + SLRU eviction. Used by Caffeine (Java). Near-optimal hit rates.</li>
              </ul>

              <div className="code-block">
{`# Cache-Aside pattern (most common)
def get_user(user_id):
    # 1. Check cache
    cached = cache.get(f"user:{user_id}")
    if cached:
        return cached

    # 2. Cache miss - read from DB
    user = db.query("SELECT * FROM users WHERE id = ?", user_id)

    # 3. Populate cache with TTL
    cache.set(f"user:{user_id}", user, ttl=300)  # 5 min TTL
    return user

def update_user(user_id, data):
    # 1. Update DB
    db.execute("UPDATE users SET ... WHERE id = ?", data, user_id)

    # 2. Invalidate cache (NOT update - avoids race conditions)
    cache.delete(f"user:{user_id}")
    # Next read will populate cache with fresh data

# Write-Back pattern (async flush)
def update_counter_write_back(counter_id, increment):
    # 1. Update cache only (fast)
    cache.incr(f"counter:{counter_id}", increment)
    # 2. Background worker flushes to DB periodically
    dirty_queue.add(counter_id)`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Cache Stampede:</strong> When a popular cache entry expires, many concurrent requests may hit the database simultaneously. Solutions: (1) <strong>Locking</strong> -- only one request fetches from DB. (2) <strong>Probabilistic early expiry</strong> -- refresh before TTL. (3) <strong>Stale-while-revalidate</strong> -- serve stale while refreshing. (4) <strong>External refresh</strong> -- background job refreshes hot keys.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: CDNs & EDGE COMPUTING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cdns">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🌍</span> CDNs & Edge Computing
              </h2>

              <p>
                A <strong>Content Delivery Network</strong> is a geographically distributed network of proxy servers that cache content closer to end users. CDNs reduce latency, decrease load on origin servers, and improve availability through redundancy.
              </p>

              <h3>Push vs Pull CDN</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Push CDN</th>
                      <th>Pull CDN</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Content Upload</strong></td>
                      <td>Origin proactively pushes content to CDN nodes</td>
                      <td>CDN lazily fetches from origin on first request</td>
                    </tr>
                    <tr>
                      <td><strong>Cache Freshness</strong></td>
                      <td>Always fresh (explicitly pushed)</td>
                      <td>May serve stale until TTL expires</td>
                    </tr>
                    <tr>
                      <td><strong>Origin Load</strong></td>
                      <td>Low after initial push</td>
                      <td>Spiky on cache misses</td>
                    </tr>
                    <tr>
                      <td><strong>Storage Cost</strong></td>
                      <td>Higher (all content on all nodes)</td>
                      <td>Lower (only caches requested content)</td>
                    </tr>
                    <tr>
                      <td><strong>Best For</strong></td>
                      <td>Static assets with predictable access</td>
                      <td>Large catalogs, unpredictable access patterns</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Edge Computing</h3>
              <p>
                Edge computing extends CDNs beyond static caching. Edge nodes can execute application logic, run serverless functions, and make intelligent routing decisions closer to the user.
              </p>
              <ul>
                <li><strong>Cloudflare Workers:</strong> V8 isolates at 300+ PoPs. Sub-millisecond cold starts. JS/WASM at the edge.</li>
                <li><strong>AWS Lambda@Edge:</strong> Run code at CloudFront edge locations. Modify requests/responses in flight.</li>
                <li><strong>Vercel Edge Functions:</strong> Deploy serverless functions globally. A/B testing, geolocation routing.</li>
                <li><strong>Fastly Compute:</strong> WASM-based edge compute with sub-millisecond cold starts.</li>
              </ul>

              <h3>CDN Cache Invalidation</h3>
              <ul>
                <li><strong>TTL-based:</strong> Content expires after set time. Simple but may serve stale content.</li>
                <li><strong>Purge API:</strong> Explicitly invalidate specific URLs via CDN API.</li>
                <li><strong>Cache tags / Surrogate keys:</strong> Tag content and purge by tag. Most flexible approach.</li>
                <li><strong>Versioned URLs:</strong> Include content hash in URL (/app.abc123.js). Best practice for static assets.</li>
                <li><strong>Stale-While-Revalidate:</strong> Serve stale content while fetching fresh content in background.</li>
              </ul>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When discussing CDNs, mention (1) cache hit ratio as the key metric, (2) cache warming for new deployments, (3) origin shield pattern to reduce origin load, and (4) how to handle personalized content at the edge (edge-side includes, fragment caching).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: MESSAGE QUEUES & EVENT STREAMING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="message-queues">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📨</span> Message Queues & Event Streaming
              </h2>

              <p>
                Message queues and event streaming platforms decouple producers from consumers, enable asynchronous processing, and provide buffering during traffic spikes. They are foundational to microservice architectures and event-driven systems.
              </p>

              <h3>Platform Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Kafka</th>
                      <th>RabbitMQ</th>
                      <th>SQS</th>
                      <th>Pulsar</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Type</strong></td>
                      <td>Distributed event log</td>
                      <td>Message broker (AMQP)</td>
                      <td>Managed message queue</td>
                      <td>Distributed event log</td>
                    </tr>
                    <tr>
                      <td><strong>Throughput</strong></td>
                      <td>Millions/sec per cluster</td>
                      <td>~50K-100K/sec per node</td>
                      <td>~3K/sec per queue (standard)</td>
                      <td>Millions/sec per cluster</td>
                    </tr>
                    <tr>
                      <td><strong>Ordering</strong></td>
                      <td>Per-partition ordering</td>
                      <td>Per-queue FIFO</td>
                      <td>Best-effort (FIFO queues available)</td>
                      <td>Per-partition ordering</td>
                    </tr>
                    <tr>
                      <td><strong>Delivery</strong></td>
                      <td>At-least-once (exactly-once with transactions)</td>
                      <td>At-most-once or at-least-once</td>
                      <td>At-least-once</td>
                      <td>At-least-once (effectively-once with dedup)</td>
                    </tr>
                    <tr>
                      <td><strong>Retention</strong></td>
                      <td>Configurable (hours to forever)</td>
                      <td>Until consumed or TTL</td>
                      <td>Up to 14 days</td>
                      <td>Configurable (tiered storage)</td>
                    </tr>
                    <tr>
                      <td><strong>Replay</strong></td>
                      <td>Yes (seek to any offset)</td>
                      <td>No (deleted after ack)</td>
                      <td>No (DLQ for failed messages)</td>
                      <td>Yes (seek to any position)</td>
                    </tr>
                    <tr>
                      <td><strong>Best For</strong></td>
                      <td>Event sourcing, CDC, real-time pipelines</td>
                      <td>Task queues, RPC, complex routing</td>
                      <td>Simple async, serverless</td>
                      <td>Multi-tenant streaming, geo-replication</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Message Throughput Comparison (thousands of messages/sec)"
                maxValue={2000}
                unit="K"
                data={[
                  { label: 'Kafka', value: 2000, color: '#3b82f6' },
                  { label: 'Pulsar', value: 1800, color: '#8b5cf6' },
                  { label: 'Redpanda', value: 1500, color: '#ef4444' },
                  { label: 'NATS JetStream', value: 500, color: '#10b981' },
                  { label: 'RabbitMQ', value: 100, color: '#f59e0b' },
                  { label: 'SQS (standard)', value: 60, color: '#06b6d4' },
                  { label: 'SQS (FIFO)', value: 3, color: '#64748b' },
                ]}
              />

              <h3>Pub/Sub Patterns</h3>
              <ul>
                <li><strong>Fan-out:</strong> One message sent to multiple consumers. Each consumer gets a copy. Use for notifications, event distribution.</li>
                <li><strong>Competing Consumers:</strong> Multiple consumers compete for messages from one queue. Use for task distribution and horizontal scaling.</li>
                <li><strong>Dead Letter Queue (DLQ):</strong> Failed messages moved to separate queue after N retries. Prevents poison messages from blocking processing.</li>
              </ul>

              <div className="code-block">
{`# Kafka producer/consumer in Python
from confluent_kafka import Producer, Consumer, KafkaError
import json

# Producer
producer = Producer({
    'bootstrap.servers': 'kafka:9092',
    'acks': 'all',              # Wait for all replicas
    'enable.idempotence': True,  # Exactly-once per partition
    'retries': 3,
})

def produce_event(topic, key, value):
    producer.produce(
        topic=topic,
        key=key.encode('utf-8'),
        value=json.dumps(value).encode('utf-8'),
    )
    producer.flush()

# Consumer with manual offset commit
consumer = Consumer({
    'bootstrap.servers': 'kafka:9092',
    'group.id': 'order-processing',
    'auto.offset.reset': 'earliest',
    'enable.auto.commit': False
})

consumer.subscribe(['orders'])

while True:
    msg = consumer.poll(timeout=1.0)
    if msg is None:
        continue
    if msg.error():
        if msg.error().code() == KafkaError._PARTITION_EOF:
            continue
        raise Exception(msg.error())

    order = json.loads(msg.value().decode('utf-8'))
    process_order(order)
    consumer.commit(message=msg)  # Commit after processing`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Exactly-Once Delivery:</strong> True exactly-once delivery is impossible in distributed systems (Two Generals Problem). What systems achieve is <strong>effectively-once processing</strong> through idempotency. Kafka does this with idempotent producers (per-partition dedup) + transactional writes + consumer offset commits. The consumer side must also be idempotent (e.g., using deduplication keys or upserts).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: RATE LIMITING & THROTTLING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="rate-limiting">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🚦</span> Rate Limiting & Throttling
              </h2>

              <p>
                Rate limiting controls the number of requests a client can make in a given time window. It protects services from abuse, prevents resource exhaustion, ensures fair usage, and helps maintain SLAs.
              </p>

              <h3>Rate Limiting Algorithms</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>How It Works</th>
                      <th>Pros</th>
                      <th>Cons</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Token Bucket</strong></td>
                      <td>Tokens added at fixed rate. Request consumes token. Empty = rejected.</td>
                      <td>Allows bursts; smooth average rate</td>
                      <td>May allow too many burst requests</td>
                    </tr>
                    <tr>
                      <td><strong>Leaky Bucket</strong></td>
                      <td>Requests queue; processed at fixed rate. Overflow rejected.</td>
                      <td>Strict output rate; smooths bursts</td>
                      <td>No burst allowed; may add latency</td>
                    </tr>
                    <tr>
                      <td><strong>Fixed Window</strong></td>
                      <td>Count requests per fixed time window. Reset at boundary.</td>
                      <td>Simple, low memory</td>
                      <td>Burst at boundary (2x allowed rate)</td>
                    </tr>
                    <tr>
                      <td><strong>Sliding Window Log</strong></td>
                      <td>Store each request timestamp. Count within sliding window.</td>
                      <td>Precise; no boundary burst</td>
                      <td>High memory (stores all timestamps)</td>
                    </tr>
                    <tr>
                      <td><strong>Sliding Window Counter</strong></td>
                      <td>Combine fixed windows with weighted overlap estimate.</td>
                      <td>Low memory; good accuracy</td>
                      <td>Approximate (not exact)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Token Bucket implementation
import time
import threading

class TokenBucket:
    def __init__(self, rate, capacity):
        self.rate = rate          # tokens per second
        self.capacity = capacity  # max burst size
        self.tokens = capacity
        self.last_refill = time.monotonic()
        self.lock = threading.Lock()

    def allow_request(self, tokens=1):
        with self.lock:
            now = time.monotonic()
            elapsed = now - self.last_refill
            self.tokens = min(
                self.capacity,
                self.tokens + elapsed * self.rate
            )
            self.last_refill = now

            if self.tokens >= tokens:
                self.tokens -= tokens
                return True
            return False

# Sliding Window Counter (Redis-based)
import redis

class SlidingWindowRateLimiter:
    def __init__(self, redis_client, window_size=60, max_requests=100):
        self.redis = redis_client
        self.window_size = window_size
        self.max_requests = max_requests

    def allow_request(self, client_id):
        now = time.time()
        window_start = now - self.window_size
        key = f"rate_limit:{client_id}"

        pipe = self.redis.pipeline()
        pipe.zremrangebyscore(key, 0, window_start)
        pipe.zcard(key)
        pipe.zadd(key, {str(now): now})
        pipe.expire(key, self.window_size)

        results = pipe.execute()
        request_count = results[1]
        return request_count < self.max_requests

# Usage
bucket = TokenBucket(rate=10, capacity=20)
if bucket.allow_request():
    process_request()
else:
    return_429_too_many_requests()`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Distributed Rate Limiting:</strong> When rate limiting across multiple API gateway instances, use a shared state store (Redis). Options: (1) Centralized Redis with Lua scripts for atomicity. (2) Local counters with periodic sync (approximate but lower latency). Most production systems use sliding window counters in Redis.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: CIRCUIT BREAKERS & RESILIENCE
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="circuit-breakers">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🛡️</span> Circuit Breakers & Resilience
              </h2>

              <p>
                In a microservice architecture, a failure in one service can cascade to dependent services. Resilience patterns prevent this by isolating failures, managing timeouts, and providing graceful degradation.
              </p>

              <h3>Circuit Breaker Pattern</h3>
              <p>
                Inspired by electrical circuit breakers, this pattern has three states:
              </p>
              <ul>
                <li><strong>Closed (normal):</strong> Requests pass through. Failures counted. Trips to Open if threshold exceeded.</li>
                <li><strong>Open (blocked):</strong> Requests fail immediately without calling downstream. After timeout, transitions to Half-Open.</li>
                <li><strong>Half-Open (testing):</strong> Limited test requests allowed. Success closes circuit; failure re-opens it.</li>
              </ul>

              <div className="code-block">
{`# Circuit Breaker implementation
import time
from enum import Enum

class CircuitState(Enum):
    CLOSED = "closed"
    OPEN = "open"
    HALF_OPEN = "half_open"

class CircuitBreaker:
    def __init__(self, failure_threshold=5, recovery_timeout=30,
                 half_open_max_calls=3):
        self.state = CircuitState.CLOSED
        self.failure_count = 0
        self.success_count = 0
        self.failure_threshold = failure_threshold
        self.recovery_timeout = recovery_timeout
        self.half_open_max_calls = half_open_max_calls
        self.last_failure_time = None
        self.half_open_calls = 0

    def call(self, func, *args, **kwargs):
        if self.state == CircuitState.OPEN:
            if self._should_attempt_reset():
                self.state = CircuitState.HALF_OPEN
                self.half_open_calls = 0
            else:
                raise CircuitOpenError("Circuit is OPEN")

        if self.state == CircuitState.HALF_OPEN:
            if self.half_open_calls >= self.half_open_max_calls:
                raise CircuitOpenError("Half-open limit reached")
            self.half_open_calls += 1

        try:
            result = func(*args, **kwargs)
            self._on_success()
            return result
        except Exception as e:
            self._on_failure()
            raise e

    def _on_success(self):
        if self.state == CircuitState.HALF_OPEN:
            self.success_count += 1
            if self.success_count >= self.half_open_max_calls:
                self.state = CircuitState.CLOSED
                self.failure_count = 0
                self.success_count = 0

    def _on_failure(self):
        self.failure_count += 1
        self.last_failure_time = time.monotonic()
        if self.state == CircuitState.HALF_OPEN:
            self.state = CircuitState.OPEN
        elif self.failure_count >= self.failure_threshold:
            self.state = CircuitState.OPEN

    def _should_attempt_reset(self):
        if self.last_failure_time is None:
            return True
        return (time.monotonic() - self.last_failure_time
                >= self.recovery_timeout)`}
              </div>

              <h3>Other Resilience Patterns</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Pattern</th>
                      <th>What It Does</th>
                      <th>When to Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Retry with Backoff</strong></td>
                      <td>Retry with increasing delays plus jitter</td>
                      <td>Transient failures (network blips, temporary overload)</td>
                    </tr>
                    <tr>
                      <td><strong>Bulkhead</strong></td>
                      <td>Isolate resources per service to prevent starvation</td>
                      <td>Prevent one slow service from consuming all resources</td>
                    </tr>
                    <tr>
                      <td><strong>Timeout</strong></td>
                      <td>Set maximum wait time; fail fast on slow calls</td>
                      <td>All external calls</td>
                    </tr>
                    <tr>
                      <td><strong>Fallback</strong></td>
                      <td>Provide alternative response when primary fails</td>
                      <td>Non-critical features, cached data acceptable</td>
                    </tr>
                    <tr>
                      <td><strong>Hedged Requests</strong></td>
                      <td>Send request to multiple replicas; use first response</td>
                      <td>Latency-sensitive reads with replicated data</td>
                    </tr>
                    <tr>
                      <td><strong>Backpressure</strong></td>
                      <td>Signal upstream to slow down when overwhelmed</td>
                      <td>Streaming systems, producer-consumer pipelines</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Retry with exponential backoff and jitter
import random
import time

def retry_with_backoff(func, max_retries=5, base_delay=1.0,
                       max_delay=60.0):
    for attempt in range(max_retries):
        try:
            return func()
        except Exception as e:
            if attempt == max_retries - 1:
                raise
            delay = min(base_delay * (2 ** attempt), max_delay)
            jitter = random.uniform(0, delay)
            time.sleep(jitter)

# Bulkhead pattern with thread pool isolation
from concurrent.futures import ThreadPoolExecutor

class BulkheadExecutor:
    def __init__(self, name, max_workers=10):
        self.name = name
        self.executor = ThreadPoolExecutor(max_workers=max_workers)

    def execute(self, func, timeout=5.0):
        future = self.executor.submit(func)
        return future.result(timeout=timeout)

# Isolate calls to different services
payment_bulkhead = BulkheadExecutor("payment", max_workers=5)
inventory_bulkhead = BulkheadExecutor("inventory", max_workers=10)

payment_result = payment_bulkhead.execute(call_payment_service)
inventory_result = inventory_bulkhead.execute(call_inventory_service)`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Cascading Failure Prevention:</strong> The combination of timeouts + circuit breakers + bulkheads + retries forms a robust defense. Key rules: (1) Always set timeouts on external calls. (2) Use circuit breakers to fail fast. (3) Isolate resources with bulkheads. (4) Only retry on transient errors (not 400-level). (5) Always add jitter to retries. (6) Have fallbacks for non-critical dependencies.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 13: DISTRIBUTED TRANSACTIONS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="distributed-transactions">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔗</span> Distributed Transactions
              </h2>

              <p>
                Distributed transactions coordinate operations across multiple services or databases to maintain data consistency. Unlike single-database ACID transactions, distributed transactions must handle network failures, partial failures, and the impossibility of atomic commit across independent systems.
              </p>

              <h3>Two-Phase Commit (2PC)</h3>
              <ol>
                <li><strong>Phase 1 (Prepare):</strong> Coordinator sends prepare to all participants. Each votes Yes (can commit, locks resources) or No (abort).</li>
                <li><strong>Phase 2 (Commit/Abort):</strong> If all vote Yes, coordinator sends commit. If any vote No, coordinator sends abort.</li>
              </ol>
              <p>
                <strong>Problems with 2PC:</strong> Blocking protocol -- if coordinator fails after Phase 1, participants hold locks indefinitely. Not suitable for high-throughput systems.
              </p>

              <h3>Saga Pattern</h3>
              <p>
                The Saga pattern breaks a distributed transaction into local transactions, each with a compensating transaction (undo) if a later step fails. The standard approach for microservice transactions.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Choreography (Event-Driven)</th>
                      <th>Orchestration (Coordinator)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Coordination</strong></td>
                      <td>Services emit events, others react</td>
                      <td>Central orchestrator calls services</td>
                    </tr>
                    <tr>
                      <td><strong>Coupling</strong></td>
                      <td>Low (event-driven, decoupled)</td>
                      <td>Higher (orchestrator knows workflow)</td>
                    </tr>
                    <tr>
                      <td><strong>Visibility</strong></td>
                      <td>Hard to understand full flow</td>
                      <td>Clear workflow definition</td>
                    </tr>
                    <tr>
                      <td><strong>Error Handling</strong></td>
                      <td>Complex (distributed compensation)</td>
                      <td>Centralized compensation</td>
                    </tr>
                    <tr>
                      <td><strong>Best For</strong></td>
                      <td>Simple flows, 2-4 steps</td>
                      <td>Complex flows, many steps</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Saga Orchestration Pattern
class OrderSaga:
    def __init__(self, order_svc, inventory_svc, payment_svc, shipping_svc):
        self.steps = [
            SagaStep(order_svc.create_order, order_svc.cancel_order),
            SagaStep(inventory_svc.reserve, inventory_svc.release),
            SagaStep(payment_svc.charge, payment_svc.refund),
            SagaStep(shipping_svc.schedule, shipping_svc.cancel),
        ]

    def execute(self, order_data):
        completed = []
        for step in self.steps:
            try:
                result = step.action(order_data)
                completed.append(step)
                order_data.update(result)
            except Exception as e:
                # Compensate in reverse order
                for s in reversed(completed):
                    try:
                        s.compensation(order_data)
                    except Exception:
                        log.error(f"Compensation failed: {s}")
                raise SagaFailed(f"Failed at {step}: {e}")
        return order_data

# Outbox Pattern: atomic DB update + event publish
def create_order_with_outbox(order_data, db_session):
    order = Order(**order_data)
    db_session.add(order)

    # Write event to outbox table (same transaction!)
    event = OutboxEvent(
        aggregate_type='Order',
        aggregate_id=order.id,
        event_type='OrderCreated',
        payload=json.dumps(order_data)
    )
    db_session.add(event)
    db_session.commit()  # Both atomically committed

    # Separate CDC process (Debezium) reads outbox -> publishes to Kafka`}
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Design Decision:</strong> Use <strong>2PC</strong> only for strong atomicity across databases within a single datacenter. Use <strong>Saga</strong> for most microservice workflows. Use the <strong>Outbox pattern</strong> to reliably publish events from database changes. Prefer <strong>orchestration</strong> for complex sagas and <strong>choreography</strong> for simple event-driven flows.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 14: CRDTs & EVENTUAL CONSISTENCY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="crdts">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔀</span> CRDTs & Eventual Consistency Patterns
              </h2>

              <p>
                <strong>Conflict-free Replicated Data Types (CRDTs)</strong> are data structures that can be replicated across multiple nodes, updated independently without coordination, and are guaranteed to converge to the same state. They achieve strong eventual consistency without consensus algorithms.
              </p>

              <h3>Common CRDT Types</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>CRDT</th>
                      <th>Description</th>
                      <th>Operations</th>
                      <th>Use Cases</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>G-Counter</strong></td>
                      <td>Grow-only counter. Each node has own counter; total = sum.</td>
                      <td>Increment only</td>
                      <td>Page views, like counts</td>
                    </tr>
                    <tr>
                      <td><strong>PN-Counter</strong></td>
                      <td>Two G-Counters: increments and decrements. Value = P - N.</td>
                      <td>Increment, decrement</td>
                      <td>Inventory counts, voting</td>
                    </tr>
                    <tr>
                      <td><strong>G-Set</strong></td>
                      <td>Grow-only set. Elements added but never removed.</td>
                      <td>Add only</td>
                      <td>Tags, membership lists</td>
                    </tr>
                    <tr>
                      <td><strong>OR-Set</strong></td>
                      <td>Observed-Remove set. Uses unique tags to resolve conflicts.</td>
                      <td>Add, remove</td>
                      <td>Shopping carts, collaborative editing</td>
                    </tr>
                    <tr>
                      <td><strong>LWW-Register</strong></td>
                      <td>Last-Writer-Wins register. Highest timestamp wins.</td>
                      <td>Assign (write)</td>
                      <td>User profile fields, settings</td>
                    </tr>
                    <tr>
                      <td><strong>RGA</strong></td>
                      <td>Replicated Growable Array. Ordered list with insert/delete.</td>
                      <td>Insert, delete</td>
                      <td>Collaborative text editing</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# G-Counter CRDT implementation
class GCounter:
    """Grow-only counter CRDT"""
    def __init__(self, node_id, nodes):
        self.node_id = node_id
        self.counters = {node: 0 for node in nodes}

    def increment(self, amount=1):
        self.counters[self.node_id] += amount

    def value(self):
        return sum(self.counters.values())

    def merge(self, other):
        """Merge by taking max of each node's counter"""
        for node in self.counters:
            self.counters[node] = max(
                self.counters[node],
                other.counters.get(node, 0)
            )
    # Properties: commutative, associative, idempotent

# PN-Counter (supports decrement)
class PNCounter:
    def __init__(self, node_id, nodes):
        self.p = GCounter(node_id, nodes)
        self.n = GCounter(node_id, nodes)

    def increment(self, amount=1):
        self.p.increment(amount)

    def decrement(self, amount=1):
        self.n.increment(amount)

    def value(self):
        return self.p.value() - self.n.value()

    def merge(self, other):
        self.p.merge(other.p)
        self.n.merge(other.n)

# OR-Set (Observed-Remove Set)
import uuid

class ORSet:
    def __init__(self):
        self.elements = {}  # element -> set of unique tags

    def add(self, element):
        tag = str(uuid.uuid4())
        if element not in self.elements:
            self.elements[element] = set()
        self.elements[element].add(tag)

    def remove(self, element):
        if element in self.elements:
            self.elements[element] = set()

    def value(self):
        return {e for e, tags in self.elements.items() if tags}

    def merge(self, other):
        all_elements = set(self.elements) | set(other.elements)
        for element in all_elements:
            self_tags = self.elements.get(element, set())
            other_tags = other.elements.get(element, set())
            self.elements[element] = self_tags | other_tags`}
              </div>

              <h3>Real-World CRDT Usage</h3>
              <ul>
                <li><strong>Redis Enterprise:</strong> Uses CRDTs for active-active geo-replication with conflict-free writes.</li>
                <li><strong>Riak:</strong> First-class CRDT support (counters, sets, maps) for distributed operations.</li>
                <li><strong>Figma:</strong> Uses CRDTs for real-time collaborative design editing.</li>
                <li><strong>Apple Notes / iCloud:</strong> CRDTs enable offline editing with conflict-free sync.</li>
                <li><strong>Yjs / Automerge:</strong> CRDT libraries for building collaborative applications.</li>
              </ul>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> CRDTs are a powerful answer when asked "how do you handle conflicts in an eventually consistent system?" They are especially relevant for collaborative editing, offline-first apps, and multi-datacenter deployments. Know at least G-Counter, PN-Counter, and OR-Set, and understand the semilattice property.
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
                These questions cover the full spectrum of distributed systems and system design theory. Each question includes a brief answer hint. Practice explaining these with concrete examples and real-world trade-offs.
              </p>

              <div className="note note--info">
                <span className="note__icon">🔺</span>
                <div className="note__content">
                  <strong>CAP Theorem, Consistency & Fundamentals (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the CAP theorem. Why can you only pick two?</strong> <em>In presence of network partitions (inevitable), must choose between consistency (all nodes return latest write) and availability (all respond). PACELC extends: even without partitions, latency vs consistency trade-off exists.</em></li>
                    <li><strong>What is the difference between linearizability and eventual consistency?</strong> <em>Linearizability: operations appear instantaneous, global total order. Eventual: replicas may return stale data but converge given no new writes. Linearizability requires coordination (higher latency).</em></li>
                    <li><strong>How does quorum-based consistency work?</strong> <em>N replicas, W writes, R reads. W+R &gt; N = strong consistency (overlap guarantees latest write seen). Sloppy quorums weaken guarantees for better availability.</em></li>
                    <li><strong>What is causal consistency and when would you use it?</strong> <em>Causally related operations ordered; concurrent unordered. Use when "this happened because of that" matters. Implemented with vector clocks or Lamport timestamps.</em></li>
                    <li><strong>Explain the split-brain problem and how to prevent it.</strong> <em>Network partition causes both sides to think they are primary. Prevention: quorum-based leader election, fencing tokens, STONITH (force power-off old leader).</em></li>
                    <li><strong>What are vector clocks and how do they work?</strong> <em>Each node maintains vector of logical timestamps. On event, increment own counter. On send, include vector. On receive, merge (max) and increment. Detects causal ordering and concurrency.</em></li>
                    <li><strong>Explain the FLP impossibility result.</strong> <em>No deterministic consensus algorithm guarantees termination in async system with even one failure. Practical systems use timeouts (partial synchrony) to make progress.</em></li>
                    <li><strong>What is read-your-writes consistency?</strong> <em>After client writes, that client always sees the write. Implementation: sticky sessions, read from leader after write, or include write version in read request.</em></li>
                    <li><strong>Compare strong vs eventual consistency for a shopping cart.</strong> <em>Amazon chose eventual (Dynamo): availability and low latency matter more; losing an item is worse than temporarily stale cart. Strong: higher latency, lower availability during partitions.</em></li>
                    <li><strong>What is the Byzantine Generals Problem?</strong> <em>Consensus when nodes may be malicious. Requires 3f+1 nodes for f faults. Matters in blockchain. For internal systems, crash-fault tolerance (2f+1 with Raft/Paxos) suffices.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🤝</span>
                <div className="note__content">
                  <strong>Consensus, Replication & Coordination (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare Paxos and Raft.</strong> <em>Both solve consensus with majority quorum. Paxos: flexible but notoriously hard. Raft: designed for understandability with strong leader, sequential log. Equivalent fault tolerance. Most new systems choose Raft.</em></li>
                    <li><strong>Walk through Raft leader election.</strong> <em>Follower times out, becomes Candidate, increments term, votes for self, sends RequestVote. Wins with majority. Leader sends heartbeats. Split votes resolved with random timeout.</em></li>
                    <li><strong>What happens if a Raft leader fails?</strong> <em>Followers detect missing heartbeats, new election. New leader has all committed entries (election restriction). Uncommitted entries may be overwritten. Committed entries safe (replicated to majority).</em></li>
                    <li><strong>Compare leader-follower, multi-leader, and leaderless replication.</strong> <em>Leader-follower: one writer, strong consistency, single write point of failure. Multi-leader: multiple writers, lower cross-DC latency, conflict resolution needed. Leaderless: all accept writes, highest availability, quorum-based.</em></li>
                    <li><strong>Synchronous vs asynchronous replication trade-offs?</strong> <em>Sync: zero data loss, higher latency. Async: lower latency, potential data loss on leader failure. Semi-sync: one sync follower for durability, rest async.</em></li>
                    <li><strong>What is a fencing token?</strong> <em>Monotonically increasing token with each lock acquisition. Storage rejects writes with old tokens. Prevents zombie leaders from corrupting data. Essential for distributed locks.</em></li>
                    <li><strong>How does ZooKeeper provide coordination?</strong> <em>Replicated state machine (ZAB consensus). Znodes, ephemeral nodes, sequential nodes, watches. Built on top: distributed locks, leader election, service discovery.</em></li>
                    <li><strong>What is chain replication?</strong> <em>Nodes in chain. Writes to head, propagate through. Reads from tail. Strong consistency, high throughput. Used by Azure Storage, HDFS pipeline replication.</em></li>
                    <li><strong>Explain the gossip protocol.</strong> <em>Nodes randomly exchange state with peers. O(log N) convergence. Uses: failure detection (Cassandra), membership (SWIM protocol), state dissemination (Consul).</em></li>
                    <li><strong>How would you design a distributed lock service?</strong> <em>Options: ZooKeeper/etcd (ephemeral nodes), Redis (SET NX EX + fencing tokens), DB advisory locks. For correctness: use consensus-based (ZooKeeper/etcd). Kleppmann's Redlock critique: need fencing tokens.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🔀</span>
                <div className="note__content">
                  <strong>Partitioning, Sharding & Data (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Range vs hash partitioning: when to use each?</strong> <em>Range: range scans, time-series. Hash: uniform distribution, no range queries. Hash prevents hotspots. Range preserves locality. Many systems support both.</em></li>
                    <li><strong>Explain consistent hashing and virtual nodes.</strong> <em>Keys and nodes on hash ring. Adding/removing node affects ~1/N keys. Virtual nodes (100+ per physical node) ensure even distribution. Used by Cassandra, DynamoDB, CDNs.</em></li>
                    <li><strong>How do you handle hotspots in a sharded system?</strong> <em>Detection: monitor per-shard QPS. Solutions: split hot shards, salt hot keys, caching layer, application routing for viral content.</em></li>
                    <li><strong>What is the rebalancing problem?</strong> <em>Adding/removing nodes requires data movement. Solutions: consistent hashing (minimal movement), fixed partition count (Kafka), dynamic partitioning (split/merge by size).</em></li>
                    <li><strong>How do you handle cross-shard joins?</strong> <em>Denormalize to co-locate, scatter-gather, secondary indexes, broadcast small tables. Best: design shard key to minimize cross-shard queries.</em></li>
                    <li><strong>What are secondary indexes in sharded databases?</strong> <em>Local (partition-scoped): scatter-gather for non-shard-key queries. Global: single index, efficient reads but cross-shard write coordination.</em></li>
                    <li><strong>How does DynamoDB handle partitioning?</strong> <em>Hash partition key, B-tree per partition, 3-way replication. Auto-split at 10GB. Adaptive capacity for hot partitions. GSIs are separate tables.</em></li>
                    <li><strong>What is data skew?</strong> <em>Uneven distribution across shards. Causes: natural key distribution, temporal patterns, celebrity users. Solutions: composite shard keys, hash distribution, dynamic splitting.</em></li>
                    <li><strong>Zero-downtime migration between sharding schemes?</strong> <em>Double-write to old and new, backfill historical data, verify consistency, switch reads, stop old writes, decommission. Or use CDC pipeline.</em></li>
                    <li><strong>Horizontal vs vertical partitioning?</strong> <em>Horizontal: split rows (user 1-1M on shard A). Vertical: split columns (profile on node A, activity on node B). Microservice decomposition is a form of vertical partitioning.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">⚡</span>
                <div className="note__content">
                  <strong>Caching, CDNs & Performance (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare cache-aside, write-through, and write-back.</strong> <em>Cache-aside: app manages cache manually, most flexible. Write-through: sync write to cache + DB, strong consistency. Write-back: write cache only, async DB flush, fastest writes but data loss risk.</em></li>
                    <li><strong>How do you handle cache invalidation?</strong> <em>TTL expiry, event-driven invalidation, write-through, version-based keys. Use "delete" not "set" on invalidation to avoid race conditions.</em></li>
                    <li><strong>What is cache stampede and how to solve it?</strong> <em>Popular key expires, many requests hit DB. Solutions: mutex lock, probabilistic early expiry, stale-while-revalidate, proactive cache warming.</em></li>
                    <li><strong>Design a multi-level caching strategy.</strong> <em>L1: in-process (Caffeine, 1min TTL). L2: distributed (Redis, 5min TTL). L3: CDN edge. L4: DB query cache. Check sequentially. Invalidation propagates through all levels.</em></li>
                    <li><strong>Compare Redis and Memcached.</strong> <em>Redis: data structures, persistence, replication, pub/sub, scripting. Memcached: simple KV, multi-threaded, volatile only. Redis better for complex operations; Memcached for simple caching efficiency.</em></li>
                    <li><strong>CDN cache invalidation at scale?</strong> <em>TTL, purge API, surrogate keys/cache tags, versioned URLs (best for static assets), stale-while-revalidate. Purge propagation takes seconds across global PoPs.</em></li>
                    <li><strong>Push CDN vs Pull CDN?</strong> <em>Push: proactively upload, always fresh, higher storage cost. Pull: lazy fetch, lower storage, cold-start latency. Most CDNs are pull with origin shield.</em></li>
                    <li><strong>Edge computing for dynamic content?</strong> <em>Edge functions (Cloudflare Workers, Lambda@Edge) for A/B testing, auth validation, geolocation routing. Edge-side includes for fragment caching.</em></li>
                    <li><strong>How to prevent cache poisoning?</strong> <em>Normalize cache keys, validate responses before caching, separate keys for auth/unauth, use Vary header correctly, restrict cacheable status codes.</em></li>
                    <li><strong>Metrics for caching effectiveness?</strong> <em>Hit rate (target &gt;95% static, &gt;80% dynamic), miss reasons, latency (hit vs miss), memory utilization, eviction rate, origin offload percentage.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">📨</span>
                <div className="note__content">
                  <strong>Message Queues, Transactions & Resilience (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare Kafka and RabbitMQ.</strong> <em>Kafka: distributed log, millions/sec, retention, replay, consumer groups. Best for event sourcing, CDC, analytics. RabbitMQ: message broker, rich routing, acknowledgment. Best for task queues, RPC.</em></li>
                    <li><strong>How does Kafka achieve exactly-once?</strong> <em>Idempotent producer (sequence numbers), transactions (atomic multi-partition writes), read_committed consumers. End-to-end requires idempotent consumers too.</em></li>
                    <li><strong>Explain the Saga pattern with a real example.</strong> <em>E-commerce order: create order, reserve inventory, charge payment, schedule shipping. If payment fails: compensate by releasing inventory and canceling order in reverse.</em></li>
                    <li><strong>What is the outbox pattern?</strong> <em>Solves dual-write: write business data + event to same DB transaction. CDC (Debezium) reads outbox, publishes to Kafka. Atomic guarantee: event published iff DB write succeeds.</em></li>
                    <li><strong>Describe the circuit breaker pattern.</strong> <em>Closed: normal flow, count failures. Open: fail fast without calling downstream. Half-open: test requests to check recovery. Prevents cascading failures.</em></li>
                    <li><strong>How does token bucket rate limiting work?</strong> <em>Bucket holds tokens (max = capacity). Tokens added at constant rate. Request consumes token. Empty = rejected. Allows bursts up to capacity. Distributed: Redis DECR.</em></li>
                    <li><strong>What is backpressure?</strong> <em>Consumer signals producer to slow down. Implementation: HTTP 429/503, stop polling, reactive streams, TCP flow control. Essential in streaming systems.</em></li>
                    <li><strong>Retry with exponential backoff: how and why?</strong> <em>Delay = min(base * 2^attempt, max). Add jitter to prevent thundering herd. Only retry transient errors (5xx, timeout). Max 3-5 retries. Use circuit breaker for repeated failures.</em></li>
                    <li><strong>What is idempotency and why is it critical?</strong> <em>Same result regardless of repetition count. Critical because retries cause duplicates. Implementation: idempotency keys, upserts, check-then-act with locking. GET, PUT, DELETE are idempotent; POST is not.</em></li>
                    <li><strong>Explain the bulkhead pattern.</strong> <em>Isolate resources per service: each gets own thread pool. If recommendation service is slow (saturates 3 threads), payment and inventory are unaffected. Without bulkhead, all threads consumed by slow service.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🏗️</span>
                <div className="note__content">
                  <strong>System Design Scenarios (11 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Design a URL shortener at scale.</strong> <em>Write: generate base62 short code, store in DB. Read: cache hot URLs in Redis, redirect. Shard by hash of short_code. 100:1 read:write ratio. CDN for hot URLs. Async analytics via Kafka.</em></li>
                    <li><strong>Design a distributed rate limiter.</strong> <em>Sliding window counter in Redis with Lua script. Key: rate:{'{'}client_id{'}'}:{'{'}window{'}'}. Each gateway instance calls Redis. Fallback: local rate limiting on Redis failure.</em></li>
                    <li><strong>Design a notification system for millions of users.</strong> <em>Event ingestion (Kafka), notification router, channel dispatchers (push, email, SMS), preference store (Redis). Dedup with idempotency key. DLQ for failures.</em></li>
                    <li><strong>Design a distributed job scheduler.</strong> <em>Job metadata in DB, partition by hash. Workers claim jobs with distributed lock (etcd). Heartbeat-based failure detection. At-least-once + idempotent = effectively-once.</em></li>
                    <li><strong>Design a leaderboard for millions of players.</strong> <em>Redis sorted set: ZADD for updates, ZREVRANK for rank, ZREVRANGE for top-K. O(log N). For very large scale: shard by score ranges or approximate rankings.</em></li>
                    <li><strong>How to ensure data consistency across microservices?</strong> <em>Strong: 2PC within single domain. Eventual: Saga pattern. Reliable events: Outbox + CDC. Query consistency: CQRS. Idempotent operations everywhere.</em></li>
                    <li><strong>Design for 10M concurrent WebSocket connections.</strong> <em>Connection servers (stateful, 100K each), pub/sub layer (Redis), stateless API servers. Consistent hashing of user ID to connection server. Discovery via Redis hash map.</em></li>
                    <li><strong>How to design for 99.999% availability?</strong> <em>5.26 min/year downtime. No SPOF, multi-region active-active, automated failover (&lt;30s), circuit breakers, chaos engineering, comprehensive monitoring. Accept: eventual consistency, higher cost.</em></li>
                    <li><strong>What is event sourcing?</strong> <em>Store all changes as immutable events. Current state by replay. Benefits: audit trail, temporal queries, event replay. Drawbacks: eventual consistency for reads, schema evolution hard, storage grows (use snapshots).</em></li>
                    <li><strong>Migrate a monolith to microservices without downtime?</strong> <em>Strangler Fig: extract one service at a time behind API gateway. Dual-write or CDC. Route via feature flags. Verify consistency. Start with least-coupled, highest-value service.</em></li>
                    <li><strong>Explain CQRS and its relationship to event sourcing.</strong> <em>Separate write model (commands) from read model (queries). Write optimized for consistency, read for performance. Events from write side project into read models. Benefits: independent scaling. Cost: complexity, eventual consistency.</em></li>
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
                <span className="content-section__title-icon">📚</span> References & Further Reading
              </h2>

              <h3>Essential Books</h3>
              <ul>
                <li><strong>Designing Data-Intensive Applications</strong> by Martin Kleppmann -- The definitive guide to distributed systems fundamentals.</li>
                <li><strong>System Design Interview (Vol 1 & 2)</strong> by Alex Xu -- Practical system design problems with solutions.</li>
                <li><strong>Database Internals</strong> by Alex Petrov -- Deep dive into storage engines and distributed database protocols.</li>
                <li><strong>Understanding Distributed Systems</strong> by Roberto Vitillo -- Concise guide to networking, coordination, and resilience.</li>
                <li><strong>Building Microservices</strong> by Sam Newman -- Architecture patterns for microservice systems.</li>
              </ul>

              <h3>Seminal Papers</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Paper</th>
                      <th>Year</th>
                      <th>Key Contribution</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Dynamo: Amazon's Highly Available Key-Value Store</strong></td>
                      <td>2007</td>
                      <td>Leaderless replication, consistent hashing, vector clocks, sloppy quorums</td>
                    </tr>
                    <tr>
                      <td><strong>In Search of an Understandable Consensus Algorithm (Raft)</strong></td>
                      <td>2014</td>
                      <td>Understandable consensus with leader election and log replication</td>
                    </tr>
                    <tr>
                      <td><strong>Spanner: Google's Globally-Distributed Database</strong></td>
                      <td>2012</td>
                      <td>Strict serializable globally distributed transactions using TrueTime</td>
                    </tr>
                    <tr>
                      <td><strong>Kafka: Distributed Messaging for Log Processing</strong></td>
                      <td>2011</td>
                      <td>Distributed commit log for high-throughput event streaming</td>
                    </tr>
                    <tr>
                      <td><strong>Paxos Made Simple</strong></td>
                      <td>2001</td>
                      <td>Simplified description of the Paxos consensus algorithm</td>
                    </tr>
                    <tr>
                      <td><strong>The Google File System</strong></td>
                      <td>2003</td>
                      <td>Distributed file system for large-scale data processing</td>
                    </tr>
                    <tr>
                      <td><strong>Bigtable</strong></td>
                      <td>2006</td>
                      <td>Wide-column store, LSM trees, tablet-based partitioning</td>
                    </tr>
                    <tr>
                      <td><strong>MapReduce</strong></td>
                      <td>2004</td>
                      <td>Programming model for distributed batch processing</td>
                    </tr>
                    <tr>
                      <td><strong>CAP Twelve Years Later</strong></td>
                      <td>2012</td>
                      <td>CAP is about behavior during partitions, not a permanent choice</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Tools & Technologies</h3>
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
                      <td><strong>Consensus / Coordination</strong></td>
                      <td>etcd, ZooKeeper, Consul, Chubby</td>
                    </tr>
                    <tr>
                      <td><strong>Distributed Databases (CP)</strong></td>
                      <td>CockroachDB, Spanner, TiDB, YugabyteDB, FoundationDB</td>
                    </tr>
                    <tr>
                      <td><strong>Distributed Databases (AP)</strong></td>
                      <td>Cassandra, DynamoDB, Riak, CouchDB, ScyllaDB</td>
                    </tr>
                    <tr>
                      <td><strong>Message Streaming</strong></td>
                      <td>Apache Kafka, Apache Pulsar, Redpanda, NATS JetStream, Kinesis</td>
                    </tr>
                    <tr>
                      <td><strong>Message Queues</strong></td>
                      <td>RabbitMQ, Amazon SQS, ActiveMQ, ZeroMQ</td>
                    </tr>
                    <tr>
                      <td><strong>Caching</strong></td>
                      <td>Redis, Memcached, Hazelcast, Apache Ignite, Caffeine</td>
                    </tr>
                    <tr>
                      <td><strong>Load Balancers</strong></td>
                      <td>NGINX, HAProxy, Envoy, AWS ALB/NLB, Traefik</td>
                    </tr>
                    <tr>
                      <td><strong>CDNs</strong></td>
                      <td>Cloudflare, AWS CloudFront, Fastly, Akamai, Vercel Edge</td>
                    </tr>
                    <tr>
                      <td><strong>Service Mesh</strong></td>
                      <td>Istio, Linkerd, Consul Connect, AWS App Mesh</td>
                    </tr>
                    <tr>
                      <td><strong>Observability</strong></td>
                      <td>Prometheus, Grafana, Jaeger, Datadog, OpenTelemetry</td>
                    </tr>
                    <tr>
                      <td><strong>Chaos Engineering</strong></td>
                      <td>Chaos Monkey, Litmus, Gremlin, ToxiProxy</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Master the Fundamentals:</strong> CAP theorem, consistency models, replication, and partitioning are the building blocks. Explain with concrete examples and trade-offs.</li>
                    <li><strong>Know Your Algorithms:</strong> Understand Raft consensus, consistent hashing, rate limiting (token bucket, sliding window), and cache eviction at the implementation level.</li>
                    <li><strong>Think in Trade-offs:</strong> Every decision trades something. Consistency vs availability, latency vs durability, complexity vs simplicity. Always articulate what you gain and give up.</li>
                    <li><strong>Practice System Design:</strong> Design real systems: URL shortener, chat system, notification service, rate limiter, distributed cache. Focus on bottlenecks and failure modes.</li>
                    <li><strong>Read the Papers:</strong> At minimum: Dynamo, Raft, Kafka, and Spanner. They contain the foundational ideas behind most modern distributed systems.</li>
                    <li><strong>Study Failure Modes:</strong> Know what happens when things go wrong: partitions, node failures, cascading failures, split-brain. Design for failure, not just success.</li>
                    <li><strong>Build Intuition:</strong> Run distributed systems locally (etcd, Kafka, Cassandra). Simulate failures. Observe behavior. Nothing replaces hands-on experience.</li>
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

export default SystemDesignFundamentals;
