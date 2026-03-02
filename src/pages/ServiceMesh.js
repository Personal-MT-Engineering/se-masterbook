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
  { id: 'sidecar-proxy', label: 'Sidecar Proxy Architecture' },
  { id: 'control-plane', label: 'Control Plane Design' },
  { id: 'traffic-management', label: 'Traffic Management' },
  { id: 'security', label: 'Security: mTLS & Authorization' },
  { id: 'observability', label: 'Observability Integration' },
  { id: 'multi-cluster', label: 'Multi-Cluster & Federation' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ServiceMesh() {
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
            <h1 className="problem-detail__title">Design a Service Mesh Architecture</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Lyft, Netflix, AWS, Red Hat</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">DevOps</span>
              <span className="tag tag--cloud">Networking</span>
              <span className="tag tag--database">Distributed Systems</span>
              <span className="tag tag--caching">Security</span>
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
                    <span className="summary-box__item-value">Design a transparent networking infrastructure layer for microservices communication</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1,000+ microservices, 10M+ RPS inter-service traffic, 500+ node cluster</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Sidecar proxy latency, control plane scalability, mTLS certificate rotation, multi-cluster federation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Envoy Proxy, Istiod, xDS Protocol, SPIFFE/SPIRE, Prometheus, Kubernetes</span>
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
                  A service mesh is a dedicated infrastructure layer that handles service-to-service communication
                  in a microservices architecture. It abstracts networking concerns — load balancing, encryption,
                  authentication, observability, and traffic control — away from application code and into a
                  transparent proxy layer that sits alongside every service instance.
                </p>
                <p>
                  The concept was pioneered by <strong>Lyft with{' '}
                  <TechTooltip techId="envoy">Envoy proxy</TechTooltip></strong> in 2016 and formalized by Google
                  with <strong><TechTooltip techId="istio">Istio</TechTooltip></strong> in 2017. Today, service meshes
                  are deployed at organizations running hundreds to thousands of microservices: Google, Lyft, Netflix,
                  Airbnb, eBay, and most major cloud-native companies. The CNCF ecosystem has multiple implementations
                  including Istio, Linkerd, and Consul Connect.
                </p>
                <p>
                  Designing a service mesh tests your deep understanding of distributed systems networking, proxy
                  architecture, PKI infrastructure, and the operational trade-offs of adding an infrastructure layer
                  that intercepts <strong>every single network call</strong> in your system. At scale, the mesh handles
                  more traffic than any individual service, making its reliability and performance absolutely critical.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    A service mesh interview is not about memorizing Istio YAML. It tests whether you understand
                    WHY a service mesh exists, what problems it solves that application-level libraries cannot,
                    and the trade-offs of the sidecar proxy model versus alternatives like eBPF-based meshes
                    or proxyless gRPC.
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
                  System design is not about memorizing architectures. It is about <strong>deriving the
                  architecture from first principles</strong> using a systematic framework. Here is the exact
                  mental model a senior engineer or interviewer expects you to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the Problem a Service Mesh Solves
                </h3>
                <p>
                  When organizations move from monoliths to microservices, networking concerns explode. In a
                  monolith, function calls are in-process. In microservices, every function call becomes a
                  network call with failure modes: latency, packet loss, partial failures, retries, timeouts.
                  The core question is: <strong>where do you handle these networking concerns?</strong>
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>How It Works</th>
                        <th>Problem</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Application Libraries</td>
                        <td>Each service includes a client library (e.g., Netflix Hystrix, Finagle) that handles retries, circuit breaking, TLS</td>
                        <td>Every service must adopt the library. Polyglot environments (Go, Java, Python, Rust) need N implementations. Upgrading means redeploying every service.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Gateway Only</td>
                        <td>A centralized gateway handles north-south traffic (client to service) concerns</td>
                        <td>East-west traffic (service to service) is unmanaged. In a 1000-service mesh, 95%+ of traffic is east-west. The gateway sees none of it.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sidecar Proxy (Service Mesh)</td>
                        <td>A proxy runs alongside each service instance, intercepting all inbound and outbound traffic transparently</td>
                        <td>Adds latency per hop (sub-millisecond), increases resource usage, adds operational complexity. But these are tractable engineering problems.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The service mesh exists because the library approach does not scale
                  organizationally. When you have 50 teams writing services in 5 languages, you cannot enforce
                  that every team correctly implements mTLS, retries, circuit breaking, and distributed tracing.
                  The mesh moves these concerns to infrastructure, where a platform team manages them once for everyone.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Core Architectural Components
                </h3>
                <p>
                  A service mesh decomposes into two planes, mirroring the control plane / data plane split
                  in traditional networking (SDN):
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Data Plane:</strong> The set of sidecar proxies deployed alongside every service
                    instance. These intercept and process every network packet. This is the fast path — it must
                    add less than 1ms of latency per hop.
                  </li>
                  <li>
                    <strong>Control Plane:</strong> The management layer that configures and coordinates all
                    data plane proxies. It distributes routing rules, security policies, and certificates. This
                    is the slow path — it updates configuration on the order of seconds, not per-request.
                  </li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Expectation</strong>
                    When you say "the data plane handles per-request processing while the control plane handles
                    configuration distribution," the interviewer knows you understand the fundamental separation
                    of concerns. This is the same pattern as BGP routers (data plane forwards packets, control
                    plane computes routes) — if you make this analogy, it signals deep networking knowledge.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Sub-Problems from Requirements
                </h3>
                <p>
                  The service mesh must solve six distinct sub-problems. Each becomes a major design section:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sidecar Proxy Design</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must add less than 1ms latency while performing TLS termination, load balancing, header manipulation, and metric collection on every request. Hot path optimization is critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Control Plane Scalability</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must push configuration to 10,000+ proxy instances within seconds. The xDS protocol must handle incremental updates without flooding the network.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traffic Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Routing, retries, circuit breaking, rate limiting, canary deployments — all must be configurable at runtime without restarting proxies or services.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>mTLS and Authorization</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Every service must have a cryptographic identity. Certificates must be rotated automatically (every 24h) without downtime. Authorization policies must be evaluated per-request.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Observability</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must emit metrics, traces, and access logs for every request without impacting data plane latency. Telemetry pipeline must handle millions of spans per second.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Cluster Federation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Services in Cluster A must discover and securely communicate with services in Cluster B across network boundaries, potentially across cloud providers.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Define the data plane and control plane split. Identify how proxies connect to the control plane, where configuration is stored, and how telemetry flows out.',
                    },
                    {
                      title: 'Deep-Dive the Data Plane',
                      desc: 'Design the Envoy sidecar proxy internals: listener chains, filter chains, cluster management, connection pooling. This is the hot path where latency budget is sub-millisecond.',
                    },
                    {
                      title: 'Deep-Dive the Control Plane',
                      desc: 'Design the xDS configuration distribution protocol, service discovery integration, and how configuration changes propagate to thousands of proxies in seconds.',
                    },
                    {
                      title: 'Security Architecture',
                      desc: 'Design the PKI infrastructure: certificate authority, SPIFFE identity framework, certificate rotation, and authorization policy evaluation.',
                    },
                    {
                      title: 'Validate with Numbers',
                      desc: 'Verify latency budgets (sub-1ms per hop), control plane push throughput (10K proxies in under 5s), certificate rotation period (24h default), and memory overhead per sidecar (50-100MB).',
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
                    Many candidates describe what Istio does without explaining why. Saying "we use Istio for
                    mTLS" is not a design — it is product selection. The interview expects you to explain
                    how certificate distribution works, why SPIFFE identities are superior to IP-based identity,
                    and what happens during certificate rotation. The mechanism IS the answer.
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
                  Before designing the mesh, we must define what it must do and the constraints it must operate
                  within. These requirements directly shape every architectural decision.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Transparent sidecar proxy injection for all services</li>
                      <li>Automatic mutual TLS between all services</li>
                      <li>Fine-grained traffic routing (header-based, weight-based, canary)</li>
                      <li>Retry policies with configurable backoff and budgets</li>
                      <li>Circuit breaking with configurable thresholds</li>
                      <li>Rate limiting (local and global)</li>
                      <li>Request-level authorization policies (RBAC)</li>
                      <li>Distributed tracing propagation and metric collection</li>
                      <li>Service discovery integration with{' '}
                        <TechTooltip techId="kubernetes">Kubernetes</TechTooltip></li>
                      <li>Ingress and egress gateway management</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Proxy latency overhead less than 1ms p99 per hop</li>
                      <li>Control plane config push to all proxies within 5 seconds</li>
                      <li>Support 10,000+ sidecar proxy instances</li>
                      <li>Certificate rotation every 24 hours without downtime</li>
                      <li>Memory overhead per sidecar under 100MB</li>
                      <li>99.999% data plane availability (five nines)</li>
                      <li>Control plane failure must not disrupt existing traffic</li>
                      <li>Multi-cluster support across cloud regions</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\"Less than 1ms latency overhead\""}</strong> — This constraint eliminates application-layer
                    proxies like HAProxy in HTTP mode. We need a proxy purpose-built for this use case:{' '}
                    <TechTooltip techId="envoy">Envoy</TechTooltip>, which uses an asynchronous event-driven
                    architecture with zero-copy buffer management and kernel-bypass networking (io_uring).
                    <br /><br />
                    <strong>{"\"Control plane failure must not disrupt existing traffic\""}</strong> — This drives the
                    architectural decision that proxies cache their last-known-good configuration locally. If
                    the control plane goes down, proxies continue operating with stale config. This is the same
                    principle as DNS caching — the system degrades gracefully.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    This design focuses on an L7-aware (HTTP/gRPC) service mesh with sidecar proxies. We will not
                    cover L4-only meshes, eBPF-based alternatives (Cilium Service Mesh), or proxyless gRPC mesh
                    implementations, but we will note where they differ and when they are preferable.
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
                  A service mesh intercepts every network call, so its scale is a function of the total
                  inter-service traffic. These numbers determine proxy sizing, control plane capacity, and
                  telemetry pipeline throughput.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1,000+</div>
                    <div className="estimation-card__label">Microservices</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10,000+</div>
                    <div className="estimation-card__label">Pod Instances</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M+</div>
                    <div className="estimation-card__label">RPS (East-West)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">{"<1ms"}</div>
                    <div className="estimation-card__label">Proxy Overhead p99</div>
                  </motion.div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Calculation</th>
                        <th>Result</th>
                        <th>Design Implication</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Proxy Instances</td>
                        <td>1 sidecar per pod instance</td>
                        <td><code>10,000</code></td>
                        <td>Control plane must handle 10K concurrent xDS streams. Requires connection multiplexing and incremental push.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RPS per Proxy (avg)</td>
                        <td>10M / 10,000 proxies</td>
                        <td><code>~1,000</code></td>
                        <td>Well within Envoy capacity (single Envoy handles 50K+ RPS). No per-proxy bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TLS Handshakes/sec</td>
                        <td>New connections: ~10% of RPS</td>
                        <td><code>~1M/sec</code></td>
                        <td>Connection pooling is mandatory. Without it, TLS handshakes (2ms each) would dominate latency budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Certificates to Manage</td>
                        <td>1 per pod identity, rotated every 24h</td>
                        <td><code>10,000</code></td>
                        <td>CA must issue ~10K certs/day. With 1-hour rotation: ~10K certs/hour. Requires automated cert lifecycle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Telemetry Data Volume</td>
                        <td>10M RPS x ~500B per metric/trace entry</td>
                        <td><code>~5 GB/sec</code></td>
                        <td>Cannot store all traces. Must use sampling (1-5% of requests) or head-based/tail-based sampling strategies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory per Sidecar</td>
                        <td>Base Envoy + route tables + certs + connection pools</td>
                        <td><code>50-100 MB</code></td>
                        <td>10K sidecars x 100MB = 1TB total mesh memory overhead. Significant but acceptable at this scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Config Push Frequency</td>
                        <td>Service deployments + scaling events + policy changes</td>
                        <td><code>~100/min</code></td>
                        <td>Control plane must debounce and batch config updates. Naive per-event push would flood the network.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The Proxy Latency Budget</strong>
                    Each request in a microservice call chain traverses N hops. With an average call depth of 5
                    services, the mesh adds 5 x 2 (ingress + egress) = 10 proxy hops. At less than 1ms each, the total
                    mesh overhead is under 10ms — well within acceptable limits. But if proxy latency drifts to
                    5ms (due to misconfigured filters or connection pool exhaustion), total overhead becomes 50ms,
                    which is noticeable. This is why sub-millisecond proxy performance is non-negotiable.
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
                  The service mesh follows the classic <strong>data plane / control plane</strong> separation.
                  Every service pod runs an <TechTooltip techId="envoy">Envoy</TechTooltip> sidecar that
                  intercepts all network traffic. The control plane (<TechTooltip techId="istio">Istiod</TechTooltip>)
                  configures all sidecars via the xDS protocol. Telemetry flows to a dedicated observability
                  pipeline powered by <TechTooltip techId="prometheus">Prometheus</TechTooltip> and{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip>.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 700" style={{ width: '100%', maxWidth: 1000, background: 'rgba(15,23,42,0.6)', borderRadius: 16, padding: 20 }}>
                    {/* Title */}
                    <text x="500" y="28" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">Service Mesh Architecture — Data Plane + Control Plane</text>

                    {/* ---- INGRESS GATEWAY ---- */}
                    <rect x="30" y="60" width="150" height="55" rx="8" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="105" y="82" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Ingress Gateway</text>
                    <text x="105" y="98" textAnchor="middle" fill="#94a3b8" fontSize="8">Envoy + TLS Termination</text>

                    {/* Arrow: Ingress -> Service A */}
                    <line x1="180" y1="87" x2="225" y2="87" stroke="#475569" strokeWidth="1.5" markerEnd="url(#meshArrow)"/>

                    {/* ---- SERVICE A with SIDECAR ---- */}
                    <rect x="230" y="55" width="200" height="70" rx="8" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5"/>
                    <rect x="240" y="65" width="80" height="45" rx="6" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="1"/>
                    <text x="280" y="84" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Service A</text>
                    <text x="280" y="100" textAnchor="middle" fill="#94a3b8" fontSize="7">App Container</text>
                    <rect x="335" y="65" width="85" height="45" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1"/>
                    <text x="377" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Envoy</text>
                    <text x="377" y="100" textAnchor="middle" fill="#94a3b8" fontSize="7">Sidecar Proxy</text>

                    {/* Arrow: Service A -> Service B */}
                    <line x1="430" y1="90" x2="480" y2="170" stroke="#475569" strokeWidth="1.5" markerEnd="url(#meshArrow)"/>

                    {/* Arrow: Service A -> Service C */}
                    <line x1="430" y1="90" x2="480" y2="90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#meshArrow)"/>

                    {/* ---- SERVICE C with SIDECAR ---- */}
                    <rect x="485" y="55" width="200" height="70" rx="8" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5"/>
                    <rect x="495" y="65" width="80" height="45" rx="6" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="1"/>
                    <text x="535" y="84" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Service C</text>
                    <text x="535" y="100" textAnchor="middle" fill="#94a3b8" fontSize="7">App Container</text>
                    <rect x="590" y="65" width="85" height="45" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1"/>
                    <text x="632" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Envoy</text>
                    <text x="632" y="100" textAnchor="middle" fill="#94a3b8" fontSize="7">Sidecar Proxy</text>

                    {/* ---- SERVICE B with SIDECAR ---- */}
                    <rect x="230" y="150" width="200" height="70" rx="8" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5"/>
                    <rect x="240" y="160" width="80" height="45" rx="6" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="1"/>
                    <text x="280" y="179" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Service B</text>
                    <text x="280" y="195" textAnchor="middle" fill="#94a3b8" fontSize="7">App Container</text>
                    <rect x="335" y="160" width="85" height="45" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1"/>
                    <text x="377" y="179" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Envoy</text>
                    <text x="377" y="195" textAnchor="middle" fill="#94a3b8" fontSize="7">Sidecar Proxy</text>

                    {/* Arrow: Service B -> Service D */}
                    <line x1="430" y1="185" x2="485" y2="185" stroke="#475569" strokeWidth="1.5" markerEnd="url(#meshArrow)"/>

                    {/* ---- SERVICE D with SIDECAR ---- */}
                    <rect x="485" y="150" width="200" height="70" rx="8" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5"/>
                    <rect x="495" y="160" width="80" height="45" rx="6" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="1"/>
                    <text x="535" y="179" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Service D</text>
                    <text x="535" y="195" textAnchor="middle" fill="#94a3b8" fontSize="7">App Container</text>
                    <rect x="590" y="160" width="85" height="45" rx="6" fill="#1a3a2a" stroke="#10b981" strokeWidth="1"/>
                    <text x="632" y="179" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Envoy</text>
                    <text x="632" y="195" textAnchor="middle" fill="#94a3b8" fontSize="7">Sidecar Proxy</text>

                    {/* ---- EGRESS GATEWAY ---- */}
                    <rect x="750" y="100" width="150" height="55" rx="8" fill="#3a2a1a" stroke="#f59e0b" strokeWidth="1.5"/>
                    <text x="825" y="122" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Egress Gateway</text>
                    <text x="825" y="138" textAnchor="middle" fill="#94a3b8" fontSize="8">Envoy + Policy</text>
                    <line x1="685" y1="90" x2="750" y2="120" stroke="#475569" strokeWidth="1.5" markerEnd="url(#meshArrow)"/>
                    <line x1="685" y1="185" x2="750" y2="135" stroke="#475569" strokeWidth="1.5" markerEnd="url(#meshArrow)"/>

                    {/* Data Plane label */}
                    <rect x="20" y="250" width="920" height="2" fill="#334155"/>
                    <text x="500" y="275" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="600">--- DATA PLANE (Envoy Proxies) above  |  CONTROL PLANE below ---</text>

                    {/* ---- CONTROL PLANE: Istiod ---- */}
                    <rect x="300" y="300" width="400" height="80" rx="10" fill="#3b1a3a" stroke="#c084fc" strokeWidth="2"/>
                    <text x="500" y="325" textAnchor="middle" fill="#d8b4fe" fontSize="13" fontWeight="700">Istiod (Control Plane)</text>
                    <text x="370" y="350" textAnchor="middle" fill="#94a3b8" fontSize="9">Pilot (xDS)</text>
                    <text x="500" y="350" textAnchor="middle" fill="#94a3b8" fontSize="9">Citadel (CA)</text>
                    <text x="630" y="350" textAnchor="middle" fill="#94a3b8" fontSize="9">Galley (Config)</text>
                    <text x="370" y="368" textAnchor="middle" fill="#7c3aed" fontSize="7">Route/Cluster</text>
                    <text x="500" y="368" textAnchor="middle" fill="#7c3aed" fontSize="7">Cert Issuance</text>
                    <text x="630" y="368" textAnchor="middle" fill="#7c3aed" fontSize="7">Validation</text>

                    {/* xDS arrows: Istiod -> proxies */}
                    <line x1="400" y1="300" x2="350" y2="225" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#meshArrowPurple)"/>
                    <line x1="500" y1="300" x2="500" y2="225" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#meshArrowPurple)"/>
                    <line x1="600" y1="300" x2="600" y2="225" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#meshArrowPurple)"/>
                    <text x="440" y="260" fill="#d8b4fe" fontSize="8" fontWeight="600">xDS gRPC streams</text>

                    {/* ---- CONFIG STORE ---- */}
                    <rect x="100" y="320" width="150" height="55" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="175" y="342" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Config Store</text>
                    <text x="175" y="358" textAnchor="middle" fill="#94a3b8" fontSize="8">Kubernetes API / etcd</text>
                    <line x1="250" y1="345" x2="300" y2="340" stroke="#475569" strokeWidth="1.5" markerEnd="url(#meshArrow)"/>

                    {/* ---- CERTIFICATE AUTHORITY ---- */}
                    <rect x="750" y="310" width="160" height="55" rx="8" fill="#3a1a1a" stroke="#ef4444" strokeWidth="1.5"/>
                    <text x="830" y="332" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Certificate Authority</text>
                    <text x="830" y="348" textAnchor="middle" fill="#94a3b8" fontSize="8">SPIFFE / Root CA</text>
                    <line x1="700" y1="340" x2="750" y2="340" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#meshArrowRed)"/>

                    {/* ---- TELEMETRY PIPELINE ---- */}
                    <rect x="150" y="430" width="700" height="70" rx="10" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="500" y="455" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Telemetry Pipeline</text>
                    <text x="250" y="480" textAnchor="middle" fill="#94a3b8" fontSize="9">Prometheus (Metrics)</text>
                    <text x="420" y="480" textAnchor="middle" fill="#94a3b8" fontSize="9">Jaeger (Traces)</text>
                    <text x="580" y="480" textAnchor="middle" fill="#94a3b8" fontSize="9">Elasticsearch (Logs)</text>
                    <text x="740" y="480" textAnchor="middle" fill="#94a3b8" fontSize="9">Grafana (Dashboards)</text>

                    {/* Arrows from proxies to telemetry */}
                    <line x1="377" y1="210" x2="350" y2="430" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#meshArrowGreen)"/>
                    <line x1="632" y1="210" x2="580" y2="430" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#meshArrowGreen)"/>
                    <text x="310" y="410" fill="#6ee7b7" fontSize="7" fontWeight="600">metrics + traces</text>

                    {/* ---- SERVICE REGISTRY ---- */}
                    <rect x="100" y="540" width="180" height="55" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="190" y="562" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Service Registry</text>
                    <text x="190" y="578" textAnchor="middle" fill="#94a3b8" fontSize="8">Kubernetes / Consul</text>
                    <line x1="250" y1="540" x2="400" y2="385" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#meshArrow)"/>

                    {/* ---- EXTERNAL SERVICES ---- */}
                    <rect x="780" y="540" width="150" height="55" rx="8" fill="#0f172a" stroke="#64748b" strokeWidth="1.5"/>
                    <text x="855" y="562" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">External APIs</text>
                    <text x="855" y="578" textAnchor="middle" fill="#94a3b8" fontSize="8">Third-Party Services</text>
                    <line x1="825" y1="155" x2="855" y2="540" stroke="#64748b" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#meshArrow)"/>

                    {/* ---- POLICY ENGINE ---- */}
                    <rect x="440" y="540" width="180" height="55" rx="8" fill="#3a2a1a" stroke="#f59e0b" strokeWidth="1.5"/>
                    <text x="530" y="562" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Policy Engine (OPA)</text>
                    <text x="530" y="578" textAnchor="middle" fill="#94a3b8" fontSize="8">AuthZ / Rate Limit</text>
                    <line x1="500" y1="385" x2="510" y2="540" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#meshArrowYellow)"/>

                    {/* Users / External Traffic */}
                    <rect x="30" y="640" width="160" height="40" rx="8" fill="#0f172a" stroke="#64748b" strokeWidth="1.5"/>
                    <text x="110" y="665" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">External Traffic / Users</text>
                    <line x1="105" y1="640" x2="105" y2="120" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#meshArrow)"/>
                    <text x="90" y="400" fill="#94a3b8" fontSize="7" fontWeight="600" transform="rotate(-90, 90, 400)">North-South Traffic</text>

                    {/* East-West label */}
                    <text x="460" y="145" fill="#94a3b8" fontSize="7" fontWeight="600">East-West (mTLS)</text>

                    {/* Arrowhead definitions */}
                    <defs>
                      <marker id="meshArrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569"/>
                      </marker>
                      <marker id="meshArrowPurple" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#c084fc"/>
                      </marker>
                      <marker id="meshArrowGreen" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981"/>
                      </marker>
                      <marker id="meshArrowRed" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444"/>
                      </marker>
                      <marker id="meshArrowYellow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b"/>
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Ingress Gateway',
                      desc: 'An Envoy proxy at the cluster edge that terminates external TLS, performs JWT validation, rate limits external traffic, and routes to internal services. Unlike a traditional API gateway, the ingress gateway is mesh-aware — it participates in mTLS with internal services and is configured by the same control plane. This eliminates the "last mile" of unencrypted traffic between the gateway and services.',
                    },
                    {
                      title: 'Service Pods with Sidecar Proxies',
                      desc: 'Each application pod has two containers: the app container and the Envoy sidecar. iptables rules (or CNI plugin) redirect all inbound and outbound traffic through the sidecar. The app connects to localhost; the sidecar handles everything else — TLS, routing, retries, metrics. The app never knows the mesh exists. This transparency is the key design principle: zero application code changes.',
                    },
                    {
                      title: 'Egress Gateway',
                      desc: 'All traffic leaving the mesh to external services is funneled through the egress gateway. This provides a single enforcement point for: (1) TLS origination to external endpoints, (2) access logging of all outbound traffic, (3) policy enforcement (which services can call which external APIs), and (4) centralized credential injection (API keys). Without this, any compromised service could exfiltrate data to any external endpoint.',
                    },
                    {
                      title: 'Istiod Control Plane',
                      desc: 'The unified control plane binary that combines Pilot (xDS configuration server), Citadel (certificate authority), and Galley (configuration validation). It watches the Kubernetes API for service/endpoint changes, compiles them into Envoy-native xDS configuration, and pushes updates to all connected proxies via bidirectional gRPC streams. Istiod is horizontally scalable and deploys as a Kubernetes Deployment with 3+ replicas.',
                    },
                    {
                      title: 'Telemetry Pipeline',
                      desc: 'Envoy proxies export three signals: metrics (request counts, latencies, error rates to Prometheus), distributed traces (span data to Jaeger/Zipkin), and access logs (structured JSON to Elasticsearch). The pipeline is designed for the mesh to produce telemetry without application instrumentation — if a request passes through a proxy, it is automatically measured.',
                    },
                    {
                      title: 'Policy Engine and Service Registry',
                      desc: 'OPA (Open Policy Agent) evaluates fine-grained authorization policies per-request. The service registry (Kubernetes API or Consul) provides the source of truth for service endpoints. The control plane watches the registry and translates endpoint changes into xDS Cluster Discovery Service (CDS) updates pushed to proxies.',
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
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SIDECAR PROXY ARCHITECTURE ============ */}
          <section id="sidecar-proxy">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  Sidecar Proxy Architecture
                </h2>
                <p>
                  The sidecar proxy is the heart of the data plane. <TechTooltip techId="envoy">Envoy</TechTooltip>{' '}
                  was purpose-built by Lyft for this role. Understanding its internal architecture is essential
                  because every design decision — from filter ordering to connection pool sizing — directly
                  impacts the sub-millisecond latency budget.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Envoy Request Processing Pipeline
                </h3>
                <p>
                  When a request arrives at an Envoy sidecar, it traverses a well-defined processing pipeline.
                  Each stage is a potential latency contributor, so understanding this pipeline is critical for
                  performance tuning.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Listener (Port Binding)',
                      desc: 'Envoy binds to ports (typically 15001 for outbound, 15006 for inbound). iptables REDIRECT rules on the pod intercept all TCP traffic and send it to these ports. The listener uses SO_ORIGINAL_DST to determine the original destination. Time cost: ~0.01ms.',
                    },
                    {
                      title: 'Listener Filter Chain',
                      desc: 'Connection-level filters execute first: TLS Inspector (detects if connection is TLS and extracts SNI), HTTP Inspector (detects HTTP protocol version). These operate on the raw TCP bytes before any protocol parsing. Time cost: ~0.02ms.',
                    },
                    {
                      title: 'TLS Handshake (mTLS)',
                      desc: 'If the connection is new, Envoy performs a mutual TLS handshake. Both sides present X.509 certificates. The SAN (Subject Alternative Name) field contains the SPIFFE identity (e.g., spiffe://cluster.local/ns/default/sa/payment-service). For established connections, this is skipped (connection pooling). Time cost: 2-5ms for new connections, 0ms for pooled.',
                    },
                    {
                      title: 'HTTP Connection Manager',
                      desc: 'Parses the HTTP/1.1, HTTP/2, or HTTP/3 frame. Manages the codec, header parsing, and request/response lifecycle. For gRPC, this parses the HTTP/2 frames and gRPC headers. Time cost: ~0.05ms.',
                    },
                    {
                      title: 'HTTP Filter Chain',
                      desc: 'The core processing pipeline. Filters execute in order: RBAC filter (authorization check), Rate Limit filter (calls external rate limit service or local token bucket), Router filter (selects upstream cluster and endpoint), Fault Injection filter (for testing), CORS filter, Header Manipulation filters. Order matters — RBAC before Router means unauthorized requests are rejected before consuming upstream resources. Time cost: ~0.1-0.3ms.',
                    },
                    {
                      title: 'Load Balancing and Upstream Selection',
                      desc: 'The Router filter selects an upstream cluster (logical service) and picks a specific endpoint using the configured load balancing algorithm: round-robin, least-request, ring-hash (for session affinity), or Maglev (consistent hashing). Locality-aware routing prefers endpoints in the same availability zone. Time cost: ~0.02ms.',
                    },
                    {
                      title: 'Connection Pool and Upstream Request',
                      desc: 'Envoy maintains connection pools to upstream services. For HTTP/2, it multiplexes requests over a small number of connections (default: 1024 max concurrent streams per connection). Connection pool sizes are tunable: max_connections (default: 1024), max_pending_requests (default: 1024), max_requests (default: 1024). These are the circuit breaker thresholds. Time cost: ~0.01ms for pooled connection.',
                    },
                    {
                      title: 'Response Path and Telemetry',
                      desc: 'The response traverses the filter chain in reverse. After the response completes, Envoy emits: a Prometheus histogram entry (request duration), a trace span (if sampling says yes), and an access log entry (structured JSON with all request metadata). Telemetry emission is asynchronous and does not block the response. Time cost: ~0.05ms.',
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
                  Connection Pool Configuration
                </h3>
                <p>
                  Connection pool sizing is one of the most critical tuning parameters. Incorrect settings lead
                  to either connection exhaustion (503 errors) or excessive memory usage.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Default</th>
                        <th>Recommended</th>
                        <th>What Happens When Exceeded</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>max_connections</td>
                        <td><code>1024</code></td>
                        <td><code>2048</code> for high-traffic services</td>
                        <td>New connection attempts are queued. If max_pending_requests is also full, requests get 503 (overflow).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>max_pending_requests</td>
                        <td><code>1024</code></td>
                        <td><code>2048</code></td>
                        <td>Requests immediately fail with 503 (upstream_cx_overflow). This IS the circuit breaker threshold.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>max_requests</td>
                        <td><code>1024</code></td>
                        <td><code>4096</code> for HTTP/2 multiplexing</td>
                        <td>Active requests capped. Excess requests queued or rejected. Critical for gRPC services with long-running streams.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>max_retries</td>
                        <td><code>3</code></td>
                        <td><code>3</code> (with retry budget of 20%)</td>
                        <td>Limits total concurrent retries across all endpoints. Prevents retry storms from amplifying failures.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Traffic Interception: iptables vs CNI
                </h3>
                <p>
                  The sidecar must transparently capture all pod traffic. Two mechanisms exist:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mechanism</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>iptables REDIRECT</td>
                        <td>Init container adds iptables rules that redirect all TCP traffic to Envoy ports (15001/15006)</td>
                        <td>Simple, well-understood, works everywhere. Default in Istio.</td>
                        <td>iptables rules scale O(n) with number of services. At 10K+ services, rule evaluation adds measurable latency. Requires NET_ADMIN capability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Istio CNI Plugin</td>
                        <td>A Kubernetes CNI plugin configures traffic redirection at the network level, no init container needed</td>
                        <td>No NET_ADMIN required (better security), slightly lower latency. Rules applied at network namespace setup.</td>
                        <td>Requires CNI plugin installation on every node. More complex operationally. Interaction with other CNI plugins (Calico, Cilium) must be tested.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Latency Breakdown: Where Does the Sub-1ms Budget Go?</strong>
                    <br />
                    For a typical mTLS-encrypted HTTP/2 request on a pooled connection:
                    iptables redirect (~0.03ms) + listener processing (~0.02ms) + HTTP parsing (~0.05ms) +
                    filter chain (~0.2ms) + load balancing (~0.02ms) + connection pool lookup (~0.01ms) +
                    telemetry emission (~0.05ms) = <strong>~0.38ms total proxy overhead</strong>. This leaves
                    substantial headroom within the 1ms budget. New connections with TLS handshake add 2-5ms,
                    which is why connection pooling is critical.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONTROL PLANE DESIGN ============ */}
          <section id="control-plane">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Control Plane Design
                </h2>
                <p>
                  The control plane is the brain of the service mesh. It translates high-level intent
                  (routing rules, security policies) into low-level proxy configuration and distributes it
                  to thousands of <TechTooltip techId="envoy">Envoy</TechTooltip> instances in near-real-time
                  using the xDS protocol.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  xDS Protocol: The Configuration Distribution API
                </h3>
                <p>
                  xDS (x Discovery Service) is a family of <TechTooltip techId="grpc">gRPC</TechTooltip>-based
                  APIs that the control plane uses to push configuration to Envoy. Each API handles a specific
                  configuration domain:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>xDS API</th>
                        <th>Full Name</th>
                        <th>What It Configures</th>
                        <th>Update Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LDS</td>
                        <td>Listener Discovery Service</td>
                        <td>Which ports Envoy listens on, which filter chains to apply per listener</td>
                        <td>Rare (only when new ports/protocols are added)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RDS</td>
                        <td>Route Discovery Service</td>
                        <td>HTTP routing rules: path-based routing, header matching, traffic splitting weights</td>
                        <td>Moderate (canary rollouts, A/B tests, new routes)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CDS</td>
                        <td>Cluster Discovery Service</td>
                        <td>Upstream service definitions: load balancing policy, connection pool settings, circuit breaker thresholds</td>
                        <td>Moderate (new service deployments, policy changes)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>EDS</td>
                        <td>Endpoint Discovery Service</td>
                        <td>Individual pod IP addresses and ports for each upstream cluster, health status, locality data</td>
                        <td>Very frequent (pod scaling, rolling updates, health changes)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SDS</td>
                        <td>Secret Discovery Service</td>
                        <td>TLS certificates and private keys for mTLS</td>
                        <td>Every certificate rotation period (default: 24 hours)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Incremental xDS (Delta xDS)
                </h3>
                <p>
                  The original xDS protocol uses State of the World (SotW) mode: every update sends the
                  entire configuration snapshot. With 1000 services and 10K endpoints, a single endpoint
                  change triggers a full CDS/EDS push of megabytes of data to 10K proxies. This is
                  unsustainable.
                </p>
                <p>
                  <strong>Delta xDS</strong> solves this by sending only the changed resources. When a single
                  pod scales up, the control plane sends only that one new endpoint addition — not the entire
                  endpoint list. This reduces config push bandwidth by 100-1000x.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Protocol Buffer (Conceptual xDS Response)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Delta EDS Response — only changed endpoints
