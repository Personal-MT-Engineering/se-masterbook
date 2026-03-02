import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'service-models', label: 'Cloud Service Models' },
  { id: 'deployment-models', label: 'Deployment Models' },
  { id: 'regions-azs', label: 'Regions & Availability Zones' },
  { id: 'cloud-economics', label: 'Cloud Economics' },
  { id: 'iam', label: 'Identity & Access Management' },
  { id: 'cloud-networking', label: 'Cloud Networking' },
  { id: 'serverless', label: 'Serverless Computing' },
  { id: 'managed-services', label: 'Managed Services Patterns' },
  { id: 'cloud-native', label: 'Cloud-Native Design' },
  { id: 'multi-cloud', label: 'Multi-Cloud Strategy' },
  { id: 'finops', label: 'FinOps' },
  { id: 'cloud-migration', label: 'Cloud Migration' },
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

/* ─── Cloud Service Model Layers Diagram ─── */
function ServiceModelLayersDiagram() {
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
      <div className="diagram-container__title">Cloud Service Model Layers &mdash; Responsibility Boundaries</div>
      <svg viewBox="0 0 780 480" style={{ width: '100%', maxWidth: 780 }}>
        <defs>
          <marker id="sml-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Column headers */}
        <text x={130} y={30} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight={700}>On-Premises</text>
        <text x={290} y={30} textAnchor="middle" fill="#3b82f6" fontSize={12} fontWeight={700}>IaaS</text>
        <text x={450} y={30} textAnchor="middle" fill="#8b5cf6" fontSize={12} fontWeight={700}>PaaS</text>
        <text x={610} y={30} textAnchor="middle" fill="#10b981" fontSize={12} fontWeight={700}>SaaS</text>

        {/* Layer labels on left */}
        <text x={18} y={75} fill="#94a3b8" fontSize={10} fontWeight={600}>Networking</text>
        <text x={18} y={120} fill="#94a3b8" fontSize={10} fontWeight={600}>Storage</text>
        <text x={18} y={165} fill="#94a3b8" fontSize={10} fontWeight={600}>Servers</text>
        <text x={18} y={210} fill="#94a3b8" fontSize={10} fontWeight={600}>Virtualization</text>
        <text x={18} y={255} fill="#94a3b8" fontSize={10} fontWeight={600}>OS</text>
        <text x={18} y={300} fill="#94a3b8" fontSize={10} fontWeight={600}>Middleware</text>
        <text x={18} y={345} fill="#94a3b8" fontSize={10} fontWeight={600}>Runtime</text>
        <text x={18} y={390} fill="#94a3b8" fontSize={10} fontWeight={600}>Data</text>
        <text x={18} y={435} fill="#94a3b8" fontSize={10} fontWeight={600}>Application</text>

        {/* On-Premises column - all "You Manage" */}
        {[60, 105, 150, 195, 240, 285, 330, 375, 420].map((y, i) => (
          <React.Fragment key={`onprem-${i}`}>
            <rect {...blockStyle(`op-${i}`, 75, y, 110, 36, '#ef4444')}
              onMouseEnter={() => setHoveredBlock(`op-${i}`)} onMouseLeave={() => setHoveredBlock(null)} />
            <text x={130} y={y + 22} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>You Manage</text>
          </React.Fragment>
        ))}

        {/* IaaS column - bottom 4 "Provider", top 5 "You Manage" */}
        {[60, 105, 150, 195].map((y, i) => (
          <React.Fragment key={`iaas-prov-${i}`}>
            <motion.rect {...blockStyle(`iaas-p-${i}`, 235, y, 110, 36, '#3b82f6')}
              onMouseEnter={() => setHoveredBlock(`iaas-p-${i}`)} onMouseLeave={() => setHoveredBlock(null)}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 * i }} viewport={{ once: true }} />
            <text x={290} y={y + 22} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>Provider</text>
          </React.Fragment>
        ))}
        {[240, 285, 330, 375, 420].map((y, i) => (
          <React.Fragment key={`iaas-you-${i}`}>
            <rect {...blockStyle(`iaas-y-${i}`, 235, y, 110, 36, '#ef4444')}
              onMouseEnter={() => setHoveredBlock(`iaas-y-${i}`)} onMouseLeave={() => setHoveredBlock(null)} />
            <text x={290} y={y + 22} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>You Manage</text>
          </React.Fragment>
        ))}

        {/* PaaS column - bottom 7 "Provider", top 2 "You Manage" */}
        {[60, 105, 150, 195, 240, 285, 330].map((y, i) => (
          <React.Fragment key={`paas-prov-${i}`}>
            <motion.rect {...blockStyle(`paas-p-${i}`, 395, y, 110, 36, '#8b5cf6')}
              onMouseEnter={() => setHoveredBlock(`paas-p-${i}`)} onMouseLeave={() => setHoveredBlock(null)}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 * i }} viewport={{ once: true }} />
            <text x={450} y={y + 22} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>Provider</text>
          </React.Fragment>
        ))}
        {[375, 420].map((y, i) => (
          <React.Fragment key={`paas-you-${i}`}>
            <rect {...blockStyle(`paas-y-${i}`, 395, y, 110, 36, '#ef4444')}
              onMouseEnter={() => setHoveredBlock(`paas-y-${i}`)} onMouseLeave={() => setHoveredBlock(null)} />
            <text x={450} y={y + 22} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>You Manage</text>
          </React.Fragment>
        ))}

        {/* SaaS column - all "Provider" */}
        {[60, 105, 150, 195, 240, 285, 330, 375, 420].map((y, i) => (
          <React.Fragment key={`saas-${i}`}>
            <motion.rect {...blockStyle(`saas-${i}`, 555, y, 110, 36, '#10b981')}
              onMouseEnter={() => setHoveredBlock(`saas-${i}`)} onMouseLeave={() => setHoveredBlock(null)}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 * i }} viewport={{ once: true }} />
            <text x={610} y={y + 22} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>Provider</text>
          </React.Fragment>
        ))}

        {/* Legend */}
        <rect x={220} y={465} width={14} height={10} rx={2} fill="#ef4444" />
        <text x={240} y={474} fill="#94a3b8" fontSize={10}>You Manage</text>
        <rect x={340} y={465} width={14} height={10} rx={2} fill="#3b82f6" />
        <text x={360} y={474} fill="#94a3b8" fontSize={10}>Cloud Provider Manages</text>
      </svg>
    </div>
  );
}

