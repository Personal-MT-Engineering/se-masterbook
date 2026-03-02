import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'big-o', label: 'Big-O Notation' },
  { id: 'arrays-strings', label: 'Arrays & Strings' },
  { id: 'linked-lists', label: 'Linked Lists' },
  { id: 'stacks-queues', label: 'Stacks & Queues' },
  { id: 'hash-tables', label: 'Hash Tables' },
  { id: 'trees', label: 'Trees' },
  { id: 'heaps', label: 'Heaps & Priority Queues' },
  { id: 'graphs', label: 'Graphs' },
  { id: 'sorting', label: 'Sorting Algorithms' },
  { id: 'dynamic-programming', label: 'Dynamic Programming' },
  { id: 'greedy', label: 'Greedy Algorithms' },
  { id: 'sliding-window', label: 'Sliding Window & Two Pointers' },
  { id: 'recursion-backtracking', label: 'Recursion & Backtracking' },
  { id: 'bit-manipulation', label: 'Bit Manipulation' },
  { id: 'interview-patterns', label: 'Common Interview Patterns' },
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

/* ─── Binary Tree Types Diagram ─── */
function BinaryTreeDiagram() {
  const [hoveredNode, setHoveredNode] = useState(null);

  const nodeStyle = (id, fill) => ({
    r: 18,
    fill: hoveredNode === id ? fill : `${fill}aa`,
    stroke: hoveredNode === id ? '#fff' : fill,
    strokeWidth: hoveredNode === id ? 2.5 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Binary Tree Types: BST vs AVL vs Red-Black Tree</div>
      <svg viewBox="0 0 820 380" style={{ width: '100%', maxWidth: 820 }}>
        <defs>
          <marker id="tree-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* BST Section */}
        <text x={140} y={25} textAnchor="middle" fill="#3b82f6" fontSize={14} fontWeight={700}>Binary Search Tree</text>
        <text x={140} y={42} textAnchor="middle" fill="#64748b" fontSize={10}>(unbalanced)</text>

        {/* BST edges */}
        <line x1={140} y1={78} x2={90} y2={128} stroke="#475569" strokeWidth={1.5} />
        <line x1={140} y1={78} x2={190} y2={128} stroke="#475569" strokeWidth={1.5} />
        <line x1={90} y1={158} x2={60} y2={198} stroke="#475569" strokeWidth={1.5} />
        <line x1={90} y1={158} x2={120} y2={198} stroke="#475569" strokeWidth={1.5} />
        <line x1={190} y1={158} x2={220} y2={198} stroke="#475569" strokeWidth={1.5} />
        <line x1={60} y1={228} x2={40} y2={268} stroke="#475569" strokeWidth={1.5} />

        {/* BST nodes */}
        <motion.circle {...nodeStyle('bst-8', '#3b82f6')} cx={140} cy={65} onMouseEnter={() => setHoveredNode('bst-8')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={140} y={70} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>8</text>

        <motion.circle {...nodeStyle('bst-3', '#3b82f6')} cx={90} cy={145} onMouseEnter={() => setHoveredNode('bst-3')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={90} y={150} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>3</text>

        <motion.circle {...nodeStyle('bst-10', '#3b82f6')} cx={190} cy={145} onMouseEnter={() => setHoveredNode('bst-10')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={190} y={150} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>10</text>

        <motion.circle {...nodeStyle('bst-1', '#3b82f6')} cx={60} cy={215} onMouseEnter={() => setHoveredNode('bst-1')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={60} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>1</text>

        <motion.circle {...nodeStyle('bst-6', '#3b82f6')} cx={120} cy={215} onMouseEnter={() => setHoveredNode('bst-6')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={120} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>6</text>

        <motion.circle {...nodeStyle('bst-14', '#3b82f6')} cx={220} cy={215} onMouseEnter={() => setHoveredNode('bst-14')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={220} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>14</text>

        <motion.circle {...nodeStyle('bst-0', '#3b82f6')} cx={40} cy={280} onMouseEnter={() => setHoveredNode('bst-0')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={40} y={285} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>0</text>

        <text x={140} y={330} textAnchor="middle" fill="#94a3b8" fontSize={10}>Left child &lt; Parent &lt; Right child</text>
        <text x={140} y={348} textAnchor="middle" fill="#64748b" fontSize={9}>Worst case O(n) if skewed</text>

        {/* AVL Section */}
        <text x={430} y={25} textAnchor="middle" fill="#10b981" fontSize={14} fontWeight={700}>AVL Tree</text>
        <text x={430} y={42} textAnchor="middle" fill="#64748b" fontSize={10}>(self-balancing, height diff &le; 1)</text>

        {/* AVL edges */}
        <line x1={430} y1={78} x2={380} y2={128} stroke="#475569" strokeWidth={1.5} />
        <line x1={430} y1={78} x2={480} y2={128} stroke="#475569" strokeWidth={1.5} />
        <line x1={380} y1={158} x2={355} y2={198} stroke="#475569" strokeWidth={1.5} />
        <line x1={380} y1={158} x2={405} y2={198} stroke="#475569" strokeWidth={1.5} />
        <line x1={480} y1={158} x2={455} y2={198} stroke="#475569" strokeWidth={1.5} />
        <line x1={480} y1={158} x2={505} y2={198} stroke="#475569" strokeWidth={1.5} />

        {/* AVL nodes with balance factors */}
        <motion.circle {...nodeStyle('avl-8', '#10b981')} cx={430} cy={65} onMouseEnter={() => setHoveredNode('avl-8')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={430} y={70} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>8</text>
        <text x={450} y={56} fill="#fbbf24" fontSize={8} fontWeight={700}>BF:0</text>

        <motion.circle {...nodeStyle('avl-4', '#10b981')} cx={380} cy={145} onMouseEnter={() => setHoveredNode('avl-4')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={380} y={150} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>4</text>
        <text x={400} y={136} fill="#fbbf24" fontSize={8} fontWeight={700}>BF:0</text>

        <motion.circle {...nodeStyle('avl-12', '#10b981')} cx={480} cy={145} onMouseEnter={() => setHoveredNode('avl-12')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={480} y={150} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>12</text>
        <text x={500} y={136} fill="#fbbf24" fontSize={8} fontWeight={700}>BF:0</text>

        <motion.circle {...nodeStyle('avl-2', '#10b981')} cx={355} cy={215} onMouseEnter={() => setHoveredNode('avl-2')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={355} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>2</text>

        <motion.circle {...nodeStyle('avl-6', '#10b981')} cx={405} cy={215} onMouseEnter={() => setHoveredNode('avl-6')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={405} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>6</text>

        <motion.circle {...nodeStyle('avl-10', '#10b981')} cx={455} cy={215} onMouseEnter={() => setHoveredNode('avl-10')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={455} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>10</text>

        <motion.circle {...nodeStyle('avl-14', '#10b981')} cx={505} cy={215} onMouseEnter={() => setHoveredNode('avl-14')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={505} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>14</text>

        <text x={430} y={270} textAnchor="middle" fill="#94a3b8" fontSize={10}>Rotations: LL, RR, LR, RL</text>
        <text x={430} y={288} textAnchor="middle" fill="#64748b" fontSize={9}>Guaranteed O(log n) operations</text>

        {/* Red-Black Tree Section */}
        <text x={690} y={25} textAnchor="middle" fill="#ef4444" fontSize={14} fontWeight={700}>Red-Black Tree</text>
        <text x={690} y={42} textAnchor="middle" fill="#64748b" fontSize={10}>(color-balanced)</text>

        {/* RBT edges */}
        <line x1={690} y1={78} x2={640} y2={128} stroke="#475569" strokeWidth={1.5} />
        <line x1={690} y1={78} x2={740} y2={128} stroke="#475569" strokeWidth={1.5} />
        <line x1={640} y1={158} x2={615} y2={198} stroke="#475569" strokeWidth={1.5} />
        <line x1={640} y1={158} x2={665} y2={198} stroke="#475569" strokeWidth={1.5} />
        <line x1={740} y1={158} x2={765} y2={198} stroke="#475569" strokeWidth={1.5} />

        {/* RBT nodes - Black nodes */}
        <motion.circle {...nodeStyle('rb-8', '#1e293b')} cx={690} cy={65} onMouseEnter={() => setHoveredNode('rb-8')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={690} y={70} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>8</text>
        <text x={712} y={56} fill="#94a3b8" fontSize={8}>B</text>

        {/* Red node */}
        <motion.circle {...nodeStyle('rb-4', '#ef4444')} cx={640} cy={145} onMouseEnter={() => setHoveredNode('rb-4')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={640} y={150} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>4</text>
        <text x={662} y={136} fill="#ef4444" fontSize={8}>R</text>

        {/* Black node */}
        <motion.circle {...nodeStyle('rb-12', '#1e293b')} cx={740} cy={145} onMouseEnter={() => setHoveredNode('rb-12')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={740} y={150} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>12</text>
        <text x={762} y={136} fill="#94a3b8" fontSize={8}>B</text>

        <motion.circle {...nodeStyle('rb-2', '#1e293b')} cx={615} cy={215} onMouseEnter={() => setHoveredNode('rb-2')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={615} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>2</text>
        <text x={637} y={206} fill="#94a3b8" fontSize={8}>B</text>

        <motion.circle {...nodeStyle('rb-6', '#1e293b')} cx={665} cy={215} onMouseEnter={() => setHoveredNode('rb-6')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={665} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>6</text>
        <text x={687} y={206} fill="#94a3b8" fontSize={8}>B</text>

        {/* Red node */}
        <motion.circle {...nodeStyle('rb-14', '#ef4444')} cx={765} cy={215} onMouseEnter={() => setHoveredNode('rb-14')} onMouseLeave={() => setHoveredNode(null)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={765} y={220} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>14</text>
        <text x={787} y={206} fill="#ef4444" fontSize={8}>R</text>

        <text x={690} y={270} textAnchor="middle" fill="#94a3b8" fontSize={10}>Rules: root=black, red has black children</text>
        <text x={690} y={288} textAnchor="middle" fill="#64748b" fontSize={9}>Equal black-height on all paths</text>

        {/* Legend */}
        <rect x={280} y={340} width={260} height={30} rx={6} fill="#0f172a" stroke="#334155" strokeWidth={1} />
        <circle cx={310} cy={355} r={8} fill="#3b82f6" />
        <text x={325} y={359} fill="#94a3b8" fontSize={9}>BST</text>
        <circle cx={370} cy={355} r={8} fill="#10b981" />
        <text x={385} y={359} fill="#94a3b8" fontSize={9}>AVL</text>
        <circle cx={425} cy={355} r={8} fill="#1e293b" stroke="#94a3b8" strokeWidth={1} />
        <text x={440} y={359} fill="#94a3b8" fontSize={9}>RB-Black</text>
        <circle cx={500} cy={355} r={8} fill="#ef4444" />
        <text x={515} y={359} fill="#94a3b8" fontSize={9}>RB-Red</text>
      </svg>
    </div>
  );
}

/* ─── Graph Traversal Diagram ─── */
function GraphTraversalDiagram() {
  const [hoveredNode, setHoveredNode] = useState(null);

  const nodePositions = {
    A: { x: 150, y: 50 },
    B: { x: 70, y: 130 },
    C: { x: 230, y: 130 },
    D: { x: 30, y: 220 },
    E: { x: 120, y: 220 },
    F: { x: 190, y: 220 },
    G: { x: 270, y: 220 },
  };

  const edges = [
    ['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F'], ['C', 'G'],
  ];

  const bfsOrder = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7 };
  const dfsOrder = { A: 1, B: 2, D: 3, E: 4, C: 5, F: 6, G: 7 };

  const nodeCircleStyle = (id, fill) => ({
    r: hoveredNode === id ? 20 : 18,
    fill: hoveredNode === id ? fill : `${fill}aa`,
    stroke: hoveredNode === id ? '#fff' : fill,
    strokeWidth: hoveredNode === id ? 2.5 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Graph Traversal: BFS vs DFS Visit Order</div>
      <svg viewBox="0 0 620 300" style={{ width: '100%', maxWidth: 620 }}>
        {/* BFS Section */}
        <text x={150} y={25} textAnchor="middle" fill="#3b82f6" fontSize={14} fontWeight={700}>BFS (Breadth-First)</text>

        {/* BFS edges */}
        {edges.map(([from, to], i) => (
          <line key={`bfs-edge-${i}`}
            x1={nodePositions[from].x} y1={nodePositions[from].y}
            x2={nodePositions[to].x} y2={nodePositions[to].y}
            stroke="#475569" strokeWidth={1.5} />
        ))}

        {/* BFS nodes */}
        {Object.entries(nodePositions).map(([label, pos]) => (
          <g key={`bfs-${label}`}>
            <motion.circle {...nodeCircleStyle(`bfs-${label}`, '#3b82f6')}
              cx={pos.x} cy={pos.y}
              onMouseEnter={() => setHoveredNode(`bfs-${label}`)}
              onMouseLeave={() => setHoveredNode(null)}
              initial={{ scale: 0 }} whileInView={{ scale: 1 }}
              transition={{ delay: bfsOrder[label] * 0.1 }} viewport={{ once: true }} />
            <text x={pos.x} y={pos.y + 4} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>{label}</text>
            <text x={pos.x + 22} y={pos.y - 10} fill="#fbbf24" fontSize={9} fontWeight={700}>{bfsOrder[label]}</text>
          </g>
        ))}

        <text x={150} y={265} textAnchor="middle" fill="#94a3b8" fontSize={10}>Level by level: A, B, C, D, E, F, G</text>
        <text x={150} y={283} textAnchor="middle" fill="#64748b" fontSize={9}>Uses Queue - O(V + E)</text>

        {/* DFS Section */}
        <text x={470} y={25} textAnchor="middle" fill="#8b5cf6" fontSize={14} fontWeight={700}>DFS (Depth-First)</text>

        {/* DFS edges */}
        {edges.map(([from, to], i) => (
          <line key={`dfs-edge-${i}`}
            x1={nodePositions[from].x + 320} y1={nodePositions[from].y}
            x2={nodePositions[to].x + 320} y2={nodePositions[to].y}
            stroke="#475569" strokeWidth={1.5} />
        ))}

        {/* DFS nodes */}
        {Object.entries(nodePositions).map(([label, pos]) => (
          <g key={`dfs-${label}`}>
            <motion.circle {...nodeCircleStyle(`dfs-${label}`, '#8b5cf6')}
              cx={pos.x + 320} cy={pos.y}
              onMouseEnter={() => setHoveredNode(`dfs-${label}`)}
              onMouseLeave={() => setHoveredNode(null)}
              initial={{ scale: 0 }} whileInView={{ scale: 1 }}
              transition={{ delay: dfsOrder[label] * 0.1 }} viewport={{ once: true }} />
            <text x={pos.x + 320} y={pos.y + 4} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>{label}</text>
            <text x={pos.x + 342} y={pos.y - 10} fill="#fbbf24" fontSize={9} fontWeight={700}>{dfsOrder[label]}</text>
          </g>
        ))}

        <text x={470} y={265} textAnchor="middle" fill="#94a3b8" fontSize={10}>Go deep: A, B, D, E, C, F, G</text>
        <text x={470} y={283} textAnchor="middle" fill="#64748b" fontSize={9}>Uses Stack/Recursion - O(V + E)</text>
      </svg>
    </div>
  );
}

/* ─── Merge Sort Visualization Diagram ─── */
function MergeSortDiagram() {
  const [hoveredStep, setHoveredStep] = useState(null);

  const boxStyle = (id, fill) => ({
    rx: 6,
    fill: hoveredStep === id ? fill : `${fill}bb`,
    stroke: hoveredStep === id ? '#fff' : fill,
    strokeWidth: hoveredStep === id ? 2.5 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Merge Sort: Divide and Conquer Visualization</div>
      <svg viewBox="0 0 750 420" style={{ width: '100%', maxWidth: 750 }}>
        <defs>
          <marker id="merge-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Step labels */}
        <text x={30} y={45} fill="#64748b" fontSize={10} fontWeight={600}>DIVIDE</text>
        <line x1={30} y1={55} x2={30} y2={235} stroke="#64748b" strokeWidth={1} strokeDasharray="4 3" />
        <text x={30} y={265} fill="#64748b" fontSize={10} fontWeight={600}>CONQUER</text>
        <line x1={30} y1={275} x2={30} y2={400} stroke="#64748b" strokeWidth={1} strokeDasharray="4 3" />

        {/* Level 0 - Full array */}
        <motion.rect {...boxStyle('l0', '#3b82f6')} x={235} y={20} width={280} height={35}
          onMouseEnter={() => setHoveredStep('l0')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={375} y={43} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>38  27  43  3  9  82  10</text>

        {/* Level 1 - Split into 2 */}
        <motion.rect {...boxStyle('l1a', '#8b5cf6')} x={150} y={85} width={170} height={35}
          onMouseEnter={() => setHoveredStep('l1a')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={235} y={108} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>38  27  43  3</text>

        <motion.rect {...boxStyle('l1b', '#8b5cf6')} x={430} y={85} width={170} height={35}
          onMouseEnter={() => setHoveredStep('l1b')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={515} y={108} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>9  82  10</text>

        {/* Level 2 - Split into 4 */}
        <motion.rect {...boxStyle('l2a', '#f59e0b')} x={80} y={150} width={100} height={32}
          onMouseEnter={() => setHoveredStep('l2a')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={130} y={171} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>38  27</text>

        <motion.rect {...boxStyle('l2b', '#f59e0b')} x={230} y={150} width={100} height={32}
          onMouseEnter={() => setHoveredStep('l2b')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={280} y={171} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>43  3</text>

        <motion.rect {...boxStyle('l2c', '#f59e0b')} x={400} y={150} width={80} height={32}
          onMouseEnter={() => setHoveredStep('l2c')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={440} y={171} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>9  82</text>

        <motion.rect {...boxStyle('l2d', '#f59e0b')} x={530} y={150} width={55} height={32}
          onMouseEnter={() => setHoveredStep('l2d')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={558} y={171} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>10</text>

        {/* Level 3 - Individual elements */}
        <motion.rect {...boxStyle('l3a', '#ef4444')} x={60} y={212} width={40} height={28}
          onMouseEnter={() => setHoveredStep('l3a')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={80} y={231} textAnchor="middle" fill="#fff" fontSize={11}>38</text>

        <motion.rect {...boxStyle('l3b', '#ef4444')} x={115} y={212} width={40} height={28}
          onMouseEnter={() => setHoveredStep('l3b')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={135} y={231} textAnchor="middle" fill="#fff" fontSize={11}>27</text>

        <motion.rect {...boxStyle('l3c', '#ef4444')} x={215} y={212} width={40} height={28}
          onMouseEnter={() => setHoveredStep('l3c')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={235} y={231} textAnchor="middle" fill="#fff" fontSize={11}>43</text>

        <motion.rect {...boxStyle('l3d', '#ef4444')} x={270} y={212} width={40} height={28}
          onMouseEnter={() => setHoveredStep('l3d')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={290} y={231} textAnchor="middle" fill="#fff" fontSize={11}>3</text>

        <motion.rect {...boxStyle('l3e', '#ef4444')} x={385} y={212} width={40} height={28}
          onMouseEnter={() => setHoveredStep('l3e')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={405} y={231} textAnchor="middle" fill="#fff" fontSize={11}>9</text>

        <motion.rect {...boxStyle('l3f', '#ef4444')} x={440} y={212} width={40} height={28}
          onMouseEnter={() => setHoveredStep('l3f')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={460} y={231} textAnchor="middle" fill="#fff" fontSize={11}>82</text>

        {/* Merge phase - Level 2 back */}
        <motion.rect {...boxStyle('m2a', '#10b981')} x={80} y={275} width={100} height={32}
          onMouseEnter={() => setHoveredStep('m2a')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={130} y={296} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>27  38</text>

        <motion.rect {...boxStyle('m2b', '#10b981')} x={230} y={275} width={100} height={32}
          onMouseEnter={() => setHoveredStep('m2b')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={280} y={296} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>3  43</text>

        <motion.rect {...boxStyle('m2c', '#10b981')} x={400} y={275} width={80} height={32}
          onMouseEnter={() => setHoveredStep('m2c')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={440} y={296} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>9  82</text>

        <motion.rect {...boxStyle('m2d', '#10b981')} x={530} y={275} width={55} height={32}
          onMouseEnter={() => setHoveredStep('m2d')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={558} y={296} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>10</text>

        {/* Merge phase - Level 1 back */}
        <motion.rect {...boxStyle('m1a', '#06b6d4')} x={130} y={335} width={190} height={32}
          onMouseEnter={() => setHoveredStep('m1a')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.75 }} viewport={{ once: true }} />
        <text x={225} y={356} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>3  27  38  43</text>

        <motion.rect {...boxStyle('m1b', '#06b6d4')} x={420} y={335} width={170} height={32}
          onMouseEnter={() => setHoveredStep('m1b')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.75 }} viewport={{ once: true }} />
        <text x={505} y={356} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>9  10  82</text>

        {/* Merge phase - Level 0 back (sorted) */}
        <motion.rect {...boxStyle('m0', '#10b981')} x={215} y={390} width={320} height={35}
          onMouseEnter={() => setHoveredStep('m0')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.9 }} viewport={{ once: true }} />
        <text x={375} y={413} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>3  9  10  27  38  43  82</text>

        {/* Divide arrows */}
        <line x1={310} y1={55} x2={265} y2={85} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#merge-arrow)" />
        <line x1={440} y1={55} x2={485} y2={85} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#merge-arrow)" />

        <line x1={195} y1={120} x2={150} y2={150} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#merge-arrow)" />
        <line x1={275} y1={120} x2={300} y2={150} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#merge-arrow)" />
        <line x1={480} y1={120} x2={450} y2={150} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#merge-arrow)" />
        <line x1={540} y1={120} x2={558} y2={150} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#merge-arrow)" />

        {/* Merge arrows */}
        <line x1={130} y1={240} x2={130} y2={275} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#merge-arrow)" />
        <line x1={280} y1={240} x2={280} y2={275} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#merge-arrow)" />
        <line x1={440} y1={240} x2={440} y2={275} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#merge-arrow)" />
        <line x1={225} y1={307} x2={225} y2={335} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#merge-arrow)" />
        <line x1={505} y1={307} x2={505} y2={335} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#merge-arrow)" />
        <line x1={375} y1={367} x2={375} y2={390} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#merge-arrow)" />

        {/* Time complexity label */}
        <text x={680} y={210} fill="#64748b" fontSize={10} fontWeight={600}>T(n) = 2T(n/2) + O(n)</text>
        <text x={680} y={228} fill="#fbbf24" fontSize={11} fontWeight={700}>= O(n log n)</text>
      </svg>
    </div>
  );
}

/* ─── Hash Table Collision Resolution Diagram ─── */
function HashTableDiagram() {
  const [hoveredSlot, setHoveredSlot] = useState(null);

  const slotStyle = (id, fill) => ({
    rx: 4,
    fill: hoveredSlot === id ? fill : `${fill}bb`,
    stroke: hoveredSlot === id ? '#fff' : fill,
    strokeWidth: hoveredSlot === id ? 2 : 1,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Hash Table Collision Resolution: Chaining vs Open Addressing</div>
      <svg viewBox="0 0 780 380" style={{ width: '100%', maxWidth: 780 }}>
        <defs>
          <marker id="ht-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Chaining Section */}
        <text x={190} y={25} textAnchor="middle" fill="#3b82f6" fontSize={14} fontWeight={700}>Separate Chaining</text>
        <text x={190} y={42} textAnchor="middle" fill="#64748b" fontSize={10}>Each bucket holds a linked list</text>

        {/* Hash table slots - chaining */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={`chain-slot-${i}`}>
            <motion.rect {...slotStyle(`ch-${i}`, '#3b82f6')} x={80} y={60 + i * 55} width={60} height={40}
              onMouseEnter={() => setHoveredSlot(`ch-${i}`)} onMouseLeave={() => setHoveredSlot(null)}
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }} />
            <text x={110} y={85 + i * 55} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>[{i}]</text>
          </g>
        ))}

        {/* Chained nodes for slot 0 */}
        <line x1={140} y1={80} x2={160} y2={80} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#ht-arrow)" />
        <motion.rect {...slotStyle('ch-0a', '#8b5cf6')} x={165} y={60} width={65} height={40}
          onMouseEnter={() => setHoveredSlot('ch-0a')} onMouseLeave={() => setHoveredSlot(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={198} y={80} textAnchor="middle" fill="#fff" fontSize={10}>{'"a": 5'}</text>
        <text x={198} y={93} textAnchor="middle" fill="#c4b5fd" fontSize={8}>h=0</text>

        {/* Chained nodes for slot 1 */}
        <line x1={140} y1={135} x2={160} y2={135} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#ht-arrow)" />
        <motion.rect {...slotStyle('ch-1a', '#8b5cf6')} x={165} y={115} width={65} height={40}
          onMouseEnter={() => setHoveredSlot('ch-1a')} onMouseLeave={() => setHoveredSlot(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={198} y={135} textAnchor="middle" fill="#fff" fontSize={10}>{'"b": 2'}</text>
        <line x1={230} y1={135} x2={250} y2={135} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#ht-arrow)" />
        <motion.rect {...slotStyle('ch-1b', '#f59e0b')} x={255} y={115} width={65} height={40}
          onMouseEnter={() => setHoveredSlot('ch-1b')} onMouseLeave={() => setHoveredSlot(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={288} y={135} textAnchor="middle" fill="#fff" fontSize={10}>{'"f": 7'}</text>
        <text x={288} y={148} textAnchor="middle" fill="#fcd34d" fontSize={8}>collision!</text>

        {/* Slot 2 - empty */}
        <text x={170} y={195} fill="#64748b" fontSize={10} fontStyle="italic">null</text>

        {/* Chained nodes for slot 3 */}
        <line x1={140} y1={245} x2={160} y2={245} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#ht-arrow)" />
        <motion.rect {...slotStyle('ch-3a', '#8b5cf6')} x={165} y={225} width={65} height={40}
          onMouseEnter={() => setHoveredSlot('ch-3a')} onMouseLeave={() => setHoveredSlot(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={198} y={245} textAnchor="middle" fill="#fff" fontSize={10}>{'"d": 1'}</text>
        <line x1={230} y1={245} x2={250} y2={245} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#ht-arrow)" />
        <motion.rect {...slotStyle('ch-3b', '#f59e0b')} x={255} y={225} width={65} height={40}
          onMouseEnter={() => setHoveredSlot('ch-3b')} onMouseLeave={() => setHoveredSlot(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={288} y={245} textAnchor="middle" fill="#fff" fontSize={10}>{'"i": 4'}</text>
        <line x1={320} y1={245} x2={340} y2={245} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#ht-arrow)" />
        <motion.rect {...slotStyle('ch-3c', '#ef4444')} x={345} y={225} width={65} height={40}
          onMouseEnter={() => setHoveredSlot('ch-3c')} onMouseLeave={() => setHoveredSlot(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={378} y={245} textAnchor="middle" fill="#fff" fontSize={10}>{'"n": 9'}</text>

        {/* Slot 4 */}
        <line x1={140} y1={300} x2={160} y2={300} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#ht-arrow)" />
        <motion.rect {...slotStyle('ch-4a', '#8b5cf6')} x={165} y={280} width={65} height={40}
          onMouseEnter={() => setHoveredSlot('ch-4a')} onMouseLeave={() => setHoveredSlot(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={198} y={300} textAnchor="middle" fill="#fff" fontSize={10}>{'"e": 3'}</text>

        <text x={190} y={350} textAnchor="middle" fill="#94a3b8" fontSize={10}>Avg O(1), Worst O(n) per bucket</text>
        <text x={190} y={368} textAnchor="middle" fill="#64748b" fontSize={9}>Load factor = n / capacity</text>

        {/* Open Addressing Section */}
        <text x={600} y={25} textAnchor="middle" fill="#10b981" fontSize={14} fontWeight={700}>Open Addressing</text>
        <text x={600} y={42} textAnchor="middle" fill="#64748b" fontSize={10}>Linear probing: find next empty slot</text>

        {/* Hash table slots - open addressing */}
        {[
          { i: 0, key: '"a": 5', color: '#10b981', note: 'h=0' },
          { i: 1, key: '"b": 2', color: '#10b981', note: 'h=1' },
          { i: 2, key: '"f": 7', color: '#f59e0b', note: 'h=1, probe +1' },
          { i: 3, key: '"d": 1', color: '#10b981', note: 'h=3' },
          { i: 4, key: '"i": 4', color: '#f59e0b', note: 'h=3, probe +1' },
          { i: 5, key: '"n": 9', color: '#ef4444', note: 'h=3, probe +2' },
          { i: 6, key: '"e": 3', color: '#10b981', note: 'h=6' },
          { i: 7, key: '', color: '#334155', note: '' },
        ].map((slot) => (
          <g key={`oa-${slot.i}`}>
            <motion.rect {...slotStyle(`oa-${slot.i}`, slot.color)} x={500} y={58 + slot.i * 38} width={55} height={32}
              onMouseEnter={() => setHoveredSlot(`oa-${slot.i}`)} onMouseLeave={() => setHoveredSlot(null)}
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: slot.i * 0.08 }} viewport={{ once: true }} />
            <text x={528} y={79 + slot.i * 38} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>[{slot.i}]</text>
            {slot.key && (
              <text x={600} y={79 + slot.i * 38} fill="#e2e8f0" fontSize={10}>{slot.key}</text>
            )}
            {slot.note && (
              <text x={680} y={79 + slot.i * 38} fill="#64748b" fontSize={8} fontStyle="italic">{slot.note}</text>
            )}
            {!slot.key && slot.i === 7 && (
              <text x={600} y={79 + slot.i * 38} fill="#64748b" fontSize={10} fontStyle="italic">empty</text>
            )}
          </g>
        ))}

        <text x={600} y={376} textAnchor="middle" fill="#94a3b8" fontSize={10}>Clustering risk: consecutive filled slots</text>
      </svg>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */
function DSAFundamentals() {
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
            <h1 className="problem-detail__title">Data Structures & Algorithms Fundamentals</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 120 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Amazon, Microsoft, Apple</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">Data Structures</span>
              <span className="tag tag--distributed">Algorithms</span>
              <span className="tag tag--cloud">Dynamic Programming</span>
              <span className="tag tag--scalability">Graphs</span>
              <span className="tag tag--api">Sorting</span>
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
                <div className="summary-box__title">DSA Fundamentals at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      Comprehensive guide covering every core data structure and algorithm pattern needed for technical interviews at top tech companies. Includes complexity analysis, implementation patterns, comparison tables, and 50+ practice questions with difficulty indicators.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      DSA remains the foundation of technical interviews at FAANG and beyond. Understanding the trade-offs between data structures, choosing the right algorithm, and analyzing time/space complexity are essential skills. This guide bridges theory with practical interview-ready patterns.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scope</span>
                    <span className="summary-box__item-value">
                      Arrays, linked lists, trees, graphs, heaps, hash tables, stacks, queues, tries, segment trees, union-find, sorting, searching, dynamic programming, greedy algorithms, backtracking, sliding window, two pointers, bit manipulation, and common interview patterns.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      Big-O notation, amortized analysis, divide and conquer, memoization, tabulation, BFS/DFS, topological sort, shortest path, minimum spanning tree, backtracking, monotonic stack, prefix sum, sliding window, union-find with path compression.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide is organized from foundational concepts (Big-O, arrays) through advanced topics (DP, graphs, bit manipulation). Each section includes theory, code implementations in JavaScript, comparison tables, and interview tips. Use the table of contents to jump to specific topics.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: BIG-O NOTATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="big-o">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📐</span> Big-O Notation & Complexity Analysis
              </h2>

              <p>
                Big-O notation describes the upper bound of an algorithm's growth rate as input size approaches infinity. It tells us how an algorithm <strong>scales</strong> rather than its exact running time. When analyzing complexity, we focus on the <strong>dominant term</strong> and drop constants and lower-order terms.
              </p>

              <h3>Common Complexities (Fastest to Slowest)</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Notation</th>
                      <th>Name</th>
                      <th>Example</th>
                      <th>n=10</th>
                      <th>n=1000</th>
                      <th>n=1M</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>O(1)</strong></td>
                      <td>Constant</td>
                      <td>Array access, hash lookup</td>
                      <td>1</td>
                      <td>1</td>
                      <td>1</td>
                    </tr>
                    <tr>
                      <td><strong>O(log n)</strong></td>
                      <td>Logarithmic</td>
                      <td>Binary search, BST lookup</td>
                      <td>3</td>
                      <td>10</td>
                      <td>20</td>
                    </tr>
                    <tr>
                      <td><strong>O(n)</strong></td>
                      <td>Linear</td>
                      <td>Array traversal, linear search</td>
                      <td>10</td>
                      <td>1,000</td>
                      <td>1,000,000</td>
                    </tr>
                    <tr>
                      <td><strong>O(n log n)</strong></td>
                      <td>Linearithmic</td>
                      <td>Merge sort, heap sort</td>
                      <td>33</td>
                      <td>10,000</td>
                      <td>20,000,000</td>
                    </tr>
                    <tr>
                      <td><strong>O(n2)</strong></td>
                      <td>Quadratic</td>
                      <td>Bubble sort, nested loops</td>
                      <td>100</td>
                      <td>1,000,000</td>
                      <td>10^12</td>
                    </tr>
                    <tr>
                      <td><strong>O(2^n)</strong></td>
                      <td>Exponential</td>
                      <td>Subset generation, naive Fibonacci</td>
                      <td>1,024</td>
                      <td>overflow</td>
                      <td>overflow</td>
                    </tr>
                    <tr>
                      <td><strong>O(n!)</strong></td>
                      <td>Factorial</td>
                      <td>Permutations, TSP brute force</td>
                      <td>3,628,800</td>
                      <td>overflow</td>
                      <td>overflow</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Operations Count at n = 10,000"
                maxValue={100000000}
                unit=""
                data={[
                  { label: 'O(1)', value: 1, color: '#10b981' },
                  { label: 'O(log n)', value: 13, color: '#22c55e' },
                  { label: 'O(n)', value: 10000, color: '#3b82f6' },
                  { label: 'O(n log n)', value: 130000, color: '#8b5cf6' },
                  { label: 'O(n^2)', value: 100000000, color: '#ef4444' },
                ]}
              />

              <h3>Best, Average, and Worst Case</h3>
              <p>
                An algorithm can behave differently depending on the input. <strong>Best case</strong> (Omega) is the minimum operations for any input of size n. <strong>Average case</strong> (Theta) is the expected operations over all possible inputs. <strong>Worst case</strong> (Big-O) is the maximum operations -- this is what interviews typically focus on.
              </p>

              <div className="code-block">
{`// Example: Linear Search
// Best case O(1) - element is first
// Average case O(n/2) = O(n) - element is in the middle
// Worst case O(n) - element is last or not present

function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;  // Found
  }
  return -1;  // Not found - O(n) worst case
}

// Example: Binary Search - O(log n) all cases for sorted array
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`}
              </div>

              <h3>Amortized Analysis</h3>
              <p>
                Amortized analysis averages the cost of a sequence of operations, even if some individual operations are expensive. The classic example is <strong>dynamic array resizing</strong>: most insertions are O(1), but occasionally the array doubles in size (O(n) copy). Averaged over n insertions, each insertion is <strong>O(1) amortized</strong>.
              </p>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When asked about time complexity, always clarify: "Are you asking for worst-case or amortized?" For hash tables, say "O(1) average, O(n) worst case." For dynamic arrays, say "O(1) amortized for push." This shows depth of understanding.
                </div>
              </div>

              <h3>Space Complexity</h3>
              <p>
                Space complexity measures additional memory used by an algorithm (excluding input). Key considerations:
              </p>
              <ul>
                <li><strong>In-place algorithms</strong> use O(1) extra space (e.g., bubble sort, quick sort partition)</li>
                <li><strong>Recursive algorithms</strong> use O(depth) stack space (e.g., DFS uses O(h) where h is tree height)</li>
                <li><strong>Auxiliary data structures</strong> add to space: hash sets O(n), BFS queue O(w) where w is max width</li>
                <li><strong>Trade-off:</strong> Often you can trade space for time (memoization, hash tables for lookup)</li>
              </ul>

              <h3>Data Structure Operations Complexity</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Data Structure</th>
                      <th>Access</th>
                      <th>Search</th>
                      <th>Insert</th>
                      <th>Delete</th>
                      <th>Space</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Array</strong></td>
                      <td>O(1)</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                    </tr>
                    <tr>
                      <td><strong>Sorted Array</strong></td>
                      <td>O(1)</td>
                      <td>O(log n)</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                    </tr>
                    <tr>
                      <td><strong>Linked List</strong></td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>O(1)*</td>
                      <td>O(1)*</td>
                      <td>O(n)</td>
                    </tr>
                    <tr>
                      <td><strong>Hash Table</strong></td>
                      <td>N/A</td>
                      <td>O(1) avg</td>
                      <td>O(1) avg</td>
                      <td>O(1) avg</td>
                      <td>O(n)</td>
                    </tr>
                    <tr>
                      <td><strong>BST (balanced)</strong></td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>O(n)</td>
                    </tr>
                    <tr>
                      <td><strong>BST (unbalanced)</strong></td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                    </tr>
                    <tr>
                      <td><strong>Min/Max Heap</strong></td>
                      <td>O(1) min/max</td>
                      <td>O(n)</td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>O(n)</td>
                    </tr>
                    <tr>
                      <td><strong>Trie</strong></td>
                      <td>O(m)</td>
                      <td>O(m)</td>
                      <td>O(m)</td>
                      <td>O(m)</td>
                      <td>O(n*m)</td>
                    </tr>
                    <tr>
                      <td><strong>Stack</strong></td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>O(1)</td>
                      <td>O(1)</td>
                      <td>O(n)</td>
                    </tr>
                    <tr>
                      <td><strong>Queue</strong></td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>O(1)</td>
                      <td>O(1)</td>
                      <td>O(n)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#64748b' }}>* Linked list insert/delete is O(1) if you have a reference to the node; O(n) if you need to search first. m = key length for Trie.</p>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: ARRAYS & STRINGS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="arrays-strings">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📦</span> Arrays & Strings
              </h2>

              <p>
                Arrays are the most fundamental data structure -- a contiguous block of memory with O(1) random access. Strings in most languages are essentially character arrays. Mastering array techniques is critical because they form the basis of most interview problems.
              </p>

              <h3>Two Pointers Technique</h3>
              <p>
                Use two pointers that move toward each other (or in the same direction) to reduce O(n2) brute force to O(n). Works on <strong>sorted arrays</strong> or problems with a linear scan property.
              </p>

              <div className="code-block">
{`// Two Sum (sorted array) - O(n) time, O(1) space
function twoSumSorted(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [-1, -1];
}

// Container With Most Water - O(n)
function maxArea(height) {
  let left = 0, right = height.length - 1, maxWater = 0;
  while (left < right) {
    const water = Math.min(height[left], height[right]) * (right - left);
    maxWater = Math.max(maxWater, water);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return maxWater;
}

// Remove Duplicates from Sorted Array - O(n) time, O(1) space
function removeDuplicates(nums) {
  if (nums.length === 0) return 0;
  let slow = 0;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[fast] !== nums[slow]) {
      slow++;
      nums[slow] = nums[fast];
    }
  }
  return slow + 1;
}`}
              </div>

              <h3>Sliding Window</h3>
              <p>
                The sliding window technique maintains a window (subarray/substring) that expands or shrinks based on a condition. It reduces nested loop problems from O(n2) to O(n).
              </p>

              <div className="code-block">
{`// Longest Substring Without Repeating Characters - O(n)
function lengthOfLongestSubstring(s) {
  const charSet = new Set();
  let left = 0, maxLen = 0;
  for (let right = 0; right < s.length; right++) {
    while (charSet.has(s[right])) {
      charSet.delete(s[left]);
      left++;
    }
    charSet.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}

// Maximum Sum Subarray of Size K (fixed window) - O(n)
function maxSumSubarray(arr, k) {
  let windowSum = 0, maxSum = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    windowSum += arr[i];
    if (i >= k) windowSum -= arr[i - k];
    if (i >= k - 1) maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}`}
              </div>

              <h3>Prefix Sum</h3>
              <p>
                A prefix sum array stores cumulative sums, enabling O(1) range sum queries after O(n) preprocessing. Extremely useful for subarray sum problems.
              </p>

              <div className="code-block">
{`// Build prefix sum array
function buildPrefixSum(arr) {
  const prefix = new Array(arr.length + 1).fill(0);
  for (let i = 0; i < arr.length; i++) {
    prefix[i + 1] = prefix[i] + arr[i];
  }
  return prefix;
}

// Range sum query: sum of arr[left..right] = prefix[right+1] - prefix[left]
function rangeSum(prefix, left, right) {
  return prefix[right + 1] - prefix[left];
}

// Subarray Sum Equals K - O(n) using prefix sum + hash map
function subarraySum(nums, k) {
  const prefixCount = new Map([[0, 1]]);
  let sum = 0, count = 0;
  for (const num of nums) {
    sum += num;
    if (prefixCount.has(sum - k)) {
      count += prefixCount.get(sum - k);
    }
    prefixCount.set(sum, (prefixCount.get(sum) || 0) + 1);
  }
  return count;
}`}
              </div>

              <h3>Kadane's Algorithm</h3>
              <p>
                Kadane's algorithm finds the maximum sum contiguous subarray in O(n) time. The key insight: at each position, either extend the current subarray or start a new one.
              </p>

              <div className="code-block">
{`// Maximum Subarray Sum - O(n) time, O(1) space
function maxSubArray(nums) {
  let currentMax = nums[0], globalMax = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentMax = Math.max(nums[i], currentMax + nums[i]);
    globalMax = Math.max(globalMax, currentMax);
  }
  return globalMax;
}
// Example: [-2, 1, -3, 4, -1, 2, 1, -5, 4] => 6 (subarray [4, -1, 2, 1])`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Common Pitfalls:</strong> Off-by-one errors in window boundaries. Forgetting to handle empty arrays. Not considering negative numbers in Kadane's. Using == instead of === in JavaScript comparisons. String immutability -- creating new strings in a loop is O(n2).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: LINKED LISTS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="linked-lists">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔗</span> Linked Lists
              </h2>

              <p>
                A linked list is a linear data structure where each element (node) contains data and a pointer to the next node. Unlike arrays, linked lists allow O(1) insertions and deletions at known positions, but sacrifice random access (no indexing).
              </p>

              <h3>Types of Linked Lists</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Structure</th>
                      <th>Traversal</th>
                      <th>Use Cases</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Singly Linked</strong></td>
                      <td>Node has data + next pointer</td>
                      <td>Forward only</td>
                      <td>Stacks, simple lists, hash table chaining</td>
                    </tr>
                    <tr>
                      <td><strong>Doubly Linked</strong></td>
                      <td>Node has data + next + prev pointers</td>
                      <td>Forward and backward</td>
                      <td>LRU cache, browser history, deque</td>
                    </tr>
                    <tr>
                      <td><strong>Circular</strong></td>
                      <td>Last node points back to first</td>
                      <td>Continuous loop</td>
                      <td>Round-robin scheduling, circular buffers</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`// Singly Linked List Node
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Reverse a Linked List (iterative) - O(n) time, O(1) space
function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

// Reverse a Linked List (recursive)
function reverseListRecursive(head) {
  if (!head || !head.next) return head;
  const newHead = reverseListRecursive(head.next);
  head.next.next = head;
  head.next = null;
  return newHead;
}`}
              </div>

              <h3>Fast/Slow Pointer (Floyd's Algorithm)</h3>
              <p>
                The tortoise and hare technique uses two pointers moving at different speeds. The slow pointer moves one step at a time, while the fast pointer moves two steps. This technique detects cycles, finds the middle of a list, and identifies the start of a cycle.
              </p>

              <div className="code-block">
{`// Detect Cycle - O(n) time, O(1) space
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

// Find Middle of Linked List
function findMiddle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;  // Slow is at the middle
}

// Find Cycle Start (Floyd's cycle detection)
function detectCycleStart(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      let pointer = head;
      while (pointer !== slow) {
        pointer = pointer.next;
        slow = slow.next;
      }
      return pointer;  // Start of cycle
    }
  }
  return null;
}

// Merge Two Sorted Lists - O(n + m)
function mergeTwoLists(l1, l2) {
  const dummy = new ListNode(0);
  let curr = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) {
      curr.next = l1;
      l1 = l1.next;
    } else {
      curr.next = l2;
      l2 = l2.next;
    }
    curr = curr.next;
  }
  curr.next = l1 || l2;
  return dummy.next;
}`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> Always use a <strong>dummy head node</strong> when building or modifying linked lists. It simplifies edge cases (empty list, single node). Return <code>dummy.next</code> as the result.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: STACKS & QUEUES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="stacks-queues">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📚</span> Stacks & Queues
              </h2>

              <p>
                <strong>Stacks</strong> follow LIFO (Last In, First Out) -- think of a stack of plates. <strong>Queues</strong> follow FIFO (First In, First Out) -- think of a line at a store. Both support O(1) push/pop (or enqueue/dequeue) operations.
              </p>

              <h3>Monotonic Stack</h3>
              <p>
                A monotonic stack maintains elements in sorted order (either increasing or decreasing). It is the key pattern for "next greater element," "next smaller element," and "largest rectangle in histogram" problems.
              </p>

              <div className="code-block">
{`// Next Greater Element - O(n) using monotonic stack
function nextGreaterElement(nums) {
  const result = new Array(nums.length).fill(-1);
  const stack = [];  // Stores indices, maintains decreasing order of values

  for (let i = 0; i < nums.length; i++) {
    while (stack.length > 0 && nums[i] > nums[stack[stack.length - 1]]) {
      const idx = stack.pop();
      result[idx] = nums[i];
    }
    stack.push(i);
  }
  return result;
}
// [2, 1, 2, 4, 3] => [4, 2, 4, -1, -1]

// Valid Parentheses - O(n)
function isValid(s) {
  const stack = [];
  const map = { ')': '(', ']': '[', '}': '{' };
  for (const char of s) {
    if (char in map) {
      if (stack.pop() !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }
  return stack.length === 0;
}

// Largest Rectangle in Histogram - O(n) using monotonic stack
function largestRectangleArea(heights) {
  const stack = [];
  let maxArea = 0;
  const n = heights.length;

  for (let i = 0; i <= n; i++) {
    const h = i === n ? 0 : heights[i];
    while (stack.length > 0 && h < heights[stack[stack.length - 1]]) {
      const height = heights[stack.pop()];
      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}`}
              </div>

              <h3>Queue Implementations</h3>

              <div className="code-block">
{`// Queue using Two Stacks - Amortized O(1) per operation
class MyQueue {
  constructor() {
    this.pushStack = [];
    this.popStack = [];
  }

  push(x) {
    this.pushStack.push(x);
  }

  pop() {
    if (this.popStack.length === 0) {
      while (this.pushStack.length > 0) {
        this.popStack.push(this.pushStack.pop());
      }
    }
    return this.popStack.pop();
  }

  peek() {
    if (this.popStack.length === 0) {
      while (this.pushStack.length > 0) {
        this.popStack.push(this.pushStack.pop());
      }
    }
    return this.popStack[this.popStack.length - 1];
  }

  empty() {
    return this.pushStack.length === 0 && this.popStack.length === 0;
  }
}

// Min Stack - O(1) push, pop, getMin
class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = [];
  }

  push(val) {
    this.stack.push(val);
    const min = this.minStack.length === 0 ? val
      : Math.min(val, this.minStack[this.minStack.length - 1]);
    this.minStack.push(min);
  }

  pop() {
    this.stack.pop();
    this.minStack.pop();
  }

  top() { return this.stack[this.stack.length - 1]; }
  getMin() { return this.minStack[this.minStack.length - 1]; }
}`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Priority Queue / Deque:</strong> A priority queue serves elements by priority (not insertion order) -- implemented with a heap (see Heaps section). A deque (double-ended queue) supports O(1) insertion/removal at both ends. In JavaScript, you can simulate a deque with an array, but for performance-critical code, use a linked list-based implementation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: HASH TABLES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="hash-tables">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">#️⃣</span> Hash Tables
              </h2>

              <p>
                Hash tables provide O(1) average-case lookups, inserts, and deletes by mapping keys to array indices via a <strong>hash function</strong>. They are arguably the most important data structure for interviews -- used in Two Sum, grouping, counting, caching, and deduplication.
              </p>

              <HashTableDiagram />

              <h3>Hash Function Properties</h3>
              <ul>
                <li><strong>Deterministic:</strong> Same input always produces the same hash</li>
                <li><strong>Uniform distribution:</strong> Hashes spread evenly across buckets to minimize collisions</li>
                <li><strong>Fast computation:</strong> O(1) for fixed-size keys, O(m) for variable-length keys of length m</li>
                <li><strong>Common functions:</strong> Modular hashing (key % tableSize), multiplication method, universal hashing</li>
              </ul>

              <h3>Collision Resolution Strategies</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>How It Works</th>
                      <th>Pros</th>
                      <th>Cons</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Separate Chaining</strong></td>
                      <td>Each bucket holds a linked list (or tree for many collisions)</td>
                      <td>Simple, handles high load factors, never full</td>
                      <td>Extra memory for pointers, cache-unfriendly</td>
                    </tr>
                    <tr>
                      <td><strong>Linear Probing</strong></td>
                      <td>Check next slot: h(k)+1, h(k)+2, ...</td>
                      <td>Cache-friendly, simple</td>
                      <td>Primary clustering, performance degrades at high load</td>
                    </tr>
                    <tr>
                      <td><strong>Quadratic Probing</strong></td>
                      <td>Check: h(k)+12, h(k)+22, ...</td>
                      <td>Reduces primary clustering</td>
                      <td>Secondary clustering, may not find empty slot</td>
                    </tr>
                    <tr>
                      <td><strong>Double Hashing</strong></td>
                      <td>Use second hash function for step size</td>
                      <td>Minimal clustering</td>
                      <td>More complex, requires good second hash function</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Load Factor and Rehashing</h3>
              <p>
                The <strong>load factor</strong> = (number of entries) / (table capacity). When it exceeds a threshold (typically 0.75), the table is <strong>rehashed</strong>: a new larger table is allocated (usually 2x) and all entries are re-inserted. This is O(n) but happens infrequently, giving O(1) amortized insertion.
              </p>

              <div className="code-block">
{`// Common Hash Table Patterns in Interviews

// Two Sum - O(n) with hash map
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return [];
}

// Group Anagrams - O(n * k log k) where k = max string length
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return Array.from(map.values());
}

// LRU Cache - O(1) get and put using Hash Map + Doubly Linked List
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);  // Move to end (most recent)
    return val;
  }

  put(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      // Delete least recently used (first entry)
      const firstKey = this.map.keys().next().value;
      this.map.delete(firstKey);
    }
  }
}`}
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>When to Use Hash Tables:</strong> Frequency counting, deduplication, two-sum variants, grouping/partitioning, caching (LRU), checking membership in O(1), building adjacency lists for graphs, implementing sets.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: TREES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="trees">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🌳</span> Trees
              </h2>

              <BinaryTreeDiagram />

              <h3>Tree Traversals</h3>
              <p>
                There are four standard ways to traverse a tree. The first three are depth-first (DFS), and the fourth is breadth-first (BFS):
              </p>

              <div className="code-block">
{`class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// Inorder (Left, Root, Right) - BST gives sorted order
function inorder(root, result = []) {
  if (!root) return result;
  inorder(root.left, result);
  result.push(root.val);
  inorder(root.right, result);
  return result;
}

// Preorder (Root, Left, Right) - useful for serialization
function preorder(root, result = []) {
  if (!root) return result;
  result.push(root.val);
  preorder(root.left, result);
  preorder(root.right, result);
  return result;
}

// Postorder (Left, Right, Root) - useful for deletion
function postorder(root, result = []) {
  if (!root) return result;
  postorder(root.left, result);
  postorder(root.right, result);
  result.push(root.val);
  return result;
}

// Level-Order (BFS) - uses queue
function levelOrder(root) {
  if (!root) return [];
  const result = [], queue = [root];
  while (queue.length > 0) {
    const level = [];
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}`}
              </div>

              <h3>Tree Type Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Tree Type</th>
                      <th>Search</th>
                      <th>Insert</th>
                      <th>Delete</th>
                      <th>Balance</th>
                      <th>Use Cases</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>BST</strong></td>
                      <td>O(h)</td>
                      <td>O(h)</td>
                      <td>O(h)</td>
                      <td>Not guaranteed</td>
                      <td>Simple ordered data, in-order iteration</td>
                    </tr>
                    <tr>
                      <td><strong>AVL Tree</strong></td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>Strict (BF &le; 1)</td>
                      <td>Lookup-heavy workloads, databases</td>
                    </tr>
                    <tr>
                      <td><strong>Red-Black Tree</strong></td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>Relaxed (2x height diff)</td>
                      <td>Java TreeMap, C++ std::map, Linux kernel</td>
                    </tr>
                    <tr>
                      <td><strong>B-Tree / B+ Tree</strong></td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>Multi-way balanced</td>
                      <td>Databases, file systems, disk-based storage</td>
                    </tr>
                    <tr>
                      <td><strong>Trie</strong></td>
                      <td>O(m)</td>
                      <td>O(m)</td>
                      <td>O(m)</td>
                      <td>N/A</td>
                      <td>Autocomplete, spell check, IP routing, dictionary</td>
                    </tr>
                    <tr>
                      <td><strong>Segment Tree</strong></td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>Complete binary</td>
                      <td>Range queries (sum, min, max), interval updates</td>
                    </tr>
                    <tr>
                      <td><strong>Fenwick (BIT)</strong></td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>O(log n)</td>
                      <td>Array-based</td>
                      <td>Prefix sums, frequency counting, inversions</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`// Trie Implementation
class TrieNode {
  constructor() {
    this.children = {};
    this.isEnd = false;
  }
}

class Trie {
  constructor() { this.root = new TrieNode(); }

  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch];
    }
    node.isEnd = true;
  }

  search(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return node.isEnd;
  }

  startsWith(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return true;
  }
}

// Validate BST - O(n)
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val)
      && isValidBST(root.right, root.val, max);
}

// Lowest Common Ancestor of BST - O(h)
function lowestCommonAncestor(root, p, q) {
  while (root) {
    if (p.val < root.val && q.val < root.val) root = root.left;
    else if (p.val > root.val && q.val > root.val) root = root.right;
    else return root;
  }
  return null;
}`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Interview Note:</strong> Tree problems often have elegant recursive solutions. Always consider: (1) What is the base case? (2) What information do I need from left and right subtrees? (3) What do I return to the parent? For iterative solutions, use a stack (DFS) or queue (BFS).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: HEAPS & PRIORITY QUEUES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="heaps">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🏔️</span> Heaps & Priority Queues
              </h2>

              <p>
                A <strong>heap</strong> is a complete binary tree that satisfies the heap property: in a <strong>min-heap</strong>, every parent is smaller than its children; in a <strong>max-heap</strong>, every parent is larger. Heaps are implemented as arrays where for index i: parent = floor((i-1)/2), left child = 2i+1, right child = 2i+2.
              </p>

              <div className="code-block">
{`// MinHeap Implementation
class MinHeap {
  constructor() { this.heap = []; }

  size() { return this.heap.length; }
  peek() { return this.heap[0]; }

  push(val) {
    this.heap.push(val);
    this._bubbleUp(this.heap.length - 1);
  }

  pop() {
    const min = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._sinkDown(0);
    }
    return min;
  }

  _bubbleUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.heap[i] >= this.heap[parent]) break;
      [this.heap[i], this.heap[parent]] = [this.heap[parent], this.heap[i]];
      i = parent;
    }
  }

  _sinkDown(i) {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1, right = 2 * i + 2;
      if (left < n && this.heap[left] < this.heap[smallest]) smallest = left;
      if (right < n && this.heap[right] < this.heap[smallest]) smallest = right;
      if (smallest === i) break;
      [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
      i = smallest;
    }
  }
}

// Top K Frequent Elements - O(n log k)
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const num of nums) freq.set(num, (freq.get(num) || 0) + 1);

  // Use bucket sort approach for O(n) solution
  const buckets = new Array(nums.length + 1).fill(null).map(() => []);
  for (const [num, count] of freq) buckets[count].push(num);

  const result = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    result.push(...buckets[i]);
  }
  return result.slice(0, k);
}

// Median of Data Stream - Two Heaps approach
class MedianFinder {
  constructor() {
    this.maxHeap = new MinHeap(); // store negated values for max behavior
    this.minHeap = new MinHeap();
  }

  addNum(num) {
    this.maxHeap.push(-num);
    this.minHeap.push(-this.maxHeap.pop());
    if (this.minHeap.size() > this.maxHeap.size()) {
      this.maxHeap.push(-this.minHeap.pop());
    }
  }

  findMedian() {
    if (this.maxHeap.size() > this.minHeap.size()) {
      return -this.maxHeap.peek();
    }
    return (-this.maxHeap.peek() + this.minHeap.peek()) / 2;
  }
}`}
              </div>

              <h3>Heap Sort</h3>
              <p>
                Heap sort builds a max-heap from the array, then repeatedly extracts the maximum and places it at the end. Time: O(n log n), Space: O(1) in-place. Not stable but guaranteed O(n log n) worst case.
              </p>

              <div className="code-block">
{`// Heap Sort - O(n log n) time, O(1) space
function heapSort(arr) {
  const n = arr.length;

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }

  // Extract elements one by one
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];  // Move max to end
    heapify(arr, i, 0);  // Restore heap property
  }
  return arr;
}

function heapify(arr, n, i) {
  let largest = i;
  const left = 2 * i + 1, right = 2 * i + 2;
  if (left < n && arr[left] > arr[largest]) largest = left;
  if (right < n && arr[right] > arr[largest]) largest = right;
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Top-K Pattern:</strong> For "K largest" use a min-heap of size K (evict the smallest when full). For "K smallest" use a max-heap of size K. This gives O(n log k) time which is better than sorting O(n log n) when k is much smaller than n.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: GRAPHS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="graphs">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🕸️</span> Graphs
              </h2>

              <GraphTraversalDiagram />

              <h3>Graph Representations</h3>
              <div className="code-block">
{`// Adjacency List (most common for interviews)
const graph = {
  'A': ['B', 'C'],
  'B': ['D', 'E'],
  'C': ['F'],
  'D': [],
  'E': ['F'],
  'F': []
};

// Adjacency Matrix (good for dense graphs)
// matrix[i][j] = 1 if edge from i to j, 0 otherwise
const matrix = [
  [0, 1, 1, 0, 0, 0],
  [0, 0, 0, 1, 1, 0],
  [0, 0, 0, 0, 0, 1],
  [0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1],
  [0, 0, 0, 0, 0, 0],
];

// BFS - O(V + E) - shortest path in unweighted graphs
function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];

  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}

// DFS - O(V + E) - path finding, cycle detection, topological sort
function dfs(graph, start) {
  const visited = new Set();
  const order = [];

  function explore(node) {
    visited.add(node);
    order.push(node);
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) explore(neighbor);
    }
  }

  explore(start);
  return order;
}`}
              </div>

              <h3>Shortest Path Algorithms</h3>
              <div className="code-block">
{`// Dijkstra's Algorithm - O((V + E) log V) with min-heap
// Works for non-negative weighted graphs
function dijkstra(graph, start) {
  const dist = {};
  for (const node in graph) dist[node] = Infinity;
  dist[start] = 0;

  // Simple priority queue using array (use heap in production)
  const pq = [[0, start]];  // [distance, node]

  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift();

    if (d > dist[u]) continue;  // Skip outdated entries

    for (const [v, weight] of graph[u] || []) {
      const newDist = dist[u] + weight;
      if (newDist < dist[v]) {
        dist[v] = newDist;
        pq.push([newDist, v]);
      }
    }
  }
  return dist;
}

// Bellman-Ford - O(V * E)
// Handles negative weights, detects negative cycles
function bellmanFord(edges, V, start) {
  const dist = new Array(V).fill(Infinity);
  dist[start] = 0;

  for (let i = 0; i < V - 1; i++) {
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
      }
    }
  }

  // Check for negative cycles
  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
      return null;  // Negative cycle detected
    }
  }
  return dist;
}

// Topological Sort (Kahn's Algorithm - BFS) - O(V + E)
function topologicalSort(graph, V) {
  const inDegree = new Array(V).fill(0);
  for (let u = 0; u < V; u++) {
    for (const v of graph[u] || []) inDegree[v]++;
  }

  const queue = [];
  for (let i = 0; i < V; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const order = [];
  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    for (const v of graph[u] || []) {
      inDegree[v]--;
      if (inDegree[v] === 0) queue.push(v);
    }
  }

  return order.length === V ? order : [];  // Empty if cycle exists
}`}
              </div>

              <h3>Union-Find (Disjoint Set Union)</h3>
              <div className="code-block">
{`// Union-Find with Path Compression and Union by Rank
// Near O(1) amortized per operation (inverse Ackermann)
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
    this.count = n;  // Number of connected components
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);  // Path compression
    }
    return this.parent[x];
  }

  union(x, y) {
    const px = this.find(x), py = this.find(y);
    if (px === py) return false;
    // Union by rank
    if (this.rank[px] < this.rank[py]) this.parent[px] = py;
    else if (this.rank[px] > this.rank[py]) this.parent[py] = px;
    else { this.parent[py] = px; this.rank[px]++; }
    this.count--;
    return true;
  }

  connected(x, y) { return this.find(x) === this.find(y); }
}

// Kruskal's MST - O(E log E) using Union-Find
function kruskal(edges, V) {
  edges.sort((a, b) => a[2] - b[2]);  // Sort by weight
  const uf = new UnionFind(V);
  const mst = [];
  let totalWeight = 0;

  for (const [u, v, w] of edges) {
    if (uf.union(u, v)) {
      mst.push([u, v, w]);
      totalWeight += w;
      if (mst.length === V - 1) break;
    }
  }
  return { mst, totalWeight };
}`}
              </div>

              <h3>Graph Algorithm Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Time</th>
                      <th>Space</th>
                      <th>Weights</th>
                      <th>Use Cases</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>BFS</strong></td>
                      <td>O(V+E)</td>
                      <td>O(V)</td>
                      <td>Unweighted only</td>
                      <td>Shortest path (unweighted), level-order, connected components</td>
                    </tr>
                    <tr>
                      <td><strong>DFS</strong></td>
                      <td>O(V+E)</td>
                      <td>O(V)</td>
                      <td>Any</td>
                      <td>Cycle detection, topological sort, path finding, backtracking</td>
                    </tr>
                    <tr>
                      <td><strong>Dijkstra</strong></td>
                      <td>O((V+E) log V)</td>
                      <td>O(V)</td>
                      <td>Non-negative</td>
                      <td>Single-source shortest path, GPS navigation</td>
                    </tr>
                    <tr>
                      <td><strong>Bellman-Ford</strong></td>
                      <td>O(V*E)</td>
                      <td>O(V)</td>
                      <td>Any (detects negative cycles)</td>
                      <td>Negative weights, currency arbitrage detection</td>
                    </tr>
                    <tr>
                      <td><strong>Floyd-Warshall</strong></td>
                      <td>O(V^3)</td>
                      <td>O(V^2)</td>
                      <td>Any</td>
                      <td>All-pairs shortest paths, transitive closure</td>
                    </tr>
                    <tr>
                      <td><strong>Kruskal</strong></td>
                      <td>O(E log E)</td>
                      <td>O(V)</td>
                      <td>Weighted undirected</td>
                      <td>Minimum spanning tree (sparse graphs)</td>
                    </tr>
                    <tr>
                      <td><strong>Prim</strong></td>
                      <td>O((V+E) log V)</td>
                      <td>O(V)</td>
                      <td>Weighted undirected</td>
                      <td>Minimum spanning tree (dense graphs)</td>
                    </tr>
                    <tr>
                      <td><strong>Topological Sort</strong></td>
                      <td>O(V+E)</td>
                      <td>O(V)</td>
                      <td>DAG only</td>
                      <td>Task scheduling, dependency resolution, build systems</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: SORTING ALGORITHMS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="sorting">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔄</span> Sorting Algorithms
              </h2>

              <MergeSortDiagram />

              <h3>Comparison-Based Sorting</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Best</th>
                      <th>Average</th>
                      <th>Worst</th>
                      <th>Space</th>
                      <th>Stable</th>
                      <th>In-Place</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Bubble Sort</strong></td>
                      <td>O(n)</td>
                      <td>O(n2)</td>
                      <td>O(n2)</td>
                      <td>O(1)</td>
                      <td>Yes</td>
                      <td>Yes</td>
                    </tr>
                    <tr>
                      <td><strong>Selection Sort</strong></td>
                      <td>O(n2)</td>
                      <td>O(n2)</td>
                      <td>O(n2)</td>
                      <td>O(1)</td>
                      <td>No</td>
                      <td>Yes</td>
                    </tr>
                    <tr>
                      <td><strong>Insertion Sort</strong></td>
                      <td>O(n)</td>
                      <td>O(n2)</td>
                      <td>O(n2)</td>
                      <td>O(1)</td>
                      <td>Yes</td>
                      <td>Yes</td>
                    </tr>
                    <tr>
                      <td><strong>Merge Sort</strong></td>
                      <td>O(n log n)</td>
                      <td>O(n log n)</td>
                      <td>O(n log n)</td>
                      <td>O(n)</td>
                      <td>Yes</td>
                      <td>No</td>
                    </tr>
                    <tr>
                      <td><strong>Quick Sort</strong></td>
                      <td>O(n log n)</td>
                      <td>O(n log n)</td>
                      <td>O(n2)</td>
                      <td>O(log n)</td>
                      <td>No</td>
                      <td>Yes</td>
                    </tr>
                    <tr>
                      <td><strong>Heap Sort</strong></td>
                      <td>O(n log n)</td>
                      <td>O(n log n)</td>
                      <td>O(n log n)</td>
                      <td>O(1)</td>
                      <td>No</td>
                      <td>Yes</td>
                    </tr>
                    <tr>
                      <td><strong>Tim Sort</strong></td>
                      <td>O(n)</td>
                      <td>O(n log n)</td>
                      <td>O(n log n)</td>
                      <td>O(n)</td>
                      <td>Yes</td>
                      <td>No</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Sorting Performance: Average Operations on 10,000 Elements"
                maxValue={100000000}
                unit=" ops"
                data={[
                  { label: 'Merge Sort', value: 133000, color: '#10b981' },
                  { label: 'Quick Sort', value: 120000, color: '#22c55e' },
                  { label: 'Heap Sort', value: 140000, color: '#3b82f6' },
                  { label: 'Tim Sort', value: 110000, color: '#06b6d4' },
                  { label: 'Insertion Sort', value: 25000000, color: '#f59e0b' },
                  { label: 'Bubble Sort', value: 100000000, color: '#ef4444' },
                ]}
              />

              <div className="code-block">
{`// Merge Sort - O(n log n) time, O(n) space, stable
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}

// Quick Sort - O(n log n) avg, O(n^2) worst, in-place
function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  // Randomized pivot to avoid worst case
  const randomIdx = low + Math.floor(Math.random() * (high - low + 1));
  [arr[randomIdx], arr[high]] = [arr[high], arr[randomIdx]];

  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

// Quick Select - O(n) average for finding kth smallest
function quickSelect(arr, k, low = 0, high = arr.length - 1) {
  if (low === high) return arr[low];
  const pi = partition(arr, low, high);
  if (k === pi) return arr[pi];
  if (k < pi) return quickSelect(arr, k, low, pi - 1);
  return quickSelect(arr, k, pi + 1, high);
}`}
              </div>

              <h3>Non-Comparison Sorting</h3>
              <p>These algorithms break the O(n log n) lower bound for comparison sorts by exploiting integer properties:</p>

              <div className="code-block">
{`// Counting Sort - O(n + k) where k = range of values
function countingSort(arr) {
  const max = Math.max(...arr);
  const count = new Array(max + 1).fill(0);
  for (const num of arr) count[num]++;

  const result = [];
  for (let i = 0; i <= max; i++) {
    while (count[i]-- > 0) result.push(i);
  }
  return result;
}

// Radix Sort - O(d * (n + k)) where d = number of digits
function radixSort(arr) {
  const max = Math.max(...arr);
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    countingSortByDigit(arr, exp);
  }
  return arr;
}

function countingSortByDigit(arr, exp) {
  const output = new Array(arr.length);
  const count = new Array(10).fill(0);

  for (const num of arr) count[Math.floor(num / exp) % 10]++;
  for (let i = 1; i < 10; i++) count[i] += count[i - 1];

  for (let i = arr.length - 1; i >= 0; i--) {
    const digit = Math.floor(arr[i] / exp) % 10;
    output[count[digit] - 1] = arr[i];
    count[digit]--;
  }

  for (let i = 0; i < arr.length; i++) arr[i] = output[i];
}

// Bucket Sort - O(n + k) average for uniform distribution
function bucketSort(arr, bucketCount = 10) {
  const min = Math.min(...arr), max = Math.max(...arr);
  const range = (max - min) / bucketCount + 1;
  const buckets = Array.from({ length: bucketCount }, () => []);

  for (const num of arr) {
    const idx = Math.floor((num - min) / range);
    buckets[idx].push(num);
  }

  return buckets.flatMap(bucket => bucket.sort((a, b) => a - b));
}`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>When to use which sort:</strong> Small/nearly sorted data: Insertion Sort. General purpose: Merge Sort (stable) or Quick Sort (in-place). Guaranteed worst case: Heap Sort. Integers in known range: Counting/Radix Sort. Real-world: Tim Sort (Python/Java default -- hybrid of merge + insertion).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: DYNAMIC PROGRAMMING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="dynamic-programming">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🧩</span> Dynamic Programming
              </h2>

              <p>
                Dynamic Programming (DP) solves complex problems by breaking them into overlapping subproblems and storing their solutions. There are two approaches: <strong>memoization</strong> (top-down, recursive with cache) and <strong>tabulation</strong> (bottom-up, iterative with table).
              </p>

              <h3>Memoization vs Tabulation</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>Memoization (Top-Down)</th>
                      <th>Tabulation (Bottom-Up)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Approach</strong></td>
                      <td>Recursive + cache</td>
                      <td>Iterative + table</td>
                    </tr>
                    <tr>
                      <td><strong>Computes</strong></td>
                      <td>Only needed subproblems</td>
                      <td>All subproblems</td>
                    </tr>
                    <tr>
                      <td><strong>Stack space</strong></td>
                      <td>O(depth) recursion stack</td>
                      <td>No recursion overhead</td>
                    </tr>
                    <tr>
                      <td><strong>Ease of coding</strong></td>
                      <td>Often easier to think about</td>
                      <td>Requires understanding order</td>
                    </tr>
                    <tr>
                      <td><strong>Space optimization</strong></td>
                      <td>Harder to optimize</td>
                      <td>Can often reduce to O(n) or O(1)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`// Fibonacci - comparing approaches
// Naive recursive: O(2^n) time - exponential!
function fibNaive(n) {
  if (n <= 1) return n;
  return fibNaive(n - 1) + fibNaive(n - 2);
}

// Memoization (top-down): O(n) time, O(n) space
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

// Tabulation (bottom-up): O(n) time, O(n) space
function fibTab(n) {
  if (n <= 1) return n;
  const dp = new Array(n + 1);
  dp[0] = 0; dp[1] = 1;
  for (let i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];
  return dp[n];
}

// Space-optimized: O(n) time, O(1) space
function fibOpt(n) {
  if (n <= 1) return n;
  let prev2 = 0, prev1 = 1;
  for (let i = 2; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`}
              </div>

              <h3>DP Pattern Classification</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Pattern</th>
                      <th>Description</th>
                      <th>Classic Problems</th>
                      <th>Recurrence</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>0/1 Knapsack</strong></td>
                      <td>Choose items with weight limit, include/exclude each item</td>
                      <td>Knapsack, subset sum, partition equal subset, target sum</td>
                      <td>dp[i][w] = max(dp[i-1][w], dp[i-1][w-wt[i]] + val[i])</td>
                    </tr>
                    <tr>
                      <td><strong>Unbounded Knapsack</strong></td>
                      <td>Items can be used unlimited times</td>
                      <td>Coin change, rod cutting, unbounded knapsack</td>
                      <td>dp[w] = max(dp[w], dp[w-wt[i]] + val[i])</td>
                    </tr>
                    <tr>
                      <td><strong>LCS / Subsequence</strong></td>
                      <td>Match characters across two sequences</td>
                      <td>LCS, edit distance, longest palindromic subsequence</td>
                      <td>dp[i][j] based on match/mismatch of s1[i], s2[j]</td>
                    </tr>
                    <tr>
                      <td><strong>LIS</strong></td>
                      <td>Longest increasing subsequence in array</td>
                      <td>LIS, Russian doll envelopes, longest chain</td>
                      <td>dp[i] = max(dp[j] + 1) for all j &lt; i where a[j] &lt; a[i]</td>
                    </tr>
                    <tr>
                      <td><strong>Grid / Matrix</strong></td>
                      <td>Traverse grid with constraints</td>
                      <td>Unique paths, min path sum, dungeon game</td>
                      <td>dp[i][j] = f(dp[i-1][j], dp[i][j-1])</td>
                    </tr>
                    <tr>
                      <td><strong>Interval DP</strong></td>
                      <td>Optimal way to process an interval</td>
                      <td>Matrix chain multiplication, burst balloons, palindrome partition</td>
                      <td>dp[i][j] = min/max over k of dp[i][k] + dp[k+1][j] + cost</td>
                    </tr>
                    <tr>
                      <td><strong>State Machine</strong></td>
                      <td>Track states and transitions</td>
                      <td>Buy/sell stock problems, house robber</td>
                      <td>dp[i][state] based on transitions</td>
                    </tr>
                    <tr>
                      <td><strong>Bitmask DP</strong></td>
                      <td>Use bitmask to represent subsets</td>
                      <td>TSP, assignment problem, counting subsets</td>
                      <td>{'dp[mask][i] = f(dp[mask ^ (1 << j)][j])'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`// 0/1 Knapsack - O(n * W) time and space
function knapsack(weights, values, W) {
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(W + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= W; w++) {
      dp[i][w] = dp[i-1][w];  // Don't take item i
      if (weights[i-1] <= w) {
        dp[i][w] = Math.max(dp[i][w], dp[i-1][w - weights[i-1]] + values[i-1]);
      }
    }
  }
  return dp[n][W];
}

// Coin Change - minimum coins (unbounded knapsack)
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] !== Infinity) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

// Longest Common Subsequence - O(m * n)
function longestCommonSubsequence(text1, text2) {
  const m = text1.length, n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i-1] === text2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
      else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[m][n];
}

// Longest Increasing Subsequence - O(n log n) with binary search
function lengthOfLIS(nums) {
  const tails = [];
  for (const num of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (tails[mid] < num) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = num;
  }
  return tails.length;
}

// House Robber - O(n) time, O(1) space
function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const num of nums) {
    const curr = Math.max(prev1, prev2 + num);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>DP Problem-Solving Framework:</strong> (1) Define subproblems: what state captures the progress? (2) Write the recurrence relation. (3) Identify base cases. (4) Determine computation order (bottom-up). (5) Optimize space if possible (often only need previous row/state).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: GREEDY ALGORITHMS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="greedy">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">💰</span> Greedy Algorithms
              </h2>

              <p>
                Greedy algorithms make the locally optimal choice at each step, hoping to find the global optimum. They work when the problem has <strong>optimal substructure</strong> (optimal solution contains optimal solutions to subproblems) and the <strong>greedy choice property</strong> (local optimum leads to global optimum).
              </p>

              <div className="code-block">
{`// Activity Selection / Interval Scheduling - O(n log n)
// Select maximum non-overlapping intervals
function maxActivities(intervals) {
  intervals.sort((a, b) => a[1] - b[1]);  // Sort by end time
  let count = 1, lastEnd = intervals[0][1];

  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] >= lastEnd) {
      count++;
      lastEnd = intervals[i][1];
    }
  }
  return count;
}

// Merge Intervals - O(n log n)
function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const result = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const last = result[result.length - 1];
    if (intervals[i][0] <= last[1]) {
      last[1] = Math.max(last[1], intervals[i][1]);
    } else {
      result.push(intervals[i]);
    }
  }
  return result;
}

// Jump Game - O(n) greedy
function canJump(nums) {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
  }
  return true;
}

// Fractional Knapsack - O(n log n) greedy (unlike 0/1 which needs DP)
function fractionalKnapsack(items, W) {
  // Sort by value/weight ratio descending
  items.sort((a, b) => (b.value / b.weight) - (a.value / a.weight));
  let totalValue = 0, remaining = W;

  for (const item of items) {
    if (remaining === 0) break;
    const take = Math.min(item.weight, remaining);
    totalValue += take * (item.value / item.weight);
    remaining -= take;
  }
  return totalValue;
}

// Huffman Coding (concept - build optimal prefix code)
// 1. Create leaf nodes for each character with its frequency
// 2. Build min-heap from leaves
// 3. While heap has more than 1 node:
//    a. Extract two minimum frequency nodes
//    b. Create internal node with sum of frequencies
//    c. Insert back into heap
// 4. Remaining node is the root of Huffman tree
// Result: frequent characters get shorter codes`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Greedy vs DP:</strong> Greedy works for activity selection, Huffman, fractional knapsack, and minimum spanning tree. It does NOT work for 0/1 knapsack, longest common subsequence, or edit distance -- those require DP. If unsure, try to find a counterexample for the greedy approach.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 13: SLIDING WINDOW & TWO POINTERS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="sliding-window">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🪟</span> Sliding Window & Two Pointers
              </h2>

              <p>
                These are two of the most frequently tested patterns in coding interviews. They reduce brute-force O(n2) or O(n3) solutions to O(n) by maintaining and adjusting a window or pair of pointers efficiently.
              </p>

              <h3>Fixed-Size Window</h3>
              <div className="code-block">
{`// Maximum Average Subarray of Size K - O(n)
function findMaxAverage(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let maxSum = sum;

  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    maxSum = Math.max(maxSum, sum);
  }
  return maxSum / k;
}

// Contains Duplicate Within K Distance
function containsNearbyDuplicate(nums, k) {
  const window = new Set();
  for (let i = 0; i < nums.length; i++) {
    if (window.has(nums[i])) return true;
    window.add(nums[i]);
    if (window.size > k) window.delete(nums[i - k]);
  }
  return false;
}`}
              </div>

              <h3>Variable-Size Window (Shrinking Technique)</h3>
              <div className="code-block">
{`// Minimum Window Substring - O(n) time, O(k) space
function minWindow(s, t) {
  const need = new Map();
  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);

  let have = 0, required = need.size;
  let left = 0, minLen = Infinity, minStart = 0;
  const window = new Map();

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    window.set(ch, (window.get(ch) || 0) + 1);

    if (need.has(ch) && window.get(ch) === need.get(ch)) have++;

    while (have === required) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        minStart = left;
      }
      const leftCh = s[left];
      window.set(leftCh, window.get(leftCh) - 1);
      if (need.has(leftCh) && window.get(leftCh) < need.get(leftCh)) have--;
      left++;
    }
  }

  return minLen === Infinity ? '' : s.substring(minStart, minStart + minLen);
}

// Longest Repeating Character Replacement - O(n)
function characterReplacement(s, k) {
  const count = {};
  let left = 0, maxFreq = 0, maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    count[s[right]] = (count[s[right]] || 0) + 1;
    maxFreq = Math.max(maxFreq, count[s[right]]);

    // Window size - max frequency > k means we need to shrink
    while ((right - left + 1) - maxFreq > k) {
      count[s[left]]--;
      left++;
    }
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}

// Three Sum - O(n^2) using sorting + two pointers
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;  // Skip duplicates
    let left = i + 1, right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++; right--;
      } else if (sum < 0) left++;
      else right--;
    }
  }
  return result;
}`}
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Pattern Recognition:</strong> Use sliding window when the problem asks for "longest/shortest subarray/substring" with a condition. Use two pointers when working with sorted arrays, pair-finding, or partitioning. If the window condition is violated, shrink from the left.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 14: RECURSION & BACKTRACKING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="recursion-backtracking">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔁</span> Recursion & Backtracking
              </h2>

              <p>
                Backtracking is a systematic way to explore all possible solutions by building candidates incrementally and <strong>abandoning</strong> ("backtracking") a candidate as soon as it is determined to be invalid. It is essentially DFS on the solution tree with pruning.
              </p>

              <div className="code-block">
{`// Permutations - O(n * n!)
function permute(nums) {
  const result = [];

  function backtrack(path, used) {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      path.push(nums[i]);
      used[i] = true;
      backtrack(path, used);
      path.pop();          // Backtrack
      used[i] = false;     // Undo choice
    }
  }

  backtrack([], new Array(nums.length).fill(false));
  return result;
}

// Combinations (n choose k) - O(C(n,k))
function combine(n, k) {
  const result = [];

  function backtrack(start, combo) {
    if (combo.length === k) {
      result.push([...combo]);
      return;
    }
    for (let i = start; i <= n - (k - combo.length) + 1; i++) {  // Pruning!
      combo.push(i);
      backtrack(i + 1, combo);
      combo.pop();
    }
  }

  backtrack(1, []);
  return result;
}

// Subsets (Power Set) - O(2^n)
function subsets(nums) {
  const result = [];

  function backtrack(start, subset) {
    result.push([...subset]);
    for (let i = start; i < nums.length; i++) {
      subset.push(nums[i]);
      backtrack(i + 1, subset);
      subset.pop();
    }
  }

  backtrack(0, []);
  return result;
}

// N-Queens - O(n!)
function solveNQueens(n) {
  const result = [];
  const board = Array.from({ length: n }, () => '.'.repeat(n));
  const cols = new Set(), diag1 = new Set(), diag2 = new Set();

  function backtrack(row) {
    if (row === n) {
      result.push([...board]);
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;

      cols.add(col); diag1.add(row - col); diag2.add(row + col);
      board[row] = board[row].substring(0, col) + 'Q' + board[row].substring(col + 1);

      backtrack(row + 1);

      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);
      board[row] = board[row].substring(0, col) + '.' + board[row].substring(col + 1);
    }
  }

  backtrack(0);
  return result;
}

// Sudoku Solver - O(9^(empty cells))
function solveSudoku(board) {
  function isValid(row, col, num) {
    for (let i = 0; i < 9; i++) {
      if (board[row][i] === num) return false;
      if (board[i][col] === num) return false;
      const boxRow = 3 * Math.floor(row / 3) + Math.floor(i / 3);
      const boxCol = 3 * Math.floor(col / 3) + (i % 3);
      if (board[boxRow][boxCol] === num) return false;
    }
    return true;
  }

  function solve() {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === '.') {
          for (let num = 1; num <= 9; num++) {
            const ch = String(num);
            if (isValid(r, c, ch)) {
              board[r][c] = ch;
              if (solve()) return true;
              board[r][c] = '.';  // Backtrack
            }
          }
          return false;  // No valid number found
        }
      }
    }
    return true;  // All cells filled
  }

  solve();
}`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Backtracking Template:</strong> (1) Define the choices at each step. (2) Make a choice. (3) Recurse. (4) Undo the choice (backtrack). (5) Add pruning conditions to skip invalid branches early. The key difference from brute-force is pruning -- cutting off invalid paths before exploring them fully.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 15: BIT MANIPULATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="bit-manipulation">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔢</span> Bit Manipulation
              </h2>

              <p>
                Bit manipulation operates directly on binary representations of integers. These techniques enable O(1) operations that would otherwise require O(n) and are frequently asked in interviews.
              </p>

              <h3>Core Bit Operations</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Operation</th>
                      <th>Syntax</th>
                      <th>Example (5=101, 3=011)</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>AND</strong></td>
                      <td>a & b</td>
                      <td>101 & 011 = 001 (1)</td>
                      <td>Check if bit is set, clear bits</td>
                    </tr>
                    <tr>
                      <td><strong>OR</strong></td>
                      <td>a | b</td>
                      <td>101 | 011 = 111 (7)</td>
                      <td>Set a bit</td>
                    </tr>
                    <tr>
                      <td><strong>XOR</strong></td>
                      <td>a ^ b</td>
                      <td>101 ^ 011 = 110 (6)</td>
                      <td>Toggle bits, find unique element</td>
                    </tr>
                    <tr>
                      <td><strong>NOT</strong></td>
                      <td>~a</td>
                      <td>~101 = ...010</td>
                      <td>Flip all bits</td>
                    </tr>
                    <tr>
                      <td><strong>Left Shift</strong></td>
                      <td>{'a << n'}</td>
                      <td>{'101 << 1 = 1010 (10)'}</td>
                      <td>Multiply by 2^n</td>
                    </tr>
                    <tr>
                      <td><strong>Right Shift</strong></td>
                      <td>{'a >> n'}</td>
                      <td>{'101 >> 1 = 10 (2)'}</td>
                      <td>Divide by 2^n</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`// Common Bit Tricks

// Check if power of 2: n & (n-1) === 0
function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}

// Count set bits (Hamming weight) - O(number of set bits)
function countBits(n) {
  let count = 0;
  while (n) {
    n &= (n - 1);  // Clear lowest set bit
    count++;
  }
  return count;
}

// Single Number (every element appears twice except one) - O(n), O(1) space
function singleNumber(nums) {
  return nums.reduce((xor, num) => xor ^ num, 0);
  // XOR properties: a ^ a = 0, a ^ 0 = a, commutative & associative
}

// Single Number II (every element appears three times except one)
function singleNumberII(nums) {
  let ones = 0, twos = 0;
  for (const num of nums) {
    ones = (ones ^ num) & ~twos;
    twos = (twos ^ num) & ~ones;
  }
  return ones;
}

// Get/Set/Clear specific bit
function getBit(n, i) { return (n >> i) & 1; }
function setBit(n, i) { return n | (1 << i); }
function clearBit(n, i) { return n & ~(1 << i); }
function toggleBit(n, i) { return n ^ (1 << i); }

// Swap two numbers without temp variable
function swap(a, b) {
  a = a ^ b;
  b = a ^ b;  // b = (a^b)^b = a
  a = a ^ b;  // a = (a^b)^a = b
  return [a, b];
}

// Subsets using bitmask - O(2^n * n)
function subsetsWithBitmask(nums) {
  const result = [];
  const n = nums.length;
  for (let mask = 0; mask < (1 << n); mask++) {
    const subset = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(nums[i]);
    }
    result.push(subset);
  }
  return result;
}`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Key XOR Properties:</strong> a ^ a = 0, a ^ 0 = a, XOR is commutative and associative. This makes XOR perfect for finding the single unique element, toggling states, and parity checks. In bitmask DP, integers represent subsets: bit i is set means element i is included.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 16: COMMON INTERVIEW PATTERNS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="interview-patterns">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🎯</span> Common Interview Patterns
              </h2>

              <p>
                Recognizing which pattern to apply is often the hardest part of solving a coding problem. Here is a pattern-matching guide to help you identify the right approach quickly.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Pattern</th>
                      <th>Trigger Words / Clues</th>
                      <th>Data Structures</th>
                      <th>Example Problems</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Two Pointers</strong></td>
                      <td>Sorted array, pair with sum, palindrome</td>
                      <td>Array</td>
                      <td>Two Sum II, 3Sum, container with most water, valid palindrome</td>
                    </tr>
                    <tr>
                      <td><strong>Sliding Window</strong></td>
                      <td>Subarray/substring, consecutive, at most K</td>
                      <td>Array, Hash Map</td>
                      <td>Min window substring, longest unique substring, max sum subarray</td>
                    </tr>
                    <tr>
                      <td><strong>Fast & Slow Pointers</strong></td>
                      <td>Cycle detection, middle of list, happy number</td>
                      <td>Linked List</td>
                      <td>Linked list cycle, find middle, palindrome linked list</td>
                    </tr>
                    <tr>
                      <td><strong>Merge Intervals</strong></td>
                      <td>Overlapping intervals, scheduling, ranges</td>
                      <td>Array (sorted)</td>
                      <td>Merge intervals, insert interval, meeting rooms</td>
                    </tr>
                    <tr>
                      <td><strong>Top-K Elements</strong></td>
                      <td>K largest/smallest/frequent, Kth element</td>
                      <td>Heap</td>
                      <td>Top K frequent, K closest points, Kth largest</td>
                    </tr>
                    <tr>
                      <td><strong>BFS</strong></td>
                      <td>Shortest path, level by level, minimum steps</td>
                      <td>Queue, Graph</td>
                      <td>Word ladder, rotten oranges, shortest path in grid</td>
                    </tr>
                    <tr>
                      <td><strong>DFS / Backtracking</strong></td>
                      <td>All combinations, permutations, path exists</td>
                      <td>Stack/Recursion, Graph</td>
                      <td>N-Queens, combination sum, word search, islands</td>
                    </tr>
                    <tr>
                      <td><strong>Dynamic Programming</strong></td>
                      <td>Optimal, count ways, min/max, overlapping subproblems</td>
                      <td>Array/Matrix</td>
                      <td>Coin change, knapsack, LCS, edit distance, unique paths</td>
                    </tr>
                    <tr>
                      <td><strong>Monotonic Stack</strong></td>
                      <td>Next greater/smaller, histogram, temperatures</td>
                      <td>Stack</td>
                      <td>Daily temperatures, largest rectangle, trapping rain water</td>
                    </tr>
                    <tr>
                      <td><strong>Union Find</strong></td>
                      <td>Connected components, groups, redundant connection</td>
                      <td>Disjoint Set</td>
                      <td>Number of islands (UF variant), accounts merge, graph valid tree</td>
                    </tr>
                    <tr>
                      <td><strong>Prefix Sum</strong></td>
                      <td>Range sum, subarray sum equals K, continuous subarray</td>
                      <td>Array, Hash Map</td>
                      <td>Subarray sum equals K, range sum query, product except self</td>
                    </tr>
                    <tr>
                      <td><strong>Trie</strong></td>
                      <td>Prefix search, autocomplete, word dictionary</td>
                      <td>Trie</td>
                      <td>Implement trie, word search II, replace words</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Data Structure Operation Time (Relative, lower is faster)"
                maxValue={100}
                unit=""
                data={[
                  { label: 'Hash Table Lookup', value: 1, color: '#10b981' },
                  { label: 'Array Access [i]', value: 1, color: '#10b981' },
                  { label: 'Heap peek()', value: 1, color: '#22c55e' },
                  { label: 'BST Search', value: 20, color: '#3b82f6' },
                  { label: 'Heap insert()', value: 20, color: '#3b82f6' },
                  { label: 'Array Search', value: 50, color: '#f59e0b' },
                  { label: 'Linked List Search', value: 50, color: '#f59e0b' },
                  { label: 'Array Insert (middle)', value: 50, color: '#ef4444' },
                ]}
              />

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Problem-Solving Approach:</strong> (1) Understand the problem -- ask clarifying questions. (2) Work through examples by hand. (3) Identify the pattern. (4) Write pseudocode. (5) Code the solution. (6) Test with edge cases: empty input, single element, duplicates, negative numbers, very large input.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 17: INTERVIEW QUESTIONS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="interview-questions">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">❓</span> 50+ Interview Questions
              </h2>

              <p>
                These questions cover the full spectrum of DSA interview topics. Each question includes a brief approach hint and difficulty indicator. Practice solving these under timed conditions (30-45 minutes per problem).
              </p>

              <div className="note note--info">
                <span className="note__icon">📦</span>
                <div className="note__content">
                  <strong>Arrays, Strings & Hashing (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>[Easy] Two Sum.</strong> <em>Use a hash map to store complement and index. One pass O(n). Handle duplicates by checking before inserting.</em></li>
                    <li><strong>[Medium] Group Anagrams.</strong> <em>Sort each string as key, or use character frequency count as key. Hash map groups strings. O(n * k log k) or O(n * k).</em></li>
                    <li><strong>[Medium] Longest Substring Without Repeating Characters.</strong> <em>Sliding window with a Set. Expand right, shrink left when duplicate found. O(n) time.</em></li>
                    <li><strong>[Medium] Product of Array Except Self.</strong> <em>Two passes: prefix product from left, then multiply with suffix product from right. O(n) time, O(1) extra space.</em></li>
                    <li><strong>[Medium] Top K Frequent Elements.</strong> <em>Count frequencies with hash map, then use bucket sort (index = frequency) for O(n). Or use min-heap of size K for O(n log k).</em></li>
                    <li><strong>[Medium] Encode and Decode Strings.</strong> <em>Encode each string as "length#string". Decode by reading length, then extracting that many characters. Handles any character.</em></li>
                    <li><strong>[Hard] Minimum Window Substring.</strong> <em>Sliding window with two maps (need, have). Expand right to satisfy, shrink left to minimize. O(n) time.</em></li>
                    <li><strong>[Medium] Valid Sudoku.</strong> <em>Use hash sets for each row, column, and 3x3 box. Single pass checking. Box index = (row/3)*3 + col/3.</em></li>
                    <li><strong>[Medium] Longest Consecutive Sequence.</strong> <em>Put all numbers in a Set. For each number that is the START of a sequence (n-1 not in set), count consecutive. O(n).</em></li>
                    <li><strong>[Hard] Trapping Rain Water.</strong> <em>Two pointers approach: track maxLeft and maxRight. Water at position = min(maxLeft, maxRight) - height[i]. O(n) time, O(1) space.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🔗</span>
                <div className="note__content">
                  <strong>Linked Lists & Stack/Queue (9 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>[Easy] Reverse Linked List.</strong> <em>Iterative: three pointers (prev, curr, next). Recursive: reverse rest, then fix pointers. O(n) time, O(1) or O(n) space.</em></li>
                    <li><strong>[Medium] Add Two Numbers (linked list).</strong> <em>Simulate addition digit by digit with carry. Create new list. Handle different lengths and final carry. O(max(m,n)).</em></li>
                    <li><strong>[Medium] Reorder List.</strong> <em>Find middle (fast/slow), reverse second half, merge two halves by interleaving. O(n) time, O(1) space.</em></li>
                    <li><strong>[Hard] Merge K Sorted Lists.</strong> <em>Min-heap of size K holding list heads. Extract min, add its next. O(n log k) where n = total nodes. Or divide-and-conquer merge.</em></li>
                    <li><strong>[Medium] LRU Cache.</strong> <em>Hash map + doubly linked list. Map stores key to node. List maintains recency order. O(1) get and put.</em></li>
                    <li><strong>[Easy] Valid Parentheses.</strong> <em>Stack: push opening brackets, pop and match for closing. Check stack empty at end. O(n) time.</em></li>
                    <li><strong>[Medium] Daily Temperatures.</strong> <em>Monotonic decreasing stack of indices. When current temp is higher, pop and record distance. O(n).</em></li>
                    <li><strong>[Hard] Largest Rectangle in Histogram.</strong> <em>Monotonic increasing stack. When bar is shorter, calculate area with popped bar as height. O(n).</em></li>
                    <li><strong>[Medium] Design Min Stack.</strong> <em>Two stacks: one for values, one for current minimum. Push min of (value, current min) to min stack. O(1) all operations.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🌳</span>
                <div className="note__content">
                  <strong>Trees & Graphs (11 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>[Easy] Invert Binary Tree.</strong> <em>Recursive: swap left and right children, then recurse. Base case: null node. O(n) time.</em></li>
                    <li><strong>[Easy] Maximum Depth of Binary Tree.</strong> <em>Recursive: 1 + max(depth(left), depth(right)). Base case: null returns 0. O(n) time.</em></li>
                    <li><strong>[Medium] Validate BST.</strong> <em>Pass min/max bounds down recursively. Each node must be within (min, max). O(n) time. Or use inorder traversal and check sorted.</em></li>
                    <li><strong>[Medium] Lowest Common Ancestor.</strong> <em>BST: compare values and go left/right. General tree: if root is p or q return root, else check left/right subtrees. O(n).</em></li>
                    <li><strong>[Medium] Binary Tree Level Order Traversal.</strong> <em>BFS with queue. Process each level (track queue size). O(n) time and space.</em></li>
                    <li><strong>[Hard] Serialize and Deserialize Binary Tree.</strong> <em>Preorder traversal with null markers. Serialize to string, deserialize by reading values sequentially. O(n).</em></li>
                    <li><strong>[Medium] Number of Islands.</strong> <em>DFS/BFS from each unvisited land cell, mark all connected land as visited. Count starts. O(m*n) time.</em></li>
                    <li><strong>[Medium] Course Schedule (Topological Sort).</strong> <em>Build graph + in-degree array. BFS from zero in-degree nodes. If all courses processed, no cycle. O(V+E).</em></li>
                    <li><strong>[Medium] Clone Graph.</strong> <em>BFS/DFS with hash map mapping old node to new node. Visit each node once, copy neighbors. O(V+E).</em></li>
                    <li><strong>[Hard] Word Ladder.</strong> <em>BFS from begin word. At each step, try changing each character. Use word set for O(1) lookup. O(n * m * 26) where m = word length.</em></li>
                    <li><strong>[Hard] Alien Dictionary (Topological Sort).</strong> <em>Compare adjacent words to find character ordering edges. Build graph, run topological sort. Detect invalid input.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">🧩</span>
                <div className="note__content">
                  <strong>Dynamic Programming (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>[Easy] Climbing Stairs.</strong> <em>dp[i] = dp[i-1] + dp[i-2]. Same as Fibonacci. O(n) time, O(1) space with two variables.</em></li>
                    <li><strong>[Medium] Coin Change.</strong> <em>dp[amount] = min(dp[amount], dp[amount-coin]+1) for each coin. Bottom-up, O(amount * coins) time.</em></li>
                    <li><strong>[Medium] Longest Increasing Subsequence.</strong> <em>O(n^2) DP: dp[i] = max(dp[j]+1) for j&lt;i where nums[j]&lt;nums[i]. O(n log n) with binary search on tails array.</em></li>
                    <li><strong>[Medium] Unique Paths.</strong> <em>Grid DP: dp[i][j] = dp[i-1][j] + dp[i][j-1]. Can optimize to 1D array. O(m*n) time.</em></li>
                    <li><strong>[Medium] House Robber.</strong> <em>dp[i] = max(dp[i-1], dp[i-2] + nums[i]). Cannot rob adjacent houses. O(n) time, O(1) space.</em></li>
                    <li><strong>[Medium] Longest Common Subsequence.</strong> <em>2D DP: if chars match dp[i][j]=dp[i-1][j-1]+1, else max(dp[i-1][j], dp[i][j-1]). O(m*n).</em></li>
                    <li><strong>[Hard] Edit Distance.</strong> <em>dp[i][j] = min cost to convert s1[0..i] to s2[0..j]. Three operations: insert, delete, replace. O(m*n).</em></li>
                    <li><strong>[Medium] Word Break.</strong> <em>dp[i] = true if s[0..i] can be segmented. Check all j&lt;i: dp[j] && s[j..i] in dictionary. O(n^2 * m).</em></li>
                    <li><strong>[Medium] Partition Equal Subset Sum.</strong> <em>0/1 knapsack variant. Target = totalSum/2. dp[i] = can we make sum i? O(n * sum) time.</em></li>
                    <li><strong>[Hard] Burst Balloons.</strong> <em>Interval DP: dp[i][j] = max coins from bursting balloons between i and j. Choose last balloon to burst. O(n^3).</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">🔢</span>
                <div className="note__content">
                  <strong>Sorting, Searching & Bit Manipulation (6 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>[Medium] Search in Rotated Sorted Array.</strong> <em>Modified binary search. Determine which half is sorted, then check if target is in that range. O(log n).</em></li>
                    <li><strong>[Medium] Find Minimum in Rotated Sorted Array.</strong> <em>Binary search: if nums[mid]&gt;nums[right], min is in right half. Otherwise left half. O(log n).</em></li>
                    <li><strong>[Medium] Kth Largest Element.</strong> <em>Quick Select O(n) average. Or min-heap of size K: O(n log k). Or sort: O(n log n).</em></li>
                    <li><strong>[Easy] Single Number.</strong> <em>XOR all elements. a^a=0, so duplicates cancel. Remaining value is the unique element. O(n) time, O(1) space.</em></li>
                    <li><strong>[Medium] Counting Bits.</strong> <em>dp[i] = dp[i &gt;&gt; 1] + (i & 1). Or dp[i] = dp[i & (i-1)] + 1. O(n) time.</em></li>
                    <li><strong>[Medium] Merge Intervals.</strong> <em>Sort by start. Iterate and merge overlapping: if current start &le; previous end, extend end. O(n log n).</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🏗️</span>
                <div className="note__content">
                  <strong>Advanced & Design (6 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>[Hard] N-Queens.</strong> <em>Backtracking with three sets (columns, diag1, diag2). Place queen row by row, check constraints. O(n!).</em></li>
                    <li><strong>[Medium] Implement Trie.</strong> <em>Tree of TrieNodes with children map and isEnd flag. Insert/search/startsWith all O(m) where m = word length.</em></li>
                    <li><strong>[Hard] Find Median from Data Stream.</strong> <em>Two heaps: max-heap for lower half, min-heap for upper half. Balance sizes. O(log n) insert, O(1) median.</em></li>
                    <li><strong>[Medium] Design Twitter.</strong> <em>Hash maps for followers and tweets. Merge K sorted lists for news feed. Timestamp for ordering.</em></li>
                    <li><strong>[Hard] Word Search II.</strong> <em>Build Trie from words, then DFS on board. Prune Trie branches as words are found. O(m*n*4^L) per word search.</em></li>
                    <li><strong>[Medium] Task Scheduler.</strong> <em>Greedy: most frequent tasks first. Idle time = (maxFreq-1) * (n+1) + countOfMaxFreq. O(n) time.</em></li>
                  </ol>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 18: REFERENCES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="references">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📖</span> References & Further Reading
              </h2>

              <h3>Essential Books</h3>
              <ul>
                <li><strong>"Introduction to Algorithms" (CLRS)</strong> by Cormen, Leiserson, Rivest, Stein - The definitive algorithms textbook covering every major algorithm and data structure with rigorous proofs.</li>
                <li><strong>"Cracking the Coding Interview"</strong> by Gayle Laakmann McDowell - The classic interview prep book with 189 programming questions and solutions.</li>
                <li><strong>"Algorithm Design Manual"</strong> by Steven Skiena - Practical guide to algorithm design with real-world "war stories" and a catalog of algorithmic problems.</li>
                <li><strong>"Competitive Programming 3"</strong> by Steven Halim - Covers advanced algorithms for competitive programming: segment trees, heavy-light decomposition, advanced DP.</li>
                <li><strong>"Grokking Algorithms"</strong> by Aditya Bhargava - Visual, beginner-friendly introduction to algorithms with illustrated examples.</li>
                <li><strong>"Elements of Programming Interviews"</strong> by Aziz, Lee, Prakash - Comprehensive problem collection organized by topic with detailed solutions in multiple languages.</li>
              </ul>

              <h3>Online Platforms</h3>
              <ul>
                <li><strong>LeetCode</strong> - The most popular platform for coding interview preparation with 2000+ problems, company tags, and contests.</li>
                <li><strong>NeetCode.io</strong> - Curated list of 150 essential LeetCode problems organized by pattern with video explanations.</li>
                <li><strong>AlgoExpert</strong> - 160 hand-picked interview problems with video walkthroughs and space/time complexity analysis.</li>
                <li><strong>HackerRank</strong> - Structured learning paths for data structures and algorithms with interactive coding challenges.</li>
                <li><strong>Codeforces / AtCoder</strong> - Competitive programming platforms with regular contests for advanced algorithmic skills.</li>
              </ul>

              <h3>Video Courses</h3>
              <ul>
                <li><strong>MIT 6.006 Introduction to Algorithms</strong> - Erik Demaine's legendary course covering fundamental algorithms with excellent explanations.</li>
                <li><strong>Stanford CS161 Design and Analysis of Algorithms</strong> - Tim Roughgarden's course on algorithm design paradigms and analysis techniques.</li>
                <li><strong>Abdul Bari's Algorithm Playlist</strong> - YouTube series with clear visual explanations of every major algorithm.</li>
                <li><strong>William Fiset's Graph Theory Playlist</strong> - Comprehensive YouTube series dedicated to graph algorithms with implementations.</li>
              </ul>

              <h3>Quick Reference Tools</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Resources</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Complexity Cheat Sheet</strong></td>
                      <td>Big-O Cheat Sheet (bigocheatsheet.com), Know Thy Complexities</td>
                    </tr>
                    <tr>
                      <td><strong>Visualization</strong></td>
                      <td>VisuAlgo.net, Algorithm Visualizer, USFCA Visualizations</td>
                    </tr>
                    <tr>
                      <td><strong>Pattern Guides</strong></td>
                      <td>NeetCode Roadmap, Blind 75, Grind 75, Sean Prashad's LeetCode Patterns</td>
                    </tr>
                    <tr>
                      <td><strong>System Design</strong></td>
                      <td>Designing Data-Intensive Applications (Kleppmann), System Design Interview (Alex Xu)</td>
                    </tr>
                    <tr>
                      <td><strong>Language-Specific</strong></td>
                      <td>JavaScript: js-algorithms, Python: TheAlgorithms/Python, Java: Algorithms by Sedgewick</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Master the Fundamentals:</strong> Ensure you can implement basic data structures (linked list, BST, heap, graph) from scratch without looking anything up.</li>
                    <li><strong>Learn the Patterns:</strong> Focus on the 12-15 core patterns (two pointers, sliding window, BFS/DFS, DP, backtracking, etc.) rather than memorizing solutions.</li>
                    <li><strong>Practice Deliberately:</strong> Solve 3-5 problems per day under timed conditions. Review solutions you struggle with. Track patterns you find difficult.</li>
                    <li><strong>Communicate Clearly:</strong> Practice explaining your thought process out loud. Interviewers care about how you think, not just whether you get the answer.</li>
                    <li><strong>Handle Edge Cases:</strong> Always consider: empty input, single element, all same elements, negative numbers, integer overflow, very large input.</li>
                    <li><strong>Optimize Iteratively:</strong> Start with brute force, explain why it is slow, then optimize. This shows problem-solving skills even if you do not reach the optimal solution immediately.</li>
                    <li><strong>Mock Interviews:</strong> Practice with a friend or use platforms like Pramp, Interviewing.io, or LeetCode premium mock interviews.</li>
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

export default DSAFundamentals;