DeltaDiscoveryResponse {
  resources: [
    {
      name: "outbound|8080||payment-service.default.svc",
      resource: ClusterLoadAssignment {
        endpoints: [{
          locality: { region: "us-east-1", zone: "us-east-1a" },
          lb_endpoints: [{
            endpoint: { address: "10.244.2.47:8080" },
            health_status: HEALTHY,
            load_balancing_weight: 100
          }]
        }]
      }
    }
  ],
  removed_resources: ["outbound|8080||deprecated-service.default.svc"],
  nonce: "v42"
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Control Plane Scalability Architecture
                </h3>
                <p>
                  Istiod must handle 10K+ concurrent gRPC streams (one per proxy) and push config updates within
                  5 seconds. Here is how it scales:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Horizontal Scaling',
                      desc: 'Istiod runs as a Kubernetes Deployment with 3-5 replicas. Envoy proxies connect to any Istiod instance via a Kubernetes Service (round-robin DNS). Each Istiod instance watches the same Kubernetes API and independently computes configuration. No leader election is needed for config push — all replicas are equal.',
                    },
                    {
                      title: 'Debounce and Batching',
                      desc: 'Kubernetes generates many events during a rolling update (pod created, readiness probe passes, old pod terminating). Istiod debounces these: it waits 100ms after the last event before computing and pushing a new config snapshot. This reduces push frequency from hundreds per second to a few per second during deployments.',
                    },
                    {
                      title: 'Push Throttling',
                      desc: 'Even with debouncing, pushing to 10K proxies simultaneously creates a thundering herd on the control plane. Istiod uses push throttling: it processes pushes in batches (default: 100 concurrent pushes). A full mesh push to 10K proxies takes ~100 batches x ~50ms = ~5 seconds.',
                    },
                    {
                      title: 'Proxy-Side Caching',
                      desc: 'Envoy caches its last-known-good configuration in memory and optionally on disk (--config-path). If the control plane restarts, Envoy continues operating with cached config. When the control plane comes back, Envoy reconnects and receives any delta updates. This decouples data plane availability from control plane availability.',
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

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Resilience Principle: Data Plane Independence</strong>
                    <br />
                    The most critical architectural invariant is: <strong>the data plane must never depend on the
                    control plane for request processing</strong>. If Istiod goes down completely, every proxy
                    continues forwarding traffic using cached configuration. New routes and policy changes will
                    not take effect until the control plane recovers, but existing traffic is unaffected. This is
                    the same principle as BGP: routers continue forwarding with cached routes even if the route
                    reflector is down.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Configuration Workflow
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Istio VirtualService Example)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# User writes high-level intent:
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: payment-service
spec:
  hosts:
    - payment-service.default.svc.cluster.local
  http:
    - match:
        - headers:
            x-canary:
              exact: "true"
      route:
        - destination:
            host: payment-service
            subset: v2
          weight: 100
    - route:
        - destination:
            host: payment-service
            subset: v1
          weight: 90
        - destination:
            host: payment-service
            subset: v2
          weight: 10