/* ─── Multi-AZ Architecture Diagram ─── */
function MultiAZDiagram() {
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
      <div className="diagram-container__title">Multi-AZ High Availability Architecture</div>
      <svg viewBox="0 0 800 500" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="az-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Region border */}
        <rect x={60} y={70} width={680} height={410} rx={12} fill="none" stroke="#3b82f6" strokeWidth={2} strokeDasharray="8 4" />
        <text x={400} y={58} textAnchor="middle" fill="#3b82f6" fontSize={14} fontWeight={700}>Region: us-east-1</text>

        {/* Users */}
        <motion.rect {...boxStyle('users', '#64748b')} x={320} y={10} width={160} height={36}
          onMouseEnter={() => setHoveredBlock('users')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={400} y={33} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>Users / DNS</text>

        {/* Load Balancer */}
        <motion.rect {...boxStyle('alb', '#f59e0b')} x={280} y={90} width={240} height={44}
          onMouseEnter={() => setHoveredBlock('alb')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={400} y={112} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Application Load Balancer</text>
        <text x={400} y={127} textAnchor="middle" fill="#fef3c7" fontSize={9}>Cross-AZ distribution</text>

        {/* AZ-1 */}
        <rect x={80} y={160} width={220} height={300} rx={8} fill="#1e293b" stroke="#3b82f6" strokeWidth={1.5} />
        <text x={190} y={182} textAnchor="middle" fill="#93c5fd" fontSize={12} fontWeight={700}>Availability Zone 1</text>

        <motion.rect {...boxStyle('asg1', '#3b82f6')} x={100} y={200} width={180} height={40}
          onMouseEnter={() => setHoveredBlock('asg1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={190} y={224} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Auto Scaling Group</text>

        <motion.rect {...boxStyle('ec2-1a', '#3b82f6')} x={105} y={255} width={80} height={32}
          onMouseEnter={() => setHoveredBlock('ec2-1a')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={145} y={275} textAnchor="middle" fill="#fff" fontSize={9}>Instance A</text>

        <motion.rect {...boxStyle('ec2-1b', '#3b82f6')} x={195} y={255} width={80} height={32}
          onMouseEnter={() => setHoveredBlock('ec2-1b')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={235} y={275} textAnchor="middle" fill="#fff" fontSize={9}>Instance B</text>

        <motion.rect {...boxStyle('db-primary', '#10b981')} x={110} y={310} width={160} height={40}
          onMouseEnter={() => setHoveredBlock('db-primary')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={190} y={330} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>DB Primary (RDS)</text>
        <text x={190} y={344} textAnchor="middle" fill="#d1fae5" fontSize={8}>Read / Write</text>

        <motion.rect {...boxStyle('cache1', '#8b5cf6')} x={110} y={370} width={160} height={36}
          onMouseEnter={() => setHoveredBlock('cache1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={190} y={393} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>ElastiCache Node</text>

        {/* AZ-2 */}
        <rect x={500} y={160} width={220} height={300} rx={8} fill="#1e293b" stroke="#8b5cf6" strokeWidth={1.5} />
        <text x={610} y={182} textAnchor="middle" fill="#c4b5fd" fontSize={12} fontWeight={700}>Availability Zone 2</text>

        <motion.rect {...boxStyle('asg2', '#8b5cf6')} x={520} y={200} width={180} height={40}
          onMouseEnter={() => setHoveredBlock('asg2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={610} y={224} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Auto Scaling Group</text>

        <motion.rect {...boxStyle('ec2-2a', '#8b5cf6')} x={525} y={255} width={80} height={32}
          onMouseEnter={() => setHoveredBlock('ec2-2a')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={565} y={275} textAnchor="middle" fill="#fff" fontSize={9}>Instance C</text>

        <motion.rect {...boxStyle('ec2-2b', '#8b5cf6')} x={615} y={255} width={80} height={32}
          onMouseEnter={() => setHoveredBlock('ec2-2b')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={655} y={275} textAnchor="middle" fill="#fff" fontSize={9}>Instance D</text>

        <motion.rect {...boxStyle('db-standby', '#10b981')} x={530} y={310} width={160} height={40}
          onMouseEnter={() => setHoveredBlock('db-standby')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={610} y={330} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>DB Standby (Replica)</text>
        <text x={610} y={344} textAnchor="middle" fill="#d1fae5" fontSize={8}>Read Only / Failover</text>

        <motion.rect {...boxStyle('cache2', '#8b5cf6')} x={530} y={370} width={160} height={36}
          onMouseEnter={() => setHoveredBlock('cache2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={610} y={393} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>ElastiCache Node</text>

        {/* Replication arrow between DBs */}
        <motion.path d="M 270 330 C 380 330, 420 330, 530 330"
          fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="6 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.6 }} viewport={{ once: true }} />
        <text x={400} y={322} textAnchor="middle" fill="#10b981" fontSize={9} fontWeight={600}>Sync Replication</text>

        {/* ALB to AZs arrows */}
        <line x1={340} y1={134} x2={190} y2={200} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#az-arrow)" />
        <line x1={460} y1={134} x2={610} y2={200} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#az-arrow)" />

        {/* Users to ALB */}
        <line x1={400} y1={46} x2={400} y2={90} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#az-arrow)" />

        {/* S3 */}
        <motion.rect {...boxStyle('s3', '#f59e0b')} x={340} y={430} width={120} height={36}
          onMouseEnter={() => setHoveredBlock('s3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.65 }} viewport={{ once: true }} />
        <text x={400} y={453} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>S3 (Cross-AZ)</text>
      </svg>
    </div>
  );
}

/* ─── Serverless Architecture Diagram ─── */
function ServerlessDiagram() {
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
      <div className="diagram-container__title">Event-Driven Serverless Architecture</div>
      <svg viewBox="0 0 820 400" style={{ width: '100%', maxWidth: 820 }}>
        <defs>
          <marker id="svl-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Event Sources */}
        <text x={75} y={30} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight={700}>Event Sources</text>

        <motion.rect {...boxStyle('api', '#3b82f6')} x={20} y={50} width={110} height={42}
          onMouseEnter={() => setHoveredBlock('api')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={75} y={75} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>API Gateway</text>

        <motion.rect {...boxStyle('queue', '#3b82f6')} x={20} y={110} width={110} height={42}
          onMouseEnter={() => setHoveredBlock('queue')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={75} y={135} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>SQS / SNS</text>

        <motion.rect {...boxStyle('s3evt', '#3b82f6')} x={20} y={170} width={110} height={42}
          onMouseEnter={() => setHoveredBlock('s3evt')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={75} y={195} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>S3 Events</text>

        <motion.rect {...boxStyle('cron', '#3b82f6')} x={20} y={230} width={110} height={42}
          onMouseEnter={() => setHoveredBlock('cron')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={75} y={255} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>CloudWatch Cron</text>

        <motion.rect {...boxStyle('stream', '#3b82f6')} x={20} y={290} width={110} height={42}
          onMouseEnter={() => setHoveredBlock('stream')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={75} y={315} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>DynamoDB Stream</text>

        {/* Lambda Functions */}
        <text x={330} y={30} textAnchor="middle" fill="#f59e0b" fontSize={12} fontWeight={700}>Functions (Lambda)</text>

        <motion.rect {...boxStyle('fn1', '#f59e0b')} x={260} y={80} width={140} height={50}
          onMouseEnter={() => setHoveredBlock('fn1')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={330} y={105} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Auth Handler</text>
        <text x={330} y={120} textAnchor="middle" fill="#fef3c7" fontSize={8}>Node.js 20.x</text>

        <motion.rect {...boxStyle('fn2', '#f59e0b')} x={260} y={155} width={140} height={50}
          onMouseEnter={() => setHoveredBlock('fn2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={330} y={180} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Process Order</text>
        <text x={330} y={195} textAnchor="middle" fill="#fef3c7" fontSize={8}>Python 3.12</text>

        <motion.rect {...boxStyle('fn3', '#f59e0b')} x={260} y={230} width={140} height={50}
          onMouseEnter={() => setHoveredBlock('fn3')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={330} y={255} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Image Resize</text>
        <text x={330} y={270} textAnchor="middle" fill="#fef3c7" fontSize={8}>Go 1.22</text>

        <motion.rect {...boxStyle('fn4', '#f59e0b')} x={260} y={305} width={140} height={50}
          onMouseEnter={() => setHoveredBlock('fn4')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={330} y={330} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>ETL Processor</text>
        <text x={330} y={345} textAnchor="middle" fill="#fef3c7" fontSize={8}>Python 3.12</text>

        {/* Downstream Services */}
        <text x={620} y={30} textAnchor="middle" fill="#10b981" fontSize={12} fontWeight={700}>Downstream Services</text>

        <motion.rect {...boxStyle('dynamo', '#10b981')} x={540} y={60} width={160} height={42}
          onMouseEnter={() => setHoveredBlock('dynamo')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={620} y={85} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>DynamoDB</text>

        <motion.rect {...boxStyle('rds', '#10b981')} x={540} y={120} width={160} height={42}
          onMouseEnter={() => setHoveredBlock('rds')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={620} y={145} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Aurora Serverless</text>

        <motion.rect {...boxStyle('s3out', '#10b981')} x={540} y={180} width={160} height={42}
          onMouseEnter={() => setHoveredBlock('s3out')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={620} y={205} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>S3 Bucket</text>

        <motion.rect {...boxStyle('sns', '#10b981')} x={540} y={240} width={160} height={42}
          onMouseEnter={() => setHoveredBlock('sns')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={620} y={265} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>SNS Notifications</text>

        <motion.rect {...boxStyle('stepfn', '#10b981')} x={540} y={300} width={160} height={42}
          onMouseEnter={() => setHoveredBlock('stepfn')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={620} y={325} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Step Functions</text>

        <motion.rect {...boxStyle('cw', '#10b981')} x={540} y={360} width={160} height={36}
          onMouseEnter={() => setHoveredBlock('cw')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.65 }} viewport={{ once: true }} />
        <text x={620} y={383} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>CloudWatch Logs</text>

        {/* Event source to Lambda arrows */}
        <line x1={130} y1={71} x2={260} y2={100} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#svl-arrow)" />
        <line x1={130} y1={131} x2={260} y2={175} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#svl-arrow)" />
        <line x1={130} y1={191} x2={260} y2={250} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#svl-arrow)" />
        <line x1={130} y1={251} x2={260} y2={180} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#svl-arrow)" />
        <line x1={130} y1={311} x2={260} y2={330} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#svl-arrow)" />

        {/* Lambda to downstream arrows */}
        <line x1={400} y1={100} x2={540} y2={81} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#svl-arrow)" />
        <line x1={400} y1={175} x2={540} y2={141} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#svl-arrow)" />
        <line x1={400} y1={255} x2={540} y2={201} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#svl-arrow)" />
        <line x1={400} y1={175} x2={540} y2={261} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#svl-arrow)" />
        <line x1={400} y1={330} x2={540} y2={321} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#svl-arrow)" />

        {/* All lambdas to CloudWatch */}
        <motion.path d="M 330 355 Q 430 390 540 378"
          fill="none" stroke="#64748b" strokeWidth={1} strokeDasharray="4 2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.7 }} viewport={{ once: true }} />
        <text x={440} y={385} textAnchor="middle" fill="#64748b" fontSize={8}>logs &amp; metrics</text>
      </svg>
    </div>
  );
}

/* ─── Cloud Migration Decision Tree Diagram ─── */
function MigrationDecisionTreeDiagram() {
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Cloud Migration Strategy Decision Flowchart (6 Rs)</div>
      <svg viewBox="0 0 740 520" style={{ width: '100%', maxWidth: 740 }}>
        <defs>
          <marker id="mig-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Start */}
        <motion.rect x={280} y={10} width={180} height={42} rx={20}
          fill={hoveredStep === 'start' ? '#64748b' : '#475569'}
          stroke={hoveredStep === 'start' ? '#fff' : '#64748b'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('start')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} viewport={{ once: true }}
        />
        <text x={370} y={36} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Assess Workload</text>

        {/* Decision: Still needed? */}
        <motion.rect x={290} y={80} width={160} height={50} rx={6}
          fill={hoveredStep === 'd1' ? '#8b5cf6' : '#8b5cf6aa'}
          stroke={hoveredStep === 'd1' ? '#fff' : '#8b5cf6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('d1')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }}
        />
        <text x={370} y={105} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Still needed?</text>
        <text x={370} y={120} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Business value?</text>

        {/* Retire */}
        <motion.rect x={560} y={82} width={130} height={44} rx={8}
          fill={hoveredStep === 'retire' ? '#ef4444' : '#ef4444aa'}
          stroke={hoveredStep === 'retire' ? '#fff' : '#ef4444'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('retire')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }}
        />
        <text x={625} y={108} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Retire</text>
        <text x={625} y={120} textAnchor="middle" fill="#fecaca" fontSize={8}>Decommission</text>

        {/* Decision: SaaS replacement? */}
        <motion.rect x={290} y={160} width={160} height={50} rx={6}
          fill={hoveredStep === 'd2' ? '#8b5cf6' : '#8b5cf6aa'}
          stroke={hoveredStep === 'd2' ? '#fff' : '#8b5cf6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('d2')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }}
        />
        <text x={370} y={185} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>SaaS available?</text>
        <text x={370} y={200} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Commercial replacement?</text>

        {/* Repurchase */}
        <motion.rect x={560} y={162} width={130} height={44} rx={8}
          fill={hoveredStep === 'repurchase' ? '#06b6d4' : '#06b6d4aa'}
          stroke={hoveredStep === 'repurchase' ? '#fff' : '#06b6d4'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('repurchase')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }}
        />
        <text x={625} y={188} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Repurchase</text>
        <text x={625} y={200} textAnchor="middle" fill="#cffafe" fontSize={8}>Move to SaaS</text>

        {/* Decision: Needs changes? */}
        <motion.rect x={290} y={240} width={160} height={50} rx={6}
          fill={hoveredStep === 'd3' ? '#8b5cf6' : '#8b5cf6aa'}
          stroke={hoveredStep === 'd3' ? '#fff' : '#8b5cf6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('d3')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }}
        />
        <text x={370} y={265} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Needs changes?</text>
        <text x={370} y={280} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Architecture fit?</text>

        {/* Decision: Minor or major? */}
        <motion.rect x={290} y={330} width={160} height={50} rx={6}
          fill={hoveredStep === 'd4' ? '#8b5cf6' : '#8b5cf6aa'}
          stroke={hoveredStep === 'd4' ? '#fff' : '#8b5cf6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('d4')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }}
        />
        <text x={370} y={355} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Major rearchitect?</text>
        <text x={370} y={370} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Cloud-native benefits?</text>

        {/* Rehost */}
        <motion.rect x={50} y={242} width={130} height={44} rx={8}
          fill={hoveredStep === 'rehost' ? '#10b981' : '#10b981aa'}
          stroke={hoveredStep === 'rehost' ? '#fff' : '#10b981'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('rehost')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }}
        />
        <text x={115} y={268} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Rehost</text>
        <text x={115} y={280} textAnchor="middle" fill="#d1fae5" fontSize={8}>Lift &amp; Shift</text>

        {/* Retain */}
        <motion.rect x={50} y={332} width={130} height={44} rx={8}
          fill={hoveredStep === 'retain' ? '#64748b' : '#64748baa'}
          stroke={hoveredStep === 'retain' ? '#fff' : '#64748b'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('retain')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }}
        />
        <text x={115} y={358} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Retain</text>
        <text x={115} y={370} textAnchor="middle" fill="#e2e8f0" fontSize={8}>Keep on-prem</text>

        {/* Replatform */}
        <motion.rect x={560} y={332} width={130} height={44} rx={8}
          fill={hoveredStep === 'replatform' ? '#f59e0b' : '#f59e0baa'}
          stroke={hoveredStep === 'replatform' ? '#fff' : '#f59e0b'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('replatform')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }}
        />
        <text x={625} y={358} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Replatform</text>
        <text x={625} y={370} textAnchor="middle" fill="#fef3c7" fontSize={8}>Lift, Tinker &amp; Shift</text>

        {/* Refactor */}
        <motion.rect x={305} y={420} width={130} height={50} rx={8}
          fill={hoveredStep === 'refactor' ? '#3b82f6' : '#3b82f6aa'}
          stroke={hoveredStep === 'refactor' ? '#fff' : '#3b82f6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('refactor')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }}
        />
        <text x={370} y={445} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Refactor</text>
        <text x={370} y={460} textAnchor="middle" fill="#dbeafe" fontSize={8}>Re-architect / Cloud-Native</text>

        {/* Cost/Effort labels */}
        <text x={115} y={300} textAnchor="middle" fill="#10b981" fontSize={8}>Low effort, Low risk</text>
        <text x={625} y={395} textAnchor="middle" fill="#f59e0b" fontSize={8}>Medium effort</text>
        <text x={370} y={485} textAnchor="middle" fill="#3b82f6" fontSize={8}>High effort, High reward</text>

        {/* Arrows */}
        <line x1={370} y1={52} x2={370} y2={80} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#mig-arrow)" />
        <line x1={370} y1={130} x2={370} y2={160} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#mig-arrow)" />
        <text x={360} y={150} fill="#94a3b8" fontSize={9}>Yes</text>
        <line x1={450} y1={105} x2={560} y2={105} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#mig-arrow)" />
        <text x={505} y={97} fill="#ef4444" fontSize={9}>No</text>
        <line x1={450} y1={185} x2={560} y2={185} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#mig-arrow)" />
        <text x={505} y={177} fill="#06b6d4" fontSize={9}>Yes</text>
        <line x1={370} y1={210} x2={370} y2={240} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#mig-arrow)" />
        <text x={360} y={230} fill="#94a3b8" fontSize={9}>No</text>
        <line x1={290} y1={265} x2={180} y2={265} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#mig-arrow)" />
        <text x={240} y={258} fill="#10b981" fontSize={9}>No changes</text>
        <line x1={370} y1={290} x2={370} y2={330} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#mig-arrow)" />
        <text x={360} y={315} fill="#94a3b8" fontSize={9}>Yes</text>
        <line x1={450} y1={355} x2={560} y2={355} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#mig-arrow)" />
        <text x={505} y={347} fill="#f59e0b" fontSize={9}>Minor</text>
        <line x1={370} y1={380} x2={370} y2={420} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#mig-arrow)" />
        <text x={360} y={405} fill="#3b82f6" fontSize={9}>Major</text>

        {/* Retain arrow */}
        <line x1={290} y1={355} x2={180} y2={355} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 3" markerEnd="url(#mig-arrow)" />
        <text x={235} y={347} fill="#64748b" fontSize={8}>Not ready</text>
      </svg>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */
function CloudFundamentals() {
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
            <h1 className="problem-detail__title">Cloud Computing Fundamentals</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 85 min read</span>
              <span className="problem-detail__meta-item">🏢 AWS, Azure, GCP, Meta, Google, Amazon</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">Cloud Architecture</span>
              <span className="tag tag--distributed">Infrastructure</span>
              <span className="tag tag--cloud">Serverless</span>
              <span className="tag tag--scalability">FinOps</span>
              <span className="tag tag--api">Migration</span>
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
                <div className="summary-box__title">Cloud Computing Fundamentals at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      Comprehensive guide covering cloud service models (IaaS, PaaS, SaaS, FaaS), deployment strategies, networking, security, serverless architecture, cloud-native design patterns, multi-cloud strategy, FinOps, and migration methodologies for interviews at top cloud-focused companies.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      Cloud computing is the backbone of modern software engineering. Virtually every system design interview involves cloud architecture decisions. Understanding service models, networking, security boundaries, cost optimization, and migration strategies is essential for senior engineering roles at any major tech company.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">
                      Global cloud market exceeding $600B annually, 30+ AWS regions with 100+ availability zones, millions of VMs, petabyte-scale storage, sub-millisecond network latency within AZs, 99.99% SLA targets, billions of serverless invocations per day.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      IaaS/PaaS/SaaS/FaaS, VPCs, availability zones, IAM, serverless, 12-factor app, containers, Kubernetes, Terraform, FinOps, 6 Rs migration, reserved/spot/on-demand pricing, transit gateway, service mesh, cloud-native patterns.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide progresses from foundational cloud concepts through advanced multi-cloud and FinOps topics. Each section includes theory, practical examples, comparison tables, code snippets, and interview-style questions. Use the table of contents to jump to areas where you need the most preparation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: CLOUD SERVICE MODELS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="service-models">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">☁️</span> Cloud Service Models
              </h2>

              <p>
                Cloud service models define the boundary of responsibility between the cloud provider and the consumer. Understanding where your responsibility begins and ends is critical for security, cost management, and architectural decisions.
              </p>

              <ServiceModelLayersDiagram />

              <h3>IaaS &mdash; Infrastructure as a Service</h3>
              <p>
                IaaS provides virtualized computing resources over the internet. The provider manages physical hardware, networking, and virtualization. You manage everything from the OS upward: operating system, middleware, runtime, data, and applications.
              </p>
              <ul>
                <li><strong>Examples:</strong> AWS EC2, Azure Virtual Machines, Google Compute Engine, DigitalOcean Droplets</li>
                <li><strong>When to use:</strong> Need full control over OS and runtime, legacy applications requiring specific OS configurations, compliance requirements mandating OS-level controls, custom networking configurations</li>
                <li><strong>Drawbacks:</strong> Higher operational overhead, need to patch OS and middleware, capacity planning required</li>
              </ul>

              <h3>PaaS &mdash; Platform as a Service</h3>
              <p>
                PaaS abstracts away the infrastructure and provides a managed platform for deploying applications. The provider manages everything through the runtime. You focus on your application code and data.
              </p>
              <ul>
                <li><strong>Examples:</strong> AWS Elastic Beanstalk, Azure App Service, Google App Engine, Heroku, Cloud Foundry</li>
                <li><strong>When to use:</strong> Rapid application development, standard web applications, teams that want to focus on code not infrastructure, prototyping and MVPs</li>
                <li><strong>Drawbacks:</strong> Limited OS-level control, potential vendor lock-in, may not support all languages or frameworks</li>
              </ul>

              <h3>SaaS &mdash; Software as a Service</h3>
              <p>
                SaaS delivers fully managed software applications over the internet. The provider manages the entire stack. Users consume the application through a web browser or API.
              </p>
              <ul>
                <li><strong>Examples:</strong> Salesforce, Microsoft 365, Google Workspace, Slack, Datadog, Snowflake</li>
                <li><strong>When to use:</strong> Standard business functions (email, CRM, analytics), when you do not want to build or maintain the software, quick time-to-value</li>
                <li><strong>Drawbacks:</strong> Least control and customization, data sovereignty concerns, dependency on vendor availability</li>
              </ul>

              <h3>FaaS &mdash; Function as a Service</h3>
              <p>
                FaaS (a subset of serverless) allows you to deploy individual functions that execute in response to events. The provider manages all infrastructure, scaling, and runtime. You pay only for actual execution time.
              </p>
              <ul>
                <li><strong>Examples:</strong> AWS Lambda, Azure Functions, Google Cloud Functions, Cloudflare Workers</li>
                <li><strong>When to use:</strong> Event-driven workloads, sporadic or unpredictable traffic, microservices with short execution times, background processing, API backends</li>
                <li><strong>Drawbacks:</strong> Cold starts, execution time limits (15 min on Lambda), stateless by design, complex debugging and monitoring</li>
              </ul>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>IaaS</th>
                      <th>PaaS</th>
                      <th>SaaS</th>
                      <th>FaaS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>You Manage</strong></td>
                      <td>OS, middleware, runtime, app, data</td>
                      <td>App, data</td>
                      <td>Nothing (configuration only)</td>
                      <td>Function code only</td>
                    </tr>
                    <tr>
                      <td><strong>Provider Manages</strong></td>
                      <td>Networking, storage, servers, virtualization</td>
                      <td>+ OS, middleware, runtime</td>
                      <td>Entire stack</td>
                      <td>Entire stack + scaling</td>
                    </tr>
                    <tr>
                      <td><strong>Scaling</strong></td>
                      <td>Manual / auto-scaling groups</td>
                      <td>Automatic (platform-managed)</td>
                      <td>Fully automatic</td>
                      <td>Per-request, instant</td>
                    </tr>
                    <tr>
                      <td><strong>Pricing</strong></td>
                      <td>Per hour/second of VM uptime</td>
                      <td>Per app instance / resource unit</td>
                      <td>Per user / per seat</td>
                      <td>Per invocation + duration</td>
                    </tr>
                    <tr>
                      <td><strong>Control</strong></td>
                      <td>High</td>
                      <td>Medium</td>
                      <td>Low</td>
                      <td>Minimal (function-level)</td>
                    </tr>
                    <tr>
                      <td><strong>Ops Overhead</strong></td>
                      <td>High</td>
                      <td>Medium</td>
                      <td>None</td>
                      <td>Very Low</td>
                    </tr>
                    <tr>
                      <td><strong>Vendor Lock-in</strong></td>
                      <td>Low</td>
                      <td>Medium</td>
                      <td>High</td>
                      <td>Medium-High</td>
                    </tr>
                    <tr>
                      <td><strong>Best For</strong></td>
                      <td>Custom infra, legacy apps</td>
                      <td>Web apps, APIs</td>
                      <td>Business tools, analytics</td>
                      <td>Event-driven, glue code</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When asked "which service model would you choose?", always discuss the trade-off between control and operational overhead. IaaS gives you the most control but requires the most management. SaaS requires the least effort but gives you the least flexibility. The right answer depends on the specific requirements: compliance, team skills, time-to-market, and budget.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: DEPLOYMENT MODELS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="deployment-models">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🏗️</span> Cloud Deployment Models
              </h2>

              <p>
                Cloud deployment models define where your infrastructure resides and who has access to it. The choice between public, private, hybrid, and multi-cloud depends on regulatory requirements, performance needs, cost constraints, and organizational risk tolerance.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Description</th>
                      <th>Pros</th>
                      <th>Cons</th>
                      <th>Use Cases</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Public Cloud</strong></td>
                      <td>Infrastructure owned and operated by a cloud provider, shared across multiple tenants</td>
                      <td>No CapEx, elastic scaling, global reach, managed services, pay-as-you-go</td>
                      <td>Less control over physical infrastructure, data sovereignty concerns, potential noisy-neighbor effects</td>
                      <td>Startups, SaaS products, variable workloads, web applications</td>
                    </tr>
                    <tr>
                      <td><strong>Private Cloud</strong></td>
                      <td>Infrastructure dedicated to a single organization, on-premises or hosted by a provider</td>
                      <td>Full control, compliance-friendly, customizable, predictable performance</td>
                      <td>High CapEx, limited scalability, requires specialized staff, slower provisioning</td>
                      <td>Government, healthcare, financial services, classified workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Hybrid Cloud</strong></td>
                      <td>Combination of public and private clouds with orchestration between them</td>
                      <td>Flexibility, cloud-bursting capability, phased migration, best of both worlds</td>
                      <td>Complex networking, dual skill sets needed, data synchronization challenges</td>
                      <td>Enterprise migration, burst capacity, disaster recovery, regulatory compliance with cloud benefits</td>
                    </tr>
                    <tr>
                      <td><strong>Multi-Cloud</strong></td>
                      <td>Using services from multiple public cloud providers simultaneously</td>
                      <td>Avoid vendor lock-in, best-of-breed services, resilience, negotiation leverage</td>
                      <td>Complex operations, inconsistent APIs, higher skill requirements, data egress costs</td>
                      <td>Large enterprises, M&amp;A scenarios, regulatory requirements (data residency)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Terraform example: Hybrid cloud with AWS and on-premises
# Using AWS VPN to connect on-prem data center to VPC

resource "aws_vpn_gateway" "main" {
  vpc_id = aws_vpc.main.id
  tags   = { Name = "hybrid-vpn-gw" }
}

resource "aws_customer_gateway" "onprem" {
  bgp_asn    = 65000
  ip_address = "203.0.113.12"  # On-prem firewall public IP
  type       = "ipsec.1"
  tags       = { Name = "onprem-gateway" }
}

resource "aws_vpn_connection" "hybrid" {
  vpn_gateway_id      = aws_vpn_gateway.main.id
  customer_gateway_id = aws_customer_gateway.onprem.id
  type                = "ipsec.1"
  static_routes_only  = true
  tags                = { Name = "hybrid-vpn-connection" }
}

# Route on-prem traffic through VPN
resource "aws_vpn_connection_route" "onprem_route" {
  vpn_connection_id      = aws_vpn_connection.hybrid.id
  destination_cidr_block = "10.0.0.0/8"  # On-prem CIDR
}`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Hybrid Pitfall:</strong> The biggest mistake teams make with hybrid cloud is underestimating network latency between on-premises and cloud. Synchronous calls between the two environments will add 5-50ms of latency per hop. Design for eventual consistency, use async messaging (SQS, EventBridge), and keep tightly-coupled components in the same environment.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: REGIONS & AVAILABILITY ZONES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="regions-azs">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🌍</span> Regions &amp; Availability Zones
              </h2>

              <p>
                Cloud providers organize their global infrastructure into <strong>Regions</strong> (geographic areas like us-east-1 or eu-west-1) and <strong>Availability Zones (AZs)</strong> (isolated data centers within a region connected by low-latency links). Understanding this hierarchy is essential for designing highly available, low-latency, and compliant systems.
              </p>

              <MultiAZDiagram />

              <h3>Key Concepts</h3>
              <ul>
                <li><strong>Region:</strong> A geographic area containing multiple AZs. Regions are completely independent and isolated from each other. Data does not automatically replicate across regions.</li>
                <li><strong>Availability Zone:</strong> One or more discrete data centers within a region, each with redundant power, networking, and cooling. AZs within a region are connected via high-bandwidth, low-latency links (&lt;2ms).</li>
                <li><strong>Edge Location / PoP:</strong> CDN endpoints for caching content closer to users (CloudFront, Cloud CDN). Hundreds of locations globally.</li>
                <li><strong>Local Zone:</strong> Extension of a region placed closer to large population centers for single-digit millisecond latency (e.g., AWS Local Zones in Los Angeles, Boston).</li>
              </ul>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Provider</th>
                      <th>Regions</th>
                      <th>AZs</th>
                      <th>Edge Locations</th>
                      <th>Notable Features</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>AWS</strong></td>
                      <td>33+</td>
                      <td>105+</td>
                      <td>600+</td>
                      <td>Local Zones, Wavelength (5G edge), Outposts (on-prem)</td>
                    </tr>
                    <tr>
                      <td><strong>Azure</strong></td>
                      <td>60+</td>
                      <td>Varies (3 per most regions)</td>
                      <td>190+</td>
                      <td>Availability Sets, Azure Arc (hybrid), Sovereign clouds</td>
                    </tr>
                    <tr>
                      <td><strong>GCP</strong></td>
                      <td>40+</td>
                      <td>121+</td>
                      <td>187+</td>
                      <td>Global VPC, live migration, custom machine types</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Region Selection Criteria</h3>
              <ol>
                <li><strong>Latency:</strong> Choose the region closest to your users. Use global load balancing and CDN for worldwide audiences.</li>
                <li><strong>Data Residency:</strong> GDPR, HIPAA, and other regulations may require data to stay within specific geographic boundaries. Many countries mandate data sovereignty.</li>
                <li><strong>Service Availability:</strong> Not all services are available in every region. Newer services often launch in us-east-1 or us-west-2 first.</li>
                <li><strong>Pricing:</strong> Prices vary by region. US regions are typically 10-20% cheaper than EU or Asia regions for the same instance type.</li>
                <li><strong>Disaster Recovery:</strong> Use a secondary region for DR. Choose regions that are geographically distant (e.g., us-east-1 + us-west-2).</li>
              </ol>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Multi-AZ vs Multi-Region:</strong> Multi-AZ protects against data center failures within a region (99.99% availability). Multi-Region protects against entire region failures (99.999%+) but is significantly more complex and expensive. Most applications should start with multi-AZ and only add multi-region for mission-critical workloads.
                </div>
              </div>

              <div className="code-block">
{`# AWS CLI: Describe availability zones in a region
aws ec2 describe-availability-zones \\
  --region us-east-1 \\
  --query 'AvailabilityZones[].{Zone:ZoneName,State:State,Type:ZoneType}'

# Output:
# [
#   { "Zone": "us-east-1a", "State": "available", "Type": "availability-zone" },
#   { "Zone": "us-east-1b", "State": "available", "Type": "availability-zone" },
#   { "Zone": "us-east-1c", "State": "available", "Type": "availability-zone" },
#   { "Zone": "us-east-1d", "State": "available", "Type": "availability-zone" },
#   { "Zone": "us-east-1e", "State": "available", "Type": "availability-zone" },
#   { "Zone": "us-east-1f", "State": "available", "Type": "availability-zone" }
# ]

# Important: AZ names are mapped differently per account!
# us-east-1a in Account A may be a different physical DC
# than us-east-1a in Account B. Use AZ IDs for consistency:
# use1-az1, use1-az2, etc.`}
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: CLOUD ECONOMICS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cloud-economics">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">💰</span> Cloud Economics
              </h2>

              <p>
                Understanding cloud economics is essential for making sound architectural decisions. The shift from CapEx (capital expenditure) to OpEx (operational expenditure) fundamentally changes how organizations plan, budget, and optimize IT spending.
              </p>

              <h3>CapEx vs OpEx</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>CapEx (On-Premises)</th>
                      <th>OpEx (Cloud)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Payment Model</strong></td>
                      <td>Large upfront investment</td>
                      <td>Pay-as-you-go, monthly billing</td>
                    </tr>
                    <tr>
                      <td><strong>Accounting</strong></td>
                      <td>Depreciated over 3-5 years</td>
                      <td>Expensed immediately</td>
                    </tr>
                    <tr>
                      <td><strong>Capacity Planning</strong></td>
                      <td>Must provision for peak (overprovisioned)</td>
                      <td>Scale to actual demand</td>
                    </tr>
                    <tr>
                      <td><strong>Lead Time</strong></td>
                      <td>Weeks to months for procurement</td>
                      <td>Seconds to minutes to provision</td>
                    </tr>
                    <tr>
                      <td><strong>Risk</strong></td>
                      <td>Stranded assets if demand drops</td>
                      <td>Runaway costs if ungoverned</td>
                    </tr>
                    <tr>
                      <td><strong>Refresh Cycle</strong></td>
                      <td>3-5 year hardware refresh cycles</td>
                      <td>Always on latest generation</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Cloud Pricing Models</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Description</th>
                      <th>Discount</th>
                      <th>Commitment</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>On-Demand</strong></td>
                      <td>Pay per hour/second with no commitment</td>
                      <td>Baseline (0%)</td>
                      <td>None</td>
                      <td>Variable workloads, development, testing</td>
                    </tr>
                    <tr>
                      <td><strong>Reserved (1yr)</strong></td>
                      <td>Commit to 1 year of usage for a specific instance type/region</td>
                      <td>~30-40%</td>
                      <td>1 year</td>
                      <td>Steady-state production workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Reserved (3yr)</strong></td>
                      <td>Commit to 3 years of usage</td>
                      <td>~50-60%</td>
                      <td>3 years</td>
                      <td>Stable, long-running databases and core services</td>
                    </tr>
                    <tr>
                      <td><strong>Savings Plans</strong></td>
                      <td>Commit to $/hour spend (flexible across instance families)</td>
                      <td>~30-60%</td>
                      <td>1 or 3 years</td>
                      <td>Flexible compute needs, mixed workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Spot / Preemptible</strong></td>
                      <td>Bid on spare capacity, can be interrupted with 2-min notice</td>
                      <td>~60-90%</td>
                      <td>None (interruptible)</td>
                      <td>Batch processing, CI/CD, stateless workloads, ML training</td>
                    </tr>
                    <tr>
                      <td><strong>Dedicated Hosts</strong></td>
                      <td>Physical server dedicated to you</td>
                      <td>Varies</td>
                      <td>Optional</td>
                      <td>Licensing compliance (per-socket, per-core), regulatory</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Cost Comparison: Monthly Spend for m6i.xlarge (us-east-1)"
                data={[
                  { label: 'On-Demand', value: 140, color: '#ef4444' },
                  { label: 'Reserved 1yr (No Upfront)', value: 95, color: '#f59e0b' },
                  { label: 'Reserved 1yr (All Upfront)', value: 85, color: '#f59e0b' },
                  { label: 'Reserved 3yr (All Upfront)', value: 58, color: '#10b981' },
                  { label: 'Savings Plan 1yr', value: 91, color: '#3b82f6' },
                  { label: 'Savings Plan 3yr', value: 55, color: '#3b82f6' },
                  { label: 'Spot (avg)', value: 42, color: '#8b5cf6' },
                ]}
                maxValue={160}
                unit="$/mo"
              />

              <h3>Total Cost of Ownership (TCO) Analysis</h3>
              <p>
                TCO compares the full cost of on-premises infrastructure against cloud. It should include hardware, software licenses, power, cooling, physical space, network, staff, and opportunity cost.
              </p>
              <div className="code-block">
{`# TCO Comparison Framework
# On-Premises (3-year period):
#   Hardware:        $500,000 (servers, storage, networking)
#   Software:        $120,000 (OS licenses, VMware, monitoring)
#   Data Center:     $180,000 (power, cooling, rack space)
#   Staff:           $450,000 (2 FTEs x 3 years)
#   Network:         $108,000 (ISP, bandwidth)
#   Maintenance:     $75,000  (warranty, parts replacement)
#   Total On-Prem:   $1,433,000

# Cloud (3-year period):
#   Compute (RI):    $310,000 (equivalent capacity, reserved)
#   Storage:         $72,000  (S3, EBS)
#   Network:         $48,000  (data transfer, NAT gateway)
#   Managed Services:$96,000  (RDS, ElastiCache, etc.)
#   Staff:           $225,000 (1 FTE x 3 years -- less ops)
#   Support:         $36,000  (Business support plan)
#   Total Cloud:     $787,000

# Savings: ~45% over 3 years
# Plus: faster time-to-market, elastic scaling, innovation`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When discussing cloud costs, always mention hidden costs that many TCO analyses miss: data egress charges (can be 10-15% of total bill), NAT gateway data processing, cross-AZ data transfer, and the cost of cloud expertise (training, certifications). A fair comparison must account for all of these.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: IDENTITY & ACCESS MANAGEMENT
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="iam">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔐</span> Identity &amp; Access Management
              </h2>

              <p>
                IAM is the security foundation of every cloud deployment. It controls who (authentication) can do what (authorization) on which resources. A misconfigured IAM policy is one of the most common causes of cloud security breaches.
              </p>

              <h3>Core IAM Concepts</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Concept</th>
                      <th>AWS</th>
                      <th>Azure</th>
                      <th>GCP</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Identity</strong></td>
                      <td>IAM User / Role</td>
                      <td>Azure AD User / Service Principal</td>
                      <td>Google Account / Service Account</td>
                      <td>Who is making the request</td>
                    </tr>
                    <tr>
                      <td><strong>Policy</strong></td>
                      <td>IAM Policy (JSON)</td>
                      <td>Azure Role Definition</td>
                      <td>IAM Policy Binding</td>
                      <td>What actions are allowed/denied</td>
                    </tr>
                    <tr>
                      <td><strong>Role</strong></td>
                      <td>IAM Role (assumable)</td>
                      <td>Azure Role (RBAC)</td>
                      <td>IAM Role</td>
                      <td>Collection of permissions, attachable to identities</td>
                    </tr>
                    <tr>
                      <td><strong>Group</strong></td>
                      <td>IAM Group</td>
                      <td>Azure AD Group</td>
                      <td>Google Group</td>
                      <td>Collection of users sharing the same permissions</td>
                    </tr>
                    <tr>
                      <td><strong>Federation</strong></td>
                      <td>SAML/OIDC Federation</td>
                      <td>Azure AD B2B/B2C</td>
                      <td>Workforce Identity Federation</td>
                      <td>Use external identity provider (Okta, Active Directory)</td>
                    </tr>
                    <tr>
                      <td><strong>MFA</strong></td>
                      <td>Virtual/Hardware MFA</td>
                      <td>Azure MFA</td>
                      <td>2-Step Verification</td>
                      <td>Second factor for authentication</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Principle of Least Privilege</h3>
              <p>
                The most important IAM principle: grant only the minimum permissions required to perform a task. This limits the blast radius of compromised credentials and reduces the risk of accidental changes.
              </p>

              <div className="code-block">
{`// AWS IAM Policy: Least privilege for S3 access
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowReadSpecificBucket",
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::my-app-data",
        "arn:aws:s3:::my-app-data/*"
      ],
      "Condition": {
        "StringEquals": {
          "aws:RequestedRegion": "us-east-1"
        },
        "IpAddress": {
          "aws:SourceIp": "10.0.0.0/8"
        }
      }
    },
    {
      "Sid": "DenyDeleteOperations",
      "Effect": "Deny",
      "Action": [
        "s3:DeleteObject",
        "s3:DeleteBucket"
      ],
      "Resource": "*"
    }
  ]
}`}
              </div>

              <h3>IAM Best Practices</h3>
              <ul>
                <li><strong>Never use root account:</strong> Create IAM users or roles for all access. Enable MFA on the root account and lock it away.</li>
                <li><strong>Use roles, not long-lived keys:</strong> EC2 instance roles, Lambda execution roles, and OIDC federation eliminate the need for stored credentials.</li>
                <li><strong>Enable CloudTrail / Audit Logs:</strong> Log all API calls for auditing, compliance, and incident response.</li>
                <li><strong>Implement SCPs (Service Control Policies):</strong> Organizational guardrails that apply across all accounts in an AWS Organization.</li>
                <li><strong>Rotate credentials regularly:</strong> Automate key rotation with Secrets Manager or Parameter Store.</li>
                <li><strong>Use permission boundaries:</strong> Set maximum permissions even if a policy tries to grant more.</li>
              </ul>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Modern Best Practice:</strong> Use AWS IAM Identity Center (formerly AWS SSO), Azure AD, or Google Cloud Identity as your centralized identity provider. Federate with your corporate directory (Active Directory, Okta). Assign permissions through permission sets / roles, not individual user policies. This reduces credential sprawl and makes offboarding instant.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: CLOUD NETWORKING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cloud-networking">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🌐</span> Cloud Networking
              </h2>

              <p>
                Cloud networking provides the virtual network fabric that connects your cloud resources, on-premises infrastructure, and the internet. Understanding VPCs, subnets, routing, and connectivity options is essential for building secure, performant architectures.
              </p>

              <h3>Virtual Private Cloud (VPC)</h3>
              <p>
                A VPC is a logically isolated virtual network within a cloud provider. You define its IP address range (CIDR block), create subnets, configure route tables, and control inbound/outbound traffic with security groups and network ACLs.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Concept</th>
                      <th>AWS</th>
                      <th>Azure</th>
                      <th>GCP</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Virtual Network</strong></td>
                      <td>VPC</td>
                      <td>VNet</td>
                      <td>VPC (Global)</td>
                      <td>Isolated network environment</td>
                    </tr>
                    <tr>
                      <td><strong>Subnet</strong></td>
                      <td>Subnet (AZ-specific)</td>
                      <td>Subnet</td>
                      <td>Subnet (Regional)</td>
                      <td>Segment within a VPC</td>
                    </tr>
                    <tr>
                      <td><strong>Firewall</strong></td>
                      <td>Security Groups + NACLs</td>
                      <td>NSGs + Azure Firewall</td>
                      <td>Firewall Rules</td>
                      <td>Traffic filtering</td>
                    </tr>
                    <tr>
                      <td><strong>Peering</strong></td>
                      <td>VPC Peering</td>
                      <td>VNet Peering</td>
                      <td>VPC Network Peering</td>
                      <td>Connect two VPCs privately</td>
                    </tr>
                    <tr>
                      <td><strong>Transit Hub</strong></td>
                      <td>Transit Gateway</td>
                      <td>Virtual WAN / Hub</td>
                      <td>Network Connectivity Center</td>
                      <td>Hub-and-spoke network topology</td>
                    </tr>
                    <tr>
                      <td><strong>Private Connectivity</strong></td>
                      <td>PrivateLink / Interface Endpoint</td>
                      <td>Private Link / Private Endpoint</td>
                      <td>Private Service Connect</td>
                      <td>Access services without public internet</td>
                    </tr>
                    <tr>
                      <td><strong>Load Balancer</strong></td>
                      <td>ALB / NLB / GWLB</td>
                      <td>Azure LB / App Gateway</td>
                      <td>Cloud Load Balancing</td>
                      <td>Distribute traffic across targets</td>
                    </tr>
                    <tr>
                      <td><strong>DNS</strong></td>
                      <td>Route 53</td>
                      <td>Azure DNS</td>
                      <td>Cloud DNS</td>
                      <td>Domain name resolution</td>
                    </tr>
                    <tr>
                      <td><strong>CDN</strong></td>
                      <td>CloudFront</td>
                      <td>Azure CDN / Front Door</td>
                      <td>Cloud CDN</td>
                      <td>Edge caching and acceleration</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
{`# Terraform: VPC with public and private subnets
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true
  tags = { Name = "production-vpc" }
}

resource "aws_subnet" "public_a" {
  vpc_id                  = aws_vpc.main.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "us-east-1a"
  map_public_ip_on_launch = true
  tags = { Name = "public-subnet-a", Tier = "public" }
}

resource "aws_subnet" "private_a" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.10.0/24"
  availability_zone = "us-east-1a"
  tags = { Name = "private-subnet-a", Tier = "private" }
}

# Internet Gateway for public subnets
resource "aws_internet_gateway" "main" {
  vpc_id = aws_vpc.main.id
}

# NAT Gateway for private subnet internet access
resource "aws_nat_gateway" "main" {
  allocation_id = aws_eip.nat.id
  subnet_id     = aws_subnet.public_a.id
}

# Security Group: Web tier
resource "aws_security_group" "web" {
  vpc_id = aws_vpc.main.id
  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}`}
              </div>

              <h3>Service Mesh</h3>
              <p>
                A service mesh (Istio, Linkerd, AWS App Mesh, Consul Connect) provides a dedicated infrastructure layer for handling service-to-service communication. It manages traffic routing, load balancing, encryption (mTLS), observability, and access policies without changing application code.
              </p>
              <ul>
                <li><strong>Data Plane:</strong> Sidecar proxies (Envoy) deployed alongside each service instance, intercepting all network traffic</li>
                <li><strong>Control Plane:</strong> Centralized configuration management (Istiod), distributes policies and certificates to sidecars</li>
                <li><strong>When to use:</strong> Many microservices (&gt;20), need zero-trust networking, complex traffic management (canary, A/B), multi-language services</li>
                <li><strong>When to avoid:</strong> Small number of services, monolith, latency-sensitive (&lt;1ms), team lacks Kubernetes expertise</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Networking Cost Trap:</strong> Data transfer costs are one of the biggest surprises in cloud billing. Key costs to watch: (1) Data egress to the internet ($0.09/GB on AWS), (2) Cross-AZ data transfer ($0.01/GB each way), (3) NAT Gateway data processing ($0.045/GB), (4) Cross-region data transfer ($0.02/GB). Use VPC endpoints to avoid NAT costs for AWS service traffic, and keep chatty services in the same AZ when possible.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: SERVERLESS COMPUTING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="serverless">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚡</span> Serverless Computing
              </h2>

              <p>
                Serverless computing abstracts away all server management. You deploy code or containers, and the cloud provider automatically handles provisioning, scaling, patching, and availability. You pay only for actual usage, not idle capacity.
              </p>

              <ServerlessDiagram />

              <h3>AWS Lambda Deep Dive</h3>
              <p>AWS Lambda is the most widely adopted serverless compute platform. Understanding its internals is critical for interviews.</p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>AWS Lambda</th>
                      <th>Azure Functions</th>
                      <th>Google Cloud Functions</th>
                      <th>Cloudflare Workers</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Max Timeout</strong></td>
                      <td>15 minutes</td>
                      <td>Unlimited (Premium plan)</td>
                      <td>60 minutes (2nd gen)</td>
                      <td>30 seconds (free) / 15 min</td>
                    </tr>
                    <tr>
                      <td><strong>Max Memory</strong></td>
                      <td>10,240 MB</td>
                      <td>14,336 MB</td>
                      <td>32,768 MB (2nd gen)</td>
                      <td>128 MB</td>
                    </tr>
                    <tr>
                      <td><strong>Cold Start</strong></td>
                      <td>100ms-2s (runtime dependent)</td>
                      <td>1-10s (Consumption plan)</td>
                      <td>100ms-1s</td>
                      <td>&lt;5ms (V8 isolates)</td>
                    </tr>
                    <tr>
                      <td><strong>Concurrency</strong></td>
                      <td>1000 default (adjustable)</td>
                      <td>200 per instance</td>
                      <td>3000 per function</td>
                      <td>Unlimited</td>
                    </tr>
                    <tr>
                      <td><strong>Container Support</strong></td>
                      <td>Yes (up to 10 GB image)</td>
                      <td>Yes</td>
                      <td>Yes (Cloud Run)</td>
                      <td>No (V8 isolates only)</td>
                    </tr>
                    <tr>
                      <td><strong>Languages</strong></td>
                      <td>Node, Python, Java, Go, .NET, Ruby, custom</td>
                      <td>C#, JS, Python, Java, PowerShell</td>
                      <td>Node, Python, Go, Java, .NET, Ruby, PHP</td>
                      <td>JavaScript, TypeScript, Rust (WASM)</td>
                    </tr>
                    <tr>
                      <td><strong>Pricing (per 1M req)</strong></td>
                      <td>$0.20</td>
                      <td>$0.20</td>
                      <td>$0.40</td>
                      <td>$0.50 (free: 100K/day)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Cold Starts</h3>
              <p>
                A cold start occurs when a new execution environment must be initialized for a Lambda function. This includes downloading code, starting the runtime, and running initialization code outside the handler.
              </p>

              <div className="code-block">
{`# AWS Lambda handler with best practices
import json
import boto3
import os

# Initialize outside handler (reused across invocations)
dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table(os.environ['TABLE_NAME'])

def handler(event, context):
    """Process API Gateway event."""
    try:
        body = json.loads(event.get('body', '{}'))
        user_id = body.get('userId')

        if not user_id:
            return {
                'statusCode': 400,
                'headers': {'Content-Type': 'application/json'},
                'body': json.dumps({'error': 'userId is required'})
            }

        response = table.get_item(Key={'userId': user_id})
        item = response.get('Item')

        if not item:
            return {
                'statusCode': 404,
                'body': json.dumps({'error': 'User not found'})
            }

        return {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps(item, default=str)
        }
    except Exception as e:
        print(f"Error: {str(e)}")
        return {
            'statusCode': 500,
            'body': json.dumps({'error': 'Internal server error'})
        }`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>When NOT to use serverless:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Long-running processes:</strong> Lambda has a 15-minute timeout. Use Step Functions, ECS/Fargate, or Batch for longer tasks.</li>
                    <li><strong>Stateful workloads:</strong> Functions are ephemeral. Use DynamoDB, ElastiCache, or S3 for state.</li>
                    <li><strong>High-throughput, low-latency:</strong> Cold starts add unpredictable latency. Use containers or VMs for consistent sub-5ms response times.</li>
                    <li><strong>GPU workloads:</strong> Lambda does not support GPU. Use EC2 with GPU instances or SageMaker.</li>
                    <li><strong>Heavy compute:</strong> At sustained high load, containers or VMs are cheaper than Lambda (crossover point varies).</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: MANAGED SERVICES PATTERNS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="managed-services">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔧</span> Managed Services Patterns
              </h2>

              <p>
                Cloud providers offer managed versions of nearly every infrastructure component: databases, caches, message queues, search engines, and more. The decision between managed and self-hosted involves trade-offs between cost, control, operational overhead, and vendor lock-in.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Service Category</th>
                      <th>AWS Managed</th>
                      <th>Azure Managed</th>
                      <th>GCP Managed</th>
                      <th>Self-Hosted Alternative</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Relational DB</strong></td>
                      <td>RDS, Aurora</td>
                      <td>Azure SQL, Cosmos DB (Postgres)</td>
                      <td>Cloud SQL, AlloyDB</td>
                      <td>PostgreSQL, MySQL on EC2</td>
                    </tr>
                    <tr>
                      <td><strong>NoSQL DB</strong></td>
                      <td>DynamoDB</td>
                      <td>Cosmos DB</td>
                      <td>Firestore, Bigtable</td>
                      <td>MongoDB, Cassandra on EC2</td>
                    </tr>
                    <tr>
                      <td><strong>Cache</strong></td>
                      <td>ElastiCache (Redis/Memcached)</td>
                      <td>Azure Cache for Redis</td>
                      <td>Memorystore</td>
                      <td>Redis, Memcached on EC2</td>
                    </tr>
                    <tr>
                      <td><strong>Message Queue</strong></td>
                      <td>SQS, SNS, EventBridge</td>
                      <td>Service Bus, Event Grid</td>
                      <td>Pub/Sub</td>
                      <td>RabbitMQ, Kafka on EC2</td>
                    </tr>
                    <tr>
                      <td><strong>Streaming</strong></td>
                      <td>Kinesis, MSK</td>
                      <td>Event Hubs</td>
                      <td>Dataflow</td>
                      <td>Apache Kafka on EC2</td>
                    </tr>
                    <tr>
                      <td><strong>Search</strong></td>
                      <td>OpenSearch Service</td>
                      <td>Azure AI Search</td>
                      <td>Vertex AI Search</td>
                      <td>Elasticsearch, Solr on EC2</td>
                    </tr>
                    <tr>
                      <td><strong>Container Orchestration</strong></td>
                      <td>EKS, ECS, Fargate</td>
                      <td>AKS</td>
                      <td>GKE</td>
                      <td>Self-managed Kubernetes</td>
                    </tr>
                    <tr>
                      <td><strong>ML Platform</strong></td>
                      <td>SageMaker</td>
                      <td>Azure ML</td>
                      <td>Vertex AI</td>
                      <td>Kubeflow, MLflow on EC2</td>
                    </tr>
                    <tr>
                      <td><strong>Data Warehouse</strong></td>
                      <td>Redshift</td>
                      <td>Synapse Analytics</td>
                      <td>BigQuery</td>
                      <td>ClickHouse, Presto on EC2</td>
                    </tr>
                    <tr>
                      <td><strong>Object Storage</strong></td>
                      <td>S3</td>
                      <td>Blob Storage</td>
                      <td>Cloud Storage</td>
                      <td>MinIO on EC2</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Managed vs Self-Hosted Decision Framework</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Factor</th>
                      <th>Managed Service</th>
                      <th>Self-Hosted</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Operational Overhead</strong></td>
                      <td>Low (provider handles patching, backups, HA)</td>
                      <td>High (your team manages everything)</td>
                    </tr>
                    <tr>
                      <td><strong>Cost at Scale</strong></td>
                      <td>Higher per-unit cost, but less staff needed</td>
                      <td>Lower per-unit cost, but more staff needed</td>
                    </tr>
                    <tr>
                      <td><strong>Customization</strong></td>
                      <td>Limited to provider configuration options</td>
                      <td>Full control over configuration and tuning</td>
                    </tr>
                    <tr>
                      <td><strong>Vendor Lock-in</strong></td>
                      <td>Higher (proprietary APIs, data formats)</td>
                      <td>Lower (standard APIs, portable data)</td>
                    </tr>
                    <tr>
                      <td><strong>Security Patching</strong></td>
                      <td>Automatic (provider-managed)</td>
                      <td>Manual (your responsibility)</td>
                    </tr>
                    <tr>
                      <td><strong>Performance Tuning</strong></td>
                      <td>Limited to exposed knobs</td>
                      <td>Full access to all configuration parameters</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Rule of Thumb:</strong> Start with managed services unless you have a specific reason not to. The operational savings almost always outweigh the higher per-unit cost, especially for teams under 50 engineers. Consider self-hosted only when you need (1) specific version/plugin requirements, (2) cost optimization at very large scale (&gt;$100K/month for that service), or (3) multi-cloud portability.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: CLOUD-NATIVE DESIGN
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cloud-native">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🏛️</span> Cloud-Native Design
              </h2>

              <p>
                Cloud-native applications are designed from the ground up to exploit the advantages of the cloud: elasticity, resilience, observability, and automation. They follow principles from the 12-Factor App methodology, use microservices and containers, and leverage infrastructure as code.
              </p>

              <h3>The 12-Factor App</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Factor</th>
                      <th>Principle</th>
                      <th>Cloud Implementation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>1</td><td><strong>Codebase</strong></td><td>One codebase tracked in version control, many deploys</td><td>Git repo per service, CI/CD pipelines</td></tr>
                    <tr><td>2</td><td><strong>Dependencies</strong></td><td>Explicitly declare and isolate dependencies</td><td>Dockerfile, requirements.txt, package.json</td></tr>
                    <tr><td>3</td><td><strong>Config</strong></td><td>Store config in the environment</td><td>Environment variables, Parameter Store, Secrets Manager</td></tr>
                    <tr><td>4</td><td><strong>Backing Services</strong></td><td>Treat backing services as attached resources</td><td>Connection strings via env vars, easily swap RDS endpoints</td></tr>
                    <tr><td>5</td><td><strong>Build, Release, Run</strong></td><td>Strictly separate build and run stages</td><td>CI builds image, CD deploys to staging/prod</td></tr>
                    <tr><td>6</td><td><strong>Processes</strong></td><td>Execute the app as stateless processes</td><td>Stateless containers, external session stores (Redis)</td></tr>
                    <tr><td>7</td><td><strong>Port Binding</strong></td><td>Export services via port binding</td><td>Container exposes port, ALB routes traffic</td></tr>
                    <tr><td>8</td><td><strong>Concurrency</strong></td><td>Scale out via the process model</td><td>Horizontal auto-scaling, Kubernetes HPA</td></tr>
                    <tr><td>9</td><td><strong>Disposability</strong></td><td>Maximize robustness with fast startup and graceful shutdown</td><td>Health checks, SIGTERM handling, rolling deploys</td></tr>
                    <tr><td>10</td><td><strong>Dev/Prod Parity</strong></td><td>Keep development, staging, and production as similar as possible</td><td>Same Docker images, Terraform for all envs</td></tr>
                    <tr><td>11</td><td><strong>Logs</strong></td><td>Treat logs as event streams</td><td>stdout to CloudWatch/Datadog, structured JSON logging</td></tr>
                    <tr><td>12</td><td><strong>Admin Processes</strong></td><td>Run admin/management tasks as one-off processes</td><td>ECS tasks, Kubernetes Jobs, Lambda</td></tr>
                  </tbody>
                </table>
              </div>

              <h3>Containers and Kubernetes</h3>
              <div className="code-block">
{`# Kubernetes Deployment with best practices
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-service
  labels:
    app: api-service
    version: v2.1.0
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
  selector:
    matchLabels:
      app: api-service
  template:
    metadata:
      labels:
        app: api-service
    spec:
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: DoNotSchedule
          labelSelector:
            matchLabels:
              app: api-service
      containers:
        - name: api
          image: 123456789.dkr.ecr.us-east-1.amazonaws.com/api:v2.1.0
          ports:
            - containerPort: 8080
          resources:
            requests:
              cpu: "250m"
              memory: "512Mi"
            limits:
              cpu: "1000m"
              memory: "1Gi"
          livenessProbe:
            httpGet:
              path: /healthz
              port: 8080
            initialDelaySeconds: 10
            periodSeconds: 15
          readinessProbe:
            httpGet:
              path: /ready
              port: 8080
            initialDelaySeconds: 5
            periodSeconds: 10
          env:
            - name: DB_HOST
              valueFrom:
                secretKeyRef:
                  name: db-credentials
                  key: host
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-service-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-service
  minReplicas: 3
  maxReplicas: 50
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70`}
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Containers vs Serverless:</strong> Containers give you more control over the runtime and are cost-effective for steady-state workloads. Serverless (Lambda/Cloud Functions) is better for event-driven, sporadic workloads. Many production systems use both: serverless for API handlers and event processing, containers for long-running services and batch jobs.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: MULTI-CLOUD STRATEGY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="multi-cloud">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔀</span> Multi-Cloud Strategy
              </h2>

              <p>
                Multi-cloud strategy involves using services from two or more cloud providers. While it adds complexity, it can provide resilience, negotiation leverage, and access to best-of-breed services. The key is having the right abstraction layers.
              </p>

              <h3>Cloud Provider Comparison (20 Service Categories)</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>AWS</th>
                      <th>Azure</th>
                      <th>GCP</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>Compute (VMs)</strong></td><td>EC2</td><td>Virtual Machines</td><td>Compute Engine</td></tr>
                    <tr><td><strong>Serverless Compute</strong></td><td>Lambda</td><td>Functions</td><td>Cloud Functions / Cloud Run</td></tr>
                    <tr><td><strong>Container Orchestration</strong></td><td>EKS / ECS</td><td>AKS</td><td>GKE</td></tr>
                    <tr><td><strong>Object Storage</strong></td><td>S3</td><td>Blob Storage</td><td>Cloud Storage</td></tr>
                    <tr><td><strong>Block Storage</strong></td><td>EBS</td><td>Managed Disks</td><td>Persistent Disks</td></tr>
                    <tr><td><strong>File Storage</strong></td><td>EFS</td><td>Azure Files</td><td>Filestore</td></tr>
                    <tr><td><strong>Relational DB</strong></td><td>RDS / Aurora</td><td>Azure SQL / Cosmos DB (PG)</td><td>Cloud SQL / AlloyDB / Spanner</td></tr>
                    <tr><td><strong>NoSQL DB</strong></td><td>DynamoDB</td><td>Cosmos DB</td><td>Firestore / Bigtable</td></tr>
                    <tr><td><strong>Data Warehouse</strong></td><td>Redshift</td><td>Synapse Analytics</td><td>BigQuery</td></tr>
                    <tr><td><strong>Caching</strong></td><td>ElastiCache</td><td>Azure Cache for Redis</td><td>Memorystore</td></tr>
                    <tr><td><strong>Message Queue</strong></td><td>SQS / SNS</td><td>Service Bus / Event Grid</td><td>Pub/Sub</td></tr>
                    <tr><td><strong>Stream Processing</strong></td><td>Kinesis / MSK</td><td>Event Hubs / Stream Analytics</td><td>Dataflow</td></tr>
                    <tr><td><strong>IAM</strong></td><td>IAM / Identity Center</td><td>Azure AD (Entra ID)</td><td>Cloud IAM</td></tr>
                    <tr><td><strong>CDN</strong></td><td>CloudFront</td><td>Front Door / CDN</td><td>Cloud CDN</td></tr>
                    <tr><td><strong>DNS</strong></td><td>Route 53</td><td>Azure DNS / Traffic Manager</td><td>Cloud DNS</td></tr>
                    <tr><td><strong>IaC</strong></td><td>CloudFormation / CDK</td><td>ARM Templates / Bicep</td><td>Deployment Manager</td></tr>
                    <tr><td><strong>CI/CD</strong></td><td>CodePipeline / CodeBuild</td><td>Azure DevOps</td><td>Cloud Build</td></tr>
                    <tr><td><strong>Monitoring</strong></td><td>CloudWatch / X-Ray</td><td>Azure Monitor / App Insights</td><td>Cloud Monitoring / Trace</td></tr>
                    <tr><td><strong>ML/AI</strong></td><td>SageMaker / Bedrock</td><td>Azure ML / OpenAI Service</td><td>Vertex AI</td></tr>
                    <tr><td><strong>API Management</strong></td><td>API Gateway</td><td>API Management</td><td>Apigee / API Gateway</td></tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Global Cloud Market Share (2025 Revenue, % of IaaS+PaaS)"
                data={[
                  { label: 'AWS', value: 31, color: '#f59e0b' },
                  { label: 'Azure', value: 25, color: '#3b82f6' },
                  { label: 'GCP', value: 11, color: '#ef4444' },
                  { label: 'Alibaba Cloud', value: 4, color: '#8b5cf6' },
                  { label: 'Oracle Cloud', value: 3, color: '#10b981' },
                  { label: 'IBM Cloud', value: 2, color: '#06b6d4' },
                  { label: 'Others', value: 24, color: '#64748b' },
                ]}
                maxValue={35}
                unit="%"
              />

              <h3>Abstraction Layers and Terraform</h3>
              <div className="code-block">
{`# Terraform multi-cloud: Same module pattern across providers

# --- AWS ---
module "aws_cluster" {
  source        = "./modules/kubernetes"
  provider_type = "aws"

  cluster_name       = "production-us"
  node_count         = 5
  instance_type      = "m6i.xlarge"
  kubernetes_version = "1.29"
  region             = "us-east-1"
}

# --- GCP ---
module "gcp_cluster" {
  source        = "./modules/kubernetes"
  provider_type = "gcp"

  cluster_name       = "production-eu"
  node_count         = 5
  instance_type      = "e2-standard-4"
  kubernetes_version = "1.29"
  region             = "europe-west1"
}

# Portability patterns:
# 1. Use Kubernetes (EKS/AKS/GKE) for compute portability
# 2. Use Terraform for infrastructure portability
# 3. Use standard interfaces (S3 API -> MinIO for multi-cloud)
# 4. Use open-source data stores (PostgreSQL, Redis, Kafka)
# 5. Abstract provider SDKs behind interfaces in application code`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Multi-Cloud Reality Check:</strong> True multi-cloud (identical workloads on multiple clouds) is expensive and complex. Most "multi-cloud" in practice is: (1) Different workloads on different clouds (best-of-breed), (2) One primary cloud + one for DR, or (3) Inherited from acquisitions. Do not adopt multi-cloud just to "avoid lock-in" -- the operational overhead often exceeds the lock-in risk. Focus on data portability (open formats, standard APIs) rather than infrastructure portability.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: FINOPS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="finops">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📊</span> FinOps
              </h2>

              <p>
                FinOps (Financial Operations) is the practice of bringing financial accountability to cloud spending. It combines engineering, finance, and business teams to make data-driven spending decisions and maximize the value of cloud investments.
              </p>

              <h3>FinOps Lifecycle</h3>
              <ol>
                <li><strong>Inform:</strong> Provide visibility into cloud costs -- who is spending what, on which resources, for which projects. Implement cost allocation tags, showback/chargeback.</li>
                <li><strong>Optimize:</strong> Identify and act on optimization opportunities -- right-sizing, reserved instances, spot usage, idle resource cleanup, storage tiering.</li>
                <li><strong>Operate:</strong> Continuous governance -- budgets, alerts, automated policies, regular reviews, team accountability.</li>
              </ol>

              <h3>Cost Allocation and Tagging</h3>
              <div className="code-block">
{`# Mandatory tagging strategy for cost allocation
# Every resource MUST have these tags:

resource "aws_instance" "web" {
  ami           = "ami-0abcdef1234567890"
  instance_type = "m6i.large"

  tags = {
    # Required tags (enforced by SCP / Tag Policy)
    Environment  = "production"         # prod, staging, dev
    Team         = "platform-eng"       # Owning team
    Service      = "api-gateway"        # Logical service name
    CostCenter   = "CC-1234"            # Finance cost center
    Project      = "checkout-v2"        # Project / initiative
    ManagedBy    = "terraform"          # IaC tool

    # Optional but recommended
    DataClass    = "confidential"       # Data classification
    Compliance   = "pci-dss"            # Compliance requirement
    AutoShutdown = "true"               # For dev/staging
  }
}`}
              </div>

              <h3>Key FinOps Practices</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Practice</th>
                      <th>Description</th>
                      <th>Tool Examples</th>
                      <th>Impact</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Right-sizing</strong></td>
                      <td>Match instance types to actual usage (CPU, memory)</td>
                      <td>AWS Compute Optimizer, Datadog, CloudHealth</td>
                      <td>20-40% savings on compute</td>
                    </tr>
                    <tr>
                      <td><strong>Reserved Instances</strong></td>
                      <td>Commit to 1-3 year usage for predictable workloads</td>
                      <td>AWS Cost Explorer, Azure Advisor</td>
                      <td>30-60% savings vs on-demand</td>
                    </tr>
                    <tr>
                      <td><strong>Spot/Preemptible</strong></td>
                      <td>Use spare capacity for fault-tolerant workloads</td>
                      <td>Spot.io, Karpenter, AWS Batch</td>
                      <td>60-90% savings on eligible workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Idle Resource Cleanup</strong></td>
                      <td>Terminate unused instances, unattached volumes, old snapshots</td>
                      <td>AWS Trusted Advisor, custom scripts</td>
                      <td>5-15% overall savings</td>
                    </tr>
                    <tr>
                      <td><strong>Storage Tiering</strong></td>
                      <td>Move infrequently accessed data to cheaper tiers</td>
                      <td>S3 Lifecycle Policies, Intelligent-Tiering</td>
                      <td>40-80% savings on storage</td>
                    </tr>
                    <tr>
                      <td><strong>Anomaly Detection</strong></td>
                      <td>Alert on unexpected cost spikes</td>
                      <td>AWS Cost Anomaly Detection, Kubecost</td>
                      <td>Prevents runaway costs</td>
                    </tr>
                    <tr>
                      <td><strong>Budget Alerts</strong></td>
                      <td>Set spending limits with automated notifications</td>
                      <td>AWS Budgets, Azure Cost Management</td>
                      <td>Early warning system</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>FinOps Quick Wins:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Shut down dev/staging at night:</strong> Schedule non-production instances to stop outside business hours. Saves ~65% on those resources.</li>
                    <li><strong>Use S3 Intelligent-Tiering:</strong> Automatically moves objects between access tiers. No retrieval fees, minimal cost per monitored object.</li>
                    <li><strong>Review unused Elastic IPs:</strong> $3.65/month each when not attached. Small individually, adds up across accounts.</li>
                    <li><strong>Delete old snapshots:</strong> EBS snapshots from terminated instances are often forgotten. Run monthly cleanup.</li>
                    <li><strong>Use Graviton (ARM) instances:</strong> 20% cheaper and 40% better price-performance than x86 equivalents for most workloads.</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 13: CLOUD MIGRATION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cloud-migration">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🚀</span> Cloud Migration
              </h2>

              <p>
                Cloud migration is the process of moving applications, data, and infrastructure from on-premises (or one cloud) to a cloud environment. AWS defines the "6 Rs" as the core migration strategies, each suited to different application characteristics and business goals.
              </p>

              <MigrationDecisionTreeDiagram />

              <h3>The 6 Rs of Cloud Migration</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>Description</th>
                      <th>Effort</th>
                      <th>Risk</th>
                      <th>Cost</th>
                      <th>Cloud Benefits</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Rehost</strong> (Lift &amp; Shift)</td>
                      <td>Move as-is to cloud VMs without code changes</td>
                      <td>Low</td>
                      <td>Low</td>
                      <td>Medium</td>
                      <td>Minimal (just IaaS)</td>
                      <td>Legacy apps, quick migration deadlines</td>
                    </tr>
                    <tr>
                      <td><strong>Replatform</strong> (Lift, Tinker &amp; Shift)</td>
                      <td>Minor optimizations (e.g., move DB to RDS)</td>
                      <td>Medium-Low</td>
                      <td>Low-Medium</td>
                      <td>Medium</td>
                      <td>Moderate (managed services)</td>
                      <td>Databases, middleware, standard workloads</td>
                    </tr>
                    <tr>
                      <td><strong>Repurchase</strong> (Drop &amp; Shop)</td>
                      <td>Replace with SaaS product</td>
                      <td>Medium</td>
                      <td>Medium</td>
                      <td>Variable</td>
                      <td>High (fully managed)</td>
                      <td>Commodity software (email, CRM, HR)</td>
                    </tr>
                    <tr>
                      <td><strong>Refactor</strong> (Re-architect)</td>
                      <td>Redesign for cloud-native (microservices, serverless)</td>
                      <td>High</td>
                      <td>Medium-High</td>
                      <td>High upfront</td>
                      <td>Maximum (cloud-native)</td>
                      <td>Core business apps, high-growth products</td>
                    </tr>
                    <tr>
                      <td><strong>Retire</strong></td>
                      <td>Decommission applications no longer needed</td>
                      <td>Low</td>
                      <td>Low</td>
                      <td>Saves money</td>
                      <td>N/A</td>
                      <td>Redundant, obsolete applications</td>
                    </tr>
                    <tr>
                      <td><strong>Retain</strong> (Revisit)</td>
                      <td>Keep on-premises for now, migrate later</td>
                      <td>None</td>
                      <td>None</td>
                      <td>Ongoing on-prem cost</td>
                      <td>None</td>
                      <td>Mainframes, recently upgraded hardware</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Migration Process</h3>
              <ol>
                <li><strong>Assessment:</strong> Discover all applications, dependencies, and data flows. Tools: AWS Migration Hub, Azure Migrate, Google Cloud Migrate. Build an application portfolio with business criticality.</li>
                <li><strong>Planning:</strong> Assign a migration strategy (R) to each application. Define waves (groups of related applications migrated together). Establish a landing zone (VPC, IAM, networking baseline).</li>
                <li><strong>Migration:</strong> Execute the migration wave-by-wave. Use tools like AWS Application Migration Service (MGN), Azure Migrate, Database Migration Service for data. Test thoroughly before cutover.</li>
                <li><strong>Optimization:</strong> Post-migration, optimize for cloud: right-size instances, adopt managed services, implement auto-scaling, apply reserved pricing.</li>
              </ol>

              <div className="code-block">
{`# Database migration with AWS DMS (Data Migration Service)
resource "aws_dms_replication_instance" "main" {
  replication_instance_class  = "dms.r5.large"
  allocated_storage           = 100
  multi_az                    = true
  publicly_accessible         = false
  vpc_security_group_ids      = [aws_security_group.dms.id]
  replication_subnet_group_id = aws_dms_replication_subnet_group.main.id
}

resource "aws_dms_endpoint" "source" {
  endpoint_id   = "source-oracle"
  endpoint_type = "source"
  engine_name   = "oracle"
  server_name   = "10.0.1.100"          # On-prem Oracle DB
  port          = 1521
  database_name = "ORCL"
  username      = "dms_user"
  password      = var.source_db_password
}

resource "aws_dms_endpoint" "target" {
  endpoint_id   = "target-aurora-pg"
  endpoint_type = "target"
  engine_name   = "aurora-postgresql"
  server_name   = aws_rds_cluster.aurora.endpoint
  port          = 5432
  database_name = "appdb"
  username      = "dms_user"
  password      = var.target_db_password
}

resource "aws_dms_replication_task" "migrate" {
  migration_type           = "full-load-and-cdc"
  replication_instance_arn = aws_dms_replication_instance.main.replication_instance_arn
  source_endpoint_arn      = aws_dms_endpoint.source.endpoint_arn
  target_endpoint_arn      = aws_dms_endpoint.target.endpoint_arn
  table_mappings           = file("table-mappings.json")
}`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When asked about migration, always discuss the "strangler fig" pattern for refactoring: gradually replace components of a monolith with cloud-native services, routing traffic between old and new. This is safer than a "big bang" rewrite. Start with the easiest, lowest-risk components. Use a facade (API Gateway) to route traffic between old and new systems during the transition.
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
                These questions cover the full spectrum of cloud computing interview topics. Each question includes a brief answer hint to guide your preparation. Practice explaining these concepts concisely and with examples.
              </p>

              <div className="note note--info">
                <span className="note__icon">☁️</span>
                <div className="note__content">
                  <strong>Cloud Fundamentals (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the difference between IaaS, PaaS, and SaaS with examples.</strong> <em>IaaS = virtual infrastructure (EC2, VMs). PaaS = managed platform for deploying code (Elastic Beanstalk, App Engine). SaaS = fully managed software (Salesforce, Gmail). The key difference is where the responsibility boundary lies.</em></li>
                    <li><strong>What is the shared responsibility model?</strong> <em>Provider is responsible for security OF the cloud (physical, network, hypervisor). Customer is responsible for security IN the cloud (data, IAM, OS patching, encryption). The exact split depends on the service model (IaaS vs PaaS vs SaaS).</em></li>
                    <li><strong>What is an Availability Zone and why do you need multiple?</strong> <em>An AZ is one or more data centers with independent power, cooling, and networking. Using multiple AZs protects against data center failures. Within a region, AZs have &lt;2ms latency, enabling synchronous replication.</em></li>
                    <li><strong>Explain the difference between horizontal and vertical scaling.</strong> <em>Vertical: increase instance size (more CPU/RAM). Horizontal: add more instances behind a load balancer. Cloud favors horizontal scaling because it has no theoretical limit and provides fault tolerance.</em></li>
                    <li><strong>What is elasticity in cloud computing?</strong> <em>Ability to automatically scale resources up and down based on demand. Auto Scaling Groups, Kubernetes HPA, Lambda concurrency. Elasticity means you pay only for what you use and never under-provision during spikes.</em></li>
                    <li><strong>How do cloud providers achieve high availability?</strong> <em>Redundancy at every layer: multiple AZs, load balancers, auto-healing, data replication (synchronous within AZ, async across regions), DNS failover (Route 53 health checks).</em></li>
                    <li><strong>What is the difference between a region and an edge location?</strong> <em>Region = full set of cloud services in a geographic area. Edge location = CDN endpoint for caching content close to users. Edge locations are far more numerous (600+ vs 33 regions for AWS) but only serve cached content.</em></li>
                    <li><strong>Explain cloud tenancy models.</strong> <em>Multi-tenant: resources shared across customers (default). Single-tenant: dedicated hardware (Dedicated Hosts). Compliance, licensing, or performance requirements may mandate single-tenant.</em></li>
                    <li><strong>What is a landing zone?</strong> <em>A pre-configured, secure, multi-account cloud environment. Includes: org structure, networking (Transit Gateway), security (GuardDuty, SCPs), logging (CloudTrail), identity (SSO). AWS Control Tower automates this.</em></li>
                    <li><strong>How do you design for disaster recovery in the cloud?</strong> <em>Four tiers: (1) Backup &amp; Restore (RPO hours, cheapest), (2) Pilot Light (minimal core running), (3) Warm Standby (scaled-down copy), (4) Multi-site Active/Active (RPO ~0, most expensive). Choose based on RTO/RPO requirements and budget.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🔐</span>
                <div className="note__content">
                  <strong>Security &amp; IAM (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the principle of least privilege and how you implement it.</strong> <em>Grant only the minimum permissions needed. Use IAM policies with specific actions/resources (not *), permission boundaries, SCPs. Regularly audit with IAM Access Analyzer. Prefer roles over long-lived keys.</em></li>
                    <li><strong>How do you securely manage secrets in the cloud?</strong> <em>Use Secrets Manager or Parameter Store (AWS), Key Vault (Azure), Secret Manager (GCP). Never hardcode secrets. Rotate automatically. Use IAM roles for service-to-service auth. Encrypt at rest and in transit.</em></li>
                    <li><strong>What is the difference between Security Groups and NACLs?</strong> <em>Security Groups: stateful, instance-level, allow rules only. NACLs: stateless, subnet-level, allow and deny rules. Use SGs as primary, NACLs as additional layer for subnet-wide rules.</em></li>
                    <li><strong>How does encryption at rest and in transit work?</strong> <em>At rest: AES-256 encryption of stored data (S3 SSE, EBS encryption). Uses KMS for key management. In transit: TLS 1.2/1.3. ALB terminates TLS. End-to-end encryption from client to database is ideal.</em></li>
                    <li><strong>What is AWS IAM Identity Center (SSO)?</strong> <em>Centralized identity management for multiple AWS accounts. Federates with corporate IdP. Users authenticate once and access all assigned accounts/roles. Permission Sets define what users can do.</em></li>
                    <li><strong>How do you detect and respond to security incidents in the cloud?</strong> <em>Detection: GuardDuty, CloudTrail, Config, Security Hub. Response: automated remediation with Lambda/EventBridge, incident playbooks, forensic snapshots, isolate compromised resources.</em></li>
                    <li><strong>What are Service Control Policies (SCPs)?</strong> <em>Organization-level guardrails that set maximum permissions for all accounts in an OU. Cannot grant permissions, only restrict. Use to: prevent disabling CloudTrail, restrict regions, deny root user actions.</em></li>
                    <li><strong>How do you implement zero-trust networking in the cloud?</strong> <em>Never trust, always verify. Micro-segmentation, mTLS (service mesh), identity-aware proxy, VPC endpoints (no public internet), private subnets, WAF, API authentication on every request.</em></li>
                    <li><strong>What is cross-account access in AWS?</strong> <em>Use IAM roles with trust policies to allow principals in one account to assume roles in another. Use cases: centralized logging, shared services, CI/CD. Always use external IDs for third-party access.</em></li>
                    <li><strong>How do you handle compliance requirements (HIPAA, PCI-DSS) in the cloud?</strong> <em>Use compliant regions/services. Implement required controls: encryption, access logging, network isolation, key management. Use Config rules or Azure Policy for continuous compliance monitoring.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🌐</span>
                <div className="note__content">
                  <strong>Networking &amp; Architecture (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Design a VPC architecture for a 3-tier web application.</strong> <em>Public subnets (ALB, NAT) in 2+ AZs. Private subnets (app servers) in 2+ AZs. Isolated subnets (RDS, ElastiCache) in 2+ AZs. Internet Gateway for public, NAT for private outbound. Security groups per tier.</em></li>
                    <li><strong>What is VPC Peering vs Transit Gateway?</strong> <em>VPC Peering: 1:1 connection, no transitive routing, free within AZ. Transit Gateway: hub-and-spoke for many VPCs, supports transitive routing. Use TGW when &gt;3 VPCs need interconnection.</em></li>
                    <li><strong>How does a load balancer differ from a reverse proxy?</strong> <em>Load balancer distributes traffic across targets (health-checked). Reverse proxy forwards requests to backends (can cache, compress, SSL-terminate). ALB does both. NLB is Layer 4, ALB is Layer 7.</em></li>
                    <li><strong>Explain PrivateLink and when to use it.</strong> <em>PrivateLink enables private connectivity to services without public internet. Creates an ENI in your VPC. Use for: accessing AWS services privately, exposing your service to other VPCs, SaaS integration.</em></li>
                    <li><strong>How do you implement multi-region architecture?</strong> <em>Global load balancer (Route 53), region-specific infrastructure, cross-region data replication (Aurora Global DB, DynamoDB Global Tables, S3 CRR). Consider: consistency model, failover automation, DNS TTL.</em></li>
                    <li><strong>What is a service mesh and when would you use one?</strong> <em>Infrastructure layer for service-to-service communication (Istio, Linkerd). Provides: mTLS, traffic management, observability. Use when: many microservices (&gt;20), need zero-trust, complex routing.</em></li>
                    <li><strong>How do you reduce data transfer costs?</strong> <em>VPC endpoints for AWS service traffic, keep chatty services in same AZ, use CloudFront for egress, compress data, batch API calls, S3 Transfer Acceleration for large uploads.</em></li>
                    <li><strong>Explain DNS-based routing strategies.</strong> <em>Route 53 policies: Simple, Weighted (A/B testing), Latency-based (closest region), Failover (DR), Geolocation (compliance), Multi-value. Combine with health checks for automatic failover.</em></li>
                    <li><strong>What is a NAT Gateway and why is it expensive?</strong> <em>NAT Gateway allows private subnet resources to access the internet (outbound only). Cost: $0.045/hour + $0.045/GB processed. Mitigate: use VPC endpoints for AWS services, Gateway endpoints for S3/DynamoDB (free).</em></li>
                    <li><strong>How do you connect on-premises to AWS?</strong> <em>Options: (1) Site-to-Site VPN (quick, encrypted over internet), (2) Direct Connect (dedicated 1/10 Gbps, consistent latency), (3) Direct Connect + VPN (encrypted dedicated). Use VPN for dev, Direct Connect for production.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">⚡</span>
                <div className="note__content">
                  <strong>Serverless &amp; Compute (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>When would you choose Lambda over ECS/EKS?</strong> <em>Lambda: event-driven, sporadic traffic, short execution (&lt;15 min), simple scaling. ECS/EKS: long-running services, steady-state traffic, GPU/large memory, existing container ecosystem. Lambda becomes more expensive at sustained high throughput.</em></li>
                    <li><strong>What are cold starts and how do you mitigate them?</strong> <em>Cold start = time to initialize new execution environment. Mitigate: Provisioned Concurrency, smaller packages, avoid VPC when not needed, lightweight runtimes (Python/Node vs Java), SnapStart for Java.</em></li>
                    <li><strong>Design an event-driven architecture for an e-commerce order system.</strong> <em>API Gateway to Lambda (validate) to SQS (queue) to Lambda (payment) to EventBridge (fan-out): inventory, notification, analytics. Use DLQ for failures. Step Functions for complex orchestration.</em></li>
                    <li><strong>Compare ECS Fargate vs EKS for container workloads.</strong> <em>Fargate: serverless containers, no node management, simpler, per-vCPU/memory pricing. EKS: full Kubernetes, ecosystem tools (Helm, ArgoCD), portability. Use Fargate for simple workloads, EKS for complex orchestration.</em></li>
                    <li><strong>How do you handle state in serverless architectures?</strong> <em>Functions are stateless. Use: DynamoDB (key-value), ElastiCache/Redis (session), S3 (files), Step Functions (workflow), Parameter Store (config). Never rely on /tmp or in-memory state between invocations.</em></li>
                    <li><strong>What is Step Functions and when do you use it?</strong> <em>Visual workflow orchestration for Lambda functions. Standard (long-running, exactly-once, up to 1 year) vs Express (high-volume, at-least-once, up to 5 min). Use for: saga patterns, ETL, approval workflows.</em></li>
                    <li><strong>How do you optimize Lambda performance?</strong> <em>Increase memory (also increases CPU), Provisioned Concurrency, keep packages small, initialize SDK clients outside handler, connection pooling (RDS Proxy), ARM/Graviton2, Lambda layers for shared dependencies.</em></li>
                    <li><strong>Explain synchronous vs asynchronous Lambda invocations.</strong> <em>Sync: caller waits for response (API Gateway, SDK invoke). Async: event queued, Lambda processes later, retries 2x (S3, SNS, EventBridge). Event source mappings (SQS, Kinesis) are a third pattern with batch processing.</em></li>
                    <li><strong>What is Graviton and why should you use it?</strong> <em>AWS ARM-based processors. 20% cheaper, up to 40% better price-performance. Available for EC2, RDS, ElastiCache, Lambda, EKS. Most Linux/container workloads work without changes.</em></li>
                    <li><strong>How do you implement CI/CD for serverless applications?</strong> <em>IaC (SAM, CDK, Serverless Framework). Pipeline: source to build to test to deploy staging to integration tests to deploy prod (canary/linear). Use Lambda aliases and traffic shifting for safe deployments.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💰</span>
                <div className="note__content">
                  <strong>Cost Optimization &amp; FinOps (6 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>How do you reduce cloud costs by 30% without impacting performance?</strong> <em>Right-size instances, buy Reserved Instances for steady-state, use Spot for batch/CI, S3 lifecycle policies, shut down non-prod at night, delete unused resources, switch to Graviton, consolidate underutilized accounts.</em></li>
                    <li><strong>Explain Reserved Instances vs Savings Plans.</strong> <em>RIs: commit to specific instance type + region for 1-3 years (30-60%). Savings Plans: commit to $/hour spend, flexible across families/sizes/regions. Savings Plans are more flexible. Use Compute SP for general, EC2 Instance SP for deepest discount.</em></li>
                    <li><strong>When is Spot pricing appropriate and how do you handle interruptions?</strong> <em>Appropriate: batch processing, CI/CD, stateless web servers, ML training with checkpointing. Handle: mixed instance types, spread across AZs, graceful shutdown (2-min warning), Spot Fleet or Karpenter. Typically 60-90% savings.</em></li>
                    <li><strong>How do you implement cost governance in a multi-account organization?</strong> <em>AWS Organizations, SCPs, tag policies, AWS Budgets with alerts per account/team, Cost Anomaly Detection, monthly cost reviews, showback reports. Use Cost Explorer and Cost and Usage Reports for analysis.</em></li>
                    <li><strong>What is the cost crossover point for Lambda vs containers?</strong> <em>Lambda cheaper at low/sporadic load. Containers (Fargate/ECS on EC2) cheaper at sustained high throughput. Rough crossover: ~1M invocations/month at 200ms average. Calculate: Lambda = (invocations * $0.0000002) + (GB-seconds * $0.0000166).</em></li>
                    <li><strong>How do you implement a tagging strategy for cost allocation?</strong> <em>Define mandatory tags (Environment, Team, Service, CostCenter). Enforce with Tag Policies and SCPs. Activate cost allocation tags in Billing. Use Config rules for compliance. Automate remediation with Lambda.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🚀</span>
                <div className="note__content">
                  <strong>Migration &amp; Multi-Cloud (7 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Walk through how you would migrate a monolithic application to the cloud.</strong> <em>Assess dependencies and traffic. Start with Rehost (lift-and-shift). Stabilize. Then incrementally Refactor: extract microservices using strangler fig, move DB to RDS, add ALB, auto-scaling. Prioritize by business impact and technical risk.</em></li>
                    <li><strong>What is the strangler fig pattern?</strong> <em>Gradually replace components of a legacy system by building new services alongside it. Use a facade (API Gateway/ALB) to route traffic between old and new. Over time, more traffic flows to new services until the legacy is fully replaced.</em></li>
                    <li><strong>How do you handle database migration with zero downtime?</strong> <em>Use AWS DMS for continuous replication: (1) Full load, (2) Enable CDC for ongoing sync, (3) Validate consistency, (4) Switch application to new DB, (5) Keep replication for rollback. Use read replicas to minimize impact.</em></li>
                    <li><strong>What are the real-world challenges of multi-cloud?</strong> <em>Operational complexity (different APIs), skill gaps, data egress costs, inconsistent IAM/networking/monitoring, lowest-common-denominator problem, higher total cost vs single cloud.</em></li>
                    <li><strong>How do you ensure portability across cloud providers?</strong> <em>Containers + Kubernetes for compute, Terraform for IaC, open-source data stores (PostgreSQL, Redis, Kafka), standard APIs (S3 API via MinIO), abstract SDKs behind interfaces. 100% portability is impractical -- aim for data portability.</em></li>
                    <li><strong>What is a cloud landing zone and how do you set one up?</strong> <em>Pre-configured multi-account environment. Use AWS Control Tower or Azure Landing Zones. Includes: organizational units, SCPs, networking (TGW), centralized logging (CloudTrail to S3), IAM Identity Center, budgets. Foundation for all future workloads.</em></li>
                    <li><strong>How do you evaluate whether to use a managed service or self-host?</strong> <em>Consider: team expertise, operational burden, customization needs, cost at scale, vendor lock-in risk, compliance requirements. Start managed, move to self-hosted only with strong justification (scale, customization, multi-cloud). The break-even is usually &gt;$100K/month per service.</em></li>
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
                <span className="content-section__title-icon">📖</span> References &amp; Further Reading
              </h2>

              <h3>Foundational Resources</h3>
              <ul>
                <li><strong>AWS Well-Architected Framework</strong> -- Six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability. Essential reading for any AWS architect.</li>
                <li><strong>Azure Architecture Center</strong> -- Microsoft reference architectures, design patterns, and best practices for Azure solutions.</li>
                <li><strong>Google Cloud Architecture Framework</strong> -- GCP best practices covering system design, operational excellence, security, and cost optimization.</li>
                <li><strong>NIST SP 800-145</strong> -- The NIST Definition of Cloud Computing. The foundational standard defining cloud service and deployment models.</li>
                <li><strong>"The Phoenix Project"</strong> by Gene Kim et al. -- Novel about DevOps transformation, essential for understanding the cultural shift that enables cloud adoption.</li>
                <li><strong>"Cloud Strategy"</strong> by Gregor Hohpe -- Practical guide to cloud migration strategy and organizational change.</li>
              </ul>

              <h3>Certifications</h3>
              <ul>
                <li><strong>AWS Solutions Architect Associate / Professional</strong> -- The most widely recognized cloud certification. Covers architecture, networking, security, and cost optimization.</li>
                <li><strong>Azure Solutions Architect Expert (AZ-305)</strong> -- Microsoft equivalent for designing Azure solutions.</li>
                <li><strong>Google Cloud Professional Cloud Architect</strong> -- GCP premier architecture certification.</li>
                <li><strong>Kubernetes (CKA/CKAD)</strong> -- Hands-on exams for Kubernetes administration and development.</li>
                <li><strong>Terraform Associate</strong> -- HashiCorp certification for Infrastructure as Code.</li>
                <li><strong>FinOps Certified Practitioner</strong> -- FinOps Foundation certification for cloud cost management.</li>
              </ul>

              <h3>Online Resources</h3>
              <ul>
                <li><strong>AWS re:Invent Sessions</strong> -- Thousands of free technical talks covering every AWS service and architecture pattern.</li>
                <li><strong>Last Week in AWS (newsletter)</strong> -- Corey Quinn weekly newsletter on AWS news, costs, and commentary.</li>
                <li><strong>The Cloud Resume Challenge</strong> -- Hands-on project for learning cloud fundamentals by building a resume website with CI/CD, IaC, and serverless.</li>
                <li><strong>Adrian Cantrill Courses</strong> -- Deep-dive AWS training with real-world architecture focus.</li>
                <li><strong>Terraform Registry</strong> -- Community and official modules for infrastructure as code across all providers.</li>
                <li><strong>FinOps Foundation</strong> -- Resources, best practices, and community for cloud financial management.</li>
                <li><strong>CNCF Landscape</strong> -- Cloud Native Computing Foundation map of the cloud-native ecosystem.</li>
              </ul>

              <h3>Tools &amp; Frameworks</h3>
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
                      <td><strong>Infrastructure as Code</strong></td>
                      <td>Terraform, Pulumi, AWS CDK, CloudFormation, Bicep, Crossplane</td>
                    </tr>
                    <tr>
                      <td><strong>CI/CD</strong></td>
                      <td>GitHub Actions, GitLab CI, Jenkins, ArgoCD, Flux, AWS CodePipeline</td>
                    </tr>
                    <tr>
                      <td><strong>Container Orchestration</strong></td>
                      <td>Kubernetes (EKS/AKS/GKE), Docker, Podman, ECS, Nomad</td>
                    </tr>
                    <tr>
                      <td><strong>Monitoring &amp; Observability</strong></td>
                      <td>Datadog, Grafana, Prometheus, CloudWatch, New Relic, Honeycomb</td>
                    </tr>
                    <tr>
                      <td><strong>Security</strong></td>
                      <td>GuardDuty, Prisma Cloud, Wiz, Checkov, tfsec, Trivy, Falco</td>
                    </tr>
                    <tr>
                      <td><strong>Cost Management</strong></td>
                      <td>AWS Cost Explorer, Kubecost, Infracost, CloudHealth, Spot.io</td>
                    </tr>
                    <tr>
                      <td><strong>Serverless Frameworks</strong></td>
                      <td>AWS SAM, Serverless Framework, SST, Architect, Chalice</td>
                    </tr>
                    <tr>
                      <td><strong>Service Mesh</strong></td>
                      <td>Istio, Linkerd, Consul Connect, AWS App Mesh, Cilium</td>
                    </tr>
                    <tr>
                      <td><strong>Secrets Management</strong></td>
                      <td>AWS Secrets Manager, HashiCorp Vault, Azure Key Vault, SOPS</td>
                    </tr>
                    <tr>
                      <td><strong>Policy as Code</strong></td>
                      <td>OPA/Rego, AWS SCPs, Azure Policy, Sentinel, Kyverno</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Understand the Fundamentals:</strong> Be able to explain IaaS/PaaS/SaaS, AZs, VPCs, IAM, and the shared responsibility model from first principles. Draw diagrams on a whiteboard.</li>
                    <li><strong>Know One Provider Deeply:</strong> Pick AWS, Azure, or GCP and know its core services cold. Be able to design a multi-AZ, auto-scaling web application with database, cache, and CDN.</li>
                    <li><strong>Practice Cost Conversations:</strong> Be ready to discuss Reserved vs On-Demand vs Spot, right-sizing, and TCO analysis. FinOps awareness sets you apart from other candidates.</li>
                    <li><strong>Build Something Real:</strong> Deploy a web app with IaC (Terraform/CDK), CI/CD, monitoring, and auto-scaling. The Cloud Resume Challenge is an excellent starting project.</li>
                    <li><strong>Master Networking:</strong> VPC design with public/private subnets, NAT, VPN/Direct Connect, security groups, and load balancing is asked in almost every cloud interview.</li>
                    <li><strong>Think About Trade-offs:</strong> Every answer should include trade-offs. Managed vs self-hosted. Serverless vs containers. Multi-cloud vs single cloud. Cost vs performance vs complexity.</li>
                    <li><strong>Stay Current:</strong> Cloud services evolve rapidly. Follow re:Invent announcements, read provider blogs, and understand the latest serverless and container trends.</li>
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

export default CloudFundamentals;
