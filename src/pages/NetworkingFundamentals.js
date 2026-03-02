import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'osi-model', label: 'OSI Model' },
  { id: 'tcp-ip-model', label: 'TCP/IP Model' },
  { id: 'tcp-vs-udp', label: 'TCP vs UDP' },
  { id: 'http-evolution', label: 'HTTP Evolution' },
  { id: 'tls-ssl', label: 'TLS/SSL' },
  { id: 'dns', label: 'DNS' },
  { id: 'api-styles', label: 'API Styles' },
  { id: 'load-balancing', label: 'Load Balancing' },
  { id: 'reverse-proxy', label: 'Reverse Proxy & API Gateway' },
  { id: 'cdn', label: 'CDN' },
  { id: 'ip-subnetting', label: 'IP Addressing & Subnetting' },
  { id: 'network-security', label: 'Network Security' },
  { id: 'service-mesh', label: 'Service Mesh' },
  { id: 'troubleshooting', label: 'Network Troubleshooting' },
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

/* ─── OSI Model Layers Diagram ─── */
function OSIModelDiagram() {
  const [hoveredLayer, setHoveredLayer] = useState(null);

  const layers = [
    { id: 7, name: 'Application', protocols: 'HTTP, FTP, SMTP, DNS, SSH', dataUnit: 'Data', color: '#ef4444' },
    { id: 6, name: 'Presentation', protocols: 'SSL/TLS, JPEG, MPEG, GIF', dataUnit: 'Data', color: '#f59e0b' },
    { id: 5, name: 'Session', protocols: 'NetBIOS, RPC, PPTP', dataUnit: 'Data', color: '#eab308' },
    { id: 4, name: 'Transport', protocols: 'TCP, UDP, QUIC, SCTP', dataUnit: 'Segments', color: '#22c55e' },
    { id: 3, name: 'Network', protocols: 'IP, ICMP, OSPF, BGP', dataUnit: 'Packets', color: '#06b6d4' },
    { id: 2, name: 'Data Link', protocols: 'Ethernet, Wi-Fi, ARP, PPP', dataUnit: 'Frames', color: '#3b82f6' },
    { id: 1, name: 'Physical', protocols: 'Cables, Fiber, Radio, Hubs', dataUnit: 'Bits', color: '#8b5cf6' },
  ];

  const layerHeight = 52;
  const startY = 30;

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">OSI 7-Layer Reference Model</div>
      <svg viewBox="0 0 780 430" style={{ width: '100%', maxWidth: 780 }}>
        <defs>
          <marker id="osi-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Column Headers */}
        <text x={60} y={20} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight={700}>Layer</text>
        <text x={200} y={20} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight={700}>Name</text>
        <text x={430} y={20} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight={700}>Protocols / Examples</text>
        <text x={680} y={20} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight={700}>Data Unit</text>

        {layers.map((layer, i) => {
          const y = startY + i * layerHeight;
          const isHovered = hoveredLayer === layer.id;
          return (
            <g key={layer.id}>
              <motion.rect
                x={10} y={y} width={740} height={42} rx={6}
                fill={isHovered ? layer.color : `${layer.color}44`}
                stroke={isHovered ? '#fff' : layer.color}
                strokeWidth={isHovered ? 2 : 1}
                cursor="pointer"
                onMouseEnter={() => setHoveredLayer(layer.id)}
                onMouseLeave={() => setHoveredLayer(null)}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
              />
              <text x={60} y={y + 26} textAnchor="middle" fill="#fff" fontSize={14} fontWeight={700}>L{layer.id}</text>
              <text x={200} y={y + 26} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={600}>{layer.name}</text>
              <text x={430} y={y + 26} textAnchor="middle" fill={isHovered ? '#fff' : '#cbd5e1'} fontSize={10}>{layer.protocols}</text>
              <text x={680} y={y + 26} textAnchor="middle" fill={isHovered ? '#fff' : '#94a3b8'} fontSize={11} fontWeight={600}>{layer.dataUnit}</text>
            </g>
          );
        })}

        {/* Encapsulation arrow */}
        <line x1={770} y1={50} x2={770} y2={385} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#osi-arrow)" />
        <text x={775} y={220} fill="#94a3b8" fontSize={9} transform="rotate(90, 775, 220)" textAnchor="middle">Encapsulation (sending)</text>

        {/* Decapsulation arrow */}
        <line x1={3} y1={385} x2={3} y2={50} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#osi-arrow)" />
        <text x={-2} y={220} fill="#94a3b8" fontSize={9} transform="rotate(-90, -2, 220)" textAnchor="middle">Decapsulation (receiving)</text>
      </svg>
    </div>
  );
}

/* ─── TCP 3-Way Handshake Diagram ─── */
function TCPHandshakeDiagram() {
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">TCP 3-Way Handshake</div>
      <svg viewBox="0 0 600 420" style={{ width: '100%', maxWidth: 600 }}>
        <defs>
          <marker id="tcp-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
          <marker id="tcp-arrow-blue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
          </marker>
          <marker id="tcp-arrow-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
          </marker>
          <marker id="tcp-arrow-amber" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#f59e0b" />
          </marker>
        </defs>

        {/* Client and Server boxes */}
        <motion.rect x={50} y={20} width={120} height={40} rx={8}
          fill={hoveredStep === 'client' ? '#3b82f6' : '#3b82f6aa'}
          stroke={hoveredStep === 'client' ? '#fff' : '#3b82f6'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('client')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} viewport={{ once: true }}
        />
        <text x={110} y={45} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Client</text>

        <motion.rect x={430} y={20} width={120} height={40} rx={8}
          fill={hoveredStep === 'server' ? '#8b5cf6' : '#8b5cf6aa'}
          stroke={hoveredStep === 'server' ? '#fff' : '#8b5cf6'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('server')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }}
        />
        <text x={490} y={45} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Server</text>

        {/* Vertical timeline lines */}
        <line x1={110} y1={60} x2={110} y2={400} stroke="#475569" strokeWidth={2} strokeDasharray="4 4" />
        <line x1={490} y1={60} x2={490} y2={400} stroke="#475569" strokeWidth={2} strokeDasharray="4 4" />

        {/* Step 1: SYN */}
        <motion.line x1={115} y1={110} x2={485} y2={150}
          stroke="#3b82f6" strokeWidth={2.5} markerEnd="url(#tcp-arrow-blue)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }} viewport={{ once: true }}
        />
        <motion.rect x={220} y={110} width={160} height={30} rx={6}
          fill={hoveredStep === 'syn' ? '#3b82f6' : '#3b82f6aa'}
          stroke={hoveredStep === 'syn' ? '#fff' : '#3b82f6'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('syn')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }}
        />
        <text x={300} y={130} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>SYN (seq=x)</text>
        <text x={80} y={115} textAnchor="end" fill="#94a3b8" fontSize={9}>CLOSED</text>
        <text x={520} y={115} fill="#94a3b8" fontSize={9}>LISTEN</text>

        {/* Step 2: SYN-ACK */}
        <motion.line x1={485} y1={195} x2={115} y2={235}
          stroke="#10b981" strokeWidth={2.5} markerEnd="url(#tcp-arrow-green)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }} viewport={{ once: true }}
        />
        <motion.rect x={220} y={195} width={160} height={30} rx={6}
          fill={hoveredStep === 'synack' ? '#10b981' : '#10b981aa'}
          stroke={hoveredStep === 'synack' ? '#fff' : '#10b981'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('synack')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }}
        />
        <text x={300} y={215} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>SYN-ACK (seq=y, ack=x+1)</text>
        <text x={80} y={200} textAnchor="end" fill="#94a3b8" fontSize={9}>SYN_SENT</text>
        <text x={520} y={200} fill="#94a3b8" fontSize={9}>SYN_RCVD</text>

        {/* Step 3: ACK */}
        <motion.line x1={115} y1={280} x2={485} y2={320}
          stroke="#f59e0b" strokeWidth={2.5} markerEnd="url(#tcp-arrow-amber)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }} viewport={{ once: true }}
        />
        <motion.rect x={220} y={280} width={160} height={30} rx={6}
          fill={hoveredStep === 'ack' ? '#f59e0b' : '#f59e0baa'}
          stroke={hoveredStep === 'ack' ? '#fff' : '#f59e0b'} strokeWidth={1.5}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('ack')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.9 }} viewport={{ once: true }}
        />
        <text x={300} y={300} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>ACK (ack=y+1)</text>

        {/* Established */}
        <motion.rect x={180} y={365} width={240} height={35} rx={8}
          fill="#10b98133" stroke="#10b981" strokeWidth={1.5}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1.2 }} viewport={{ once: true }}
        />
        <text x={300} y={388} textAnchor="middle" fill="#10b981" fontSize={13} fontWeight={700}>ESTABLISHED</text>
        <text x={80} y={370} textAnchor="end" fill="#10b981" fontSize={9}>ESTABLISHED</text>
        <text x={520} y={370} fill="#10b981" fontSize={9}>ESTABLISHED</text>
      </svg>
    </div>
  );
}

/* ─── TLS Handshake Diagram ─── */
function TLSHandshakeDiagram() {
  const [hoveredStep, setHoveredStep] = useState(null);

  const boxStyle = (id, fill) => ({
    rx: 6,
    fill: hoveredStep === id ? fill : `${fill}bb`,
    stroke: hoveredStep === id ? '#fff' : fill,
    strokeWidth: hoveredStep === id ? 2 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">TLS 1.3 Handshake</div>
      <svg viewBox="0 0 680 500" style={{ width: '100%', maxWidth: 680 }}>
        <defs>
          <marker id="tls-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Client and Server */}
        <motion.rect {...boxStyle('tls-client', '#3b82f6')} x={40} y={15} width={120} height={40}
          onMouseEnter={() => setHoveredStep('tls-client')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0 }} viewport={{ once: true }}
        />
        <text x={100} y={40} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Client</text>

        <motion.rect {...boxStyle('tls-server', '#8b5cf6')} x={520} y={15} width={120} height={40}
          onMouseEnter={() => setHoveredStep('tls-server')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }}
        />
        <text x={580} y={40} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Server</text>

        {/* Timeline lines */}
        <line x1={100} y1={55} x2={100} y2={480} stroke="#475569" strokeWidth={2} strokeDasharray="4 4" />
        <line x1={580} y1={55} x2={580} y2={480} stroke="#475569" strokeWidth={2} strokeDasharray="4 4" />

        {/* Step 1: ClientHello */}
        <motion.line x1={105} y1={95} x2={575} y2={120}
          stroke="#3b82f6" strokeWidth={2} markerEnd="url(#tls-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }} viewport={{ once: true }}
        />
        <motion.rect {...boxStyle('ch', '#3b82f6')} x={200} y={82} width={280} height={28}
          onMouseEnter={() => setHoveredStep('ch')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }}
        />
        <text x={340} y={101} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>ClientHello + Supported Ciphers + Key Share</text>

        {/* Step 2: ServerHello */}
        <motion.line x1={575} y1={155} x2={105} y2={180}
          stroke="#8b5cf6" strokeWidth={2} markerEnd="url(#tls-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }} viewport={{ once: true }}
        />
        <motion.rect {...boxStyle('sh', '#8b5cf6')} x={200} y={142} width={280} height={28}
          onMouseEnter={() => setHoveredStep('sh')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }}
        />
        <text x={340} y={161} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>ServerHello + Chosen Cipher + Key Share</text>

        {/* Step 3: Certificate + Verify */}
        <motion.line x1={575} y1={215} x2={105} y2={240}
          stroke="#10b981" strokeWidth={2} markerEnd="url(#tls-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }} viewport={{ once: true }}
        />
        <motion.rect {...boxStyle('cert', '#10b981')} x={200} y={202} width={280} height={28}
          onMouseEnter={() => setHoveredStep('cert')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }}
        />
        <text x={340} y={221} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Certificate + CertificateVerify + Finished</text>

        {/* Encrypted indicator */}
        <motion.rect x={160} y={245} width={360} height={22} rx={4}
          fill="#f59e0b22" stroke="#f59e0b" strokeWidth={1} strokeDasharray="4 2"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }}
        />
        <text x={340} y={260} textAnchor="middle" fill="#f59e0b" fontSize={9} fontWeight={600}>--- Encrypted from here (1-RTT) ---</text>

        {/* Step 4: Client Finished */}
        <motion.line x1={105} y1={290} x2={575} y2={315}
          stroke="#f59e0b" strokeWidth={2} markerEnd="url(#tls-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }} viewport={{ once: true }}
        />
        <motion.rect {...boxStyle('cf', '#f59e0b')} x={200} y={280} width={280} height={28}
          onMouseEnter={() => setHoveredStep('cf')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }}
        />
        <text x={340} y={299} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>Client Finished + (Early Application Data)</text>

        {/* Step 5: Application Data */}
        <motion.line x1={105} y1={360} x2={575} y2={360}
          stroke="#10b981" strokeWidth={2} strokeDasharray="6 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 1.0, duration: 0.5 }} viewport={{ once: true }}
        />
        <motion.line x1={575} y1={385} x2={105} y2={385}
          stroke="#10b981" strokeWidth={2} strokeDasharray="6 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }} viewport={{ once: true }}
        />

        {/* Secure connection established */}
        <motion.rect x={190} y={420} width={300} height={35} rx={8}
          fill="#10b98133" stroke="#10b981" strokeWidth={1.5}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1.2 }} viewport={{ once: true }}
        />
        <text x={340} y={443} textAnchor="middle" fill="#10b981" fontSize={12} fontWeight={700}>Secure Connection Established</text>

        {/* RTT Label */}
        <text x={660} y={108} fill="#64748b" fontSize={9} fontWeight={600}>1 RTT</text>
        <motion.line x1={650} y1={85} x2={650} y2={240}
          stroke="#64748b" strokeWidth={1} strokeDasharray="3 2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          transition={{ delay: 0.5 }} viewport={{ once: true }}
        />

        <text x={340} y={373} textAnchor="middle" fill="#10b981" fontSize={10} fontWeight={600}>Application Data (encrypted)</text>
      </svg>
    </div>
  );
}