# Istiod translates this into Envoy RDS config:
# route_config -> virtual_hosts -> routes -> weighted_clusters
# Then pushes via xDS to all proxies that route to payment-service`}</pre>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRAFFIC MANAGEMENT ============ */}
          <section id="traffic-management">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚦</span>
                  Traffic Management
                </h2>
                <p>
                  Traffic management is where the service mesh delivers its most visible value. These features
                  are implemented as <TechTooltip techId="envoy">Envoy</TechTooltip> HTTP filters configured
                  by the control plane. Every feature described here requires zero application code changes.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Routing Strategies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Use Case</th>
                        <th>Configuration</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Weighted Routing</td>
                        <td>Split traffic by percentage across service versions (e.g., 90% v1, 10% v2)</td>
                        <td>Canary deployments. Gradually shift traffic to a new version while monitoring error rates.</td>
                        <td>VirtualService with weighted destinations. Envoy uses weighted random selection.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Header-Based Routing</td>
                        <td>Route based on request headers (e.g., x-user-group: beta routes to v2)</td>
                        <td>A/B testing. Internal testing (route team headers to staging versions).</td>
                        <td>VirtualService with header match rules. Envoy evaluates matches in order, first-match wins.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Path-Based Routing</td>
                        <td>Route based on URL path prefix or exact match</td>
                        <td>API versioning (/v1/payment vs /v2/payment), migrating endpoints between services.</td>
                        <td>VirtualService with URI match. Supports prefix, exact, and regex.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Locality-Aware Routing</td>
                        <td>Prefer endpoints in the same AZ, failover to other AZs only when local endpoints are unhealthy</td>
                        <td>Minimize cross-AZ data transfer costs and latency. AWS charges $0.01/GB for cross-AZ traffic.</td>
                        <td>Envoy locality-weighted load balancing. Configured via EDS endpoint locality metadata.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Retry Policies
                </h3>
                <p>
                  Retries are one of the most dangerous features in a distributed system. Done incorrectly,
                  they amplify failures (retry storms). The mesh implements retries with safeguards:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Retry Configuration)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: networking.istio.io/v1beta1
