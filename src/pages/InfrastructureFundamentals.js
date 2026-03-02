import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'compute-fundamentals', label: 'Compute Fundamentals' },
  { id: 'storage-types', label: 'Storage Types' },
  { id: 'networking-fundamentals', label: 'Networking Fundamentals' },
  { id: 'dns-domain', label: 'DNS & Domain Management' },
  { id: 'load-balancers', label: 'Load Balancers' },
  { id: 'auto-scaling', label: 'Auto-Scaling' },
  { id: 'high-availability', label: 'High Availability & Fault Tolerance' },
  { id: 'disaster-recovery', label: 'Disaster Recovery' },
  { id: 'capacity-planning', label: 'Capacity Planning' },
  { id: 'infra-monitoring', label: 'Infrastructure Monitoring' },
  { id: 'cost-optimization', label: 'Cost Optimization' },
  { id: 'iac-patterns', label: 'IaC Patterns' },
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

/* ─── Three-Tier Architecture Diagram ─── */
function ThreeTierArchitectureDiagram() {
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
      <div className="diagram-container__title">3-Tier Architecture with Load Balancers</div>
      <svg viewBox="0 0 760 520" style={{ width: '100%', maxWidth: 760 }}>
        <defs>
          <marker id="three-tier-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Internet / Users */}
        <motion.rect {...blockStyle('users', 290, 10, 180, 40, '#64748b')}
          onMouseEnter={() => setHoveredBlock('users')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={380} y={35} textAnchor="middle" fill="#e2e8f0" fontSize={12} fontWeight={700}>Internet / Users</text>

        {/* Web Tier LB */}
        <motion.rect {...blockStyle('web-lb', 300, 80, 160, 36, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('web-lb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={380} y={103} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>ALB (Layer 7)</text>

        {/* Web Tier Label */}
        <rect {...blockStyle('web-label', 20, 135, 720, 30, '#1e3a5f')}
          onMouseEnter={() => setHoveredBlock('web-label')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={380} y={155} textAnchor="middle" fill="#93c5fd" fontSize={13} fontWeight={700}>WEB TIER (Presentation)</text>

        {/* Web Servers */}
        <motion.rect {...blockStyle('web1', 60, 180, 140, 45, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('web1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={130} y={200} textAnchor="middle" fill="#fff" fontSize={10}>Web Server 1</text>
        <text x={130} y={215} textAnchor="middle" fill="#dbeafe" fontSize={9}>Nginx / CDN</text>

        <motion.rect {...blockStyle('web2', 310, 180, 140, 45, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('web2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={380} y={200} textAnchor="middle" fill="#fff" fontSize={10}>Web Server 2</text>
        <text x={380} y={215} textAnchor="middle" fill="#dbeafe" fontSize={9}>Nginx / CDN</text>

        <motion.rect {...blockStyle('web3', 560, 180, 140, 45, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('web3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={630} y={200} textAnchor="middle" fill="#fff" fontSize={10}>Web Server 3</text>
        <text x={630} y={215} textAnchor="middle" fill="#dbeafe" fontSize={9}>Nginx / CDN</text>

        {/* App Tier LB */}
        <motion.rect {...blockStyle('app-lb', 300, 250, 160, 36, '#f59e0b')}
          onMouseEnter={() => setHoveredBlock('app-lb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={380} y={273} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>NLB (Layer 4)</text>

        {/* App Tier Label */}
        <rect {...blockStyle('app-label', 20, 305, 720, 30, '#2d1b69')}
          onMouseEnter={() => setHoveredBlock('app-label')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={380} y={325} textAnchor="middle" fill="#c4b5fd" fontSize={13} fontWeight={700}>APP TIER (Business Logic)</text>

        {/* App Servers */}
        <motion.rect {...blockStyle('app1', 60, 350, 140, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('app1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={130} y={370} textAnchor="middle" fill="#fff" fontSize={10}>App Server 1</text>
        <text x={130} y={385} textAnchor="middle" fill="#e2e8f0" fontSize={9}>API / Service</text>

        <motion.rect {...blockStyle('app2', 310, 350, 140, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('app2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={380} y={370} textAnchor="middle" fill="#fff" fontSize={10}>App Server 2</text>
        <text x={380} y={385} textAnchor="middle" fill="#e2e8f0" fontSize={9}>API / Service</text>

        <motion.rect {...blockStyle('app3', 560, 350, 140, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('app3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={630} y={370} textAnchor="middle" fill="#fff" fontSize={10}>App Server 3</text>
        <text x={630} y={385} textAnchor="middle" fill="#e2e8f0" fontSize={9}>API / Service</text>

        {/* Data Tier Label */}
        <rect {...blockStyle('data-label', 20, 420, 720, 30, '#14332b')}
          onMouseEnter={() => setHoveredBlock('data-label')} onMouseLeave={() => setHoveredBlock(null)} />
        <text x={380} y={440} textAnchor="middle" fill="#6ee7b7" fontSize={13} fontWeight={700}>DATA TIER (Persistence)</text>

        {/* Databases */}
        <motion.rect {...blockStyle('db-primary', 120, 465, 160, 45, '#10b981')}
          onMouseEnter={() => setHoveredBlock('db-primary')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={200} y={485} textAnchor="middle" fill="#fff" fontSize={10}>Primary DB (Write)</text>
        <text x={200} y={500} textAnchor="middle" fill="#d1fae5" fontSize={9}>RDS / Aurora</text>

        <motion.rect {...blockStyle('db-replica', 370, 465, 160, 45, '#10b981')}
          onMouseEnter={() => setHoveredBlock('db-replica')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={450} y={485} textAnchor="middle" fill="#fff" fontSize={10}>Read Replica</text>
        <text x={450} y={500} textAnchor="middle" fill="#d1fae5" fontSize={9}>RDS Replica</text>

        <motion.rect {...blockStyle('cache', 600, 465, 120, 45, '#06b6d4')}
          onMouseEnter={() => setHoveredBlock('cache')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.65 }} viewport={{ once: true }} />
        <text x={660} y={485} textAnchor="middle" fill="#fff" fontSize={10}>Cache</text>
        <text x={660} y={500} textAnchor="middle" fill="#e2e8f0" fontSize={9}>ElastiCache</text>

        {/* Arrows */}
        <line x1={380} y1={50} x2={380} y2={80} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#three-tier-arrow)" />
        <line x1={380} y1={116} x2={130} y2={180} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />
        <line x1={380} y1={116} x2={380} y2={180} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />
        <line x1={380} y1={116} x2={630} y2={180} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />

        <line x1={130} y1={225} x2={380} y2={250} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />
        <line x1={380} y1={225} x2={380} y2={250} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />
        <line x1={630} y1={225} x2={380} y2={250} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />

        <line x1={380} y1={286} x2={130} y2={350} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />
        <line x1={380} y1={286} x2={380} y2={350} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />
        <line x1={380} y1={286} x2={630} y2={350} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />

        <line x1={200} y1={395} x2={200} y2={465} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />
        <line x1={380} y1={395} x2={450} y2={465} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />
        <line x1={630} y1={395} x2={660} y2={465} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#three-tier-arrow)" />

        {/* Replication arrow */}
        <motion.path d="M 280 487 C 320 487, 340 487, 370 487"
          fill="none" stroke="#6ee7b7" strokeWidth={1.5} strokeDasharray="5 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.7 }} viewport={{ once: true }} />
        <text x={325} y={480} textAnchor="middle" fill="#6ee7b7" fontSize={8}>replication</text>
      </svg>
    </div>
  );
}

/* ─── HA Architecture with Failover Diagram ─── */
function HAArchitectureDiagram() {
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
      <div className="diagram-container__title">Multi-AZ High Availability Architecture with Failover</div>
      <svg viewBox="0 0 800 440" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="ha-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
          <marker id="ha-failover-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
          </marker>
        </defs>

        {/* Route 53 */}
        <motion.rect {...boxStyle('route53', '#f59e0b')} x={310} y={10} width={180} height={40}
          onMouseEnter={() => setHoveredBlock('route53')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={400} y={35} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Route 53 (DNS)</text>

        {/* Global Load Balancer */}
        <motion.rect {...boxStyle('glb', '#f59e0b')} x={310} y={70} width={180} height={36}
          onMouseEnter={() => setHoveredBlock('glb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={400} y={93} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Global Load Balancer</text>

        {/* AZ-1 Region */}
        <rect x={30} y={130} width={340} height={290} rx={10} fill="none" stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="6 4" />
        <text x={200} y={152} textAnchor="middle" fill="#3b82f6" fontSize={12} fontWeight={700}>Availability Zone 1 (Primary)</text>

        {/* AZ-2 Region */}
        <rect x={430} y={130} width={340} height={290} rx={10} fill="none" stroke="#8b5cf6" strokeWidth={1.5} strokeDasharray="6 4" />
        <text x={600} y={152} textAnchor="middle" fill="#8b5cf6" fontSize={12} fontWeight={700}>Availability Zone 2 (Standby)</text>

        {/* AZ1 Web */}
        <motion.rect {...boxStyle('az1-web', '#3b82f6')} x={60} y={170} width={130} height={40}
          onMouseEnter={() => setHoveredBlock('az1-web')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={125} y={195} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Web Servers</text>

        <motion.rect {...boxStyle('az1-app', '#3b82f6')} x={210} y={170} width={130} height={40}
          onMouseEnter={() => setHoveredBlock('az1-app')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={275} y={195} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>App Servers</text>

        {/* AZ1 DB */}
        <motion.rect {...boxStyle('az1-db', '#10b981')} x={100} y={240} width={200} height={45}
          onMouseEnter={() => setHoveredBlock('az1-db')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={200} y={260} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Primary Database</text>
        <text x={200} y={275} textAnchor="middle" fill="#d1fae5" fontSize={9}>Read / Write</text>

        {/* AZ1 Cache */}
        <motion.rect {...boxStyle('az1-cache', '#06b6d4')} x={100} y={310} width={200} height={40}
          onMouseEnter={() => setHoveredBlock('az1-cache')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={200} y={335} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Redis Primary</text>

        {/* AZ1 Health check */}
        <motion.rect {...boxStyle('az1-health', '#22c55e')} x={130} y={370} width={140} height={32}
          onMouseEnter={() => setHoveredBlock('az1-health')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={200} y={391} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>Health Check: HEALTHY</text>

        {/* AZ2 Web */}
        <motion.rect {...boxStyle('az2-web', '#8b5cf6')} x={460} y={170} width={130} height={40}
          onMouseEnter={() => setHoveredBlock('az2-web')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={525} y={195} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Web Servers</text>

        <motion.rect {...boxStyle('az2-app', '#8b5cf6')} x={610} y={170} width={130} height={40}
          onMouseEnter={() => setHoveredBlock('az2-app')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={675} y={195} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>App Servers</text>

        {/* AZ2 DB */}
        <motion.rect {...boxStyle('az2-db', '#10b981')} x={500} y={240} width={200} height={45}
          onMouseEnter={() => setHoveredBlock('az2-db')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={600} y={260} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Standby Database</text>
        <text x={600} y={275} textAnchor="middle" fill="#d1fae5" fontSize={9}>Sync Replication</text>

        {/* AZ2 Cache */}
        <motion.rect {...boxStyle('az2-cache', '#06b6d4')} x={500} y={310} width={200} height={40}
          onMouseEnter={() => setHoveredBlock('az2-cache')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={600} y={335} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Redis Replica</text>

        {/* AZ2 Health check */}
        <motion.rect {...boxStyle('az2-health', '#eab308')} x={530} y={370} width={140} height={32}
          onMouseEnter={() => setHoveredBlock('az2-health')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={600} y={391} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>Health Check: STANDBY</text>

        {/* Arrows from Route53 to GLB to AZs */}
        <line x1={400} y1={50} x2={400} y2={70} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#ha-arrow)" />
        <line x1={350} y1={106} x2={200} y2={130} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#ha-arrow)" />
        <line x1={450} y1={106} x2={600} y2={130} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#ha-arrow)" />

        {/* Replication arrows */}
        <motion.path d="M 300 262 C 400 262, 400 262, 500 262"
          fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="6 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.5 }} viewport={{ once: true }} />
        <text x={400} y={255} textAnchor="middle" fill="#10b981" fontSize={9} fontWeight={600}>Sync Replication</text>

        <motion.path d="M 300 330 C 400 330, 400 330, 500 330"
          fill="none" stroke="#06b6d4" strokeWidth={1.5} strokeDasharray="5 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.6 }} viewport={{ once: true }} />
        <text x={400} y={323} textAnchor="middle" fill="#06b6d4" fontSize={8}>Async Replication</text>

        {/* Failover arrow */}
        <motion.path d="M 370 395 C 400 420, 430 420, 530 395"
          fill="none" stroke="#ef4444" strokeWidth={2.5} strokeDasharray="8 4" markerEnd="url(#ha-failover-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.8 }} viewport={{ once: true }} />
        <text x={400} y={428} textAnchor="middle" fill="#ef4444" fontSize={10} fontWeight={700}>FAILOVER</text>
      </svg>
    </div>
  );
}

/* ─── Load Balancer Types Diagram ─── */
function LoadBalancerTypesDiagram() {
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
      <div className="diagram-container__title">Layer 4 vs Layer 7 Load Balancing</div>
      <svg viewBox="0 0 780 400" style={{ width: '100%', maxWidth: 780 }}>
        <defs>
          <marker id="lb-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Client */}
        <motion.rect {...blockStyle('client', 320, 10, 140, 40, '#64748b')}
          onMouseEnter={() => setHoveredBlock('client')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={390} y={35} textAnchor="middle" fill="#e2e8f0" fontSize={12} fontWeight={700}>Client Request</text>

        {/* L4 Side */}
        <rect x={20} y={80} width={340} height={300} rx={8} fill="none" stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="6 4" />
        <text x={190} y={100} textAnchor="middle" fill="#3b82f6" fontSize={13} fontWeight={700}>Layer 4 (NLB / Transport)</text>

        <motion.rect {...blockStyle('l4-lb', 80, 115, 220, 45, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('l4-lb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={190} y={135} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Network Load Balancer</text>
        <text x={190} y={150} textAnchor="middle" fill="#dbeafe" fontSize={9}>TCP/UDP, IP:Port routing</text>

        <text x={190} y={180} textAnchor="middle" fill="#94a3b8" fontSize={9}>Routes by: IP, Port, Protocol</text>
        <text x={190} y={194} textAnchor="middle" fill="#94a3b8" fontSize={9}>No content inspection</text>
        <text x={190} y={208} textAnchor="middle" fill="#94a3b8" fontSize={9}>Ultra-low latency (~100ns)</text>
        <text x={190} y={222} textAnchor="middle" fill="#94a3b8" fontSize={9}>Millions of RPS</text>

        <motion.rect {...blockStyle('l4-s1', 45, 245, 100, 36, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('l4-s1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={95} y={268} textAnchor="middle" fill="#fff" fontSize={10}>Server A</text>

        <motion.rect {...blockStyle('l4-s2', 155, 245, 100, 36, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('l4-s2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={205} y={268} textAnchor="middle" fill="#fff" fontSize={10}>Server B</text>

        <motion.rect {...blockStyle('l4-s3', 265, 245, 80, 36, '#3b82f6')}
          onMouseEnter={() => setHoveredBlock('l4-s3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={305} y={268} textAnchor="middle" fill="#fff" fontSize={10}>Server C</text>

        <text x={190} y={310} textAnchor="middle" fill="#10b981" fontSize={10} fontWeight={600}>Best For:</text>
        <text x={190} y={326} textAnchor="middle" fill="#94a3b8" fontSize={9}>TCP passthrough, gaming,</text>
        <text x={190} y={340} textAnchor="middle" fill="#94a3b8" fontSize={9}>IoT, static IP needs,</text>
        <text x={190} y={354} textAnchor="middle" fill="#94a3b8" fontSize={9}>extreme performance</text>

        {/* L7 Side */}
        <rect x={420} y={80} width={340} height={300} rx={8} fill="none" stroke="#8b5cf6" strokeWidth={1.5} strokeDasharray="6 4" />
        <text x={590} y={100} textAnchor="middle" fill="#8b5cf6" fontSize={13} fontWeight={700}>Layer 7 (ALB / Application)</text>

        <motion.rect {...blockStyle('l7-lb', 480, 115, 220, 45, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('l7-lb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={590} y={135} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Application Load Balancer</text>
        <text x={590} y={150} textAnchor="middle" fill="#e2e8f0" fontSize={9}>HTTP/HTTPS, content routing</text>

        <text x={590} y={180} textAnchor="middle" fill="#94a3b8" fontSize={9}>Routes by: URL path, host, headers</text>
        <text x={590} y={194} textAnchor="middle" fill="#94a3b8" fontSize={9}>Full content inspection + SSL termination</text>
        <text x={590} y={208} textAnchor="middle" fill="#94a3b8" fontSize={9}>Higher latency (~1ms)</text>
        <text x={590} y={222} textAnchor="middle" fill="#94a3b8" fontSize={9}>Path-based, host-based routing</text>

        <motion.rect {...blockStyle('l7-api', 440, 245, 90, 36, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('l7-api')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={485} y={260} textAnchor="middle" fill="#fff" fontSize={9}>/api/*</text>
        <text x={485} y={273} textAnchor="middle" fill="#e2e8f0" fontSize={8}>Backend</text>

        <motion.rect {...blockStyle('l7-web', 545, 245, 90, 36, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('l7-web')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={590} y={260} textAnchor="middle" fill="#fff" fontSize={9}>/web/*</text>
        <text x={590} y={273} textAnchor="middle" fill="#e2e8f0" fontSize={8}>Frontend</text>

        <motion.rect {...blockStyle('l7-ws', 650, 245, 90, 36, '#8b5cf6')}
          onMouseEnter={() => setHoveredBlock('l7-ws')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={695} y={260} textAnchor="middle" fill="#fff" fontSize={9}>/ws/*</text>
        <text x={695} y={273} textAnchor="middle" fill="#e2e8f0" fontSize={8}>WebSocket</text>

        <text x={590} y={310} textAnchor="middle" fill="#10b981" fontSize={10} fontWeight={600}>Best For:</text>
        <text x={590} y={326} textAnchor="middle" fill="#94a3b8" fontSize={9}>Microservices routing, A/B testing,</text>
        <text x={590} y={340} textAnchor="middle" fill="#94a3b8" fontSize={9}>SSL termination, WebSocket,</text>
        <text x={590} y={354} textAnchor="middle" fill="#94a3b8" fontSize={9}>HTTP/2, gRPC, content-based</text>

        {/* Arrows from client */}
        <line x1={350} y1={50} x2={190} y2={115} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#lb-arrow)" />
        <line x1={430} y1={50} x2={590} y2={115} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#lb-arrow)" />

        {/* L4 Arrows to servers */}
        <line x1={150} y1={160} x2={95} y2={245} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#lb-arrow)" />
        <line x1={190} y1={160} x2={205} y2={245} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#lb-arrow)" />
        <line x1={230} y1={160} x2={305} y2={245} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#lb-arrow)" />

        {/* L7 Arrows to servers */}
        <line x1={550} y1={160} x2={485} y2={245} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#lb-arrow)" />
        <line x1={590} y1={160} x2={590} y2={245} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#lb-arrow)" />
        <line x1={630} y1={160} x2={695} y2={245} stroke="#94a3b8" strokeWidth={1} markerEnd="url(#lb-arrow)" />
      </svg>
    </div>
  );
}

/* ─── DR Strategies Diagram ─── */
function DRStrategiesDiagram() {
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
      <div className="diagram-container__title">Disaster Recovery Strategies - Cost vs Recovery Time</div>
      <svg viewBox="0 0 800 420" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="dr-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Axis labels */}
        <text x={400} y={20} textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight={600}>DR Strategy Comparison (Left = Cheapest/Slowest, Right = Costliest/Fastest)</text>

        {/* Arrow base */}
        <line x1={30} y1={395} x2={770} y2={395} stroke="#64748b" strokeWidth={2} markerEnd="url(#dr-arrow)" />
        <text x={100} y={415} textAnchor="middle" fill="#64748b" fontSize={10}>Lower Cost</text>
        <text x={700} y={415} textAnchor="middle" fill="#64748b" fontSize={10}>Higher Cost</text>
        <text x={400} y={415} textAnchor="middle" fill="#94a3b8" fontSize={9}>{'Increasing cost and decreasing RTO ---->'}</text>

        {/* Backup & Restore */}
        <motion.rect {...boxStyle('backup', '#64748b')} x={40} y={50} width={160} height={320}
          onMouseEnter={() => setHoveredBlock('backup')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0, duration: 0.5 }} viewport={{ once: true }} />
        <text x={120} y={80} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Backup &</text>
        <text x={120} y={96} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Restore</text>
        <text x={120} y={125} textAnchor="middle" fill="#e2e8f0" fontSize={9}>RPO: Hours</text>
        <text x={120} y={140} textAnchor="middle" fill="#e2e8f0" fontSize={9}>RTO: 24+ Hours</text>
        <text x={120} y={160} textAnchor="middle" fill="#cbd5e1" fontSize={8}>Data backed up</text>
        <text x={120} y={174} textAnchor="middle" fill="#cbd5e1" fontSize={8}>to another region.</text>
        <text x={120} y={188} textAnchor="middle" fill="#cbd5e1" fontSize={8}>Restore manually</text>
        <text x={120} y={202} textAnchor="middle" fill="#cbd5e1" fontSize={8}>when disaster hits.</text>
        <text x={120} y={230} textAnchor="middle" fill="#94a3b8" fontSize={9}>$ Lowest cost</text>

        {/* Pilot Light */}
        <motion.rect {...boxStyle('pilot', '#3b82f6')} x={230} y={100} width={160} height={270}
          onMouseEnter={() => setHoveredBlock('pilot')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.5 }} viewport={{ once: true }} />
        <text x={310} y={128} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Pilot Light</text>
        <text x={310} y={155} textAnchor="middle" fill="#e2e8f0" fontSize={9}>RPO: Minutes</text>
        <text x={310} y={170} textAnchor="middle" fill="#e2e8f0" fontSize={9}>RTO: 1-4 Hours</text>
        <text x={310} y={195} textAnchor="middle" fill="#cbd5e1" fontSize={8}>Core infra running</text>
        <text x={310} y={209} textAnchor="middle" fill="#cbd5e1" fontSize={8}>(DB replication).</text>
        <text x={310} y={223} textAnchor="middle" fill="#cbd5e1" fontSize={8}>Scale up compute</text>
        <text x={310} y={237} textAnchor="middle" fill="#cbd5e1" fontSize={8}>on failover trigger.</text>
        <text x={310} y={265} textAnchor="middle" fill="#94a3b8" fontSize={9}>$$ Low cost</text>

        {/* Warm Standby */}
        <motion.rect {...boxStyle('warm', '#f59e0b')} x={420} y={150} width={160} height={220}
          onMouseEnter={() => setHoveredBlock('warm')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }} viewport={{ once: true }} />
        <text x={500} y={175} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Warm Standby</text>
        <text x={500} y={200} textAnchor="middle" fill="#e2e8f0" fontSize={9}>RPO: Seconds</text>
        <text x={500} y={215} textAnchor="middle" fill="#e2e8f0" fontSize={9}>RTO: Minutes</text>
        <text x={500} y={240} textAnchor="middle" fill="#cbd5e1" fontSize={8}>Scaled-down copy</text>
        <text x={500} y={254} textAnchor="middle" fill="#cbd5e1" fontSize={8}>of full production.</text>
        <text x={500} y={268} textAnchor="middle" fill="#cbd5e1" fontSize={8}>Quick scale-up on</text>
        <text x={500} y={282} textAnchor="middle" fill="#cbd5e1" fontSize={8}>failover event.</text>
        <text x={500} y={310} textAnchor="middle" fill="#94a3b8" fontSize={9}>$$$ Medium cost</text>

        {/* Multi-Site Active-Active */}
        <motion.rect {...boxStyle('multi', '#ef4444')} x={610} y={200} width={160} height={170}
          onMouseEnter={() => setHoveredBlock('multi')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.5 }} viewport={{ once: true }} />
        <text x={690} y={225} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Multi-Site</text>
        <text x={690} y={241} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Active-Active</text>
        <text x={690} y={265} textAnchor="middle" fill="#e2e8f0" fontSize={9}>RPO: Near-zero</text>
        <text x={690} y={280} textAnchor="middle" fill="#e2e8f0" fontSize={9}>RTO: Near-zero</text>
        <text x={690} y={305} textAnchor="middle" fill="#cbd5e1" fontSize={8}>Full production in</text>
        <text x={690} y={319} textAnchor="middle" fill="#cbd5e1" fontSize={8}>multiple regions.</text>
        <text x={690} y={333} textAnchor="middle" fill="#cbd5e1" fontSize={8}>Traffic served from</text>
        <text x={690} y={347} textAnchor="middle" fill="#cbd5e1" fontSize={8}>all sites at once.</text>
        <text x={690} y={370} textAnchor="middle" fill="#94a3b8" fontSize={9}>$$$$ Highest cost</text>
      </svg>
    </div>
  );
}

/* ==========================================================================
   MAIN COMPONENT
   ========================================================================== */
function InfrastructureFundamentals() {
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
            <h1 className="problem-detail__title">Infrastructure & IaC Fundamentals</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 85 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Amazon, Meta, Microsoft, Netflix</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">Infrastructure</span>
              <span className="tag tag--distributed">Cloud Computing</span>
              <span className="tag tag--cloud">IaC</span>
              <span className="tag tag--scalability">High Availability</span>
              <span className="tag tag--api">Networking</span>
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
                <div className="summary-box__title">Infrastructure & IaC Fundamentals at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      Comprehensive guide covering cloud infrastructure components -- compute, storage, networking, DNS, load balancing, auto-scaling, high availability, disaster recovery, monitoring, cost optimization, and Infrastructure as Code (IaC) -- essential knowledge for platform engineering, DevOps, and SRE roles at top tech companies.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      Modern software engineering demands deep understanding of the infrastructure layer. Whether you are designing systems that serve millions of users, managing costs at scale, or building resilient architectures that survive regional outages, mastery of infrastructure fundamentals is non-negotiable. Infrastructure interviews test both breadth (can you reason across the full stack?) and depth (can you design a multi-region failover strategy?).
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">
                      Millions of requests per second, petabytes of storage, sub-millisecond latency requirements, 99.999% availability SLAs, multi-region deployments spanning 5+ continents, infrastructure bills exceeding $10M/month, thousands of microservices managed via IaC.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      VPCs, CIDR blocks, subnets, security groups, NACLs, Route 53, ALB/NLB, auto-scaling groups, multi-AZ, multi-region, RPO/RTO, pilot light, warm standby, active-active, Terraform modules, state management, drift detection, FinOps, golden signals, capacity planning.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide is organized from foundational infrastructure concepts through advanced IaC patterns. Each section includes theory, real-world examples, code snippets, comparison tables, and interview-style questions. Use the table of contents to jump to areas where you need the most preparation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: COMPUTE FUNDAMENTALS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="compute-fundamentals">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🖥️</span> Compute Fundamentals
              </h2>

              <p>
                Compute is the processing power that runs your applications. Understanding the spectrum of compute options -- from bare metal to serverless -- is essential for making the right architectural trade-offs in terms of cost, performance, operational overhead, and scalability.
              </p>

              <h3>Compute Type Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Description</th>
                      <th>Boot Time</th>
                      <th>Isolation</th>
                      <th>Use Cases</th>
                      <th>Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Bare Metal</strong></td>
                      <td>Physical server with no virtualization layer</td>
                      <td>Minutes-Hours</td>
                      <td>Full hardware</td>
                      <td>HPC, license-bound software, real-time systems, regulatory requirements</td>
                      <td>AWS i3.metal, Azure BareMetal, GCP Sole-tenant</td>
                    </tr>
                    <tr>
                      <td><strong>Virtual Machines</strong></td>
                      <td>Hypervisor-based virtualization of hardware</td>
                      <td>Seconds-Minutes</td>
                      <td>Strong (hypervisor)</td>
                      <td>General workloads, legacy apps, OS-level customization, stateful services</td>
                      <td>EC2, Azure VMs, GCE, VMware</td>
                    </tr>
                    <tr>
                      <td><strong>Containers</strong></td>
                      <td>OS-level virtualization sharing host kernel</td>
                      <td>Sub-second</td>
                      <td>Process-level (namespaces, cgroups)</td>
                      <td>Microservices, CI/CD, batch jobs, 12-factor apps</td>
                      <td>Docker, ECS, EKS, GKE, AKS</td>
                    </tr>
                    <tr>
                      <td><strong>Serverless</strong></td>
                      <td>Event-driven, pay-per-invocation, fully managed</td>
                      <td>Cold start: 100ms-10s</td>
                      <td>Function-level (microVM)</td>
                      <td>Event processing, APIs, scheduled tasks, low/variable traffic</td>
                      <td>Lambda, Cloud Functions, Azure Functions</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Relative Monthly Cost Comparison (Normalized)</h3>
              <BarChart
                title="Estimated Monthly Cost for Equivalent Compute (relative units)"
                data={[
                  { label: 'Bare Metal', value: 1200, color: '#64748b' },
                  { label: 'Reserved VM (1yr)', value: 450, color: '#3b82f6' },
                  { label: 'On-Demand VM', value: 750, color: '#8b5cf6' },
                  { label: 'Containers (EKS)', value: 350, color: '#06b6d4' },
                  { label: 'Serverless (low)', value: 50, color: '#10b981' },
                  { label: 'Serverless (high)', value: 900, color: '#f59e0b' },
                ]}
                maxValue={1200}
                unit="$"
              />

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When asked &quot;which compute type would you choose?&quot;, always start with the workload characteristics: Is it stateless or stateful? What is the traffic pattern (steady, spiky, unpredictable)? What are the latency requirements? What is the team&apos;s operational maturity? Serverless is not always cheapest at scale, and containers are not always the best choice for everything.
                </div>
              </div>

              <h3>When to Use Each Compute Type</h3>
              <ul>
                <li><strong>Bare Metal:</strong> When you need direct hardware access (GPU passthrough, custom firmware), regulatory requirements mandate physical isolation, or you have license-bound software that cannot run on shared infrastructure.</li>
                <li><strong>Virtual Machines:</strong> When you need OS-level control, running legacy monolithic applications, need strong security isolation between tenants, or need persistent storage and long-running processes.</li>
                <li><strong>Containers:</strong> When running microservices architectures, need fast scaling and deployment, want environment consistency (dev/staging/prod), and have a team comfortable with container orchestration (Kubernetes).</li>
                <li><strong>Serverless:</strong> When workloads are event-driven and bursty, want zero operational overhead, need automatic scaling to zero, and can tolerate cold start latency. Watch out for vendor lock-in and cost at high volume.</li>
              </ul>

              <div className="code-block">
{`# Terraform: Provisioning different compute types

# --- EC2 Instance (VM) ---
resource "aws_instance" "app_server" {
  ami           = "ami-0abcdef1234567890"
  instance_type = "m6i.xlarge"
  subnet_id     = aws_subnet.private.id

  vpc_security_group_ids = [aws_security_group.app.id]

  root_block_device {
    volume_size = 50
    volume_type = "gp3"
    encrypted   = true
  }

  tags = {
    Name        = "app-server-01"
    Environment = "production"
  }
}

# --- ECS Fargate (Serverless Containers) ---
resource "aws_ecs_service" "api" {
  name            = "api-service"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.api.arn
  desired_count   = 3
  launch_type     = "FARGATE"

  network_configuration {
    subnets         = aws_subnet.private[*].id
    security_groups = [aws_security_group.ecs.id]
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.api.arn
    container_name   = "api"
    container_port   = 8080
  }
}

# --- Lambda (Serverless Function) ---
resource "aws_lambda_function" "processor" {
  function_name = "event-processor"
  runtime       = "python3.12"
  handler       = "main.handler"
  memory_size   = 256
  timeout       = 30

  filename         = "lambda.zip"
  source_code_hash = filebase64sha256("lambda.zip")

  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.events.name
    }
  }
}`}
              </div>

              <h3>Container Orchestration: Kubernetes Key Concepts</h3>
              <ul>
                <li><strong>Pod:</strong> Smallest deployable unit. One or more containers sharing network namespace and storage volumes.</li>
                <li><strong>Deployment:</strong> Manages ReplicaSets and rolling updates. Declares desired state (replicas, image version).</li>
                <li><strong>Service:</strong> Stable network endpoint for a set of pods. Types: ClusterIP (internal), NodePort, LoadBalancer, ExternalName.</li>
                <li><strong>Ingress:</strong> L7 HTTP routing rules. Maps external URLs to internal services. Supports path-based and host-based routing.</li>
                <li><strong>ConfigMap / Secret:</strong> Decouple configuration and secrets from container images. Mounted as volumes or environment variables.</li>
                <li><strong>HPA (Horizontal Pod Autoscaler):</strong> Automatically scales pods based on CPU, memory, or custom metrics.</li>
                <li><strong>StatefulSet:</strong> For stateful applications. Provides stable network identity, ordered deployment/scaling, and persistent storage.</li>
                <li><strong>DaemonSet:</strong> Runs one pod per node. Used for log collectors, monitoring agents, network plugins.</li>
              </ul>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: STORAGE TYPES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="storage-types">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">💾</span> Storage Types
              </h2>

              <p>
                Cloud storage comes in three fundamental types, each optimized for different access patterns, performance requirements, and cost profiles. Choosing the right storage type is critical for both performance and cost optimization.
              </p>

              <h3>Storage Type Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Access Pattern</th>
                      <th>Performance</th>
                      <th>Max Size</th>
                      <th>Use Cases</th>
                      <th>AWS Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Block Storage</strong></td>
                      <td>Random read/write at block level</td>
                      <td>Highest IOPS (up to 256K), lowest latency (&lt;1ms)</td>
                      <td>64 TiB per volume</td>
                      <td>Databases, boot volumes, transactional workloads</td>
                      <td>EBS (gp3, io2, st1)</td>
                    </tr>
                    <tr>
                      <td><strong>File Storage</strong></td>
                      <td>Shared file system (NFS/SMB)</td>
                      <td>Moderate IOPS, shared access</td>
                      <td>Petabytes</td>
                      <td>Shared content, CMS, home directories, ML training data</td>
                      <td>EFS, FSx (Lustre, Windows)</td>
                    </tr>
                    <tr>
                      <td><strong>Object Storage</strong></td>
                      <td>HTTP PUT/GET of whole objects</td>
                      <td>High throughput, higher latency (50-100ms)</td>
                      <td>Unlimited</td>
                      <td>Static assets, backups, data lakes, media, logs</td>
                      <td>S3 (Standard, IA, Glacier)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Storage Performance Comparison (IOPS)</h3>
              <BarChart
                title="Maximum IOPS by Storage Type"
                data={[
                  { label: 'EBS io2 Block Express', value: 256000, color: '#ef4444' },
                  { label: 'EBS gp3', value: 16000, color: '#3b82f6' },
                  { label: 'EBS st1 (HDD)', value: 500, color: '#64748b' },
                  { label: 'EFS (Bursting)', value: 35000, color: '#10b981' },
                  { label: 'FSx Lustre', value: 200000, color: '#f59e0b' },
                  { label: 'S3 (per prefix)', value: 5500, color: '#8b5cf6' },
                ]}
                maxValue={256000}
                unit=" IOPS"
              />

              <h3>Block Storage Deep Dive (EBS)</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Volume Type</th>
                      <th>Technology</th>
                      <th>IOPS</th>
                      <th>Throughput</th>
                      <th>Cost Model</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>gp3</strong></td>
                      <td>SSD</td>
                      <td>3,000 baseline, up to 16,000</td>
                      <td>125 MiB/s baseline, up to 1,000 MiB/s</td>
                      <td>Per GB + provisioned IOPS/throughput</td>
                      <td>General purpose, most workloads</td>
                    </tr>
                    <tr>
                      <td><strong>io2 Block Express</strong></td>
                      <td>SSD</td>
                      <td>Up to 256,000</td>
                      <td>Up to 4,000 MiB/s</td>
                      <td>Per GB + per provisioned IOPS</td>
                      <td>Critical databases, latency-sensitive</td>
                    </tr>
                    <tr>
                      <td><strong>st1</strong></td>
                      <td>HDD</td>
                      <td>500</td>
                      <td>Up to 500 MiB/s</td>
                      <td>Per GB</td>
                      <td>Big data, log processing, sequential</td>
                    </tr>
                    <tr>
                      <td><strong>sc1</strong></td>
                      <td>HDD</td>
                      <td>250</td>
                      <td>Up to 250 MiB/s</td>
                      <td>Per GB (cheapest)</td>
                      <td>Cold data, infrequent access</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Object Storage Tiers (S3)</h3>
              <ul>
                <li><strong>S3 Standard:</strong> Frequently accessed data. 99.999999999% (11 9s) durability. 3+ AZ replication. First-byte latency in milliseconds.</li>
                <li><strong>S3 Intelligent-Tiering:</strong> Automatically moves objects between tiers based on access patterns. Small monthly monitoring fee per object. Best when access patterns are unpredictable.</li>
                <li><strong>S3 Standard-IA:</strong> Infrequent access (once per month). Lower storage cost, higher retrieval cost. Minimum 128KB object charge, 30-day minimum.</li>
                <li><strong>S3 Glacier Instant:</strong> Archive with millisecond retrieval. ~68% cheaper than Standard. For rarely accessed data needing immediate access.</li>
                <li><strong>S3 Glacier Flexible:</strong> Archive with retrieval in minutes to hours. 3 retrieval speeds: Expedited (1-5 min), Standard (3-5 hrs), Bulk (5-12 hrs).</li>
                <li><strong>S3 Glacier Deep Archive:</strong> Cheapest storage. Retrieval in 12-48 hours. For compliance data, long-term backups. ~95% cheaper than Standard.</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Common Pitfall:</strong> S3 charges for requests, not just storage. A workload that makes millions of small GET requests can be more expensive than storing the same data on EBS. Always model your cost based on access patterns, not just data volume. Use S3 Lifecycle policies to automatically transition objects to cheaper tiers.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: NETWORKING FUNDAMENTALS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="networking-fundamentals">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🌐</span> Networking Fundamentals
              </h2>

              <p>
                Cloud networking is the backbone of every infrastructure deployment. Understanding VPCs, subnets, CIDR notation, routing, NAT gateways, and security groups is essential for designing secure, scalable, and performant architectures.
              </p>

              <h3>VPC Architecture</h3>
              <p>
                A <strong>Virtual Private Cloud (VPC)</strong> is a logically isolated section of the cloud where you can launch resources in a virtual network you define. It provides complete control over IP addressing, subnets, routing tables, and network gateways.
              </p>

              <h3>CIDR Notation</h3>
              <p>
                CIDR (Classless Inter-Domain Routing) notation specifies IP address ranges. The format is <code>IP/prefix-length</code> where the prefix length indicates how many bits are fixed in the network address.
              </p>

              <div className="code-block">
{`# CIDR Notation Examples
# /16 = 65,536 IPs (large VPC)
10.0.0.0/16    -> 10.0.0.0 - 10.0.255.255

# /24 = 256 IPs (typical subnet)
10.0.1.0/24    -> 10.0.1.0 - 10.0.1.255

# /28 = 16 IPs (small subnet)
10.0.1.0/28    -> 10.0.1.0 - 10.0.1.15

# AWS reserves 5 IPs per subnet:
#   .0 = Network address
#   .1 = VPC router
#   .2 = DNS server
#   .3 = Reserved for future use
#   .255 = Broadcast (not supported but reserved)
# So a /24 subnet has 251 usable IPs, not 256.

# VPC Design Best Practice:
# VPC:       10.0.0.0/16   (65,536 IPs)
# Public-A:  10.0.1.0/24   (251 usable) -> AZ-a
# Public-B:  10.0.2.0/24   (251 usable) -> AZ-b
# Private-A: 10.0.10.0/24  (251 usable) -> AZ-a
# Private-B: 10.0.20.0/24  (251 usable) -> AZ-b
# DB-A:      10.0.100.0/24 (251 usable) -> AZ-a
# DB-B:      10.0.200.0/24 (251 usable) -> AZ-b`}
              </div>

              <h3>Subnet Types</h3>
              <ul>
                <li><strong>Public Subnet:</strong> Has a route to an Internet Gateway (IGW). Resources can have public IPs and be directly reachable from the internet. Use for: load balancers, bastion hosts, NAT gateways.</li>
                <li><strong>Private Subnet:</strong> No direct route to IGW. Resources reach the internet only through a NAT Gateway in a public subnet. Use for: application servers, databases, internal services.</li>
                <li><strong>Isolated Subnet:</strong> No route to the internet at all. Use for: sensitive data processing, databases with no external access requirements. Access via VPC endpoints or Transit Gateway.</li>
              </ul>

              <h3>Security Layers</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Security Group (SG)</th>
                      <th>Network ACL (NACL)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Level</strong></td>
                      <td>Instance / ENI level</td>
                      <td>Subnet level</td>
                    </tr>
                    <tr>
                      <td><strong>State</strong></td>
                      <td>Stateful (return traffic auto-allowed)</td>
                      <td>Stateless (must explicitly allow return)</td>
                    </tr>
                    <tr>
                      <td><strong>Rules</strong></td>
                      <td>Allow rules only (implicit deny)</td>
                      <td>Allow and Deny rules</td>
                    </tr>
                    <tr>
                      <td><strong>Evaluation</strong></td>
                      <td>All rules evaluated before decision</td>
                      <td>Rules evaluated in order (first match wins)</td>
                    </tr>
                    <tr>
                      <td><strong>Scope</strong></td>
                      <td>Can reference other SGs</td>
                      <td>CIDR ranges only</td>
                    </tr>
                    <tr>
                      <td><strong>Default</strong></td>
                      <td>Deny all inbound, allow all outbound</td>
                      <td>Allow all inbound and outbound</td>
                    </tr>
                    <tr>
                      <td><strong>Best For</strong></td>
                      <td>Fine-grained instance-level control</td>
                      <td>Broad subnet-level blocking (e.g., block IP ranges)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>VPC Connectivity Options</h3>
              <ul>
                <li><strong>VPC Peering:</strong> 1-to-1 connection between two VPCs. No transitive routing. Good for simple architectures with few VPCs.</li>
                <li><strong>Transit Gateway:</strong> Hub-and-spoke model connecting many VPCs and on-premises networks. Supports transitive routing. Required for large-scale multi-VPC architectures.</li>
                <li><strong>VPN (Site-to-Site):</strong> Encrypted IPsec tunnel over public internet to on-premises network. Lower cost, higher latency. Good for hybrid cloud with moderate bandwidth needs.</li>
                <li><strong>Direct Connect:</strong> Dedicated physical connection to AWS. Consistent latency, higher bandwidth (up to 100 Gbps), does not traverse public internet. Higher cost, weeks to provision.</li>
                <li><strong>PrivateLink / VPC Endpoints:</strong> Private connectivity to AWS services or your own services without traversing the internet. Interface endpoints (ENI-based) and gateway endpoints (S3, DynamoDB).</li>
              </ul>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Key Design Principle:</strong> Always place databases and application servers in private subnets. Only load balancers and bastion hosts should be in public subnets. Use VPC endpoints for AWS service access to avoid NAT Gateway data transfer costs (which can be substantial at scale).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: DNS & DOMAIN MANAGEMENT
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="dns-domain">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔗</span> DNS & Domain Management
              </h2>

              <p>
                DNS (Domain Name System) is the internet&apos;s phone book, translating human-readable domain names into IP addresses. Understanding DNS is critical for load balancing, high availability, disaster recovery, and security.
              </p>

              <h3>DNS Record Types</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Record Type</th>
                      <th>Purpose</th>
                      <th>Example</th>
                      <th>TTL Guidance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>A</strong></td>
                      <td>Maps domain to IPv4 address</td>
                      <td>{'example.com -> 192.168.1.1'}</td>
                      <td>300-3600s for dynamic, 86400s for static</td>
                    </tr>
                    <tr>
                      <td><strong>AAAA</strong></td>
                      <td>Maps domain to IPv6 address</td>
                      <td>{'example.com -> 2001:db8::1'}</td>
                      <td>Same as A records</td>
                    </tr>
                    <tr>
                      <td><strong>CNAME</strong></td>
                      <td>Alias to another domain name</td>
                      <td>{'www.example.com -> example.com'}</td>
                      <td>3600s (cannot be at zone apex)</td>
                    </tr>
                    <tr>
                      <td><strong>ALIAS / ANAME</strong></td>
                      <td>Like CNAME but at zone apex</td>
                      <td>{'example.com -> d123.cloudfront.net'}</td>
                      <td>Auto-resolved, provider-specific</td>
                    </tr>
                    <tr>
                      <td><strong>MX</strong></td>
                      <td>Mail server routing with priority</td>
                      <td>10 mail.example.com</td>
                      <td>3600s</td>
                    </tr>
                    <tr>
                      <td><strong>TXT</strong></td>
                      <td>Arbitrary text (SPF, DKIM, verification)</td>
                      <td>{'v=spf1 include:_spf.google.com ~all'}</td>
                      <td>3600s</td>
                    </tr>
                    <tr>
                      <td><strong>NS</strong></td>
                      <td>Delegates to authoritative nameserver</td>
                      <td>ns1.awsdns-01.net</td>
                      <td>86400s (rarely changes)</td>
                    </tr>
                    <tr>
                      <td><strong>SRV</strong></td>
                      <td>Service locator (host, port, priority, weight)</td>
                      <td>_sip._tcp.example.com</td>
                      <td>300-3600s</td>
                    </tr>
                    <tr>
                      <td><strong>CAA</strong></td>
                      <td>Certificate Authority Authorization</td>
                      <td>{'0 issue "letsencrypt.org"'}</td>
                      <td>3600s</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>DNS Resolution Flow</h3>
              <ol>
                <li>Client queries local DNS resolver (ISP or configured like 8.8.8.8)</li>
                <li>Resolver checks cache; if miss, queries root nameserver (.)</li>
                <li>Root NS responds with TLD nameserver (.com, .net, .org)</li>
                <li>TLD NS responds with authoritative nameserver for the domain</li>
                <li>Authoritative NS returns the IP address (A/AAAA record)</li>
                <li>Resolver caches the response (for TTL duration) and returns to client</li>
              </ol>

              <h3>Route 53 Routing Policies</h3>
              <ul>
                <li><strong>Simple:</strong> Single resource, no health checks. Basic DNS resolution.</li>
                <li><strong>Weighted:</strong> Distribute traffic by weight (e.g., 90/10 split for canary deployments).</li>
                <li><strong>Latency-based:</strong> Route to the region with lowest latency for the user. Requires resources in multiple regions.</li>
                <li><strong>Geolocation:</strong> Route based on user&apos;s geographic location. Good for compliance (data sovereignty) or localized content.</li>
                <li><strong>Geoproximity:</strong> Route based on geographic distance with optional bias to shift traffic between regions.</li>
                <li><strong>Failover:</strong> Active-passive. Health checks determine primary/secondary. Automatic failover when primary is unhealthy.</li>
                <li><strong>Multivalue Answer:</strong> Returns multiple healthy IPs. Client-side load balancing with health checks.</li>
              </ul>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> DNS TTL is a critical trade-off. Low TTL (30-60s) enables fast failover but increases DNS query volume and cost. High TTL (3600s+) reduces load but slows failover. Before a planned migration, lower TTL in advance (24-48 hours before) so caches expire, then perform the switch.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: LOAD BALANCERS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="load-balancers">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚖️</span> Load Balancers
              </h2>

              <p>
                Load balancers distribute incoming traffic across multiple targets to ensure no single server is overwhelmed. They are fundamental to building scalable, highly available systems. Understanding the differences between L4 and L7 load balancers is a must-know for infrastructure interviews.
              </p>

              <LoadBalancerTypesDiagram />

              <h3>Load Balancer Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>ALB (Application)</th>
                      <th>NLB (Network)</th>
                      <th>CLB (Classic)</th>
                      <th>GWLB (Gateway)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>OSI Layer</strong></td>
                      <td>Layer 7 (HTTP/HTTPS)</td>
                      <td>Layer 4 (TCP/UDP)</td>
                      <td>Layer 4 + 7</td>
                      <td>Layer 3 (IP)</td>
                    </tr>
                    <tr>
                      <td><strong>Routing</strong></td>
                      <td>Path, host, header, query string</td>
                      <td>IP, port, protocol</td>
                      <td>Port-based</td>
                      <td>Network appliance routing</td>
                    </tr>
                    <tr>
                      <td><strong>Performance</strong></td>
                      <td>Millions of RPS</td>
                      <td>Millions of RPS, ultra-low latency</td>
                      <td>Limited</td>
                      <td>High throughput</td>
                    </tr>
                    <tr>
                      <td><strong>Static IP</strong></td>
                      <td>No (use Global Accelerator)</td>
                      <td>Yes (one per AZ)</td>
                      <td>No</td>
                      <td>No</td>
                    </tr>
                    <tr>
                      <td><strong>SSL Termination</strong></td>
                      <td>Yes</td>
                      <td>Yes (TLS)</td>
                      <td>Yes</td>
                      <td>No</td>
                    </tr>
                    <tr>
                      <td><strong>WebSocket</strong></td>
                      <td>Yes</td>
                      <td>Yes (TCP passthrough)</td>
                      <td>No</td>
                      <td>No</td>
                    </tr>
                    <tr>
                      <td><strong>Use Case</strong></td>
                      <td>Microservices, HTTP APIs, gRPC</td>
                      <td>Gaming, IoT, financial, static IPs</td>
                      <td>Legacy (avoid for new)</td>
                      <td>Firewall, IDS/IPS appliances</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Health Checks</h3>
              <p>
                Health checks are the mechanism by which load balancers determine if a target is capable of serving traffic. Proper configuration is critical for availability.
              </p>
              <ul>
                <li><strong>Protocol:</strong> HTTP, HTTPS, TCP, or gRPC. Use HTTP health checks that verify application logic, not just TCP connectivity.</li>
                <li><strong>Path:</strong> Dedicated <code>/health</code> or <code>/healthz</code> endpoint that checks dependencies (database, cache, external services).</li>
                <li><strong>Interval:</strong> How often the LB checks (10-30 seconds typical). Shorter = faster detection, more load on targets.</li>
                <li><strong>Threshold:</strong> Consecutive checks before marking healthy/unhealthy (2-3 typical). Prevents flapping.</li>
                <li><strong>Timeout:</strong> How long to wait for a response. Must be less than interval.</li>
              </ul>

              <div className="code-block">
{`# Health check endpoint example (Python/FastAPI)
@app.get("/health")
async def health_check():
    checks = {}

    # Check database connectivity
    try:
        await db.execute("SELECT 1")
        checks["database"] = "healthy"
    except Exception:
        checks["database"] = "unhealthy"

    # Check Redis
    try:
        await redis.ping()
        checks["redis"] = "healthy"
    except Exception:
        checks["redis"] = "unhealthy"

    # Determine overall status
    all_healthy = all(v == "healthy" for v in checks.values())
    status_code = 200 if all_healthy else 503

    return JSONResponse(
        status_code=status_code,
        content={
            "status": "healthy" if all_healthy else "degraded",
            "checks": checks,
            "version": "2.1.0",
            "uptime_seconds": get_uptime()
        }
    )`}
              </div>

              <h3>Load Balancing Algorithms</h3>
              <ul>
                <li><strong>Round Robin:</strong> Distribute sequentially across targets. Simple, works when all targets are equal.</li>
                <li><strong>Weighted Round Robin:</strong> Targets with higher weights receive more traffic. For heterogeneous target pools.</li>
                <li><strong>Least Connections:</strong> Route to target with fewest active connections. Good for long-lived connections.</li>
                <li><strong>Least Response Time:</strong> Route to target with fastest response. Requires latency tracking.</li>
                <li><strong>IP Hash:</strong> Hash client IP to select target. Provides natural stickiness without cookies.</li>
                <li><strong>Random with Two Choices:</strong> Pick two random targets, choose the one with fewer connections. Power of two choices.</li>
              </ul>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: AUTO-SCALING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="auto-scaling">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📈</span> Auto-Scaling
              </h2>

              <p>
                Auto-scaling automatically adjusts compute capacity based on demand, ensuring you have the right amount of resources at any given time. It is essential for both cost optimization (scale down when idle) and availability (scale up under load).
              </p>

              <h3>Horizontal vs Vertical Scaling</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>Horizontal (Scale Out/In)</th>
                      <th>Vertical (Scale Up/Down)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>How</strong></td>
                      <td>Add/remove instances</td>
                      <td>Increase/decrease instance size</td>
                    </tr>
                    <tr>
                      <td><strong>Downtime</strong></td>
                      <td>Zero (add alongside existing)</td>
                      <td>Usually required (stop, resize, start)</td>
                    </tr>
                    <tr>
                      <td><strong>Limit</strong></td>
                      <td>Practically unlimited</td>
                      <td>Hardware ceiling (largest instance)</td>
                    </tr>
                    <tr>
                      <td><strong>Complexity</strong></td>
                      <td>Requires stateless apps, load balancing</td>
                      <td>Simple; application code unchanged</td>
                    </tr>
                    <tr>
                      <td><strong>Cost</strong></td>
                      <td>Many small instances (linear)</td>
                      <td>Larger instances cost more per unit</td>
                    </tr>
                    <tr>
                      <td><strong>Best For</strong></td>
                      <td>Web servers, stateless APIs, microservices</td>
                      <td>Databases, single-threaded apps, quick fix</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Scaling Policies</h3>
              <ul>
                <li><strong>Target Tracking:</strong> Set a target metric value (e.g., average CPU = 50%). ASG automatically adjusts to maintain the target. Simplest and most recommended approach.</li>
                <li><strong>Step Scaling:</strong> Define step adjustments based on metric thresholds (e.g., CPU &gt; 60% add 2, CPU &gt; 80% add 4). More control over scaling behavior than target tracking.</li>
                <li><strong>Simple Scaling:</strong> Single threshold triggers a fixed scaling action. Includes a cooldown period. Least flexible, rarely used in production.</li>
                <li><strong>Scheduled Scaling:</strong> Scale based on known traffic patterns (e.g., scale up at 9am, down at 6pm). Good for predictable workloads.</li>
                <li><strong>Predictive Scaling:</strong> Uses ML to forecast traffic and pre-provisions capacity ahead of demand. Eliminates lag from reactive scaling. Best combined with target tracking.</li>
              </ul>

              <div className="code-block">
{`# Terraform: Auto Scaling Group with Scaling Policies

resource "aws_autoscaling_group" "app" {
  name                = "app-asg"
  desired_capacity    = 3
  min_size            = 2
  max_size            = 20
  vpc_zone_identifier = aws_subnet.private[*].id
  target_group_arns   = [aws_lb_target_group.app.arn]
  health_check_type   = "ELB"

  launch_template {
    id      = aws_launch_template.app.id
    version = "$Latest"
  }

  tag {
    key                 = "Name"
    value               = "app-server"
    propagate_at_launch = true
  }
}

# Target Tracking Policy (recommended)
resource "aws_autoscaling_policy" "cpu_target" {
  name                   = "cpu-target-tracking"
  autoscaling_group_name = aws_autoscaling_group.app.name
  policy_type            = "TargetTrackingScaling"

  target_tracking_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ASGAverageCPUUtilization"
    }
    target_value = 50.0
  }
}`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Scaling Pitfalls:</strong> (1) Setting cooldown periods too short causes flapping (rapid scale up/down cycles). (2) Not accounting for instance warm-up time (application boot, cache warming). (3) Using only CPU as a metric when the bottleneck is actually memory or I/O. (4) Forgetting to set appropriate min/max values, leading to runaway costs or insufficient capacity.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: HIGH AVAILABILITY & FAULT TOLERANCE
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="high-availability">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🛡️</span> High Availability & Fault Tolerance
              </h2>

              <p>
                High Availability (HA) ensures a system remains operational for a desirably long length of time. Fault Tolerance goes further, ensuring the system continues to operate correctly even when components fail. These are distinct but complementary concepts.
              </p>

              <HAArchitectureDiagram />

              <h3>Availability Tiers</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>SLA</th>
                      <th>Uptime %</th>
                      <th>Downtime/Year</th>
                      <th>Downtime/Month</th>
                      <th>Typical Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>99%</strong></td>
                      <td>Two nines</td>
                      <td>3.65 days</td>
                      <td>7.31 hours</td>
                      <td>Internal tools, batch processing</td>
                    </tr>
                    <tr>
                      <td><strong>99.9%</strong></td>
                      <td>Three nines</td>
                      <td>8.77 hours</td>
                      <td>43.83 minutes</td>
                      <td>Business applications, SaaS</td>
                    </tr>
                    <tr>
                      <td><strong>99.95%</strong></td>
                      <td>Three and a half nines</td>
                      <td>4.38 hours</td>
                      <td>21.92 minutes</td>
                      <td>E-commerce, customer-facing apps</td>
                    </tr>
                    <tr>
                      <td><strong>99.99%</strong></td>
                      <td>Four nines</td>
                      <td>52.6 minutes</td>
                      <td>4.38 minutes</td>
                      <td>Financial systems, healthcare</td>
                    </tr>
                    <tr>
                      <td><strong>99.999%</strong></td>
                      <td>Five nines</td>
                      <td>5.26 minutes</td>
                      <td>26.3 seconds</td>
                      <td>Emergency services, life-critical</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>HA Patterns</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Pattern</th>
                      <th>Description</th>
                      <th>Failover Time</th>
                      <th>Cost</th>
                      <th>Complexity</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Active-Passive</strong></td>
                      <td>Primary handles all traffic; standby takes over on failure</td>
                      <td>Seconds to minutes</td>
                      <td>Medium (standby resources idle)</td>
                      <td>Low</td>
                    </tr>
                    <tr>
                      <td><strong>Active-Active</strong></td>
                      <td>All instances serve traffic simultaneously</td>
                      <td>Near-zero (traffic redistributed)</td>
                      <td>Higher (all resources active)</td>
                      <td>Medium-High</td>
                    </tr>
                    <tr>
                      <td><strong>Multi-AZ</strong></td>
                      <td>Resources spread across Availability Zones in one region</td>
                      <td>Seconds (automatic)</td>
                      <td>Medium (AZ pricing similar)</td>
                      <td>Low-Medium</td>
                    </tr>
                    <tr>
                      <td><strong>Multi-Region</strong></td>
                      <td>Full deployment in 2+ geographic regions</td>
                      <td>Seconds-Minutes (DNS failover)</td>
                      <td>High (full duplicate infrastructure)</td>
                      <td>High (data replication, consistency)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Key HA Design Principles</h3>
              <ul>
                <li><strong>Eliminate Single Points of Failure (SPOF):</strong> Every component should have redundancy. If removing a component causes the system to fail, it is a SPOF. Common SPOFs: single database, single load balancer, single AZ, single region.</li>
                <li><strong>Use Health Checks at Every Layer:</strong> Load balancers check application health, applications check database health, infrastructure monitors check everything. Automated remediation (restart, replace, failover).</li>
                <li><strong>Design for Failure:</strong> Assume everything will fail. Use circuit breakers, retries with exponential backoff, bulkheads, and graceful degradation. Netflix Chaos Monkey approach: inject failures to verify resilience.</li>
                <li><strong>Loose Coupling:</strong> Services should be independently deployable and scalable. Use message queues (SQS, Kafka) for asynchronous communication. Avoid synchronous chains of dependencies.</li>
                <li><strong>Data Replication:</strong> Use synchronous replication for critical data (RPO = 0). Use asynchronous replication for lower-priority data (better performance, risk of small data loss). Understand CAP theorem trade-offs.</li>
              </ul>

              <div className="code-block">
{`# Terraform: Multi-AZ RDS with Read Replica

resource "aws_db_instance" "primary" {
  identifier           = "app-db-primary"
  engine              = "postgres"
  engine_version      = "16.1"
  instance_class      = "db.r6g.xlarge"
  allocated_storage   = 100
  storage_type        = "gp3"

  # Multi-AZ for high availability
  multi_az            = true

  db_subnet_group_name   = aws_db_subnet_group.main.name
  vpc_security_group_ids = [aws_security_group.db.id]

  # Backup configuration
  backup_retention_period = 35
  backup_window          = "03:00-04:00"

  # Encryption
  storage_encrypted = true

  # Deletion protection
  deletion_protection = true
  skip_final_snapshot = false
  final_snapshot_identifier = "app-db-final-snapshot"
}

# Read Replica (cross-AZ for read scaling)
resource "aws_db_instance" "replica" {
  identifier          = "app-db-replica"
  replicate_source_db = aws_db_instance.primary.identifier
  instance_class      = "db.r6g.xlarge"
  skip_final_snapshot = true
}`}
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>HA Rule of Thumb:</strong> For 99.9% availability, multi-AZ is sufficient. For 99.99%+, you need multi-region with active-active or fast failover. Remember: the overall system availability is determined by the least available component in the critical path. If you have 5 services each at 99.9%, the chain availability is 0.999^5 = 99.5%.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: DISASTER RECOVERY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="disaster-recovery">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔄</span> Disaster Recovery
              </h2>

              <p>
                Disaster Recovery (DR) is the set of policies, tools, and procedures to enable the recovery of critical technology infrastructure following a natural or human-induced disaster. The two most important metrics are RPO and RTO.
              </p>

              <h3>RPO vs RTO</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Metric</th>
                      <th>Full Name</th>
                      <th>Measures</th>
                      <th>Question It Answers</th>
                      <th>Determined By</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>RPO</strong></td>
                      <td>Recovery Point Objective</td>
                      <td>Maximum acceptable data loss (time)</td>
                      <td>How much data can we afford to lose?</td>
                      <td>Backup frequency, replication lag</td>
                    </tr>
                    <tr>
                      <td><strong>RTO</strong></td>
                      <td>Recovery Time Objective</td>
                      <td>Maximum acceptable downtime</td>
                      <td>How long can we be down?</td>
                      <td>DR strategy, automation level</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <DRStrategiesDiagram />

              <h3>DR Strategy Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>RPO</th>
                      <th>RTO</th>
                      <th>Cost</th>
                      <th>How It Works</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Backup & Restore</strong></td>
                      <td>Hours (last backup)</td>
                      <td>24+ hours</td>
                      <td>$ (cheapest)</td>
                      <td>Regular backups to another region. Restore from backup when disaster strikes. Manual or semi-automated process.</td>
                    </tr>
                    <tr>
                      <td><strong>Pilot Light</strong></td>
                      <td>Minutes</td>
                      <td>1-4 hours</td>
                      <td>$$ (low)</td>
                      <td>Core infrastructure running in DR region (database replication). Compute is off. On disaster: spin up compute, point DNS.</td>
                    </tr>
                    <tr>
                      <td><strong>Warm Standby</strong></td>
                      <td>Seconds</td>
                      <td>Minutes</td>
                      <td>$$$ (medium)</td>
                      <td>Scaled-down copy of full production in DR region. Data continuously replicated. On disaster: scale up to production size, switch DNS.</td>
                    </tr>
                    <tr>
                      <td><strong>Multi-Site Active-Active</strong></td>
                      <td>Near-zero</td>
                      <td>Near-zero</td>
                      <td>$$$$ (highest)</td>
                      <td>Full production environment in 2+ regions. Traffic served from all sites. No failover needed, just stop routing to failed region.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Backup Strategies</h3>
              <ul>
                <li><strong>Full Backup:</strong> Complete copy of all data. Takes the longest, uses the most storage, but simplest to restore. Typically weekly.</li>
                <li><strong>Incremental Backup:</strong> Only data changed since last backup (any type). Fastest backup, smallest storage, but slowest restore (must apply all increments). Typically daily.</li>
                <li><strong>Differential Backup:</strong> Data changed since last full backup. Faster restore than incremental (only full + latest differential). Moderate storage.</li>
                <li><strong>Continuous Replication:</strong> Real-time data replication to DR site. Near-zero RPO but highest cost and complexity. Used for critical systems.</li>
                <li><strong>Snapshot-based:</strong> Point-in-time snapshots (EBS snapshots, RDS snapshots). Good balance of recovery speed and cost. Cross-region copy for DR.</li>
              </ul>

              <div className="code-block">
{`# AWS DR: Cross-Region Backup with Terraform

# S3 Cross-Region Replication
resource "aws_s3_bucket_replication_configuration" "dr" {
  bucket = aws_s3_bucket.primary.id
  role   = aws_iam_role.replication.arn

  rule {
    id     = "dr-replication"
    status = "Enabled"

    destination {
      bucket        = aws_s3_bucket.dr.arn
      storage_class = "STANDARD_IA"
    }
  }
}

# DynamoDB Global Tables (multi-region active-active)
resource "aws_dynamodb_table" "global" {
  name         = "user-sessions"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "session_id"

  attribute {
    name = "session_id"
    type = "S"
  }

  replica {
    region_name = "eu-west-1"
  }

  replica {
    region_name = "ap-southeast-1"
  }
}`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Critical:</strong> A DR plan that has never been tested is not a DR plan. Regularly test failover procedures (at minimum quarterly). Document runbooks with step-by-step instructions. Measure actual RPO/RTO during drills and compare to targets. Automate as much as possible -- manual steps under pressure are error-prone.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: CAPACITY PLANNING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="capacity-planning">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📊</span> Capacity Planning
              </h2>

              <p>
                Capacity planning is the process of determining the production capacity needed to meet changing demands. It bridges the gap between business growth projections and infrastructure provisioning.
              </p>

              <h3>Traffic Estimation Framework</h3>
              <ol>
                <li><strong>Estimate DAU/MAU:</strong> Start with business metrics (1M DAU, 10M MAU).</li>
                <li><strong>Estimate actions per user:</strong> Average session: 5 pages, 20 API calls, 2 uploads.</li>
                <li><strong>Calculate RPS:</strong> 1M DAU x 20 API calls / 86,400 seconds = ~230 average RPS. Peak is typically 3-5x average = ~1000 RPS.</li>
                <li><strong>Size compute:</strong> If each request takes 50ms on one core, one core handles 20 RPS. Need 1000/20 = 50 cores at peak.</li>
                <li><strong>Size storage:</strong> 1M users x 5MB average data = 5TB. Plus growth rate (20%/year). Plus replication factor.</li>
                <li><strong>Size bandwidth:</strong> 1000 RPS x 10KB avg response = 10 MB/s = 80 Mbps. Plus safety margin.</li>
                <li><strong>Add headroom:</strong> Plan for 2x expected peak. Auto-scaling handles the rest.</li>
              </ol>

              <div className="code-block">
{`# Back-of-envelope capacity calculation

# Given: E-commerce platform
# - 10M monthly active users
# - Average 3 sessions/month, 10 pages/session
# - Peak: Black Friday = 5x normal traffic

# Request estimation:
monthly_requests = 10_000_000 * 3 * 10  # 300M requests/month
avg_rps = 300_000_000 / (30 * 86400)     # ~115 RPS
peak_rps = avg_rps * 5                    # ~580 RPS (normal peak)
black_friday_rps = avg_rps * 25           # ~2,880 RPS

# Compute sizing (assume 50ms per request per core):
requests_per_core = 1000 / 50  # 20 RPS per core
cores_needed_peak = black_friday_rps / requests_per_core  # 144 cores
# With 4 vCPU instances: 144 / 4 = 36 instances

# Storage:
# 10M users * 500KB profile data = 5 TB
# Product catalog: 1M products * 5KB = 5 GB
# Order history: 50M orders/year * 2KB = 100 GB/year
# Images: 1M products * 10 images * 500KB = 5 TB
# Total: ~10 TB (Year 1), growing 30%/year

# Bandwidth:
# 2,880 RPS * 15KB avg response = 43 MB/s = 345 Mbps
# Plus static assets via CDN: reduces origin traffic by 80%`}
              </div>

              <h3>Load Testing</h3>
              <ul>
                <li><strong>Smoke Test:</strong> Low traffic to verify system works. 5-10 concurrent users.</li>
                <li><strong>Load Test:</strong> Expected normal traffic level. Verify response times and error rates at normal load.</li>
                <li><strong>Stress Test:</strong> Push beyond expected peak. Find the breaking point and observe degradation behavior.</li>
                <li><strong>Spike Test:</strong> Sudden burst of traffic. Verify auto-scaling responsiveness and system stability.</li>
                <li><strong>Soak Test (Endurance):</strong> Sustained load over hours/days. Detect memory leaks, connection pool exhaustion, log rotation issues.</li>
              </ul>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Tools:</strong> Use k6, Locust, Gatling, or JMeter for load testing. Start with realistic user journeys, not just single-endpoint bombardment. Test against a production-like environment, not a single dev instance. Monitor both client-side metrics (latency, error rate) and server-side metrics (CPU, memory, DB connections) during tests.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: INFRASTRUCTURE MONITORING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="infra-monitoring">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📡</span> Infrastructure Monitoring
              </h2>

              <p>
                Monitoring is the practice of collecting, processing, aggregating, and displaying real-time quantitative data about a system. Good monitoring enables observability -- the ability to understand the internal state of a system from its external outputs.
              </p>

              <h3>The Four Golden Signals (Google SRE)</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Signal</th>
                      <th>What It Measures</th>
                      <th>Example Metrics</th>
                      <th>Alert Threshold Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Latency</strong></td>
                      <td>Time to service a request</td>
                      <td>P50, P95, P99 response time</td>
                      <td>P99 &gt; 500ms for 5 minutes</td>
                    </tr>
                    <tr>
                      <td><strong>Traffic</strong></td>
                      <td>Demand on the system</td>
                      <td>RPS, concurrent connections, bandwidth</td>
                      <td>RPS &gt; 5x normal for 2 minutes</td>
                    </tr>
                    <tr>
                      <td><strong>Errors</strong></td>
                      <td>Rate of failed requests</td>
                      <td>5xx rate, error ratio, failed health checks</td>
                      <td>Error rate &gt; 1% for 3 minutes</td>
                    </tr>
                    <tr>
                      <td><strong>Saturation</strong></td>
                      <td>How full the system is</td>
                      <td>CPU %, memory %, disk I/O, queue depth</td>
                      <td>CPU &gt; 85% for 10 minutes</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Three Pillars of Observability</h3>
              <ul>
                <li><strong>Metrics:</strong> Numerical measurements over time (time series). Lightweight, aggregatable, good for dashboards and alerting. Tools: Prometheus, CloudWatch, Datadog, Grafana.</li>
                <li><strong>Logs:</strong> Timestamped records of discrete events. Rich context, good for debugging. Structured logging (JSON) is preferred. Tools: ELK Stack, CloudWatch Logs, Loki, Splunk.</li>
                <li><strong>Traces:</strong> End-to-end request path through distributed services. Shows latency breakdown across services. Essential for microservices debugging. Tools: Jaeger, Zipkin, X-Ray, Tempo, OpenTelemetry.</li>
              </ul>

              <h3>Alerting Best Practices</h3>
              <ul>
                <li><strong>Alert on symptoms, not causes.</strong> Alert on &quot;users are seeing errors&quot; not &quot;CPU is high.&quot; High CPU might be normal during batch processing.</li>
                <li><strong>Use SLO-based alerting.</strong> Define Service Level Objectives (e.g., 99.9% of requests under 500ms) and alert when the error budget is being consumed too quickly.</li>
                <li><strong>Avoid alert fatigue.</strong> Every alert should be actionable. If you cannot act on it, it should not be an alert. Use tiered severity: P1 (page immediately), P2 (respond within 1 hour), P3 (next business day).</li>
                <li><strong>Include context in alerts.</strong> Alert message should include: what is wrong, what is the impact, where to look (dashboard link), and what to do (runbook link).</li>
              </ul>

              <div className="code-block">
{`# Prometheus alerting rules example (YAML)

groups:
  - name: infrastructure_alerts
    rules:
      # High error rate (symptom-based)
      - alert: HighErrorRate
        expr: |
          sum(rate(http_requests_total{status=~"5.."}[5m]))
          / sum(rate(http_requests_total[5m])) > 0.01
        for: 3m
        labels:
          severity: critical
        annotations:
          summary: "Error rate above 1% for 3 minutes"
          dashboard: "https://grafana.example.com/d/api-overview"
          runbook: "https://wiki.example.com/runbooks/high-error-rate"

      # High latency (P99)
      - alert: HighLatencyP99
        expr: |
          histogram_quantile(0.99,
            sum(rate(http_request_duration_seconds_bucket[5m]))
            by (le, service)
          ) > 0.5
        for: 5m
        labels:
          severity: warning

      # Disk space running low
      - alert: DiskSpaceLow
        expr: |
          (node_filesystem_avail_bytes / node_filesystem_size_bytes) < 0.15
        for: 10m
        labels:
          severity: warning`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When asked about monitoring, always mention the three pillars (metrics, logs, traces) and the four golden signals. Then discuss your alerting philosophy: alert on symptoms, use SLOs, minimize noise. Show you understand the difference between monitoring (collecting data) and observability (understanding system state).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: COST OPTIMIZATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cost-optimization">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">💰</span> Cost Optimization
              </h2>

              <p>
                Cloud cost optimization (FinOps) is the practice of maximizing business value from cloud spending. It requires collaboration between engineering, finance, and business teams. At scale, even small percentage improvements can save millions annually.
              </p>

              <h3>Compute Pricing Models</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Discount</th>
                      <th>Commitment</th>
                      <th>Flexibility</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>On-Demand</strong></td>
                      <td>0% (baseline)</td>
                      <td>None</td>
                      <td>Full (start/stop anytime)</td>
                      <td>Unpredictable workloads, development, spiky traffic</td>
                    </tr>
                    <tr>
                      <td><strong>Reserved Instances (1yr)</strong></td>
                      <td>~40%</td>
                      <td>1 year</td>
                      <td>Specific instance type or family</td>
                      <td>Steady-state production workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Reserved Instances (3yr)</strong></td>
                      <td>~60%</td>
                      <td>3 years</td>
                      <td>Less flexible</td>
                      <td>Long-running, predictable workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Savings Plans (Compute)</strong></td>
                      <td>~40-60%</td>
                      <td>1-3 years ($/hr commitment)</td>
                      <td>Any instance family, region, OS</td>
                      <td>Flexible commitment across services</td>
                    </tr>
                    <tr>
                      <td><strong>Spot Instances</strong></td>
                      <td>Up to 90%</td>
                      <td>None (can be reclaimed)</td>
                      <td>Must handle interruptions</td>
                      <td>Batch jobs, CI/CD, stateless workers, ML training</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Key Cost Optimization Strategies</h3>
              <ul>
                <li><strong>Rightsizing:</strong> Match instance size to actual usage. Most instances are over-provisioned. Use AWS Compute Optimizer, CloudWatch metrics, or Datadog to identify rightsizing opportunities. Typically saves 20-40%.</li>
                <li><strong>Reserved capacity:</strong> Commit to 1-3 year terms for predictable workloads. Mix of RIs and Savings Plans for maximum flexibility and discount.</li>
                <li><strong>Spot instances:</strong> Use for fault-tolerant workloads. Implement graceful shutdown on interruption (2-minute warning). Use spot fleet with diversified instance types and AZs.</li>
                <li><strong>Storage tiering:</strong> Use S3 Lifecycle policies to move data to cheaper tiers. Delete unused EBS volumes and snapshots. Use gp3 instead of gp2 (20% cheaper, better performance).</li>
                <li><strong>Network optimization:</strong> Minimize cross-AZ and cross-region data transfer. Use VPC endpoints to avoid NAT Gateway charges. Use CloudFront to cache at the edge.</li>
                <li><strong>Graviton (ARM) instances:</strong> AWS Graviton processors offer ~20% better price-performance than x86. Most modern applications are compatible. Easy migration for containerized workloads.</li>
              </ul>

              <div className="code-block">
{`# Cost optimization: Spot instance handling in Kubernetes

# Karpenter provisioner for spot instances
apiVersion: karpenter.sh/v1alpha5
kind: Provisioner
metadata:
  name: spot-workers
spec:
  requirements:
    - key: karpenter.sh/capacity-type
      operator: In
      values: ["spot"]
    - key: kubernetes.io/arch
      operator: In
      values: ["amd64", "arm64"]
    - key: node.kubernetes.io/instance-type
      operator: In
      values:
        - m6i.large
        - m6i.xlarge
        - m6g.large
        - m6g.xlarge
        - m5.large
        - m5.xlarge
  limits:
    resources:
      cpu: 200
      memory: 400Gi
  ttlSecondsAfterEmpty: 60
  consolidation:
    enabled: true`}
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Quick Wins:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li>Delete unattached EBS volumes and unused Elastic IPs (immediate savings)</li>
                    <li>Schedule dev/staging environments to stop outside business hours (65% savings)</li>
                    <li>Switch gp2 EBS volumes to gp3 (20% cheaper, no downtime)</li>
                    <li>Enable S3 Intelligent-Tiering for unpredictable access patterns</li>
                    <li>Use VPC endpoints for S3/DynamoDB to avoid NAT Gateway data charges</li>
                    <li>Migrate to Graviton instances where possible (20% price-performance gain)</li>
                    <li>Set up AWS Cost Anomaly Detection for early warning of cost spikes</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 13: IAC PATTERNS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="iac-patterns">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🏗️</span> Infrastructure as Code Patterns
              </h2>

              <p>
                Infrastructure as Code (IaC) is the practice of managing and provisioning infrastructure through machine-readable configuration files rather than manual processes. IaC enables version control, peer review, automated testing, and repeatable deployments of infrastructure.
              </p>

              <h3>IaC Tools Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Tool</th>
                      <th>Approach</th>
                      <th>Language</th>
                      <th>State</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Terraform</strong></td>
                      <td>Declarative</td>
                      <td>HCL</td>
                      <td>Remote state file (S3, Terraform Cloud)</td>
                      <td>Multi-cloud, provider ecosystem, mature tooling</td>
                    </tr>
                    <tr>
                      <td><strong>AWS CDK</strong></td>
                      <td>Imperative (generates CloudFormation)</td>
                      <td>TypeScript, Python, Java, C#</td>
                      <td>CloudFormation stacks</td>
                      <td>AWS-only, developers who prefer real programming languages</td>
                    </tr>
                    <tr>
                      <td><strong>Pulumi</strong></td>
                      <td>Imperative</td>
                      <td>TypeScript, Python, Go, C#</td>
                      <td>Pulumi Cloud or self-managed</td>
                      <td>Multi-cloud with real programming languages</td>
                    </tr>
                    <tr>
                      <td><strong>CloudFormation</strong></td>
                      <td>Declarative</td>
                      <td>YAML/JSON</td>
                      <td>AWS-managed stacks</td>
                      <td>AWS-native, drift detection, StackSets</td>
                    </tr>
                    <tr>
                      <td><strong>Ansible</strong></td>
                      <td>Imperative/Procedural</td>
                      <td>YAML (playbooks)</td>
                      <td>Stateless (agentless)</td>
                      <td>Configuration management, ad-hoc tasks, server provisioning</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Terraform Module Pattern</h3>
              <div className="code-block">
{`# Module structure:
# modules/
#   vpc/
#     main.tf
#     variables.tf
#     outputs.tf

# --- modules/vpc/variables.tf ---
variable "name" {
  description = "VPC name prefix"
  type        = string
}

variable "cidr" {
  description = "VPC CIDR block"
  type        = string
  default     = "10.0.0.0/16"
}

variable "azs" {
  description = "Availability zones"
  type        = list(string)
}

variable "private_subnets" {
  description = "Private subnet CIDRs"
  type        = list(string)
}

variable "public_subnets" {
  description = "Public subnet CIDRs"
  type        = list(string)
}

# --- modules/vpc/main.tf ---
resource "aws_vpc" "this" {
  cidr_block           = var.cidr
  enable_dns_hostnames = true
  enable_dns_support   = true
  tags = { Name = var.name }
}

resource "aws_subnet" "public" {
  count             = length(var.public_subnets)
  vpc_id            = aws_vpc.this.id
  cidr_block        = var.public_subnets[count.index]
  availability_zone = var.azs[count.index]
  tags = { Name = "\${var.name}-public-\${count.index}" }
}

resource "aws_subnet" "private" {
  count             = length(var.private_subnets)
  vpc_id            = aws_vpc.this.id
  cidr_block        = var.private_subnets[count.index]
  availability_zone = var.azs[count.index]
  tags = { Name = "\${var.name}-private-\${count.index}" }
}

# --- Using the module ---
module "vpc" {
  source = "./modules/vpc"

  name            = "production"
  cidr            = "10.0.0.0/16"
  azs             = ["us-east-1a", "us-east-1b", "us-east-1c"]
  private_subnets = ["10.0.10.0/24", "10.0.20.0/24", "10.0.30.0/24"]
  public_subnets  = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
}`}
              </div>

              <h3>State Management</h3>
              <ul>
                <li><strong>Remote State:</strong> Store state in S3 + DynamoDB (locking), Terraform Cloud, or GCS. Never store state locally for team projects.</li>
                <li><strong>State Locking:</strong> Prevents concurrent modifications. DynamoDB for AWS, GCS native locking for GCP. Always enable for production.</li>
                <li><strong>State Isolation:</strong> Separate state files per environment (dev/staging/prod) and per component (networking, compute, data). Reduces blast radius and speeds up plan/apply.</li>
                <li><strong>State Migration:</strong> Use <code>terraform state mv</code> to refactor state without destroying resources. Use <code>terraform import</code> to bring existing resources under management.</li>
              </ul>

              <h3>Drift Detection</h3>
              <ul>
                <li><strong>Detection:</strong> Run <code>terraform plan</code> regularly (CI/CD pipeline) to detect drift. CloudFormation has built-in drift detection. Use tools like driftctl for comprehensive detection.</li>
                <li><strong>Prevention:</strong> Restrict console access (read-only for production). Use SCPs (Service Control Policies) to enforce IaC-only changes. Implement PR-based workflow for all infrastructure changes.</li>
                <li><strong>Remediation:</strong> Either update IaC to match reality (<code>terraform import</code>) or force actual state to match IaC (<code>terraform apply</code>). Decision depends on whether the drift was intentional.</li>
              </ul>

              <h3>Testing IaC</h3>
              <ul>
                <li><strong>Static Analysis:</strong> tflint (linting), checkov/tfsec (security scanning), terraform validate, terraform fmt (formatting). Run in pre-commit hooks.</li>
                <li><strong>Unit Testing:</strong> Terratest (Go), pytest-terraform (Python). Test individual modules in isolation with mock inputs.</li>
                <li><strong>Integration Testing:</strong> Deploy to a test account, verify resources, destroy. Terratest makes this straightforward.</li>
                <li><strong>Policy as Code:</strong> OPA/Rego (Open Policy Agent), Sentinel (Terraform Cloud), AWS Config Rules. Enforce organizational standards (no public S3 buckets, encryption required, approved instance types).</li>
              </ul>

              <div className="code-block">
{`# CI/CD Pipeline for Terraform (GitHub Actions)

name: Terraform
on:
  pull_request:
    paths: ['terraform/**']
  push:
    branches: [main]
    paths: ['terraform/**']

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Terraform
        uses: hashicorp/setup-terraform@v3
      - name: Terraform fmt
        run: terraform fmt -check -recursive
        working-directory: terraform/
      - name: Terraform init
        run: terraform init -backend=false
        working-directory: terraform/
      - name: Terraform validate
        run: terraform validate
        working-directory: terraform/
      - name: Security scan (checkov)
        uses: bridgecrewio/checkov-action@master
        with:
          directory: terraform/
          quiet: true`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>IaC Anti-Patterns to Avoid:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li>Storing secrets in IaC code (use Vault, AWS Secrets Manager, or SSM Parameter Store)</li>
                    <li>Monolithic state files (split by component and environment)</li>
                    <li>Hardcoded values (use variables, data sources, and locals)</li>
                    <li>No state locking (will cause corruption with concurrent applies)</li>
                    <li>Manual applies without CI/CD (no audit trail, no peer review)</li>
                    <li>Not pinning provider and module versions (breaking changes on update)</li>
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
                These questions cover the full spectrum of infrastructure and IaC interview topics. Each question includes a brief answer hint to guide your preparation. Practice explaining these concepts concisely and with concrete examples.
              </p>

              <div className="note note--info">
                <span className="note__icon">🖥️</span>
                <div className="note__content">
                  <strong>Compute & Networking (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the difference between VMs, containers, and serverless. When would you use each?</strong> <em>VMs: full OS isolation, legacy apps, OS customization. Containers: microservices, fast scaling, consistent environments, share host kernel. Serverless: event-driven, auto-scale to zero, no ops overhead. Choose based on workload pattern, team maturity, and isolation needs.</em></li>
                    <li><strong>What is a VPC and how would you design one for a production application?</strong> <em>Logically isolated virtual network. Design: public subnets (LBs, bastion), private subnets (app servers), isolated subnets (databases). Multi-AZ for HA. IGW for public, NAT GW for private outbound. Security groups + NACLs for defense in depth.</em></li>
                    <li><strong>Explain CIDR notation. How many usable IPs in a /24 subnet on AWS?</strong> <em>CIDR = IP/prefix. /24 = 256 total IPs, but AWS reserves 5 (.0 network, .1 router, .2 DNS, .3 future, .255 broadcast) = 251 usable. /16 = 65,536 total. Each bit in prefix halves the address space.</em></li>
                    <li><strong>What is the difference between a security group and a NACL?</strong> <em>SG: instance-level, stateful (return traffic auto-allowed), allow rules only, all rules evaluated. NACL: subnet-level, stateless (must allow return traffic explicitly), allow and deny rules, rules evaluated in order. Use both for defense in depth.</em></li>
                    <li><strong>How would you connect an on-premises data center to AWS?</strong> <em>Options: Site-to-Site VPN (encrypted over internet, quick setup, variable latency), Direct Connect (dedicated physical link, consistent latency, 1-100 Gbps, weeks to provision). For HA: VPN as backup for Direct Connect. Use Transit Gateway to connect multiple VPCs.</em></li>
                    <li><strong>Explain the Kubernetes networking model.</strong> <em>Every pod gets a unique IP. Pods can communicate directly without NAT. Services provide stable endpoints via ClusterIP. Ingress handles external L7 routing. CNI plugins (Calico, Cilium, VPC-CNI) implement the network. NetworkPolicies for micro-segmentation.</em></li>
                    <li><strong>What is a NAT Gateway and why do you need it?</strong> <em>Translates private IPs to public IPs for outbound internet access. Private subnet resources need it to pull updates, call external APIs. AWS-managed, HA within AZ. Deploy one per AZ for HA. Costs: per hour + per GB processed. Use VPC endpoints to avoid NAT costs for AWS services.</em></li>
                    <li><strong>How does container networking differ from VM networking?</strong> <em>VMs: each has virtual NIC, own IP from subnet, full network stack. Containers: share host network namespace (or use overlay networks), bridge networks for isolation, port mapping. Kubernetes: flat network, CNI plugins, pod-level networking.</em></li>
                    <li><strong>What is service mesh and when would you use it?</strong> <em>Infrastructure layer for service-to-service communication. Sidecar proxy (Envoy) handles traffic management, security (mTLS), observability. Tools: Istio, Linkerd, Consul Connect. Use when: many microservices, need mutual TLS, advanced traffic routing. Adds latency and complexity.</em></li>
                    <li><strong>Explain VPC peering vs Transit Gateway.</strong> <em>Peering: 1-to-1, non-transitive, low latency, no bandwidth limit. Transit Gateway: hub-and-spoke, transitive routing, scales to thousands of VPCs, supports VPN/Direct Connect. Choose peering for 2-3 VPCs, TGW for large-scale multi-VPC architectures.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💾</span>
                <div className="note__content">
                  <strong>Storage & DNS (8 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare block, file, and object storage. Give a use case for each.</strong> <em>Block (EBS): databases, boot volumes -- low latency random I/O. File (EFS): shared file system for multiple instances -- CMS, home dirs. Object (S3): unlimited scalable storage -- backups, data lakes, static assets.</em></li>
                    <li><strong>How does S3 achieve 11 nines of durability?</strong> <em>Automatically replicates across minimum 3 AZs. Uses checksums to detect corruption, automatically repairs. Objects stored on multiple devices across facilities. Annual loss probability: 0.000000001%.</em></li>
                    <li><strong>Explain S3 storage classes and when to use each.</strong> <em>Standard: frequent access. Standard-IA: infrequent. Intelligent-Tiering: auto-tiering. Glacier Instant: archive with ms retrieval. Glacier Flexible: minutes-hours retrieval. Deep Archive: 12-48hr retrieval, cheapest. Use Lifecycle policies to automate transitions.</em></li>
                    <li><strong>What is the difference between EBS gp3 and io2?</strong> <em>gp3: general purpose SSD, 3000 baseline IOPS, up to 16K, cost-effective. io2: high performance, up to 256K IOPS, sub-ms latency, 99.999% durability. Choose gp3 for most workloads, io2 for critical databases.</em></li>
                    <li><strong>How does DNS resolution work, step by step?</strong> <em>Client -&gt; recursive resolver (ISP) -&gt; check cache -&gt; root NS (.) -&gt; TLD NS (.com) -&gt; authoritative NS (example.com) -&gt; return IP. Each response cached for TTL duration. Total resolution: 10-100ms if not cached.</em></li>
                    <li><strong>Explain Route 53 routing policies. Design a multi-region failover.</strong> <em>Policies: Simple, Weighted, Latency, Geolocation, Failover, Multivalue. For failover: Primary with health check on ALB. Secondary as failover target. Route 53 detects failure (~30s), updates DNS. Low TTL (60s) for fast propagation.</em></li>
                    <li><strong>What is a CNAME record vs an ALIAS record?</strong> <em>CNAME: maps domain to another domain, cannot be at zone apex, extra DNS lookup. ALIAS: AWS-specific, works at zone apex, resolves to IP at query time, no extra lookup. Use ALIAS for CloudFront, ELB, S3 at zone apex.</em></li>
                    <li><strong>How would you design a multi-CDN strategy?</strong> <em>Multiple CDN providers for resilience and performance. DNS-level routing to direct users to fastest CDN. Monitor performance per CDN per region. Failover if one CDN has issues. Challenge: cache invalidation across providers.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚖️</span>
                <div className="note__content">
                  <strong>Load Balancing & Scaling (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare L4 and L7 load balancers. When would you use each?</strong> <em>L4 (NLB): TCP/UDP, routes by IP:port, ultra-low latency, static IPs. L7 (ALB): HTTP, content-based routing, SSL termination, WebSocket. Use L4 for gaming, IoT, TCP passthrough. Use L7 for microservices, HTTP APIs, gRPC.</em></li>
                    <li><strong>How do health checks work in a load balancer?</strong> <em>LB periodically sends requests to targets (HTTP GET /health). If non-200 for N consecutive checks, LB stops routing traffic. Configure: interval, timeout, thresholds, path. Deep health checks verify dependencies (DB, cache).</em></li>
                    <li><strong>Explain sticky sessions. What are the drawbacks?</strong> <em>Routes same client to same target via cookies or IP affinity. Drawbacks: uneven load, harder scaling, session lost on failure. Prefer: externalize state to Redis/DynamoDB, make services stateless.</em></li>
                    <li><strong>What is connection draining and why is it important?</strong> <em>When target is deregistered, LB stops new connections but allows in-flight requests to complete (default 300s). Without it, active requests get terminated. Critical for zero-downtime deployments.</em></li>
                    <li><strong>Horizontal vs vertical scaling. When would you choose vertical?</strong> <em>Horizontal: add instances (requires stateless, LB). Vertical: bigger instance. Choose vertical for databases, single-threaded apps, quick fix. Vertical has a ceiling; horizontal is unlimited.</em></li>
                    <li><strong>Design an auto-scaling strategy for an e-commerce site with Black Friday traffic.</strong> <em>Predictive scaling for pre-provisioning. Target tracking on requests per target. Scheduled scaling to pre-warm for known events. Warm pool for faster instance launch. Load test weeks before.</em></li>
                    <li><strong>What are scaling cooldown periods and why do they matter?</strong> <em>Period after scaling where no further scaling occurs. Prevents flapping. Too short: wasteful flapping. Too long: slow response. Consider instance warm-up time.</em></li>
                    <li><strong>How does AWS Global Accelerator differ from CloudFront?</strong> <em>Global Accelerator: L4, routes TCP/UDP through AWS backbone, static anycast IPs. Best for non-HTTP. CloudFront: L7 CDN, caches HTTP content at edge. Best for static content, APIs. Use both together.</em></li>
                    <li><strong>Explain warm pools for auto-scaling.</strong> <em>Pre-initialized EC2 instances in stopped or running state, ready to join ASG quickly. Reduces scale-out time from minutes to seconds. Critical for apps with long initialization.</em></li>
                    <li><strong>How would you load balance across multiple regions?</strong> <em>Route 53 latency-based routing (DNS-level), Global Accelerator (network-level), CloudFront multi-origin (CDN-level). Consider data replication latency and consistency requirements.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">🛡️</span>
                <div className="note__content">
                  <strong>HA, DR & Monitoring (12 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>What is the difference between HA and fault tolerance?</strong> <em>HA: system remains operational (uptime SLA), may have brief interruption during failover. FT: system operates correctly even during component failure, zero interruption. FT is more expensive. Example: Multi-AZ RDS is HA, DynamoDB Global Tables is FT.</em></li>
                    <li><strong>Design a multi-region active-active architecture.</strong> <em>Both regions serve traffic. Global load balancing. Data replication: DynamoDB Global Tables or Aurora Global DB. Stateless compute. Challenge: conflict resolution for concurrent writes. Cost: ~2x single region.</em></li>
                    <li><strong>Explain RPO and RTO. How do they influence DR strategy?</strong> <em>RPO = max data loss. RTO = max downtime. Low RPO needs continuous replication. Low RTO needs pre-provisioned resources. RPO=0/RTO=0 = active-active ($$$). RPO=hours/RTO=days = backup &amp; restore ($).</em></li>
                    <li><strong>Compare pilot light, warm standby, and multi-site DR strategies.</strong> <em>Pilot light: DB replication only, scale up on failover (1-4hr RTO). Warm standby: scaled-down full copy (minutes RTO). Multi-site: full production in both (zero RTO). Cost increases with each tier.</em></li>
                    <li><strong>How would you test a disaster recovery plan?</strong> <em>Tabletop exercises, partial failover, full failover, chaos engineering. Schedule quarterly minimum. Measure actual RPO/RTO. Document findings. Automate as much as possible.</em></li>
                    <li><strong>What are the four golden signals?</strong> <em>Latency (request duration), Traffic (demand), Errors (failure rate), Saturation (utilization). They capture user-facing health. If all four are healthy, the service is healthy.</em></li>
                    <li><strong>Explain monitoring vs observability.</strong> <em>Monitoring: collecting predefined metrics, alerting on known failures. Observability: understanding internal state from external outputs, even for unknown failures. Three pillars: metrics, logs, traces.</em></li>
                    <li><strong>How would you implement SLO-based alerting?</strong> <em>Define SLI (measurable indicator). Set SLO (target, e.g., 99.9%). Calculate error budget. Alert on burn rate: if burning 14.4x normal over 1hr, page immediately. Multi-window approach reduces false positives.</em></li>
                    <li><strong>What is MTTR vs MTTF?</strong> <em>MTTF: average time between failures (reliability). MTTR: average time to restore service (resilience). Availability = MTTF / (MTTF + MTTR). Focus on reducing MTTR through automation and observability.</em></li>
                    <li><strong>How do you handle cascading failures in microservices?</strong> <em>Circuit breakers, bulkheads, retries with exponential backoff and jitter, timeouts, fallbacks, rate limiting. Implement at service mesh level (Istio) or application level. Test with chaos engineering.</em></li>
                    <li><strong>Design a logging strategy for microservices.</strong> <em>Structured logging (JSON) with correlation IDs. Centralized aggregation (ELK, Loki). Log levels: ERROR, WARN, INFO, DEBUG. Retention tiers. Avoid logging PII. Include request ID, service name, timestamp.</em></li>
                    <li><strong>What is synthetic monitoring vs real user monitoring?</strong> <em>Synthetic: simulated requests from known locations, detects issues before users. RUM: captures actual user interactions, real-world performance. Use both: synthetic for baseline/alerting, RUM for user experience.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💰</span>
                <div className="note__content">
                  <strong>Cost Optimization & FinOps (5 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>How would you reduce AWS costs by 30% without impacting performance?</strong> <em>Rightsize instances. Reserved Instances/Savings Plans for steady-state. Spot for stateless. gp2 to gp3 migration. S3 lifecycle policies. Stop dev/staging after hours. VPC endpoints instead of NAT GW. Graviton instances. Delete unused resources.</em></li>
                    <li><strong>When would you use Spot instances in production?</strong> <em>Stateless web workers behind LB. Batch processing. CI/CD builders. ML training (with checkpointing). Key: handle 2-minute interruption. Diversify across instance types and AZs. Never for databases or stateful singletons.</em></li>
                    <li><strong>Explain Reserved Instances vs Savings Plans.</strong> <em>RIs: specific instance type/region. Savings Plans: commit $/hr, applies to any instance. Compute SP: most flexible. EC2 SP: deeper discount, specific family. Savings Plans generally better for flexibility.</em></li>
                    <li><strong>How do you implement cost allocation and chargeback?</strong> <em>Tag everything: team, service, environment. Enable Cost Allocation Tags. Per-team dashboards. Budget alerts. Monthly reviews. Anomaly detection. Show unit economics (cost per request, cost per user).</em></li>
                    <li><strong>What is the biggest hidden cost in AWS?</strong> <em>Data transfer. Cross-AZ: $0.01/GB. Cross-region: $0.02/GB. NAT Gateway: $0.045/GB. Internet egress: $0.09/GB. Mitigation: keep traffic in-AZ, VPC endpoints, CloudFront, compress data.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🏗️</span>
                <div className="note__content">
                  <strong>Infrastructure as Code (8 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare Terraform, CloudFormation, and Pulumi.</strong> <em>Terraform: multi-cloud, HCL, mature. CloudFormation: AWS-native, free, StackSets. Pulumi: real programming languages, multi-cloud. CDK: generates CloudFormation. Choose Terraform for multi-cloud, CF for pure AWS with StackSets.</em></li>
                    <li><strong>How do you manage Terraform state safely?</strong> <em>Remote backend (S3 + DynamoDB locking). Encrypt at rest. Separate per environment and component. Never edit manually. Use terraform state mv for refactoring. Enable S3 versioning for recovery.</em></li>
                    <li><strong>What is infrastructure drift and how do you prevent it?</strong> <em>Actual state differs from declared state. Causes: manual console changes, failed applies. Prevention: restrict console to read-only, CI/CD for all changes, regular terraform plan. Detection: scheduled plans, driftctl.</em></li>
                    <li><strong>How would you structure Terraform for a large organization?</strong> <em>Directory per environment per component. Shared modules for common patterns. Remote state with cross-state references. CI/CD per directory. Policy as code. Module versioning. Documentation.</em></li>
                    <li><strong>How do you test Infrastructure as Code?</strong> <em>Static: validate, fmt, tflint, checkov. Plan review in PR. Unit: Terratest. Integration: deploy, verify, destroy. Policy: OPA/Sentinel. All in CI/CD pipeline.</em></li>
                    <li><strong>Explain Terraform modules. What makes a good module?</strong> <em>Reusable configuration packages. Good module: single responsibility, clear inputs/outputs, sensible defaults, version pinned, tested. Anti-patterns: too many resources, hidden dependencies.</em></li>
                    <li><strong>What is the blast radius concept in IaC?</strong> <em>Amount of damage a single change can cause. Minimize by: separating state files, limiting permissions per pipeline. If networking state is separate from compute, bad compute change cannot destroy VPC.</em></li>
                    <li><strong>How do you handle secrets in IaC?</strong> <em>Never in code or state. Use AWS Secrets Manager, SSM Parameter Store, Vault. Reference via data sources. Mark variables as sensitive. Rotate regularly. Audit access.</em></li>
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

              <h3>Architecture Diagrams</h3>
              <ThreeTierArchitectureDiagram />

              <h3>Foundational Reading</h3>
              <ul>
                <li><strong>&quot;The Phoenix Project&quot;</strong> by Gene Kim, Kevin Behr, George Spafford - Novel about DevOps transformation. Essential reading for understanding the cultural shift behind IaC and automation.</li>
                <li><strong>&quot;Site Reliability Engineering&quot;</strong> by Google (Beyer, Jones, Petoff, Murphy) - The definitive guide to SRE practices including monitoring, alerting, incident management, and capacity planning.</li>
                <li><strong>&quot;Designing Data-Intensive Applications&quot;</strong> by Martin Kleppmann - Deep dive into distributed systems fundamentals: replication, partitioning, consistency, and consensus.</li>
                <li><strong>&quot;Terraform: Up & Running&quot;</strong> by Yevgeniy Brikman - Comprehensive guide to Terraform best practices, modules, state management, and team workflows.</li>
                <li><strong>&quot;Cloud Native Infrastructure&quot;</strong> by Justin Garrison, Kris Nova - Infrastructure management using cloud-native patterns, Kubernetes, and automation.</li>
                <li><strong>&quot;The Art of Capacity Planning&quot;</strong> by John Allspaw - Practical approaches to capacity planning for web applications.</li>
              </ul>

              <h3>AWS Well-Architected Framework Pillars</h3>
              <ul>
                <li><strong>Operational Excellence:</strong> Run and monitor systems, continually improve. IaC, CI/CD, observability, incident response.</li>
                <li><strong>Security:</strong> Protect information, systems, and assets. IAM, encryption, security groups, compliance.</li>
                <li><strong>Reliability:</strong> Recover from failures, meet demand. Multi-AZ, auto-scaling, health checks, DR.</li>
                <li><strong>Performance Efficiency:</strong> Use resources efficiently. Right-sizing, caching, CDN, Graviton.</li>
                <li><strong>Cost Optimization:</strong> Avoid unnecessary costs. Reserved capacity, spot, rightsizing, lifecycle policies.</li>
                <li><strong>Sustainability:</strong> Minimize environmental impact. Efficient architectures, serverless, right-sized resources.</li>
              </ul>

              <h3>Online Resources</h3>
              <ul>
                <li><strong>AWS Architecture Center</strong> - Reference architectures, best practices, and whitepapers for every major workload pattern.</li>
                <li><strong>Google Cloud Architecture Framework</strong> - Detailed guidance on reliability, security, and cost optimization.</li>
                <li><strong>Terraform Registry</strong> - Official module registry with thousands of community and verified modules.</li>
                <li><strong>The Cloud Resume Challenge</strong> by Forrest Brazeal - Hands-on project teaching cloud, IaC, CI/CD, and serverless.</li>
                <li><strong>Last Week in AWS (newsletter)</strong> by Corey Quinn - Weekly newsletter covering AWS news, pricing changes, and cost tips.</li>
                <li><strong>Gruntwork Blog</strong> - Deep technical articles on Terraform patterns, module design, and infrastructure best practices.</li>
                <li><strong>HashiCorp Learn</strong> - Official Terraform tutorials from beginner to advanced, including certification preparation.</li>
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
                      <td><strong>IaC</strong></td>
                      <td>Terraform, Pulumi, AWS CDK, CloudFormation, Crossplane</td>
                    </tr>
                    <tr>
                      <td><strong>Configuration Management</strong></td>
                      <td>Ansible, Chef, Puppet, SaltStack</td>
                    </tr>
                    <tr>
                      <td><strong>Container Orchestration</strong></td>
                      <td>Kubernetes (EKS, GKE, AKS), ECS, Docker Swarm, Nomad</td>
                    </tr>
                    <tr>
                      <td><strong>Monitoring</strong></td>
                      <td>Prometheus, Grafana, Datadog, New Relic, CloudWatch</td>
                    </tr>
                    <tr>
                      <td><strong>Logging</strong></td>
                      <td>ELK Stack, Loki, Splunk, CloudWatch Logs, Fluentd</td>
                    </tr>
                    <tr>
                      <td><strong>Tracing</strong></td>
                      <td>Jaeger, Zipkin, AWS X-Ray, Tempo, OpenTelemetry</td>
                    </tr>
                    <tr>
                      <td><strong>Security Scanning</strong></td>
                      <td>Checkov, tfsec, Trivy, Snyk, AWS Inspector</td>
                    </tr>
                    <tr>
                      <td><strong>Cost Management</strong></td>
                      <td>AWS Cost Explorer, Infracost, Kubecost, CloudHealth, Spot.io</td>
                    </tr>
                    <tr>
                      <td><strong>Load Testing</strong></td>
                      <td>k6, Locust, Gatling, JMeter, Artillery</td>
                    </tr>
                    <tr>
                      <td><strong>CI/CD for IaC</strong></td>
                      <td>Atlantis, Spacelift, Env0, Terraform Cloud, GitHub Actions</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Know the fundamentals cold:</strong> Be able to explain VPCs, subnets, security groups, CIDR notation, and routing from memory. Draw network diagrams on a whiteboard.</li>
                    <li><strong>Understand trade-offs:</strong> Every infrastructure decision is a trade-off (cost vs performance, HA vs complexity, managed vs self-managed). Practice articulating these trade-offs clearly.</li>
                    <li><strong>Design for failure:</strong> When designing any system, proactively discuss: What happens when this component fails? How do we detect it? How do we recover? What is the blast radius?</li>
                    <li><strong>Know your numbers:</strong> Memorize key capacity figures (S3 IOPS limits, EBS volume types, ALB limits, instance type specs). Back-of-envelope calculations impress interviewers.</li>
                    <li><strong>Hands-on with IaC:</strong> Build a multi-tier, multi-AZ application with Terraform. Include VPC, ALB, ASG, RDS, ElastiCache, and monitoring. Deploy it, test failover, tear it down.</li>
                    <li><strong>Practice cost estimation:</strong> Be able to estimate monthly costs for a given architecture. Understand data transfer pricing. Know when spot, reserved, or on-demand makes sense.</li>
                    <li><strong>Stay current:</strong> Follow AWS blogs, re:Invent announcements, and HashiCorp updates. Be ready to discuss recent developments like Graviton4, S3 Express One Zone, or new Terraform features.</li>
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

export default InfrastructureFundamentals;
