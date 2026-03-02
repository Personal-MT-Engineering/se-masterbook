import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import TechTooltip from '../components/TechTooltip';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'introduction', label: 'Introduction' },
  { id: 'thought-process', label: 'Thought Process' },
  { id: 'requirements', label: 'Requirements' },
  { id: 'capacity', label: 'Capacity Estimation' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'oauth-flows', label: 'OAuth 2.0 & OIDC Flows' },
  { id: 'token-architecture', label: 'Token Architecture' },
  { id: 'session-sso', label: 'Session Management & SSO' },
  { id: 'mfa', label: 'Multi-Factor Authentication' },
  { id: 'authorization', label: 'Authorization & RBAC/ABAC' },
  { id: 'security', label: 'Security Hardening' },
  { id: 'api', label: 'API Design' },
  { id: 'database', label: 'Database Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AuthSystem() {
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
        {/* Table of Contents - Sidebar */}
        <aside style={{ width: 220, flexShrink: 0, position: 'sticky', top: 'calc(var(--nav-height) + 24px)' }} className="toc-sidebar">
          <style>{`
            @media (max-width: 1024px) {
              .toc-sidebar { display: none !important; }
            }
          `}</style>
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

        {/* Main Content */}
        <main className="problem-detail" style={{ flex: 1, minWidth: 0 }}>
          {/* Back Link */}
          <Link to="/problems" className="back-link">
            ← Back to Problems
          </Link>

          {/* Header */}
          <motion.div
            className="problem-detail__header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="problem-detail__difficulty problem-detail__difficulty--hard">
              Hard
            </span>
            <h1 className="problem-detail__title">Design an Authentication System (OAuth/SSO)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Okta, Auth0, Google, Microsoft, Amazon</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--security">Security</span>
              <span className="tag tag--api">API Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--architecture">Architecture</span>
            </div>
          </motion.div>

          {/* ============ SUMMARY ============ */}
          <section id="summary">
            <AnimatedSection>
              <div className="summary-box">
                <div className="summary-box__title">Quick Summary</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Problem</span>
                    <span className="summary-box__item-value">Design a scalable authentication and authorization platform supporting OAuth 2.0, OpenID Connect, and Single Sign-On</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1B+ users, 100K+ auth requests/sec, 10M+ active sessions, 50K+ tenant organizations</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Token lifecycle management, cross-domain SSO, MFA orchestration, brute force protection, zero-downtime key rotation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">JWT, Redis, PostgreSQL, Kafka, Vault, Nginx, PKCE, TOTP, WebAuthn</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INTRODUCTION ============ */}
          <section id="introduction">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📌</span>
                  Introduction
                </h2>
                <p>
                  Authentication is the foundation of every secure system. It answers the fundamental question:
                  {' '}<strong>who is this user, and can we trust them?</strong> While it may seem straightforward,
                  building a production-grade authentication system at scale is one of the most nuanced system
                  design challenges you will face. A single vulnerability can expose millions of user accounts.
                </p>
                <p>
                  Modern authentication goes far beyond username and password. Enterprise-grade systems like
                  Okta and Auth0 handle <strong>OAuth 2.0 authorization flows</strong>,{' '}
                  <strong>OpenID Connect (OIDC) identity layers</strong>,{' '}
                  <strong>SAML-based Single Sign-On</strong>, and <strong>multi-factor authentication</strong> —
                  all while serving billions of requests per day across thousands of tenant organizations.
                </p>
                <p>
                  This problem tests your understanding of security protocols, cryptographic token design,
                  distributed session management, and the delicate balance between security and user experience.
                  Interviewers at companies like Okta, Google, and Microsoft expect deep knowledge of OAuth 2.0
                  grant types, JWT token architecture, and defense-in-depth strategies.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Authentication system design interviews are unique because security constraints override
                    performance optimization. Unlike most system designs where you optimize for throughput,
                    here you must first prove the system is secure, then show it scales. Start by clarifying
                    whether the interviewer wants a multi-tenant identity provider (like Auth0) or an
                    internal authentication service for a single application.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ THOUGHT PROCESS ============ */}
          <section id="thought-process">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Thought Process: How We Arrive at This Design
                </h2>
                <p>
                  An authentication system is fundamentally different from most system design problems.
                  The primary constraint is not throughput or latency — it is <strong>security correctness</strong>.
                  A feed system that shows a stale post is annoying. An auth system that issues a token to
                  the wrong user is catastrophic. Every architectural decision must pass through the lens
                  of: does this introduce a vulnerability?
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose Authentication into Core Domains
                </h3>
                <p>
                  Authentication is not a single problem. It is four distinct domains that interact:
                </p>
                <ul className="inline-list">
                  <li><strong>Identity Verification:</strong> Confirming a user is who they claim to be (passwords, biometrics, MFA).</li>
                  <li><strong>Token Issuance:</strong> Creating a cryptographic proof of identity that services can trust without re-authenticating.</li>
                  <li><strong>Session Management:</strong> Tracking active sessions across devices, enabling SSO, and handling logout propagation.</li>
                  <li><strong>Authorization:</strong> Determining what an authenticated user is allowed to do (RBAC, ABAC, policy evaluation).</li>
                </ul>
                <p>
                  This decomposition reveals that authentication is <strong>write-light, read-heavy</strong>.
                  A user authenticates once (write) but their token is validated on every single API call (read).
                  At 100K requests per second, the token validation path must be sub-millisecond.
                  This drives the architecture toward stateless tokens (JWTs) verified locally, not centralized
                  session lookups on every request.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When you separate authentication into these four domains, you demonstrate that you understand
                    the problem is not just about checking passwords. Most candidates jump straight to
                    {' '}&quot;use JWT&quot; without explaining why. The decomposition shows systems thinking.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all aspects of authentication are equally challenging. We rank them to allocate design time:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It Is Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token Lifecycle Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Stateless JWTs cannot be revoked after issuance. You must design revocation strategies (short TTL + refresh tokens, blocklists) that balance security with performance. Key rotation must happen without invalidating all active tokens.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Domain SSO</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Browsers block cross-domain cookies. SSO across app1.com and app2.com requires redirect-based protocols (SAML, OIDC) with careful state management to prevent CSRF and token replay attacks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MFA Orchestration</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Supporting multiple MFA methods (TOTP, WebAuthn, SMS, push) with fallback chains, recovery codes, and adaptive risk-based step-up authentication requires a flexible state machine.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Brute Force Protection</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must distinguish legitimate users from attackers without blocking real users. Distributed rate limiting across multiple auth servers requires shared state (Redis) and careful threshold tuning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Password Hashing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood. Use bcrypt/Argon2 with appropriate cost factors. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Token lifecycle management is the hardest problem. This is where 40%
                  of your design effort should go. An interviewer will probe how you handle revocation, rotation,
                  and the tension between stateless verification and real-time security enforcement.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Security and Scale
                </h3>
                <p>
                  Security requirements constrain technology choices far more than scale alone:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>100K auth requests/sec peak</strong> — Token validation must be local (no network hop).
                    This rules out opaque tokens with centralized lookup for the hot path. JWTs verified with
                    cached public keys are the only viable option.
                  </li>
                  <li>
                    <strong>Token revocation within 60 seconds</strong> — Pure stateless JWTs cannot meet this.
                    We need a hybrid: short-lived access tokens (15 min) + a distributed revocation blocklist
                    in <TechTooltip techId="redis">Redis</TechTooltip> checked only on refresh.
                  </li>
                  <li>
                    <strong>99.999% availability for auth</strong> — If auth is down, every service is down.
                    No single point of failure. Multi-region active-active deployment with local token
                    validation as a graceful degradation path.
                  </li>
                  <li>
                    <strong>SOC 2 / GDPR compliance</strong> — Every authentication event must be logged
                    immutably. Secrets must never be stored in plaintext. Key material must be managed by
                    an HSM or dedicated secrets manager like <TechTooltip techId="vault">Vault</TechTooltip>.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Security-First Framework</strong>
                    Every technology choice should answer: &quot;What attack does this prevent?&quot; We use
                    PKCE not because the spec recommends it, but because without it, a malicious app on the
                    same device can intercept the authorization code via a custom URL scheme. The attack
                    vector forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Trust Boundaries
                </h3>
                <p>
                  Auth systems have unique architectural constraints driven by trust boundaries:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Architecture</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedded Auth Library</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Every service implementing its own auth means N implementations to audit, N places for bugs. A vulnerability in one service compromises credentials for all. Unacceptable security surface area.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized Auth Monolith</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Single service for all auth. Simple to audit but becomes a bottleneck and single point of failure. Cannot scale token issuance independently from MFA verification.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Auth Microservices + API Gateway</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Dedicated auth services behind an API gateway. Token validation happens at the gateway (no auth logic in business services). Auth services scale independently. Clear trust boundary: everything behind the gateway is authenticated.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Then Validate with Threat Modeling
                </h3>
                <p>
                  The design process for auth systems adds a critical step that other systems skip — threat modeling:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the trust boundaries. Identify the Authorization Server, Token Service, User Store, Identity Providers, and the API Gateway that enforces authentication.',
                    },
                    {
                      title: 'Deep-Dive OAuth Flows',
                      desc: 'Design every OAuth 2.0 grant type your system supports. Walk through the Authorization Code + PKCE flow step by step. This is where most candidates fail — they cannot explain the redirects.',
                    },
                    {
                      title: 'Token Architecture',
                      desc: 'Define JWT structure, signing algorithms, key rotation strategy, access/refresh token lifecycle, and the revocation mechanism. This is the core of the system.',
                    },
                    {
                      title: 'Threat Model Every Flow',
                      desc: 'For each flow, ask: What if an attacker intercepts the authorization code? What if they steal a refresh token? What if they forge a JWT? Each threat drives a specific countermeasure.',
                    },
                    {
                      title: 'Validate with Attack Scenarios',
                      desc: 'Walk through credential stuffing, token replay, CSRF, and session fixation attacks. Show the interviewer that your design survives each one. This is what separates senior from junior answers.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Common Mistake</strong>
                    Many candidates say &quot;we will use JWT&quot; and move on. An interviewer will immediately
                    ask: &quot;What happens when you need to revoke a JWT before it expires?&quot; If you
                    cannot answer this, your entire token design falls apart. Always address revocation
                    upfront.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REQUIREMENTS ============ */}
          <section id="requirements">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📋</span>
                  Requirements
                </h2>
                <p>
                  Authentication system requirements are uniquely security-driven. Unlike most systems where
                  availability and latency dominate, here <strong>security correctness is the top priority</strong>,
                  followed by availability (because auth downtime means total system downtime), and then performance.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Support OAuth 2.0 authorization flows (Authorization Code, PKCE, Client Credentials, Device Code)</li>
                      <li>OpenID Connect (OIDC) identity layer with ID tokens and UserInfo endpoint</li>
                      <li>Single Sign-On (SSO) across multiple applications and domains</li>
                      <li>Multi-factor authentication (TOTP, WebAuthn/FIDO2, SMS, push notifications)</li>
                      <li>Social login integration (Google, GitHub, Apple, Microsoft)</li>
                      <li>Role-Based Access Control (RBAC) and Attribute-Based Access Control (ABAC)</li>
                      <li>User registration, password reset, email verification flows</li>
                      <li>Session management with device tracking and remote logout</li>
                      <li>API key management for machine-to-machine authentication</li>
                      <li>Audit logging of all authentication and authorization events</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>99.999% availability (auth downtime equals total platform downtime)</li>
                      <li>Token validation latency under 5ms (p99) — happens on every API call</li>
                      <li>Login latency under 500ms (p99) including MFA</li>
                      <li>Support 100K+ authentication requests per second</li>
                      <li>Token revocation propagation within 60 seconds globally</li>
                      <li>Zero-downtime signing key rotation</li>
                      <li>SOC 2 Type II and GDPR compliance</li>
                      <li>Multi-region active-active deployment</li>
                      <li>Brute force protection without blocking legitimate users</li>
                      <li>Cryptographic secrets never stored in plaintext</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>&quot;99.999% availability&quot;</strong> — This means 5.26 minutes of downtime per year.
                    Authentication is the gateway to every service. If auth is down, login, API calls, and
                    service-to-service communication all fail. This forces multi-region active-active deployment
                    with local token validation as a fallback when the central auth service is unreachable.
                    <br /><br />
                    <strong>&quot;Token validation under 5ms&quot;</strong> — This happens on every single API call.
                    At 100K RPS, that is 100K validations per second. A centralized session store lookup would
                    add 2-5ms of network latency. This is why we use JWTs: the resource server validates the
                    token locally using a cached public key. Zero network hops for the hot path.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    We will focus on the core authentication platform: OAuth 2.0/OIDC flows, token management,
                    SSO, MFA, and authorization. We will not cover deep password policy engines, CAPTCHA
                    integration, or device fingerprinting in detail, but will note where they fit.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CAPACITY ESTIMATION ============ */}
          <section id="capacity">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧮</span>
                  Capacity Estimation
                </h2>
                <p>
                  Let us derive the numbers that will drive our infrastructure decisions. Auth systems
                  have a unique traffic pattern: <strong>massive read amplification</strong>. Every API call
                  to every service triggers a token validation. One user login produces thousands of
                  subsequent validations.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Value</th>
                        <th>Derivation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Users</td>
                        <td>1 billion</td>
                        <td>Enterprise + consumer across all tenant organizations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Active Users</td>
                        <td>200M</td>
                        <td>20% DAU/MAU ratio typical for productivity/enterprise apps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Login Events/Day</td>
                        <td>400M</td>
                        <td>200M DAU x 2 sessions/day average (work + mobile)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Login QPS (Peak)</td>
                        <td>~15K</td>
                        <td>400M / 86400 x 3 (peak multiplier) = ~14,000 QPS</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token Validations/Sec</td>
                        <td>500K+</td>
                        <td>Each user makes ~50 API calls/session. These are validated locally (JWT) but refresh token exchanges hit auth servers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token Refresh QPS</td>
                        <td>~30K</td>
                        <td>200M users x 13 refreshes/day (1 per hour for 13 active hours) / 86400 x 3 peak = ~30K</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active Sessions</td>
                        <td>10M concurrent</td>
                        <td>200M DAU / 20 (avg. session spread over day)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Session Store Size</td>
                        <td>~20 GB</td>
                        <td>10M sessions x 2 KB per session (user ID, device info, MFA state, metadata)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Log Volume</td>
                        <td>~5 TB/day</td>
                        <td>Every login, logout, token refresh, MFA event, permission check. ~1B events/day x 5 KB avg</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Read Amplification Insight</strong>
                    <br />
                    A single login event generates: 1 password hash verification + 1 MFA challenge + 1 JWT
                    issuance + 1 refresh token issuance + 1 session creation + 1 audit log write = 6 operations.
                    But that login then enables ~50 API calls per session, each requiring token validation.
                    The ratio of logins to validations is approximately 1:50. This is why JWT (local validation)
                    is critical — you cannot afford a network round-trip for every validation at this scale.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HIGH-LEVEL ARCHITECTURE ============ */}
          <section id="architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏗️</span>
                  High-Level Architecture
                </h2>
                <p>
                  The authentication system follows a <strong>gateway-enforced, microservices architecture</strong>.
                  All authentication logic is centralized behind an API gateway using{' '}
                  <TechTooltip techId="nginx">Nginx</TechTooltip>, ensuring that business services never handle
                  raw credentials. Token validation occurs at the gateway, creating a clear trust boundary.
                </p>

                {/* Architecture SVG Diagram */}
                <div className="architecture-diagram" style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15,23,42,0.6)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.2)' }}>
                    {/* Background Grid */}
                    <defs>
                      <pattern id="authGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(99,102,241,0.05)" strokeWidth="1"/>
                      </pattern>
                      <marker id="authArrow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa"/>
                      </marker>
                      <marker id="authArrowGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981"/>
                      </marker>
                      <marker id="authArrowAmber" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b"/>
                      </marker>
                    </defs>
                    <rect width="1100" height="720" fill="url(#authGrid)"/>

                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#f1f5f9" fontSize="18" fontWeight="700">Authentication System Architecture</text>

                    {/* Client Layer */}
                    <rect x="60" y="60" width="140" height="60" rx="10" fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="2"/>
                    <text x="130" y="85" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Web Client</text>
                    <text x="130" y="105" textAnchor="middle" fill="#94a3b8" fontSize="10">Browser / SPA</text>

                    <rect x="240" y="60" width="140" height="60" rx="10" fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="2"/>
                    <text x="310" y="85" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Mobile Client</text>
                    <text x="310" y="105" textAnchor="middle" fill="#94a3b8" fontSize="10">iOS / Android</text>

                    <rect x="420" y="60" width="140" height="60" rx="10" fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="2"/>
                    <text x="490" y="85" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Third-Party App</text>
                    <text x="490" y="105" textAnchor="middle" fill="#94a3b8" fontSize="10">OAuth Client</text>

                    {/* Arrows from Clients to API Gateway */}
                    <line x1="130" y1="120" x2="430" y2="170" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#authArrow)" strokeDasharray="5,3"/>
                    <line x1="310" y1="120" x2="430" y2="170" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#authArrow)" strokeDasharray="5,3"/>
                    <line x1="490" y1="120" x2="490" y2="170" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#authArrow)" strokeDasharray="5,3"/>

                    {/* API Gateway */}
                    <rect x="350" y="170" width="280" height="55" rx="10" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="2"/>
                    <text x="490" y="193" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">API Gateway (Nginx)</text>
                    <text x="490" y="212" textAnchor="middle" fill="#94a3b8" fontSize="10">TLS Termination + JWT Validation + Rate Limiting</text>

                    {/* Authorization Server */}
                    <line x1="410" y1="225" x2="280" y2="290" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#authArrow)"/>
                    <rect x="140" y="290" width="280" height="55" rx="10" fill="rgba(96,165,250,0.15)" stroke="#60a5fa" strokeWidth="2"/>
                    <text x="280" y="313" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">Authorization Server</text>
                    <text x="280" y="332" textAnchor="middle" fill="#94a3b8" fontSize="10">OAuth 2.0 / OIDC / SAML Endpoints</text>

                    {/* Token Service */}
                    <line x1="570" y1="225" x2="700" y2="290" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#authArrow)"/>
                    <rect x="620" y="290" width="240" height="55" rx="10" fill="rgba(96,165,250,0.15)" stroke="#60a5fa" strokeWidth="2"/>
                    <text x="740" y="313" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">Token Service</text>
                    <text x="740" y="332" textAnchor="middle" fill="#94a3b8" fontSize="10">JWT Issuance + Refresh + Revocation</text>

                    {/* Auth Server to Token Service */}
                    <line x1="420" y1="317" x2="620" y2="317" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#authArrowAmber)" strokeDasharray="4,3"/>
                    <text x="520" y="310" textAnchor="middle" fill="#fbbf24" fontSize="9">gRPC</text>

                    {/* MFA Service */}
                    <line x1="210" y1="345" x2="150" y2="415" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#authArrow)"/>
                    <rect x="50" y="415" width="200" height="55" rx="10" fill="rgba(244,114,182,0.15)" stroke="#f472b6" strokeWidth="2"/>
                    <text x="150" y="438" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="700">MFA Service</text>
                    <text x="150" y="455" textAnchor="middle" fill="#94a3b8" fontSize="10">TOTP / WebAuthn / SMS / Push</text>

                    {/* User Store */}
                    <line x1="340" y1="345" x2="400" y2="415" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#authArrow)"/>
                    <rect x="300" y="415" width="200" height="55" rx="10" fill="rgba(251,191,36,0.15)" stroke="#fbbf24" strokeWidth="2"/>
                    <text x="400" y="438" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">User Store</text>
                    <text x="400" y="455" textAnchor="middle" fill="#94a3b8" fontSize="10">PostgreSQL (credentials + profiles)</text>

                    {/* Session Store */}
                    <line x1="740" y1="345" x2="740" y2="415" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#authArrow)"/>
                    <rect x="620" y="415" width="240" height="55" rx="10" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="2"/>
                    <text x="740" y="438" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Session Store (Redis Cluster)</text>
                    <text x="740" y="455" textAnchor="middle" fill="#94a3b8" fontSize="10">Active sessions + revocation blocklist</text>

                    {/* Identity Provider */}
                    <line x1="280" y1="345" x2="280" y2="530" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#authArrowGreen)" strokeDasharray="5,3"/>
                    <rect x="160" y="530" width="240" height="55" rx="10" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="2"/>
                    <text x="280" y="553" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Identity Providers</text>
                    <text x="280" y="570" textAnchor="middle" fill="#94a3b8" fontSize="10">Google / GitHub / Apple / SAML IdPs</text>

                    {/* Policy Engine */}
                    <rect x="900" y="290" width="170" height="55" rx="10" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth="2"/>
                    <text x="985" y="313" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700">Policy Engine</text>
                    <text x="985" y="332" textAnchor="middle" fill="#94a3b8" fontSize="10">RBAC / ABAC Evaluation</text>
                    <line x1="860" y1="317" x2="900" y2="317" stroke="#a855f7" strokeWidth="1.5" markerEnd="url(#authArrow)"/>

                    {/* Audit Log */}
                    <rect x="540" y="530" width="200" height="55" rx="10" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth="2"/>
                    <text x="640" y="553" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">Audit Log Pipeline</text>
                    <text x="640" y="570" textAnchor="middle" fill="#94a3b8" fontSize="10">Kafka → Elasticsearch</text>
                    <line x1="640" y1="470" x2="640" y2="530" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#authArrowAmber)" strokeDasharray="4,3"/>

                    {/* Secrets Manager */}
                    <rect x="820" y="530" width="200" height="55" rx="10" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="2"/>
                    <text x="920" y="553" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Secrets Manager</text>
                    <text x="920" y="570" textAnchor="middle" fill="#94a3b8" fontSize="10">Vault (signing keys + secrets)</text>
                    <line x1="800" y1="345" x2="920" y2="530" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#authArrow)" strokeDasharray="4,3"/>

                    {/* Monitoring */}
                    <rect x="820" y="630" width="200" height="55" rx="10" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="920" y="653" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Monitoring</text>
                    <text x="920" y="670" textAnchor="middle" fill="#94a3b8" fontSize="10">Prometheus + Grafana</text>

                    {/* Legend */}
                    <rect x="60" y="640" width="350" height="60" rx="8" fill="rgba(15,23,42,0.8)" stroke="rgba(99,102,241,0.2)" strokeWidth="1"/>
                    <text x="80" y="660" fill="#94a3b8" fontSize="10">Legend:</text>
                    <line x1="80" y1="675" x2="110" y2="675" stroke="#60a5fa" strokeWidth="2"/>
                    <text x="115" y="679" fill="#94a3b8" fontSize="9">Sync call</text>
                    <line x1="180" y1="675" x2="210" y2="675" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4,3"/>
                    <text x="215" y="679" fill="#94a3b8" fontSize="9">Async / gRPC</text>
                    <line x1="290" y1="675" x2="320" y2="675" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5,3"/>
                    <text x="325" y="679" fill="#94a3b8" fontSize="9">Federation</text>
                  </svg>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Architecture Rationale</strong>
                    <br />
                    The API Gateway (<TechTooltip techId="nginx">Nginx</TechTooltip>) is the single enforcement
                    point for authentication. Every inbound request passes through it. The gateway validates
                    JWTs using cached public keys — no network hop to the auth service needed. Only login,
                    token refresh, and MFA flows reach the Authorization Server. This means 95%+ of requests
                    never touch the auth backend, keeping it lean and secure.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ OAUTH 2.0 & OIDC FLOWS ============ */}
          <section id="oauth-flows">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔐</span>
                  OAuth 2.0 and OIDC Flow Design
                </h2>
                <p>
                  OAuth 2.0 is an authorization framework, not an authentication protocol. <strong>OpenID Connect
                  (OIDC)</strong> is the authentication layer built on top of OAuth 2.0. Understanding this
                  distinction is critical — OAuth 2.0 grants access to resources; OIDC proves the user's
                  identity.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Authorization Code Flow with PKCE (Recommended for All Clients)
                </h3>
                <p>
                  This is the most secure OAuth flow and should be used for web apps, mobile apps, and SPAs.
                  PKCE (Proof Key for Code Exchange) prevents authorization code interception attacks.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Authorization Code + PKCE Flow</span>
                  </div>
                  <pre className="code-block__body"><code>{`1. Client generates code_verifier (random 43-128 char string)
   code_verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"

2. Client computes code_challenge = BASE64URL(SHA256(code_verifier))
   code_challenge = "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM"

3. Client redirects user to Authorization Server:
   GET /authorize?
     response_type=code&
     client_id=spa_client_123&
     redirect_uri=https://app.example.com/callback&
     scope=openid profile email&
     state=xyzABC123&              // CSRF protection
     code_challenge=E9Melh...&     // PKCE challenge
     code_challenge_method=S256&
     nonce=abc123                   // Replay protection for ID token

4. User authenticates (username/password + MFA if required)

5. Authorization Server redirects back with authorization code:
   302 https://app.example.com/callback?
     code=SplxlOBeZQQYbYS6WxSbIA&
     state=xyzABC123

6. Client exchanges code for tokens (back-channel):
   POST /token
   Content-Type: application/x-www-form-urlencoded

   grant_type=authorization_code&
   code=SplxlOBeZQQYbYS6WxSbIA&
   redirect_uri=https://app.example.com/callback&
   client_id=spa_client_123&
   code_verifier=dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk

7. Authorization Server verifies:
   - code is valid and unused (one-time use)
   - redirect_uri matches exactly
   - SHA256(code_verifier) == code_challenge (PKCE verification)
   - code has not expired (typical 10 min TTL)

8. Authorization Server returns tokens:
   {
     "access_token": "eyJhbGciOiJSUzI1NiIs...",
     "token_type": "Bearer",
     "expires_in": 900,          // 15 minutes
     "refresh_token": "8xLOxBtZp8",
     "id_token": "eyJhbGciOiJSUzI1NiIs...",
     "scope": "openid profile email"
   }`}</code></pre>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Why PKCE is Non-Negotiable</strong>
                    <br />
                    Without PKCE, a malicious app on the same device can register a custom URL scheme matching
                    your redirect URI and intercept the authorization code. With PKCE, even if the attacker
                    gets the code, they cannot exchange it for tokens because they do not have the
                    code_verifier. The code_verifier never leaves the client and is never sent over the
                    redirect (front-channel).
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Client Credentials Flow (Machine-to-Machine)
                </h3>
                <p>
                  Used when a service (not a user) needs to authenticate. There is no user involvement,
                  no redirect, no browser. The client authenticates directly with its credentials.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Client Credentials Flow</span>
                  </div>
                  <pre className="code-block__body"><code>{`POST /token
Content-Type: application/x-www-form-urlencoded
Authorization: Basic base64(client_id:client_secret)

grant_type=client_credentials&
scope=api:read api:write

Response:
{
  "access_token": "eyJhbGciOiJSUzI1NiIs...",
  "token_type": "Bearer",
  "expires_in": 3600,     // 1 hour for M2M
  "scope": "api:read api:write"
  // No refresh_token — client can re-authenticate anytime
  // No id_token — there is no user identity
}`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Device Authorization Flow (IoT / Smart TV)
                </h3>
                <p>
                  For input-constrained devices (smart TVs, CLI tools, IoT devices) that cannot open
                  a browser or handle redirects.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Device Code Flow</span>
                  </div>
                  <pre className="code-block__body"><code>{`1. Device requests a device code:
   POST /device/code
   client_id=tv_client_456&scope=openid profile

   Response:
   {
     "device_code": "GmRhmhcxhwAzkoEqiMEg_DnyEysNkuNh",
     "user_code": "WDJB-MJHT",        // User types this
     "verification_uri": "https://auth.example.com/activate",
     "expires_in": 900,
     "interval": 5                      // Poll interval in seconds
   }

2. Device displays: "Go to auth.example.com/activate and enter code: WDJB-MJHT"

3. Device polls token endpoint every 5 seconds:
   POST /token
   grant_type=urn:ietf:params:oauth:grant-type:device_code&
   device_code=GmRhmhcxhwAzkoEqiMEg_DnyEysNkuNh&
   client_id=tv_client_456

   Response (while waiting): { "error": "authorization_pending" }
   Response (denied):        { "error": "access_denied" }
   Response (approved):      { "access_token": "...", "refresh_token": "..." }

4. User authorizes on their phone/laptop browser (has full keyboard + MFA)`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  OAuth Flow Decision Matrix
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Client Type</th>
                        <th>Recommended Flow</th>
                        <th>Refresh Token?</th>
                        <th>Client Secret?</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SPA (Browser)</td>
                        <td>Auth Code + PKCE</td>
                        <td>Yes (rotating)</td>
                        <td>No (public client)</td>
                        <td>Cannot store secrets in browser. PKCE replaces the secret. Rotating refresh tokens detect theft.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mobile App</td>
                        <td>Auth Code + PKCE</td>
                        <td>Yes (rotating)</td>
                        <td>No (public client)</td>
                        <td>Mobile app binaries can be decompiled. Treat as public client. Use OS-level secure storage for tokens.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server-Side Web</td>
                        <td>Auth Code</td>
                        <td>Yes</td>
                        <td>Yes (confidential)</td>
                        <td>Backend server can securely store client_secret. Token exchange happens server-to-server.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservice</td>
                        <td>Client Credentials</td>
                        <td>No</td>
                        <td>Yes</td>
                        <td>No user context needed. Service authenticates with its own credentials. Secret from Vault.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Smart TV / CLI</td>
                        <td>Device Code</td>
                        <td>Yes</td>
                        <td>No</td>
                        <td>Cannot handle redirects or render a login page. User authenticates on a separate device.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Implicit Flow is Deprecated</strong>
                    <br />
                    The Implicit flow (response_type=token) was designed for SPAs before CORS was widely
                    supported. It returns tokens in the URL fragment, which is logged in browser history
                    and server access logs. The OAuth 2.0 Security Best Current Practice (BCP) now
                    recommends Authorization Code + PKCE for all clients. Never recommend Implicit in
                    an interview.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TOKEN ARCHITECTURE ============ */}
          <section id="token-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎫</span>
                  Token Architecture
                </h2>
                <p>
                  Token architecture is the heart of the authentication system. The choice between JWT
                  (stateless) and opaque tokens (stateful), the token lifecycle, and the revocation strategy
                  directly impact security, scalability, and operational complexity.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  JWT vs Opaque Tokens
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>JWT (Stateless)</th>
                        <th>Opaque Token (Stateful)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Validation</td>
                        <td>Local — verify signature with cached public key. O(1), no network.</td>
                        <td>Requires round-trip to auth server or token introspection endpoint.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Revocation</td>
                        <td>Cannot be revoked until expiry. Must use short TTL + blocklist.</td>
                        <td>Instant revocation — delete from session store.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Size</td>
                        <td>~800 bytes to 2 KB (contains claims). Larger HTTP headers.</td>
                        <td>~32 bytes (random identifier). Minimal overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Information</td>
                        <td>Self-contained — carries user ID, roles, scopes, expiry in the token itself.</td>
                        <td>Reference only — must look up session data from store.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scalability</td>
                        <td>Excellent — no centralized dependency for validation.</td>
                        <td>Limited by session store throughput and availability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Access tokens (short-lived, validated on every request)</td>
                        <td>Refresh tokens (long-lived, used infrequently, must be revocable)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Our design uses a hybrid approach:</strong> JWT access tokens (validated locally,
                  15-minute TTL) paired with opaque refresh tokens (stored in{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip>, revocable instantly). This combines
                  the scalability of JWTs with the revocability of opaque tokens.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  JWT Access Token Structure
                </h3>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">JWT Access Token (decoded)</span>
                  </div>
                  <pre className="code-block__body"><code>{`// Header
{
  "alg": "RS256",           // RSA + SHA-256 (asymmetric)
  "typ": "at+jwt",          // RFC 9068: JWT access token type
  "kid": "key-2024-03-15"   // Key ID for rotation
}

// Payload
{
  "iss": "https://auth.example.com",       // Issuer
  "sub": "user_a1b2c3d4",                  // Subject (user ID)
  "aud": ["https://api.example.com"],      // Audience (which API)
  "exp": 1710500400,                       // Expires (15 min from now)
  "iat": 1710499500,                       // Issued at
  "nbf": 1710499500,                       // Not valid before
  "jti": "txn_unique_id_xyz",             // JWT ID (unique, for blocklist)
  "client_id": "spa_client_123",           // Which OAuth client
  "scope": "openid profile read:data",     // Granted scopes
  "roles": ["user", "editor"],             // RBAC roles
  "org_id": "org_acme_corp",              // Tenant/org context
  "amr": ["pwd", "otp"],                  // Auth methods used
  "auth_time": 1710499200                  // When user actually authenticated
}

// Signature: RSA-SHA256(base64(header) + "." + base64(payload), private_key)`}</code></pre>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why RS256 Instead of HS256?</strong>
                    <br />
                    HS256 (HMAC-SHA256) uses a symmetric key — the same secret signs and verifies. This
                    means every service that validates tokens must have the secret, expanding the attack
                    surface. RS256 uses asymmetric keys: the auth server holds the private key (signs),
                    and all other services hold only the public key (verify). If a resource server is
                    compromised, the attacker can verify tokens but cannot forge them.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Token Expiry Strategy
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Token Type</th>
                        <th>TTL</th>
                        <th>Storage</th>
                        <th>Rotation</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access Token (JWT)</td>
                        <td>15 minutes</td>
                        <td>Client memory only</td>
                        <td>N/A — get new one via refresh</td>
                        <td>Short enough that a stolen token has limited blast radius. Long enough to avoid constant refresh overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Refresh Token (opaque)</td>
                        <td>7 days (sliding)</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> + <TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                        <td>Rotated on every use</td>
                        <td>Rotating refresh tokens: each use issues a new one and invalidates the old. If both old and new are used, all tokens for that session are revoked (theft detection).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ID Token (JWT)</td>
                        <td>1 hour</td>
                        <td>Client memory only</td>
                        <td>Re-issued on refresh</td>
                        <td>Used only for identity claims (name, email). Not sent to resource servers. Longer TTL acceptable because it does not grant access.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Authorization Code</td>
                        <td>10 minutes</td>
                        <td>Auth server memory</td>
                        <td>One-time use</td>
                        <td>Exchanged for tokens immediately. Single-use prevents replay. Short TTL limits the window for interception attacks.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Key Rotation Strategy
                </h3>
                <p>
                  Signing keys must be rotated periodically (e.g., every 90 days) and immediately if compromised.
                  The challenge: rotating a key must not invalidate all existing tokens.
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Zero-Downtime Key Rotation Process</span>
                  </div>
                  <pre className="code-block__body"><code>{`Phase 1: Introduce New Key (Day 0)
  - Generate new RSA key pair in Vault
  - Add new public key to JWKS endpoint (/.well-known/jwks.json)
  - JWKS now contains BOTH old and new public keys
  - Continue signing with OLD private key

Phase 2: Switch Signing Key (Day 1)
  - Begin signing new tokens with NEW private key
  - Set "kid" (Key ID) header to new key ID
  - Old tokens still validate because old public key is in JWKS
  - Resource servers cache JWKS and refresh every 5 min

Phase 3: Drain Old Tokens (Day 1 + max_token_lifetime)
  - Wait for all tokens signed with old key to expire
  - For 15-min access tokens, wait at least 15 min
  - For 7-day refresh tokens, wait at least 7 days

Phase 4: Remove Old Key (Day 8+)
  - Remove old public key from JWKS endpoint
  - Delete old private key from Vault
  - Rotation complete

JWKS Endpoint Response:
{
  "keys": [
    {
      "kty": "RSA",
      "kid": "key-2024-06-15",    // NEW key
      "use": "sig",
      "alg": "RS256",
      "n": "new_modulus...",
      "e": "AQAB"
    },
    {
      "kty": "RSA",
      "kid": "key-2024-03-15",    // OLD key (still valid for verification)
      "use": "sig",
      "alg": "RS256",
      "n": "old_modulus...",
      "e": "AQAB"
    }
  ]
}`}</code></pre>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Revocation Blocklist Design</strong>
                    <br />
                    Even with 15-minute access tokens, there are scenarios requiring immediate revocation:
                    user reports account compromise, admin deactivates user, password change. We maintain
                    a <TechTooltip techId="redis">Redis</TechTooltip> set of revoked JTIs (JWT IDs). The
                    gateway checks this set on every request. Set entries auto-expire when the corresponding
                    JWT would have expired anyway. At 10M active sessions, this set stays under 100 MB —
                    well within Redis capacity. The check adds less than 0.5ms latency.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SESSION MANAGEMENT & SSO ============ */}
          <section id="session-sso">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Session Management and SSO
                </h2>
                <p>
                  Session management bridges the gap between stateless token validation and the
                  stateful reality of user sessions. Users expect to stay logged in across browser tabs,
                  log in once for multiple apps (SSO), and log out from all devices simultaneously.
                  None of these work with stateless tokens alone.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Session Store Architecture
                </h3>
                <p>
                  The session store in <TechTooltip techId="redis">Redis</TechTooltip> tracks active sessions,
                  device bindings, and MFA status. It serves as the source of truth for &quot;is this user
                  currently logged in?&quot;
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Session Data Model (Redis Hash)</span>
                  </div>
                  <pre className="code-block__body"><code>{`// Key: session:{session_id}
// TTL: 30 days (absolute), extended on activity (sliding window)

HSET session:sess_a1b2c3
  user_id          "user_x7y8z9"
  org_id           "org_acme_corp"
  created_at       "2024-03-15T10:00:00Z"
  last_active      "2024-03-15T14:32:00Z"
  ip_address       "203.0.113.42"
  user_agent       "Mozilla/5.0 (Macintosh; ...)"
  device_id        "dev_mac_chrome_abc"
  mfa_completed    "true"
  mfa_method       "totp"
  auth_level       "2"              // 1=password, 2=password+MFA
  refresh_token_id "rt_def456"      // Link to active refresh token
  federated_idp    "google"         // If logged in via social/SSO

// Index for per-user session lookup:
SADD user_sessions:user_x7y8z9 "sess_a1b2c3" "sess_d4e5f6"

// Index for per-org session lookup (admin dashboard):
SADD org_sessions:org_acme_corp "sess_a1b2c3" "sess_g7h8i9"`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cross-Domain SSO Design
                </h3>
                <p>
                  SSO allows a user to log in once and access multiple applications without re-authenticating.
                  The challenge: browsers block cross-domain cookies, so app1.com cannot read a cookie set
                  by auth.example.com on app2.com.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">OIDC-Based SSO Flow</span>
                  </div>
                  <pre className="code-block__body"><code>{`Scenario: User logged into app1.example.com, navigates to app2.example.com

1. app2.example.com redirects to auth.example.com/authorize
   (same OAuth Authorization Code flow as before)

2. auth.example.com checks its own session cookie:
   Cookie: auth_session=sess_a1b2c3 (set during initial login to app1)

3. Since the user already has a valid session, auth.example.com
   SKIPS the login screen and immediately issues a new authorization code.
   This is the "silent authentication" — the user sees a brief redirect flash.

4. app2.example.com exchanges the code for its own tokens.
   The access token audience is ["https://api2.example.com"]
   (different from app1's token audience)

5. Result: User is authenticated on app2 without entering credentials.
   Each app has its own tokens with its own audience/scopes.

Key: The SSO "glue" is the session cookie on auth.example.com.
     Each app gets independent tokens — they do NOT share tokens.

Session Cookie Configuration:
  Set-Cookie: auth_session=sess_a1b2c3;
    Domain=auth.example.com;    // Only sent to auth domain
    Path=/;
    Secure;                      // HTTPS only
    HttpOnly;                    // Not accessible via JavaScript
    SameSite=Lax;               // Sent on top-level navigations (redirects)
    Max-Age=2592000;            // 30 days`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  SAML SSO Integration
                </h3>
                <p>
                  Many enterprise customers require SAML 2.0 SSO integration with their corporate Identity
                  Provider (Okta, Azure AD, PingFederate). Our system acts as the Service Provider (SP).
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">SAML SP-Initiated SSO Flow</span>
                  </div>
                  <pre className="code-block__body"><code>{`1. User accesses app.example.com, not authenticated
2. App redirects to our Auth Server: /saml/login?org=acme_corp
3. Auth Server looks up SAML config for acme_corp:
   - IdP SSO URL: https://acme.okta.com/app/saml/sso
   - IdP Certificate: (for signature verification)
4. Auth Server generates SAML AuthnRequest (XML, signed, base64-encoded)
   and redirects user to IdP SSO URL
5. User authenticates at corporate IdP (Okta)
6. IdP POSTs SAML Response to our ACS (Assertion Consumer Service):
   POST https://auth.example.com/saml/acs
   SAMLResponse=base64(signed_xml_assertion)
7. Auth Server validates:
   - XML signature against IdP certificate
   - Assertion not expired (NotOnOrAfter)
   - Audience matches our SP Entity ID
   - InResponseTo matches our original request ID
8. Extract user identity from assertion (NameID, attributes)
9. Map SAML identity to local user (JIT provisioning if new)
10. Issue OAuth tokens (our system always uses OAuth tokens internally)
    The SAML assertion is converted to JWT — downstream services
    never see SAML, only JWTs.`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Session Storage Patterns Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pattern</th>
                        <th>Latency</th>
                        <th>Durability</th>
                        <th>Scalability</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Cluster (primary)</td>
                        <td style={{ color: '#10b981' }}>Sub-ms</td>
                        <td style={{ color: '#f59e0b' }}>AOF persistence</td>
                        <td style={{ color: '#10b981' }}>Excellent</td>
                        <td>Active session lookups, revocation blocklist, rate limit counters</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL (backup)</td>
                        <td style={{ color: '#f59e0b' }}>5-10ms</td>
                        <td style={{ color: '#10b981' }}>Full ACID</td>
                        <td style={{ color: '#f59e0b' }}>Good</td>
                        <td>Session history, long-term refresh token storage, audit trail</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cookie-based (JWT)</td>
                        <td style={{ color: '#10b981' }}>Zero (local)</td>
                        <td style={{ color: '#ef4444' }}>Client-side</td>
                        <td style={{ color: '#10b981' }}>Infinite</td>
                        <td>Auth server SSO session cookie. No server-side state needed for initial session check.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Global Logout is Hard</strong>
                    <br />
                    When a user clicks &quot;Log out everywhere,&quot; we must invalidate: (1) all refresh tokens
                    in Redis, (2) the SSO session cookie, (3) add all active JWT IDs to the revocation
                    blocklist, and (4) notify all relying party applications via OIDC Back-Channel Logout.
                    Step 4 is the hardest — each app must have a registered backchannel_logout_uri, and
                    the auth server sends a signed Logout Token to each. If an app is temporarily down,
                    its session persists until the JWT expires. This is an acceptable trade-off for most
                    systems.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-FACTOR AUTHENTICATION ============ */}
          <section id="mfa">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Multi-Factor Authentication
                </h2>
                <p>
                  MFA is the single most effective defense against account takeover. Even if a password
                  is compromised (via phishing, breach, or brute force), the attacker cannot authenticate
                  without the second factor. Our system supports four MFA methods with a priority-based
                  fallback chain.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  MFA Method Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Security Level</th>
                        <th>User Experience</th>
                        <th>Phishing Resistant</th>
                        <th>Implementation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebAuthn / FIDO2</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Highest</td>
                        <td style={{ color: '#10b981' }}>Excellent (biometric)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Hardware key or platform authenticator (Touch ID, Windows Hello). Origin-bound, cannot be phished.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TOTP (Authenticator App)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>High</td>
                        <td style={{ color: '#f59e0b' }}>Good (6-digit code)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>RFC 6238. Shared secret generates time-based 6-digit codes. 30-second window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Push Notification</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-High</td>
                        <td style={{ color: '#10b981' }}>Excellent (one tap)</td>
                        <td style={{ color: '#f59e0b' }}>Partial</td>
                        <td>Auth app receives push with context (location, device). User taps approve/deny. Vulnerable to MFA fatigue attacks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SMS OTP</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td style={{ color: '#10b981' }}>Easy</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Vulnerable to SIM swapping and SS7 attacks. NIST SP 800-63B recommends against it. Still better than no MFA.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  MFA Fallback Chain
                </h3>
                <p>
                  Users may not always have access to their primary MFA method (phone dead, hardware key
                  lost). A fallback chain ensures they can still authenticate without compromising security:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">MFA Fallback Chain (priority order)</span>
                  </div>
                  <pre className="code-block__body"><code>{`Priority 1: WebAuthn / FIDO2 (if registered)
  → Highest security. Origin-bound. Cannot be phished.
  → User touches hardware key or uses biometric.

Priority 2: TOTP Authenticator App (if enrolled)
  → User enters 6-digit code from Google Authenticator / Authy.
  → Works offline (no network needed).
  → Allow ±1 time step (30s window) for clock drift.

Priority 3: Push Notification (if app installed)
  → Send push to registered device with context:
    "Login attempt from Chrome on MacOS in San Francisco"
  → Implement number matching to prevent MFA fatigue:
    Display a 2-digit number on login screen.
    User must select matching number in push notification.
  → Timeout: 60 seconds.

Priority 4: SMS OTP (last resort)
  → 6-digit code via SMS. Valid for 5 minutes.
  → Rate limit: max 3 SMS per hour per phone number.
  → Show warning: "SMS is less secure. Consider upgrading to an authenticator app."

Priority 5: Recovery Codes (emergency only)
  → 10 single-use codes generated at MFA enrollment.
  → Each code: 8 alphanumeric characters (e.g., "A3B7-C9D2").
  → Stored as bcrypt hashes. Code is consumed on use.
  → When 2 codes remain, prompt user to generate new set.
  → Requires re-authentication before generating new codes.

MFA Challenge State Machine:
  PENDING → CHALLENGED → VERIFIED ✓
                       → FAILED (increment attempt counter)
                       → EXPIRED (timeout)

  After 5 failed attempts: lock MFA for 15 minutes.
  After 10 failed attempts: lock account, require admin unlock.`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  TOTP Implementation Details
                </h3>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">TOTP Algorithm (RFC 6238)</span>
                  </div>
                  <pre className="code-block__body"><code>{`Enrollment:
  1. Generate 160-bit random secret: secret = crypto.randomBytes(20)
  2. Encode as Base32: JBSWY3DPEHPK3PXP
  3. Generate QR code with otpauth:// URI:
     otpauth://totp/ExampleApp:user@email.com?
       secret=JBSWY3DPEHPK3PXP&
       issuer=ExampleApp&
       algorithm=SHA1&
       digits=6&
       period=30
  4. Store encrypted secret in user_mfa_methods table
  5. Require user to enter a valid code to confirm enrollment

Verification:
  current_time = floor(unix_timestamp / 30)  // 30-second steps
  code = HMAC-SHA1(secret, current_time) → truncate to 6 digits

  // Allow ±1 time step for clock drift:
  valid = code matches T-1, T, or T+1

  // Prevent replay: track last used time step per user
  if (time_step <= last_used_step) reject("code already used")

Storage:
  // Secret encrypted at rest with per-tenant key from Vault
  // Key hierarchy: Master Key → Tenant Key → Secret
  encrypted_secret = AES-256-GCM(secret, tenant_key, random_iv)`}</code></pre>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Adaptive MFA (Risk-Based Step-Up)</strong>
                    <br />
                    Not every login needs MFA. Adaptive authentication evaluates risk signals and only
                    challenges when the risk score exceeds a threshold:
                    <br /><br />
                    Low risk (score 0-30): Known device, known IP, normal time — skip MFA.
                    <br />
                    Medium risk (score 30-70): New IP, different city — require TOTP or push.
                    <br />
                    High risk (score 70-100): New device, impossible travel, TOR exit node — require
                    WebAuthn + email confirmation.
                    <br /><br />
                    Risk signals: IP geolocation, device fingerprint, time of day, failed attempt history,
                    impossible travel detection (two logins from different continents within an hour).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AUTHORIZATION & RBAC/ABAC ============ */}
          <section id="authorization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔑</span>
                  Authorization: RBAC and ABAC
                </h2>
                <p>
                  Authentication answers &quot;who are you?&quot; Authorization answers &quot;what can you do?&quot;
                  Our system supports both Role-Based Access Control (RBAC) for simple permission models
                  and Attribute-Based Access Control (ABAC) for fine-grained, context-aware policies.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  RBAC Model
                </h3>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">RBAC Schema (PostgreSQL)</span>
                  </div>
                  <pre className="code-block__body"><code>{`-- Role hierarchy with inheritance
CREATE TABLE roles (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id        UUID NOT NULL REFERENCES organizations(id),
  name          VARCHAR(100) NOT NULL,
  description   TEXT,
  parent_role_id UUID REFERENCES roles(id),  -- Inheritance
  is_system     BOOLEAN DEFAULT false,        -- Built-in vs custom
  created_at    TIMESTAMPTZ DEFAULT now(),
  UNIQUE(org_id, name)
);

-- Permissions are fine-grained actions on resources
CREATE TABLE permissions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resource      VARCHAR(100) NOT NULL,  -- e.g., "projects", "users"
  action        VARCHAR(50) NOT NULL,   -- e.g., "read", "write", "delete"
  description   TEXT,
  UNIQUE(resource, action)
);

-- Many-to-many: roles have permissions
CREATE TABLE role_permissions (
  role_id       UUID NOT NULL REFERENCES roles(id),
  permission_id UUID NOT NULL REFERENCES permissions(id),
  PRIMARY KEY (role_id, permission_id)
);

-- Many-to-many: users have roles (scoped to org)
CREATE TABLE user_roles (
  user_id       UUID NOT NULL REFERENCES users(id),
  role_id       UUID NOT NULL REFERENCES roles(id),
  org_id        UUID NOT NULL REFERENCES organizations(id),
  granted_by    UUID REFERENCES users(id),
  granted_at    TIMESTAMPTZ DEFAULT now(),
  expires_at    TIMESTAMPTZ,  -- Optional time-bound roles
  PRIMARY KEY (user_id, role_id, org_id)
);

-- Example role hierarchy:
-- org_admin → project_admin → editor → viewer
-- Each role inherits all permissions from its children.

-- Permission check query (with inheritance):
WITH RECURSIVE role_tree AS (
  SELECT r.id, r.parent_role_id
  FROM user_roles ur
  JOIN roles r ON ur.role_id = r.id
  WHERE ur.user_id = $1 AND ur.org_id = $2
  UNION ALL
  SELECT r.id, r.parent_role_id
  FROM roles r
  JOIN role_tree rt ON r.parent_role_id = rt.id
)
SELECT EXISTS (
  SELECT 1 FROM role_tree rt
  JOIN role_permissions rp ON rt.id = rp.role_id
  JOIN permissions p ON rp.permission_id = p.id
  WHERE p.resource = $3 AND p.action = $4
) AS has_permission;`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  ABAC Policy Engine
                </h3>
                <p>
                  RBAC works for static permissions, but real-world authorization often depends on
                  context: time of day, resource ownership, IP location, user department. ABAC policies
                  evaluate these attributes dynamically.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">ABAC Policy Definition (JSON-based DSL)</span>
                  </div>
                  <pre className="code-block__body"><code>{`{
  "policy_id": "pol_restrict_pii_access",
  "description": "PII data access requires MFA and office IP",
  "effect": "ALLOW",
  "conditions": {
    "ALL": [
      {
        "subject.roles": { "contains": "data_analyst" }
      },
      {
        "resource.classification": { "equals": "PII" }
      },
      {
        "subject.mfa_verified": { "equals": true }
      },
      {
        "environment.ip_range": {
          "in": ["10.0.0.0/8", "172.16.0.0/12"]
        }
      },
      {
        "environment.time": {
          "between": ["09:00", "18:00"],
          "timezone": "subject.timezone"
        }
      }
    ]
  },
  "actions": ["read"],
  "resources": ["customer_records", "payment_info"]
}

// Policy Evaluation Flow:
// 1. Collect attributes:
//    Subject: user_id, roles, org, mfa_status, department
//    Resource: type, owner, classification, sensitivity
//    Environment: IP, time, device, location
// 2. Find all matching policies for (subject, resource, action)
// 3. Evaluate conditions against collected attributes
// 4. Combine results: DENY overrides ALLOW (deny-by-default)
// 5. Cache evaluation result in Redis (TTL: 5 min, invalidate on role change)

// Performance: Policy evaluation must complete in <10ms.
// Cache hit ratio target: 95%+ (most requests are repeated patterns).`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Permission Embedding in JWT
                </h3>
                <p>
                  For performance, we embed the most commonly checked permissions directly in the JWT
                  access token. This avoids a policy engine call on every API request:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">JWT Claims for Authorization</span>
                  </div>
                  <pre className="code-block__body"><code>{`// Embedded in JWT (checked at API Gateway, no network call):
{
  "roles": ["editor", "viewer"],
  "scope": "read:projects write:projects read:users",
  "org_id": "org_acme_corp",
  "permissions": ["projects:read", "projects:write", "users:read"]
}

// When to use embedded permissions vs policy engine:
//
// Embedded (JWT):
//   - Simple role/scope checks: "Does user have editor role?"
//   - Static permissions: "Can user read projects?"
//   - Checked on EVERY request at the gateway
//
// Policy Engine (dynamic):
//   - Context-dependent: "Can user access THIS specific project?"
//   - Resource ownership: "Is user the owner of this document?"
//   - Time/location-based: "Is it business hours?"
//   - Called only when the gateway check passes and the
//     resource server needs fine-grained authorization`}</code></pre>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Permission Explosion Problem</strong>
                    <br />
                    A common trap: encoding every possible permission in the JWT. With 50 resources x 4
                    actions = 200 permissions, the JWT becomes 5 KB+, adding overhead to every HTTP
                    request. Instead, embed only roles and scopes in the JWT (compact). Let the resource
                    server expand roles to permissions locally using a cached role-permission mapping
                    refreshed every 5 minutes from <TechTooltip techId="redis">Redis</TechTooltip>.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECURITY HARDENING ============ */}
          <section id="security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Security Hardening
                </h2>
                <p>
                  Security is not a feature — it is a property of the entire system. Every layer must
                  contribute to defense-in-depth. This section covers the concrete mechanisms that protect
                  against the most common and damaging attack vectors.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Brute Force Protection
                </h3>
                <p>
                  Credential stuffing and brute force attacks are the most common threats to auth systems.
                  Attackers use lists of breached credentials (billions of username/password pairs are
                  available) and try them against your login endpoint.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Multi-Layer Rate Limiting (Redis)</span>
                  </div>
                  <pre className="code-block__body"><code>{`// Layer 1: Global rate limit per IP
// Sliding window counter in Redis
Key:    rate:ip:{ip_address}
Limit:  100 requests per minute
Action: Return 429 Too Many Requests
Bypass: Allowlisted corporate IP ranges

// Layer 2: Per-account rate limit
// Prevents targeted attacks on specific accounts
Key:    rate:account:{username_hash}
Limit:  5 failed attempts per 15 minutes
Action: Progressive lockout
  - After 5 failures:  30-second delay (respond slowly, don't reveal lockout)
  - After 10 failures: 5-minute lockout + email notification to user
  - After 20 failures: 1-hour lockout + require CAPTCHA on next attempt
  - After 50 failures: Account locked, require email verification to unlock

// Layer 3: Distributed rate limit per subnet (/24)
// Catches distributed attacks from botnets
Key:    rate:subnet:{ip_prefix}
Limit:  1000 failed logins per 10 minutes from same /24 subnet
Action: Temporary block of entire subnet + alert security team

// Layer 4: Credential stuffing detection
// Detect patterns: many different usernames, same password
Key:    rate:password_hash:{hash(password)}
Limit:  10 attempts with same password across different accounts
Action: Block password + add to breached password list

// Implementation: Redis sliding window
MULTI
  ZADD rate:ip:203.0.113.42 {timestamp} {request_id}
  ZREMRANGEBYSCORE rate:ip:203.0.113.42 0 {timestamp - 60}
  ZCARD rate:ip:203.0.113.42
EXEC
// If ZCARD > 100, rate limit triggered`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Token Revocation Mechanisms
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mechanism</th>
                        <th>Revocation Speed</th>
                        <th>Performance Cost</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Short TTL (15 min)</td>
                        <td>Up to 15 minutes</td>
                        <td style={{ color: '#10b981' }}>Zero (passive)</td>
                        <td>Default strategy. Most revocations can wait 15 min. User logs out — JWT expires naturally.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>JTI Blocklist (Redis)</td>
                        <td style={{ color: '#10b981' }}>Under 1 second</td>
                        <td style={{ color: '#f59e0b' }}>0.5ms per request</td>
                        <td>Immediate revocation needed: account compromise, password change, admin action. Gateway checks Redis SET on each request.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Refresh Token Deletion</td>
                        <td>Next refresh (up to 15 min)</td>
                        <td style={{ color: '#10b981' }}>Zero (only on refresh)</td>
                        <td>Revoke future access without immediate effect. Delete refresh token from Redis so next refresh fails.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Key Rotation (nuclear)</td>
                        <td style={{ color: '#10b981' }}>Immediate</td>
                        <td style={{ color: '#ef4444' }}>All tokens invalidated</td>
                        <td>Signing key compromised. Emergency only. All users must re-authenticate. Last resort.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Audit Logging Pipeline
                </h3>
                <p>
                  Every authentication and authorization event must be logged immutably for compliance
                  (SOC 2, GDPR, HIPAA) and forensic investigation. The audit pipeline uses{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> for reliable event streaming and{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> for searchable storage.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Audit Log Event Schema</span>
                  </div>
                  <pre className="code-block__body"><code>{`{
  "event_id": "evt_a1b2c3d4e5f6",
  "timestamp": "2024-03-15T14:32:00.123Z",
  "event_type": "authentication.login.success",
  "actor": {
    "user_id": "user_x7y8z9",
    "email": "alice@acme.com",
    "org_id": "org_acme_corp"
  },
  "context": {
    "ip_address": "203.0.113.42",
    "user_agent": "Mozilla/5.0 (Macintosh; ...)",
    "device_id": "dev_mac_chrome_abc",
    "geo": { "city": "San Francisco", "country": "US" },
    "session_id": "sess_a1b2c3"
  },
  "details": {
    "auth_method": "password",
    "mfa_method": "totp",
    "mfa_verified": true,
    "client_id": "spa_client_123",
    "grant_type": "authorization_code",
    "scopes_granted": ["openid", "profile", "email"]
  },
  "risk_score": 15,
  "outcome": "success"
}

// Event Types Logged:
// authentication.login.success
// authentication.login.failure (with failure_reason)
// authentication.logout
// authentication.mfa.challenge
// authentication.mfa.verify.success
// authentication.mfa.verify.failure
// token.issued
// token.refreshed
// token.revoked
// authorization.permission.granted
// authorization.permission.denied
// user.password.changed
// user.mfa.enrolled
// user.account.locked
// admin.role.assigned
// admin.policy.updated

// Pipeline: Auth Service → Kafka (auth_audit topic) →
//   Consumer 1: Elasticsearch (searchable, 90-day retention)
//   Consumer 2: S3 (immutable archive, 7-year retention)
//   Consumer 3: Real-time alerting (PagerDuty for suspicious patterns)
//   Consumer 4: Prometheus metrics (auth success/failure rates)`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Defense-in-Depth Checklist
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Protection</th>
                        <th>Implementation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network</td>
                        <td>TLS 1.3 everywhere</td>
                        <td>All endpoints HTTPS. HSTS headers. Certificate pinning for mobile apps. TLS termination at <TechTooltip techId="nginx">Nginx</TechTooltip>.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transport</td>
                        <td>CSRF protection</td>
                        <td>State parameter in OAuth flows. SameSite=Lax cookies. Double-submit cookie pattern for non-OAuth endpoints.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Application</td>
                        <td>Input validation</td>
                        <td>Parameterized queries (no SQL injection). HTML encoding for all outputs (no XSS). Content-Security-Policy headers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Credential</td>
                        <td>Password hashing</td>
                        <td>Argon2id with memory=64MB, iterations=3, parallelism=4. Bcrypt (cost=12) as fallback. Never MD5/SHA1.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Secret</td>
                        <td>Key management</td>
                        <td>All signing keys in <TechTooltip techId="vault">Vault</TechTooltip>. Auto-rotation every 90 days. Key hierarchy with master key in HSM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token</td>
                        <td>Token binding</td>
                        <td>DPoP (Demonstration of Proof of Possession) for high-security flows. Binds tokens to the client&apos;s key pair.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring</td>
                        <td>Anomaly detection</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards. Alert on: login failure spike, unusual token volume, new country access.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Timing Attack Prevention</strong>
                    <br />
                    Password comparison must use constant-time comparison functions. If you use a standard
                    string comparison, an attacker can measure response time differences to determine
                    how many characters of the password are correct. Bcrypt and Argon2 handle this
                    internally. For token comparison (e.g., authorization codes), always use
                    crypto.timingSafeEqual() or equivalent.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ API DESIGN ============ */}
          <section id="api">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  API Design
                </h2>
                <p>
                  The authentication API follows OAuth 2.0 and OIDC specifications (RFCs 6749, 6750, 7636,
                  and the OpenID Connect Core spec). All endpoints use HTTPS, return JSON, and follow REST
                  conventions where applicable.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Core Authentication Endpoints
                </h3>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">OAuth 2.0 / OIDC Endpoints</span>
                  </div>
                  <pre className="code-block__body"><code>{`# ============================================
# Authorization Endpoint (user-facing, browser)
# ============================================
GET /authorize
  ?response_type=code
  &client_id={client_id}
  &redirect_uri={redirect_uri}
  &scope=openid profile email
  &state={csrf_token}
  &code_challenge={pkce_challenge}
  &code_challenge_method=S256
  &nonce={replay_nonce}

Response: 302 redirect to login page (if not authenticated)
          302 redirect to redirect_uri with ?code=...&state=...

# ============================================
# Token Endpoint (back-channel, server-to-server)
# ============================================
POST /token
Content-Type: application/x-www-form-urlencoded

# Grant: Authorization Code
grant_type=authorization_code&code={auth_code}&redirect_uri={uri}&code_verifier={pkce}

# Grant: Refresh Token
grant_type=refresh_token&refresh_token={token}

# Grant: Client Credentials
grant_type=client_credentials&scope={scopes}
Authorization: Basic base64(client_id:client_secret)

Response (200):
{
  "access_token": "eyJhbG...",
  "token_type": "Bearer",
  "expires_in": 900,
  "refresh_token": "rt_...",
  "id_token": "eyJhbG...",
  "scope": "openid profile email"
}

Error Response (400):
{
  "error": "invalid_grant",
  "error_description": "Authorization code has expired"
}

# ============================================
# UserInfo Endpoint (OIDC)
# ============================================
GET /userinfo
Authorization: Bearer {access_token}

Response (200):
{
  "sub": "user_x7y8z9",
  "name": "Alice Johnson",
  "email": "alice@acme.com",
  "email_verified": true,
  "picture": "https://cdn.example.com/avatars/alice.jpg",
  "org_id": "org_acme_corp",
  "roles": ["editor"]
}

# ============================================
# Token Revocation (RFC 7009)
# ============================================
POST /revoke
Content-Type: application/x-www-form-urlencoded

token={token}&token_type_hint=refresh_token

Response: 200 (always, even if token invalid — prevents info leakage)

# ============================================
# JWKS Endpoint (public key discovery)
# ============================================
GET /.well-known/jwks.json

Response:
{
  "keys": [
    { "kty": "RSA", "kid": "key-2024-03", "use": "sig", "alg": "RS256", "n": "...", "e": "AQAB" }
  ]
}

# ============================================
# OpenID Configuration Discovery
# ============================================
GET /.well-known/openid-configuration

Response:
{
  "issuer": "https://auth.example.com",
  "authorization_endpoint": "https://auth.example.com/authorize",
  "token_endpoint": "https://auth.example.com/token",
  "userinfo_endpoint": "https://auth.example.com/userinfo",
  "jwks_uri": "https://auth.example.com/.well-known/jwks.json",
  "revocation_endpoint": "https://auth.example.com/revoke",
  "response_types_supported": ["code"],
  "grant_types_supported": ["authorization_code", "refresh_token", "client_credentials"],
  "scopes_supported": ["openid", "profile", "email", "offline_access"],
  "token_endpoint_auth_methods_supported": ["client_secret_basic", "none"],
  "code_challenge_methods_supported": ["S256"]
}`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Session Management API
                </h3>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Session and MFA Endpoints</span>
                  </div>
                  <pre className="code-block__body"><code>{`# List active sessions for current user
GET /api/v1/sessions
Authorization: Bearer {access_token}

Response:
{
  "sessions": [
    {
      "session_id": "sess_a1b2c3",
      "device": "Chrome on MacOS",
      "ip_address": "203.0.113.42",
      "location": "San Francisco, US",
      "last_active": "2024-03-15T14:32:00Z",
      "current": true
    },
    {
      "session_id": "sess_d4e5f6",
      "device": "iPhone 15",
      "ip_address": "198.51.100.7",
      "location": "San Francisco, US",
      "last_active": "2024-03-15T12:00:00Z",
      "current": false
    }
  ]
}

# Revoke a specific session
DELETE /api/v1/sessions/{session_id}
Authorization: Bearer {access_token}

# Revoke all sessions (log out everywhere)
POST /api/v1/sessions/revoke-all
Authorization: Bearer {access_token}

# MFA enrollment
POST /api/v1/mfa/enroll
Authorization: Bearer {access_token}
{ "method": "totp" }

Response:
{
  "method": "totp",
  "provisioning_uri": "otpauth://totp/Example:alice?secret=JBSWY...&issuer=Example",
  "secret": "JBSWY3DPEHPK3PXP",
  "qr_code_url": "https://auth.example.com/mfa/qr/temp_abc123",
  "backup_codes": ["A3B7-C9D2", "E5F1-G8H4", ...]
}

# MFA verification (during login)
POST /api/v1/mfa/verify
{ "method": "totp", "code": "482916", "session_token": "pending_sess_xyz" }

Response (200): { "verified": true, "session_id": "sess_final_abc" }`}</code></pre>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>API Security Headers</strong>
                    <br />
                    All auth API responses include security headers:
                    Cache-Control: no-store (prevent token caching),
                    Pragma: no-cache,
                    X-Content-Type-Options: nosniff,
                    Strict-Transport-Security: max-age=31536000,
                    Content-Security-Policy: default-src &apos;none&apos;.
                    The token endpoint MUST include Cache-Control: no-store per RFC 6749 Section 5.1.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATABASE DESIGN ============ */}
          <section id="database">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Database Design
                </h2>
                <p>
                  The auth system uses <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> as the
                  primary data store for user credentials, OAuth clients, and role definitions.{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> handles ephemeral data: sessions,
                  rate limiting, and revocation blocklists.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Core Schema (PostgreSQL)</span>
                  </div>
                  <pre className="code-block__body"><code>{`-- ========================
-- Users & Credentials
-- ========================
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id          UUID REFERENCES organizations(id),
  email           VARCHAR(255) NOT NULL,
  email_verified  BOOLEAN DEFAULT false,
  password_hash   TEXT,                    -- Argon2id hash (null for social-only users)
  status          VARCHAR(20) DEFAULT 'active',  -- active, suspended, locked, deleted
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now(),
  last_login_at   TIMESTAMPTZ,
  password_changed_at TIMESTAMPTZ,
  failed_login_count  INT DEFAULT 0,
  locked_until    TIMESTAMPTZ,
  UNIQUE(email)
);
CREATE INDEX idx_users_org ON users(org_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);

-- ========================
-- Organizations (multi-tenant)
-- ========================
CREATE TABLE organizations (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            VARCHAR(255) NOT NULL,
  slug            VARCHAR(100) UNIQUE NOT NULL,
  sso_enabled     BOOLEAN DEFAULT false,
  mfa_required    BOOLEAN DEFAULT false,
  allowed_domains TEXT[],                  -- e.g., ['acme.com']
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- ========================
-- OAuth Clients
-- ========================
CREATE TABLE oauth_clients (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id       VARCHAR(100) UNIQUE NOT NULL,
  client_secret_hash TEXT,                 -- null for public clients
  client_type     VARCHAR(20) NOT NULL,    -- 'confidential' or 'public'
  name            VARCHAR(255) NOT NULL,
  redirect_uris   TEXT[] NOT NULL,
  allowed_scopes  TEXT[] NOT NULL,
  allowed_grant_types TEXT[] NOT NULL,
  org_id          UUID REFERENCES organizations(id),
  created_at      TIMESTAMPTZ DEFAULT now(),
  is_active       BOOLEAN DEFAULT true
);
CREATE INDEX idx_clients_client_id ON oauth_clients(client_id);

-- ========================
-- Federated Identity Links
-- ========================
CREATE TABLE federated_identities (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id),
  provider        VARCHAR(50) NOT NULL,    -- 'google', 'github', 'saml'
  provider_user_id VARCHAR(255) NOT NULL,
  provider_email  VARCHAR(255),
  access_token_enc TEXT,                   -- Encrypted provider token
  refresh_token_enc TEXT,
  linked_at       TIMESTAMPTZ DEFAULT now(),
  UNIQUE(provider, provider_user_id)
);
CREATE INDEX idx_fed_user ON federated_identities(user_id);

-- ========================
-- MFA Methods
-- ========================
CREATE TABLE user_mfa_methods (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id),
  method          VARCHAR(20) NOT NULL,    -- 'totp', 'webauthn', 'sms', 'push'
  secret_enc      TEXT,                    -- Encrypted TOTP secret
  credential_data JSONB,                   -- WebAuthn credential public key
  phone_number    VARCHAR(20),             -- For SMS
  device_token    TEXT,                    -- For push
  is_primary      BOOLEAN DEFAULT false,
  verified        BOOLEAN DEFAULT false,
  created_at      TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_mfa_user ON user_mfa_methods(user_id);

-- ========================
-- Recovery Codes
-- ========================
CREATE TABLE recovery_codes (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id),
  code_hash       TEXT NOT NULL,           -- bcrypt hash of recovery code
  used            BOOLEAN DEFAULT false,
  used_at         TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_recovery_user ON recovery_codes(user_id);

-- ========================
-- SAML Configuration (per org)
-- ========================
CREATE TABLE saml_configurations (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id          UUID UNIQUE NOT NULL REFERENCES organizations(id),
  idp_entity_id   TEXT NOT NULL,
  idp_sso_url     TEXT NOT NULL,
  idp_certificate TEXT NOT NULL,           -- X.509 cert for signature verification
  sp_entity_id    TEXT NOT NULL,
  acs_url         TEXT NOT NULL,
  name_id_format  VARCHAR(100) DEFAULT 'emailAddress',
  attribute_mapping JSONB,                 -- Maps SAML attributes to user fields
  is_active       BOOLEAN DEFAULT true,
  created_at      TIMESTAMPTZ DEFAULT now()
);`}</code></pre>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why PostgreSQL for Auth Data?</strong>
                    <br />
                    Auth data is <strong>relational by nature</strong>: users belong to organizations,
                    users have roles, roles have permissions, clients have allowed scopes. ACID transactions
                    are critical — when you assign a role, it must either fully succeed or fully fail.
                    A NoSQL store would require application-level transaction management, which is error-prone
                    for security-critical data. <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>{' '}
                    also supports row-level encryption, audit triggers, and the recursive CTEs needed for
                    role hierarchy traversal.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SCALING STRATEGIES ============ */}
          <section id="scaling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Scaling Strategies
                </h2>
                <p>
                  Auth systems have unique scaling characteristics: the hot path (token validation)
                  must be infinitely scalable, while the cold path (login, token issuance) must be
                  secure and consistent. We scale each path differently.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Stateless Token Validation (Infinite Scale)',
                      desc: 'JWT validation at the API gateway requires no backend call. Each gateway instance caches the JWKS (public keys) and verifies tokens locally. Adding more gateway instances linearly increases validation throughput. At 100 Nginx instances, you handle 10M+ validations/sec.',
                    },
                    {
                      title: 'Redis Cluster for Sessions (Horizontal Scale)',
                      desc: <>Session store uses <TechTooltip techId="redis">Redis Cluster</TechTooltip> with hash-slot sharding. Sessions are partitioned by session_id hash across 6+ nodes. Each node handles ~100K ops/sec. For 10M active sessions at 20 GB, a 6-node cluster with replication provides ample capacity and fault tolerance.</>,
                    },
                    {
                      title: 'PostgreSQL Read Replicas (Read Scale)',
                      desc: <>User lookups and permission checks read from <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> read replicas. Login (write path) goes to the primary. With 3 read replicas, we handle 30K+ read QPS for user/role lookups. Write QPS (logins at 15K peak) is within a single primary capacity with connection pooling (PgBouncer).</>,
                    },
                    {
                      title: 'Multi-Region Active-Active',
                      desc: 'Deploy auth services in 3+ regions. Each region has its own Redis cluster and PostgreSQL replica. Users authenticate at the nearest region. Cross-region replication for PostgreSQL uses logical replication with conflict resolution (last-write-wins for sessions, no-conflict for append-only audit logs).',
                    },
                    {
                      title: 'Graceful Degradation',
                      desc: 'If the auth backend is completely down, the API gateway continues to validate existing JWTs using cached public keys. Users with valid access tokens (up to 15 min old) can still access services. New logins and token refreshes queue until recovery. This gives the team 15 minutes to fix issues before user impact.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Deployment Architecture
                </h3>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Kubernetes Deployment (per region)</span>
                  </div>
                  <pre className="code-block__body"><code>{`# Auth services deployed via Kubernetes
# Each service independently auto-scaled based on CPU/RPS

Namespace: auth-system

Services:
  auth-gateway (Nginx Ingress)
    Replicas: 10-50 (HPA on RPS)
    Resources: 2 CPU, 4 GB RAM
    Role: TLS termination, JWT validation, rate limiting

  authorization-server
    Replicas: 5-20 (HPA on CPU)
    Resources: 4 CPU, 8 GB RAM
    Role: OAuth/OIDC flows, SAML processing

  token-service
    Replicas: 5-15 (HPA on RPS)
    Resources: 2 CPU, 4 GB RAM
    Role: JWT issuance, refresh, revocation

  mfa-service
    Replicas: 3-10 (HPA on RPS)
    Resources: 2 CPU, 4 GB RAM
    Role: TOTP verification, WebAuthn, SMS dispatch

  policy-engine
    Replicas: 5-15 (HPA on RPS)
    Resources: 2 CPU, 8 GB RAM
    Role: RBAC/ABAC evaluation, permission resolution

  audit-consumer
    Replicas: 3-5 (fixed)
    Resources: 1 CPU, 2 GB RAM
    Role: Kafka consumer, writes to Elasticsearch + S3

Data Stores (managed, not in K8s):
  PostgreSQL (RDS Multi-AZ): Primary + 3 read replicas
  Redis Cluster (ElastiCache): 6 nodes, 3 primaries + 3 replicas
  Kafka (MSK): 6 brokers, 3 AZ
  Elasticsearch (OpenSearch): 6 data nodes
  Vault (HCP Vault): Managed HSM-backed`}</code></pre>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Cost Optimization</strong>
                    <br />
                    The biggest insight for auth system scaling: 95%+ of traffic is JWT validation, which
                    happens at the gateway with zero backend cost. The actual auth services (login, token
                    issuance, MFA) handle only ~5% of total traffic. This means you can run a relatively
                    small auth backend while the gateway fleet absorbs all validation load. At scale, the
                    auth backend costs a fraction of the application backends it protects.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BOTTLENECKS & MITIGATIONS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚧</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  Every system has bottlenecks. The key is identifying them before they become outages
                  and designing mitigations. Auth systems have unique bottleneck patterns because of
                  their security constraints.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Impact</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Password hashing is CPU-intensive</td>
                        <td>Argon2id with 64 MB memory takes ~500ms per hash. At 15K login QPS, that is 15K x 500ms = 7,500 CPU-seconds/sec. Requires ~7,500 CPU cores just for hashing.</td>
                        <td>Dedicated hashing worker pool. Pre-authentication rate limiting reduces actual hash operations to ~2K/sec (most requests rejected before hashing). Async hash verification with queuing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis session store single point of failure</td>
                        <td>If Redis goes down, no session lookups, no refresh token validation, no revocation checks.</td>
                        <td><TechTooltip techId="redis">Redis Cluster</TechTooltip> with automatic failover. Multi-AZ deployment. JWT validation continues without Redis (graceful degradation). Session writes are async-replicated.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>JWKS endpoint stampede</td>
                        <td>After key rotation, all resource servers simultaneously fetch the new JWKS. Thundering herd on the auth server.</td>
                        <td>Long Cache-Control headers on JWKS (max-age=3600). CDN in front of JWKS endpoint. Staggered refresh intervals on clients (jitter). Pre-warm CDN cache before rotation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit log write volume</td>
                        <td>5 TB/day of audit events can overwhelm Elasticsearch ingest.</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> as buffer. Batch writes to Elasticsearch (bulk API, 5-second windows). Tiered storage: hot (7 days in ES), warm (90 days in compressed ES), cold (7 years in <TechTooltip techId="s3">S3</TechTooltip> Glacier).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-region consistency for revocation</td>
                        <td>Token revoked in US-East must propagate to EU-West within 60 seconds. Network partitions can delay replication.</td>
                        <td>Revocation events published to Kafka with cross-region mirroring. Each region maintains its own Redis blocklist, consuming from the shared Kafka topic. Worst case: 60-second propagation. Acceptable given 15-minute JWT TTL.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Login storm (Monday 9 AM)</td>
                        <td>Enterprise users all log in at the start of the workday. 10x normal login QPS in a 30-minute window.</td>
                        <td>Pre-scaling auth services before peak hours (scheduled HPA). SSO session cookies persist across days (reduces actual login volume). Token refresh is spread throughout the day (no thundering herd).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Monitoring Critical Metrics</strong>
                    <br />
                    Auth systems require specialized monitoring beyond standard SRE metrics:
                    <br /><br />
                    <strong>Auth-specific:</strong> Login success rate (target: 98%+), MFA completion rate,
                    token refresh failure rate, revocation propagation latency.
                    <br />
                    <strong>Security:</strong> Failed login rate by IP/subnet, credential stuffing detection
                    score, unusual country access alerts, privilege escalation attempts.
                    <br />
                    <strong>Compliance:</strong> Audit log completeness (100% required), key rotation age,
                    certificate expiry countdown, inactive admin account count.
                    <br /><br />
                    All metrics flow to <TechTooltip techId="prometheus">Prometheus</TechTooltip> with
                    {' '}<TechTooltip techId="grafana">Grafana</TechTooltip> dashboards and PagerDuty
                    alerting for anomalies.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRADE-OFFS & DECISIONS ============ */}
          <section id="tradeoffs">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Trade-offs and Decisions
                </h2>
                <p>
                  Every design decision involves trade-offs. The best candidates explain not just what
                  they chose, but what they gave up and why. Here are the key trade-offs in this design:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Chose</th>
                        <th>What We Gave Up</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access token format</td>
                        <td style={{ color: '#10b981' }}>JWT (stateless)</td>
                        <td style={{ color: '#ef4444' }}>Instant revocation</td>
                        <td>Token validation happens 50x more than issuance. Network-free validation at the gateway is worth the 15-minute revocation delay. The blocklist covers emergency revocation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access token TTL</td>
                        <td style={{ color: '#10b981' }}>15 minutes</td>
                        <td style={{ color: '#ef4444' }}>Longer session continuity</td>
                        <td>Shorter = more secure (smaller blast radius if stolen). Longer = fewer refresh calls. 15 min is the industry standard (Auth0, Okta both default to 15 min). Refresh tokens handle seamless renewal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Session store</td>
                        <td style={{ color: '#10b981' }}>Redis (in-memory)</td>
                        <td style={{ color: '#ef4444' }}>Full ACID durability</td>
                        <td>Session data is ephemeral. Losing a session means the user re-authenticates — inconvenient but not catastrophic. Redis AOF persistence provides sufficient durability. PostgreSQL is the backup for long-term session history.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Signing algorithm</td>
                        <td style={{ color: '#10b981' }}>RS256 (asymmetric)</td>
                        <td style={{ color: '#ef4444' }}>Faster signing (HS256)</td>
                        <td>RS256 signing is ~10x slower than HS256, but signing only happens at token issuance (15K/sec). Verification (500K/sec) is fast for both. The security benefit of asymmetric keys (resource servers cannot forge tokens) far outweighs the signing cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Password hashing</td>
                        <td style={{ color: '#10b981' }}>Argon2id (memory-hard)</td>
                        <td style={{ color: '#ef4444' }}>Lower CPU/memory cost</td>
                        <td>Argon2id is resistant to GPU/ASIC attacks (memory-hardness). Bcrypt is not. The 500ms per hash cost is paid only on login, not on every API call. Security of 1B passwords outweighs compute cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-region strategy</td>
                        <td style={{ color: '#10b981' }}>Active-Active</td>
                        <td style={{ color: '#ef4444' }}>Strong consistency</td>
                        <td>Active-passive means non-primary region users route to distant region (latency). Active-active serves all users locally but introduces replication lag. For auth, eventual consistency (1-2s) is acceptable — a role change taking 2 seconds to propagate across regions is fine.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Strategy</strong>
                    <br />
                    When presenting trade-offs, always articulate the decision as: &quot;We chose X because
                    the benefit (Y) outweighs the cost (Z) given our specific constraints.&quot; Then
                    offer a mitigation for Z. For example: &quot;We chose JWT for scalability, which means
                    we lose instant revocation, but we mitigate this with a Redis blocklist that provides
                    sub-second revocation when needed.&quot; This shows you understand that engineering is
                    about managing trade-offs, not finding perfect solutions.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Alternative Approaches Considered
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Alternative</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Opaque tokens everywhere</td>
                        <td>Instant revocation. Simpler token format. No JWT parsing bugs.</td>
                        <td>Every API call requires a round-trip to token introspection. At 500K RPS, this is 500K Redis/DB lookups per second on the hot path.</td>
                        <td style={{ color: '#ef4444' }}>Rejected — unacceptable latency at scale</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mutual TLS (mTLS) for service auth</td>
                        <td>Strong service identity. No tokens needed for service-to-service.</td>
                        <td>Complex certificate management. Does not carry user context. Harder to debug than JWT.</td>
                        <td style={{ color: '#f59e0b' }}>Used for internal service mesh only, not for user auth</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Blockchain-based identity</td>
                        <td>Decentralized. Tamper-proof. No single point of control.</td>
                        <td>High latency (block confirmation). Not suitable for real-time auth. Regulatory uncertainty. Massive complexity overhead.</td>
                        <td style={{ color: '#ef4444' }}>Rejected — solving a problem we do not have</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Passwordless-only (WebAuthn)</td>
                        <td>Eliminates password breaches entirely. Best user experience.</td>
                        <td>Not all users have compatible devices. Recovery flow is complex. Enterprise SAML integration still requires traditional auth.</td>
                        <td style={{ color: '#f59e0b' }}>Supported as an option, not the only method</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REFERENCES ============ */}
          <section id="references">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📚</span>
                  References and Further Reading
                </h2>
                <p>
                  Explore the standards, specifications, and technologies used in this design:
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 20, marginBottom: 16, color: '#60a5fa' }}>
                  RFC Specifications
                </h3>
                <ul className="inline-list">
                  <li><strong>RFC 6749</strong> — The OAuth 2.0 Authorization Framework</li>
                  <li><strong>RFC 6750</strong> — OAuth 2.0 Bearer Token Usage</li>
                  <li><strong>RFC 7519</strong> — JSON Web Token (JWT)</li>
                  <li><strong>RFC 7636</strong> — Proof Key for Code Exchange (PKCE)</li>
                  <li><strong>RFC 7009</strong> — OAuth 2.0 Token Revocation</li>
                  <li><strong>RFC 9068</strong> — JSON Web Token (JWT) Profile for OAuth 2.0 Access Tokens</li>
                  <li><strong>RFC 6238</strong> — TOTP: Time-Based One-Time Password Algorithm</li>
                  <li><strong>OpenID Connect Core 1.0</strong> — Authentication on top of OAuth 2.0</li>
                  <li><strong>NIST SP 800-63B</strong> — Digital Identity Guidelines: Authentication and Lifecycle</li>
                  <li><strong>WebAuthn Level 2</strong> — W3C Web Authentication API</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Technologies Used
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'nginx', name: 'Nginx', icon: '🌐' },
                    { id: 'vault', name: 'Vault', icon: '🔐' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                  ].map((tech) => (
                    <Link
                      to={`/tech/${tech.id}`}
                      key={tech.id}
                      className="card"
                      style={{ padding: 16, textDecoration: 'none' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '1.3rem' }}>{tech.icon}</span>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                          {tech.name}
                        </span>
                        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>→</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>
        </main>
      </div>
    </div>
  );
}

export default AuthSystem;