kind: VirtualService
spec:
  http:
    - route:
        - destination:
            host: payment-service
      retries:
        attempts: 3           # Max 3 retries
        perTryTimeout: 2s     # Each attempt has 2s timeout
        retryOn: "5xx,reset,connect-failure,retriable-4xx"
        retryBudget:
          percentActive: 20   # Max 20% of active requests can be retries
          minRetries: 3       # Always allow at least 3 retries

# The retryBudget is the KEY safety mechanism:
# If 1000 requests are in-flight, max 200 can be retries.
# This prevents retry storms: even if all requests fail,
# retries are capped at 20% of total load.`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Retry Amplification: The Hidden Danger</strong>
                    <br />
                    Consider a 3-tier call chain: A calls B calls C. If each tier retries 3 times, a single
                    failure at C generates: A retries 3x, each calling B, which retries 3x calling C = 3 x 3 = 9
                    requests to C from a single original request. With deeper chains, this grows exponentially.
                    The retry budget (20% cap) limits this amplification. Additionally, the mesh should set{' '}
                    <code>x-envoy-max-retries</code> header to propagate remaining retry budget downstream.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Circuit Breaking
                </h3>
                <p>
                  Circuit breaking prevents a failing upstream service from consuming all resources in
                  the calling service. It is implemented at the Envoy connection pool level:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Threshold</th>
                        <th>Default</th>
                        <th>Effect When Exceeded</th>
                        <th>Envoy Counter</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>max_connections</td>
                        <td><code>1024</code></td>
                        <td>New TCP connections to upstream are rejected immediately</td>
                        <td><code>upstream_cx_overflow</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>max_pending_requests</td>
                        <td><code>1024</code></td>
                        <td>Requests waiting for a connection are rejected with 503</td>
                        <td><code>upstream_rq_pending_overflow</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>max_requests</td>
                        <td><code>1024</code></td>
                        <td>Active requests to the cluster are capped</td>
                        <td><code>upstream_rq_overflow</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>max_retries</td>
                        <td><code>3</code></td>
                        <td>Concurrent retries across all endpoints capped</td>
                        <td><code>upstream_rq_retry_overflow</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Outlier Detection</strong> complements circuit breaking by ejecting unhealthy
                  individual endpoints. If a specific pod returns 5 consecutive 5xx errors, Envoy ejects
                  it from the load balancing pool for a configurable interval (default: 30 seconds). The
                  endpoint is re-added after the ejection period and monitored again. This is per-endpoint
                  circuit breaking, versus the cluster-level thresholds above.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Rate Limiting
                </h3>
                <p>
                  The mesh supports two rate limiting modes:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mode</th>
                        <th>How It Works</th>
                        <th>Accuracy</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Local Rate Limiting</td>
                        <td>Token bucket per Envoy instance. No external calls. Configured via Envoy local rate limit filter.</td>
                        <td>Approximate (each proxy enforces independently). If 10 proxies each allow 100 RPS, total limit is 1000 RPS.</td>
                        <td>Protecting individual service instances from overload. Defense in depth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global Rate Limiting</td>
                        <td>Envoy calls an external rate limit service (backed by{' '}
                          <TechTooltip techId="redis">Redis</TechTooltip>) before each request. The service maintains global counters.</td>
                        <td>Exact (single source of truth). Counter stored in Redis with sliding window.</td>
                        <td>API rate limiting (100 requests per user per minute). Multi-tenant resource fairness.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: Cascading Failure Prevention</strong>
                    <br />
                    The combination of retries (with budget), circuit breaking, outlier detection, and rate
                    limiting forms a <strong>defense-in-depth</strong> strategy against cascading failures. In an
                    interview, explain the failure scenario: Service C slows down, Service B retries exhaust
                    its connection pool, circuit breaker trips on B-to-C, B returns 503 to A, A retries are
                    budget-limited. Each layer limits blast radius. Without the mesh, every service must
                    implement these protections independently — and at least one team will forget.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECURITY: mTLS & AUTHORIZATION ============ */}
          <section id="security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔐</span>
                  Security: mTLS and Authorization
                </h2>
                <p>
                  Security is arguably the most compelling reason to adopt a service mesh. Without it,
                  inter-service communication is typically unencrypted within the cluster (the "soft interior"
                  problem). The mesh provides <strong>identity-based security</strong> that encrypts every
                  connection and authorizes every request.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Mutual TLS (mTLS): How It Works
                </h3>
                <p>
                  In standard TLS, only the server presents a certificate. In <strong>mutual TLS</strong>,
                  both the client and server present certificates. This provides two guarantees:
                </p>
                <ul className="inline-list">
                  <li><strong>Encryption:</strong> All traffic between services is encrypted with TLS 1.3. Even a compromised node cannot read traffic between other services.</li>
                  <li><strong>Identity:</strong> Each service has a cryptographic identity (X.509 certificate). The receiving service can verify exactly which service is calling it — not just which IP address.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  SPIFFE Identity Framework
                </h3>
                <p>
                  SPIFFE (Secure Production Identity Framework For Everyone) defines a standard for service
                  identity. Each service gets a <strong>SPIFFE ID</strong> encoded as a URI in the certificate
                  SAN field:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SPIFFE Identity Format</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`spiffe://<trust-domain>/<workload-identifier>

# Examples:
spiffe://cluster.local/ns/payments/sa/payment-service
spiffe://cluster.local/ns/orders/sa/order-processor
spiffe://production.example.com/ns/frontend/sa/web-app

# Structure:
# - trust-domain: cluster.local (single cluster) or org domain (multi-cluster)
# - ns: Kubernetes namespace (isolation boundary)
# - sa: Kubernetes ServiceAccount (workload identity)

# Why SPIFFE over IP-based identity?
# 1. Pods are ephemeral — IPs change on every restart
# 2. Multiple pods share the same node IP (NAT)
# 3. IPs can be spoofed; X.509 certificates cannot
# 4. SPIFFE IDs are meaningful ("payment-service" not "10.244.2.47")`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Certificate Lifecycle Management
                </h3>
                <p>
                  Managing certificates for 10,000+ workloads requires full automation. The mesh handles
                  the entire certificate lifecycle:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'CSR Generation (Envoy Sidecar)',
                      desc: 'When an Envoy sidecar starts, it generates a private key (ECDSA P-256) and a Certificate Signing Request (CSR). The private key never leaves the pod. The CSR is sent to Istiod via the SDS (Secret Discovery Service) API over a secure bootstrap channel.',
                    },
                    {
                      title: 'Identity Verification (Istiod)',
                      desc: 'Istiod verifies the pod identity by checking the Kubernetes ServiceAccount token attached to the SDS request. It validates the token with the Kubernetes API server. This ensures only the real payment-service pod can get a payment-service certificate.',
                    },
                    {
                      title: 'Certificate Issuance (Citadel CA)',
                      desc: 'Istiod\'s built-in CA (Citadel) signs the CSR with the mesh root CA key, embedding the SPIFFE ID in the SAN field. The signed certificate and the CA chain are returned to Envoy via SDS. Default certificate TTL: 24 hours.',
                    },
                    {
                      title: 'Certificate Rotation',
                      desc: 'Before the certificate expires, Envoy automatically requests a new one via SDS. Rotation happens at 80% of TTL (so at ~19.2 hours for a 24h cert). The old certificate is used until the new one is ready — zero downtime. Istiod tracks all active certificates for revocation capability.',
                    },
                    {
                      title: 'Root CA Rotation',
                      desc: 'The root CA certificate itself must be rotated periodically (annually or after compromise). Istiod supports dual-root CA: it signs certificates with both the old and new root, then gradually transitions. Services accept certificates signed by either root during the transition window.',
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
                  Authorization Policies
                </h3>
                <p>
                  mTLS provides identity. Authorization policies use that identity to enforce access control.
                  The mesh evaluates policies per-request inside the Envoy RBAC filter:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Authorization Policy)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: security.istio.io/v1beta1
