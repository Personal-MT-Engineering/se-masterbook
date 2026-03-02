import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'process-management', label: 'Process Management' },
  { id: 'cpu-scheduling', label: 'CPU Scheduling' },
  { id: 'memory-management', label: 'Memory Management' },
  { id: 'concurrency-synchronization', label: 'Concurrency & Synchronization' },
  { id: 'deadlocks', label: 'Deadlocks' },
  { id: 'file-systems', label: 'File Systems' },
  { id: 'io-management', label: 'I/O Management' },
  { id: 'ipc', label: 'Inter-Process Communication' },
  { id: 'system-calls', label: 'System Calls' },
  { id: 'kernel-architecture', label: 'Kernel Architecture' },
  { id: 'virtualization-containers', label: 'Virtualization & Containers' },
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

/* ─── Virtual Memory Mapping Diagram ─── */
function VirtualMemoryDiagram() {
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
      <div className="diagram-container__title">Virtual Memory Mapping (Virtual Address Space → Page Table → Physical Memory)</div>
      <svg viewBox="0 0 780 460" style={{ width: '100%', maxWidth: 780 }}>
        <defs>
          <marker id="vm-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Virtual Address Space */}
        <rect {...blockStyle('va-label', 20, 10, 180, 30, '#1e3a5f')}
          onMouseEnter={() => setHoveredBlock('va-label')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={110} y={30} textAnchor="middle" fill="#93c5fd" fontSize={12} fontWeight={700}>VIRTUAL ADDRESS SPACE</text>

        <rect {...blockStyle('va-text', 40, 55, 140, 35, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('va-text')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={110} y={77} textAnchor="middle" fill="#fff" fontSize={11}>.text (Code)</text>

        <rect {...blockStyle('va-data', 40, 100, 140, 35, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('va-data')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={110} y={122} textAnchor="middle" fill="#fff" fontSize={11}>.data / .bss</text>

        <rect {...blockStyle('va-heap', 40, 145, 140, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('va-heap')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={110} y={172} textAnchor="middle" fill="#fff" fontSize={11}>Heap (grows down)</text>

        <rect {...blockStyle('va-free', 40, 200, 140, 60, '#334155')}
          onMouseEnter={() => setHoveredBlock('va-free')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={110} y={234} textAnchor="middle" fill="#94a3b8" fontSize={10}>Free Space</text>

        <rect {...blockStyle('va-stack', 40, 270, 140, 45, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('va-stack')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={110} y={297} textAnchor="middle" fill="#fff" fontSize={11}>Stack (grows up)</text>

        <rect {...blockStyle('va-kernel', 40, 325, 140, 35, '#ef4444')}
          onMouseEnter={() => setHoveredBlock('va-kernel')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={110} y={347} textAnchor="middle" fill="#fff" fontSize={11}>Kernel Space</text>

        {/* Page Table */}
        <rect {...blockStyle('pt-label', 280, 10, 160, 30, '#2d1b69')}
          onMouseEnter={() => setHoveredBlock('pt-label')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={360} y={30} textAnchor="middle" fill="#c4b5fd" fontSize={12} fontWeight={700}>PAGE TABLE</text>

        {['Page 0 \u2192 Frame 5', 'Page 1 \u2192 Frame 2', 'Page 2 \u2192 Frame 8', 'Page 3 \u2192 Frame 1', 'Page 4 \u2192 (disk)', 'Page 5 \u2192 Frame 12', 'Page 6 \u2192 Frame 7', 'Page 7 \u2192 (disk)'].map((label, i) => (
          <React.Fragment key={`pt-${i}`}>
            <rect {...blockStyle(`pt-${i}`, 290, 55 + i * 38, 140, 30, label.includes('disk') ? '#ef4444' : '#8b5cf6')}
              onMouseEnter={() => setHoveredBlock(`pt-${i}`)} onMouseLeave={() => setHoveredBlock(null)} />
            <text x={360} y={74 + i * 38} textAnchor="middle" fill="#fff" fontSize={10}>{label}</text>
          </React.Fragment>
        ))}

        <text x={360} y={380} textAnchor="middle" fill="#64748b" fontSize={9} fontStyle="italic">Valid/Dirty/Ref bits per entry</text>

        {/* TLB */}
        <motion.rect {...blockStyle('tlb', 275, 400, 170, 45, '#10b981')}
          onMouseEnter={() => setHoveredBlock('tlb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={360} y={420} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>TLB (Cache)</text>
        <text x={360} y={436} textAnchor="middle" fill="#d1fae5" fontSize={9}>Fast VPN to PFN lookup</text>

        {/* Physical Memory */}
        <rect {...blockStyle('pm-label', 540, 10, 200, 30, '#1a3a2a')}
          onMouseEnter={() => setHoveredBlock('pm-label')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={640} y={30} textAnchor="middle" fill="#86efac" fontSize={12} fontWeight={700}>PHYSICAL MEMORY (RAM)</text>

        {['Frame 1', 'Frame 2', 'Frame 5', 'Frame 7', 'Frame 8', 'Frame 12', 'Free Frame', 'Free Frame'].map((label, i) => (
          <React.Fragment key={`pm-${i}`}>
            <rect {...blockStyle(`pm-${i}`, 570, 55 + i * 38, 140, 30, label.includes('Free') ? '#334155' : '#10b981')}
              onMouseEnter={() => setHoveredBlock(`pm-${i}`)} onMouseLeave={() => setHoveredBlock(null)} />
            <text x={640} y={74 + i * 38} textAnchor="middle" fill="#fff" fontSize={10}>{label}</text>
          </React.Fragment>
        ))}

        {/* Disk / Swap */}
        <motion.rect {...blockStyle('disk', 570, 370, 140, 45, '#64748b')}
          onMouseEnter={() => setHoveredBlock('disk')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={640} y={392} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Swap Space</text>
        <text x={640} y={408} textAnchor="middle" fill="#e2e8f0" fontSize={9}>(Disk / SSD)</text>

        {/* Arrows */}
        <line x1={180} y1={170} x2={290} y2={170} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#vm-arrow)" />
        <text x={235} y={162} textAnchor="middle" fill="#64748b" fontSize={8}>translate</text>

        <line x1={430} y1={170} x2={570} y2={170} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#vm-arrow)" />
        <text x={500} y={162} textAnchor="middle" fill="#64748b" fontSize={8}>map to frame</text>

        <motion.path d="M 180 295 C 220 420, 250 425, 275 425"
          fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="6 3" markerEnd="url(#vm-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.5 }} viewport={{ once: true }} />
        <text x={210} y={385} textAnchor="middle" fill="#10b981" fontSize={8}>TLB hit?</text>

        <line x1={430} y1={260} x2={570} y2={385} stroke="#ef4444" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#vm-arrow)" />
        <text x={490} y={340} textAnchor="middle" fill="#ef4444" fontSize={8}>page fault</text>
      </svg>
    </div>
  );
}

/* ─── Process State Diagram ─── */
function ProcessStateDiagram() {
  const [hoveredState, setHoveredState] = useState(null);

  const stateStyle = (id, fill) => ({
    rx: 10,
    fill: hoveredState === id ? fill : `${fill}bb`,
    stroke: hoveredState === id ? '#fff' : fill,
    strokeWidth: hoveredState === id ? 2.5 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Process State Transition Diagram</div>
      <svg viewBox="0 0 700 380" style={{ width: '100%', maxWidth: 700 }}>
        <defs>
          <marker id="ps-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* New */}
        <motion.rect {...stateStyle('new', '#64748b')} x={20} y={140} width={100} height={50}
          onMouseEnter={() => setHoveredState('new')} onMouseLeave={() => setHoveredState(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={70} y={170} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>New</text>

        {/* Ready */}
        <motion.rect {...stateStyle('ready', '#3b82f6')} x={180} y={140} width={120} height={50}
          onMouseEnter={() => setHoveredState('ready')} onMouseLeave={() => setHoveredState(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={240} y={170} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Ready</text>

        {/* Running */}
        <motion.rect {...stateStyle('running', '#10b981')} x={370} y={140} width={120} height={50}
          onMouseEnter={() => setHoveredState('running')} onMouseLeave={() => setHoveredState(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={430} y={170} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Running</text>

        {/* Waiting */}
        <motion.rect {...stateStyle('waiting', '#f59e0b')} x={370} y={280} width={120} height={50}
          onMouseEnter={() => setHoveredState('waiting')} onMouseLeave={() => setHoveredState(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={430} y={305} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Waiting</text>
        <text x={430} y={320} textAnchor="middle" fill="#fef3c7" fontSize={9}>(Blocked)</text>

        {/* Terminated */}
        <motion.rect {...stateStyle('terminated', '#ef4444')} x={560} y={140} width={120} height={50}
          onMouseEnter={() => setHoveredState('terminated')} onMouseLeave={() => setHoveredState(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={620} y={170} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Terminated</text>

        {/* Ready Suspended */}
        <motion.rect {...stateStyle('ready-susp', '#8b5cf6')} x={180} y={280} width={120} height={50}
          onMouseEnter={() => setHoveredState('ready-susp')} onMouseLeave={() => setHoveredState(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={240} y={302} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Ready</text>
        <text x={240} y={318} textAnchor="middle" fill="#e2e8f0" fontSize={9}>(Suspended)</text>

        {/* Arrows */}
        <line x1={120} y1={165} x2={180} y2={165} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#ps-arrow)" />
        <text x={150} y={157} textAnchor="middle" fill="#64748b" fontSize={8}>admitted</text>

        <motion.line x1={300} y1={165} x2={370} y2={165} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#ps-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={335} y={157} textAnchor="middle" fill="#64748b" fontSize={8}>dispatch</text>

        <line x1={490} y1={165} x2={560} y2={165} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#ps-arrow)" />
        <text x={525} y={157} textAnchor="middle" fill="#64748b" fontSize={8}>exit</text>

        <motion.line x1={430} y1={190} x2={430} y2={280} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#ps-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={450} y={240} fill="#64748b" fontSize={8}>I/O or event</text>

        <motion.path d="M 370 305 C 320 305, 310 200, 300 165"
          fill="none" stroke="#94a3b8" strokeWidth={2} markerEnd="url(#ps-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.6 }} viewport={{ once: true }} />
        <text x={310} y={250} textAnchor="middle" fill="#64748b" fontSize={8}>I/O complete</text>

        <motion.path d="M 410 140 C 380 80, 280 80, 260 140"
          fill="none" stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 3" markerEnd="url(#ps-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.6 }} viewport={{ once: true }} />
        <text x={335} y={75} textAnchor="middle" fill="#f59e0b" fontSize={8} fontWeight={600}>preempt (time quantum)</text>

        <line x1={240} y1={190} x2={240} y2={280} stroke="#8b5cf6" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#ps-arrow)" />
        <text x={260} y={240} fill="#8b5cf6" fontSize={8}>suspend</text>
      </svg>
    </div>
  );
}

/* ─── CPU Scheduling Comparison (Gantt Chart) ─── */
function SchedulingGanttDiagram() {
  const [hoveredAlgo, setHoveredAlgo] = useState(null);

  const colors = {
    P1: '#3b82f6',
    P2: '#10b981',
    P3: '#f59e0b',
    P4: '#ef4444',
  };

  const ganttRow = (label, algoId, segments, y) => (
    <g key={algoId}>
      <text x={10} y={y + 18} fill={hoveredAlgo === algoId ? '#fff' : '#94a3b8'} fontSize={11} fontWeight={600}
        cursor="pointer"
        onMouseEnter={() => setHoveredAlgo(algoId)} onMouseLeave={() => setHoveredAlgo(null)}>
        {label}
      </text>
      {segments.map((seg, i) => (
        <React.Fragment key={i}>
          <motion.rect
            x={120 + seg.start * 28} y={y + 2} width={seg.duration * 28} height={22} rx={3}
            fill={hoveredAlgo === algoId ? colors[seg.pid] : `${colors[seg.pid]}aa`}
            stroke={colors[seg.pid]} strokeWidth={1}
            initial={{ width: 0 }} whileInView={{ width: seg.duration * 28 }}
            transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
          />
          <text x={120 + seg.start * 28 + (seg.duration * 28) / 2} y={y + 17}
            textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>{seg.pid}</text>
        </React.Fragment>
      ))}
    </g>
  );

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">CPU Scheduling Comparison (Gantt Charts) — P1(burst=8), P2(burst=4), P3(burst=2), P4(burst=1)</div>
      <svg viewBox="0 0 620 240" style={{ width: '100%', maxWidth: 620 }}>
        {/* Legend */}
        {Object.entries(colors).map(([pid, col], i) => (
          <React.Fragment key={pid}>
            <rect x={120 + i * 80} y={5} width={14} height={14} rx={2} fill={col} />
            <text x={138 + i * 80} y={16} fill="#e2e8f0" fontSize={10}>{pid}</text>
          </React.Fragment>
        ))}

        {/* Time axis markers */}
        {Array.from({ length: 16 }, (_, i) => (
          <React.Fragment key={`t-${i}`}>
            <line x1={120 + i * 28} y1={200} x2={120 + i * 28} y2={210} stroke="#475569" strokeWidth={1} />
            <text x={120 + i * 28} y={222} textAnchor="middle" fill="#64748b" fontSize={8}>{i}</text>
          </React.Fragment>
        ))}
        <line x1={120} y1={205} x2={540} y2={205} stroke="#475569" strokeWidth={1} />

        {/* FCFS */}
        {ganttRow('FCFS', 'fcfs', [
          { pid: 'P1', start: 0, duration: 8 },
          { pid: 'P2', start: 8, duration: 4 },
          { pid: 'P3', start: 12, duration: 2 },
          { pid: 'P4', start: 14, duration: 1 },
        ], 35)}

        {/* SJF */}
        {ganttRow('SJF', 'sjf', [
          { pid: 'P4', start: 0, duration: 1 },
          { pid: 'P3', start: 1, duration: 2 },
          { pid: 'P2', start: 3, duration: 4 },
          { pid: 'P1', start: 7, duration: 8 },
        ], 80)}

        {/* Round Robin (q=2) */}
        {ganttRow('RR (q=2)', 'rr', [
          { pid: 'P1', start: 0, duration: 2 },
          { pid: 'P2', start: 2, duration: 2 },
          { pid: 'P3', start: 4, duration: 2 },
          { pid: 'P4', start: 6, duration: 1 },
          { pid: 'P1', start: 7, duration: 2 },
          { pid: 'P2', start: 9, duration: 2 },
          { pid: 'P1', start: 11, duration: 2 },
          { pid: 'P1', start: 13, duration: 2 },
        ], 125)}

        {/* Priority */}
        {ganttRow('Priority', 'prio', [
          { pid: 'P4', start: 0, duration: 1 },
          { pid: 'P1', start: 1, duration: 8 },
          { pid: 'P3', start: 9, duration: 2 },
          { pid: 'P2', start: 11, duration: 4 },
        ], 170)}
      </svg>
    </div>
  );
}

/* ─── File System Structure Diagram ─── */
function FileSystemDiagram() {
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
      <div className="diagram-container__title">File System On-Disk Structure (ext4-style)</div>
      <svg viewBox="0 0 760 420" style={{ width: '100%', maxWidth: 760 }}>
        <defs>
          <marker id="fs-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Disk Layout */}
        <text x={380} y={25} textAnchor="middle" fill="#e2e8f0" fontSize={13} fontWeight={700}>Disk Layout (Block Groups)</text>

        <motion.rect {...blockStyle('sb', 20, 40, 100, 45, '#ef4444')}
          onMouseEnter={() => setHoveredBlock('sb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={70} y={62} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Superblock</text>
        <text x={70} y={76} textAnchor="middle" fill="#fecaca" fontSize={8}>FS metadata</text>

        <motion.rect {...blockStyle('gdt', 130, 40, 100, 45, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('gdt')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={180} y={62} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Group Desc</text>
        <text x={180} y={76} textAnchor="middle" fill="#fef3c7" fontSize={8}>Table</text>

        <motion.rect {...blockStyle('bbm', 240, 40, 90, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('bbm')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={285} y={62} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Block Bitmap</text>
        <text x={285} y={76} textAnchor="middle" fill="#e2e8f0" fontSize={8}>Free blocks</text>

        <motion.rect {...blockStyle('ibm', 340, 40, 90, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('ibm')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={385} y={62} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Inode Bitmap</text>
        <text x={385} y={76} textAnchor="middle" fill="#e2e8f0" fontSize={8}>Free inodes</text>

        <motion.rect {...blockStyle('it', 440, 40, 120, 45, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('it')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={500} y={62} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Inode Table</text>
        <text x={500} y={76} textAnchor="middle" fill="#dbeafe" fontSize={8}>File metadata</text>

        <motion.rect {...blockStyle('db', 570, 40, 170, 45, '#10b981')}
          onMouseEnter={() => setHoveredBlock('db')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={655} y={62} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Data Blocks</text>
        <text x={655} y={76} textAnchor="middle" fill="#d1fae5" fontSize={8}>Actual file content</text>

        {/* Inode Detail */}
        <text x={160} y={130} textAnchor="middle" fill="#93c5fd" fontSize={12} fontWeight={700}>Inode Structure</text>

        <rect {...blockStyle('in-mode', 30, 145, 120, 30, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('in-mode')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={90} y={164} textAnchor="middle" fill="#fff" fontSize={10}>mode / permissions</text>

        <rect {...blockStyle('in-uid', 160, 145, 100, 30, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('in-uid')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={210} y={164} textAnchor="middle" fill="#fff" fontSize={10}>uid / gid</text>

        <rect {...blockStyle('in-size', 30, 185, 120, 30, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('in-size')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={90} y={204} textAnchor="middle" fill="#fff" fontSize={10}>size / timestamps</text>

        <rect {...blockStyle('in-links', 160, 185, 100, 30, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('in-links')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={210} y={204} textAnchor="middle" fill="#fff" fontSize={10}>link count</text>

        <rect {...blockStyle('in-direct', 30, 230, 230, 30, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('in-direct')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={145} y={249} textAnchor="middle" fill="#fff" fontSize={10}>12 Direct Block Pointers</text>

        <rect {...blockStyle('in-single', 30, 270, 230, 28, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('in-single')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={145} y={288} textAnchor="middle" fill="#fff" fontSize={10}>Single Indirect Pointer</text>

        <rect {...blockStyle('in-double', 30, 306, 230, 28, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('in-double')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={145} y={324} textAnchor="middle" fill="#fff" fontSize={10}>Double Indirect Pointer</text>

        <rect {...blockStyle('in-triple', 30, 342, 230, 28, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('in-triple')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={145} y={360} textAnchor="middle" fill="#fff" fontSize={10}>Triple Indirect Pointer</text>

        {/* Data blocks detail */}
        <text x={540} y={130} textAnchor="middle" fill="#86efac" fontSize={12} fontWeight={700}>Data Block Mapping</text>

        {[0, 1, 2, 3, 4, 5].map(i => (
          <React.Fragment key={`data-${i}`}>
            <rect {...blockStyle(`data-${i}`, 430 + (i % 3) * 110, 145 + Math.floor(i / 3) * 45, 100, 35, '#10b981')}
              onMouseEnter={() => setHoveredBlock(`data-${i}`)} onMouseLeave={() => setHoveredBlock(null)} />
            <text x={480 + (i % 3) * 110} y={167 + Math.floor(i / 3) * 45} textAnchor="middle" fill="#fff" fontSize={10}>Block {i + 100}</text>
          </React.Fragment>
        ))}

        {/* Indirect block */}
        <rect {...blockStyle('ind-blk', 430, 245, 100, 35, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('ind-blk')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={480} y={264} textAnchor="middle" fill="#fff" fontSize={9}>Indirect Block</text>
        <text x={480} y={276} textAnchor="middle" fill="#fef3c7" fontSize={8}>(ptrs to data)</text>

        {[0, 1, 2].map(i => (
          <React.Fragment key={`ind-data-${i}`}>
            <rect {...blockStyle(`ind-data-${i}`, 430 + i * 110, 300, 100, 30, '#10b981')}
              onMouseEnter={() => setHoveredBlock(`ind-data-${i}`)} onMouseLeave={() => setHoveredBlock(null)} />
            <text x={480 + i * 110} y={319} textAnchor="middle" fill="#fff" fontSize={9}>Block {i + 200}</text>
          </React.Fragment>
        ))}

        {/* Arrows */}
        <motion.line x1={260} y1={245} x2={430} y2={162} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#fs-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />

        <motion.line x1={260} y1={284} x2={430} y2={262} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#fs-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />

        <line x1={480} y1={280} x2={480} y2={300} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#fs-arrow)" />

        {/* Journal */}
        <motion.rect {...blockStyle('journal', 430, 355, 310, 45, '#a855f7')}
          onMouseEnter={() => setHoveredBlock('journal')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <text x={585} y={377} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Journal (Write-Ahead Log)</text>
        <text x={585} y={393} textAnchor="middle" fill="#e2e8f0" fontSize={9}>TxB, metadata, data, TxE (crash recovery)</text>
      </svg>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */
function OSFundamentals() {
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
            <h1 className="problem-detail__title">Operating Systems Fundamentals</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Amazon, Microsoft, Apple</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">Operating Systems</span>
              <span className="tag tag--distributed">Concurrency</span>
              <span className="tag tag--cloud">Memory Management</span>
              <span className="tag tag--scalability">Process Scheduling</span>
              <span className="tag tag--api">Kernel Design</span>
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
                <div className="summary-box__title">Operating Systems Fundamentals at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      Comprehensive guide covering process management, CPU scheduling algorithms, virtual memory and paging, concurrency primitives, deadlock handling, file system internals, I/O subsystems, IPC mechanisms, system calls, kernel architectures, and modern virtualization and container technologies.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      OS fundamentals are the bedrock of systems programming, backend engineering, and infrastructure roles. Understanding how the kernel manages resources, schedules processes, and handles concurrency is essential for writing performant software, debugging production issues, and answering systems design interview questions at top-tier companies.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">
                      Modern Linux kernel: 30M+ lines of code, supports 4096+ CPUs, 48-bit virtual address space (256 TB), millions of context switches per second, nanosecond-precision scheduling, petabyte-scale file systems (ZFS/XFS), billions of containers running in production worldwide.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      Processes, threads, context switching, CPU scheduling (FCFS, SJF, RR, MLFQ, CFS), virtual memory, paging, TLB, page replacement (LRU, FIFO, Clock), mutexes, semaphores, monitors, deadlock prevention/avoidance, inodes, journaling, DMA, io_uring, IPC (pipes, shared memory, sockets), system calls, monolithic vs microkernel, namespaces, cgroups, containers.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide progresses from core process management through advanced topics like virtualization and containers. Each section includes theory, practical examples, code snippets, comparison tables, diagrams, and interview-focused tips. Use the table of contents to jump to the areas where you need the most preparation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: PROCESS MANAGEMENT
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="process-management">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚙️</span> Process Management
              </h2>

              <h3>Process vs Thread</h3>
              <p>
                A <strong>process</strong> is an instance of a running program with its own isolated address space, file descriptors, and system resources. A <strong>thread</strong> (sometimes called a lightweight process) is a unit of execution within a process that shares the process's address space and resources but has its own stack and register context.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>Process</th>
                      <th>Thread</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Address Space</strong></td>
                      <td>Separate (isolated)</td>
                      <td>Shared within process</td>
                    </tr>
                    <tr>
                      <td><strong>Creation Cost</strong></td>
                      <td>Heavy (new page tables, file descriptors)</td>
                      <td>Lightweight (shared resources)</td>
                    </tr>
                    <tr>
                      <td><strong>Context Switch</strong></td>
                      <td>Expensive (TLB flush, cache cold)</td>
                      <td>Cheaper (shared address space)</td>
                    </tr>
                    <tr>
                      <td><strong>Communication</strong></td>
                      <td>IPC required (pipes, sockets, shared memory)</td>
                      <td>Direct memory access (shared heap)</td>
                    </tr>
                    <tr>
                      <td><strong>Fault Isolation</strong></td>
                      <td>Strong (crash does not affect others)</td>
                      <td>Weak (one thread crash kills the process)</td>
                    </tr>
                    <tr>
                      <td><strong>Scalability</strong></td>
                      <td>Limited by memory overhead</td>
                      <td>Better (lower overhead per unit)</td>
                    </tr>
                    <tr>
                      <td><strong>Example</strong></td>
                      <td>Chrome tabs (multi-process), Nginx workers</td>
                      <td>Java threads, pthreads, Go goroutines</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Process Control Block (PCB)</h3>
              <p>
                The PCB (also called <strong>task_struct</strong> in Linux) is the kernel's data structure representing a process. It stores all the information the OS needs to manage the process:
              </p>
              <ul>
                <li><strong>Process ID (PID):</strong> Unique identifier for the process</li>
                <li><strong>Process State:</strong> New, Ready, Running, Waiting, Terminated</li>
                <li><strong>Program Counter:</strong> Address of next instruction to execute</li>
                <li><strong>CPU Registers:</strong> Contents of all process registers (saved on context switch)</li>
                <li><strong>Memory Management Info:</strong> Page table base register, segment table, memory limits</li>
                <li><strong>I/O Status:</strong> List of open files, allocated I/O devices</li>
                <li><strong>Scheduling Info:</strong> Priority, scheduling queue pointers, CPU time consumed</li>
                <li><strong>Accounting Info:</strong> CPU usage, time limits, process numbers</li>
              </ul>

              <div className="code-block">
{`// Simplified representation of Linux task_struct
struct task_struct {
    volatile long state;           // -1: unrunnable, 0: runnable, >0: stopped
    pid_t pid;                     // Process ID
    pid_t tgid;                    // Thread Group ID (for threads in same process)
    struct task_struct *parent;    // Parent process
    struct list_head children;     // List of child processes
    struct mm_struct *mm;          // Memory descriptor (address space)
    struct files_struct *files;    // Open file descriptors
    struct signal_struct *signal;  // Signal handlers
    unsigned int policy;           // Scheduling policy (SCHED_NORMAL, SCHED_FIFO, etc.)
    int prio;                      // Dynamic priority
    int static_prio;               // Static priority (set by nice)
    struct sched_entity se;        // CFS scheduling entity
    cpumask_t cpus_allowed;        // CPU affinity mask
    u64 utime, stime;             // User and system CPU time
    // ... hundreds more fields in real Linux kernel
};`}
              </div>

              <h3>Context Switching</h3>
              <p>
                A context switch occurs when the CPU switches from executing one process/thread to another. The kernel saves the state (registers, program counter, stack pointer) of the current process into its PCB and loads the state of the next process from its PCB.
              </p>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Context Switch Overhead:</strong> A full process context switch on modern x86-64 hardware typically costs 1-10 microseconds. This includes saving/restoring registers (about 200 bytes), flushing TLB entries, invalidating CPU caches, and potentially switching page tables. Thread context switches are cheaper since they share the same address space (no TLB flush needed with PCID on modern Intel CPUs).
                </div>
              </div>

              <BarChart
                title="Context Switch Overhead Comparison"
                data={[
                  { label: 'Process Switch', value: 5000, color: '#ef4444' },
                  { label: 'Kernel Thread Switch', value: 1500, color: '#f59e0b' },
                  { label: 'User Thread Switch', value: 200, color: '#3b82f6' },
                  { label: 'Coroutine Switch', value: 10, color: '#10b981' },
                ]}
                maxValue={5000}
                unit=" ns"
              />

              <ProcessStateDiagram />

              <h3>Process States</h3>
              <p>
                Every process transitions through a series of well-defined states during its lifetime. Understanding these states and transitions is fundamental to OS scheduling:
              </p>
              <ul>
                <li><strong>New:</strong> Process is being created (fork/exec in progress)</li>
                <li><strong>Ready:</strong> Process is loaded in memory and waiting for CPU time (in the ready queue)</li>
                <li><strong>Running:</strong> Process is currently executing on a CPU core</li>
                <li><strong>Waiting (Blocked):</strong> Process is waiting for an I/O operation, signal, or event to complete</li>
                <li><strong>Terminated (Zombie):</strong> Process has finished execution but its PCB still exists until parent calls wait()</li>
              </ul>

              <h3>fork() and exec()</h3>
              <p>
                In Unix/Linux, new processes are created using the <code>fork()</code> system call, which creates an exact copy (child) of the calling process (parent). The child then typically calls <code>exec()</code> to replace its memory image with a new program. This is the fork-exec pattern.
              </p>

              <div className="code-block">
{`// fork() and exec() example in C
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    pid_t pid = fork();  // Create child process

    if (pid < 0) {
        // Fork failed
        perror("fork failed");
        return 1;
    } else if (pid == 0) {
        // Child process
        printf("Child PID: %d, Parent PID: %d\\n", getpid(), getppid());

        // Replace child's memory image with 'ls' program
        char *args[] = {"ls", "-la", NULL};
        execvp("ls", args);

        // execvp only returns on failure
        perror("exec failed");
        return 1;
    } else {
        // Parent process
        printf("Parent PID: %d, created child PID: %d\\n", getpid(), pid);

        int status;
        waitpid(pid, &status, 0);  // Wait for child to finish

        if (WIFEXITED(status)) {
            printf("Child exited with status %d\\n", WEXITSTATUS(status));
        }
    }
    return 0;
}

// Key points:
// - fork() uses Copy-on-Write (CoW): pages are shared until modified
// - vfork() shares address space (more efficient but dangerous)
// - clone() is Linux-specific, allows fine-grained sharing (used for threads)
// - posix_spawn() is a more efficient alternative combining fork+exec`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> Be ready to explain Copy-on-Write (CoW) optimization in fork(). The child gets a copy of the parent's page table pointing to the same physical pages, marked read-only. Only when either process writes to a page does the kernel create a separate copy. This makes fork() nearly instant even for large processes.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: CPU SCHEDULING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cpu-scheduling">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔄</span> CPU Scheduling
              </h2>

              <p>
                The CPU scheduler determines which process in the ready queue gets to run next and for how long. The goal is to maximize CPU utilization, throughput, and fairness while minimizing response time and waiting time. Scheduling decisions occur when a process switches from running to waiting, from running to ready (preemption), or terminates.
              </p>

              <SchedulingGanttDiagram />

              <h3>Scheduling Algorithms Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Type</th>
                      <th>Preemptive?</th>
                      <th>Avg Turnaround</th>
                      <th>Avg Waiting</th>
                      <th>Starvation?</th>
                      <th>Pros</th>
                      <th>Cons</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>FCFS</strong></td>
                      <td>Non-preemptive</td>
                      <td>No</td>
                      <td>High (convoy effect)</td>
                      <td>High</td>
                      <td>No</td>
                      <td>Simple, fair (FIFO order)</td>
                      <td>Convoy effect: short jobs wait behind long ones</td>
                    </tr>
                    <tr>
                      <td><strong>SJF</strong></td>
                      <td>Non-preemptive</td>
                      <td>No</td>
                      <td>Optimal (for non-preemptive)</td>
                      <td>Minimal</td>
                      <td>Yes (long jobs)</td>
                      <td>Provably optimal average wait time</td>
                      <td>Requires knowing burst time; starvation of long jobs</td>
                    </tr>
                    <tr>
                      <td><strong>SRTF</strong></td>
                      <td>Preemptive SJF</td>
                      <td>Yes</td>
                      <td>Optimal (overall)</td>
                      <td>Minimal</td>
                      <td>Yes</td>
                      <td>Best average turnaround</td>
                      <td>High overhead; starvation; needs burst prediction</td>
                    </tr>
                    <tr>
                      <td><strong>Priority</strong></td>
                      <td>Both</td>
                      <td>Both</td>
                      <td>Varies</td>
                      <td>Varies</td>
                      <td>Yes (low priority)</td>
                      <td>Differentiates process importance</td>
                      <td>Starvation of low-priority; priority inversion</td>
                    </tr>
                    <tr>
                      <td><strong>Round Robin</strong></td>
                      <td>Preemptive</td>
                      <td>Yes</td>
                      <td>Moderate</td>
                      <td>Moderate</td>
                      <td>No</td>
                      <td>Fair, good response time, no starvation</td>
                      <td>High context switch overhead if quantum too small</td>
                    </tr>
                    <tr>
                      <td><strong>MLFQ</strong></td>
                      <td>Preemptive</td>
                      <td>Yes</td>
                      <td>Good</td>
                      <td>Good</td>
                      <td>Mitigated with aging</td>
                      <td>Adaptive; good for interactive + batch mix</td>
                      <td>Complex tuning; gaming possible without boost</td>
                    </tr>
                    <tr>
                      <td><strong>CFS (Linux)</strong></td>
                      <td>Preemptive</td>
                      <td>Yes</td>
                      <td>Good</td>
                      <td>Good</td>
                      <td>No</td>
                      <td>Fair, O(log n), vruntime-based</td>
                      <td>Not optimal for real-time; replaced by EEVDF in 6.6+</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Multi-Level Feedback Queue (MLFQ)</h3>
              <p>
                MLFQ uses multiple queues with different priorities and time quanta. Processes start at the highest priority queue. If they use their entire time quantum (CPU-bound), they get demoted to a lower priority. If they voluntarily give up the CPU before the quantum expires (I/O-bound), they stay at the same level or get promoted. Periodically, all processes are boosted to the top queue to prevent starvation.
              </p>
              <ul>
                <li><strong>Rule 1:</strong> If Priority(A) &gt; Priority(B), A runs</li>
                <li><strong>Rule 2:</strong> If Priority(A) = Priority(B), Round Robin within that queue</li>
                <li><strong>Rule 3:</strong> New jobs start at highest priority</li>
                <li><strong>Rule 4:</strong> Once a job uses its time allotment at a level, move it down</li>
                <li><strong>Rule 5:</strong> After some time period S, boost all jobs to topmost queue</li>
              </ul>

              <h3>Completely Fair Scheduler (CFS) - Linux</h3>
              <p>
                CFS is the default Linux scheduler (since kernel 2.6.23). Instead of time slices, it tracks <strong>virtual runtime (vruntime)</strong> for each process. The process with the smallest vruntime gets to run next. CFS uses a red-black tree to efficiently find the process with the smallest vruntime in O(log n) time.
              </p>

              <div className="code-block">
{`// CFS virtual runtime calculation (simplified)
// vruntime += (actual_runtime * NICE_0_WEIGHT) / weight_of_task
//
// Higher nice value (lower priority) -> lower weight -> vruntime increases faster
// Lower nice value (higher priority)  -> higher weight -> vruntime increases slower
//
// Linux nice values: -20 (highest priority) to +19 (lowest priority)
// Default nice = 0, weight = 1024
//
// CFS scheduling period = max(sched_latency, nr_running * sched_min_granularity)
// Default sched_latency = 6ms, sched_min_granularity = 0.75ms
//
// Each task gets: time_slice = (weight / total_weight) * scheduling_period

// Example: 3 processes with nice values 0, 0, 5
// Weights: 1024, 1024, 335 (lower nice = higher weight)
// Total weight: 2383
// Time slices: P1: 2.58ms, P2: 2.58ms, P3: 0.84ms (out of 6ms period)

// Red-black tree operations:
// - Insert: O(log n) when process becomes runnable
// - Delete: O(log n) when process blocks or terminates
// - Pick next: O(1) by caching the leftmost node (smallest vruntime)`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>EEVDF (Earliest Eligible Virtual Deadline First):</strong> Starting with Linux kernel 6.6, CFS was replaced by EEVDF. It improves upon CFS by considering both eligibility (has the process waited long enough?) and virtual deadline (when should it complete?). This provides better latency guarantees while maintaining fairness.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: MEMORY MANAGEMENT
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="memory-management">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🧠</span> Memory Management
              </h2>

              <p>
                Memory management is one of the most critical functions of an operating system. It provides each process with the illusion of having its own large, contiguous, private address space, while the physical memory is finite and shared among all processes.
              </p>

              <VirtualMemoryDiagram />

              <h3>Virtual Memory</h3>
              <p>
                Virtual memory decouples the logical address space seen by programs from the physical RAM. Each process has its own virtual address space (typically 48-bit on x86-64, giving 256 TB). The Memory Management Unit (MMU) translates virtual addresses to physical addresses using page tables.
              </p>
              <ul>
                <li><strong>Isolation:</strong> Each process has its own page table -- one process cannot access another's memory</li>
                <li><strong>Overcommit:</strong> Total virtual memory across all processes can exceed physical RAM (pages are demand-loaded and swapped)</li>
                <li><strong>Shared Memory:</strong> Different virtual pages in different processes can map to the same physical frame (shared libraries, mmap)</li>
                <li><strong>Memory-mapped I/O:</strong> Files can be mapped directly into the address space</li>
              </ul>

              <h3>Paging</h3>
              <p>
                Physical memory is divided into fixed-size <strong>frames</strong> (typically 4 KB) and virtual memory into <strong>pages</strong> of the same size. The page table maps virtual page numbers (VPN) to physical frame numbers (PFN). A virtual address consists of: <code>[VPN | Page Offset]</code>.
              </p>

              <div className="code-block">
{`// Address Translation Example (4 KB pages, 32-bit address)
// Virtual address: 0x00003A7F
// Page size: 4096 bytes = 2^12 -> 12-bit offset
//
// VPN = address >> 12 = 0x00003A7F >> 12 = 0x3 (page 3)
// Offset = address & 0xFFF = 0xA7F
//
// Look up page table: Page 3 -> Frame 7
// Physical address = (Frame 7 << 12) | 0xA7F = 0x7A7F

// Multi-level page tables (x86-64 uses 4-level, 5-level with LA57):
// Level 4 (PML4): 9 bits -> 512 entries
// Level 3 (PDPT): 9 bits -> 512 entries
// Level 2 (PD):   9 bits -> 512 entries
// Level 1 (PT):   9 bits -> 512 entries
// Offset:         12 bits
// Total: 9+9+9+9+12 = 48 bits of virtual address

// Page Table Entry (PTE) flags:
// - Present (P):    page is in physical memory
// - Read/Write (RW): page is writable
// - User/Supervisor: page accessible from user mode
// - Accessed (A):   page was read (used by page replacement)
// - Dirty (D):      page was written (must write back before evicting)
// - NX (No Execute): page cannot contain executable code`}
              </div>

              <h3>Translation Lookaside Buffer (TLB)</h3>
              <p>
                The TLB is a fast, fully-associative hardware cache that stores recent virtual-to-physical address translations. Without TLB, every memory access would require 4-5 memory accesses just for the page table walk. TLB hit rates are typically 99%+.
              </p>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>TLB Performance:</strong> TLB miss costs 10-100+ cycles (page table walk). Strategies to reduce misses: (1) Use <strong>huge pages</strong> (2 MB or 1 GB) to cover more memory per TLB entry, (2) Increase TLB size in hardware, (3) Use PCID (Process Context Identifiers) to avoid TLB flush on context switch, (4) Optimize data locality to reduce working set.
                </div>
              </div>

              <h3>Segmentation</h3>
              <p>
                Segmentation divides the address space into logical segments (code, data, stack, heap) of variable size. Each segment has a base address and a length (limit). Modern x86-64 uses a flat memory model (segments have base=0, limit=max), so paging is the primary mechanism. However, segmentation concepts persist in GDT/LDT and segment registers (CS, DS, SS).
              </p>

              <h3>Page Replacement Algorithms</h3>
              <p>
                When physical memory is full and a page fault occurs, the OS must evict an existing page to make room. The choice of which page to evict is the page replacement problem.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Description</th>
                      <th>Optimal?</th>
                      <th>Overhead</th>
                      <th>Pros</th>
                      <th>Cons</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Optimal (OPT)</strong></td>
                      <td>Evict page not used for longest time in future</td>
                      <td>Yes (theoretical)</td>
                      <td>N/A</td>
                      <td>Minimum page faults (benchmark)</td>
                      <td>Requires future knowledge; impossible to implement</td>
                    </tr>
                    <tr>
                      <td><strong>FIFO</strong></td>
                      <td>Evict the oldest page in memory</td>
                      <td>No</td>
                      <td>Low (queue)</td>
                      <td>Simple to implement</td>
                      <td>Belady's anomaly; poor performance</td>
                    </tr>
                    <tr>
                      <td><strong>LRU</strong></td>
                      <td>Evict the least recently used page</td>
                      <td>Near-optimal</td>
                      <td>High (timestamp or stack)</td>
                      <td>Good hit rate; no Belady's anomaly</td>
                      <td>Expensive to implement exactly (hardware counters)</td>
                    </tr>
                    <tr>
                      <td><strong>Clock (Second Chance)</strong></td>
                      <td>FIFO with reference bit; skip recently used pages</td>
                      <td>No</td>
                      <td>Low</td>
                      <td>Approximates LRU cheaply; used in practice</td>
                      <td>Not as good as true LRU</td>
                    </tr>
                    <tr>
                      <td><strong>Clock-Pro</strong></td>
                      <td>Enhanced Clock with frequency tracking</td>
                      <td>No</td>
                      <td>Moderate</td>
                      <td>Handles scan-resistant workloads</td>
                      <td>More complex than basic Clock</td>
                    </tr>
                    <tr>
                      <td><strong>LRU-K</strong></td>
                      <td>Evict page with oldest Kth reference</td>
                      <td>No</td>
                      <td>Moderate</td>
                      <td>Better for DB buffer pools (scan resistance)</td>
                      <td>Extra bookkeeping for K references</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Clock (Second Chance) Page Replacement Algorithm
class ClockPageReplacement:
    def __init__(self, num_frames):
        self.frames = [None] * num_frames
        self.ref_bits = [0] * num_frames
        self.hand = 0  # Clock hand pointer
        self.page_faults = 0

    def access(self, page):
        # Check if page is already in memory
        for i in range(len(self.frames)):
            if self.frames[i] == page:
                self.ref_bits[i] = 1  # Set reference bit
                return  # Hit - no page fault

        # Page fault
        self.page_faults += 1

        # Find a frame to evict using clock algorithm
        while True:
            if self.ref_bits[self.hand] == 0:
                # Found victim: reference bit is 0
                self.frames[self.hand] = page
                self.ref_bits[self.hand] = 1
                self.hand = (self.hand + 1) % len(self.frames)
                return
            else:
                # Give second chance: clear reference bit
                self.ref_bits[self.hand] = 0
                self.hand = (self.hand + 1) % len(self.frames)

# Example: 3 frames, reference string: 7,0,1,2,0,3,0,4
clock = ClockPageReplacement(3)
for page in [7, 0, 1, 2, 0, 3, 0, 4]:
    clock.access(page)
print(f"Total page faults: {clock.page_faults}")  # 7`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Belady's Anomaly:</strong> With FIFO replacement, increasing the number of frames can paradoxically increase page faults. This does NOT happen with LRU or OPT (they are stack algorithms). Classic example: reference string 1,2,3,4,1,2,5,1,2,3,4,5 produces 9 faults with 3 frames but 10 faults with 4 frames using FIFO.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: CONCURRENCY & SYNCHRONIZATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="concurrency-synchronization">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔒</span> Concurrency & Synchronization
              </h2>

              <p>
                When multiple threads or processes access shared resources concurrently, synchronization primitives are needed to prevent race conditions and ensure data consistency. The <strong>critical section problem</strong> requires mutual exclusion, progress, and bounded waiting.
              </p>

              <h3>Synchronization Primitives Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Primitive</th>
                      <th>Mechanism</th>
                      <th>Blocking?</th>
                      <th>Count</th>
                      <th>Ownership</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Mutex</strong></td>
                      <td>Lock/Unlock (binary)</td>
                      <td>Yes (thread sleeps)</td>
                      <td>Binary (0/1)</td>
                      <td>Yes (only owner unlocks)</td>
                      <td>Protecting critical sections; most common</td>
                    </tr>
                    <tr>
                      <td><strong>Spinlock</strong></td>
                      <td>Busy-wait loop</td>
                      <td>No (spins on CPU)</td>
                      <td>Binary</td>
                      <td>Yes</td>
                      <td>Short critical sections; kernel code; multicore only</td>
                    </tr>
                    <tr>
                      <td><strong>Semaphore</strong></td>
                      <td>wait()/signal() with counter</td>
                      <td>Yes</td>
                      <td>Arbitrary (counting)</td>
                      <td>No (any thread can signal)</td>
                      <td>Resource pools; producer-consumer; bounded buffers</td>
                    </tr>
                    <tr>
                      <td><strong>Monitor</strong></td>
                      <td>Language-level mutual exclusion + condition variables</td>
                      <td>Yes</td>
                      <td>Binary</td>
                      <td>Yes</td>
                      <td>Java synchronized, Go sync.Mutex</td>
                    </tr>
                    <tr>
                      <td><strong>Condition Variable</strong></td>
                      <td>wait()/notify() on a condition</td>
                      <td>Yes</td>
                      <td>N/A (signaling)</td>
                      <td>Used with mutex</td>
                      <td>Waiting for a condition to become true</td>
                    </tr>
                    <tr>
                      <td><strong>Read-Write Lock</strong></td>
                      <td>Multiple readers OR one writer</td>
                      <td>Yes</td>
                      <td>Reader count + writer binary</td>
                      <td>Writer has ownership</td>
                      <td>Read-heavy workloads (caches, config)</td>
                    </tr>
                    <tr>
                      <td><strong>Barrier</strong></td>
                      <td>Block until N threads arrive</td>
                      <td>Yes</td>
                      <td>Threshold count</td>
                      <td>No</td>
                      <td>Parallel computation phases; MapReduce</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Producer-Consumer Problem</h3>
              <p>
                The classic synchronization problem: producers add items to a bounded buffer, consumers remove items. We need a mutex for mutual exclusion and two semaphores for signaling (buffer not full, buffer not empty).
              </p>

              <div className="code-block">
{`// Producer-Consumer with Semaphores (POSIX)
#include <pthread.h>
#include <semaphore.h>

#define BUFFER_SIZE 10

int buffer[BUFFER_SIZE];
int in = 0, out = 0;

sem_t empty;   // Counts empty slots (initially BUFFER_SIZE)
sem_t full;    // Counts full slots (initially 0)
pthread_mutex_t mutex;

void *producer(void *arg) {
    while (1) {
        int item = produce_item();

        sem_wait(&empty);          // Wait for empty slot
        pthread_mutex_lock(&mutex);  // Enter critical section

        buffer[in] = item;
        in = (in + 1) % BUFFER_SIZE;

        pthread_mutex_unlock(&mutex);  // Exit critical section
        sem_post(&full);               // Signal item available
    }
}

void *consumer(void *arg) {
    while (1) {
        sem_wait(&full);             // Wait for available item
        pthread_mutex_lock(&mutex);  // Enter critical section

        int item = buffer[out];
        out = (out + 1) % BUFFER_SIZE;

        pthread_mutex_unlock(&mutex);  // Exit critical section
        sem_post(&empty);              // Signal slot available

        consume_item(item);
    }
}

// Key insight: sem_wait MUST come BEFORE mutex_lock to avoid deadlock!
// If reversed: thread holds mutex -> waits on semaphore -> other threads
// cannot acquire mutex to signal the semaphore -> DEADLOCK`}
              </div>

              <h3>Readers-Writers Problem</h3>
              <div className="code-block">
{`// Readers-Writers with pthread rwlock
#include <pthread.h>

pthread_rwlock_t rwlock;
int shared_data = 0;

void *reader(void *arg) {
    pthread_rwlock_rdlock(&rwlock);  // Multiple readers allowed
    printf("Read: %d\\n", shared_data);
    pthread_rwlock_unlock(&rwlock);
    return NULL;
}

void *writer(void *arg) {
    pthread_rwlock_wrlock(&rwlock);  // Exclusive access
    shared_data++;
    printf("Wrote: %d\\n", shared_data);
    pthread_rwlock_unlock(&rwlock);
    return NULL;
}

// Reader preference: writers may starve
// Writer preference: readers may starve
// Fair: FIFO ordering of lock requests`}
              </div>

              <h3>Priority Inversion</h3>
              <p>
                Priority inversion occurs when a high-priority task is waiting for a lock held by a low-priority task, but a medium-priority task preempts the low-priority task, effectively blocking the high-priority task. This famously caused the Mars Pathfinder mission failure in 1997.
              </p>
              <ul>
                <li><strong>Priority Inheritance:</strong> Temporarily boost the lock-holding low-priority task to the priority of the highest waiting task (used in Mars Pathfinder fix)</li>
                <li><strong>Priority Ceiling:</strong> Each lock has a ceiling priority = max priority of any task that may lock it. Tasks acquiring the lock run at ceiling priority</li>
              </ul>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Modern Concurrency:</strong> Beyond traditional locks, modern systems use lock-free/wait-free data structures (CAS operations, atomics), RCU (Read-Copy-Update) in the Linux kernel, software transactional memory (STM), and actor models (Erlang, Akka). Go uses goroutines + channels ("share memory by communicating"), while Rust enforces thread safety at compile time through its ownership system.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: DEADLOCKS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="deadlocks">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔗</span> Deadlocks
              </h2>

              <p>
                A deadlock occurs when a set of processes are each waiting for a resource held by another process in the set, forming a circular wait. No process can proceed, and the system is stuck unless external intervention occurs.
              </p>

              <h3>Four Necessary Conditions (Coffman Conditions)</h3>
              <p>All four must hold simultaneously for deadlock to occur:</p>
              <ol>
                <li><strong>Mutual Exclusion:</strong> At least one resource is held in a non-sharable mode</li>
                <li><strong>Hold and Wait:</strong> A process holds at least one resource while waiting for additional resources</li>
                <li><strong>No Preemption:</strong> Resources cannot be forcibly taken from a process</li>
                <li><strong>Circular Wait:</strong> There exists a circular chain of processes, each waiting for a resource held by the next</li>
              </ol>

              <h3>Deadlock Handling Strategies</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>Description</th>
                      <th>Condition Broken</th>
                      <th>Overhead</th>
                      <th>Used By</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Prevention</strong></td>
                      <td>Ensure at least one Coffman condition cannot hold</td>
                      <td>Any one of four</td>
                      <td>Varies (can be restrictive)</td>
                      <td>Application design, DB systems</td>
                    </tr>
                    <tr>
                      <td><strong>Avoidance (Banker's)</strong></td>
                      <td>Dynamically check if granting a request leads to unsafe state</td>
                      <td>Circular Wait (proactively)</td>
                      <td>O(n^2 * m) per request</td>
                      <td>Safety-critical systems, some DBs</td>
                    </tr>
                    <tr>
                      <td><strong>Detection + Recovery</strong></td>
                      <td>Allow deadlocks; detect via resource allocation graph; recover</td>
                      <td>None (detect after)</td>
                      <td>Detection: O(n^2), Recovery cost</td>
                      <td>Databases (PostgreSQL, MySQL)</td>
                    </tr>
                    <tr>
                      <td><strong>Ignore (Ostrich)</strong></td>
                      <td>Assume deadlocks are rare; reboot if stuck</td>
                      <td>None</td>
                      <td>Zero overhead</td>
                      <td>Most general-purpose OS (Linux, Windows)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Banker's Algorithm (Deadlock Avoidance)</h3>
              <p>
                Dijkstra's Banker's Algorithm checks if granting a resource request will leave the system in a <strong>safe state</strong> (there exists a sequence in which all processes can complete). If granting would lead to an <strong>unsafe state</strong>, the request is denied.
              </p>

              <div className="code-block">
{`# Banker's Algorithm Implementation
def bankers_algorithm(available, max_need, allocation):
    """
    available: list of available resources [A, B, C]
    max_need:  matrix of maximum need per process
    allocation: matrix of currently allocated resources per process
    Returns: (is_safe, safe_sequence)
    """
    n = len(max_need)      # Number of processes
    m = len(available)      # Number of resource types

    # Calculate need matrix: need[i][j] = max_need[i][j] - allocation[i][j]
    need = [[max_need[i][j] - allocation[i][j] for j in range(m)] for i in range(n)]

    work = available[:]     # Working copy of available
    finish = [False] * n
    safe_sequence = []

    while len(safe_sequence) < n:
        found = False
        for i in range(n):
            if not finish[i]:
                # Check if process i's needs can be satisfied
                if all(need[i][j] <= work[j] for j in range(m)):
                    # Simulate: process i runs to completion, releases resources
                    for j in range(m):
                        work[j] += allocation[i][j]
                    finish[i] = True
                    safe_sequence.append(i)
                    found = True
        if not found:
            return False, []  # Unsafe state (deadlock possible)

    return True, safe_sequence

# Example:
available = [3, 3, 2]
max_need = [
    [7, 5, 3],  # P0
    [3, 2, 2],  # P1
    [9, 0, 2],  # P2
    [2, 2, 2],  # P3
    [4, 3, 3],  # P4
]
allocation = [
    [0, 1, 0],  # P0
    [2, 0, 0],  # P1
    [3, 0, 2],  # P2
    [2, 1, 1],  # P3
    [0, 0, 2],  # P4
]

is_safe, seq = bankers_algorithm(available, max_need, allocation)
print(f"Safe: {is_safe}, Sequence: {seq}")
# Output: Safe: True, Sequence: [1, 3, 4, 0, 2]`}
              </div>

              <h3>Prevention Techniques</h3>
              <ul>
                <li><strong>Break Mutual Exclusion:</strong> Use sharable resources where possible (e.g., read-only files, spooling for printers)</li>
                <li><strong>Break Hold and Wait:</strong> Require processes to request all needed resources at once before starting (reduces utilization); or release all held resources before requesting new ones</li>
                <li><strong>Break No Preemption:</strong> If a process cannot get a needed resource, release all its held resources and retry later (works for CPU, memory; not for printers)</li>
                <li><strong>Break Circular Wait:</strong> Impose a total ordering on resource types. Processes must request resources in increasing order. Most practical prevention technique</li>
              </ul>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> Database deadlock handling is a common follow-up. PostgreSQL uses a deadlock detector that runs periodically, builds a wait-for graph, and detects cycles. When a deadlock is found, one transaction is chosen as the victim and rolled back. MySQL InnoDB uses a similar approach but checks immediately when a lock wait timeout is about to occur.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: FILE SYSTEMS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="file-systems">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📁</span> File Systems
              </h2>

              <p>
                A file system manages how data is stored and retrieved on persistent storage. It provides an abstraction over raw disk blocks, organizing data into files and directories, managing metadata (permissions, timestamps), and ensuring data integrity through journaling or copy-on-write techniques.
              </p>

              <FileSystemDiagram />

              <h3>Inodes</h3>
              <p>
                An <strong>inode</strong> (index node) is a data structure that stores all metadata about a file except its name and content. Each file or directory has exactly one inode, identified by an inode number within the file system.
              </p>
              <ul>
                <li><strong>Metadata stored:</strong> file type, permissions (rwxrwxrwx), owner (uid/gid), size, timestamps (atime, mtime, ctime), link count, block pointers</li>
                <li><strong>Block pointers:</strong> 12 direct pointers + single/double/triple indirect pointers (in ext4, replaced by extents)</li>
                <li><strong>Not stored in inode:</strong> filename (stored in directory entry, which is a mapping of filename to inode number)</li>
                <li><strong>Hard links:</strong> Multiple directory entries pointing to the same inode. File is deleted only when link count reaches 0 and no process has it open</li>
                <li><strong>Soft links (symlinks):</strong> A separate inode containing the path to the target file</li>
              </ul>

              <h3>Directory Structure</h3>
              <p>
                A directory is a special file containing a list of (filename, inode number) pairs. Path resolution (e.g., /home/user/file.txt) involves: look up "/" inode, find "home" entry, look up "home" inode, find "user" entry, look up "user" inode, find "file.txt" entry, return inode number. Each step requires a disk I/O (or dcache hit).
              </p>

              <h3>Journaling</h3>
              <p>
                Journaling prevents file system corruption after crashes by writing metadata changes (and optionally data) to a write-ahead log (journal) before committing them to the main file system structures. On crash recovery, the journal is replayed.
              </p>
              <ul>
                <li><strong>Journal modes (ext4):</strong>
                  <ul>
                    <li><em>journal:</em> Both metadata and data are journaled (safest, slowest)</li>
                    <li><em>ordered:</em> Only metadata journaled, but data is written before metadata (default, good balance)</li>
                    <li><em>writeback:</em> Only metadata journaled, data written in any order (fastest, risk of stale data after crash)</li>
                  </ul>
                </li>
              </ul>

              <h3>File System Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>File System</th>
                      <th>OS</th>
                      <th>Max File Size</th>
                      <th>Max Volume</th>
                      <th>Journaling</th>
                      <th>Copy-on-Write</th>
                      <th>Key Features</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>ext4</strong></td>
                      <td>Linux</td>
                      <td>16 TB</td>
                      <td>1 EB</td>
                      <td>Yes</td>
                      <td>No</td>
                      <td>Extents, delayed allocation, backward compatible</td>
                    </tr>
                    <tr>
                      <td><strong>XFS</strong></td>
                      <td>Linux</td>
                      <td>8 EB</td>
                      <td>8 EB</td>
                      <td>Yes (metadata)</td>
                      <td>No</td>
                      <td>Excellent for large files, parallel I/O, reflink copies</td>
                    </tr>
                    <tr>
                      <td><strong>ZFS</strong></td>
                      <td>Solaris, FreeBSD, Linux</td>
                      <td>16 EB</td>
                      <td>256 ZB</td>
                      <td>N/A (CoW)</td>
                      <td>Yes</td>
                      <td>Checksums, snapshots, RAID-Z, dedup, compression</td>
                    </tr>
                    <tr>
                      <td><strong>BTRFS</strong></td>
                      <td>Linux</td>
                      <td>16 EB</td>
                      <td>16 EB</td>
                      <td>N/A (CoW)</td>
                      <td>Yes</td>
                      <td>Snapshots, subvolumes, checksums, RAID, send/receive</td>
                    </tr>
                    <tr>
                      <td><strong>NTFS</strong></td>
                      <td>Windows</td>
                      <td>16 EB (theory)</td>
                      <td>256 TB</td>
                      <td>Yes</td>
                      <td>No</td>
                      <td>ACLs, encryption (EFS), compression, alternate data streams</td>
                    </tr>
                    <tr>
                      <td><strong>APFS</strong></td>
                      <td>macOS, iOS</td>
                      <td>8 EB</td>
                      <td>8 EB</td>
                      <td>N/A (CoW)</td>
                      <td>Yes</td>
                      <td>Optimized for SSD/Flash, snapshots, encryption, space sharing</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="File System Sequential Read Throughput (NVMe SSD)"
                data={[
                  { label: 'XFS', value: 6800, color: '#3b82f6' },
                  { label: 'ext4', value: 6200, color: '#10b981' },
                  { label: 'BTRFS', value: 5600, color: '#8b5cf6' },
                  { label: 'ZFS', value: 5200, color: '#f59e0b' },
                  { label: 'NTFS', value: 4500, color: '#ef4444' },
                ]}
                maxValue={7000}
                unit=" MB/s"
              />

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Copy-on-Write (CoW) File Systems:</strong> ZFS and BTRFS never overwrite data in place. Instead, they write new data to a new location and update pointers atomically. This provides: (1) instant snapshots (just preserve old pointers), (2) crash consistency without journaling, (3) checksums for data integrity, (4) efficient cloning. The downside is fragmentation over time and write amplification.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: I/O MANAGEMENT
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="io-management">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">💾</span> I/O Management
              </h2>

              <p>
                The I/O subsystem manages communication between the CPU and hardware devices (disks, network cards, keyboards, GPUs). The key challenge is bridging the speed gap between the CPU (nanosecond operations) and I/O devices (microsecond to millisecond operations) while maximizing throughput.
              </p>

              <h3>I/O Methods</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Method</th>
                      <th>Mechanism</th>
                      <th>CPU Involvement</th>
                      <th>When to Use</th>
                      <th>Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Programmed I/O (Polling)</strong></td>
                      <td>CPU repeatedly checks device status register</td>
                      <td>100% (busy-wait loop)</td>
                      <td>Simple devices, very fast I/O</td>
                      <td>Polling keyboard in embedded system</td>
                    </tr>
                    <tr>
                      <td><strong>Interrupt-Driven I/O</strong></td>
                      <td>Device sends interrupt when data is ready</td>
                      <td>Low (only on interrupt)</td>
                      <td>Moderate-speed devices</td>
                      <td>Keyboard, mouse, serial port</td>
                    </tr>
                    <tr>
                      <td><strong>DMA (Direct Memory Access)</strong></td>
                      <td>DMA controller transfers data directly to/from memory</td>
                      <td>Minimal (setup + completion interrupt)</td>
                      <td>High-throughput bulk transfers</td>
                      <td>Disk I/O, network packets, GPU transfers</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Buffering Strategies</h3>
              <ul>
                <li><strong>No Buffering:</strong> Data goes directly from device to user space. Simplest but user process must be ready to receive</li>
                <li><strong>Single Buffering:</strong> Kernel buffer holds data while user processes previous batch. Device writes to buffer, kernel copies to user space</li>
                <li><strong>Double Buffering:</strong> Two buffers alternate -- device fills one while kernel empties the other. Eliminates wait time between transfers</li>
                <li><strong>Circular Buffering:</strong> Ring buffer with producer (device) and consumer (kernel) pointers. Used in network packet handling, audio streaming</li>
              </ul>

              <h3>Async I/O and io_uring</h3>
              <p>
                Traditional I/O models in Linux (read/write, select/poll/epoll) either block the calling thread or require system call overhead for each operation. Modern async I/O solutions:
              </p>

              <div className="code-block">
{`// Evolution of Linux I/O APIs:
//
// 1. Blocking I/O (read/write)
//    - Thread blocks until I/O completes
//    - Simple but wastes threads (one per connection)
//
// 2. Non-blocking I/O + select/poll (1983)
//    - fd set to O_NONBLOCK, multiplex with select()
//    - select: O(n) per call, limited to 1024 fds
//    - poll: O(n) per call, no fd limit
//
// 3. epoll (Linux 2.6, 2002)
//    - Event-driven, O(1) for ready events
//    - epoll_create -> epoll_ctl (add/mod/del) -> epoll_wait
//    - Powers nginx, Node.js, Redis
//    - Still requires syscall per I/O operation
//
// 4. io_uring (Linux 5.1, 2019) - The modern solution
//    - Shared ring buffers between user space and kernel
//    - Submission Queue (SQ): user adds I/O requests
//    - Completion Queue (CQ): kernel posts completions
//    - ZERO syscalls in the fast path (SQPOLL mode)
//    - Batched submissions reduce syscall overhead
//    - Supports: read, write, send, recv, accept, connect, fsync...

// io_uring example (simplified):
struct io_uring ring;
io_uring_queue_init(256, &ring, 0);  // 256-entry queue

// Submit a read request
struct io_uring_sqe *sqe = io_uring_get_sqe(&ring);
io_uring_prep_read(sqe, fd, buf, size, offset);
sqe->user_data = (uint64_t)request_id;  // Tag for identification
io_uring_submit(&ring);  // Submit batch to kernel

// Reap completions
struct io_uring_cqe *cqe;
io_uring_wait_cqe(&ring, &cqe);  // Wait for completion
int bytes_read = cqe->res;
uint64_t id = cqe->user_data;
io_uring_cqe_seen(&ring, cqe);  // Mark as consumed`}
              </div>

              <h3>Disk Scheduling Algorithms</h3>
              <p>
                For rotational hard drives (HDD), the order in which disk requests are served affects performance due to seek time (moving the disk head) and rotational latency. SSDs have uniform access time, making disk scheduling less important.
              </p>
              <ul>
                <li><strong>FCFS:</strong> Serve requests in arrival order. Fair but high average seek time</li>
                <li><strong>SSTF (Shortest Seek Time First):</strong> Serve nearest request. Low seek time but starvation possible</li>
                <li><strong>SCAN (Elevator):</strong> Move head in one direction serving all requests, then reverse. No starvation</li>
                <li><strong>C-SCAN (Circular SCAN):</strong> Move head in one direction, then jump back to start. More uniform wait time</li>
                <li><strong>Linux default:</strong> mq-deadline or BFQ schedulers (multi-queue, deadline-based)</li>
              </ul>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>NVMe and Modern Storage:</strong> NVMe SSDs connect directly to PCIe (bypassing SATA/AHCI), support 64K command queues with 64K commands each, and achieve latencies under 10 microseconds. The Linux block layer was rewritten (blk-mq) to support multi-queue devices, and io_uring was designed specifically for this new reality where syscall overhead dominates actual I/O time.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: INTER-PROCESS COMMUNICATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="ipc">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📡</span> Inter-Process Communication (IPC)
              </h2>

              <p>
                IPC mechanisms allow processes to exchange data and synchronize their actions. The choice of IPC method depends on factors like speed, data volume, whether processes are on the same machine, and the communication pattern (unidirectional vs bidirectional).
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>IPC Method</th>
                      <th>Speed</th>
                      <th>Direction</th>
                      <th>Scope</th>
                      <th>Complexity</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Pipe</strong></td>
                      <td>Fast</td>
                      <td>Unidirectional</td>
                      <td>Related processes</td>
                      <td>Low</td>
                      <td>Shell pipelines (ls | grep), parent-child communication</td>
                    </tr>
                    <tr>
                      <td><strong>Named Pipe (FIFO)</strong></td>
                      <td>Fast</td>
                      <td>Unidirectional/Bidirectional</td>
                      <td>Any process (same host)</td>
                      <td>Low</td>
                      <td>Unrelated process communication, logging daemons</td>
                    </tr>
                    <tr>
                      <td><strong>Shared Memory</strong></td>
                      <td>Fastest</td>
                      <td>Bidirectional</td>
                      <td>Same host</td>
                      <td>High (sync needed)</td>
                      <td>High-throughput data sharing, database buffers</td>
                    </tr>
                    <tr>
                      <td><strong>Message Queue</strong></td>
                      <td>Moderate</td>
                      <td>Bidirectional</td>
                      <td>Same host</td>
                      <td>Moderate</td>
                      <td>Asynchronous messaging, priority messages</td>
                    </tr>
                    <tr>
                      <td><strong>Unix Domain Socket</strong></td>
                      <td>Fast</td>
                      <td>Bidirectional</td>
                      <td>Same host</td>
                      <td>Moderate</td>
                      <td>Database connections (PostgreSQL), Docker daemon</td>
                    </tr>
                    <tr>
                      <td><strong>TCP/UDP Socket</strong></td>
                      <td>Moderate</td>
                      <td>Bidirectional</td>
                      <td>Network (any host)</td>
                      <td>Moderate</td>
                      <td>Distributed systems, web servers, microservices</td>
                    </tr>
                    <tr>
                      <td><strong>Signal</strong></td>
                      <td>Fast</td>
                      <td>Unidirectional</td>
                      <td>Same host</td>
                      <td>Low</td>
                      <td>Process control (SIGTERM, SIGKILL, SIGHUP)</td>
                    </tr>
                    <tr>
                      <td><strong>Memory-Mapped File</strong></td>
                      <td>Fastest</td>
                      <td>Bidirectional</td>
                      <td>Same host</td>
                      <td>High</td>
                      <td>Large file sharing, zero-copy transfers</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Pipes</h3>
              <div className="code-block">
{`// Pipe example: parent writes, child reads
#include <unistd.h>
#include <stdio.h>
#include <string.h>

int main() {
    int pipefd[2];  // pipefd[0] = read end, pipefd[1] = write end
    pipe(pipefd);

    pid_t pid = fork();

    if (pid == 0) {
        // Child: read from pipe
        close(pipefd[1]);  // Close unused write end
        char buf[256];
        int n = read(pipefd[0], buf, sizeof(buf));
        buf[n] = '\\0';
        printf("Child received: %s\\n", buf);
        close(pipefd[0]);
    } else {
        // Parent: write to pipe
        close(pipefd[0]);  // Close unused read end
        const char *msg = "Hello from parent!";
        write(pipefd[1], msg, strlen(msg));
        close(pipefd[1]);
        wait(NULL);
    }
    return 0;
}

// Key pipe characteristics:
// - 64 KB buffer (Linux default)
// - Write to full pipe blocks; read from empty pipe blocks
// - Writing to pipe with no readers -> SIGPIPE
// - Pipe is destroyed when all file descriptors are closed`}
              </div>

              <h3>Shared Memory</h3>
              <div className="code-block">
{`// POSIX Shared Memory Example
#include <sys/mman.h>
#include <fcntl.h>
#include <unistd.h>

// Create shared memory object
int shm_fd = shm_open("/my_shm", O_CREAT | O_RDWR, 0666);
ftruncate(shm_fd, 4096);

// Map into address space
void *ptr = mmap(NULL, 4096, PROT_READ | PROT_WRITE, MAP_SHARED, shm_fd, 0);

// Write data
sprintf(ptr, "Hello from process A!");

// Another process can open the same shared memory:
int shm_fd2 = shm_open("/my_shm", O_RDONLY, 0666);
void *ptr2 = mmap(NULL, 4096, PROT_READ, MAP_SHARED, shm_fd2, 0);
printf("Read: %s\\n", (char *)ptr2);

// Cleanup
munmap(ptr, 4096);
shm_unlink("/my_shm");

// IMPORTANT: Shared memory requires explicit synchronization!
// Use POSIX semaphores, mutexes in shared memory, or futexes`}
              </div>

              <h3>Signals</h3>
              <p>Signals are asynchronous notifications sent to a process. Common signals:</p>
              <ul>
                <li><strong>SIGTERM (15):</strong> Polite termination request (can be caught/handled)</li>
                <li><strong>SIGKILL (9):</strong> Forced termination (cannot be caught or ignored)</li>
                <li><strong>SIGINT (2):</strong> Interrupt from terminal (Ctrl+C)</li>
                <li><strong>SIGSEGV (11):</strong> Segmentation fault (invalid memory access)</li>
                <li><strong>SIGCHLD (17):</strong> Child process terminated (sent to parent)</li>
                <li><strong>SIGHUP (1):</strong> Hangup / reload configuration</li>
                <li><strong>SIGSTOP/SIGCONT:</strong> Pause/resume process (SIGSTOP cannot be caught)</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Signal Safety:</strong> Signal handlers execute in the context of the interrupted thread, which means they can interrupt any code, including malloc(). Only async-signal-safe functions (write, _exit, signal) should be called from signal handlers. The common pattern is to set a volatile sig_atomic_t flag in the handler and check it in the main loop.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: SYSTEM CALLS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="system-calls">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔧</span> System Calls
              </h2>

              <p>
                System calls are the interface between user-space applications and the kernel. They provide controlled access to hardware resources and privileged operations. When a user-space program needs to perform an operation that requires kernel privileges (file I/O, process creation, network communication), it must make a system call.
              </p>

              <h3>User Mode vs Kernel Mode</h3>
              <ul>
                <li><strong>User Mode (Ring 3 on x86):</strong> Restricted privileges. Cannot directly access hardware, modify page tables, or execute privileged instructions. Most application code runs here</li>
                <li><strong>Kernel Mode (Ring 0 on x86):</strong> Full privileges. Can access all memory, hardware, and execute any instruction. Kernel code, drivers, and interrupt handlers run here</li>
                <li><strong>Transition:</strong> User to Kernel via system call (software interrupt), hardware interrupt, or exception. Kernel to User via return from syscall (sysret/iret)</li>
              </ul>

              <h3>System Call Mechanism (x86-64 Linux)</h3>
              <div className="code-block">
{`// How a system call works (x86-64 Linux):
//
// 1. User space: libc wrapper function (e.g., write()) places:
//    - Syscall number in RAX (e.g., write = 1)
//    - Arguments in RDI, RSI, RDX, R10, R8, R9
//    - Execute 'syscall' instruction
//
// 2. CPU: syscall instruction:
//    - Saves user RIP in RCX, user RFLAGS in R11
//    - Loads kernel RIP from MSR_LSTAR (syscall entry point)
//    - Switches to Ring 0 (kernel mode)
//    - Does NOT switch stack automatically (kernel does this)
//
// 3. Kernel: entry_SYSCALL_64 handler:
//    - Switches to kernel stack
//    - Saves user registers on kernel stack
//    - Looks up syscall number in sys_call_table[RAX]
//    - Calls the actual syscall implementation
//    - Restores registers, executes 'sysret' to return to user space
//
// 4. Back in user space: libc wrapper checks return value
//    - Negative return = error (errno = -return_value)

// Common system calls:
// Process: fork, exec, wait, exit, getpid, clone
// File:    open, close, read, write, lseek, stat, fstat
// Directory: mkdir, rmdir, getdents, chdir
// Memory:  mmap, munmap, brk, mprotect
// Network: socket, bind, listen, accept, connect, send, recv
// Signal:  kill, sigaction, sigprocmask
// IPC:     pipe, shmget, semget, msgget
// Time:    gettimeofday, clock_gettime, nanosleep

// Syscall overhead: ~100-200 ns on modern x86-64
// vDSO (virtual Dynamic Shared Object) eliminates syscall
// overhead for some calls: clock_gettime, gettimeofday, getcpu`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Syscall Overhead Reduction:</strong> Linux provides several mechanisms to reduce syscall overhead: (1) <strong>vDSO</strong> maps kernel data into user space for time-related calls (no mode switch needed), (2) <strong>io_uring</strong> uses shared ring buffers for batched I/O without syscalls, (3) <strong>seccomp-BPF</strong> filters syscalls with BPF programs to reduce attack surface. The Spectre/Meltdown mitigations (KPTI) added ~100ns overhead to each syscall due to page table switching.
                </div>
              </div>

              <h3>strace - Tracing System Calls</h3>
              <div className="code-block">
{`# strace - Trace system calls made by a program
$ strace -c ls /tmp     # Summary of syscall counts and times
% time     seconds  usecs/call     calls    errors syscall
 42.86  0.000126         8        15           read
 28.57  0.000084         5        16           close
 14.29  0.000042         3        16           openat
  7.14  0.000021         3         7           fstat
  7.14  0.000021         3         6           mmap
  ...

$ strace -e trace=open,read,write ls    # Filter specific syscalls
$ strace -f -p 1234                      # Trace process and its children
$ strace -T ls                           # Show time spent in each syscall`}
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: KERNEL ARCHITECTURE
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="kernel-architecture">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🏗️</span> Kernel Architecture
              </h2>

              <p>
                The kernel is the core of the operating system that runs in privileged mode and manages all hardware resources. The architectural design of the kernel has profound implications for performance, security, extensibility, and reliability.
              </p>

              <h3>Kernel Architecture Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Architecture</th>
                      <th>Description</th>
                      <th>Performance</th>
                      <th>Reliability</th>
                      <th>Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Monolithic</strong></td>
                      <td>Entire OS runs in kernel space as a single binary. All services (FS, networking, drivers) in one address space</td>
                      <td>Highest (no IPC overhead)</td>
                      <td>Lower (one bug crashes entire kernel)</td>
                      <td>Linux, FreeBSD, traditional Unix</td>
                    </tr>
                    <tr>
                      <td><strong>Microkernel</strong></td>
                      <td>Minimal kernel (IPC, scheduling, memory). Services run as user-space processes</td>
                      <td>Lower (IPC overhead for every service call)</td>
                      <td>Highest (fault isolation between services)</td>
                      <td>Minix 3, seL4, QNX, Mach</td>
                    </tr>
                    <tr>
                      <td><strong>Hybrid</strong></td>
                      <td>Microkernel base with some services in kernel space for performance</td>
                      <td>Good (compromise)</td>
                      <td>Good (partial isolation)</td>
                      <td>Windows NT, macOS (XNU), DragonFly BSD</td>
                    </tr>
                    <tr>
                      <td><strong>Exokernel</strong></td>
                      <td>Minimal kernel that only multiplexes hardware. Applications manage their own abstractions</td>
                      <td>Potentially highest</td>
                      <td>Application-dependent</td>
                      <td>MIT Exokernel (research)</td>
                    </tr>
                    <tr>
                      <td><strong>Unikernel</strong></td>
                      <td>Single-address-space, single-application OS compiled from libraries</td>
                      <td>Very high (no mode switches)</td>
                      <td>Application-specific</td>
                      <td>MirageOS, IncludeOS, Unikraft</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Linux Kernel Overview</h3>
              <p>
                Linux is a monolithic kernel with modular capabilities (loadable kernel modules). Key subsystems:
              </p>
              <ul>
                <li><strong>Process Scheduler:</strong> CFS/EEVDF for normal tasks, SCHED_FIFO/SCHED_RR for real-time, SCHED_DEADLINE for deadline-based scheduling</li>
                <li><strong>Memory Management:</strong> Buddy allocator for page frames, slab/slub allocator for kernel objects, page cache, swap management, OOM killer</li>
                <li><strong>Virtual File System (VFS):</strong> Abstraction layer above concrete file systems (ext4, XFS, NFS). Provides uniform interface: open, read, write, close</li>
                <li><strong>Network Stack:</strong> BSD sockets API, TCP/IP stack, netfilter (iptables/nftables), XDP/eBPF for high-performance packet processing</li>
                <li><strong>Device Drivers:</strong> Character devices (serial, terminal), block devices (disks), network devices. Can be built-in or loadable modules</li>
                <li><strong>Security:</strong> DAC (traditional Unix permissions), MAC (SELinux, AppArmor), capabilities, seccomp-BPF, namespaces</li>
              </ul>

              <div className="code-block">
{`# Linux kernel module example (simplified)
#include <linux/module.h>
#include <linux/kernel.h>
#include <linux/init.h>

MODULE_LICENSE("GPL");
MODULE_AUTHOR("Example");
MODULE_DESCRIPTION("Hello World Kernel Module");

static int __init hello_init(void) {
    printk(KERN_INFO "Hello, Kernel!\\n");
    return 0;  // 0 = success
}

static void __exit hello_exit(void) {
    printk(KERN_INFO "Goodbye, Kernel!\\n");
}

module_init(hello_init);
module_exit(hello_exit);

// Build and load:
// $ make -C /lib/modules/$(uname -r)/build M=$(pwd) modules
// $ sudo insmod hello.ko      # Load module
// $ dmesg | tail              # See printk output
// $ lsmod | grep hello        # Verify loaded
// $ sudo rmmod hello           # Unload module`}
              </div>

              <h3>eBPF (Extended Berkeley Packet Filter)</h3>
              <p>
                eBPF is a revolutionary technology that allows running sandboxed programs in the Linux kernel without modifying kernel source code or loading kernel modules. It is used for observability (tracing, profiling), networking (load balancing, firewalling), and security.
              </p>
              <ul>
                <li><strong>Programs:</strong> Written in C (compiled to eBPF bytecode by Clang), verified by in-kernel verifier for safety</li>
                <li><strong>Attach points:</strong> kprobes, tracepoints, XDP, tc, cgroup, socket</li>
                <li><strong>Maps:</strong> Shared data structures (hash, array, ring buffer) between eBPF programs and user space</li>
                <li><strong>Tools:</strong> Cilium (networking), Falco (security), bcc/bpftrace (tracing), Pixie (observability)</li>
              </ul>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>The Monolithic vs Microkernel Debate:</strong> The famous Torvalds-Tanenbaum debate (1992) argued monolithic (Linux) vs microkernel (Minix). In practice, Linux won through pragmatism: loadable kernel modules provide some modularity, while keeping critical paths in-kernel provides performance. The seL4 microkernel has achieved formal verification (mathematical proof of correctness), making it the gold standard for safety-critical systems (aerospace, autonomous vehicles).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: VIRTUALIZATION & CONTAINERS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="virtualization-containers">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📦</span> Virtualization & Containers
              </h2>

              <p>
                Virtualization allows running multiple operating systems on a single physical machine, while containers provide lightweight process isolation without the overhead of full OS virtualization. Both are fundamental to modern cloud infrastructure.
              </p>

              <h3>Hypervisor Types</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Description</th>
                      <th>Performance</th>
                      <th>Boot Time</th>
                      <th>Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Type 1 (Bare-Metal)</strong></td>
                      <td>Runs directly on hardware. No host OS needed</td>
                      <td>Near-native (2-5% overhead)</td>
                      <td>Seconds</td>
                      <td>KVM, VMware ESXi, Xen, Hyper-V</td>
                    </tr>
                    <tr>
                      <td><strong>Type 2 (Hosted)</strong></td>
                      <td>Runs on top of a host OS as an application</td>
                      <td>Lower (host OS overhead)</td>
                      <td>Seconds to minutes</td>
                      <td>VirtualBox, VMware Workstation, Parallels</td>
                    </tr>
                    <tr>
                      <td><strong>Containers</strong></td>
                      <td>OS-level virtualization using namespaces and cgroups. Share host kernel</td>
                      <td>Native (negligible overhead)</td>
                      <td>Milliseconds</td>
                      <td>Docker, Podman, LXC, containerd</td>
                    </tr>
                    <tr>
                      <td><strong>MicroVMs</strong></td>
                      <td>Lightweight VMs with minimal device model</td>
                      <td>Near-native</td>
                      <td>&lt;125ms</td>
                      <td>Firecracker (AWS Lambda), Cloud Hypervisor</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Linux Namespaces</h3>
              <p>
                Namespaces are the fundamental isolation mechanism for containers. Each namespace provides an isolated view of a specific system resource:
              </p>
              <ul>
                <li><strong>PID namespace:</strong> Process ID isolation. PID 1 inside container is not PID 1 on host. Nested PID trees</li>
                <li><strong>Network namespace:</strong> Isolated network stack (interfaces, routing tables, iptables rules, sockets). Each container gets its own eth0</li>
                <li><strong>Mount namespace:</strong> Isolated filesystem mount points. Container has its own root filesystem (overlayfs)</li>
                <li><strong>UTS namespace:</strong> Isolated hostname and domain name</li>
                <li><strong>IPC namespace:</strong> Isolated System V IPC and POSIX message queues</li>
                <li><strong>User namespace:</strong> Isolated user/group IDs. Root inside container can be unprivileged user on host (rootless containers)</li>
                <li><strong>Cgroup namespace:</strong> Isolated view of cgroup hierarchy</li>
                <li><strong>Time namespace (5.6+):</strong> Isolated system clocks (for container migration)</li>
              </ul>

              <h3>Control Groups (cgroups)</h3>
              <p>
                Cgroups limit and account for resource usage of process groups. They are the resource control mechanism for containers:
              </p>
              <ul>
                <li><strong>cpu:</strong> CPU time allocation (shares, quota, period)</li>
                <li><strong>memory:</strong> Memory limits (soft, hard), OOM control, swap limits</li>
                <li><strong>blkio:</strong> Block I/O bandwidth limits (read/write IOPS, throughput)</li>
                <li><strong>pids:</strong> Maximum number of processes (prevents fork bombs)</li>
                <li><strong>devices:</strong> Device access control (allow/deny specific devices)</li>
                <li><strong>cpuset:</strong> Pin processes to specific CPU cores and NUMA nodes</li>
              </ul>

              <h3>How Docker Works Under the Hood</h3>
              <div className="code-block">
{`# What happens when you run: docker run -it ubuntu bash
#
# 1. Docker client sends request to Docker daemon (dockerd)
#
# 2. Docker daemon (via containerd -> runc) does:
#    a. Pull image (layered filesystem: base + diff layers)
#    b. Create container filesystem using OverlayFS:
#       - Lower layers: read-only image layers
#       - Upper layer: writable container layer
#       - Merged view: union of all layers
#
#    c. Create Linux namespaces:
#       unshare(CLONE_NEWPID | CLONE_NEWNET | CLONE_NEWNS |
#               CLONE_NEWUTS | CLONE_NEWIPC | CLONE_NEWUSER)
#
#    d. Set up cgroups for resource limits:
#       echo $PID > /sys/fs/cgroup/memory/docker/<id>/cgroup.procs
#       echo "512m" > /sys/fs/cgroup/memory/docker/<id>/memory.max
#
#    e. Set up networking:
#       - Create veth pair (virtual ethernet)
#       - One end in container namespace, other in docker0 bridge
#       - Set up NAT rules for outbound traffic
#
#    f. Set up seccomp profile (block dangerous syscalls)
#    g. Set up AppArmor/SELinux profile
#    h. pivot_root to container filesystem
#    i. Execute /bin/bash as PID 1 in the container

# Container networking modes:
# - bridge (default): docker0 bridge, NAT for external access
# - host: share host network namespace (no isolation)
# - none: no networking
# - overlay: multi-host networking (Docker Swarm, Kubernetes)
# - macvlan: container gets its own MAC address on physical network

# OverlayFS layer example:
# Image:     [base-ubuntu] -> [apt-get install python] -> [COPY app.py]
# Container: [writable layer]  <- copy-on-write for modifications
# Merged:    [unified view of all layers]`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Containers are NOT VMs:</strong> Containers share the host kernel, which means: (1) a kernel vulnerability affects all containers, (2) you cannot run a Windows container on Linux (without a VM), (3) containers are faster to start but have weaker isolation. For stronger isolation with container ergonomics, use gVisor (user-space kernel), Kata Containers (lightweight VMs), or Firecracker microVMs (used by AWS Lambda and Fargate).
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Container Security:</strong> Running containers as root is dangerous. Best practices: (1) Use rootless containers (user namespace mapping), (2) Apply seccomp profiles to block unnecessary syscalls, (3) Use read-only filesystems where possible, (4) Drop all capabilities and add only needed ones, (5) Scan images for vulnerabilities (Trivy, Grype), (6) Use distroless or scratch base images to minimize attack surface.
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
                These questions cover the full spectrum of operating systems topics encountered in systems engineering interviews. Each question includes a brief answer hint to guide your preparation. Practice explaining these concepts concisely and with concrete examples.
              </p>

              <div className="note note--info">
                <span className="note__icon">🧠</span>
                <div className="note__content">
                  <strong>Process Management & Scheduling (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>What is the difference between a process and a thread?</strong> <em>Process has own address space (isolated); thread shares address space within a process (shared heap, own stack). Process creation is heavier (fork+COW). Thread context switch is cheaper (no TLB flush with PCID). One thread crash kills the whole process.</em></li>
                    <li><strong>Explain the fork() system call and Copy-on-Write.</strong> <em>fork() creates a child process as a copy of the parent. With CoW, child shares parent's physical pages (marked read-only). Only when either writes does the kernel copy the page. Makes fork() nearly free for large processes. vfork() skips this for immediate exec().</em></li>
                    <li><strong>What is a zombie process? How do you prevent them?</strong> <em>A process that has terminated but whose parent hasn't called wait() to collect its exit status. The PCB remains in the kernel. Prevent by: calling wait()/waitpid(), using SIGCHLD handler with SA_NOCLDWAIT, or using double-fork (grandchild is adopted by init).</em></li>
                    <li><strong>Compare CFS and MLFQ scheduling.</strong> <em>CFS uses vruntime in a red-black tree, O(log n) pick-next, weight-based fairness (nice values). MLFQ uses priority queues with feedback (CPU-bound demoted, I/O-bound promoted). CFS is simpler and avoids gaming. MLFQ requires tuning (quantum sizes, boost period).</em></li>
                    <li><strong>What is priority inversion? How is it solved?</strong> <em>High-priority task blocked on lock held by low-priority task, while medium-priority task preempts the low-priority one. Solutions: priority inheritance (boost holder to waiter's priority), priority ceiling (lock has fixed ceiling). Mars Pathfinder failure was caused by this.</em></li>
                    <li><strong>Explain the difference between preemptive and non-preemptive scheduling.</strong> <em>Preemptive: OS can forcibly take CPU from running process (timer interrupt). Non-preemptive (cooperative): process runs until it voluntarily yields. Preemptive needed for interactive systems (RR, CFS). Non-preemptive simpler but allows hogging (FCFS, SJF).</em></li>
                    <li><strong>What is a context switch and what happens during one?</strong> <em>CPU switches from one process/thread to another. Steps: save current registers to PCB, save stack pointer, switch page tables (if process switch), load new registers from next PCB, flush/tag TLB. Costs 1-10us. Thread switches skip page table swap.</em></li>
                    <li><strong>How does the Linux OOM Killer work?</strong> <em>When physical memory is exhausted, the OOM Killer selects a process to kill based on a badness score (oom_score). Factors: memory usage, nice value, whether it is a privileged process. The process with highest score is killed. oom_score_adj (-1000 to 1000) can tune per-process.</em></li>
                    <li><strong>What are orphan processes and how are they handled?</strong> <em>When a parent process terminates before its children, the children become orphans. The init process (PID 1) or systemd adopts them and calls wait() when they terminate. Orphans are not harmful; zombies (uncollected exit status) are the real concern.</em></li>
                    <li><strong>Explain process scheduling in a multi-core system.</strong> <em>Each core has its own run queue. The scheduler handles: load balancing (migrate processes between cores), CPU affinity (pin processes to cores), NUMA awareness (prefer local memory), cache awareness (minimize migration to keep caches warm). Linux uses per-CPU CFS + periodic rebalancing.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🔬</span>
                <div className="note__content">
                  <strong>Memory Management (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain virtual memory and why it exists.</strong> <em>Virtual memory gives each process an isolated address space independent of physical RAM. Benefits: isolation (security), overcommit (more virtual than physical), shared libraries (map same physical pages), memory-mapped files. Hardware MMU translates virtual to physical addresses using page tables.</em></li>
                    <li><strong>What is a TLB and why is it critical for performance?</strong> <em>Translation Lookaside Buffer: hardware cache of recent virtual-to-physical translations. Without TLB, each memory access requires 4-5 page table walks. TLB hit rate typically 99%+. TLB miss costs 10-100+ cycles. Huge pages (2MB/1GB) improve TLB coverage. PCID avoids TLB flush on context switch.</em></li>
                    <li><strong>Compare paging and segmentation.</strong> <em>Paging: fixed-size pages (4KB), no external fragmentation, internal fragmentation (last page). Segmentation: variable-size segments (code, data, stack), logical organization, external fragmentation. Modern x86-64 uses paging only (flat segments). Paging with multi-level tables is standard.</em></li>
                    <li><strong>Explain the Clock (Second Chance) page replacement algorithm.</strong> <em>FIFO with a reference bit. Circular buffer of pages. When evicting: if reference bit = 1, clear it and advance (second chance). If reference bit = 0, evict this page. Approximates LRU at much lower cost. Linux uses a variant (two-list with active/inactive).</em></li>
                    <li><strong>What is Belady's Anomaly?</strong> <em>With FIFO page replacement, increasing the number of frames can paradoxically increase page faults. Classic example: 1,2,3,4,1,2,5,1,2,3,4,5 with 3 frames = 9 faults, 4 frames = 10 faults. Does NOT occur with LRU or OPT (stack algorithms).</em></li>
                    <li><strong>What is thrashing and how do you detect/prevent it?</strong> <em>When a process spends more time paging than executing because its working set exceeds available physical memory. Detect: high page fault rate + high disk I/O + low CPU utilization. Prevent: working set model (allocate enough frames per process), local replacement, admission control, adding more RAM.</em></li>
                    <li><strong>Explain demand paging vs prepaging.</strong> <em>Demand paging: pages loaded only on first access (page fault). Pure demand paging starts with zero pages loaded. Prepaging: predict and preload pages before they are needed (spatial locality). Linux uses readahead for sequential file access. Trade-off: demand paging = less memory waste; prepaging = fewer faults.</em></li>
                    <li><strong>How does the buddy allocator work?</strong> <em>Linux physical page allocator. Memory divided into blocks of power-of-2 sizes. To allocate n pages: find smallest block &gt;= n. If too large, split into two "buddies" and try again. To free: merge with buddy if buddy is also free (coalescing). O(log n) allocation, minimizes external fragmentation.</em></li>
                    <li><strong>What is the slab allocator and why is it used?</strong> <em>Kernel object cache allocator built on top of buddy allocator. Pre-allocates pools of fixed-size objects (task_struct, inode, etc.). Avoids repeated allocation/deallocation overhead. Maintains per-CPU caches for fast allocation. SLUB is the default in modern Linux (simpler than original SLAB).</em></li>
                    <li><strong>Explain NUMA and its implications for OS design.</strong> <em>Non-Uniform Memory Access: each CPU has local memory (fast) and can access remote memory (slower). OS must be NUMA-aware: allocate memory on the node where the process runs, schedule processes near their memory, use CPU affinity. numactl and mbind() control placement. Critical for database servers.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🔒</span>
                <div className="note__content">
                  <strong>Concurrency & Synchronization (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>What is a race condition? Give a real-world example.</strong> <em>When program behavior depends on the timing/ordering of concurrent operations. Example: two threads incrementing a counter (read-modify-write is not atomic). TOCTOU (time-of-check-time-of-use) race in file access: check permission, then open -- file could change between check and open.</em></li>
                    <li><strong>Compare mutex vs semaphore.</strong> <em>Mutex: binary lock with ownership (only holder can unlock), supports priority inheritance, for mutual exclusion. Semaphore: counting variable, no ownership (any thread can signal), for resource counting/signaling. Use mutex for protecting critical sections; semaphore for producer-consumer, connection pools.</em></li>
                    <li><strong>What is a spinlock and when should you use it?</strong> <em>Lock where the waiting thread busy-waits (spins) instead of sleeping. Use for: very short critical sections, kernel code (cannot sleep in interrupt context), multicore systems. Never use on single-core (spinning wastes the only CPU). Linux kernel uses spinlock_t extensively.</em></li>
                    <li><strong>Explain the dining philosophers problem and its solutions.</strong> <em>5 philosophers, 5 forks, each needs 2 forks to eat. Deadlock if all pick up left fork simultaneously. Solutions: (1) resource ordering (pick lower-numbered fork first), (2) limit to 4 philosophers at table (semaphore), (3) pick up both forks atomically, (4) Chandy/Misra solution (message passing).</em></li>
                    <li><strong>What is a futex and how does it work?</strong> <em>Fast User-space Mutex. Combines atomic user-space operations (no syscall in uncontended case) with kernel-space wait queue (for contended case). On lock: atomic CAS in user space. If fails (contended), syscall futex(FUTEX_WAIT). On unlock: atomic set in user space, then futex(FUTEX_WAKE) if waiters. Most pthread_mutex implementations use futexes.</em></li>
                    <li><strong>What is Read-Copy-Update (RCU)?</strong> <em>Lock-free synchronization mechanism in the Linux kernel. Readers access data without locks (zero overhead). Writers create a copy, modify it, atomically swap pointer, wait for all current readers to finish (grace period), then free old data. Perfect for read-mostly data (routing tables, module lists). O(1) reads.</em></li>
                    <li><strong>Explain memory ordering and memory barriers.</strong> <em>CPUs and compilers reorder memory operations for performance. Memory barriers (fences) enforce ordering: rmb() (reads before barrier complete before reads after), wmb() (writes), mb() (both). x86 has strong ordering (TSO) but ARM/RISC-V have weak ordering (need explicit barriers). C11/C++11 atomics provide portable ordering.</em></li>
                    <li><strong>What is a condition variable and how does it differ from a semaphore?</strong> <em>Condition variable: used with a mutex, allows thread to wait for a condition (while loop). wait() atomically releases mutex and sleeps. signal() wakes one waiter, broadcast() wakes all. Unlike semaphore, CV has no count -- signal with no waiters is lost. Always check condition in a while loop (spurious wakeups).</em></li>
                    <li><strong>What is lock-free programming?</strong> <em>Designing concurrent data structures using atomic operations (CAS -- compare-and-swap) instead of locks. At least one thread makes progress in finite steps. Wait-free: ALL threads make progress. Examples: lock-free queue (Michael-Scott), lock-free stack (Treiber). Harder to implement correctly but eliminates deadlock/priority inversion.</em></li>
                    <li><strong>How does Go handle concurrency differently from C/pthreads?</strong> <em>Go uses goroutines (green threads) multiplexed onto OS threads by the Go runtime (M:N threading). Communication via channels ("share memory by communicating"). select statement for multiplexing channels. Much cheaper than OS threads (~2KB stack vs 8MB). Go runtime handles scheduling, preemption (since Go 1.14), and work stealing.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">📁</span>
                <div className="note__content">
                  <strong>File Systems & I/O (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>What is an inode? What information does it contain?</strong> <em>Index node storing file metadata: type, permissions, owner, size, timestamps (atime/mtime/ctime), link count, block pointers (direct + indirect). Does NOT contain filename (stored in directory entry). Multiple filenames can point to same inode (hard links). Inode number is unique within a filesystem.</em></li>
                    <li><strong>Explain journaling in file systems.</strong> <em>Write-ahead logging for crash recovery. Before modifying FS structures, write changes to a journal. On crash, replay journal. Modes: journal (data+metadata, safest, slowest), ordered (metadata journaled, data written first, default for ext4), writeback (metadata only, fastest, data may be stale after crash).</em></li>
                    <li><strong>Compare hard links vs soft links.</strong> <em>Hard link: another directory entry pointing to same inode. Same inode number, link count incremented. Cannot cross filesystem boundaries. Cannot link to directories (avoid cycles). Soft link (symlink): separate inode containing target path. Can cross filesystems, can link to directories, breaks if target deleted (dangling symlink).</em></li>
                    <li><strong>How does ext4 differ from ext3?</strong> <em>ext4: extents (contiguous block ranges) instead of indirect block pointers, delayed allocation, multiblock allocation, faster fsck (checksummed journal), larger filesystem (1EB), larger file (16TB), nanosecond timestamps, persistent pre-allocation (fallocate). Backward-compatible mount of ext3.</em></li>
                    <li><strong>What is DMA and why is it important?</strong> <em>Direct Memory Access: hardware controller transfers data between device and memory without CPU involvement. CPU sets up DMA descriptor (source, destination, size), DMA controller handles transfer, sends interrupt on completion. Essential for high-throughput I/O (disk, network). Without DMA, CPU would waste cycles on byte-by-byte transfers.</em></li>
                    <li><strong>Explain the difference between select, poll, epoll, and io_uring.</strong> <em>select: O(n) per call, 1024 fd limit. poll: O(n) per call, no fd limit. epoll: O(1) for ready events, edge/level triggered. All three still need syscalls per I/O operation. io_uring: shared ring buffers, zero syscalls in fast path, batched submissions, supports all I/O types. io_uring is the future of Linux I/O.</em></li>
                    <li><strong>What is the page cache?</strong> <em>Linux caches disk data in unused RAM pages. Reads check page cache first (hit = no disk I/O). Writes go to page cache (dirty pages flushed by writeback threads). Uses all available RAM -- not wasted memory. Page cache is the main reason "free" shows low available memory on Linux. Drop with: echo 3 &gt; /proc/sys/vm/drop_caches.</em></li>
                    <li><strong>How do copy-on-write file systems (ZFS, BTRFS) work?</strong> <em>Never overwrite data in place. Writes go to new blocks, then atomically update pointers (Merkle tree). Benefits: instant snapshots (preserve old pointers), checksums (detect silent corruption), atomic transactions. Downsides: fragmentation over time, write amplification, no in-place updates means WAL overhead.</em></li>
                    <li><strong>What is the VFS layer in Linux?</strong> <em>Virtual File System: abstraction layer providing uniform interface (open, read, write, stat) regardless of underlying filesystem (ext4, XFS, NFS, procfs). Each FS implements operations via function pointers in inode_operations, file_operations, super_operations. VFS manages dcache (directory entry cache) and inode cache.</em></li>
                    <li><strong>Explain disk scheduling algorithms (SCAN, C-SCAN, SSTF).</strong> <em>For HDDs with seek time. SSTF: serve nearest request (good throughput, starvation risk). SCAN (elevator): sweep in one direction then reverse (fair, moderate throughput). C-SCAN: sweep one direction, jump back to start (uniform wait). Linux: mq-deadline or BFQ (multi-queue aware). SSDs use noop/none (uniform access time).</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">🏗️</span>
                <div className="note__content">
                  <strong>Kernel, IPC & System Calls (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare monolithic kernel vs microkernel.</strong> <em>Monolithic: all services in kernel space (faster, one bug crashes all). Microkernel: minimal kernel, services in user space (slower due to IPC, better isolation). Linux is monolithic with loadable modules. Windows NT is hybrid. seL4 is a formally verified microkernel. Practical trade-off: performance vs reliability.</em></li>
                    <li><strong>What happens when you make a system call?</strong> <em>User space: load syscall number in RAX, args in registers, execute syscall instruction. CPU: switch to Ring 0, jump to kernel entry point. Kernel: save user registers, look up handler in sys_call_table[RAX], execute handler, restore registers, sysret back to user space. Cost: ~100-200ns on x86-64.</em></li>
                    <li><strong>What are Linux namespaces and how do containers use them?</strong> <em>Namespaces isolate system resources: PID (process IDs), network (interfaces, routing), mount (filesystem), UTS (hostname), IPC (message queues), user (uid/gid mapping). Docker creates a new namespace for each type. Combined with cgroups (resource limits) and overlayfs (filesystem), namespaces make containers possible.</em></li>
                    <li><strong>Explain cgroups and how they limit resources.</strong> <em>Control Groups: hierarchical resource accounting and limiting. Controllers: cpu (shares/quota), memory (hard/soft limits, OOM), blkio (disk I/O), pids (max processes), cpuset (CPU pinning). cgroup v2 unified hierarchy. Kubernetes uses cgroups for pod resource limits. Writing PID to cgroup.procs adds process to group.</em></li>
                    <li><strong>How does Docker networking work?</strong> <em>Default bridge mode: docker0 bridge on host, veth pairs connecting each container. Container gets IP in 172.17.0.0/16 subnet. Outbound NAT via iptables. Port mapping for inbound (-p 8080:80). Other modes: host (shared network), none, overlay (multi-host, VXLAN), macvlan (own MAC on physical network).</em></li>
                    <li><strong>What is eBPF and why is it revolutionary?</strong> <em>Extended Berkeley Packet Filter: run sandboxed programs in kernel without modules or kernel recompilation. Verifier ensures safety (no infinite loops, valid memory access). Attach to kprobes, tracepoints, XDP, cgroup. Use cases: networking (Cilium), observability (bpftrace), security (Falco). Enables kernel programmability safely.</em></li>
                    <li><strong>Compare pipes, shared memory, and sockets for IPC.</strong> <em>Pipes: unidirectional, 64KB buffer, related processes (or named pipe for unrelated). Shared memory: fastest (no copy), requires explicit synchronization, same host. Sockets: bidirectional, works across network, protocol overhead. Choose: shared memory for throughput, sockets for distributed systems, pipes for simple parent-child.</em></li>
                    <li><strong>What is the difference between a signal and an interrupt?</strong> <em>Interrupt: hardware mechanism notifying CPU of an external event (disk I/O complete, timer tick). Handled by kernel interrupt handler. Signal: software mechanism for notifying a process (SIGTERM, SIGSEGV). Handled by user-space signal handler. Signals are delivered asynchronously. SIGKILL/SIGSTOP cannot be caught.</em></li>
                    <li><strong>Explain how Firecracker microVMs work.</strong> <em>Minimal virtual machine monitor using KVM. Stripped-down device model (no USB, GPU, PCI). Boots in under 125ms, ~5MB memory overhead. Used by AWS Lambda and Fargate. Provides VM-level isolation (separate kernel) with container-like startup speed. Each Lambda function runs in its own microVM for security.</em></li>
                    <li><strong>What is the difference between user threads and kernel threads?</strong> <em>User threads: managed by user-space library (green threads), invisible to kernel, no syscall for creation, kernel schedules the entire process. Kernel threads: managed by OS, each gets scheduled independently, creation requires syscall (clone). M:N threading (Go runtime) maps M user threads to N kernel threads for best of both.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💻</span>
                <div className="note__content">
                  <strong>Deadlocks & Advanced Topics (6 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>State the four necessary conditions for deadlock.</strong> <em>Coffman conditions (all four must hold): (1) Mutual Exclusion: resource held exclusively. (2) Hold and Wait: process holds resources while waiting for more. (3) No Preemption: resources cannot be forcibly taken. (4) Circular Wait: circular chain of processes waiting. Break any one to prevent deadlock.</em></li>
                    <li><strong>Explain the Banker's Algorithm with an example.</strong> <em>Deadlock avoidance: before granting a request, check if system remains in safe state (exists a sequence where all processes can finish). Maintain: Available, Max, Allocation, Need matrices. Simulate: find a process whose need &lt;= available, "finish" it (release resources), repeat. If all finish = safe. O(n^2*m) per request.</em></li>
                    <li><strong>How do databases handle deadlocks?</strong> <em>Detection + recovery: build wait-for graph, detect cycles periodically. PostgreSQL: runs deadlock detector, rolls back one transaction (victim). MySQL InnoDB: immediate detection when lock wait timeout, rolls back smallest transaction. Prevention: lock ordering (consistent order), short transactions, lock timeouts.</em></li>
                    <li><strong>What is a livelock and how does it differ from deadlock?</strong> <em>Livelock: processes are not blocked but make no progress because they keep changing state in response to each other (like two people in a hallway sidestepping the same way). Unlike deadlock, processes are active but not progressing. Solution: add randomized delays (like Ethernet CSMA/CD backoff).</em></li>
                    <li><strong>Explain POSIX real-time scheduling (SCHED_FIFO, SCHED_RR).</strong> <em>SCHED_FIFO: highest-priority runnable task runs until it blocks or yields. No time slicing. SCHED_RR: like FIFO but with time quantum for same-priority tasks. Both have static priorities 1-99 (higher than SCHED_NORMAL). SCHED_DEADLINE: earliest deadline first, guarantees timing. Used for: audio processing, robotics, industrial control.</em></li>
                    <li><strong>How does the Linux kernel handle out-of-memory situations?</strong> <em>Sequence: (1) try to reclaim page cache and slab caches, (2) swap out anonymous pages, (3) compact memory (defragmentation), (4) if still insufficient, invoke OOM killer. OOM killer scores processes by memory usage, nice value, and oom_score_adj. Selected process receives SIGKILL. Kubernetes pods get OOMKilled when exceeding memory limits.</em></li>
                  </ol>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 14: REFERENCES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="references">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📖</span> References & Further Reading
              </h2>

              <h3>Foundational Textbooks</h3>
              <ul>
                <li><strong>"Operating System Concepts"</strong> by Silberschatz, Galvin, Gagne (the "Dinosaur Book") - The definitive OS textbook covering processes, memory, file systems, and security. Essential for academic understanding.</li>
                <li><strong>"Operating Systems: Three Easy Pieces"</strong> (OSTEP) by Remzi and Andrea Arpaci-Dusseau - Free online textbook with excellent explanations of virtualization, concurrency, and persistence. Highly recommended for self-study.</li>
                <li><strong>"Modern Operating Systems"</strong> by Andrew Tanenbaum - Comprehensive coverage including Minix, with strong emphasis on design principles and microkernel architecture.</li>
                <li><strong>"Linux Kernel Development"</strong> by Robert Love - Practical guide to Linux kernel internals: process scheduling, memory management, VFS, block I/O, and synchronization.</li>
                <li><strong>"Understanding the Linux Kernel"</strong> by Daniel Bovet and Marco Cesati - Deep dive into Linux kernel data structures and algorithms, ideal for kernel developers.</li>
              </ul>

              <h3>Advanced & Specialized</h3>
              <ul>
                <li><strong>"Systems Performance: Enterprise and the Cloud"</strong> by Brendan Gregg - The bible of performance analysis covering CPU, memory, filesystems, networking, and observability tools (perf, eBPF).</li>
                <li><strong>"BPF Performance Tools"</strong> by Brendan Gregg - Comprehensive guide to eBPF-based performance analysis and observability on Linux.</li>
                <li><strong>"The Design and Implementation of the FreeBSD Operating System"</strong> by McKusick et al. - Deep dive into a production Unix OS, covering process management, memory, I/O, and networking.</li>
                <li><strong>"Is Parallel Programming Hard?"</strong> by Paul McKenney - Advanced concurrency, memory ordering, RCU, and lock-free programming from the Linux kernel maintainer of RCU.</li>
              </ul>

              <h3>Online Resources</h3>
              <ul>
                <li><strong>OSTEP (ostep.org)</strong> - Free online textbook with excellent chapter-by-chapter coverage of OS fundamentals.</li>
                <li><strong>MIT 6.828 (Operating Systems Engineering)</strong> - xv6 teaching OS, lab assignments building a real OS kernel from scratch.</li>
                <li><strong>Linux kernel documentation (kernel.org/doc)</strong> - Official documentation for all kernel subsystems.</li>
                <li><strong>Brendan Gregg's blog (brendangregg.com)</strong> - Performance analysis methodology, flame graphs, eBPF tools, and systems tuning.</li>
                <li><strong>LWN.net</strong> - In-depth coverage of Linux kernel development, new features, and design discussions.</li>
                <li><strong>Julia Evans' blog (jvns.ca)</strong> - Accessible explanations of systems concepts, networking, and Linux internals with illustrations.</li>
                <li><strong>The Linux Programming Interface (TLPI) by Michael Kerrisk</strong> - Comprehensive guide to Linux/POSIX system programming and APIs.</li>
              </ul>

              <h3>Tools & Utilities</h3>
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
                      <td><strong>Process Analysis</strong></td>
                      <td>ps, top, htop, pidstat, pstree, strace, ltrace</td>
                    </tr>
                    <tr>
                      <td><strong>Memory Analysis</strong></td>
                      <td>free, vmstat, pmap, /proc/meminfo, valgrind, smem</td>
                    </tr>
                    <tr>
                      <td><strong>CPU Profiling</strong></td>
                      <td>perf, mpstat, sar, turbostat, cpufreq-info</td>
                    </tr>
                    <tr>
                      <td><strong>I/O Analysis</strong></td>
                      <td>iostat, iotop, blktrace, fio, ioping</td>
                    </tr>
                    <tr>
                      <td><strong>Network Analysis</strong></td>
                      <td>ss, netstat, tcpdump, wireshark, iperf3, nmap</td>
                    </tr>
                    <tr>
                      <td><strong>Filesystem</strong></td>
                      <td>df, du, lsof, fsck, debugfs, filefrag, xfs_info</td>
                    </tr>
                    <tr>
                      <td><strong>eBPF / Tracing</strong></td>
                      <td>bpftrace, bcc tools, perf trace, ftrace, SystemTap</td>
                    </tr>
                    <tr>
                      <td><strong>Container Tools</strong></td>
                      <td>docker, podman, runc, containerd, cri-o, buildah, skopeo</td>
                    </tr>
                    <tr>
                      <td><strong>Virtualization</strong></td>
                      <td>QEMU, KVM, libvirt, virsh, virt-manager, Firecracker</td>
                    </tr>
                    <tr>
                      <td><strong>Kernel Debugging</strong></td>
                      <td>dmesg, journalctl, /proc, /sys, kgdb, crash, kdump</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Understand the fundamentals:</strong> Be able to explain processes, threads, context switches, virtual memory, and page tables from first principles on a whiteboard.</li>
                    <li><strong>Know scheduling cold:</strong> Compare FCFS, SJF, RR, MLFQ, and CFS. Calculate turnaround and waiting times for example workloads. Understand real-time scheduling.</li>
                    <li><strong>Practice concurrency problems:</strong> Implement producer-consumer, readers-writers, and dining philosophers. Understand mutex vs semaphore vs condition variable. Know what a deadlock is and how to prevent it.</li>
                    <li><strong>Know Linux internals:</strong> Be comfortable with system calls, the /proc filesystem, strace, and basic kernel concepts. Understand how containers work (namespaces + cgroups).</li>
                    <li><strong>Build something:</strong> Write a simple shell, implement a memory allocator (malloc), or build a threading library. Hands-on experience is invaluable.</li>
                    <li><strong>Use the tools:</strong> Practice with strace, perf, top, vmstat, and iostat on real workloads. Being able to diagnose performance issues is highly valued.</li>
                    <li><strong>Connect to systems design:</strong> OS concepts underpin distributed systems. Be ready to explain how OS scheduling informs container orchestration, how virtual memory relates to database buffer pools, and how IPC mechanisms scale to network protocols.</li>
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

export default OSFundamentals;
