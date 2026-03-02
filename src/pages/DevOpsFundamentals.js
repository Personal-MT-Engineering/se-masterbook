import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'devops-culture', label: 'DevOps Culture & Principles' },
  { id: 'cicd-pipelines', label: 'CI/CD Pipelines' },
  { id: 'containerization', label: 'Containerization' },
  { id: 'container-orchestration', label: 'Container Orchestration' },
  { id: 'gitops', label: 'GitOps' },
  { id: 'observability', label: 'Observability' },
  { id: 'incident-management', label: 'Incident Management' },
  { id: 'sre-principles', label: 'SRE Principles' },
  { id: 'testing-strategies', label: 'Testing Strategies' },
  { id: 'deployment-strategies', label: 'Deployment Strategies' },
  { id: 'secrets-management', label: 'Secrets Management' },
  { id: 'iac-overview', label: 'Infrastructure as Code' },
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

/* ─── CI/CD Pipeline Flow Diagram ─── */
function CICDPipelineDiagram() {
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
      <div className="diagram-container__title">CI/CD Pipeline Flow - Commit to Production</div>
      <svg viewBox="0 0 820 440" style={{ width: '100%', maxWidth: 820 }}>
        <defs>
          <marker id="cicd-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Stage labels */}
        <text x={410} y={25} textAnchor="middle" fill="#e2e8f0" fontSize={14} fontWeight={700}>Continuous Integration / Continuous Delivery Pipeline</text>

        {/* Source / Commit */}
        <motion.rect {...blockStyle('commit', 20, 55, 120, 50, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('commit')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={80} y={78} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Git Commit</text>
        <text x={80} y={93} textAnchor="middle" fill="#dbeafe" fontSize={9}>Push / PR</text>

        {/* Build */}
        <motion.rect {...blockStyle('build', 175, 55, 120, 50, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('build')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={235} y={78} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Build</text>
        <text x={235} y={93} textAnchor="middle" fill="#e9d5ff" fontSize={9}>Compile / Package</text>

        {/* Parallel Test Lanes */}
        <rect x={330} y={40} width={200} height={135} rx={8} fill="none" stroke="#475569" strokeWidth={1} strokeDasharray="5 3" />
        <text x={430} y={58} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight={600}>PARALLEL TESTS</text>

        <motion.rect {...blockStyle('unit', 345, 68, 80, 32, '#10b981')}
          onMouseEnter={() => setHoveredBlock('unit')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={385} y={89} textAnchor="middle" fill="#fff" fontSize={10}>Unit Tests</text>

        <motion.rect {...blockStyle('lint', 435, 68, 80, 32, '#10b981')}
          onMouseEnter={() => setHoveredBlock('lint')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={475} y={89} textAnchor="middle" fill="#fff" fontSize={10}>Lint / SAST</text>

        <motion.rect {...blockStyle('integration', 345, 110, 80, 32, '#06b6d4')}
          onMouseEnter={() => setHoveredBlock('integration')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={385} y={131} textAnchor="middle" fill="#fff" fontSize={10}>Integration</text>

        <motion.rect {...blockStyle('security', 435, 110, 80, 32, '#06b6d4')}
          onMouseEnter={() => setHoveredBlock('security')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={475} y={131} textAnchor="middle" fill="#fff" fontSize={10}>Security Scan</text>

        <motion.rect {...blockStyle('e2e', 390, 148, 80, 24, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('e2e')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={430} y={165} textAnchor="middle" fill="#fff" fontSize={9}>E2E Tests</text>

        {/* Artifact / Registry */}
        <motion.rect {...blockStyle('artifact', 565, 55, 120, 50, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('artifact')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={625} y={78} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Artifact Store</text>
        <text x={625} y={93} textAnchor="middle" fill="#fef3c7" fontSize={9}>Container Registry</text>

        {/* Staging Deploy */}
        <motion.rect {...blockStyle('staging', 175, 220, 140, 50, '#a855f7')}
          onMouseEnter={() => setHoveredBlock('staging')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={245} y={243} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Deploy Staging</text>
        <text x={245} y={258} textAnchor="middle" fill="#e9d5ff" fontSize={9}>Smoke Tests</text>

        {/* Manual Approval Gate */}
        <motion.rect {...blockStyle('approval', 370, 220, 120, 50, '#64748b')}
          onMouseEnter={() => setHoveredBlock('approval')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
        <text x={430} y={243} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Approval Gate</text>
        <text x={430} y={258} textAnchor="middle" fill="#cbd5e1" fontSize={9}>Manual / Auto</text>

        {/* Production Deploy */}
        <motion.rect {...blockStyle('production', 545, 220, 140, 50, '#ef4444')}
          onMouseEnter={() => setHoveredBlock('production')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <text x={615} y={243} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Production</text>
        <text x={615} y={258} textAnchor="middle" fill="#fecaca" fontSize={9}>Canary / Blue-Green</text>

        {/* Monitoring feedback */}
        <motion.rect {...blockStyle('monitor', 545, 320, 140, 45, '#10b981')}
          onMouseEnter={() => setHoveredBlock('monitor')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.9 }} viewport={{ once: true }} />
        <text x={615} y={347} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Monitoring</text>

        {/* Rollback */}
        <motion.rect {...blockStyle('rollback', 370, 320, 120, 45, '#ef4444')}
          onMouseEnter={() => setHoveredBlock('rollback')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.95 }} viewport={{ once: true }} />
        <text x={430} y={347} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Rollback</text>

        {/* Arrows - CI flow */}
        <line x1={140} y1={80} x2={175} y2={80} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#cicd-arrow)" />
        <line x1={295} y1={80} x2={330} y2={80} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#cicd-arrow)" />
        <line x1={530} y1={80} x2={565} y2={80} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#cicd-arrow)" />

        {/* Arrows - CD flow */}
        <line x1={625} y1={105} x2={625} y2={190} stroke="#94a3b8" strokeWidth={1.5} />
        <line x1={625} y1={190} x2={245} y2={190} stroke="#94a3b8" strokeWidth={1.5} />
        <line x1={245} y1={190} x2={245} y2={220} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#cicd-arrow)" />
        <line x1={315} y1={245} x2={370} y2={245} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#cicd-arrow)" />
        <line x1={490} y1={245} x2={545} y2={245} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#cicd-arrow)" />

        {/* Monitoring arrows */}
        <line x1={615} y1={270} x2={615} y2={320} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#cicd-arrow)" />
        <motion.path d="M 545 342 C 510 342, 500 342, 490 342"
          fill="none" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#cicd-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.6 }} viewport={{ once: true }} />

        {/* Labels */}
        <text x={155} y={72} textAnchor="middle" fill="#64748b" fontSize={8}>trigger</text>
        <text x={310} y={72} textAnchor="middle" fill="#64748b" fontSize={8}>test</text>
        <text x={548} y={72} textAnchor="middle" fill="#64748b" fontSize={8}>push</text>
        <text x={340} y={237} textAnchor="middle" fill="#64748b" fontSize={8}>verify</text>
        <text x={520} y={237} textAnchor="middle" fill="#64748b" fontSize={8}>deploy</text>
        <text x={630} y={300} textAnchor="middle" fill="#64748b" fontSize={8}>observe</text>
        <text x={518} y={335} textAnchor="middle" fill="#ef4444" fontSize={8}>alert</text>

        {/* CI / CD labels */}
        <rect x={20} y={130} width={660} height={3} rx={1} fill="#3b82f6" opacity={0.3} />
        <text x={340} y={150} textAnchor="middle" fill="#3b82f6" fontSize={10} fontWeight={700}>CONTINUOUS INTEGRATION</text>
        <text x={430} y={395} textAnchor="middle" fill="#a855f7" fontSize={10} fontWeight={700}>CONTINUOUS DELIVERY / DEPLOYMENT</text>
      </svg>
    </div>
  );
}

/* ─── Kubernetes Architecture Diagram ─── */
function KubernetesArchDiagram() {
  const [hoveredBlock, setHoveredBlock] = useState(null);

  const boxStyle = (id, fill) => ({
    rx: 6,
    fill: hoveredBlock === id ? fill : `${fill}bb`,
    stroke: hoveredBlock === id ? '#fff' : fill,
    strokeWidth: hoveredBlock === id ? 2.5 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Kubernetes Architecture - Control Plane & Worker Nodes</div>
      <svg viewBox="0 0 800 500" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="k8s-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Control Plane border */}
        <rect x={20} y={15} width={760} height={195} rx={10} fill="none" stroke="#3b82f6" strokeWidth={2} strokeDasharray="8 4" />
        <text x={400} y={38} textAnchor="middle" fill="#93c5fd" fontSize={14} fontWeight={700}>CONTROL PLANE (Master)</text>

        {/* API Server */}
        <motion.rect {...boxStyle('api', '#3b82f6')} x={300} y={55} width={200} height={45}
          onMouseEnter={() => setHoveredBlock('api')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={400} y={83} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>API Server (kube-apiserver)</text>

        {/* etcd */}
        <motion.rect {...boxStyle('etcd', '#f59e0b')} x={40} y={120} width={140} height={40}
          onMouseEnter={() => setHoveredBlock('etcd')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={110} y={145} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>etcd</text>

        {/* Scheduler */}
        <motion.rect {...boxStyle('scheduler', '#8b5cf6')} x={220} y={120} width={160} height={40}
          onMouseEnter={() => setHoveredBlock('scheduler')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={300} y={145} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Scheduler</text>

        {/* Controller Manager */}
        <motion.rect {...boxStyle('controller', '#8b5cf6')} x={420} y={120} width={180} height={40}
          onMouseEnter={() => setHoveredBlock('controller')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={510} y={145} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Controller Manager</text>

        {/* Cloud Controller */}
        <motion.rect {...boxStyle('cloud-ctrl', '#64748b')} x={640} y={120} width={120} height={40}
          onMouseEnter={() => setHoveredBlock('cloud-ctrl')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={700} y={145} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Cloud Controller</text>

        {/* Arrows from API Server to components */}
        <line x1={350} y1={100} x2={110} y2={120} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#k8s-arrow)" />
        <line x1={370} y1={100} x2={300} y2={120} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#k8s-arrow)" />
        <line x1={430} y1={100} x2={510} y2={120} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#k8s-arrow)" />
        <line x1={470} y1={100} x2={700} y2={120} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#k8s-arrow)" />

        {/* Worker Node 1 border */}
        <rect x={20} y={240} width={370} height={240} rx={10} fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="8 4" />
        <text x={205} y={262} textAnchor="middle" fill="#6ee7b7" fontSize={12} fontWeight={700}>WORKER NODE 1</text>

        {/* kubelet */}
        <motion.rect {...boxStyle('kubelet1', '#10b981')} x={40} y={275} width={100} height={35}
          onMouseEnter={() => setHoveredBlock('kubelet1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={90} y={297} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>kubelet</text>

        {/* kube-proxy */}
        <motion.rect {...boxStyle('proxy1', '#10b981')} x={160} y={275} width={100} height={35}
          onMouseEnter={() => setHoveredBlock('proxy1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={210} y={297} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>kube-proxy</text>

        {/* Container Runtime */}
        <motion.rect {...boxStyle('runtime1', '#06b6d4')} x={275} y={275} width={100} height={35}
          onMouseEnter={() => setHoveredBlock('runtime1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={325} y={293} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>Container</text>
        <text x={325} y={304} textAnchor="middle" fill="#e2e8f0" fontSize={8}>Runtime</text>

        {/* Pod 1 */}
        <rect x={40} y={330} width={155} height={70} rx={6} fill="#1e293b" stroke="#475569" strokeWidth={1} />
        <text x={117} y={348} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight={600}>Pod</text>
        <motion.rect {...boxStyle('container1a', '#3b82f6')} x={50} y={355} width={60} height={35}
          onMouseEnter={() => setHoveredBlock('container1a')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
        <text x={80} y={377} textAnchor="middle" fill="#fff" fontSize={8}>App</text>
        <motion.rect {...boxStyle('container1b', '#64748b')} x={120} y={355} width={60} height={35}
          onMouseEnter={() => setHoveredBlock('container1b')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.75 }} viewport={{ once: true }} />
        <text x={150} y={377} textAnchor="middle" fill="#fff" fontSize={8}>Sidecar</text>

        {/* Pod 2 */}
        <rect x={215} y={330} width={155} height={70} rx={6} fill="#1e293b" stroke="#475569" strokeWidth={1} />
        <text x={292} y={348} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight={600}>Pod</text>
        <motion.rect {...boxStyle('container2a', '#3b82f6')} x={225} y={355} width={60} height={35}
          onMouseEnter={() => setHoveredBlock('container2a')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <text x={255} y={377} textAnchor="middle" fill="#fff" fontSize={8}>App</text>
        <motion.rect {...boxStyle('container2b', '#f59e0b')} x={295} y={355} width={60} height={35}
          onMouseEnter={() => setHoveredBlock('container2b')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.85 }} viewport={{ once: true }} />
        <text x={325} y={377} textAnchor="middle" fill="#fff" fontSize={8}>Init</text>

        {/* Worker Node 2 border */}
        <rect x={410} y={240} width={370} height={240} rx={10} fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="8 4" />
        <text x={595} y={262} textAnchor="middle" fill="#6ee7b7" fontSize={12} fontWeight={700}>WORKER NODE 2</text>

        {/* kubelet 2 */}
        <motion.rect {...boxStyle('kubelet2', '#10b981')} x={430} y={275} width={100} height={35}
          onMouseEnter={() => setHoveredBlock('kubelet2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={480} y={297} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>kubelet</text>

        {/* kube-proxy 2 */}
        <motion.rect {...boxStyle('proxy2', '#10b981')} x={550} y={275} width={100} height={35}
          onMouseEnter={() => setHoveredBlock('proxy2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={600} y={297} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>kube-proxy</text>

        {/* Container Runtime 2 */}
        <motion.rect {...boxStyle('runtime2', '#06b6d4')} x={665} y={275} width={100} height={35}
          onMouseEnter={() => setHoveredBlock('runtime2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={715} y={293} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>Container</text>
        <text x={715} y={304} textAnchor="middle" fill="#e2e8f0" fontSize={8}>Runtime</text>

        {/* Pod 3 */}
        <rect x={430} y={330} width={155} height={70} rx={6} fill="#1e293b" stroke="#475569" strokeWidth={1} />
        <text x={507} y={348} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight={600}>Pod</text>
        <motion.rect {...boxStyle('container3a', '#ef4444')} x={440} y={355} width={60} height={35}
          onMouseEnter={() => setHoveredBlock('container3a')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
        <text x={470} y={377} textAnchor="middle" fill="#fff" fontSize={8}>DB</text>
        <motion.rect {...boxStyle('container3b', '#64748b')} x={510} y={355} width={60} height={35}
          onMouseEnter={() => setHoveredBlock('container3b')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.75 }} viewport={{ once: true }} />
        <text x={540} y={377} textAnchor="middle" fill="#fff" fontSize={8}>Backup</text>

        {/* Pod 4 */}
        <rect x={605} y={330} width={155} height={70} rx={6} fill="#1e293b" stroke="#475569" strokeWidth={1} />
        <text x={682} y={348} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight={600}>Pod</text>
        <motion.rect {...boxStyle('container4a', '#3b82f6')} x={615} y={355} width={130} height={35}
          onMouseEnter={() => setHoveredBlock('container4a')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <text x={680} y={377} textAnchor="middle" fill="#fff" fontSize={8}>Worker Service</text>

        {/* Arrow from control plane to workers */}
        <motion.path d="M 400 210 L 205 240"
          fill="none" stroke="#94a3b8" strokeWidth={2} markerEnd="url(#k8s-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.45, duration: 0.5 }} viewport={{ once: true }} />
        <motion.path d="M 400 210 L 595 240"
          fill="none" stroke="#94a3b8" strokeWidth={2} markerEnd="url(#k8s-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.45, duration: 0.5 }} viewport={{ once: true }} />

        {/* kubectl label */}
        <text x={400} y={225} textAnchor="middle" fill="#64748b" fontSize={9} fontStyle="italic">kubectl / API calls</text>

        {/* Volume indicator */}
        <text x={205} y={460} textAnchor="middle" fill="#64748b" fontSize={9}>Persistent Volumes</text>
        <text x={595} y={460} textAnchor="middle" fill="#64748b" fontSize={9}>Persistent Volumes</text>
        <rect x={60} y={425} width={280} height={14} rx={3} fill="#334155" />
        <rect x={450} y={425} width={280} height={14} rx={3} fill="#334155" />
      </svg>
    </div>
  );
}

/* ─── Observability Stack Diagram ─── */
function ObservabilityDiagram() {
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
      <div className="diagram-container__title">Observability - Three Pillars: Logs, Metrics, Traces</div>
      <svg viewBox="0 0 780 420" style={{ width: '100%', maxWidth: 780 }}>
        <defs>
          <marker id="obs-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Application Services */}
        <text x={390} y={25} textAnchor="middle" fill="#e2e8f0" fontSize={13} fontWeight={700}>Application Services</text>

        <motion.rect {...boxStyle('svc1', '#3b82f6')} x={60} y={40} width={130} height={40}
          onMouseEnter={() => setHoveredBlock('svc1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={125} y={65} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>API Gateway</text>

        <motion.rect {...boxStyle('svc2', '#3b82f6')} x={220} y={40} width={130} height={40}
          onMouseEnter={() => setHoveredBlock('svc2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.05 }} viewport={{ once: true }} />
        <text x={285} y={65} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Microservice A</text>

        <motion.rect {...boxStyle('svc3', '#3b82f6')} x={380} y={40} width={130} height={40}
          onMouseEnter={() => setHoveredBlock('svc3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={445} y={65} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Microservice B</text>

        <motion.rect {...boxStyle('svc4', '#3b82f6')} x={540} y={40} width={130} height={40}
          onMouseEnter={() => setHoveredBlock('svc4')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={605} y={65} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Database</text>

        {/* OpenTelemetry Collector */}
        <motion.rect {...boxStyle('otel', '#a855f7')} x={200} y={110} width={380} height={45}
          onMouseEnter={() => setHoveredBlock('otel')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={390} y={137} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>OpenTelemetry Collector</text>

        {/* Arrows from services to OTel */}
        <line x1={125} y1={80} x2={300} y2={110} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />
        <line x1={285} y1={80} x2={350} y2={110} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />
        <line x1={445} y1={80} x2={430} y2={110} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />
        <line x1={605} y1={80} x2={480} y2={110} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />

        {/* Three Pillars */}
        {/* Logs */}
        <rect x={30} y={190} width={220} height={125} rx={10} fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="6 3" />
        <text x={140} y={212} textAnchor="middle" fill="#6ee7b7" fontSize={12} fontWeight={700}>LOGS</text>

        <motion.rect {...boxStyle('elastic', '#10b981')} x={45} y={225} width={90} height={35}
          onMouseEnter={() => setHoveredBlock('elastic')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={90} y={247} textAnchor="middle" fill="#fff" fontSize={10}>Elasticsearch</text>

        <motion.rect {...boxStyle('loki', '#10b981')} x={145} y={225} width={90} height={35}
          onMouseEnter={() => setHoveredBlock('loki')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={190} y={247} textAnchor="middle" fill="#fff" fontSize={10}>Loki</text>

        <text x={140} y={290} textAnchor="middle" fill="#94a3b8" fontSize={9}>Fluentd / Logstash / Promtail</text>

        {/* Metrics */}
        <rect x={280} y={190} width={220} height={125} rx={10} fill="none" stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 3" />
        <text x={390} y={212} textAnchor="middle" fill="#fbbf24" fontSize={12} fontWeight={700}>METRICS</text>

        <motion.rect {...boxStyle('prom', '#f59e0b')} x={295} y={225} width={90} height={35}
          onMouseEnter={() => setHoveredBlock('prom')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={340} y={247} textAnchor="middle" fill="#fff" fontSize={10}>Prometheus</text>

        <motion.rect {...boxStyle('influx', '#f59e0b')} x={395} y={225} width={90} height={35}
          onMouseEnter={() => setHoveredBlock('influx')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={440} y={247} textAnchor="middle" fill="#fff" fontSize={10}>InfluxDB</text>

        <text x={390} y={290} textAnchor="middle" fill="#94a3b8" fontSize={9}>StatsD / Node Exporter / cAdvisor</text>

        {/* Traces */}
        <rect x={530} y={190} width={220} height={125} rx={10} fill="none" stroke="#ef4444" strokeWidth={2} strokeDasharray="6 3" />
        <text x={640} y={212} textAnchor="middle" fill="#fca5a5" fontSize={12} fontWeight={700}>TRACES</text>

        <motion.rect {...boxStyle('jaeger', '#ef4444')} x={545} y={225} width={90} height={35}
          onMouseEnter={() => setHoveredBlock('jaeger')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={590} y={247} textAnchor="middle" fill="#fff" fontSize={10}>Jaeger</text>

        <motion.rect {...boxStyle('zipkin', '#ef4444')} x={645} y={225} width={90} height={35}
          onMouseEnter={() => setHoveredBlock('zipkin')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={690} y={247} textAnchor="middle" fill="#fff" fontSize={10}>Zipkin / Tempo</text>

        <text x={640} y={290} textAnchor="middle" fill="#94a3b8" fontSize={9}>Distributed Context Propagation</text>

        {/* OTel to three pillars */}
        <line x1={310} y1={155} x2={140} y2={190} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />
        <line x1={390} y1={155} x2={390} y2={190} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />
        <line x1={470} y1={155} x2={640} y2={190} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />

        {/* Dashboard */}
        <motion.rect {...boxStyle('grafana', '#8b5cf6')} x={250} y={350} width={280} height={50}
          onMouseEnter={() => setHoveredBlock('grafana')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
        <text x={390} y={375} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Grafana Dashboard</text>
        <text x={390} y={391} textAnchor="middle" fill="#e9d5ff" fontSize={10}>Unified Visualization & Alerting</text>

        {/* Arrows from pillars to dashboard */}
        <line x1={140} y1={315} x2={310} y2={350} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />
        <line x1={390} y1={315} x2={390} y2={350} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />
        <line x1={640} y1={315} x2={470} y2={350} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#obs-arrow)" />
      </svg>
    </div>
  );
}

/* ─── Deployment Strategies Diagram ─── */
function DeploymentStrategiesDiagram() {
  const [hoveredBlock, setHoveredBlock] = useState(null);

  const boxStyle = (id, fill) => ({
    rx: 6,
    fill: hoveredBlock === id ? fill : `${fill}bb`,
    stroke: hoveredBlock === id ? '#fff' : fill,
    strokeWidth: hoveredBlock === id ? 2.5 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Deployment Strategies Comparison</div>
      <svg viewBox="0 0 780 450" style={{ width: '100%', maxWidth: 780 }}>
        {/* Blue-Green */}
        <text x={195} y={25} textAnchor="middle" fill="#93c5fd" fontSize={13} fontWeight={700}>Blue-Green</text>
        <rect x={20} y={35} width={350} height={110} rx={8} fill="none" stroke="#475569" strokeWidth={1} />

        <motion.rect {...boxStyle('bg-blue', '#3b82f6')} x={35} y={50} width={140} height={80}
          onMouseEnter={() => setHoveredBlock('bg-blue')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={105} y={85} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>BLUE (v1)</text>
        <text x={105} y={105} textAnchor="middle" fill="#dbeafe" fontSize={10}>100% traffic</text>
        <text x={105} y={120} textAnchor="middle" fill="#93c5fd" fontSize={9}>Active</text>

        <motion.rect {...boxStyle('bg-green', '#10b981')} x={215} y={50} width={140} height={80}
          onMouseEnter={() => setHoveredBlock('bg-green')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={285} y={85} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>GREEN (v2)</text>
        <text x={285} y={105} textAnchor="middle" fill="#d1fae5" fontSize={10}>0% traffic</text>
        <text x={285} y={120} textAnchor="middle" fill="#6ee7b7" fontSize={9}>Idle (ready)</text>

        <motion.path d="M 175 90 C 185 75, 205 75, 215 90"
          fill="none" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.6 }} viewport={{ once: true }} />
        <text x={195} y={70} textAnchor="middle" fill="#f59e0b" fontSize={8} fontWeight={600}>switch</text>

        {/* Canary */}
        <text x={585} y={25} textAnchor="middle" fill="#fbbf24" fontSize={13} fontWeight={700}>Canary</text>
        <rect x={410} y={35} width={350} height={110} rx={8} fill="none" stroke="#475569" strokeWidth={1} />

        <motion.rect {...boxStyle('canary-stable', '#3b82f6')} x={425} y={50} width={200} height={80}
          onMouseEnter={() => setHoveredBlock('canary-stable')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={525} y={85} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Stable (v1)</text>
        <text x={525} y={105} textAnchor="middle" fill="#dbeafe" fontSize={10}>95% traffic</text>

        <motion.rect {...boxStyle('canary-new', '#f59e0b')} x={640} y={50} width={105} height={80}
          onMouseEnter={() => setHoveredBlock('canary-new')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={692} y={85} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Canary (v2)</text>
        <text x={692} y={105} textAnchor="middle" fill="#fef3c7" fontSize={10}>5% traffic</text>

        <text x={585} y={135} textAnchor="middle" fill="#94a3b8" fontSize={9}>Gradually increase canary % based on metrics</text>

        {/* Rolling Update */}
        <text x={195} y={180} textAnchor="middle" fill="#c4b5fd" fontSize={13} fontWeight={700}>Rolling Update</text>
        <rect x={20} y={190} width={350} height={110} rx={8} fill="none" stroke="#475569" strokeWidth={1} />

        <motion.rect {...boxStyle('roll1', '#3b82f6')} x={35} y={210} width={60} height={70}
          onMouseEnter={() => setHoveredBlock('roll1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={65} y={248} textAnchor="middle" fill="#fff" fontSize={9}>v1</text>

        <motion.rect {...boxStyle('roll2', '#8b5cf6')} x={105} y={210} width={60} height={70}
          onMouseEnter={() => setHoveredBlock('roll2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={135} y={248} textAnchor="middle" fill="#fff" fontSize={9}>v2</text>

        <motion.rect {...boxStyle('roll3', '#8b5cf6')} x={175} y={210} width={60} height={70}
          onMouseEnter={() => setHoveredBlock('roll3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={205} y={248} textAnchor="middle" fill="#fff" fontSize={9}>v2</text>

        <motion.rect {...boxStyle('roll4', '#3b82f6')} x={245} y={210} width={60} height={70}
          onMouseEnter={() => setHoveredBlock('roll4')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={275} y={248} textAnchor="middle" fill="#fff" fontSize={9}>v1</text>

        <motion.rect {...boxStyle('roll5', '#3b82f6')} x={315} y={210} width={45} height={70}
          onMouseEnter={() => setHoveredBlock('roll5')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={337} y={248} textAnchor="middle" fill="#fff" fontSize={9}>v1</text>

        <text x={195} y={295} textAnchor="middle" fill="#94a3b8" fontSize={9}>Replace instances one at a time (maxUnavailable / maxSurge)</text>

        {/* A/B Testing */}
        <text x={585} y={180} textAnchor="middle" fill="#fca5a5" fontSize={13} fontWeight={700}>A/B Testing</text>
        <rect x={410} y={190} width={350} height={110} rx={8} fill="none" stroke="#475569" strokeWidth={1} />

        <motion.rect {...boxStyle('ab-a', '#3b82f6')} x={425} y={210} width={155} height={70}
          onMouseEnter={() => setHoveredBlock('ab-a')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={502} y={240} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Version A</text>
        <text x={502} y={260} textAnchor="middle" fill="#dbeafe" fontSize={9}>User segment 1</text>

        <motion.rect {...boxStyle('ab-b', '#ef4444')} x={595} y={210} width={155} height={70}
          onMouseEnter={() => setHoveredBlock('ab-b')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={672} y={240} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Version B</text>
        <text x={672} y={260} textAnchor="middle" fill="#fecaca" fontSize={9}>User segment 2</text>

        <text x={585} y={295} textAnchor="middle" fill="#94a3b8" fontSize={9}>Route by user attributes, measure business metrics</text>

        {/* Load Balancer at bottom */}
        <motion.rect {...boxStyle('lb', '#64748b')} x={250} y={330} width={280} height={45}
          onMouseEnter={() => setHoveredBlock('lb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={390} y={357} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Load Balancer / Ingress Controller</text>

        <text x={390} y={400} textAnchor="middle" fill="#64748b" fontSize={10}>Routes traffic based on strategy: weight-based, header-based, or cookie-based</text>

        {/* Users */}
        <motion.rect {...boxStyle('users', '#475569')} x={320} y={415} width={140} height={30}
          onMouseEnter={() => setHoveredBlock('users')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={390} y={435} textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight={600}>Users / Clients</text>
      </svg>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */
function DevOpsFundamentals() {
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
            <h1 className="problem-detail__title">DevOps & CI/CD Fundamentals</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 85 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Amazon, Netflix, Meta, Microsoft</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">DevOps</span>
              <span className="tag tag--distributed">CI/CD</span>
              <span className="tag tag--cloud">Kubernetes</span>
              <span className="tag tag--scalability">SRE</span>
              <span className="tag tag--api">Infrastructure</span>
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
                <div className="summary-box__title">DevOps & CI/CD Fundamentals at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      A comprehensive guide covering DevOps culture, CI/CD pipelines, containerization with Docker, Kubernetes orchestration, GitOps workflows, observability, incident management, SRE principles, deployment strategies, secrets management, and infrastructure as code for engineering roles at top tech companies.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      Modern software engineering demands proficiency in DevOps practices. Engineers are expected to own the full lifecycle from code commit to production monitoring. Understanding CI/CD pipelines, container orchestration, observability, and infrastructure automation is now table stakes for senior engineering roles.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">
                      Thousands of deployments per day, millions of containers, sub-second rollback capabilities, 99.99% uptime SLOs, petabytes of observability data, hundreds of microservices, multi-region Kubernetes clusters, and zero-downtime deployment requirements.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      CI/CD pipelines, Docker containers, Kubernetes, Helm charts, GitOps, ArgoCD, Prometheus, Grafana, Jaeger, OpenTelemetry, Terraform, SLOs/SLIs/SLAs, error budgets, blue-green deployments, canary releases, chaos engineering, HashiCorp Vault, and blameless postmortems.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide is organized from DevOps culture foundations through advanced SRE and deployment topics. Each section includes theory, practical YAML/code examples, comparison tables, and interview-style questions. Use the table of contents to jump to areas where you need the most preparation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: DEVOPS CULTURE & PRINCIPLES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="devops-culture">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🤝</span> DevOps Culture & Principles
              </h2>

              <h3>What is DevOps?</h3>
              <p>
                DevOps is a set of practices, cultural philosophies, and tools that increase an organization's ability to deliver applications and services at high velocity. It bridges the gap between development (Dev) and operations (Ops) teams, fostering collaboration, shared responsibility, and continuous improvement throughout the software delivery lifecycle.
              </p>

              <h3>The CALMS Framework</h3>
              <p>The CALMS framework captures the five pillars of DevOps transformation:</p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Pillar</th>
                      <th>Description</th>
                      <th>Practices</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Culture</strong></td>
                      <td>Shared responsibility, collaboration, trust between Dev and Ops</td>
                      <td>Blameless postmortems, cross-functional teams, shared on-call rotations</td>
                    </tr>
                    <tr>
                      <td><strong>Automation</strong></td>
                      <td>Automate everything that can be automated to reduce toil</td>
                      <td>CI/CD pipelines, infrastructure as code, automated testing, self-service platforms</td>
                    </tr>
                    <tr>
                      <td><strong>Lean</strong></td>
                      <td>Eliminate waste, optimize flow, deliver value continuously</td>
                      <td>Small batch sizes, WIP limits, value stream mapping, continuous delivery</td>
                    </tr>
                    <tr>
                      <td><strong>Measurement</strong></td>
                      <td>Measure everything to drive decisions with data</td>
                      <td>DORA metrics, SLOs/SLIs, deployment frequency, lead time, MTTR, change failure rate</td>
                    </tr>
                    <tr>
                      <td><strong>Sharing</strong></td>
                      <td>Break down silos, share knowledge and tools across teams</td>
                      <td>Internal documentation, runbooks, tech talks, shared dashboards, open-source contributions</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>The Three Ways (Gene Kim)</h3>
              <p>From <em>The Phoenix Project</em> and <em>The DevOps Handbook</em>, the Three Ways define the foundational principles of DevOps:</p>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>The First Way - Flow:</strong> Optimize the flow of work from left to right (Dev to Ops to customer). Reduce batch sizes, limit WIP, reduce handoffs. Make work visible. Never pass a known defect downstream.
                  <br /><br />
                  <strong>The Second Way - Feedback:</strong> Enable fast and constant flow of feedback from right to left. Telemetry at every stage, peer reviews, automated testing, monitoring in production. Shorten feedback loops.
                  <br /><br />
                  <strong>The Third Way - Continual Learning:</strong> Foster a culture of experimentation, risk-taking, and learning from failure. Blameless postmortems, game days, chaos engineering, deliberate practice.
                </div>
              </div>

              <h3>DORA Metrics</h3>
              <p>The DevOps Research and Assessment (DORA) team identified four key metrics that distinguish elite-performing organizations:</p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Metric</th>
                      <th>Elite</th>
                      <th>High</th>
                      <th>Medium</th>
                      <th>Low</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Deployment Frequency</strong></td>
                      <td>On-demand (multiple/day)</td>
                      <td>Weekly to monthly</td>
                      <td>Monthly to every 6 months</td>
                      <td>Less than once per 6 months</td>
                    </tr>
                    <tr>
                      <td><strong>Lead Time for Changes</strong></td>
                      <td>Less than 1 hour</td>
                      <td>1 day to 1 week</td>
                      <td>1 week to 1 month</td>
                      <td>1 to 6 months</td>
                    </tr>
                    <tr>
                      <td><strong>Change Failure Rate</strong></td>
                      <td>0-15%</td>
                      <td>16-30%</td>
                      <td>16-30%</td>
                      <td>16-30%</td>
                    </tr>
                    <tr>
                      <td><strong>MTTR (Mean Time to Recover)</strong></td>
                      <td>Less than 1 hour</td>
                      <td>Less than 1 day</td>
                      <td>1 day to 1 week</td>
                      <td>More than 6 months</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>DevOps vs Traditional IT</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>Traditional IT</th>
                      <th>DevOps</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Team Structure</strong></td>
                      <td>Siloed Dev and Ops teams</td>
                      <td>Cross-functional teams with shared ownership</td>
                    </tr>
                    <tr>
                      <td><strong>Releases</strong></td>
                      <td>Quarterly or less, big-bang deployments</td>
                      <td>Multiple times per day, small incremental changes</td>
                    </tr>
                    <tr>
                      <td><strong>Infrastructure</strong></td>
                      <td>Manual provisioning, snowflake servers</td>
                      <td>Infrastructure as code, immutable infrastructure</td>
                    </tr>
                    <tr>
                      <td><strong>Testing</strong></td>
                      <td>Manual QA at the end of the cycle</td>
                      <td>Automated testing at every stage (shift left)</td>
                    </tr>
                    <tr>
                      <td><strong>Monitoring</strong></td>
                      <td>Reactive, alert-based</td>
                      <td>Proactive observability, SLO-based</td>
                    </tr>
                    <tr>
                      <td><strong>Failure Response</strong></td>
                      <td>Blame individuals, create more process</td>
                      <td>Blameless postmortems, improve the system</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: CI/CD PIPELINES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cicd-pipelines">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔄</span> CI/CD Pipelines
              </h2>

              <h3>Continuous Integration (CI)</h3>
              <p>
                Continuous Integration is the practice of frequently merging developer code changes into a shared repository, verified by automated builds and tests. The goal is to detect integration issues early, when they are cheapest to fix.
              </p>
              <p>
                <strong>Key CI practices:</strong> commit to trunk frequently (at least daily), run automated tests on every commit, fix broken builds immediately, keep the build fast (under 10 minutes), and make the build self-testing.
              </p>

              <h3>Continuous Delivery vs Continuous Deployment</h3>
              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Continuous Delivery:</strong> Every change is automatically built, tested, and prepared for release to production. A human makes the final decision to deploy. The artifact is always in a deployable state.
                  <br /><br />
                  <strong>Continuous Deployment:</strong> Every change that passes all stages of the pipeline is automatically deployed to production. No human intervention required. Requires extremely mature testing and monitoring.
                </div>
              </div>

              <CICDPipelineDiagram />

              <h3>Pipeline as Code</h3>
              <p>Modern CI/CD pipelines are defined as code, version-controlled alongside application source code. This brings the same benefits as IaC: reproducibility, auditability, and peer review.</p>

              <h4>GitHub Actions Example</h4>
              <div className="code-block">
{`# .github/workflows/ci-cd.yml
name: CI/CD Pipeline
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Unit Tests
        run: npm run test -- --coverage

      - name: Build
        run: npm run build

      - name: Upload Artifact
        uses: actions/upload-artifact@v4
        with:
          name: build-output
          path: dist/

  security-scan:
    runs-on: ubuntu-latest
    needs: build-and-test
    steps:
      - uses: actions/checkout@v4
      - name: Run Trivy vulnerability scanner
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: 'fs'
          severity: 'CRITICAL,HIGH'

  deploy-staging:
    runs-on: ubuntu-latest
    needs: [build-and-test, security-scan]
    if: github.ref == 'refs/heads/main'
    environment: staging
    steps:
      - name: Deploy to Staging
        run: |
          echo "Deploying to staging..."
          # kubectl apply or helm upgrade

  deploy-production:
    runs-on: ubuntu-latest
    needs: deploy-staging
    if: github.ref == 'refs/heads/main'
    environment: production
    steps:
      - name: Deploy to Production
        run: |
          echo "Deploying to production..."
          # Canary or blue-green deployment`}
              </div>

              <h4>GitLab CI Example</h4>
              <div className="code-block">
{`# .gitlab-ci.yml
stages:
  - build
  - test
  - security
  - deploy-staging
  - deploy-production

variables:
  DOCKER_IMAGE: $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA

build:
  stage: build
  image: docker:24-dind
  script:
    - docker build -t $DOCKER_IMAGE .
    - docker push $DOCKER_IMAGE

unit-test:
  stage: test
  image: node:20-alpine
  script:
    - npm ci
    - npm run test -- --coverage
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml

integration-test:
  stage: test
  services:
    - postgres:15
  script:
    - npm ci
    - npm run test:integration

sast:
  stage: security
  template: Security/SAST.gitlab-ci.yml

deploy-staging:
  stage: deploy-staging
  environment:
    name: staging
    url: https://staging.example.com
  script:
    - helm upgrade --install app ./chart
      --set image.tag=$CI_COMMIT_SHA
      --namespace staging
  only:
    - main

deploy-production:
  stage: deploy-production
  environment:
    name: production
    url: https://example.com
  script:
    - helm upgrade --install app ./chart
      --set image.tag=$CI_COMMIT_SHA
      --namespace production
  when: manual
  only:
    - main`}
              </div>

              <h3>CI/CD Tool Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Tool</th>
                      <th>Hosting</th>
                      <th>Config Format</th>
                      <th>Strengths</th>
                      <th>Weaknesses</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Jenkins</strong></td>
                      <td>Self-hosted</td>
                      <td>Groovy (Jenkinsfile)</td>
                      <td>Extremely extensible, huge plugin ecosystem, mature</td>
                      <td>Complex to manage, security overhead, UI is dated</td>
                      <td>Enterprises with existing Jenkins infrastructure</td>
                    </tr>
                    <tr>
                      <td><strong>GitHub Actions</strong></td>
                      <td>SaaS / Self-hosted runners</td>
                      <td>YAML</td>
                      <td>Deep GitHub integration, marketplace, easy setup, matrix builds</td>
                      <td>Limited artifact retention, can be expensive at scale</td>
                      <td>GitHub-centric teams, open source projects</td>
                    </tr>
                    <tr>
                      <td><strong>GitLab CI</strong></td>
                      <td>SaaS / Self-hosted</td>
                      <td>YAML</td>
                      <td>Built-in to GitLab, full DevSecOps platform, auto-DevOps</td>
                      <td>Resource-heavy self-hosted, learning curve for advanced features</td>
                      <td>Teams wanting all-in-one DevOps platform</td>
                    </tr>
                    <tr>
                      <td><strong>CircleCI</strong></td>
                      <td>SaaS / Self-hosted</td>
                      <td>YAML</td>
                      <td>Fast builds, great caching, Docker layer caching, orbs</td>
                      <td>Pricing can be steep, occasional reliability issues</td>
                      <td>Speed-focused teams, Docker-heavy workflows</td>
                    </tr>
                    <tr>
                      <td><strong>ArgoCD</strong></td>
                      <td>Self-hosted (K8s)</td>
                      <td>YAML / Helm / Kustomize</td>
                      <td>GitOps-native, declarative, K8s-native, auto-sync</td>
                      <td>K8s only, not a general CI tool, learning curve</td>
                      <td>Kubernetes-centric GitOps deployments</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="CI/CD Tool Adoption Rate (2025 Survey - % of Organizations)"
                data={[
                  { label: 'GitHub Actions', value: 73, color: '#3b82f6' },
                  { label: 'Jenkins', value: 58, color: '#f59e0b' },
                  { label: 'GitLab CI', value: 47, color: '#8b5cf6' },
                  { label: 'CircleCI', value: 22, color: '#10b981' },
                  { label: 'ArgoCD', value: 35, color: '#ef4444' },
                  { label: 'Azure DevOps', value: 31, color: '#06b6d4' },
                  { label: 'AWS CodePipeline', value: 18, color: '#f59e0b' },
                  { label: 'Tekton', value: 12, color: '#a855f7' },
                  { label: 'Drone CI', value: 8, color: '#64748b' },
                  { label: 'Buildkite', value: 11, color: '#10b981' },
                ]}
                maxValue={100}
                unit="%"
              />
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: CONTAINERIZATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="containerization">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🐳</span> Containerization
              </h2>

              <h3>Docker Fundamentals</h3>
              <p>
                Containers package an application and its dependencies into a standardized unit that runs consistently across environments. Docker popularized containerization by providing a simple developer experience on top of Linux kernel features (namespaces, cgroups, union filesystems).
              </p>
              <p>
                <strong>Key concepts:</strong> Images are read-only templates built from layers. Containers are running instances of images. Registries store and distribute images. Volumes persist data outside the container lifecycle. Networks enable container-to-container communication.
              </p>

              <h3>Dockerfile Best Practices</h3>
              <div className="code-block">
{`# BAD: Large image, no caching, runs as root
FROM ubuntu:22.04
COPY . /app
RUN apt-get update && apt-get install -y nodejs npm
RUN cd /app && npm install
CMD ["node", "/app/server.js"]
# Result: ~800MB image, slow builds, security risk`}
              </div>

              <div className="code-block">
{`# GOOD: Multi-stage build, optimized caching, non-root
# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app

# Copy dependency files first (better layer caching)
COPY package.json package-lock.json ./
RUN npm ci --only=production

# Copy source code (changes more frequently)
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:20-alpine AS production
WORKDIR /app

# Create non-root user
RUN addgroup -g 1001 -S appgroup && \\
    adduser -S appuser -u 1001 -G appgroup

# Copy only production artifacts
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./

# Set ownership and switch to non-root
RUN chown -R appuser:appgroup /app
USER appuser

# Use exec form for proper signal handling
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \\
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "dist/server.js"]
# Result: ~120MB image, fast builds, secure`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Dockerfile Optimization Tips:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Use multi-stage builds</strong> to separate build dependencies from runtime (can reduce image size by 10x)</li>
                    <li><strong>Order layers by change frequency</strong> - rarely changing layers (OS, deps) first, frequently changing (source code) last</li>
                    <li><strong>Use .dockerignore</strong> to exclude node_modules, .git, test files, docs from build context</li>
                    <li><strong>Pin versions</strong> for base images and packages (avoid :latest in production)</li>
                    <li><strong>Minimize layers</strong> by combining RUN commands with && and \</li>
                    <li><strong>Never run as root</strong> - always create and switch to a non-root user</li>
                    <li><strong>Add HEALTHCHECK</strong> so orchestrators can monitor container health</li>
                    <li><strong>Use distroless or Alpine</strong> base images for smallest attack surface</li>
                  </ul>
                </div>
              </div>

              <h3>Docker Compose for Development</h3>
              <div className="code-block">
{`# docker-compose.yml
version: '3.9'

services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
      target: builder  # Use build stage for hot-reload
    ports:
      - "3000:3000"
    volumes:
      - ./src:/app/src  # Hot-reload source changes
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgres://user:pass@db:5432/myapp
      - REDIS_URL=redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: myapp
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U user -d myapp"]
      interval: 5s
      timeout: 5s
      retries: 5

  cache:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  pgdata:`}
              </div>

              <h3>Image Optimization Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Base Image</th>
                      <th>Size</th>
                      <th>Security</th>
                      <th>Debugging</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>ubuntu:22.04</strong></td>
                      <td>~77MB</td>
                      <td>Many packages = large attack surface</td>
                      <td>Full shell, all tools available</td>
                      <td>Development, legacy apps</td>
                    </tr>
                    <tr>
                      <td><strong>alpine:3.19</strong></td>
                      <td>~7MB</td>
                      <td>Minimal packages, musl libc</td>
                      <td>Basic shell, needs apk for tools</td>
                      <td>Production services, CLI tools</td>
                    </tr>
                    <tr>
                      <td><strong>distroless (Google)</strong></td>
                      <td>~3MB</td>
                      <td>No shell, no package manager, minimal CVEs</td>
                      <td>Very difficult (no shell)</td>
                      <td>High-security production workloads</td>
                    </tr>
                    <tr>
                      <td><strong>scratch</strong></td>
                      <td>0MB</td>
                      <td>Nothing but your binary</td>
                      <td>Impossible without tools</td>
                      <td>Statically compiled Go/Rust binaries</td>
                    </tr>
                    <tr>
                      <td><strong>node:20-slim</strong></td>
                      <td>~200MB</td>
                      <td>Moderate, Debian-based</td>
                      <td>Full shell, apt available</td>
                      <td>Node.js apps needing native deps</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Container Runtime Performance (Relative Score - Higher is Better)"
                data={[
                  { label: 'containerd', value: 95, color: '#3b82f6' },
                  { label: 'CRI-O', value: 93, color: '#8b5cf6' },
                  { label: 'Docker Engine', value: 85, color: '#06b6d4' },
                  { label: 'Podman', value: 90, color: '#ef4444' },
                  { label: 'gVisor (sandboxed)', value: 65, color: '#f59e0b' },
                  { label: 'Kata Containers', value: 70, color: '#10b981' },
                ]}
                maxValue={100}
                unit="/100"
              />
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: CONTAINER ORCHESTRATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="container-orchestration">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">☸️</span> Container Orchestration
              </h2>

              <h3>Why Kubernetes?</h3>
              <p>
                Running containers in production requires orchestration: scheduling workloads across nodes, handling failures, scaling, networking, storage, and service discovery. Kubernetes (K8s) has become the de facto standard for container orchestration, originally developed by Google and now maintained by the CNCF.
              </p>

              <KubernetesArchDiagram />

              <h3>Core Kubernetes Resources</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Resource</th>
                      <th>Purpose</th>
                      <th>Key Properties</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Pod</strong></td>
                      <td>Smallest deployable unit, one or more containers sharing network/storage</td>
                      <td>Ephemeral, co-located containers, shared localhost</td>
                      <td>Single application instance with sidecars</td>
                    </tr>
                    <tr>
                      <td><strong>Deployment</strong></td>
                      <td>Declarative updates for Pods and ReplicaSets</td>
                      <td>Rolling updates, rollback, scaling, revision history</td>
                      <td>Stateless applications (APIs, web servers)</td>
                    </tr>
                    <tr>
                      <td><strong>StatefulSet</strong></td>
                      <td>Manages stateful applications with stable identities</td>
                      <td>Stable network IDs, ordered deployment, persistent volumes</td>
                      <td>Databases, message queues, distributed systems</td>
                    </tr>
                    <tr>
                      <td><strong>DaemonSet</strong></td>
                      <td>Ensures a copy of a Pod runs on every (or selected) node</td>
                      <td>Automatic scheduling on new nodes, node selectors</td>
                      <td>Log collectors, monitoring agents, storage drivers</td>
                    </tr>
                    <tr>
                      <td><strong>Service</strong></td>
                      <td>Stable network endpoint for a set of Pods</td>
                      <td>ClusterIP, NodePort, LoadBalancer, ExternalName</td>
                      <td>Internal/external service discovery and load balancing</td>
                    </tr>
                    <tr>
                      <td><strong>Ingress</strong></td>
                      <td>HTTP/HTTPS routing to services</td>
                      <td>Host-based routing, path-based routing, TLS termination</td>
                      <td>Exposing web services externally</td>
                    </tr>
                    <tr>
                      <td><strong>ConfigMap / Secret</strong></td>
                      <td>External configuration and sensitive data management</td>
                      <td>Key-value pairs, mounted as files or env vars</td>
                      <td>Application configuration, credentials</td>
                    </tr>
                    <tr>
                      <td><strong>Job / CronJob</strong></td>
                      <td>Run-to-completion and scheduled workloads</td>
                      <td>Retry policies, parallelism, schedule expressions</td>
                      <td>Batch processing, backups, report generation</td>
                    </tr>
                    <tr>
                      <td><strong>HPA</strong></td>
                      <td>Horizontal Pod Autoscaler - automatic scaling based on metrics</td>
                      <td>CPU/memory targets, custom metrics, min/max replicas</td>
                      <td>Auto-scaling based on load</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Kubernetes Deployment Manifest</h3>
              <div className="code-block">
{`# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-server
  namespace: production
  labels:
    app: api-server
    version: v2.1.0
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api-server
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1          # 1 extra pod during update
      maxUnavailable: 0    # Zero downtime
  template:
    metadata:
      labels:
        app: api-server
        version: v2.1.0
      annotations:
        prometheus.io/scrape: "true"
        prometheus.io/port: "3000"
    spec:
      serviceAccountName: api-server
      securityContext:
        runAsNonRoot: true
        runAsUser: 1001
      containers:
        - name: api
          image: registry.example.com/api:v2.1.0
          ports:
            - containerPort: 3000
              name: http
          resources:
            requests:
              cpu: 250m
              memory: 256Mi
            limits:
              cpu: 1000m
              memory: 512Mi
          livenessProbe:
            httpGet:
              path: /healthz
              port: http
            initialDelaySeconds: 15
            periodSeconds: 10
          readinessProbe:
            httpGet:
              path: /ready
              port: http
            initialDelaySeconds: 5
            periodSeconds: 5
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: db-credentials
                  key: url
---
apiVersion: v1
kind: Service
metadata:
  name: api-server
  namespace: production
spec:
  selector:
    app: api-server
  ports:
    - port: 80
      targetPort: http
  type: ClusterIP
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-server
  namespace: production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-server
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70`}
              </div>

              <h3>Helm Charts</h3>
              <p>
                Helm is the package manager for Kubernetes. Charts are collections of templated YAML files that define a complete application deployment. Helm enables versioning, rollback, and reusable configurations across environments.
              </p>

              <div className="code-block">
{`# Chart.yaml
apiVersion: v2
name: api-server
version: 2.1.0
appVersion: "2.1.0"
description: API Server Helm chart

# values.yaml
replicaCount: 3
image:
  repository: registry.example.com/api
  tag: "v2.1.0"
  pullPolicy: IfNotPresent
resources:
  requests:
    cpu: 250m
    memory: 256Mi
  limits:
    cpu: 1000m
    memory: 512Mi
autoscaling:
  enabled: true
  minReplicas: 3
  maxReplicas: 20
  targetCPUUtilization: 70

# Install / Upgrade
# helm upgrade --install api-server ./chart \\
#   --namespace production \\
#   --set image.tag=v2.2.0 \\
#   --wait --timeout 5m`}
              </div>

              <h3>Container Orchestration Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Platform</th>
                      <th>Complexity</th>
                      <th>Ecosystem</th>
                      <th>Scaling</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Kubernetes</strong></td>
                      <td>High (steep learning curve)</td>
                      <td>Massive (CNCF landscape)</td>
                      <td>Excellent (HPA, VPA, cluster autoscaler)</td>
                      <td>Enterprise, multi-cloud, complex microservices</td>
                    </tr>
                    <tr>
                      <td><strong>Docker Swarm</strong></td>
                      <td>Low (built into Docker)</td>
                      <td>Minimal</td>
                      <td>Basic</td>
                      <td>Simple deployments, small teams, learning</td>
                    </tr>
                    <tr>
                      <td><strong>AWS ECS</strong></td>
                      <td>Medium (AWS-specific)</td>
                      <td>AWS ecosystem</td>
                      <td>Good (integrated with auto-scaling groups)</td>
                      <td>AWS-native teams, Fargate serverless containers</td>
                    </tr>
                    <tr>
                      <td><strong>HashiCorp Nomad</strong></td>
                      <td>Medium (simpler than K8s)</td>
                      <td>HashiCorp stack (Consul, Vault)</td>
                      <td>Good (multi-region, multi-runtime)</td>
                      <td>Mixed workloads (containers + VMs + batch), simpler ops</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: GITOPS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="gitops">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔀</span> GitOps
              </h2>

              <h3>What is GitOps?</h3>
              <p>
                GitOps is an operational framework that applies DevOps best practices for infrastructure automation using Git as the single source of truth. All infrastructure and application configuration is stored in Git repositories, and automated processes ensure the live environment matches the desired state defined in Git.
              </p>

              <h3>Pull-Based vs Push-Based Deployment</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>Push-Based (Traditional CI/CD)</th>
                      <th>Pull-Based (GitOps)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>How it works</strong></td>
                      <td>CI pipeline pushes changes to the cluster (kubectl apply)</td>
                      <td>Agent in cluster pulls desired state from Git and reconciles</td>
                    </tr>
                    <tr>
                      <td><strong>Security</strong></td>
                      <td>CI needs cluster credentials (wider blast radius)</td>
                      <td>Only agent needs cluster access (reduced attack surface)</td>
                    </tr>
                    <tr>
                      <td><strong>Drift Detection</strong></td>
                      <td>No built-in drift detection</td>
                      <td>Continuous reconciliation detects and fixes drift</td>
                    </tr>
                    <tr>
                      <td><strong>Audit Trail</strong></td>
                      <td>CI logs + deployment logs</td>
                      <td>Full Git history = complete audit trail</td>
                    </tr>
                    <tr>
                      <td><strong>Rollback</strong></td>
                      <td>Re-run previous pipeline or manual intervention</td>
                      <td>Git revert = instant rollback</td>
                    </tr>
                    <tr>
                      <td><strong>Tools</strong></td>
                      <td>Jenkins, GitHub Actions, GitLab CI</td>
                      <td>ArgoCD, FluxCD, Rancher Fleet</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>ArgoCD Configuration</h3>
              <div className="code-block">
{`# ArgoCD Application manifest
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: api-server
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/org/k8s-manifests.git
    targetRevision: main
    path: apps/api-server/overlays/production
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  syncPolicy:
    automated:
      prune: true          # Delete resources removed from Git
      selfHeal: true       # Fix drift automatically
      allowEmpty: false     # Prevent accidental deletion of all resources
    syncOptions:
      - CreateNamespace=true
      - PruneLast=true
    retry:
      limit: 5
      backoff:
        duration: 5s
        factor: 2
        maxDuration: 3m`}
              </div>

              <h3>FluxCD Configuration</h3>
              <div className="code-block">
{`# FluxCD GitRepository + Kustomization
apiVersion: source.toolkit.fluxcd.io/v1
kind: GitRepository
metadata:
  name: app-manifests
  namespace: flux-system
spec:
  interval: 1m
  url: https://github.com/org/k8s-manifests.git
  ref:
    branch: main
  secretRef:
    name: git-credentials
---
apiVersion: kustomize.toolkit.fluxcd.io/v1
kind: Kustomization
metadata:
  name: api-server
  namespace: flux-system
spec:
  interval: 5m
  path: ./apps/api-server/production
  prune: true
  sourceRef:
    kind: GitRepository
    name: app-manifests
  healthChecks:
    - apiVersion: apps/v1
      kind: Deployment
      name: api-server
      namespace: production
  timeout: 3m`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>GitOps Anti-Patterns:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Storing secrets in Git</strong> - Use sealed-secrets, SOPS, or external secret operators instead</li>
                    <li><strong>Using :latest tags</strong> - Always pin to specific image digests or semantic versions</li>
                    <li><strong>Mixing app and infra repos</strong> - Separate application config from cluster infrastructure</li>
                    <li><strong>No promotion strategy</strong> - Define clear dev, staging, production promotion workflows</li>
                    <li><strong>Ignoring RBAC</strong> - GitOps agents should have least-privilege access</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: OBSERVABILITY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="observability">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📊</span> Observability
              </h2>

              <h3>Monitoring vs Observability</h3>
              <p>
                <strong>Monitoring</strong> tells you when something is wrong (known-unknowns). <strong>Observability</strong> enables you to understand <em>why</em> something is wrong, even for novel failure modes (unknown-unknowns). Observability is the ability to understand the internal state of a system by examining its external outputs.
              </p>

              <ObservabilityDiagram />

              <h3>The Three Pillars</h3>

              <h4>1. Logs</h4>
              <p>
                Logs are timestamped, immutable records of discrete events. They provide detailed context about what happened at a specific point in time. Structured logging (JSON format) is essential for machine parsing and analysis.
              </p>
              <div className="code-block">
{`// Structured logging example (JSON)
{
  "timestamp": "2025-01-15T14:32:05.123Z",
  "level": "ERROR",
  "service": "api-gateway",
  "trace_id": "abc123def456",
  "span_id": "span789",
  "method": "POST",
  "path": "/api/v1/orders",
  "status_code": 500,
  "duration_ms": 1523,
  "error": "connection refused",
  "user_id": "usr_12345",
  "message": "Failed to process order: database connection timeout"
}`}
              </div>

              <h4>2. Metrics</h4>
              <p>
                Metrics are numerical measurements collected at regular intervals. They are efficient for dashboards, alerting, and trend analysis. Use the RED method (Rate, Errors, Duration) for services, and USE method (Utilization, Saturation, Errors) for resources.
              </p>
              <div className="code-block">
{`# Prometheus metrics configuration
# prometheus.yml
global:
  scrape_interval: 15s
  evaluation_interval: 15s

rule_files:
  - "alert_rules.yml"

alerting:
  alertmanagers:
    - static_configs:
        - targets: ['alertmanager:9093']

scrape_configs:
  - job_name: 'kubernetes-pods'
    kubernetes_sd_configs:
      - role: pod
    relabel_configs:
      - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]
        action: keep
        regex: true

# Application metrics (PromQL queries)
# Request rate:       rate(http_requests_total[5m])
# Error rate:         rate(http_requests_total{status=~"5.."}[5m])
# P99 latency:       histogram_quantile(0.99, rate(http_request_duration_seconds_bucket[5m]))
# Saturation:        container_memory_usage_bytes / container_spec_memory_limit_bytes`}
              </div>

              <h4>3. Traces</h4>
              <p>
                Distributed traces follow a request as it flows through multiple services. Each trace contains spans representing individual units of work. Traces are essential for debugging latency issues and understanding service dependencies in microservice architectures.
              </p>
              <div className="code-block">
{`// OpenTelemetry instrumentation (Node.js)
const { NodeSDK } = require('@opentelemetry/sdk-node');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http');
const { OTLPMetricExporter } = require('@opentelemetry/exporter-metrics-otlp-http');
const { PeriodicExportingMetricReader } = require('@opentelemetry/sdk-metrics');

const sdk = new NodeSDK({
  traceExporter: new OTLPTraceExporter({
    url: 'http://otel-collector:4318/v1/traces',
  }),
  metricReader: new PeriodicExportingMetricReader({
    exporter: new OTLPMetricExporter({
      url: 'http://otel-collector:4318/v1/metrics',
    }),
    exportIntervalMillis: 30000,
  }),
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();`}
              </div>

              <h3>Observability Tool Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Tool</th>
                      <th>Pillar</th>
                      <th>Type</th>
                      <th>Strengths</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Prometheus</strong></td>
                      <td>Metrics</td>
                      <td>Open Source</td>
                      <td>Pull-based, PromQL, K8s-native, CNCF graduated</td>
                      <td>Kubernetes metrics, alerting with Alertmanager</td>
                    </tr>
                    <tr>
                      <td><strong>Grafana</strong></td>
                      <td>Visualization</td>
                      <td>Open Source / SaaS</td>
                      <td>Multi-datasource dashboards, alerting, LGTM stack</td>
                      <td>Unified dashboards across all pillars</td>
                    </tr>
                    <tr>
                      <td><strong>Elasticsearch (ELK)</strong></td>
                      <td>Logs</td>
                      <td>Open Source / SaaS</td>
                      <td>Full-text search, mature, Kibana visualization</td>
                      <td>Log aggregation, search, and analysis</td>
                    </tr>
                    <tr>
                      <td><strong>Loki</strong></td>
                      <td>Logs</td>
                      <td>Open Source</td>
                      <td>Lightweight, label-based, integrates with Grafana</td>
                      <td>Cost-effective log aggregation (no full-text index)</td>
                    </tr>
                    <tr>
                      <td><strong>Jaeger</strong></td>
                      <td>Traces</td>
                      <td>Open Source</td>
                      <td>CNCF graduated, OpenTelemetry-native, service DAG</td>
                      <td>Distributed tracing for microservices</td>
                    </tr>
                    <tr>
                      <td><strong>Tempo</strong></td>
                      <td>Traces</td>
                      <td>Open Source</td>
                      <td>Object-storage backend, cost-effective, Grafana-native</td>
                      <td>Large-scale trace storage with Grafana</td>
                    </tr>
                    <tr>
                      <td><strong>OpenTelemetry</strong></td>
                      <td>All Three</td>
                      <td>Open Source (CNCF)</td>
                      <td>Vendor-neutral, auto-instrumentation, single SDK</td>
                      <td>Standardized instrumentation across all services</td>
                    </tr>
                    <tr>
                      <td><strong>Datadog</strong></td>
                      <td>All Three</td>
                      <td>SaaS</td>
                      <td>Full platform, easy setup, APM, log management</td>
                      <td>Teams wanting managed, all-in-one solution</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Golden Signals (Google SRE):</strong> The four golden signals for monitoring any service are:
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Latency:</strong> The time it takes to service a request (distinguish between successful and error requests)</li>
                    <li><strong>Traffic:</strong> The amount of demand (HTTP requests/sec, transactions/sec)</li>
                    <li><strong>Errors:</strong> The rate of requests that fail (explicit 5xx, implicit policy violations)</li>
                    <li><strong>Saturation:</strong> How full your service is (CPU, memory, I/O, queue depth)</li>
                  </ol>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: INCIDENT MANAGEMENT
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="incident-management">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🚨</span> Incident Management
              </h2>

              <h3>Incident Lifecycle</h3>
              <p>
                An incident is an unplanned interruption or degradation of a service. Effective incident management minimizes the impact of incidents and restores normal operations as quickly as possible. The lifecycle follows: <strong>Detection, Triage, Response, Resolution, and Postmortem</strong>.
              </p>

              <h3>On-Call Best Practices</h3>
              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Sustainable On-Call:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Rotation:</strong> At least 2 people per rotation, 1-week rotations are common, ensure handoffs with incident summaries</li>
                    <li><strong>Compensation:</strong> Pay for on-call time, additional pay for pages, time-off after heavy rotations</li>
                    <li><strong>Alert Quality:</strong> Every alert must be actionable. If it does not require human intervention, it should not page. Target less than 2 pages per shift.</li>
                    <li><strong>Escalation Paths:</strong> Clear escalation from primary to secondary to management. Defined severity levels (SEV1-SEV4) with response time expectations.</li>
                    <li><strong>Runbooks:</strong> Every alert should link to a runbook with diagnosis steps and remediation procedures.</li>
                    <li><strong>Tools:</strong> PagerDuty, OpsGenie, or Incident.io for alerting. Slack/Teams war rooms for collaboration. Status pages for communication.</li>
                  </ul>
                </div>
              </div>

              <h3>Incident Severity Levels</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Severity</th>
                      <th>Impact</th>
                      <th>Response Time</th>
                      <th>Communication</th>
                      <th>Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>SEV1 (Critical)</strong></td>
                      <td>Complete service outage, data loss risk</td>
                      <td>Immediate (under 5 min)</td>
                      <td>All-hands page, exec notification, status page update</td>
                      <td>Production database down, payment processing failure</td>
                    </tr>
                    <tr>
                      <td><strong>SEV2 (High)</strong></td>
                      <td>Major feature broken, significant user impact</td>
                      <td>Under 15 minutes</td>
                      <td>On-call page, team lead notification</td>
                      <td>Search not working, 50% error rate on API</td>
                    </tr>
                    <tr>
                      <td><strong>SEV3 (Medium)</strong></td>
                      <td>Minor feature degraded, workaround available</td>
                      <td>Under 1 hour</td>
                      <td>On-call notification, tracked in incident channel</td>
                      <td>Slow response times, non-critical feature broken</td>
                    </tr>
                    <tr>
                      <td><strong>SEV4 (Low)</strong></td>
                      <td>Cosmetic issue, no user impact</td>
                      <td>Next business day</td>
                      <td>Ticket created, no immediate response needed</td>
                      <td>Dashboard display bug, internal tool issue</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Runbook Template</h3>
              <div className="code-block">
{`# Runbook: High API Error Rate
## Alert Trigger
- http_error_rate > 5% for 5 minutes
- Linked alert: api-server-error-rate-high

## Quick Diagnosis
1. Check API server pods: kubectl get pods -n production -l app=api-server
2. Check recent deployments: kubectl rollout history deployment/api-server -n production
3. Check pod logs: kubectl logs -n production -l app=api-server --tail=100
4. Check database connectivity: kubectl exec -it <pod> -- curl http://db:5432/healthz
5. Check downstream services: kubectl get endpoints -n production

## Common Causes & Remediation
### Recent Bad Deploy
- Rollback: kubectl rollout undo deployment/api-server -n production
- Verify: kubectl rollout status deployment/api-server -n production

### Database Connection Pool Exhausted
- Check connections: SELECT count(*) FROM pg_stat_activity;
- Restart pods (drains connections): kubectl rollout restart deployment/api-server

### Out of Memory
- Check OOMKilled: kubectl describe pod <pod-name> | grep OOMKilled
- Increase memory limits in deployment manifest and apply

## Escalation
- If not resolved in 15 min: Page secondary on-call
- If not resolved in 30 min: Page team lead and SRE manager`}
              </div>

              <h3>Blameless Postmortems</h3>
              <p>
                A blameless postmortem focuses on understanding what happened and how to prevent recurrence, not on assigning blame. Assume people made the best decisions they could with the information available at the time. The goal is to improve the system, not punish individuals.
              </p>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Postmortem Template:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Incident Summary:</strong> What happened? When? How long? What was the impact?</li>
                    <li><strong>Timeline:</strong> Minute-by-minute account from detection to resolution</li>
                    <li><strong>Root Cause Analysis:</strong> Use the "5 Whys" technique to find the underlying cause</li>
                    <li><strong>What Went Well:</strong> Detection was fast? Runbook was helpful? Team coordination was smooth?</li>
                    <li><strong>What Went Wrong:</strong> Monitoring gaps? Unclear ownership? Missing runbook?</li>
                    <li><strong>Action Items:</strong> Concrete, assigned, time-bound items to prevent recurrence</li>
                    <li><strong>Lessons Learned:</strong> Share broadly with the organization</li>
                  </ol>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: SRE PRINCIPLES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="sre-principles">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🎯</span> SRE Principles
              </h2>

              <h3>What is Site Reliability Engineering?</h3>
              <p>
                SRE, pioneered by Google, applies software engineering principles to infrastructure and operations problems. The core tenet: "SRE is what happens when you ask a software engineer to design an operations team." SRE teams are responsible for availability, latency, performance, efficiency, change management, monitoring, emergency response, and capacity planning.
              </p>

              <h3>SLOs, SLIs, and SLAs</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Concept</th>
                      <th>Definition</th>
                      <th>Who Sets It</th>
                      <th>Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>SLI (Service Level Indicator)</strong></td>
                      <td>A quantitative measure of some aspect of service quality</td>
                      <td>Engineering team</td>
                      <td>99.2% of requests complete in &lt;200ms, 0.1% error rate</td>
                    </tr>
                    <tr>
                      <td><strong>SLO (Service Level Objective)</strong></td>
                      <td>A target value for an SLI over a time window</td>
                      <td>Engineering + Product</td>
                      <td>99.9% availability over a rolling 30-day window</td>
                    </tr>
                    <tr>
                      <td><strong>SLA (Service Level Agreement)</strong></td>
                      <td>A contract with customers specifying consequences of missing SLOs</td>
                      <td>Business / Legal</td>
                      <td>99.95% uptime or customer receives service credits</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Key insight:</strong> SLAs should always be less strict than SLOs. Your SLO is your internal target; your SLA is the contractual commitment. If your SLO is 99.9%, your SLA might be 99.5%. This gives you a buffer before contractual penalties kick in.
                </div>
              </div>

              <h3>Error Budgets</h3>
              <p>
                An error budget is the inverse of your SLO. If your SLO is 99.9% availability over 30 days, your error budget is 0.1% = 43.2 minutes of allowed downtime per month. Error budgets create a shared incentive between development velocity and reliability.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>SLO</th>
                      <th>Error Budget (monthly)</th>
                      <th>Error Budget (quarterly)</th>
                      <th>Error Budget (yearly)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>99%</strong></td>
                      <td>7.2 hours</td>
                      <td>21.6 hours</td>
                      <td>3.65 days</td>
                    </tr>
                    <tr>
                      <td><strong>99.9%</strong></td>
                      <td>43.2 minutes</td>
                      <td>2.16 hours</td>
                      <td>8.76 hours</td>
                    </tr>
                    <tr>
                      <td><strong>99.95%</strong></td>
                      <td>21.6 minutes</td>
                      <td>1.08 hours</td>
                      <td>4.38 hours</td>
                    </tr>
                    <tr>
                      <td><strong>99.99%</strong></td>
                      <td>4.32 minutes</td>
                      <td>12.96 minutes</td>
                      <td>52.56 minutes</td>
                    </tr>
                    <tr>
                      <td><strong>99.999%</strong></td>
                      <td>26 seconds</td>
                      <td>78 seconds</td>
                      <td>5.26 minutes</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Error Budget Policy:</strong> When the error budget is exhausted:
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li>Freeze feature releases until the budget is replenished</li>
                    <li>Redirect engineering effort to reliability improvements</li>
                    <li>Increase test coverage and add integration tests</li>
                    <li>Conduct additional reviews for any production changes</li>
                    <li>When budget is healthy: ship features faster, take more risks, experiment</li>
                  </ul>
                </div>
              </div>

              <h3>Toil Reduction</h3>
              <p>
                <strong>Toil</strong> is the kind of work tied to running a production service that tends to be manual, repetitive, automatable, tactical, devoid of enduring value, and grows at least as fast as its source. Google targets keeping toil below 50% of an SRE's time.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Toil Example</th>
                      <th>Automation Solution</th>
                      <th>Impact</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Manual certificate rotation</td>
                      <td>cert-manager with Let's Encrypt auto-renewal</td>
                      <td>Eliminates monthly manual process</td>
                    </tr>
                    <tr>
                      <td>Manually scaling services during peak hours</td>
                      <td>HPA with custom metrics + predictive scaling</td>
                      <td>Hands-free scaling, better response to load</td>
                    </tr>
                    <tr>
                      <td>Responding to disk-full alerts</td>
                      <td>Automated log rotation + PVC auto-expansion</td>
                      <td>Reduces after-hours pages by 80%</td>
                    </tr>
                    <tr>
                      <td>Creating new service boilerplate</td>
                      <td>Internal developer platform with templates</td>
                      <td>Service creation: 2 days to 15 minutes</td>
                    </tr>
                    <tr>
                      <td>Manual database failover</td>
                      <td>Patroni / CloudNativePG automatic failover</td>
                      <td>MTTR from 30 min to under 30 seconds</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: TESTING STRATEGIES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="testing-strategies">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🧪</span> Testing Strategies
              </h2>

              <h3>The Testing Pyramid</h3>
              <p>
                The testing pyramid prioritizes fast, cheap, reliable tests at the base and expensive, slow, but comprehensive tests at the top. The goal is to catch bugs as early and cheaply as possible.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Test Type</th>
                      <th>Speed</th>
                      <th>Cost</th>
                      <th>Reliability</th>
                      <th>Scope</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Unit Tests</strong></td>
                      <td>Very fast (ms)</td>
                      <td>Low</td>
                      <td>Very high</td>
                      <td>Single function/class</td>
                      <td>~70%</td>
                    </tr>
                    <tr>
                      <td><strong>Integration Tests</strong></td>
                      <td>Fast (seconds)</td>
                      <td>Medium</td>
                      <td>High</td>
                      <td>Multiple components, real DB/APIs</td>
                      <td>~20%</td>
                    </tr>
                    <tr>
                      <td><strong>E2E Tests</strong></td>
                      <td>Slow (minutes)</td>
                      <td>High</td>
                      <td>Lower (flaky)</td>
                      <td>Full user workflow</td>
                      <td>~10%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Contract Testing</h3>
              <p>
                Contract testing verifies that services can communicate correctly by testing the contract (API schema) between a consumer and provider. It prevents breaking changes from reaching production without testing every consumer-provider pair end-to-end.
              </p>
              <div className="code-block">
{`// Pact contract test example (consumer side)
const { PactV3 } = require('@pact-foundation/pact');

const provider = new PactV3({
  consumer: 'OrderService',
  provider: 'PaymentService',
});

describe('Payment API Contract', () => {
  it('should process a payment', async () => {
    await provider
      .given('a valid payment method exists')
      .uponReceiving('a request to process payment')
      .withRequest({
        method: 'POST',
        path: '/api/v1/payments',
        headers: { 'Content-Type': 'application/json' },
        body: {
          orderId: '12345',
          amount: 99.99,
          currency: 'USD',
        },
      })
      .willRespondWith({
        status: 201,
        body: {
          paymentId: Matchers.uuid(),
          status: 'completed',
          amount: 99.99,
        },
      });

    await provider.executeTest(async (mockServer) => {
      const response = await processPayment(mockServer.url, {
        orderId: '12345',
        amount: 99.99,
        currency: 'USD',
      });
      expect(response.status).toBe('completed');
    });
  });
});`}
              </div>

              <h3>Chaos Engineering</h3>
              <p>
                Chaos engineering is the discipline of experimenting on a system to build confidence in its capability to withstand turbulent conditions in production. It is not about breaking things randomly - it is a disciplined, hypothesis-driven approach to uncovering systemic weaknesses.
              </p>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Chaos Engineering Principles (Netflix):</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Form a hypothesis</strong> about steady-state behavior</li>
                    <li><strong>Vary real-world events</strong> - network delays, pod kills, disk failures, CPU stress, zone outages</li>
                    <li><strong>Run experiments in production</strong> - start small with blast radius controls and expand gradually</li>
                    <li><strong>Automate experiments</strong> - run continuously as part of your CI/CD pipeline</li>
                    <li><strong>Minimize blast radius</strong> - have a kill switch, monitor closely, start in non-production first</li>
                  </ol>
                </div>
              </div>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Tool</th>
                      <th>Platform</th>
                      <th>Fault Types</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Chaos Monkey (Netflix)</strong></td>
                      <td>Cloud (AWS)</td>
                      <td>Instance termination</td>
                      <td>Random instance failures in production</td>
                    </tr>
                    <tr>
                      <td><strong>Litmus Chaos</strong></td>
                      <td>Kubernetes</td>
                      <td>Pod kill, network, disk, CPU, DNS</td>
                      <td>K8s-native chaos with ChaosHub experiments</td>
                    </tr>
                    <tr>
                      <td><strong>Chaos Mesh</strong></td>
                      <td>Kubernetes</td>
                      <td>Pod, network, IO, time, kernel</td>
                      <td>K8s-native, CNCF incubating, rich UI</td>
                    </tr>
                    <tr>
                      <td><strong>Gremlin</strong></td>
                      <td>Multi-platform</td>
                      <td>Resource, state, network</td>
                      <td>Enterprise SaaS, game days, certification</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: DEPLOYMENT STRATEGIES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="deployment-strategies">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🚀</span> Deployment Strategies
              </h2>

              <DeploymentStrategiesDiagram />

              <h3>Deployment Strategy Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>Downtime</th>
                      <th>Rollback Speed</th>
                      <th>Resource Cost</th>
                      <th>Risk</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Recreate</strong></td>
                      <td>Yes (during restart)</td>
                      <td>Slow (full redeploy)</td>
                      <td>Low (1x)</td>
                      <td>High (all-or-nothing)</td>
                      <td>Development, non-critical services</td>
                    </tr>
                    <tr>
                      <td><strong>Rolling Update</strong></td>
                      <td>Zero</td>
                      <td>Moderate (rollback undo)</td>
                      <td>Low-Medium (1x + surge)</td>
                      <td>Medium</td>
                      <td>Default for most K8s deployments</td>
                    </tr>
                    <tr>
                      <td><strong>Blue-Green</strong></td>
                      <td>Zero</td>
                      <td>Instant (switch LB)</td>
                      <td>High (2x infrastructure)</td>
                      <td>Low (instant rollback)</td>
                      <td>Critical services, database migrations</td>
                    </tr>
                    <tr>
                      <td><strong>Canary</strong></td>
                      <td>Zero</td>
                      <td>Fast (stop promotion)</td>
                      <td>Medium (1x + canary %)</td>
                      <td>Low (limited blast radius)</td>
                      <td>High-traffic services, risk-averse releases</td>
                    </tr>
                    <tr>
                      <td><strong>A/B Testing</strong></td>
                      <td>Zero</td>
                      <td>Fast (routing change)</td>
                      <td>Medium-High</td>
                      <td>Low</td>
                      <td>Feature experiments, UX changes</td>
                    </tr>
                    <tr>
                      <td><strong>Shadow (Dark Launch)</strong></td>
                      <td>Zero</td>
                      <td>N/A (not serving users)</td>
                      <td>High (2x compute)</td>
                      <td>None (no user impact)</td>
                      <td>Performance validation, ML model testing</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Canary Deployment with Argo Rollouts</h3>
              <div className="code-block">
{`# Argo Rollouts canary strategy
apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: api-server
  namespace: production
spec:
  replicas: 10
  selector:
    matchLabels:
      app: api-server
  template:
    metadata:
      labels:
        app: api-server
    spec:
      containers:
        - name: api
          image: registry.example.com/api:v2.2.0
          ports:
            - containerPort: 3000
  strategy:
    canary:
      canaryService: api-server-canary
      stableService: api-server-stable
      trafficRouting:
        istio:
          virtualServices:
            - name: api-server-vsvc
              routes:
                - primary
      steps:
        - setWeight: 5          # 5% traffic to canary
        - pause: { duration: 5m }
        - analysis:
            templates:
              - templateName: success-rate
            args:
              - name: service-name
                value: api-server-canary
        - setWeight: 25         # 25% traffic
        - pause: { duration: 10m }
        - analysis:
            templates:
              - templateName: success-rate
        - setWeight: 50         # 50% traffic
        - pause: { duration: 10m }
        - setWeight: 100        # Full rollout
---
# Analysis template for automated canary validation
apiVersion: argoproj.io/v1alpha1
kind: AnalysisTemplate
metadata:
  name: success-rate
spec:
  args:
    - name: service-name
  metrics:
    - name: success-rate
      interval: 1m
      count: 5
      successCondition: result[0] >= 0.99
      failureLimit: 3
      provider:
        prometheus:
          address: http://prometheus:9090
          query: |
            sum(rate(http_requests_total{
              service="{{args.service-name}}",
              status=~"2.."
            }[2m])) /
            sum(rate(http_requests_total{
              service="{{args.service-name}}"
            }[2m]))`}
              </div>

              <h3>Feature Flags</h3>
              <p>
                Feature flags decouple deployment from release. You deploy the code, but the feature is toggled off until you are ready to enable it. This enables trunk-based development, gradual rollouts, A/B experiments, and instant kill switches.
              </p>

              <div className="code-block">
{`// Feature flag patterns
// 1. Simple boolean toggle
if (featureFlags.isEnabled('new-checkout-flow')) {
  return <NewCheckout />;
}
return <OldCheckout />;

// 2. Percentage rollout
if (featureFlags.isEnabled('new-search', { userId: user.id, percentage: 10 })) {
  return <NewSearch />;
}

// 3. User-segment targeting
if (featureFlags.isEnabled('premium-feature', {
  userId: user.id,
  attributes: { plan: user.plan, country: user.country }
})) {
  return <PremiumFeature />;
}

// Popular feature flag tools:
// - LaunchDarkly (SaaS, enterprise)
// - Unleash (open source)
// - Flagsmith (open source / SaaS)
// - AWS AppConfig
// - Split.io`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Feature Flag Hygiene:</strong> Feature flags are technical debt if not managed. Clean up flags after full rollout (set a TTL). Limit the number of active flags. Document each flag's purpose and owner. Test both flag states in CI. Use flag dependencies carefully to avoid combinatorial explosion.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: SECRETS MANAGEMENT
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="secrets-management">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔐</span> Secrets Management
              </h2>

              <h3>Why Secrets Management Matters</h3>
              <p>
                Secrets (API keys, database passwords, TLS certificates, encryption keys) are the most sensitive assets in any system. Hardcoding them in source code, environment variables without encryption, or config files is a major security risk. A proper secrets management solution provides encryption at rest and in transit, access control, audit logging, automatic rotation, and centralized management.
              </p>

              <h3>HashiCorp Vault</h3>
              <div className="code-block">
{`# Vault configuration and usage

# Start Vault server
vault server -config=/etc/vault/config.hcl

# Enable KV secrets engine
vault secrets enable -path=secret kv-v2

# Store a secret
vault kv put secret/production/db \\
  username=admin \\
  password=super-secret-password \\
  host=db.internal.example.com

# Read a secret
vault kv get -field=password secret/production/db

# Policy definition (least privilege)
# db-readonly.hcl
path "secret/data/production/db" {
  capabilities = ["read"]
}

# Kubernetes authentication
vault auth enable kubernetes
vault write auth/kubernetes/config \\
  kubernetes_host="https://$KUBERNETES_PORT_443_TCP_ADDR:443"

vault write auth/kubernetes/role/api-server \\
  bound_service_account_names=api-server \\
  bound_service_account_namespaces=production \\
  policies=db-readonly \\
  ttl=1h`}
              </div>

              <h3>Kubernetes Secrets Patterns</h3>
              <div className="code-block">
{`# Option 1: Sealed Secrets (Bitnami)
# Encrypt secrets for safe storage in Git
kubeseal --format=yaml < secret.yaml > sealed-secret.yaml

apiVersion: bitnami.com/v1alpha1
kind: SealedSecret
metadata:
  name: db-credentials
  namespace: production
spec:
  encryptedData:
    password: AgBy8h3kSEL... # encrypted with cluster public key

---
# Option 2: External Secrets Operator
# Sync secrets from Vault/AWS/GCP/Azure into K8s
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: db-credentials
  namespace: production
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: vault-backend
    kind: ClusterSecretStore
  target:
    name: db-credentials
    creationPolicy: Owner
  data:
    - secretKey: password
      remoteRef:
        key: secret/data/production/db
        property: password

---
# Option 3: SOPS (Mozilla)
# Encrypt specific values in YAML files
apiVersion: v1
kind: Secret
metadata:
  name: db-credentials
stringData:
  password: ENC[AES256_GCM,data:...,iv:...,tag:...]
  # Only the value is encrypted, keys remain readable`}
              </div>

              <h3>Secrets Management Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Solution</th>
                      <th>Type</th>
                      <th>Dynamic Secrets</th>
                      <th>Rotation</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>HashiCorp Vault</strong></td>
                      <td>Self-hosted / HCP</td>
                      <td>Yes (databases, cloud, PKI)</td>
                      <td>Automatic with dynamic secrets</td>
                      <td>Multi-cloud, complex secret needs, dynamic credentials</td>
                    </tr>
                    <tr>
                      <td><strong>AWS Secrets Manager</strong></td>
                      <td>SaaS (AWS)</td>
                      <td>Yes (RDS, Redshift)</td>
                      <td>Built-in Lambda rotation</td>
                      <td>AWS-native teams, RDS credential management</td>
                    </tr>
                    <tr>
                      <td><strong>Sealed Secrets</strong></td>
                      <td>K8s Controller</td>
                      <td>No</td>
                      <td>Manual</td>
                      <td>GitOps workflows, encrypting K8s secrets in Git</td>
                    </tr>
                    <tr>
                      <td><strong>External Secrets Operator</strong></td>
                      <td>K8s Controller</td>
                      <td>Depends on backend</td>
                      <td>Automatic sync from source</td>
                      <td>Syncing any external secret store into K8s</td>
                    </tr>
                    <tr>
                      <td><strong>SOPS</strong></td>
                      <td>CLI Tool</td>
                      <td>No</td>
                      <td>Manual</td>
                      <td>Encrypting files in Git (works with KMS, PGP, age)</td>
                    </tr>
                    <tr>
                      <td><strong>Azure Key Vault</strong></td>
                      <td>SaaS (Azure)</td>
                      <td>Limited</td>
                      <td>Built-in rotation policies</td>
                      <td>Azure-native teams, certificate management</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Secrets Management Best Practices:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li>Never store secrets in source code, environment files committed to Git, or Docker images</li>
                    <li>Use dynamic/short-lived credentials wherever possible (Vault dynamic secrets, AWS STS)</li>
                    <li>Implement automatic rotation - if a secret cannot be rotated, you have a design problem</li>
                    <li>Audit all secret access with centralized logging</li>
                    <li>Follow the principle of least privilege - each service only accesses secrets it needs</li>
                    <li>Encrypt secrets at rest and in transit</li>
                    <li>Have a breach response plan: if a secret is exposed, rotate immediately</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 13: INFRASTRUCTURE AS CODE
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="iac-overview">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🏗️</span> Infrastructure as Code
              </h2>

              <h3>Why IaC?</h3>
              <p>
                Infrastructure as Code (IaC) is the practice of managing and provisioning infrastructure through machine-readable definition files rather than manual processes. IaC brings the same principles used in software development (version control, peer review, testing, CI/CD) to infrastructure management.
              </p>

              <h3>Terraform Example</h3>
              <div className="code-block">
{`# main.tf - AWS EKS Cluster with Terraform
terraform {
  required_version = ">= 1.5"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
  backend "s3" {
    bucket         = "terraform-state-prod"
    key            = "eks/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}

module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "5.4.0"

  name = "production-vpc"
  cidr = "10.0.0.0/16"

  azs             = ["us-east-1a", "us-east-1b", "us-east-1c"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24", "10.0.103.0/24"]

  enable_nat_gateway   = true
  single_nat_gateway   = false  # HA: one NAT per AZ
  enable_dns_hostnames = true

  tags = {
    Environment = "production"
    ManagedBy   = "terraform"
  }
}

module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "20.2.0"

  cluster_name    = "production-cluster"
  cluster_version = "1.29"

  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets

  cluster_endpoint_public_access = true

  eks_managed_node_groups = {
    general = {
      desired_size = 3
      min_size     = 2
      max_size     = 10
      instance_types = ["m6i.xlarge"]
      capacity_type  = "ON_DEMAND"
    }
    spot = {
      desired_size = 2
      min_size     = 0
      max_size     = 20
      instance_types = ["m6i.xlarge", "m5.xlarge", "m5a.xlarge"]
      capacity_type  = "SPOT"
    }
  }
}

output "cluster_endpoint" {
  value = module.eks.cluster_endpoint
}

output "cluster_name" {
  value = module.eks.cluster_name
}`}
              </div>

              <h3>IaC Tool Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Tool</th>
                      <th>Language</th>
                      <th>State Management</th>
                      <th>Multi-Cloud</th>
                      <th>Strengths</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Terraform</strong></td>
                      <td>HCL (declarative)</td>
                      <td>State file (S3, remote backends)</td>
                      <td>Excellent (1000+ providers)</td>
                      <td>Mature, massive community, plan/apply workflow</td>
                      <td>Multi-cloud infrastructure, most teams</td>
                    </tr>
                    <tr>
                      <td><strong>Pulumi</strong></td>
                      <td>TypeScript, Python, Go, etc.</td>
                      <td>Pulumi Cloud or self-managed</td>
                      <td>Excellent</td>
                      <td>Real programming languages, testing, IDE support</td>
                      <td>Teams preferring general-purpose languages</td>
                    </tr>
                    <tr>
                      <td><strong>AWS CloudFormation</strong></td>
                      <td>JSON/YAML (declarative)</td>
                      <td>AWS-managed stacks</td>
                      <td>AWS only</td>
                      <td>Deep AWS integration, drift detection, StackSets</td>
                      <td>AWS-only teams, enterprise AWS governance</td>
                    </tr>
                    <tr>
                      <td><strong>Ansible</strong></td>
                      <td>YAML (procedural)</td>
                      <td>Stateless (agentless)</td>
                      <td>Good</td>
                      <td>Simple, agentless, config management + IaC</td>
                      <td>Configuration management, VM provisioning</td>
                    </tr>
                    <tr>
                      <td><strong>OpenTofu</strong></td>
                      <td>HCL (declarative)</td>
                      <td>Same as Terraform</td>
                      <td>Excellent</td>
                      <td>Open-source fork of Terraform, Linux Foundation</td>
                      <td>Teams wanting open-source Terraform alternative</td>
                    </tr>
                    <tr>
                      <td><strong>Crossplane</strong></td>
                      <td>YAML (K8s CRDs)</td>
                      <td>Kubernetes (reconciliation)</td>
                      <td>Good</td>
                      <td>K8s-native IaC, control plane approach</td>
                      <td>Platform teams building internal cloud abstractions</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>IaC Best Practices:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Use remote state</strong> with locking (S3 + DynamoDB, Terraform Cloud) to prevent concurrent modifications</li>
                    <li><strong>Modularize</strong> infrastructure into reusable modules (VPC, EKS, RDS modules)</li>
                    <li><strong>Use workspaces or directory structure</strong> to separate environments (dev/staging/prod)</li>
                    <li><strong>Implement policy as code</strong> with OPA/Sentinel/Checkov to enforce guardrails</li>
                    <li><strong>Run plan in CI</strong> and require approval for apply to production</li>
                    <li><strong>Tag everything</strong> for cost allocation, ownership, and compliance</li>
                    <li><strong>Avoid ClickOps</strong> - if it is not in code, it does not exist. Detect and remediate drift.</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 14: INTERVIEW QUESTIONS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="interview-questions">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">❓</span> 50+ Interview Questions
              </h2>

              <p>
                These questions cover the full spectrum of DevOps, CI/CD, and SRE interview topics. Each question includes a brief answer hint to guide your preparation. Practice explaining these concepts clearly and with real-world examples.
              </p>

              <div className="note note--info">
                <span className="note__icon">🤝</span>
                <div className="note__content">
                  <strong>DevOps Culture & CI/CD (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>What is DevOps and why does it matter?</strong> <em>DevOps bridges Dev and Ops through shared ownership, automation, and continuous improvement. It improves deployment frequency, lead time, MTTR, and change failure rate (DORA metrics). Culture + automation + lean + measurement + sharing (CALMS).</em></li>
                    <li><strong>Explain the difference between Continuous Integration, Continuous Delivery, and Continuous Deployment.</strong> <em>CI: automatically build and test on every commit. CD (Delivery): automatically prepare releases but deploy manually. CD (Deployment): automatically deploy every passing change to production. Each level requires more mature testing/monitoring.</em></li>
                    <li><strong>What are the DORA metrics and why are they important?</strong> <em>Deployment frequency, lead time for changes, MTTR, change failure rate. Research shows they correlate with organizational performance. Elite teams deploy on-demand with &lt;1hr lead time, &lt;1hr MTTR, and 0-15% change failure rate.</em></li>
                    <li><strong>How would you design a CI/CD pipeline for a microservices architecture?</strong> <em>Per-service pipelines with shared templates. Steps: lint, unit test, build container, push to registry, security scan, deploy to staging, integration tests, approval gate, canary deploy to production, monitoring. Use monorepo path-based triggers or polyrepo with service catalog.</em></li>
                    <li><strong>What is pipeline as code and why is it better than UI-configured pipelines?</strong> <em>Pipeline definitions stored in version control (Jenkinsfile, .github/workflows, .gitlab-ci.yml). Benefits: version history, peer review, reproducibility, disaster recovery, branch-specific pipelines. Every pipeline change is auditable through Git.</em></li>
                    <li><strong>How do you handle secrets in CI/CD pipelines?</strong> <em>Never hardcode secrets. Use CI platform secret management (GitHub Encrypted Secrets, GitLab CI Variables). For production: Vault, AWS Secrets Manager, sealed-secrets. Use OIDC federation to eliminate long-lived credentials. Rotate secrets regularly.</em></li>
                    <li><strong>What is shift-left testing?</strong> <em>Moving testing earlier in the development lifecycle. Run linting and unit tests on every commit (not just before release). Run security scans (SAST/DAST) in CI. Developer-owned testing, not QA-gated. Catches bugs when they are cheapest to fix.</em></li>
                    <li><strong>How do you manage database schema changes in CI/CD?</strong> <em>Use migration tools (Flyway, Liquibase, Alembic). Version-control migrations alongside code. Run migrations as a separate pipeline step before app deployment. Use backward-compatible changes (expand-contract pattern). Never drop columns immediately.</em></li>
                    <li><strong>Explain trunk-based development vs GitFlow.</strong> <em>Trunk-based: short-lived feature branches (hours/days), merge to main frequently, feature flags for incomplete work. GitFlow: long-lived branches (develop, release, hotfix), complex merging. Trunk-based is preferred for CI/CD - smaller changes, faster feedback.</em></li>
                    <li><strong>How do you handle flaky tests in CI?</strong> <em>Track flaky tests with automated detection. Quarantine flaky tests (run but do not block). Fix root causes: shared state, timing issues, external dependencies. Use test retries sparingly (masks real issues). Invest in deterministic test infrastructure.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🐳</span>
                <div className="note__content">
                  <strong>Containers & Kubernetes (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>What is the difference between a container and a VM?</strong> <em>VMs: full OS + hypervisor, strong isolation, heavy (GBs), slow startup (minutes). Containers: share host kernel, process-level isolation via namespaces/cgroups, lightweight (MBs), fast startup (seconds). Containers are more efficient but have a weaker security boundary.</em></li>
                    <li><strong>Explain Docker image layers and caching.</strong> <em>Each Dockerfile instruction creates a layer. Layers are cached and reused. If a layer changes, all subsequent layers are rebuilt. Optimization: put rarely-changing layers first (base image, deps), frequently-changing last (source code).</em></li>
                    <li><strong>What happens when you run kubectl apply?</strong> <em>kubectl sends the manifest to the API server. API server authenticates, authorizes (RBAC), validates, and stores in etcd. Controller manager detects the change and creates/updates resources. Scheduler assigns pods to nodes. kubelet starts the container.</em></li>
                    <li><strong>Explain the difference between a Deployment, StatefulSet, and DaemonSet.</strong> <em>Deployment: stateless apps, interchangeable pods, rolling updates. StatefulSet: stable pod names (pod-0, pod-1), ordered deployment, persistent volumes per pod - for databases. DaemonSet: one pod per node - for log collectors, monitoring agents.</em></li>
                    <li><strong>How does Kubernetes networking work?</strong> <em>Every pod gets its own IP (flat network). Pods communicate directly (no NAT). Services provide stable VIPs with label-based selection. kube-proxy handles service routing. CNI plugins (Calico, Cilium) implement the network. Ingress handles external L7 routing.</em></li>
                    <li><strong>What are liveness, readiness, and startup probes?</strong> <em>Liveness: is the container alive? If failed, kubelet restarts it. Readiness: can it serve traffic? If failed, removed from Service endpoints. Startup: has it started? Disables liveness/readiness during startup. Configure initial delays and thresholds carefully.</em></li>
                    <li><strong>How do you handle persistent storage in Kubernetes?</strong> <em>PersistentVolumes (PV) are cluster-level storage. PersistentVolumeClaims (PVC) request storage. StorageClasses define provisioners (EBS, GCE-PD). StatefulSets get volumeClaimTemplates for per-pod storage. Use CSI drivers for cloud-native storage.</em></li>
                    <li><strong>Explain Kubernetes RBAC.</strong> <em>Roles (namespace-scoped) and ClusterRoles define permissions (verbs on resources). RoleBindings bind roles to subjects (users, groups, service accounts). Follow least privilege. Use service accounts for pod-level permissions.</em></li>
                    <li><strong>What is a Kubernetes Operator?</strong> <em>Custom controller extending K8s API to manage complex stateful applications. Encodes operational knowledge (backup, failover) in code. Uses CRDs. Examples: Postgres Operator, Prometheus Operator, Strimzi (Kafka).</em></li>
                    <li><strong>How do you debug a CrashLoopBackOff pod?</strong> <em>1) kubectl describe pod (events, exit codes). 2) kubectl logs --previous (crash logs). 3) Check resource limits (OOMKilled). 4) Verify image tag. 5) Check config/secrets. 6) Run with sleep override. 7) Check probe config.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">📊</span>
                <div className="note__content">
                  <strong>Observability & Monitoring (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>What is the difference between monitoring and observability?</strong> <em>Monitoring: predefined checks for known failure modes (known-unknowns). Observability: ability to understand system state from external outputs (unknown-unknowns). Observability enables asking new questions without deploying new code.</em></li>
                    <li><strong>Explain the three pillars of observability.</strong> <em>Logs: timestamped discrete events (what happened). Metrics: numerical time-series (how much/how fast). Traces: request journey through distributed systems (where is the bottleneck). Use all three together. OpenTelemetry unifies instrumentation.</em></li>
                    <li><strong>What is OpenTelemetry and why does it matter?</strong> <em>CNCF project providing vendor-neutral APIs, SDKs, and tools for telemetry. Prevents vendor lock-in. Auto-instrumentation for popular frameworks. Single collector exports to multiple backends. Becoming the industry standard.</em></li>
                    <li><strong>How would you investigate a latency spike in a microservices architecture?</strong> <em>1) Check dashboards (which service?). 2) Examine traces for slow spans. 3) Check metrics: CPU, memory, connections. 4) Check recent deployments. 5) Check downstream deps. 6) Check traffic patterns. 7) Examine logs around the time window.</em></li>
                    <li><strong>Explain PromQL and write a query for P99 latency.</strong> <em>PromQL is Prometheus query language. P99: histogram_quantile(0.99, rate(http_request_duration_seconds_bucket[5m])). Rate calculates per-second increase. histogram_quantile estimates percentile from buckets.</em></li>
                    <li><strong>What are the Golden Signals and RED/USE methods?</strong> <em>Golden Signals: latency, traffic, errors, saturation. RED (services): Rate, Errors, Duration. USE (resources): Utilization, Saturation, Errors. RED for request-driven services, USE for infrastructure resources.</em></li>
                    <li><strong>How do you handle alert fatigue?</strong> <em>Only alert on actionable conditions. Every alert needs a runbook. Use severity levels. Aggregate related alerts. Route to right team. Review quarterly. Delete alerts never acted upon. Target under 2 pages per shift.</em></li>
                    <li><strong>What is structured logging and why is it important?</strong> <em>Logging in machine-parseable format (JSON) with consistent fields. Enables filtering, aggregation, correlation across services. Include trace_id to link logs to traces. Essential for log analysis at scale.</em></li>
                    <li><strong>Compare ELK stack vs Grafana LGTM stack.</strong> <em>ELK: Elasticsearch + Logstash + Kibana. Powerful full-text search but expensive. LGTM: Loki + Grafana + Tempo + Mimir. Loki is cheaper (label-based, no full-text index). Grafana unifies all signals.</em></li>
                    <li><strong>How do you implement distributed tracing in an existing system?</strong> <em>1) Add OpenTelemetry SDK. 2) Use auto-instrumentation. 3) Propagate context (W3C headers). 4) Deploy OTel Collector. 5) Export to Jaeger/Tempo. 6) Add custom spans. Start with critical paths.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">🎯</span>
                <div className="note__content">
                  <strong>SRE & Reliability (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain SLOs, SLIs, and SLAs with examples.</strong> <em>SLI: measured metric (99.2% requests under 200ms). SLO: target (99.9% availability over 30 days). SLA: contract with consequences (99.5% uptime or credits). SLI is what you measure, SLO is what you aim for, SLA is what you promise.</em></li>
                    <li><strong>What is an error budget and how do you use it?</strong> <em>Error budget = 1 - SLO (99.9% SLO = 0.1% = 43.2 min/month). When healthy: ship fast. When exhausted: freeze features, focus reliability. Creates shared incentive between velocity and reliability.</em></li>
                    <li><strong>How would you define an SLO for a payment processing service?</strong> <em>SLIs: availability, latency (P99 under 500ms), correctness (0 double charges). SLO: 99.99% availability. Error budget policy: SEV1 triggers feature freeze. Measure with synthetic probes + real user metrics.</em></li>
                    <li><strong>Explain toil and how SREs reduce it.</strong> <em>Toil: manual, repetitive, automatable operational work. Target under 50%. Reduce by: automating runbooks, self-healing, self-service platforms, eliminating unnecessary alerts. If you do it manually twice, automate it.</em></li>
                    <li><strong>What is a blameless postmortem and why is it important?</strong> <em>Document what happened, timeline, root cause, action items without blame. Assumes people made rational decisions. Builds psychological safety. Focus on improving the system, not punishing individuals.</em></li>
                    <li><strong>How do you handle a production outage step by step?</strong> <em>1) Acknowledge and triage. 2) Assemble incident team. 3) Mitigate first (rollback, scale, failover). 4) Communicate status. 5) Resolve root cause. 6) Write postmortem. 7) Track action items.</em></li>
                    <li><strong>What is chaos engineering and how do you implement it safely?</strong> <em>Deliberate fault injection to find weaknesses. Start with hypothesis, small blast radius, monitoring. Progress: dev, staging, production. Use Chaos Mesh or Litmus. Run game days. Always have a kill switch.</em></li>
                    <li><strong>How do you scale a service from 100 to 10,000 RPS?</strong> <em>1) Profile bottlenecks. 2) Horizontal scaling (HPA). 3) Caching (Redis, CDN). 4) DB optimization (replicas, pooling). 5) Async processing. 6) Load shedding, circuit breakers. 7) Consider sharding.</em></li>
                    <li><strong>What is capacity planning?</strong> <em>Forecasting resource needs based on growth and launches. Measure utilization, model growth, add headroom (20-30%), plan for peak (2-3x). Use historical data and load testing. Review quarterly.</em></li>
                    <li><strong>How do you balance reliability and feature velocity?</strong> <em>Error budgets: healthy = ship fast, exhausted = focus reliability. Canary deployments and feature flags reduce risk. Invest in automated testing. Build self-healing systems. Make reliability part of standard dev process.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">🏗️</span>
                <div className="note__content">
                  <strong>Infrastructure & Deployment (8 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare blue-green, canary, and rolling deployments.</strong> <em>Blue-green: two full environments, instant switch, 2x cost. Canary: gradual traffic shift with automated analysis. Rolling: replace pods one-by-one, default K8s strategy. Choose based on risk tolerance, rollback speed, and budget.</em></li>
                    <li><strong>What is GitOps and how does it differ from traditional CI/CD?</strong> <em>Git as single source of truth, pull-based reconciliation, continuous drift detection. Benefits: better security, full audit trail, instant rollback via git revert. Tools: ArgoCD, FluxCD.</em></li>
                    <li><strong>How do you manage Terraform state in a team?</strong> <em>Remote backend (S3 + DynamoDB locking). State locking prevents concurrent modifications. Separate state per environment. Never store in Git. Enable encryption. Run plan in CI, require approval for apply.</em></li>
                    <li><strong>What is immutable infrastructure?</strong> <em>Never update servers in-place. Build new images and replace instances. Benefits: reproducibility, no drift, easy rollback. Implemented with Packer for VMs or Docker for containers. "Cattle, not pets."</em></li>
                    <li><strong>How do you handle database migrations with zero downtime?</strong> <em>Expand-contract pattern: add new column, write to both, backfill, read from new, drop old. Never rename directly. Use Flyway/Alembic in CI. Backward-compatible changes only.</em></li>
                    <li><strong>What is a service mesh and when would you use one?</strong> <em>Sidecar proxies handling mTLS, routing, observability, retries. Istio, Linkerd, Cilium. Use for many services needing mTLS, traffic management. Avoid for simple architectures (adds complexity).</em></li>
                    <li><strong>How do you implement multi-region deployment?</strong> <em>Active-active or active-passive. Challenges: data replication, DNS routing, state sync. Use global LB. Test failover regularly. Consider data sovereignty.</em></li>
                    <li><strong>Explain least privilege in Kubernetes.</strong> <em>Per-pod RBAC with namespace-scoped roles. Network policies for pod-to-pod traffic. Non-root containers. PodSecurityAdmission. Audit with Falco.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🔐</span>
                <div className="note__content">
                  <strong>Security & Secrets (6 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>How do you implement secrets management in Kubernetes?</strong> <em>K8s Secrets are base64-encoded (not encrypted by default). Use External Secrets Operator to sync from Vault/AWS. Or Sealed Secrets for GitOps. Enable etcd encryption. Use dynamic credentials when possible.</em></li>
                    <li><strong>What is DevSecOps?</strong> <em>Security in every pipeline stage: pre-commit (gitleaks), build (SAST with Semgrep), container (Trivy), deploy (OPA/Kyverno), runtime (Falco). Shift left but also monitor right.</em></li>
                    <li><strong>How do you handle secret rotation without downtime?</strong> <em>Issue new alongside old. Update apps (rolling restart). Revoke old after all updated. Use Vault dynamic secrets. Mount as volumes (auto-updated) instead of env vars (require restart).</em></li>
                    <li><strong>What is supply chain security for containers?</strong> <em>Sign images with Cosign. Verify with admission controllers. Trusted registries. Scan for CVEs. Generate SBOMs. Pin image digests not tags.</em></li>
                    <li><strong>How do you implement network security in K8s?</strong> <em>Network Policies (default-deny). CNI supporting policies (Calico, Cilium). mTLS via service mesh. Namespace segregation. Egress policies. Monitor with Hubble.</em></li>
                    <li><strong>What is zero-trust networking?</strong> <em>Never trust, always verify. No implicit trust from network location. mTLS between all services. Identity-based access. Continuous verification. Implemented with service mesh, SPIFFE/SPIRE.</em></li>
                  </ol>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 15: REFERENCES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="references">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📖</span> References & Further Reading
              </h2>

              <h3>Foundational Books</h3>
              <ul>
                <li><strong>"The Phoenix Project"</strong> (Gene Kim, Kevin Behr, George Spafford) - A novel introducing DevOps principles through a fictional IT transformation. Introduces the Three Ways.</li>
                <li><strong>"The DevOps Handbook"</strong> (Gene Kim, Jez Humble, Patrick Debois, John Willis) - The comprehensive guide to implementing DevOps practices covering technical practices, architecture, and culture.</li>
                <li><strong>"Accelerate"</strong> (Nicole Forsgren, Jez Humble, Gene Kim) - The science behind DevOps, introducing DORA metrics and research linking DevOps practices to organizational performance.</li>
                <li><strong>"Site Reliability Engineering"</strong> (Betsy Beyer, Chris Jones, Jennifer Petoff, Niall Richard Murphy) - Google's SRE book covering SLOs, error budgets, toil, on-call, postmortems, and production best practices.</li>
                <li><strong>"The Site Reliability Workbook"</strong> (Betsy Beyer et al.) - Practical companion to the SRE book with hands-on examples.</li>
                <li><strong>"Continuous Delivery"</strong> (Jez Humble, David Farley) - The seminal book on CI/CD, deployment pipelines, and release engineering.</li>
                <li><strong>"Kubernetes in Action"</strong> (Marko Luksa) - Comprehensive guide to Kubernetes internals and practical usage.</li>
                <li><strong>"Infrastructure as Code"</strong> (Kief Morris) - Patterns and practices for managing infrastructure with automation tools.</li>
                <li><strong>"Observability Engineering"</strong> (Charity Majors, Liz Fong-Jones, George Miranda) - Modern approaches to understanding distributed systems through observability.</li>
                <li><strong>"Team Topologies"</strong> (Matthew Skelton, Manuel Pais) - Organizing teams for fast flow of change, including platform teams and stream-aligned teams.</li>
              </ul>

              <h3>Online Resources</h3>
              <ul>
                <li><strong>CNCF Landscape</strong> - Comprehensive map of cloud-native technologies including orchestration, observability, security, and more.</li>
                <li><strong>Google SRE Books (free online)</strong> - All three SRE books available at sre.google/books. Essential reading for reliability engineering.</li>
                <li><strong>DORA State of DevOps Report</strong> - Annual research report on DevOps practices and their impact on organizational performance.</li>
                <li><strong>Kubernetes Official Documentation</strong> - kubernetes.io/docs - The definitive reference for Kubernetes concepts, tutorials, and API reference.</li>
                <li><strong>The Twelve-Factor App</strong> - 12factor.net - Methodology for building software-as-a-service applications. Foundational for cloud-native development.</li>
                <li><strong>HashiCorp Learn</strong> - Tutorials for Terraform, Vault, Consul, and Nomad with hands-on labs.</li>
                <li><strong>Prometheus Documentation</strong> - prometheus.io/docs - PromQL reference, configuration, and best practices.</li>
                <li><strong>OpenTelemetry Documentation</strong> - opentelemetry.io/docs - Instrumentation guides and collector configuration.</li>
                <li><strong>ArgoCD Documentation</strong> - argo-cd.readthedocs.io - GitOps deployment patterns and best practices.</li>
                <li><strong>KillerCoda / Katacoda</strong> - Interactive Kubernetes and DevOps learning environments in the browser.</li>
              </ul>

              <h3>Tools & Frameworks Reference</h3>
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
                      <td><strong>CI/CD</strong></td>
                      <td>GitHub Actions, GitLab CI, Jenkins, CircleCI, Tekton, Buildkite, Drone</td>
                    </tr>
                    <tr>
                      <td><strong>Container Runtimes</strong></td>
                      <td>Docker, containerd, CRI-O, Podman, gVisor, Kata Containers</td>
                    </tr>
                    <tr>
                      <td><strong>Orchestration</strong></td>
                      <td>Kubernetes, Docker Swarm, AWS ECS/EKS, Google GKE, Azure AKS, Nomad</td>
                    </tr>
                    <tr>
                      <td><strong>GitOps</strong></td>
                      <td>ArgoCD, FluxCD, Rancher Fleet, Jenkins X</td>
                    </tr>
                    <tr>
                      <td><strong>IaC</strong></td>
                      <td>Terraform, OpenTofu, Pulumi, CloudFormation, Crossplane, Ansible</td>
                    </tr>
                    <tr>
                      <td><strong>Observability</strong></td>
                      <td>Prometheus, Grafana, Loki, Tempo, Jaeger, Datadog, New Relic, OpenTelemetry</td>
                    </tr>
                    <tr>
                      <td><strong>Secrets</strong></td>
                      <td>HashiCorp Vault, AWS Secrets Manager, Sealed Secrets, SOPS, External Secrets Operator</td>
                    </tr>
                    <tr>
                      <td><strong>Service Mesh</strong></td>
                      <td>Istio, Linkerd, Cilium Service Mesh, Consul Connect</td>
                    </tr>
                    <tr>
                      <td><strong>Security Scanning</strong></td>
                      <td>Trivy, Snyk, Checkov, Falco, Kyverno, OPA/Gatekeeper, Semgrep</td>
                    </tr>
                    <tr>
                      <td><strong>Chaos Engineering</strong></td>
                      <td>Chaos Mesh, Litmus Chaos, Gremlin, Chaos Monkey, Toxiproxy</td>
                    </tr>
                    <tr>
                      <td><strong>Internal Dev Platforms</strong></td>
                      <td>Backstage, Port, Kratix, Humanitec, Crossplane</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Understand the Fundamentals:</strong> Be able to explain CI/CD, containers, and Kubernetes from first principles. Draw architecture diagrams on a whiteboard.</li>
                    <li><strong>Know SRE Concepts Cold:</strong> SLOs, SLIs, error budgets, toil, blameless postmortems. These are asked at every senior engineering interview.</li>
                    <li><strong>Build Hands-On Experience:</strong> Set up a Kubernetes cluster (minikube or kind), deploy with ArgoCD, set up Prometheus and Grafana, write Terraform for a small project.</li>
                    <li><strong>Practice Incident Response:</strong> Walk through how you would handle a production outage. Be specific about tools, steps, and communication.</li>
                    <li><strong>Study Deployment Strategies:</strong> Understand trade-offs between blue-green, canary, and rolling. Be ready to design a deployment pipeline for a given scenario.</li>
                    <li><strong>Think About Security:</strong> Secrets management, RBAC, network policies, supply chain security. Security is increasingly important in DevOps interviews.</li>
                    <li><strong>Stay Current:</strong> Follow CNCF projects, read the DORA reports, understand platform engineering trends. The field evolves rapidly.</li>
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

export default DevOpsFundamentals;