kind: AuthorizationPolicy
metadata:
  name: payment-service-policy
  namespace: payments
spec:
  selector:
    matchLabels:
      app: payment-service
  rules:
    - from:
        - source:
            principals:
              - "cluster.local/ns/orders/sa/order-service"
              - "cluster.local/ns/checkout/sa/checkout-service"
      to:
        - operation:
            methods: ["POST"]
            paths: ["/api/v1/charge"]
    - from:
        - source:
            principals:
              - "cluster.local/ns/admin/sa/admin-dashboard"
      to:
        - operation:
            methods: ["GET"]
            paths: ["/api/v1/transactions/*"]

# This policy says:
# 1. Only order-service and checkout-service can POST to /charge
# 2. Only admin-dashboard can GET transactions
# 3. ALL other traffic to payment-service is DENIED (default deny)
# 4. Identity is cryptographically verified via mTLS certificates`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Zero Trust Networking</strong>
                    <br />
                    The service mesh implements zero trust at the infrastructure level: <strong>no service trusts
                    any other service by default</strong>. Every connection is encrypted (mTLS), every caller is
                    identified (SPIFFE), and every request is authorized (RBAC policy). A compromised service
                    cannot laterally move to other services because it does not have the right certificate to
                    authenticate and its SPIFFE ID will be denied by authorization policies. This is a fundamental
                    improvement over network-perimeter security (firewalls) that trusts all traffic inside the cluster.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ OBSERVABILITY INTEGRATION ============ */}
          <section id="observability">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Observability Integration
                </h2>
                <p>
                  Observability is the third pillar of the service mesh (alongside traffic management and
                  security). Because the proxy intercepts every request, it can emit comprehensive telemetry
                  without any application instrumentation. This is the "free observability" promise of the mesh.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Three Pillars of Mesh Observability
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Signal</th>
                        <th>Source</th>
                        <th>Backend</th>
                        <th>Key Metrics / Data</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metrics</td>
                        <td>Envoy stats + Istio standard metrics</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip></td>
                        <td>Request count, latency histograms (p50/p95/p99), error rates (4xx/5xx), TCP bytes in/out, connection pool utilization</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traces</td>
                        <td>Envoy generates spans for each proxy hop</td>
                        <td>Jaeger / Zipkin / Tempo</td>
                        <td>End-to-end request flow across services, per-hop latency breakdown, error attribution to specific service</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access Logs</td>
                        <td>Envoy access log filter (structured JSON)</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> + Kibana</td>
                        <td>Full request/response metadata: method, path, response code, upstream service, latency, mTLS peer identity, retry count</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Key Mesh Metrics (Istio Standard Metrics)
                </h3>
                <p>
                  Istio defines a standard set of metrics that every Envoy proxy emits. These are the metrics
                  you build dashboards and alerts on:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">PromQL (Critical Mesh Metrics)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Request rate by service (Golden Signal: Traffic)