/* ─── DNS Resolution Flow Diagram ─── */
function DNSResolutionDiagram() {
  const [hoveredNode, setHoveredNode] = useState(null);

  const boxStyle = (id, fill) => ({
    rx: 8,
    fill: hoveredNode === id ? fill : `${fill}bb`,
    stroke: hoveredNode === id ? '#fff' : fill,
    strokeWidth: hoveredNode === id ? 2.5 : 1.5,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">DNS Resolution Flow</div>
      <svg viewBox="0 0 800 400" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="dns-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
          <marker id="dns-arrow-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
          </marker>
        </defs>

        {/* Browser */}
        <motion.rect {...boxStyle('browser', '#3b82f6')} x={20} y={160} width={110} height={50}
          onMouseEnter={() => setHoveredNode('browser')} onMouseLeave={() => setHoveredNode(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }}
        />
        <text x={75} y={185} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Browser</text>
        <text x={75} y={200} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Cache Check</text>

        {/* OS Resolver */}
        <motion.rect {...boxStyle('os', '#8b5cf6')} x={170} y={160} width={110} height={50}
          onMouseEnter={() => setHoveredNode('os')} onMouseLeave={() => setHoveredNode(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }}
        />
        <text x={225} y={185} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>OS Resolver</text>
        <text x={225} y={200} textAnchor="middle" fill="#e2e8f0" fontSize={9}>/etc/hosts</text>

        {/* Recursive Resolver */}
        <motion.rect {...boxStyle('recursive', '#f59e0b')} x={320} y={160} width={130} height={50}
          onMouseEnter={() => setHoveredNode('recursive')} onMouseLeave={() => setHoveredNode(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }}
        />
        <text x={385} y={182} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Recursive</text>
        <text x={385} y={198} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Resolver (ISP/8.8.8.8)</text>

        {/* Root Server */}
        <motion.rect {...boxStyle('root', '#ef4444')} x={540} y={30} width={110} height={50}
          onMouseEnter={() => setHoveredNode('root')} onMouseLeave={() => setHoveredNode(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }}
        />
        <text x={595} y={55} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Root Server</text>
        <text x={595} y={70} textAnchor="middle" fill="#e2e8f0" fontSize={9}>13 root servers</text>

        {/* TLD Server */}
        <motion.rect {...boxStyle('tld', '#06b6d4')} x={540} y={160} width={110} height={50}
          onMouseEnter={() => setHoveredNode('tld')} onMouseLeave={() => setHoveredNode(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }}
        />
        <text x={595} y={185} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>TLD Server</text>
        <text x={595} y={200} textAnchor="middle" fill="#e2e8f0" fontSize={9}>.com, .org, .net</text>

        {/* Authoritative Server */}
        <motion.rect {...boxStyle('auth', '#10b981')} x={540} y={290} width={130} height={50}
          onMouseEnter={() => setHoveredNode('auth')} onMouseLeave={() => setHoveredNode(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }}
        />
        <text x={605} y={315} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Authoritative</text>
        <text x={605} y={330} textAnchor="middle" fill="#e2e8f0" fontSize={9}>NS for domain</text>

        {/* IP Result */}
        <motion.rect {...boxStyle('ip', '#22c55e')} x={180} y={310} width={140} height={45}
          onMouseEnter={() => setHoveredNode('ip')} onMouseLeave={() => setHoveredNode(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }}
        />
        <text x={250} y={335} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>93.184.216.34</text>
        <text x={250} y={348} textAnchor="middle" fill="#d1fae5" fontSize={9}>Resolved IP</text>

        {/* Arrows - Forward queries */}
        <line x1={130} y1={185} x2={170} y2={185} stroke="#3b82f6" strokeWidth={2} markerEnd="url(#dns-arrow)" />
        <line x1={280} y1={185} x2={320} y2={185} stroke="#3b82f6" strokeWidth={2} markerEnd="url(#dns-arrow)" />

        {/* Recursive to Root */}
        <motion.path d="M 450 165 C 470 80, 510 55, 540 55"
          fill="none" stroke="#ef4444" strokeWidth={1.5} markerEnd="url(#dns-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.5 }} viewport={{ once: true }}
        />
        <text x={475} y={95} fill="#ef4444" fontSize={8} fontWeight={600}>1. Where is .com?</text>

        {/* Recursive to TLD */}
        <line x1={450} y1={185} x2={540} y2={185} stroke="#06b6d4" strokeWidth={1.5} markerEnd="url(#dns-arrow)" />
        <text x={495} y={178} textAnchor="middle" fill="#06b6d4" fontSize={8} fontWeight={600}>2. Where is example.com?</text>

        {/* Recursive to Authoritative */}
        <motion.path d="M 450 205 C 470 290, 510 315, 540 315"
          fill="none" stroke="#10b981" strokeWidth={1.5} markerEnd="url(#dns-arrow-green)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.5 }} viewport={{ once: true }}
        />
        <text x={475} y={275} fill="#10b981" fontSize={8} fontWeight={600}>3. IP for example.com?</text>

        {/* Return path */}
        <motion.path d="M 540 330 C 440 360, 350 350, 320 335"
          fill="none" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 3" markerEnd="url(#dns-arrow-green)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.6 }} viewport={{ once: true }}
        />
        <text x={420} y={365} fill="#22c55e" fontSize={8} fontWeight={600}>4. IP returned + cached</text>

        {/* Return to browser */}
        <motion.path d="M 180 335 C 130 340, 90 310, 75 210"
          fill="none" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 3" markerEnd="url(#dns-arrow-green)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 0.5 }} viewport={{ once: true }}
        />
      </svg>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */
function NetworkingFundamentals() {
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
            <h1 className="problem-detail__title">Networking & Protocols Fundamentals</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 85 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Amazon, Cloudflare, Netflix</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">Networking</span>
              <span className="tag tag--distributed">Protocols</span>
              <span className="tag tag--cloud">HTTP/TLS</span>
              <span className="tag tag--scalability">Load Balancing</span>
              <span className="tag tag--api">DNS/CDN</span>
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
                <div className="summary-box__title">Networking & Protocols Fundamentals at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      A comprehensive guide to computer networking covering the OSI and TCP/IP models, transport protocols (TCP, UDP, QUIC), HTTP evolution, TLS/SSL security, DNS resolution, API communication styles, load balancing strategies, reverse proxies, CDNs, IP addressing, network security, service meshes, and troubleshooting tools.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      Networking knowledge is foundational to every system design interview. Understanding how data moves through the network stack -- from application-layer protocols to physical transmission -- is critical for designing scalable, secure, and performant distributed systems. Every microservice call, database query, and user request traverses this stack.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">
                      Modern networks handle millions of concurrent connections, sub-millisecond latency requirements, 100+ Gbps throughput, globally distributed CDN edge nodes across 300+ PoPs, DNS resolution in under 50ms, and TLS handshakes completing in a single round trip.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      OSI layers, TCP/IP stack, 3-way handshake, HTTP/2 multiplexing, HTTP/3 QUIC, TLS 1.3, DNS hierarchy, REST vs gRPC vs GraphQL, load balancing algorithms, reverse proxy patterns, CDN edge caching, CIDR subnetting, firewalls, WAF, service mesh, mTLS, zero trust networking.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide is organized from foundational networking models through advanced infrastructure topics. Each section includes theory, protocol details, comparison tables, diagrams, and interview-relevant depth. Use the table of contents to jump to areas where you need the most preparation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: OSI MODEL
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="osi-model">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🧱</span> OSI Model
              </h2>

              <p>
                The <strong>Open Systems Interconnection (OSI)</strong> model is a conceptual framework that standardizes network communication into seven distinct layers. Each layer has specific responsibilities and communicates with the layers directly above and below it. Understanding the OSI model is essential for diagnosing network issues and understanding protocol interactions.
              </p>

              <OSIModelDiagram />

              <h3>Layer-by-Layer Deep Dive</h3>

              <h4>Layer 7 -- Application</h4>
              <p>
                The application layer is closest to the end user. It provides network services directly to user applications. This layer is not the application itself but rather the set of protocols that facilitate communication for applications.
              </p>
              <ul>
                <li><strong>HTTP/HTTPS:</strong> Web browsing, REST APIs, web services</li>
                <li><strong>FTP/SFTP:</strong> File transfer between systems</li>
                <li><strong>SMTP/IMAP/POP3:</strong> Email sending and retrieval</li>
                <li><strong>DNS:</strong> Domain name resolution to IP addresses</li>
                <li><strong>SSH:</strong> Secure remote shell access and tunneling</li>
                <li><strong>SNMP:</strong> Network device management and monitoring</li>
              </ul>

              <h4>Layer 6 -- Presentation</h4>
              <p>
                The presentation layer handles data translation, encryption, and compression. It ensures data from the application layer is in a format the receiving system can understand.
              </p>
              <ul>
                <li><strong>Encryption/Decryption:</strong> SSL/TLS operates here conceptually (spans L5-L7)</li>
                <li><strong>Data Formats:</strong> JPEG, GIF, PNG, MPEG, ASCII, EBCDIC conversion</li>
                <li><strong>Compression:</strong> Reduces data size for efficient transmission</li>
                <li><strong>Serialization:</strong> JSON, XML, Protocol Buffers encoding</li>
              </ul>

              <h4>Layer 5 -- Session</h4>
              <p>
                The session layer manages dialog control between devices. It establishes, maintains, and terminates connections (sessions) between applications.
              </p>
              <ul>
                <li><strong>Session Management:</strong> NetBIOS, RPC, PPTP sessions</li>
                <li><strong>Synchronization:</strong> Checkpointing for long data transfers</li>
                <li><strong>Dialog Control:</strong> Full-duplex, half-duplex, simplex modes</li>
              </ul>

              <h4>Layer 4 -- Transport</h4>
              <p>
                The transport layer ensures reliable (or fast) end-to-end data delivery. It segments data, handles flow control, error recovery, and manages connections.
              </p>
              <ul>
                <li><strong>TCP:</strong> Reliable, ordered, connection-oriented (HTTP, email, file transfer)</li>
                <li><strong>UDP:</strong> Fast, connectionless, best-effort delivery (DNS, video, gaming)</li>
                <li><strong>QUIC:</strong> Modern UDP-based protocol with built-in TLS (HTTP/3)</li>
                <li><strong>Ports:</strong> 16-bit numbers (0-65535) identifying application endpoints</li>
              </ul>

              <h4>Layer 3 -- Network</h4>
              <p>
                The network layer handles logical addressing and routing of packets across different networks. This is where IP addressing and routing protocols operate.
              </p>
              <ul>
                <li><strong>IPv4/IPv6:</strong> Logical addressing and packet forwarding</li>
                <li><strong>ICMP:</strong> Error reporting and diagnostics (ping, traceroute)</li>
                <li><strong>OSPF, BGP, RIP:</strong> Routing protocols for path determination</li>
                <li><strong>NAT:</strong> Network Address Translation for private-to-public IP mapping</li>
                <li><strong>Devices:</strong> Routers, Layer 3 switches</li>
              </ul>

              <h4>Layer 2 -- Data Link</h4>
              <p>
                The data link layer handles physical addressing (MAC addresses), frame assembly, error detection, and access to the physical medium.
              </p>
              <ul>
                <li><strong>Ethernet (IEEE 802.3):</strong> Wired LAN technology with MAC addressing</li>
                <li><strong>Wi-Fi (IEEE 802.11):</strong> Wireless LAN technology</li>
                <li><strong>ARP:</strong> Address Resolution Protocol mapping IP to MAC addresses</li>
                <li><strong>Switches:</strong> Forward frames based on MAC address tables</li>
                <li><strong>VLANs:</strong> Virtual LAN segmentation at Layer 2</li>
              </ul>

              <h4>Layer 1 -- Physical</h4>
              <p>
                The physical layer deals with the actual transmission of raw bits over the physical medium -- electrical signals, light pulses, or radio waves.
              </p>
              <ul>
                <li><strong>Cables:</strong> Cat5e/Cat6 (copper), fiber optic (single/multimode)</li>
                <li><strong>Wireless:</strong> Radio frequencies, antennas, signal modulation</li>
                <li><strong>Connectors:</strong> RJ-45, SFP, LC, SC fiber connectors</li>
                <li><strong>Devices:</strong> Hubs, repeaters, modems, network interface cards</li>
              </ul>

              <h3>Encapsulation and Decapsulation</h3>
              <p>
                As data travels down the OSI stack from sender, each layer adds its own header (and sometimes trailer) -- this process is called <strong>encapsulation</strong>. At the receiving end, each layer strips its header in <strong>decapsulation</strong>.
              </p>

              <div className="code-block">
                <div className="code-block__header">
                  <span>Encapsulation Process</span>
                </div>
                <pre><code>{`Application Layer:  [DATA]
Transport Layer:    [TCP Header][DATA]              → Segment
Network Layer:      [IP Header][TCP Header][DATA]   → Packet
Data Link Layer:    [Frame Header][IP][TCP][DATA][FCS] → Frame
Physical Layer:     101010110001... (bits on wire)

Key Headers Added:
  TCP:  Source Port, Dest Port, Seq#, Ack#, Flags, Window
  IP:   Source IP, Dest IP, TTL, Protocol, Checksum
  ETH:  Source MAC, Dest MAC, EtherType, FCS (trailer)`}</code></pre>
              </div>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Layer</th>
                      <th>Name</th>
                      <th>Protocols</th>
                      <th>Data Unit</th>
                      <th>Devices</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>7</strong></td>
                      <td>Application</td>
                      <td>HTTP, FTP, SMTP, DNS, SSH</td>
                      <td>Data</td>
                      <td>Firewalls, L7 LB</td>
                    </tr>
                    <tr>
                      <td><strong>6</strong></td>
                      <td>Presentation</td>
                      <td>SSL/TLS, JPEG, MPEG, ASCII</td>
                      <td>Data</td>
                      <td>--</td>
                    </tr>
                    <tr>
                      <td><strong>5</strong></td>
                      <td>Session</td>
                      <td>NetBIOS, RPC, PPTP</td>
                      <td>Data</td>
                      <td>--</td>
                    </tr>
                    <tr>
                      <td><strong>4</strong></td>
                      <td>Transport</td>
                      <td>TCP, UDP, QUIC, SCTP</td>
                      <td>Segments</td>
                      <td>L4 LB, Firewalls</td>
                    </tr>
                    <tr>
                      <td><strong>3</strong></td>
                      <td>Network</td>
                      <td>IPv4, IPv6, ICMP, OSPF, BGP</td>
                      <td>Packets</td>
                      <td>Routers, L3 Switches</td>
                    </tr>
                    <tr>
                      <td><strong>2</strong></td>
                      <td>Data Link</td>
                      <td>Ethernet, Wi-Fi, ARP, PPP</td>
                      <td>Frames</td>
                      <td>Switches, Bridges</td>
                    </tr>
                    <tr>
                      <td><strong>1</strong></td>
                      <td>Physical</td>
                      <td>Cables, Fiber, Radio signals</td>
                      <td>Bits</td>
                      <td>Hubs, Repeaters, NICs</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🎯</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> The OSI model is a <em>conceptual</em> framework. In practice, modern protocols do not map cleanly to individual layers. TLS spans layers 5-6, HTTP/3 (QUIC) combines transport and encryption. The TCP/IP model (4 layers) is more practical. Know both models, but discuss the TCP/IP model for real-world system design.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: TCP/IP MODEL
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="tcp-ip-model">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🌐</span> TCP/IP Model
              </h2>

              <p>
                The <strong>TCP/IP model</strong> (also called the Internet Protocol Suite) is the practical networking model used on the internet. It has four layers that map roughly to the seven OSI layers. Unlike the OSI model which was designed as a theoretical reference, the TCP/IP model was built around actual protocol implementations.
              </p>

              <h3>The Four Layers</h3>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>TCP/IP Layer</th>
                      <th>OSI Equivalent</th>
                      <th>Function</th>
                      <th>Key Protocols</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Application</strong></td>
                      <td>Layers 5-7</td>
                      <td>User-facing protocols and services</td>
                      <td>HTTP, DNS, FTP, SSH, SMTP, TLS</td>
                    </tr>
                    <tr>
                      <td><strong>Transport</strong></td>
                      <td>Layer 4</td>
                      <td>End-to-end communication and reliability</td>
                      <td>TCP, UDP, QUIC</td>
                    </tr>
                    <tr>
                      <td><strong>Internet</strong></td>
                      <td>Layer 3</td>
                      <td>Logical addressing and routing</td>
                      <td>IPv4, IPv6, ICMP, IGMP</td>
                    </tr>
                    <tr>
                      <td><strong>Network Access</strong></td>
                      <td>Layers 1-2</td>
                      <td>Physical transmission and framing</td>
                      <td>Ethernet, Wi-Fi, ARP</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>OSI vs TCP/IP: Key Differences</h3>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>OSI Model</th>
                      <th>TCP/IP Model</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Layers</strong></td>
                      <td>7 layers</td>
                      <td>4 layers</td>
                    </tr>
                    <tr>
                      <td><strong>Approach</strong></td>
                      <td>Theory-first, then implementation</td>
                      <td>Implementation-first, then model</td>
                    </tr>
                    <tr>
                      <td><strong>Session/Presentation</strong></td>
                      <td>Separate layers (5, 6)</td>
                      <td>Merged into Application layer</td>
                    </tr>
                    <tr>
                      <td><strong>Transport</strong></td>
                      <td>Connection-oriented only</td>
                      <td>Both TCP (reliable) and UDP (unreliable)</td>
                    </tr>
                    <tr>
                      <td><strong>Usage</strong></td>
                      <td>Teaching and reference</td>
                      <td>Real-world internet implementation</td>
                    </tr>
                    <tr>
                      <td><strong>Protocol Fit</strong></td>
                      <td>Protocols sometimes span layers</td>
                      <td>Protocols fit naturally into layers</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
                <div className="code-block__header">
                  <span>Real-World Packet Journey: Browser to Web Server</span>
                </div>
                <pre><code>{`User types: https://www.example.com

1. Application Layer (HTTP + TLS)
   → DNS resolution: www.example.com → 93.184.216.34
   → TLS handshake: negotiate cipher suite, exchange keys
   → HTTP request: GET / HTTP/2

2. Transport Layer (TCP)
   → 3-way handshake: SYN → SYN-ACK → ACK
   → Segment data with seq/ack numbers
   → Source port: 54321, Dest port: 443

3. Internet Layer (IP)
   → Source: 192.168.1.100, Dest: 93.184.216.34
   → TTL: 64, routing through multiple hops

4. Network Access Layer (Ethernet + Physical)
   → ARP: resolve next-hop router MAC address
   → Frame with src/dest MAC, transmitted as electrical signals
   → Travels through switches, routers, fiber, to destination`}</code></pre>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Key Insight:</strong> In interviews, prefer discussing the TCP/IP model for practical system design, but reference OSI layers when discussing specific protocol behavior (e.g., "this operates at Layer 4" or "Layer 7 load balancing"). Both mental models are valuable.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: TCP vs UDP
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="tcp-vs-udp">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔄</span> TCP vs UDP
              </h2>

              <p>
                TCP (Transmission Control Protocol) and UDP (User Datagram Protocol) are the two primary transport layer protocols. Their fundamental difference lies in the trade-off between reliability and speed.
              </p>

              <TCPHandshakeDiagram />

              <h3>TCP: Transmission Control Protocol</h3>
              <p>
                TCP provides reliable, ordered, and error-checked delivery of data between applications. It establishes a connection using a <strong>3-way handshake</strong> before any data transfer.
              </p>

              <h4>3-Way Handshake (Connection Establishment)</h4>
              <ol>
                <li><strong>SYN:</strong> Client sends a SYN segment with an initial sequence number (ISN). Client enters SYN_SENT state.</li>
                <li><strong>SYN-ACK:</strong> Server responds with SYN-ACK, its own ISN, and acknowledgment of client ISN+1. Server enters SYN_RCVD state.</li>
                <li><strong>ACK:</strong> Client sends ACK confirming server ISN+1. Both enter ESTABLISHED state. Data transfer begins.</li>
              </ol>

              <h4>Flow Control</h4>
              <p>
                TCP uses a <strong>sliding window</strong> mechanism where the receiver advertises how much data it can accept (receive window). The sender limits its transmission to prevent overwhelming the receiver. Window size dynamically adjusts based on receiver capacity.
              </p>

              <h4>Congestion Control</h4>
              <p>TCP implements several congestion control algorithms to prevent network overload:</p>
              <ul>
                <li><strong>Slow Start:</strong> Begin with a small congestion window (cwnd), double it each RTT until threshold</li>
                <li><strong>Congestion Avoidance:</strong> After threshold, increase cwnd linearly (additive increase)</li>
                <li><strong>Fast Retransmit:</strong> Retransmit after 3 duplicate ACKs without waiting for timeout</li>
                <li><strong>Fast Recovery:</strong> After fast retransmit, halve cwnd (multiplicative decrease) instead of resetting to 1</li>
                <li><strong>Modern Algorithms:</strong> CUBIC (Linux default), BBR (Google, optimized for bandwidth estimation)</li>
              </ul>

              <h4>4-Way Termination</h4>
              <div className="code-block">
                <div className="code-block__header">
                  <span>TCP Connection Teardown</span>
                </div>
                <pre><code>{`Client                     Server
  |--- FIN (seq=u) --------->|  Client: FIN_WAIT_1
  |<--- ACK (ack=u+1) -------|  Client: FIN_WAIT_2, Server: CLOSE_WAIT
  |<--- FIN (seq=v) ---------|  Server: LAST_ACK
  |--- ACK (ack=v+1) ------->|  Client: TIME_WAIT (2*MSL), Server: CLOSED
  |                           |
  | (wait 2*MSL = ~60s)     |
  | Client: CLOSED           |

TIME_WAIT prevents delayed segments from being
misinterpreted in a new connection on the same port.`}</code></pre>
              </div>

              <h3>UDP: User Datagram Protocol</h3>
              <p>
                UDP is a connectionless, lightweight protocol. It sends datagrams without establishing a connection and provides no guarantees of delivery, ordering, or duplicate protection. This makes it faster but unreliable.
              </p>

              <div className="code-block">
                <div className="code-block__header">
                  <span>UDP Header (only 8 bytes)</span>
                </div>
                <pre><code>{`0       8       16      24      32
+-------+-------+-------+-------+
| Src Port      | Dst Port      |
+-------+-------+-------+-------+
| Length        | Checksum      |
+-------+-------+-------+-------+
| Data ...                      |

Compare to TCP header: 20-60 bytes with seq/ack numbers,
flags, window size, options, etc.`}</code></pre>
              </div>

              <h3>Head-to-Head Comparison</h3>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>TCP</th>
                      <th>UDP</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Connection</strong></td>
                      <td>Connection-oriented (3-way handshake)</td>
                      <td>Connectionless (fire and forget)</td>
                    </tr>
                    <tr>
                      <td><strong>Reliability</strong></td>
                      <td>Guaranteed delivery with ACKs and retransmission</td>
                      <td>No delivery guarantee, best-effort</td>
                    </tr>
                    <tr>
                      <td><strong>Ordering</strong></td>
                      <td>Ordered delivery via sequence numbers</td>
                      <td>No ordering guarantee</td>
                    </tr>
                    <tr>
                      <td><strong>Speed</strong></td>
                      <td>Slower (handshake + overhead)</td>
                      <td>Faster (minimal overhead)</td>
                    </tr>
                    <tr>
                      <td><strong>Header Size</strong></td>
                      <td>20-60 bytes</td>
                      <td>8 bytes</td>
                    </tr>
                    <tr>
                      <td><strong>Flow Control</strong></td>
                      <td>Sliding window, receiver-driven</td>
                      <td>None (application must handle)</td>
                    </tr>
                    <tr>
                      <td><strong>Congestion Control</strong></td>
                      <td>Built-in (CUBIC, BBR)</td>
                      <td>None (can flood the network)</td>
                    </tr>
                    <tr>
                      <td><strong>Broadcast/Multicast</strong></td>
                      <td>Not supported (unicast only)</td>
                      <td>Supported</td>
                    </tr>
                    <tr>
                      <td><strong>Use Cases</strong></td>
                      <td>HTTP, email, file transfer, SSH, databases</td>
                      <td>DNS, video streaming, gaming, VoIP, IoT</td>
                    </tr>
                    <tr>
                      <td><strong>Head-of-Line Blocking</strong></td>
                      <td>Yes (one lost packet blocks all)</td>
                      <td>No (independent datagrams)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Protocol Overhead Comparison (header bytes per packet)"
                data={[
                  { label: 'UDP', value: 8, color: '#10b981' },
                  { label: 'QUIC', value: 26, color: '#f59e0b' },
                  { label: 'TCP (min)', value: 20, color: '#3b82f6' },
                  { label: 'TCP (max)', value: 60, color: '#3b82f6' },
                  { label: 'TCP + TLS 1.3', value: 53, color: '#8b5cf6' },
                ]}
                maxValue={65}
                unit=" bytes"
              />

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>QUIC Protocol:</strong> QUIC (Quick UDP Internet Connections) is Google's transport protocol built on UDP. It combines the reliability of TCP with the speed of UDP, adding built-in TLS 1.3 encryption, multiplexed streams without head-of-line blocking, and 0-RTT connection establishment. HTTP/3 runs entirely over QUIC.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: HTTP EVOLUTION
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="http-evolution">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🚀</span> HTTP Evolution
              </h2>

              <p>
                HTTP (Hypertext Transfer Protocol) has evolved dramatically from its original text-based design to a highly optimized binary protocol running over QUIC. Each version addressed critical performance limitations of its predecessor.
              </p>

              <h3>HTTP/1.1 (1997)</h3>
              <p>The workhorse of the web for over 15 years. Key features and limitations:</p>
              <ul>
                <li><strong>Persistent Connections:</strong> Keep-Alive by default, reuse TCP connections across requests</li>
                <li><strong>Pipelining:</strong> Send multiple requests without waiting for responses (rarely used due to head-of-line blocking)</li>
                <li><strong>Chunked Transfer:</strong> Stream responses without knowing total Content-Length upfront</li>
                <li><strong>Head-of-Line Blocking:</strong> Requests on the same connection must be processed in order</li>
                <li><strong>Workaround:</strong> Browsers open 6-8 parallel TCP connections per domain (domain sharding)</li>
                <li><strong>Text-based:</strong> Headers are human-readable but verbose (often 500+ bytes of repeated headers)</li>
              </ul>

              <h3>HTTP/2 (2015)</h3>
              <p>A major leap forward with binary framing and multiplexing:</p>
              <ul>
                <li><strong>Binary Protocol:</strong> All communication in binary frames (more efficient parsing)</li>
                <li><strong>Multiplexing:</strong> Multiple streams over a single TCP connection, interleaved without blocking</li>
                <li><strong>Stream Prioritization:</strong> Clients can assign weight and dependency to streams</li>
                <li><strong>Header Compression (HPACK):</strong> Compresses headers using Huffman coding and a shared header table; reduces header size by 85-88%</li>
                <li><strong>Server Push:</strong> Server proactively sends resources before client requests them (deprecated in most browsers)</li>
                <li><strong>Limitation:</strong> Still runs over TCP, so a single lost packet causes head-of-line blocking across ALL streams</li>
              </ul>

              <h3>HTTP/3 (2022)</h3>
              <p>The latest version replaces TCP entirely with QUIC:</p>
              <ul>
                <li><strong>Built on QUIC:</strong> UDP-based transport with built-in TLS 1.3 encryption</li>
                <li><strong>No TCP Head-of-Line Blocking:</strong> Lost packets only affect their individual stream, not all streams</li>
                <li><strong>0-RTT Connection:</strong> Resume previous connections with zero round-trip-time (for known servers)</li>
                <li><strong>Connection Migration:</strong> Connections survive network changes (e.g., Wi-Fi to cellular) via connection IDs</li>
                <li><strong>QPACK:</strong> Header compression designed for QUIC out-of-order delivery</li>
                <li><strong>Improved Loss Recovery:</strong> Per-stream flow control, better congestion control</li>
              </ul>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>HTTP/1.1</th>
                      <th>HTTP/2</th>
                      <th>HTTP/3</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Transport</strong></td>
                      <td>TCP</td>
                      <td>TCP</td>
                      <td>QUIC (over UDP)</td>
                    </tr>
                    <tr>
                      <td><strong>Multiplexing</strong></td>
                      <td>No (1 req at a time per conn)</td>
                      <td>Yes (multiple streams)</td>
                      <td>Yes (independent streams)</td>
                    </tr>
                    <tr>
                      <td><strong>Head-of-Line Blocking</strong></td>
                      <td>Application + Transport</td>
                      <td>Transport only (TCP)</td>
                      <td>None</td>
                    </tr>
                    <tr>
                      <td><strong>Header Compression</strong></td>
                      <td>None</td>
                      <td>HPACK</td>
                      <td>QPACK</td>
                    </tr>
                    <tr>
                      <td><strong>Encryption</strong></td>
                      <td>Optional (HTTPS)</td>
                      <td>Practically required</td>
                      <td>Built-in (always encrypted)</td>
                    </tr>
                    <tr>
                      <td><strong>Connection Setup</strong></td>
                      <td>1 RTT (TCP) + 2 RTT (TLS 1.2)</td>
                      <td>1 RTT (TCP) + 1 RTT (TLS 1.3)</td>
                      <td>1 RTT (0-RTT for resumption)</td>
                    </tr>
                    <tr>
                      <td><strong>Connection Migration</strong></td>
                      <td>No</td>
                      <td>No</td>
                      <td>Yes (connection ID based)</td>
                    </tr>
                    <tr>
                      <td><strong>Server Push</strong></td>
                      <td>No</td>
                      <td>Yes (deprecated)</td>
                      <td>Yes (rarely used)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Connection Setup Latency (round trips before first data byte)"
                data={[
                  { label: 'HTTP/1.1 + TLS 1.2', value: 3, color: '#ef4444' },
                  { label: 'HTTP/2 + TLS 1.3', value: 2, color: '#f59e0b' },
                  { label: 'HTTP/3 (QUIC)', value: 1, color: '#10b981' },
                  { label: 'HTTP/3 (0-RTT)', value: 0.5, color: '#22c55e' },
                ]}
                maxValue={3.5}
                unit=" RTT"
              />

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Adoption Status:</strong> As of 2025, HTTP/2 is used by ~35% of all websites and supported by all major browsers. HTTP/3 adoption is growing rapidly -- Google, Cloudflare, Facebook, and most CDNs support it. About 30% of web traffic now uses HTTP/3. Always negotiate the highest version supported by both client and server.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: TLS/SSL
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="tls-ssl">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔒</span> TLS/SSL
              </h2>

              <p>
                <strong>TLS (Transport Layer Security)</strong> is the cryptographic protocol that provides encryption, authentication, and integrity for internet communications. SSL is the deprecated predecessor (SSL 3.0 was superseded by TLS 1.0 in 1999). Modern systems use TLS 1.2 or TLS 1.3.
              </p>

              <TLSHandshakeDiagram />

              <h3>TLS 1.3 Handshake (Detailed)</h3>
              <ol>
                <li><strong>ClientHello:</strong> Client sends supported cipher suites, TLS version, key share (Diffie-Hellman public value), and random bytes. Client also sends SNI (Server Name Indication) for virtual hosting.</li>
                <li><strong>ServerHello:</strong> Server selects cipher suite, sends its key share. At this point, both sides can derive the shared secret using ECDHE (Elliptic-Curve Diffie-Hellman Ephemeral).</li>
                <li><strong>Server Certificate + Verify:</strong> Server sends certificate chain (encrypted), certificate verify (signature proving ownership of private key), and Finished message.</li>
                <li><strong>Client Finished:</strong> Client verifies certificate chain, sends Finished message. Connection is now fully encrypted.</li>
              </ol>

              <h3>Certificate Chain of Trust</h3>
              <div className="code-block">
                <div className="code-block__header">
                  <span>Certificate Chain Validation</span>
                </div>
                <pre><code>{`Root CA (pre-installed in OS/browser trust store)
  └── Intermediate CA (signed by Root CA)
       └── Server Certificate (signed by Intermediate CA)
            ├── Subject: www.example.com
            ├── Public Key: [RSA 2048 or ECDSA P-256]
            ├── Validity: 2024-01-01 to 2025-01-01
            ├── SANs: example.com, *.example.com
            └── Issuer: Let's Encrypt Authority X3

Validation Steps:
1. Is the certificate expired? (check validity dates)
2. Does the domain match? (CN or SAN)
3. Is the chain valid? (each cert signed by parent)
4. Is the root CA trusted? (in local trust store)
5. Is the certificate revoked? (OCSP stapling / CRL)
6. Certificate Transparency? (CT logs for audit)`}</code></pre>
              </div>

              <h3>Cipher Suites</h3>
              <p>A cipher suite defines the specific algorithms used for each cryptographic operation in the TLS connection:</p>

              <div className="code-block">
                <div className="code-block__header">
                  <span>TLS 1.3 Cipher Suite Example</span>
                </div>
                <pre><code>{`TLS_AES_256_GCM_SHA384
 │    │       │    │
 │    │       │    └── Hash: SHA-384 (for HMAC, key derivation)
 │    │       └── Mode: GCM (Galois/Counter Mode - AEAD)
 │    └── Cipher: AES-256 (symmetric encryption)
 └── Protocol: TLS

TLS 1.3 simplified cipher suites to only 5:
  TLS_AES_128_GCM_SHA256        (most common)
  TLS_AES_256_GCM_SHA384        (higher security)
  TLS_CHACHA20_POLY1305_SHA256  (better on mobile/ARM)
  TLS_AES_128_CCM_SHA256
  TLS_AES_128_CCM_8_SHA256

Key Exchange: Always ECDHE (ephemeral = forward secrecy)
Authentication: RSA or ECDSA (certificate signature)`}</code></pre>
              </div>

              <h3>Mutual TLS (mTLS)</h3>
              <p>
                In standard TLS, only the server presents a certificate. In <strong>mTLS (mutual TLS)</strong>, both client and server authenticate each other with certificates. This is critical for service-to-service communication in microservices architectures and zero trust networks.
              </p>
              <ul>
                <li><strong>Standard TLS:</strong> Server proves identity to client (one-way authentication)</li>
                <li><strong>mTLS:</strong> Both sides prove identity (two-way authentication)</li>
                <li><strong>Use Cases:</strong> Service mesh (Istio, Linkerd), API authentication, B2B integrations, IoT device authentication</li>
                <li><strong>Certificate Management:</strong> Typically automated with tools like cert-manager, Vault, or SPIFFE/SPIRE</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>TLS 1.2 vs 1.3:</strong> TLS 1.3 removed insecure algorithms (RC4, DES, 3DES, MD5, SHA-1, static RSA key exchange), requires forward secrecy (ECDHE only), reduced handshake from 2 RTT to 1 RTT, and supports 0-RTT resumption. Always prefer TLS 1.3 in production. TLS 1.0 and 1.1 are deprecated and should be disabled.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: DNS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="dns">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📡</span> DNS
              </h2>

              <p>
                The <strong>Domain Name System (DNS)</strong> is the internet's phone book -- it translates human-readable domain names (like example.com) into machine-readable IP addresses (like 93.184.216.34). DNS is a hierarchical, distributed database essential to virtually every internet interaction.
              </p>

              <DNSResolutionDiagram />

              <h3>DNS Resolution Flow</h3>
              <ol>
                <li><strong>Browser Cache:</strong> Check if the domain was recently resolved (typically 60s TTL)</li>
                <li><strong>OS Cache / Hosts File:</strong> Check the operating system DNS cache and /etc/hosts</li>
                <li><strong>Recursive Resolver:</strong> Query the ISP or configured (8.8.8.8, 1.1.1.1) recursive resolver</li>
                <li><strong>Root Name Server:</strong> Resolver queries one of 13 root server clusters (a.root-servers.net through m.root-servers.net). Root returns the TLD server address.</li>
                <li><strong>TLD Name Server:</strong> Handles top-level domains (.com, .org, .net). Returns the authoritative name server for the specific domain.</li>
                <li><strong>Authoritative Name Server:</strong> The final authority for the domain. Returns the actual IP address (A/AAAA record).</li>
                <li><strong>Response Cached:</strong> Each resolver caches the result based on the record TTL.</li>
              </ol>

              <h3>DNS Record Types</h3>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Record</th>
                      <th>Purpose</th>
                      <th>Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>A</strong></td>
                      <td>Maps domain to IPv4 address</td>
                      <td>example.com → 93.184.216.34</td>
                    </tr>
                    <tr>
                      <td><strong>AAAA</strong></td>
                      <td>Maps domain to IPv6 address</td>
                      <td>example.com → 2606:2800:220:1:248:...</td>
                    </tr>
                    <tr>
                      <td><strong>CNAME</strong></td>
                      <td>Alias pointing to another domain</td>
                      <td>www.example.com → example.com</td>
                    </tr>
                    <tr>
                      <td><strong>MX</strong></td>
                      <td>Mail server for the domain (with priority)</td>
                      <td>example.com → 10 mail.example.com</td>
                    </tr>
                    <tr>
                      <td><strong>NS</strong></td>
                      <td>Authoritative name server for the domain</td>
                      <td>example.com → ns1.example.com</td>
                    </tr>
                    <tr>
                      <td><strong>TXT</strong></td>
                      <td>Arbitrary text (SPF, DKIM, domain verification)</td>
                      <td>{"example.com → \"v=spf1 include:_spf.google.com ~all\""}</td>
                    </tr>
                    <tr>
                      <td><strong>SOA</strong></td>
                      <td>Start of Authority (zone admin info, serial, refresh)</td>
                      <td>Primary NS, admin email, serial number, timers</td>
                    </tr>
                    <tr>
                      <td><strong>SRV</strong></td>
                      <td>Service location (host + port for a service)</td>
                      <td>_sip._tcp.example.com → 5060 sipserver.example.com</td>
                    </tr>
                    <tr>
                      <td><strong>PTR</strong></td>
                      <td>Reverse DNS (IP to domain)</td>
                      <td>34.216.184.93.in-addr.arpa → example.com</td>
                    </tr>
                    <tr>
                      <td><strong>CAA</strong></td>
                      <td>Certificate Authority Authorization</td>
                      <td>{"example.com → 0 issue \"letsencrypt.org\""}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>DNS Caching and TTL</h3>
              <div className="code-block">
                <div className="code-block__header">
                  <span>DNS Caching Strategy</span>
                </div>
                <pre><code>{`TTL (Time To Live) determines how long a record is cached:

High TTL (86400s = 24h):
  + Less DNS traffic, faster resolution from cache
  - Slow propagation during DNS changes / failover
  Best for: Stable records that rarely change

Low TTL (60s = 1min):
  + Fast propagation, quick failover
  - More DNS queries, slightly higher latency
  Best for: Records that change frequently, failover scenarios

Common TTL Strategy:
  A records:     300s  (5 min) - good balance
  CNAME records: 3600s (1 hour) - rarely change
  MX records:    3600s (1 hour) - mail routing
  NS records:    86400s (24 hours) - very stable
  TXT records:   3600s (1 hour) - SPF/DKIM

Pro Tip: Before a DNS migration, lower TTL to 60s
         24 hours in advance to drain caches.`}</code></pre>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🎯</span>
                <div className="note__content">
                  <strong>DNS-based Load Balancing:</strong> DNS can distribute traffic by returning different IPs for the same domain (round-robin DNS). Services like AWS Route 53, Cloudflare DNS, and Google Cloud DNS offer weighted routing, latency-based routing, geolocation routing, and health-check-based failover. However, DNS-based load balancing is limited by TTL caching and client resolver behavior.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: API STYLES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="api-styles">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔌</span> API Styles
              </h2>

              <p>
                Choosing the right API communication style is a critical design decision that affects performance, developer experience, and system architecture. Here are the five major styles used in modern systems.
              </p>

              <h3>REST (Representational State Transfer)</h3>
              <ul>
                <li><strong>Architecture:</strong> Resource-oriented, stateless, uses HTTP methods (GET, POST, PUT, PATCH, DELETE)</li>
                <li><strong>Format:</strong> Typically JSON (or XML), human-readable</li>
                <li><strong>Strengths:</strong> Simple, widely understood, great tooling, cacheable, works with any language</li>
                <li><strong>Weaknesses:</strong> Over-fetching/under-fetching, multiple round trips for complex queries, no built-in streaming</li>
                <li><strong>Best For:</strong> Public APIs, CRUD applications, web/mobile backends, microservices with simple data needs</li>
              </ul>

              <h3>gRPC (Google Remote Procedure Call)</h3>
              <ul>
                <li><strong>Architecture:</strong> RPC-based, uses Protocol Buffers (protobuf) for serialization</li>
                <li><strong>Format:</strong> Binary (protobuf), strongly typed with .proto schema definitions</li>
                <li><strong>Strengths:</strong> 7-10x faster than JSON REST, bidirectional streaming, code generation in 10+ languages, HTTP/2 multiplexing</li>
                <li><strong>Weaknesses:</strong> Not human-readable, limited browser support, harder debugging, learning curve</li>
                <li><strong>Best For:</strong> Service-to-service communication, low-latency microservices, polyglot environments, streaming data</li>
              </ul>

              <h3>GraphQL</h3>
              <ul>
                <li><strong>Architecture:</strong> Query language for APIs, single endpoint, client specifies exactly what data it needs</li>
                <li><strong>Format:</strong> JSON response, GraphQL query language for requests</li>
                <li><strong>Strengths:</strong> No over-fetching, single request for complex data, self-documenting schema, strong typing</li>
                <li><strong>Weaknesses:</strong> Complex caching (no HTTP caching), N+1 query problem, complexity for simple APIs, security concerns (query depth attacks)</li>
                <li><strong>Best For:</strong> Complex frontends with varied data needs, mobile apps (bandwidth optimization), API aggregation layers</li>
              </ul>

              <h3>WebSocket</h3>
              <ul>
                <li><strong>Architecture:</strong> Full-duplex, persistent bidirectional connection over a single TCP connection</li>
                <li><strong>Format:</strong> Any (text, binary, JSON)</li>
                <li><strong>Strengths:</strong> Real-time bidirectional communication, low latency, no polling overhead</li>
                <li><strong>Weaknesses:</strong> Stateful connections (harder to scale), no built-in reconnection, complex error handling</li>
                <li><strong>Best For:</strong> Chat applications, live dashboards, collaborative editing, multiplayer games, financial tickers</li>
              </ul>

              <h3>Server-Sent Events (SSE)</h3>
              <ul>
                <li><strong>Architecture:</strong> Server-to-client unidirectional streaming over HTTP</li>
                <li><strong>Format:</strong> Text-based event stream (text/event-stream)</li>
                <li><strong>Strengths:</strong> Simple, built-in reconnection, works with HTTP/2, uses standard HTTP</li>
                <li><strong>Weaknesses:</strong> Unidirectional (server to client only), text-only, limited browser connection count in HTTP/1.1</li>
                <li><strong>Best For:</strong> Live feeds, notifications, status updates, LLM token streaming, event logs</li>
              </ul>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>REST</th>
                      <th>gRPC</th>
                      <th>GraphQL</th>
                      <th>WebSocket</th>
                      <th>SSE</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Protocol</strong></td>
                      <td>HTTP/1.1+</td>
                      <td>HTTP/2</td>
                      <td>HTTP</td>
                      <td>WS (TCP)</td>
                      <td>HTTP</td>
                    </tr>
                    <tr>
                      <td><strong>Direction</strong></td>
                      <td>Request-Response</td>
                      <td>Unary + Streaming</td>
                      <td>Request-Response</td>
                      <td>Bidirectional</td>
                      <td>Server to Client</td>
                    </tr>
                    <tr>
                      <td><strong>Format</strong></td>
                      <td>JSON/XML</td>
                      <td>Protobuf (binary)</td>
                      <td>JSON</td>
                      <td>Any</td>
                      <td>Text</td>
                    </tr>
                    <tr>
                      <td><strong>Performance</strong></td>
                      <td>Good</td>
                      <td>Excellent</td>
                      <td>Good</td>
                      <td>Excellent</td>
                      <td>Good</td>
                    </tr>
                    <tr>
                      <td><strong>Browser Support</strong></td>
                      <td>Native</td>
                      <td>grpc-web</td>
                      <td>Native</td>
                      <td>Native</td>
                      <td>Native</td>
                    </tr>
                    <tr>
                      <td><strong>Caching</strong></td>
                      <td>HTTP caching</td>
                      <td>None built-in</td>
                      <td>Complex</td>
                      <td>None</td>
                      <td>None</td>
                    </tr>
                    <tr>
                      <td><strong>Type Safety</strong></td>
                      <td>OpenAPI/Swagger</td>
                      <td>Protobuf schema</td>
                      <td>GraphQL schema</td>
                      <td>Manual</td>
                      <td>Manual</td>
                    </tr>
                    <tr>
                      <td><strong>Scalability</strong></td>
                      <td>Stateless (easy)</td>
                      <td>Stateless (easy)</td>
                      <td>Stateless (easy)</td>
                      <td>Stateful (harder)</td>
                      <td>Stateless</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Decision Framework:</strong> Use REST for public APIs and simple CRUD. Use gRPC for internal service-to-service communication where latency matters. Use GraphQL for complex frontends with diverse data needs. Use WebSocket for real-time bidirectional communication. Use SSE for server-initiated event streaming (simpler than WebSocket when bidirectional is not needed).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: LOAD BALANCING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="load-balancing">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚖️</span> Load Balancing Algorithms
              </h2>

              <p>
                Load balancers distribute incoming traffic across multiple backend servers to improve availability, reliability, and performance. The algorithm used determines how traffic is distributed and significantly impacts system behavior.
              </p>

              <h3>Layer 4 vs Layer 7 Load Balancing</h3>
              <ul>
                <li><strong>Layer 4 (Transport):</strong> Routes based on IP address and TCP/UDP port. Faster (no payload inspection), but cannot make decisions based on HTTP headers, cookies, or URL paths. Examples: AWS NLB, HAProxy TCP mode.</li>
                <li><strong>Layer 7 (Application):</strong> Routes based on HTTP content -- URL path, headers, cookies, query parameters. Can do content-based routing, SSL termination, header manipulation. Examples: AWS ALB, Nginx, Envoy, HAProxy HTTP mode.</li>
              </ul>

              <h3>Algorithm Comparison</h3>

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
                      <td>Cycles through servers sequentially</td>
                      <td>Simple, even distribution</td>
                      <td>Ignores server capacity/load</td>
                      <td>Homogeneous servers, stateless apps</td>
                    </tr>
                    <tr>
                      <td><strong>Weighted Round Robin</strong></td>
                      <td>Round robin with weight per server</td>
                      <td>Accounts for different server capacities</td>
                      <td>Static weights, does not adapt</td>
                      <td>Heterogeneous server fleet</td>
                    </tr>
                    <tr>
                      <td><strong>Least Connections</strong></td>
                      <td>Routes to server with fewest active connections</td>
                      <td>Adapts to varying request durations</td>
                      <td>Needs connection tracking</td>
                      <td>Long-lived connections (WebSocket, DB)</td>
                    </tr>
                    <tr>
                      <td><strong>Weighted Least Conn</strong></td>
                      <td>Least connections adjusted by server weight</td>
                      <td>Best of both approaches</td>
                      <td>More complex state tracking</td>
                      <td>Mixed workloads, heterogeneous servers</td>
                    </tr>
                    <tr>
                      <td><strong>IP Hash</strong></td>
                      <td>Hash client IP to determine server</td>
                      <td>Session affinity without cookies</td>
                      <td>Uneven if clients have imbalanced traffic</td>
                      <td>Session stickiness, caching</td>
                    </tr>
                    <tr>
                      <td><strong>Consistent Hashing</strong></td>
                      <td>Hash ring with virtual nodes</td>
                      <td>Minimal redistribution on server add/remove</td>
                      <td>More complex implementation</td>
                      <td>Caches, distributed storage, CDN</td>
                    </tr>
                    <tr>
                      <td><strong>Least Response Time</strong></td>
                      <td>Routes to server with fastest recent response</td>
                      <td>Optimizes for latency</td>
                      <td>Needs continuous health monitoring</td>
                      <td>Latency-sensitive applications</td>
                    </tr>
                    <tr>
                      <td><strong>Random</strong></td>
                      <td>Random server selection</td>
                      <td>No state needed, simple</td>
                      <td>Not perfectly even, no optimization</td>
                      <td>Large server pools, stateless services</td>
                    </tr>
                    <tr>
                      <td><strong>Power of Two Choices</strong></td>
                      <td>Pick 2 random servers, choose the least loaded</td>
                      <td>Near-optimal distribution, simple</td>
                      <td>Needs some load info</td>
                      <td>Large-scale distributed systems</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Consistent Hashing Deep Dive</h3>
              <div className="code-block">
                <div className="code-block__header">
                  <span>Consistent Hashing Ring</span>
                </div>
                <pre><code>{`Hash Ring (0 to 2^32):

                 0
             /       \\
           S1          S3
          /              \\
        key1             key3
        /                  \\
     S2 ───── key2 ───── S1'(virtual)
        \\                  /
         key4             key5
          \\              /
           S3'(v)    S2'(v)
             \\       /
              2^32/2

How it works:
1. Hash each server to multiple points on ring (virtual nodes)
2. Hash each key to a point on ring
3. Walk clockwise to find first server → that server owns the key
4. When a server is added/removed, only keys between it and
   its predecessor are redistributed (~1/N of total keys)

Virtual nodes (100-200 per server):
  - Ensure even distribution
  - Handle heterogeneous servers (more vnodes = more capacity)
  - Used by: DynamoDB, Cassandra, Memcached, Nginx`}</code></pre>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🎯</span>
                <div className="note__content">
                  <strong>Interview Answer Framework:</strong> When discussing load balancing, mention: (1) the layer (L4 vs L7), (2) the algorithm choice and why, (3) health checking strategy (active vs passive), (4) session persistence needs, and (5) failover behavior. For system design, prefer Layer 7 with least connections for most web applications, and consistent hashing for caching layers.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: REVERSE PROXY & API GATEWAY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="reverse-proxy">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🛡️</span> Reverse Proxy & API Gateway
              </h2>

              <p>
                A <strong>reverse proxy</strong> sits in front of backend servers and intercepts client requests. An <strong>API gateway</strong> extends reverse proxy functionality with API-specific features like authentication, rate limiting, and request transformation.
              </p>

              <h3>Reverse Proxy Functions</h3>
              <ul>
                <li><strong>Load Balancing:</strong> Distribute requests across backend servers</li>
                <li><strong>SSL/TLS Termination:</strong> Handle encryption at the proxy, offloading from backends</li>
                <li><strong>Caching:</strong> Cache static content and API responses to reduce backend load</li>
                <li><strong>Compression:</strong> gzip/Brotli compress responses before sending to clients</li>
                <li><strong>Request Routing:</strong> Route based on URL path, headers, or other attributes</li>
                <li><strong>DDoS Protection:</strong> Rate limiting, connection limiting, IP blocking</li>
                <li><strong>Security:</strong> Hide backend server details, add security headers, WAF integration</li>
              </ul>

              <h3>API Gateway Additional Features</h3>
              <ul>
                <li><strong>Authentication/Authorization:</strong> JWT validation, OAuth2, API key management</li>
                <li><strong>Rate Limiting:</strong> Per-client, per-endpoint, sliding window counters</li>
                <li><strong>Request/Response Transformation:</strong> Header injection, body transformation, protocol translation</li>
                <li><strong>API Versioning:</strong> Route different versions to different backends</li>
                <li><strong>Circuit Breaking:</strong> Prevent cascading failures by failing fast</li>
                <li><strong>Analytics and Monitoring:</strong> Request logging, metrics, distributed tracing</li>
                <li><strong>Service Discovery:</strong> Integrate with service registries (Consul, Eureka)</li>
              </ul>

              <h3>Major Solutions Comparison</h3>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Solution</th>
                      <th>Type</th>
                      <th>Strengths</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Nginx</strong></td>
                      <td>Web Server / Reverse Proxy</td>
                      <td>Extremely fast, low memory, mature, huge community</td>
                      <td>Static content, reverse proxy, L7 load balancing</td>
                    </tr>
                    <tr>
                      <td><strong>HAProxy</strong></td>
                      <td>Load Balancer / Proxy</td>
                      <td>Best-in-class L4/L7 LB, advanced health checks, very reliable</td>
                      <td>High-performance TCP/HTTP load balancing</td>
                    </tr>
                    <tr>
                      <td><strong>Kong</strong></td>
                      <td>API Gateway (built on Nginx)</td>
                      <td>Plugin ecosystem, declarative config, Kubernetes-native</td>
                      <td>API management, microservices gateway</td>
                    </tr>
                    <tr>
                      <td><strong>Envoy</strong></td>
                      <td>Service Proxy</td>
                      <td>Cloud-native, xDS API, advanced observability, gRPC support</td>
                      <td>Service mesh data plane, microservices proxy</td>
                    </tr>
                    <tr>
                      <td><strong>Traefik</strong></td>
                      <td>Edge Router / Reverse Proxy</td>
                      <td>Auto-discovery, Let's Encrypt, Docker/K8s native</td>
                      <td>Container orchestration environments</td>
                    </tr>
                    <tr>
                      <td><strong>AWS ALB/NLB</strong></td>
                      <td>Managed Load Balancer</td>
                      <td>Fully managed, auto-scaling, deep AWS integration</td>
                      <td>AWS-hosted applications</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="code-block">
                <div className="code-block__header">
                  <span>Nginx Reverse Proxy Configuration</span>
                </div>
                <pre><code>{`upstream backend_pool {
    least_conn;                     # Load balancing algorithm
    server backend1:8080 weight=3;  # Higher weight = more traffic
    server backend2:8080 weight=1;
    server backend3:8080 backup;    # Only used when others are down
    keepalive 32;                   # Connection pooling
}

server {
    listen 443 ssl http2;
    server_name api.example.com;

    ssl_certificate     /etc/ssl/cert.pem;
    ssl_certificate_key /etc/ssl/key.pem;
    ssl_protocols       TLSv1.3;

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=100r/s;

    location /api/ {
        limit_req zone=api burst=20 nodelay;
        proxy_pass http://backend_pool;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Timeouts
        proxy_connect_timeout 5s;
        proxy_read_timeout 30s;

        # Caching
        proxy_cache api_cache;
        proxy_cache_valid 200 5m;
    }
}`}</code></pre>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Pattern: API Gateway vs Service Mesh</strong> -- An API gateway handles north-south traffic (client to service), while a service mesh handles east-west traffic (service to service). In many architectures, you use both: Kong/AWS API Gateway at the edge, and Istio/Linkerd internally. Envoy uniquely serves as both a standalone proxy and a service mesh data plane (sidecar).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: CDN
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cdn">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🌍</span> CDN
              </h2>

              <p>
                A <strong>Content Delivery Network (CDN)</strong> is a globally distributed network of edge servers that cache and serve content from locations geographically close to users. CDNs reduce latency, offload origin servers, and improve availability.
              </p>

              <h3>How CDNs Work</h3>
              <ol>
                <li><strong>DNS Resolution:</strong> CDN DNS routes user to the nearest edge PoP (Point of Presence) based on geolocation or latency</li>
                <li><strong>Cache Hit:</strong> If edge has the content cached (and it is not expired), serve directly. Latency: 5-30ms.</li>
                <li><strong>Cache Miss:</strong> Edge fetches from origin server (or a regional mid-tier cache), caches it, then serves. Subsequent requests are cache hits.</li>
                <li><strong>Cache Invalidation:</strong> Content is refreshed based on TTL, purge API calls, or cache tags.</li>
              </ol>

              <h3>Push CDN vs Pull CDN</h3>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>Push CDN</th>
                      <th>Pull CDN</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>How content arrives</strong></td>
                      <td>Origin pushes content to CDN proactively</td>
                      <td>CDN pulls content from origin on first request</td>
                    </tr>
                    <tr>
                      <td><strong>Cache population</strong></td>
                      <td>Pre-populated, content ready before first request</td>
                      <td>Lazy; first request causes cache miss</td>
                    </tr>
                    <tr>
                      <td><strong>Origin load</strong></td>
                      <td>Higher during push, minimal during serving</td>
                      <td>Spikes on cache miss, thundering herd risk</td>
                    </tr>
                    <tr>
                      <td><strong>Best for</strong></td>
                      <td>Static assets, known content, large files</td>
                      <td>Dynamic content, long-tail content, APIs</td>
                    </tr>
                    <tr>
                      <td><strong>Example</strong></td>
                      <td>Upload video to CDN before release</td>
                      <td>CDN fetches blog post on first visitor</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Cache Invalidation Strategies</h3>
              <ul>
                <li><strong>TTL-based:</strong> Content expires after a set time (Cache-Control: max-age=3600). Simple but not instant.</li>
                <li><strong>Purge API:</strong> Explicitly invalidate specific URLs or cache keys via API call. Instant but requires integration.</li>
                <li><strong>Cache Tags / Surrogate Keys:</strong> Tag related content (e.g., "product-123"), purge all content with that tag at once. Best for complex invalidation patterns.</li>
                <li><strong>Stale-While-Revalidate:</strong> Serve stale content while fetching fresh content in background. Eliminates cache miss latency.</li>
                <li><strong>Versioned URLs:</strong> Append hash to filename (style.abc123.css). New version = new URL = immediate cache bypass. Best for static assets with build pipelines.</li>
              </ul>

              <h3>CDN Edge Computing</h3>
              <p>
                Modern CDNs go beyond caching to execute code at the edge:
              </p>
              <ul>
                <li><strong>Cloudflare Workers:</strong> Run JavaScript/Wasm at 300+ edge locations, sub-millisecond cold start</li>
                <li><strong>AWS CloudFront Functions / Lambda@Edge:</strong> Transform requests/responses at CloudFront edge locations</li>
                <li><strong>Vercel Edge Functions / Deno Deploy:</strong> Deploy serverless functions globally at the edge</li>
                <li><strong>Use Cases:</strong> A/B testing, geolocation-based routing, authentication, request rewriting, personalization, bot detection</li>
              </ul>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>CDN Best Practices:</strong> (1) Use versioned URLs for static assets (cache-busting). (2) Set long TTLs for immutable content, short TTLs for dynamic content. (3) Use stale-while-revalidate for high-traffic pages. (4) Implement origin shield (single-tier cache) to reduce origin load. (5) Monitor cache hit ratio (target: above 90%). (6) Use cache tags for surgical invalidation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: IP ADDRESSING & SUBNETTING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="ip-subnetting">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔢</span> IP Addressing & Subnetting
              </h2>

              <p>
                IP addressing is the foundation of network communication. Understanding IPv4, IPv6, CIDR notation, and subnetting is essential for designing VPCs, configuring firewalls, and troubleshooting connectivity issues.
              </p>

              <h3>IPv4 Addressing</h3>
              <p>
                IPv4 uses 32-bit addresses, written as four octets in dotted decimal notation (e.g., 192.168.1.100). This provides approximately 4.3 billion unique addresses, which have been exhausted -- driving IPv6 adoption and widespread use of NAT.
              </p>

              <h3>Private IP Ranges (RFC 1918)</h3>
              <div className="code-block">
                <div className="code-block__header">
                  <span>Private IPv4 Address Ranges</span>
                </div>
                <pre><code>{`Class A: 10.0.0.0/8        (10.0.0.0 – 10.255.255.255)
         16,777,216 addresses
         Used for: Large enterprise networks, cloud VPCs

Class B: 172.16.0.0/12     (172.16.0.0 – 172.31.255.255)
         1,048,576 addresses
         Used for: Medium enterprise networks

Class C: 192.168.0.0/16    (192.168.0.0 – 192.168.255.255)
         65,536 addresses
         Used for: Home/small office networks

Loopback: 127.0.0.0/8     (127.0.0.1 = localhost)
Link-local: 169.254.0.0/16 (APIPA, no DHCP available)

Cloud VPC Defaults:
  AWS:   10.0.0.0/16 (default VPC: 172.31.0.0/16)
  GCP:   10.128.0.0/9 (auto mode)
  Azure: 10.0.0.0/16 (default)`}</code></pre>
              </div>

              <h3>CIDR Notation and Subnet Calculations</h3>
              <div className="code-block">
                <div className="code-block__header">
                  <span>CIDR Subnet Quick Reference</span>
                </div>
                <pre><code>{`CIDR    Subnet Mask         Hosts    Common Use
/32     255.255.255.255     1        Single host route
/31     255.255.255.254     2        Point-to-point link
/30     255.255.255.252     2        Point-to-point link
/28     255.255.255.240     14       Small subnet
/27     255.255.255.224     30       Small subnet
/26     255.255.255.192     62       Medium subnet
/25     255.255.255.128     126      Medium subnet
/24     255.255.255.0       254      Standard subnet (Class C)
/22     255.255.252.0       1,022    Large subnet
/20     255.255.240.0       4,094    Large subnet
/16     255.255.0.0         65,534   VPC/large network
/8      255.0.0.0           16.7M    Enterprise network

Formula: Usable hosts = 2^(32 - prefix) - 2
         (subtract network address and broadcast address)

Example: 192.168.10.0/24
  Network:   192.168.10.0
  First host: 192.168.10.1
  Last host:  192.168.10.254
  Broadcast:  192.168.10.255
  Usable:     254 hosts`}</code></pre>
              </div>

              <h3>IPv6</h3>
              <p>
                IPv6 uses 128-bit addresses, providing approximately 3.4 x 10^38 unique addresses. Written as eight groups of four hex digits separated by colons (e.g., 2001:0db8:85a3:0000:0000:8a2e:0370:7334).
              </p>
              <ul>
                <li><strong>Address Format:</strong> 2001:db8::1 (consecutive zero groups can be abbreviated with ::)</li>
                <li><strong>No NAT needed:</strong> Enough addresses for every device to have a public IP</li>
                <li><strong>No broadcast:</strong> Uses multicast and anycast instead</li>
                <li><strong>Built-in security:</strong> IPSec was designed as mandatory (now optional)</li>
                <li><strong>Simplified header:</strong> Fixed 40-byte header (vs IPv4 variable 20-60 bytes)</li>
                <li><strong>Adoption:</strong> ~45% of Google traffic uses IPv6 (2025), growing steadily</li>
              </ul>

              <div className="note note--tip">
                <span className="note__icon">🎯</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When designing cloud architectures, always plan your VPC CIDR ranges carefully to avoid overlaps (especially for VPC peering). Use /16 for VPCs, /24 for subnets across multiple AZs, and ensure room for future growth. AWS recommends non-overlapping CIDR blocks from the RFC 1918 range.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 13: NETWORK SECURITY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="network-security">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔐</span> Network Security
              </h2>

              <p>
                Network security encompasses the tools, techniques, and policies that protect network infrastructure, data in transit, and services from unauthorized access, attacks, and disruptions.
              </p>

              <h3>Firewalls</h3>
              <ul>
                <li><strong>Stateless Firewall:</strong> Filters packets based on source/destination IP, port, and protocol. Each packet evaluated independently. Fast but limited. Example: AWS Network ACLs.</li>
                <li><strong>Stateful Firewall:</strong> Tracks active connections. Allows return traffic for established connections automatically. Example: AWS Security Groups, iptables with conntrack.</li>
                <li><strong>Next-Gen Firewall (NGFW):</strong> Deep packet inspection, application awareness, intrusion prevention, SSL inspection. Example: Palo Alto, Fortinet.</li>
              </ul>

              <h3>Web Application Firewall (WAF)</h3>
              <p>
                A WAF operates at Layer 7 and protects web applications from common attacks:
              </p>
              <ul>
                <li><strong>SQL Injection:</strong> Detect and block malicious SQL in request parameters</li>
                <li><strong>XSS (Cross-Site Scripting):</strong> Block scripts injected into web pages</li>
                <li><strong>CSRF Protection:</strong> Validate tokens on state-changing requests</li>
                <li><strong>Rate Limiting:</strong> Throttle excessive requests from single sources</li>
                <li><strong>Bot Detection:</strong> Distinguish legitimate users from automated bots</li>
                <li><strong>Tools:</strong> AWS WAF, Cloudflare WAF, ModSecurity, Imperva</li>
              </ul>

              <h3>DDoS Mitigation</h3>
              <div className="code-block">
                <div className="code-block__header">
                  <span>DDoS Attack Types and Mitigations</span>
                </div>
                <pre><code>{`Volume-Based Attacks (Layer 3-4):
  └── UDP Flood, ICMP Flood, DNS Amplification
  └── Mitigation: Anycast routing, traffic scrubbing,
      blackhole routing, ISP-level filtering
  └── Scale: Can reach 1+ Tbps

Protocol Attacks (Layer 3-4):
  └── SYN Flood, Ping of Death, Smurf Attack
  └── Mitigation: SYN cookies, rate limiting,
      connection timeout tuning
  └── Target: Server/firewall connection state tables

Application Attacks (Layer 7):
  └── HTTP Flood, Slowloris, DNS Query Flood
  └── Mitigation: WAF rules, rate limiting, CAPTCHA,
      behavior analysis, CDN absorption
  └── Harder to detect (looks like legitimate traffic)

Defense in Depth:
  1. CDN/Edge (Cloudflare, AWS Shield) → absorb volume attacks
  2. WAF → filter application attacks
  3. Rate Limiting → throttle per-IP/per-endpoint
  4. Auto-scaling → handle legitimate traffic spikes
  5. Monitoring → detect anomalies in real-time`}</code></pre>
              </div>

              <h3>VPN (Virtual Private Network)</h3>
              <ul>
                <li><strong>Site-to-Site VPN:</strong> Encrypted tunnel between two networks (e.g., office to AWS VPC). Uses IPSec. Provides connectivity between on-premises and cloud.</li>
                <li><strong>Client VPN:</strong> Remote users connect to corporate network. Uses OpenVPN, WireGuard, or IPSec IKEv2.</li>
                <li><strong>WireGuard:</strong> Modern VPN protocol. Simpler code (~4000 lines vs OpenVPN ~100,000), faster, uses state-of-the-art cryptography (ChaCha20, Curve25519). Increasingly the preferred choice.</li>
              </ul>

              <h3>Zero Trust Networking</h3>
              <p>
                The zero trust model assumes no implicit trust based on network location. Every request must be authenticated, authorized, and encrypted -- regardless of whether it originates inside or outside the network perimeter.
              </p>
              <ul>
                <li><strong>Principles:</strong> "Never trust, always verify." Least privilege access. Assume breach.</li>
                <li><strong>Identity-Based:</strong> Every service and user has a verified identity (mTLS, JWT, SPIFFE)</li>
                <li><strong>Micro-segmentation:</strong> Fine-grained network policies, per-service firewall rules</li>
                <li><strong>Continuous Verification:</strong> Re-authenticate and re-authorize on each request</li>
                <li><strong>Encryption Everywhere:</strong> Encrypt all traffic, even internal east-west traffic (mTLS)</li>
                <li><strong>Implementation:</strong> BeyondCorp (Google), Azure AD Conditional Access, Zscaler, Cloudflare Access</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Security Layers Summary:</strong> Defense in depth means applying security at every layer: (1) Network -- firewalls, VPC isolation, VPN, (2) Transport -- TLS/mTLS encryption, (3) Application -- WAF, input validation, CORS, (4) Identity -- authentication, authorization, (5) Data -- encryption at rest, key management, (6) Monitoring -- logging, alerting, threat detection.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 14: SERVICE MESH
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="service-mesh">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🕸️</span> Service Mesh
              </h2>

              <p>
                A <strong>service mesh</strong> is a dedicated infrastructure layer for managing service-to-service communication in a microservices architecture. It handles networking concerns -- mTLS, load balancing, retries, observability, traffic management -- transparently, without requiring application code changes.
              </p>

              <h3>The Sidecar Pattern</h3>
              <p>
                Service meshes typically deploy a proxy as a <strong>sidecar</strong> container alongside each service instance. All inbound and outbound traffic flows through this proxy, which enforces policies and collects telemetry.
              </p>

              <div className="code-block">
                <div className="code-block__header">
                  <span>Service Mesh Architecture</span>
                </div>
                <pre><code>{`┌─────────────────────────────────────────────────────┐
│                   Control Plane                      │
│  (Istio Pilot / Linkerd Control / Consul Connect)   │
│  - Config distribution   - Certificate authority     │
│  - Service discovery     - Policy management         │
└──────────────┬───────────────────┬──────────────────┘
               │ xDS API           │ xDS API
    ┌──────────▼──────────┐ ┌─────▼──────────────┐
    │ Pod A               │ │ Pod B              │
    │ ┌────────────────┐  │ │ ┌────────────────┐ │
    │ │  Service A     │  │ │ │  Service B     │ │
    │ │  (app code)    │  │ │ │  (app code)    │ │
    │ └───────┬────────┘  │ │ └───────┬────────┘ │
    │         │ localhost  │ │         │ localhost │
    │ ┌───────▼────────┐  │ │ ┌───────▼────────┐ │
    │ │  Envoy Sidecar │◄─┼─┼─►  Envoy Sidecar │ │
    │ │  (data plane)  │  │ │ │  (data plane)  │ │
    │ │  - mTLS        │  │ │ │  - mTLS        │ │
    │ │  - Retry/CB    │  │ │ │  - Retry/CB    │ │
    │ │  - Metrics     │  │ │ │  - Metrics     │ │
    │ └────────────────┘  │ │ └────────────────┘ │
    └─────────────────────┘ └────────────────────┘

Traffic: Service A → Envoy A (encrypt) → Envoy B (decrypt) → Service B`}</code></pre>
              </div>

              <h3>Key Features</h3>
              <ul>
                <li><strong>mTLS (Mutual TLS):</strong> Automatic encryption and identity verification for all service-to-service traffic. Certificate rotation without app changes.</li>
                <li><strong>Traffic Management:</strong> Canary deployments, A/B testing, traffic splitting, circuit breaking, retries with exponential backoff, timeouts.</li>
                <li><strong>Observability:</strong> Distributed tracing (Jaeger, Zipkin), metrics (Prometheus), access logs -- all without instrumenting application code.</li>
                <li><strong>Access Control:</strong> Fine-grained authorization policies (e.g., "Service A can call Service B /api/v1 but not /admin").</li>
                <li><strong>Rate Limiting:</strong> Per-service rate limits enforced at the mesh level.</li>
              </ul>

              <h3>Istio vs Linkerd</h3>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Aspect</th>
                      <th>Istio</th>
                      <th>Linkerd</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Data Plane</strong></td>
                      <td>Envoy proxy</td>
                      <td>linkerd2-proxy (Rust, ultra-lightweight)</td>
                    </tr>
                    <tr>
                      <td><strong>Complexity</strong></td>
                      <td>Feature-rich but complex</td>
                      <td>Simpler, opinionated, easier to adopt</td>
                    </tr>
                    <tr>
                      <td><strong>Resource Overhead</strong></td>
                      <td>Higher (Envoy is full-featured)</td>
                      <td>Lower (~10MB per proxy)</td>
                    </tr>
                    <tr>
                      <td><strong>mTLS</strong></td>
                      <td>Full mTLS with certificate management</td>
                      <td>Auto mTLS out of the box</td>
                    </tr>
                    <tr>
                      <td><strong>Traffic Management</strong></td>
                      <td>Very advanced (VirtualService, DestinationRule)</td>
                      <td>Good (TrafficSplit, ServiceProfile)</td>
                    </tr>
                    <tr>
                      <td><strong>Multi-cluster</strong></td>
                      <td>Strong multi-cluster support</td>
                      <td>Multi-cluster supported</td>
                    </tr>
                    <tr>
                      <td><strong>Community</strong></td>
                      <td>Large (CNCF graduated), Google-backed</td>
                      <td>Growing (CNCF graduated), Buoyant-backed</td>
                    </tr>
                    <tr>
                      <td><strong>Best For</strong></td>
                      <td>Large-scale, feature-heavy deployments</td>
                      <td>Teams wanting simplicity and low overhead</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Do You Need a Service Mesh?</strong> A service mesh adds operational complexity. Consider it when you have: (1) many microservices (10+) with complex communication patterns, (2) strong security requirements (mTLS everywhere), (3) need for advanced traffic management (canary, circuit breaking), (4) observability gaps. For simpler architectures, a reverse proxy with retries and circuit breaking may suffice.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 15: NETWORK TROUBLESHOOTING
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="troubleshooting">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔧</span> Network Troubleshooting
              </h2>

              <p>
                Every engineer needs to troubleshoot network issues. This section covers the essential command-line tools and when to use each one. These tools are frequently asked about in system design and SRE interviews.
              </p>

              <h3>Essential Troubleshooting Tools</h3>

              <div className="code-block">
                <div className="code-block__header">
                  <span>ping - Test Basic Connectivity (ICMP)</span>
                </div>
                <pre><code>{`# Basic connectivity test
$ ping example.com
PING example.com (93.184.216.34): 56 data bytes
64 bytes from 93.184.216.34: icmp_seq=0 ttl=56 time=11.632 ms
64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=11.726 ms

# What it tells you:
#   - Is the host reachable?
#   - Round-trip time (latency)
#   - Packet loss percentage
#   - TTL (number of hops remaining)

# Limitation: Some hosts/firewalls block ICMP
# (e.g., ping fails but HTTP works fine)`}</code></pre>
              </div>

              <div className="code-block">
                <div className="code-block__header">
                  <span>traceroute / tracert - Trace Network Path</span>
                </div>
                <pre><code>{`# Show every hop between you and the destination
$ traceroute example.com
 1  192.168.1.1      1.234 ms  (your router)
 2  10.0.0.1         5.678 ms  (ISP gateway)
 3  72.14.209.81    10.123 ms  (ISP backbone)
 4  142.250.62.142  15.456 ms  (Google edge)
 5  93.184.216.34   20.789 ms  (destination)

# What it tells you:
#   - Full path from source to destination
#   - Latency at each hop
#   - Where packet loss or latency spikes occur
#   - Which ISPs/networks are involved

# Tip: Use 'mtr' for a combined ping+traceroute
#   mtr example.com  (continuous, real-time)`}</code></pre>
              </div>

              <div className="code-block">
                <div className="code-block__header">
                  <span>nslookup / dig - DNS Queries</span>
                </div>
                <pre><code>{`# Simple DNS lookup
$ nslookup example.com
Server:   8.8.8.8
Address:  8.8.8.8#53
Name:     example.com
Address:  93.184.216.34

# Detailed DNS query with dig
$ dig example.com A +short
93.184.216.34

$ dig example.com MX +short
10 mail.example.com

# Query specific DNS record types
$ dig example.com ANY +noall +answer
example.com.  86400  IN  A     93.184.216.34
example.com.  86400  IN  AAAA  2606:2800:220:1:248:...
example.com.  86400  IN  NS    ns1.example.com
example.com.  86400  IN  MX    10 mail.example.com

# Check DNS propagation with specific nameserver
$ dig @8.8.8.8 example.com A
$ dig @1.1.1.1 example.com A

# Trace DNS resolution path
$ dig +trace example.com`}</code></pre>
              </div>

              <div className="code-block">
                <div className="code-block__header">
                  <span>netstat / ss - Connection Information</span>
                </div>
                <pre><code>{`# List all active connections (ss is faster than netstat)
$ ss -tuln
State  Recv-Q  Send-Q  Local Address:Port  Peer Address:Port
LISTEN 0       128     0.0.0.0:80           0.0.0.0:*
LISTEN 0       128     0.0.0.0:443          0.0.0.0:*
LISTEN 0       128     127.0.0.1:5432       0.0.0.0:*

# Show connections with process names
$ ss -tulnp
# -t TCP, -u UDP, -l listening, -n numeric, -p process

# Count connections by state
$ ss -s
Total: 1842
TCP:   1523 (estab 1200, closed 300, timewait 20, ...)

# Find which process is using a port
$ ss -tlnp | grep :8080
$ lsof -i :8080`}</code></pre>
              </div>

              <div className="code-block">
                <div className="code-block__header">
                  <span>tcpdump / Wireshark - Packet Capture</span>
                </div>
                <pre><code>{`# Capture packets on interface eth0
$ tcpdump -i eth0 -n

# Capture only HTTP traffic
$ tcpdump -i eth0 port 80

# Capture traffic to specific host
$ tcpdump -i eth0 host 93.184.216.34

# Capture and save to file (for Wireshark analysis)
$ tcpdump -i eth0 -w capture.pcap -c 1000

# Capture TCP handshake (SYN/ACK flags)
$ tcpdump -i eth0 'tcp[tcpflags] & (tcp-syn|tcp-ack) != 0'

# Capture DNS queries
$ tcpdump -i eth0 port 53

# Common Wireshark filters:
#   http.request.method == "GET"
#   tcp.analysis.retransmission
#   dns.qry.name == "example.com"
#   tls.handshake.type == 1  (ClientHello)
#   tcp.flags.syn == 1 && tcp.flags.ack == 0  (SYN only)`}</code></pre>
              </div>

              <div className="code-block">
                <div className="code-block__header">
                  <span>curl - HTTP Debugging</span>
                </div>
                <pre><code>{`# Verbose HTTP request with timing
$ curl -v -w "\\nDNS: %{time_namelookup}s\\nConnect: %{time_connect}s\\n\\
TLS: %{time_appconnect}s\\nTTFB: %{time_starttransfer}s\\n\\
Total: %{time_total}s\\n" https://example.com

DNS:     0.012s   # DNS resolution time
Connect: 0.045s   # TCP handshake time
TLS:     0.098s   # TLS handshake time
TTFB:    0.156s   # Time to first byte
Total:   0.203s   # Total request time

# Check HTTP/2 or HTTP/3 support
$ curl --http2 -I https://example.com
$ curl --http3 -I https://example.com

# Test with specific DNS / bypass CDN
$ curl --resolve example.com:443:93.184.216.34 https://example.com`}</code></pre>
              </div>

              <h3>Troubleshooting Decision Tree</h3>
              <div className="code-block">
                <div className="code-block__header">
                  <span>Network Troubleshooting Flowchart</span>
                </div>
                <pre><code>{`"Cannot connect to service"

1. DNS working?
   └── dig/nslookup domain → Does it resolve?
       ├── No  → DNS misconfiguration, check NS records
       └── Yes → Continue...

2. Host reachable?
   └── ping IP → Getting responses?
       ├── No  → Check routing (traceroute), firewall rules
       └── Yes → Continue...

3. Port open?
   └── telnet/nc IP PORT → Connection established?
       ├── No  → Service not running, firewall blocking port
       └── Yes → Continue...

4. TLS working?
   └── openssl s_client -connect host:443
       ├── Fail → Certificate issue, TLS version mismatch
       └── OK   → Continue...

5. Application responding?
   └── curl -v https://host/endpoint
       ├── Timeout    → App is slow, check backend logs
       ├── 4xx error  → Auth issue, wrong endpoint
       ├── 5xx error  → Application error, check logs
       └── 200 OK     → Working! Check client-side issue`}</code></pre>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Troubleshooting Approach for Interviews:</strong> Always start from the bottom of the stack and work up: (1) Physical/Network -- can you reach the host? (2) Transport -- is the port open? (3) Application -- is the service responding correctly? This systematic approach demonstrates structured thinking and avoids chasing red herrings.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 16: INTERVIEW QUESTIONS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="interview-questions">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">❓</span> 50+ Interview Questions
              </h2>

              <p>
                These questions cover the full spectrum of networking topics asked in system design and backend engineering interviews. Each question includes a brief answer hint to guide your preparation. Practice explaining these concepts concisely and with real-world examples.
              </p>

              <div className="note note--info">
                <span className="note__icon">🌐</span>
                <div className="note__content">
                  <strong>OSI Model & Fundamentals (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the OSI model and name all 7 layers.</strong> <em>Physical, Data Link, Network, Transport, Session, Presentation, Application. Each layer has specific responsibilities. Data is encapsulated with headers as it moves down the stack.</em></li>
                    <li><strong>What is the difference between the OSI model and the TCP/IP model?</strong> <em>OSI has 7 layers (theoretical), TCP/IP has 4 layers (practical). TCP/IP merges OSI layers 5-7 into Application, and layers 1-2 into Network Access. TCP/IP was built around actual implementations.</em></li>
                    <li><strong>What happens when you type a URL into a browser?</strong> <em>DNS resolution, TCP 3-way handshake, TLS handshake, HTTP request, server processes request, HTTP response, browser renders HTML/CSS/JS. Mention caching at each layer.</em></li>
                    <li><strong>Explain the difference between a switch, router, and hub.</strong> <em>Hub: Layer 1, broadcasts to all ports. Switch: Layer 2, forwards based on MAC address table. Router: Layer 3, routes based on IP addresses between different networks. Each operates at a higher OSI layer.</em></li>
                    <li><strong>What is ARP and how does it work?</strong> <em>Address Resolution Protocol maps IP addresses to MAC addresses on a local network. Broadcasts "Who has 192.168.1.1?" and the owner responds with its MAC address. Cached in ARP table to avoid repeated broadcasts.</em></li>
                    <li><strong>Explain MAC addresses vs IP addresses.</strong> <em>MAC: 48-bit hardware address, Layer 2, locally significant (same LAN). IP: 32/128-bit logical address, Layer 3, globally routable. MAC identifies the device on a local segment, IP identifies it on the internet.</em></li>
                    <li><strong>What is NAT and why is it important?</strong> <em>Network Address Translation maps private IPs to public IPs. Conserves IPv4 addresses. Types: Static NAT (1:1), Dynamic NAT (pool), PAT/NAPT (many:1 using ports). Enables home/office networks to share one public IP.</em></li>
                    <li><strong>What is the difference between unicast, broadcast, multicast, and anycast?</strong> <em>Unicast: one-to-one. Broadcast: one-to-all on subnet. Multicast: one-to-many (subscribed group). Anycast: one-to-nearest (same IP on multiple servers, routed to closest). CDN and DNS root servers use anycast.</em></li>
                    <li><strong>What is MTU and what problems can it cause?</strong> <em>Maximum Transmission Unit. Default Ethernet MTU is 1500 bytes. Packets larger than MTU are fragmented (IPv4) or dropped with ICMP error (IPv6). Path MTU Discovery prevents fragmentation. Jumbo frames (9000 bytes) in data centers.</em></li>
                    <li><strong>Explain the concept of port numbers and well-known ports.</strong> <em>16-bit numbers (0-65535) identifying application endpoints. Well-known: 0-1023 (HTTP=80, HTTPS=443, SSH=22, DNS=53, SMTP=25). Registered: 1024-49151. Dynamic/ephemeral: 49152-65535 for client connections.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🔄</span>
                <div className="note__content">
                  <strong>TCP, UDP & Transport (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the TCP 3-way handshake in detail.</strong> <em>SYN (client sends seq=x), SYN-ACK (server sends seq=y, ack=x+1), ACK (client sends ack=y+1). Establishes connection, synchronizes sequence numbers, negotiates window size. Both sides enter ESTABLISHED state.</em></li>
                    <li><strong>How does TCP ensure reliable delivery?</strong> <em>Sequence numbers for ordering, acknowledgments for confirmation, retransmission on timeout or triple duplicate ACK, checksums for integrity, flow control (sliding window), congestion control (CUBIC, BBR).</em></li>
                    <li><strong>What is TCP congestion control? Explain slow start and AIMD.</strong> <em>Slow start: exponentially increase cwnd until ssthresh. AIMD (Additive Increase, Multiplicative Decrease): increase cwnd by 1 MSS per RTT, halve on loss. Prevents network congestion while maximizing throughput.</em></li>
                    <li><strong>What is head-of-line blocking in TCP?</strong> <em>If one packet is lost, all subsequent packets in the stream must wait for retransmission, even if they arrived successfully. This blocks all multiplexed HTTP/2 streams. QUIC solves this with independent streams.</em></li>
                    <li><strong>When would you choose UDP over TCP?</strong> <em>When speed matters more than reliability: real-time video/audio (VoIP, Zoom), online gaming, DNS queries, IoT telemetry, live streaming. Application handles reliability if needed. Also for broadcast/multicast scenarios.</em></li>
                    <li><strong>Explain TCP TIME_WAIT state and why it exists.</strong> <em>After closing connection, client waits 2*MSL (~60s) before freeing the port. Prevents delayed packets from old connection being misinterpreted by new connection on same port. Can cause port exhaustion on busy servers.</em></li>
                    <li><strong>What is QUIC and how does it improve over TCP?</strong> <em>Built on UDP. 1-RTT connection (0-RTT resumption), built-in TLS 1.3, no head-of-line blocking (independent streams), connection migration (survives network changes). Used by HTTP/3. Developed by Google.</em></li>
                    <li><strong>What is TCP window scaling?</strong> <em>Original TCP window size is 16 bits (max 64KB). Window scaling option (negotiated in handshake) allows scaling by factor up to 14, enabling windows up to ~1GB for high-bandwidth, high-latency connections (satellite, intercontinental).</em></li>
                    <li><strong>Explain the difference between flow control and congestion control.</strong> <em>Flow control: prevents sender from overwhelming the receiver (receiver-driven, advertised window). Congestion control: prevents sender from overwhelming the network (network-driven, congestion window). Effective window = min(rwnd, cwnd).</em></li>
                    <li><strong>What is TCP Nagle algorithm and when should it be disabled?</strong> <em>Buffers small packets and sends them together to reduce overhead. Reduces number of small packets but adds latency. Disable (TCP_NODELAY) for latency-sensitive apps: real-time games, interactive SSH, trading systems.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🔒</span>
                <div className="note__content">
                  <strong>HTTP, TLS & Security (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare HTTP/1.1, HTTP/2, and HTTP/3.</strong> <em>HTTP/1.1: text-based, one request per connection (pipelining rarely used). HTTP/2: binary framing, multiplexing, HPACK compression, server push. HTTP/3: QUIC (UDP), no HOL blocking, 0-RTT, connection migration. Each version addresses prior limitations.</em></li>
                    <li><strong>How does HTTP/2 multiplexing work?</strong> <em>Single TCP connection carries multiple streams. Each stream has a unique ID. Frames from different streams are interleaved. Eliminates need for multiple connections. But still suffers TCP-level HOL blocking on packet loss.</em></li>
                    <li><strong>Explain the TLS 1.3 handshake.</strong> <em>1-RTT: ClientHello (ciphers + key share) to ServerHello (cipher + key share + cert + verify + finished) to Client finished. 0-RTT possible for resumption. Removed insecure algorithms, mandates forward secrecy (ECDHE only).</em></li>
                    <li><strong>What is forward secrecy and why does it matter?</strong> <em>Even if server long-term private key is compromised, past session keys cannot be derived. Achieved by using ephemeral Diffie-Hellman (ECDHE) for each session. Critical for protecting historical traffic. TLS 1.3 requires it.</em></li>
                    <li><strong>How does certificate pinning work?</strong> <em>Client hardcodes expected certificate or public key, rejects any other cert even if signed by trusted CA. Prevents MITM even with compromised CAs. Used in mobile apps. Drawback: certificate rotation requires app update.</em></li>
                    <li><strong>Explain the difference between symmetric and asymmetric encryption in TLS.</strong> <em>Asymmetric (RSA/ECDSA): used during handshake for authentication and key exchange. Slow but allows two parties to agree on a shared secret without prior communication. Symmetric (AES): used for actual data encryption. 100-1000x faster than asymmetric.</em></li>
                    <li><strong>What is mTLS and when would you use it?</strong> <em>Mutual TLS: both client and server present certificates. Used for service-to-service auth in microservices, zero trust networks, B2B APIs. Service mesh (Istio, Linkerd) automates mTLS with automatic cert issuance and rotation.</em></li>
                    <li><strong>How do you mitigate a DDoS attack?</strong> <em>Layer 3-4: anycast, traffic scrubbing, blackhole routing. Layer 7: WAF, rate limiting, CAPTCHA, behavioral analysis. Use CDN to absorb volume. Auto-scale to handle legitimate spikes. Monitor and alert on anomalies.</em></li>
                    <li><strong>What HTTP status codes should an engineer know?</strong> <em>200 OK, 201 Created, 204 No Content, 301 Permanent Redirect, 302 Found, 304 Not Modified, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests, 500 Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout.</em></li>
                    <li><strong>Explain CORS and why it exists.</strong> <em>Cross-Origin Resource Sharing. Browser security: prevents web page from making requests to a different origin. Server must respond with Access-Control-Allow-Origin header. Preflight OPTIONS request for non-simple requests. Essential for API security.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">📡</span>
                <div className="note__content">
                  <strong>DNS, CDN & Infrastructure (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Walk through the DNS resolution process.</strong> <em>Browser cache, OS cache, Recursive resolver, Root server (returns TLD), TLD server (returns authoritative), Authoritative server (returns IP). Results cached at each level based on TTL. Recursive vs iterative queries.</em></li>
                    <li><strong>What DNS record types do you know?</strong> <em>A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (nameserver), TXT (text, SPF/DKIM), SOA (zone authority), SRV (service location), PTR (reverse), CAA (certificate authority). Know when to use each.</em></li>
                    <li><strong>How does a CDN work?</strong> <em>Content cached at edge servers close to users. DNS routes to nearest PoP. Cache hit = served from edge (~5-30ms). Cache miss = fetch from origin, cache, serve. Use TTL, purge API, cache tags for invalidation. 90%+ cache hit ratio target.</em></li>
                    <li><strong>Explain push CDN vs pull CDN.</strong> <em>Push: origin uploads content to CDN proactively. Pull: CDN fetches on first request (lazy). Push better for known, large static files. Pull better for dynamic, long-tail content. Most CDNs use pull with optional push.</em></li>
                    <li><strong>What is DNS TTL and how does it affect failover?</strong> <em>Time-To-Live: how long resolvers cache a record. Low TTL (60s) = fast failover, more DNS queries. High TTL (86400s) = fewer queries, slow failover. Strategy: lower TTL before migrations, then restore. Balance between performance and flexibility.</em></li>
                    <li><strong>How does a load balancer decide where to route a request?</strong> <em>Algorithms: round-robin, weighted round-robin, least connections, IP hash, consistent hashing, least response time. Considerations: L4 vs L7, health checks, session affinity, server capacity. Most common: least connections for web apps.</em></li>
                    <li><strong>What is consistent hashing and why is it important?</strong> <em>Hash ring where servers and keys are mapped to points. Key maps to nearest clockwise server. When a server is added/removed, only ~1/N keys are redistributed. Critical for caches (Memcached, Redis Cluster), distributed DBs (Cassandra, DynamoDB).</em></li>
                    <li><strong>Explain the difference between L4 and L7 load balancing.</strong> <em>L4: routes based on IP/port, no payload inspection, faster, TCP/UDP passthrough. L7: routes based on HTTP content (URL, headers, cookies), can do SSL termination, content-based routing, more flexible. Use L7 for HTTP, L4 for TCP/database.</em></li>
                    <li><strong>What is an API gateway and how does it differ from a reverse proxy?</strong> <em>Reverse proxy: load balancing, SSL termination, caching. API gateway adds: authentication, rate limiting, request transformation, API versioning, analytics. API gateway is a superset of reverse proxy focused on API lifecycle management.</em></li>
                    <li><strong>How do you handle cache invalidation in a CDN?</strong> <em>TTL-based expiration, purge API (by URL/tag), versioned URLs (style.abc123.css), stale-while-revalidate. "Cache invalidation is one of the two hard things in CS." Strategy depends on content freshness requirements and update frequency.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">🏗️</span>
                <div className="note__content">
                  <strong>System Design & Architecture (8 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Design a system that can handle 1 million concurrent WebSocket connections.</strong> <em>Horizontal scaling with sticky sessions (IP hash), connection state in Redis. Use a pub/sub layer (Redis Pub/Sub, Kafka) for broadcasting. Each server handles 50-100K connections. Load balance at L4. Heartbeats for connection health. Consider SSE if unidirectional suffices.</em></li>
                    <li><strong>How would you design a CDN from scratch?</strong> <em>Global PoP deployment (anycast routing), origin shield (mid-tier cache), consistent hashing for cache keys, TTL-based + purge invalidation, health checking, TLS termination at edge, edge computing support, real-time analytics. Consider: cache warming, thundering herd prevention (request coalescing).</em></li>
                    <li><strong>Design a rate limiter for a distributed API.</strong> <em>Algorithms: token bucket, sliding window log, sliding window counter, leaky bucket. Use Redis for distributed state. Key per client+endpoint. Return 429 with Retry-After header. Consider: local + global rate limiting, circuit breaking, graceful degradation.</em></li>
                    <li><strong>When would you choose gRPC over REST?</strong> <em>gRPC for: internal service-to-service, low latency (protobuf ~10x smaller than JSON), streaming, polyglot (code gen), strong typing. REST for: public APIs, browser clients, simplicity, caching. Many architectures use both: gRPC internally, REST externally (with grpc-gateway).</em></li>
                    <li><strong>How does a service mesh work? When would you use one?</strong> <em>Sidecar proxies intercept all traffic. Control plane configures proxies. Provides: mTLS, traffic management (canary, circuit breaking), observability (traces, metrics). Use when: many microservices (10+), strong security requirements, complex traffic patterns. Adds latency (~1ms per hop).</em></li>
                    <li><strong>Explain zero trust networking.</strong> <em>"Never trust, always verify." No implicit trust from network location. Every request authenticated/authorized (mTLS, JWT). Micro-segmentation, least privilege. Encrypt all traffic (even internal). Continuous verification. Implementation: BeyondCorp, Cloudflare Access, Zscaler.</em></li>
                    <li><strong>How would you debug a "connection refused" error?</strong> <em>Systematic approach: (1) Is DNS resolving correctly? (dig). (2) Is the host reachable? (ping/traceroute). (3) Is the port open? (telnet/nc). (4) Is the service running? (ss -tlnp). (5) Is a firewall blocking? (iptables/security groups). (6) Check service logs. Connection refused = host reached but port not listening.</em></li>
                    <li><strong>Design the networking layer for a multi-region application.</strong> <em>Global load balancing (DNS-based or anycast), regional VPCs with VPC peering/Transit Gateway, cross-region replication for data, CDN for static content, failover with health checks, consider latency-based routing, data sovereignty requirements. Use BGP anycast for global ingress.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🔧</span>
                <div className="note__content">
                  <strong>Troubleshooting & Practical (7 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>A website is slow. How do you diagnose the issue?</strong> <em>Measure: DNS time, TCP connect time, TLS time, TTFB, content download time (curl -w). Check: CDN cache hit ratio, backend latency, database queries, network hops (traceroute), packet loss, bandwidth. Use browser dev tools Network tab for waterfall analysis.</em></li>
                    <li><strong>What tools would you use to capture and analyze network traffic?</strong> <em>tcpdump for command-line capture. Wireshark for GUI analysis. tshark for scripted analysis. For HTTP specifically: mitmproxy, Fiddler, Charles Proxy. In Kubernetes: kubectl exec + tcpdump, or Cilium/Hubble for eBPF-based observability.</em></li>
                    <li><strong>Explain the output of netstat/ss and what you look for.</strong> <em>States: ESTABLISHED (active connections), TIME_WAIT (closed, waiting), CLOSE_WAIT (remote closed, app has not), SYN_SENT (connecting). Look for: port conflicts, connection leaks (many CLOSE_WAIT), SYN flood (many SYN_RECV), too many connections to one backend.</em></li>
                    <li><strong>How do you test if a specific port is reachable?</strong> <em>telnet host port, nc -zv host port, nmap -p port host, curl for HTTP ports. From inside K8s: kubectl exec + nc. Consider: firewalls, security groups, NACLs, service mesh policies that may filter traffic. TCP port scan vs UDP port test.</em></li>
                    <li><strong>A TLS handshake is failing. How do you debug?</strong> <em>openssl s_client -connect host:443 to see cert chain, cipher negotiation, errors. Check: certificate expiration, domain mismatch (SAN), intermediate cert missing, TLS version mismatch, cipher suite incompatibility, OCSP stapling issues. curl -v shows handshake details.</em></li>
                    <li><strong>How do you detect and troubleshoot packet loss?</strong> <em>ping -c 100 host (check % loss). mtr host (continuous per-hop statistics). tcpdump for retransmissions. Wireshark filter: tcp.analysis.retransmission. Causes: network congestion, faulty hardware, firewall drops, buffer overflow. Distinguish random loss from burst loss.</em></li>
                    <li><strong>What is the difference between latency, bandwidth, and throughput?</strong> <em>Latency: time for a single packet to travel (ms). Bandwidth: maximum data rate of a link (Gbps). Throughput: actual data rate achieved (always less than or equal to bandwidth). High bandwidth + high latency = poor interactive performance. Bandwidth-delay product determines TCP window needs.</em></li>
                  </ol>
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

              <h3>RFC Standards</h3>
              <ul>
                <li><strong>RFC 791 - Internet Protocol (IPv4)</strong> - The foundational IP specification defining packet format, addressing, and fragmentation.</li>
                <li><strong>RFC 793 - Transmission Control Protocol (TCP)</strong> - Original TCP specification covering connection establishment, data transfer, and flow control.</li>
                <li><strong>RFC 768 - User Datagram Protocol (UDP)</strong> - The simple, connectionless transport protocol specification.</li>
                <li><strong>RFC 9000 - QUIC: A UDP-Based Multiplexed and Secure Transport</strong> - The QUIC transport protocol specification used by HTTP/3.</li>
                <li><strong>RFC 9110-9114 - HTTP Semantics and HTTP/2, HTTP/3</strong> - Modern HTTP specifications covering semantics, caching, and protocol versions.</li>
                <li><strong>RFC 8446 - TLS 1.3</strong> - The latest TLS specification with improved performance and security.</li>
                <li><strong>RFC 1035 - Domain Names: Implementation and Specification</strong> - The DNS protocol specification.</li>
                <li><strong>RFC 1918 - Address Allocation for Private Internets</strong> - Defines private IPv4 address ranges (10.x, 172.16.x, 192.168.x).</li>
              </ul>

              <h3>Books</h3>
              <ul>
                <li><strong>"Computer Networking: A Top-Down Approach"</strong> by Kurose & Ross - The gold standard networking textbook, explains protocols from application layer down.</li>
                <li><strong>"TCP/IP Illustrated, Volume 1"</strong> by W. Richard Stevens - Deep dive into TCP/IP protocols with real packet traces and analysis.</li>
                <li><strong>"High Performance Browser Networking"</strong> by Ilya Grigorik - Excellent coverage of HTTP/2, WebSocket, WebRTC, and network optimization. Free online at hpbn.co.</li>
                <li><strong>"Network Warrior"</strong> by Gary Donahue - Practical guide to network engineering, switches, routers, and troubleshooting.</li>
                <li><strong>"Designing Data-Intensive Applications"</strong> by Martin Kleppmann - Covers distributed systems networking, consensus protocols, and replication.</li>
                <li><strong>"Site Reliability Engineering"</strong> by Google - Covers load balancing, monitoring, and network reliability at scale.</li>
              </ul>

              <h3>Online Resources</h3>
              <ul>
                <li><strong>Cloudflare Learning Center</strong> - Excellent free resources on DNS, CDN, DDoS, TLS, and web performance.</li>
                <li><strong>Julia Evans Networking Zines</strong> - Fun, accessible explanations of networking concepts (HTTP, DNS, TCP).</li>
                <li><strong>Beej Guide to Network Programming</strong> - Classic practical guide to socket programming in C.</li>
                <li><strong>The Illustrated TLS Connection</strong> (tls13.xargs.org) - Byte-by-byte walkthrough of a TLS 1.3 handshake.</li>
                <li><strong>Mess with DNS</strong> (messwithdns.net) - Interactive tool for experimenting with DNS records.</li>
                <li><strong>Wireshark Documentation & Wiki</strong> - Comprehensive packet analysis guides and protocol references.</li>
                <li><strong>NGINX Blog & Documentation</strong> - Detailed guides on reverse proxy, load balancing, and HTTP protocol features.</li>
                <li><strong>Envoy Proxy Documentation</strong> - Service mesh data plane, traffic management, and observability patterns.</li>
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
                      <td><strong>Load Balancers</strong></td>
                      <td>Nginx, HAProxy, Envoy, Traefik, AWS ALB/NLB, Caddy</td>
                    </tr>
                    <tr>
                      <td><strong>API Gateways</strong></td>
                      <td>Kong, AWS API Gateway, Apigee, Tyk, KrakenD</td>
                    </tr>
                    <tr>
                      <td><strong>Service Meshes</strong></td>
                      <td>Istio, Linkerd, Consul Connect, Kuma, Cilium</td>
                    </tr>
                    <tr>
                      <td><strong>CDN Providers</strong></td>
                      <td>Cloudflare, AWS CloudFront, Fastly, Akamai, Vercel Edge</td>
                    </tr>
                    <tr>
                      <td><strong>DNS Providers</strong></td>
                      <td>Cloudflare DNS, AWS Route 53, Google Cloud DNS, NS1</td>
                    </tr>
                    <tr>
                      <td><strong>Packet Analysis</strong></td>
                      <td>Wireshark, tcpdump, tshark, mitmproxy, Charles Proxy</td>
                    </tr>
                    <tr>
                      <td><strong>Network Monitoring</strong></td>
                      <td>Prometheus + Grafana, Datadog, Nagios, Zabbix, Cilium Hubble</td>
                    </tr>
                    <tr>
                      <td><strong>Security</strong></td>
                      <td>Cloudflare WAF, AWS Shield, ModSecurity, nmap, Nessus</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Know the Fundamentals:</strong> Be able to explain the TCP handshake, how DNS resolution works, and what happens when you type a URL -- from first principles.</li>
                    <li><strong>Understand the Trade-offs:</strong> TCP vs UDP, HTTP/2 vs HTTP/3, L4 vs L7 LB, REST vs gRPC. Always discuss trade-offs, not just definitions.</li>
                    <li><strong>Practice System Design:</strong> Design a CDN, a rate limiter, a global load balancer. Know the networking implications of every system design decision.</li>
                    <li><strong>Hands-on Troubleshooting:</strong> Use curl, dig, traceroute, tcpdump regularly. Be able to debug connectivity issues systematically from Layer 1 up.</li>
                    <li><strong>Security First:</strong> Understand TLS, mTLS, zero trust, DDoS mitigation. Every system design answer should include security considerations.</li>
                    <li><strong>Stay Current:</strong> HTTP/3, QUIC, eBPF networking, service mesh evolution, edge computing. The networking landscape evolves continuously.</li>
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

export default NetworkingFundamentals;