sum(rate(istio_requests_total{destination_service="payment-service"}[5m]))

# Error rate (Golden Signal: Errors)
sum(rate(istio_requests_total{
  destination_service="payment-service",
  response_code=~"5.."
}[5m]))
/
sum(rate(istio_requests_total{destination_service="payment-service"}[5m]))

# p99 latency (Golden Signal: Latency)
histogram_quantile(0.99,
  sum(rate(istio_request_duration_milliseconds_bucket{
    destination_service="payment-service"
  }[5m])) by (le)
)

# Connection pool utilization (Circuit Breaker proximity)
envoy_cluster_upstream_cx_active{cluster_name="outbound|8080||payment-service"}
/
envoy_cluster_circuit_breakers_default_cx_open{cluster_name="outbound|8080||payment-service"}

# Certificate expiry (Security monitoring)
min(envoy_server_days_until_first_cert_expiring) by (pod)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Distributed Tracing in the Mesh
                </h3>
                <p>
                  The mesh automatically generates trace spans for every proxy hop. However, there is a critical
                  caveat: <strong>applications must propagate trace context headers</strong>. Envoy generates a
                  span for the inbound request and a span for the outbound request, but it cannot correlate them
                  unless the application forwards these headers:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Headers (Trace Context Propagation)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Headers that applications MUST forward for end-to-end tracing:
x-request-id          # Envoy-generated unique request ID
x-b3-traceid          # 128-bit trace ID (Zipkin B3 format)
x-b3-spanid           # Current span ID
x-b3-parentspanid     # Parent span ID
x-b3-sampled          # Sampling decision (0 or 1)
traceparent           # W3C Trace Context standard header

# If the app does NOT forward these headers, each service
# appears as an independent trace. You see N separate traces
# instead of one correlated end-to-end trace.

# This is the ONE thing the mesh cannot do transparently.
# Most HTTP frameworks have middleware that auto-propagates headers.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Telemetry Pipeline Scaling
                </h3>
                <p>
                  At 10M RPS, the telemetry pipeline must handle enormous data volumes. Strategies to prevent
                  the observability system from becoming the bottleneck:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Trace Sampling:</strong> Only 1-5% of requests are traced. Head-based sampling
                    (decided at ingress) is simple but misses rare errors. Tail-based sampling (decided after
                    the request completes) captures all errors but requires buffering all spans temporarily.
                  </li>
                  <li>
                    <strong>Metric Cardinality Control:</strong>{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> struggles with high-cardinality
                    labels. Istio limits default metric labels to: source_service, destination_service,
                    response_code, request_protocol. Adding request_path would create millions of time series
                    and crash Prometheus.
                  </li>
                  <li>
                    <strong>Access Log Sampling:</strong> Full access logs at 10M RPS generate ~5GB/sec. Enable
                    access logs only for error responses (5xx) or specific services being debugged. Use
                    conditional logging filters in Envoy.
                  </li>
                  <li>
                    <strong>Prometheus Federation:</strong> A single Prometheus instance cannot scrape 10K
                    Envoy instances. Use a hierarchy: per-cluster Prometheus instances scrape local pods,
                    a global Prometheus federates from cluster instances. Alternatively, use Prometheus-compatible
                    remote-write to a scalable backend like Thanos or Cortex.
                  </li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Service Mesh Topology Visualization</strong>
                    <br />
                    One of the most powerful capabilities of mesh observability is automatic service topology
                    mapping. Tools like Kiali consume Istio telemetry to render a real-time graph of which
                    services communicate, traffic rates between them, error rates on each edge, and latency
                    distribution. This graph is derived entirely from proxy telemetry — no manual configuration
                    or service catalog is needed. At scale, this becomes the primary debugging tool for
                    understanding cascading failures.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-CLUSTER & FEDERATION ============ */}
          <section id="multi-cluster">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Multi-Cluster and Federation
                </h2>
                <p>
                  Production organizations rarely run a single <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                  cluster. They operate across multiple clusters for blast radius containment, compliance
                  (data residency), multi-cloud redundancy, or geographical distribution. The service mesh must
                  extend transparently across cluster boundaries.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Cluster Topology Models
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Primary-Remote</td>
                        <td>One cluster runs Istiod (primary). Remote clusters connect their proxies to the primary control plane via a gateway.</td>
                        <td>Simple. Single control plane to manage. All config in one place.</td>
                        <td>Single point of failure. If primary cluster goes down, remote clusters cannot receive config updates. Cross-cluster control plane latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Primary</td>
                        <td>Each cluster runs its own Istiod instance. Control planes exchange endpoint information via east-west gateways.</td>
                        <td>No single point of failure. Each cluster is independently resilient. Config updates are local-latency.</td>
                        <td>Configuration must be synchronized across clusters. Risk of config drift. More operational complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Federated (Flat Network)</td>
                        <td>Clusters share a flat pod network (e.g., VPC peering). Pods can directly route to pods in other clusters. Istiod in each cluster discovers endpoints from all clusters.</td>
                        <td>Direct pod-to-pod communication (no gateway hop). Lowest latency. Simplest from a service perspective.</td>
                        <td>Requires network-level connectivity between clusters. Does not work across cloud providers without overlay networks. IP address space management.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cross-Cluster Service Discovery
                </h3>
                <p>
                  For services in Cluster A to discover and route to services in Cluster B, the mesh must solve
                  cross-cluster service discovery. The mechanism varies by topology:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'East-West Gateway',
                      desc: 'Each cluster exposes an east-west gateway (a dedicated Envoy instance with a LoadBalancer service). Cross-cluster traffic enters through this gateway. Istiod is configured with remote cluster credentials (kubeconfig) to watch the remote Kubernetes API for endpoint changes. When payment-service in Cluster B scales up, Istiod in Cluster A learns about the new endpoints and pushes them to local proxies.',
                    },
                    {
                      title: 'DNS-Based Discovery',
                      desc: 'For multi-primary with flat network, Istio DNS proxying resolves service names across clusters. payment-service.payments.svc.cluster.local resolves to pod IPs from ALL clusters. Envoy uses locality-aware routing to prefer local endpoints but fails over to remote cluster endpoints when local ones are unhealthy.',
                    },
                    {
                      title: 'Trust Domain Federation',
                      desc: 'Each cluster has its own trust domain (e.g., cluster-a.example.com, cluster-b.example.com). For cross-cluster mTLS to work, trust bundles must be exchanged. Each cluster\'s Istiod is configured with the root CA certificates of the other clusters. This allows proxies in Cluster A to verify certificates issued by Cluster B\'s CA.',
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
                  Cross-Cluster Traffic Flow
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Traffic Flow (Multi-Primary with East-West Gateway)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Request: order-service (Cluster A) -> payment-service (Cluster B)

1. order-service calls payment-service.payments.svc.cluster.local
2. Envoy sidecar (Cluster A) resolves the service:
   - Local endpoints: [10.244.1.5:8080 (unhealthy), 10.244.1.6:8080 (healthy)]
   - Remote endpoints (via east-west gw): [cluster-b-gw.example.com:15443]
3. Locality-aware LB: local endpoints are preferred
   - But if local capacity is insufficient, traffic spills to remote
4. For remote: Envoy connects to cluster-b-gw.example.com:15443
   - Uses mTLS with SPIFFE ID: spiffe://cluster-a.example.com/ns/orders/sa/order-service
   - SNI header: outbound_.8080_._.payment-service.payments.svc.cluster.local
5. East-west gateway in Cluster B:
   - Terminates mTLS, verifies Cluster A trust bundle
   - Routes based on SNI to payment-service pod in Cluster B
   - Re-encrypts with Cluster B mTLS for the last hop
6. payment-service receives the request as if it came from a local service

Total additional latency: ~2-5ms (gateway hop + cross-cluster network)`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Multi-Cluster Pitfall: Config Synchronization</strong>
                    <br />
                    In multi-primary setups, configuration (VirtualServices, AuthorizationPolicies) must be
                    consistent across clusters. If Cluster A has a routing rule that Cluster B lacks, cross-cluster
                    traffic may behave differently depending on which cluster handles the request. Solutions
                    include: GitOps with a single source of truth (ArgoCD applying to all clusters), or
                    a centralized config management tool that pushes policies to all cluster Istiod instances.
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
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A service mesh adds an infrastructure layer that intercepts every request. Understanding
                  where it can become the bottleneck — and how to prevent that — is critical for production
                  operation. Interviewers often ask: "What are the downsides of a service mesh?"
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Why It Happens</th>
                        <th>Mitigation</th>
                        <th>Failure Mode If Unaddressed</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Proxy Latency Spikes</td>
                        <td>Envoy sidecar CPU contention with the application container. Both compete for the same pod CPU allocation.</td>
                        <td>Dedicate CPU resources to Envoy via Kubernetes resource requests/limits (typically 100-500m CPU, 128-256MB memory). Use CPU pinning for latency-sensitive services.</td>
                        <td>Proxy latency exceeds 1ms target, adding 10-50ms to deep call chains. User-visible latency degradation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Control Plane Overload</td>
                        <td>Rapid scaling events (e.g., HPA scaling 1000 pods simultaneously) generate massive endpoint churn. Istiod must recompute and push config to all proxies.</td>
                        <td>Debounce window (100ms-1s). Delta xDS to send only changed endpoints. Horizontal scaling of Istiod to 5+ replicas. Rate limit config pushes.</td>
                        <td>Config push delays cause stale routing. New endpoints are not discovered for minutes. Traffic goes to terminated pods (connection resets).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Certificate Authority Bottleneck</td>
                        <td>10,000 certificates rotating every 24 hours = ~7 cert issuances per second. During mass pod restart, all certs are requested simultaneously.</td>
                        <td>CA must be horizontally scalable. Use jittered rotation times (not all certs expire at the same time). Cache signed certs in Istiod memory.</td>
                        <td>New pods cannot establish mTLS. Services fail to communicate. Cascading unavailability across the entire mesh.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Overhead</td>
                        <td>Each Envoy sidecar consumes 50-100MB of memory. With 10K sidecars: 500GB-1TB of cluster memory consumed by mesh infrastructure alone.</td>
                        <td>Scope Envoy configuration to only relevant services (Sidecar resource in Istio). Reduce listener and route table size. Consider proxyless gRPC for high-density deployments.</td>
                        <td>Cluster runs out of allocatable memory. Pod scheduling failures. Increased cloud infrastructure costs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Telemetry Pipeline Saturation</td>
                        <td>10M RPS generating metrics, traces, and logs overwhelms Prometheus or the tracing backend.</td>
                        <td>Aggressive trace sampling (1-5%). Metric cardinality limits. Access logs only for errors. Use remote-write to scalable backends (Thanos, Cortex, Tempo).</td>
                        <td>Prometheus OOM. Trace storage fills up. Loss of observability during the exact moment you need it most (incidents).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>iptables Performance at Scale</td>
                        <td>Large number of iptables rules (one per service for traffic redirection) slows packet processing. Rule evaluation is O(n).</td>
                        <td>Migrate to Istio CNI plugin (rules applied at network namespace level). Consider eBPF-based traffic interception (Cilium) which uses O(1) hash maps.</td>
                        <td>Measurable latency increase on packet forwarding. More noticeable on nodes running many pods.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: Knowing When NOT to Use a Service Mesh</strong>
                    <br />
                    The strongest answer to "what are the downsides?" is not just listing problems — it is
                    knowing when the mesh is the wrong choice entirely. A service mesh is overkill for: (1)
                    fewer than 10 microservices (library approach is simpler), (2) single-language environments
                    (a well-maintained client library suffices), (3) extreme latency sensitivity where even
                    sub-1ms overhead is unacceptable (high-frequency trading), or (4) organizations without
                    a platform team to operate the mesh. The mesh trades simplicity for capability — only
                    adopt it when the capability is genuinely needed.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRADE-OFFS ============ */}
          <section id="tradeoffs">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Trade-offs and Key Decisions
                </h2>
                <p>
                  Every architectural decision in a service mesh involves trade-offs. The mark of a senior
                  engineer is not avoiding trade-offs — it is being able to <strong>articulate what you gain
                  and what you give up</strong> and why the trade-off is justified.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It Is Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sidecar Proxy vs. Library</td>
                        <td>Language-agnostic, zero app code changes, centralized upgrades by platform team</td>
                        <td>~0.5ms latency per hop, 50-100MB memory per pod, additional failure mode (proxy crash)</td>
                        <td>In a 50-team polyglot organization, maintaining N language client libraries is more expensive than the sidecar overhead. Platform team manages mesh once; app teams focus on business logic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sidecar vs. eBPF (Cilium)</td>
                        <td>L7 visibility (HTTP headers, gRPC methods), rich filter chain, mature ecosystem</td>
                        <td>Higher latency than kernel-level eBPF processing, more memory usage</td>
                        <td>eBPF excels at L3/L4 (IP, TCP) but L7 processing in eBPF is still maturing. If you need header-based routing, JWT validation, or gRPC-aware load balancing, sidecar is currently the only production-ready option.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Short-Lived Certificates (24h)</td>
                        <td>Compromised certificate is only valid for hours, not years. Limits blast radius of key theft.</td>
                        <td>Frequent certificate rotation increases CA load. Rotation failure means service outage.</td>
                        <td>Traditional PKI uses 1-year certificates. If a key is stolen, the attacker has a year of access. With 24h certs, the attacker has at most 24h, and the mesh detects anomalous certificate requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transparent Interception vs. Explicit Proxy</td>
                        <td>Zero application configuration. App connects to localhost; iptables routes to Envoy. Works with any application.</td>
                        <td>Debugging complexity (traffic path is non-obvious). iptables rules add latency. Breakpoints between app and proxy are harder to set.</td>
                        <td>Explicit proxy configuration (setting HTTP_PROXY) requires every application to be configured. In a 1000-service mesh, this is operationally untenable. Transparency is the only scalable approach.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Primary vs. Primary-Remote</td>
                        <td>No single point of failure. Each cluster is independently resilient. Better for multi-region.</td>
                        <td>Config synchronization challenge. Potential for config drift. Higher operational complexity.</td>
                        <td>For production multi-region deployments, losing the ability to update routes in all clusters because one cluster is down is unacceptable. Multi-primary trades complexity for resilience.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trace Sampling (1-5%) vs. Full Tracing</td>
                        <td>100x reduction in trace storage and pipeline load</td>
                        <td>Miss rare errors that occur on unsampled requests. Cannot retroactively trace a specific failed request.</td>
                        <td>At 10M RPS, full tracing generates 5GB/sec of span data. No tracing backend handles this economically. Tail-based sampling (always capture errors) is the best compromise — sample 1% normally, 100% of errors.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Mesh Tax: Is It Worth It?</strong>
                    <br />
                    The service mesh adds: ~0.5ms latency per hop, ~50-100MB memory per pod, ~1TB total memory
                    overhead for a 10K-pod cluster, and significant operational complexity. The question is whether
                    this "mesh tax" is worth the value: automatic mTLS for all services, uniform traffic
                    management, free observability, and centralized policy enforcement.
                    <br /><br />
                    The answer depends on scale. For 5-10 microservices, the tax is too high — use a client
                    library. For 100+ microservices in a polyglot environment with compliance requirements (SOC2,
                    HIPAA requiring encryption in transit), the mesh pays for itself many times over. The
                    break-even point is typically around 30-50 microservices with 3+ programming languages.
                  </div>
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

                <ul className="references-list">
                  <li><span>1.</span>{"\"The Service Mesh: What Every Engineer Should Know About the World's Most Over-Hyped Technology\""} - William Morgan (Buoyant/Linkerd)</li>
                  <li><span>2.</span>{"\"Envoy Proxy Architecture Overview\""} - Envoy Documentation (envoyproxy.io)</li>
                  <li><span>3.</span>{"\"Istio Architecture\""} - Istio Official Documentation (istio.io/docs/ops/deployment/architecture)</li>
                  <li><span>4.</span>{"\"SPIFFE: Secure Production Identity Framework For Everyone\""} - CNCF (spiffe.io)</li>
                  <li><span>5.</span>{"\"xDS REST and gRPC Protocol\""} - Envoy Documentation (envoyproxy.io/docs/envoy/latest/api-docs/xds_protocol)</li>
                  <li><span>6.</span>{"\"Service Mesh Performance\""} - CNCF Service Mesh Performance Working Group (smp-spec.io)</li>
                  <li><span>7.</span>{"\"Debugging Microservices: Lessons from Google, Facebook, Lyft\""} - Matt Klein (Envoy creator), EnvoyCon 2019</li>
                  <li><span>8.</span>{"\"Building Secure and Reliable Systems\""} by Heather Adkins et al. (O'Reilly) — Chapters on zero trust and service identity</li>
                  <li><span>9.</span>{"\"Kubernetes Patterns\""} by Bilgin Ibryam and Roland Hub (O'Reilly) — Sidecar pattern</li>
                  <li><span>10.</span>{"\"Designing Distributed Systems\""} by Brendan Burns (O'Reilly) — Ambassador, Sidecar, and Adapter patterns</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'envoy', name: 'Envoy Proxy', icon: '🔀' },
                    { id: 'istio', name: 'Istio', icon: '⛵' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '📡' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'consul', name: 'Consul', icon: '🔍' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔎' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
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

export default ServiceMesh;
