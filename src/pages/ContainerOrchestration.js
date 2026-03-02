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
  { id: 'why-architecture', label: 'Why This Architecture' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'control-plane', label: 'Control Plane Architecture' },
  { id: 'scheduling', label: 'Scheduling Algorithm' },
  { id: 'service-discovery', label: 'Service Discovery & Networking' },
  { id: 'storage', label: 'Storage Orchestration' },
  { id: 'health-checking', label: 'Health Checking & Self-Healing' },
  { id: 'multi-tenancy', label: 'Multi-Tenancy & Resource Isolation' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ContainerOrchestration() {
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
            <h1 className="problem-detail__title">Design a Container Orchestration Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Amazon, Microsoft, Docker, Red Hat</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">DevOps</span>
              <span className="tag tag--cloud">Containers</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--api">Networking</span>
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
                    <span className="summary-box__item-value">Design a platform that automates deployment, scaling, and management of containerized applications across a distributed cluster</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10,000+ nodes, 300,000+ pods, 5,000+ namespaces, sub-second scheduling</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Pod scheduling, service discovery, storage orchestration, self-healing, multi-tenancy</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">etcd, gRPC, Overlay Networks, Container Runtime, Service Mesh, Prometheus</span>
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
                  A container orchestration platform automates the deployment, scaling, networking, and
                  lifecycle management of containerized applications across clusters of machines. The most
                  prominent example is <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>, originally
                  designed by Google based on over 15 years of experience running production workloads with
                  its internal systems Borg and Omega.
                </p>
                <p>
                  Modern cloud-native infrastructure runs on container orchestration. As of today,
                  Kubernetes manages workloads at massive scale: Google runs over{' '}
                  <strong>billions of containers per week</strong> through Borg, while public cloud Kubernetes
                  services like GKE, EKS, and AKS collectively manage <strong>millions of clusters</strong>.
                  Companies like Spotify, Airbnb, and Goldman Sachs run their entire production infrastructure
                  on Kubernetes.
                </p>
                <p>
                  Designing a container orchestration platform is one of the most challenging system design
                  interview questions. It tests your understanding of distributed systems fundamentals,
                  networking, storage, scheduling algorithms, and fault tolerance. You must reason about
                  how to coordinate thousands of machines into a single coherent platform.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Do not simply describe Kubernetes. The interviewer wants you to derive the architecture
                    from first principles. Start by understanding what problems container orchestration solves,
                    then derive each component from specific constraints. Show that you understand why each
                    piece exists, not just that it exists.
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
                  System design is not about memorizing Kubernetes internals. It is about <strong>deriving the
                  architecture from the problem constraints</strong> using systematic reasoning. Here is the
                  mental model that demonstrates senior-level thinking.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Before thinking about any technology, ask: <strong>what does a container orchestration
                  platform actually do?</strong> Strip away the product name and reduce it to fundamental
                  operations. At its core, the platform does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Placement:</strong> Decide which machine runs which container, given resource constraints and placement policies.</li>
                  <li><strong>Lifecycle management:</strong> Start, stop, restart, and scale containers. Ensure the actual state matches the desired state declared by the user.</li>
                  <li><strong>Networking:</strong> Enable containers to discover and communicate with each other, regardless of which machine they run on.</li>
                  <li><strong>Self-healing:</strong> Detect failures (crashed containers, dead nodes) and automatically recover without human intervention.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>declarative vs. imperative asymmetry</strong>. Users
                  declare desired state ("I want 3 replicas of this container"). The platform continuously
                  reconciles actual state to match desired state. This single observation drives the entire
                  control-loop architecture.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When a candidate starts with "The platform must reconcile desired state with actual state
                    via control loops," the interviewer immediately knows this person understands distributed
                    systems at a fundamental level, not just Kubernetes terminology.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity to allocate
                  design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pod Scheduling</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>NP-hard bin packing problem. Must consider CPU, memory, GPU, affinity rules, anti-affinity, taints, tolerations, and topology constraints. Must schedule 300K+ pods across 10K nodes in sub-second latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster Networking</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Every pod needs a unique IP. Pods on different nodes must communicate without NAT. Overlay networks, network policies, and service load balancing add layers of complexity. Must handle millions of network flows.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Cluster state (all pod specs, node statuses, configs) must be strongly consistent and highly available. A single source of truth for 300K+ objects, accessed by hundreds of controllers concurrently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Orchestration</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Containers are ephemeral, but many workloads need persistent data. Must abstract diverse storage backends (NFS, EBS, Ceph) behind a uniform interface. Volume lifecycle must be tied to pod lifecycle correctly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Authentication and RBAC</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Standard certificate-based auth with role-based access control. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Scheduling and networking are the two hardest problems. Together
                  they deserve 60% of your design time. These are where interviewers will probe deepest.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10,000+ nodes, 300,000+ pods</strong> — The control plane must track the state of
                    every pod, node, service, and config map. At 300K objects averaging 5KB each, that is 1.5GB
                    of state. This must be strongly consistent and replicated. Only a distributed consensus
                    store like <TechTooltip techId="etcd">etcd</TechTooltip> fits.
                  </li>
                  <li>
                    <strong>Sub-second scheduling latency</strong> — When a user deploys a new pod, it must be
                    assigned to a node within milliseconds. The scheduler must evaluate 10,000 nodes against
                    dozens of constraints. Brute-force evaluation of all nodes is O(N x C) where N is nodes
                    and C is constraints. At 10K nodes, we need algorithmic optimization.
                  </li>
                  <li>
                    <strong>Millions of network flows</strong> — 300K pods communicating via services means
                    millions of concurrent TCP connections. Traditional iptables-based routing creates O(N)
                    rule chains. At 10K services, iptables evaluation becomes a bottleneck. We need IPVS or
                    eBPF-based solutions.
                  </li>
                  <li>
                    <strong>99.99% control plane availability</strong> — At most 52 minutes of downtime per year.
                    Every control plane component must be replicated. The API server must handle 1,000+ QPS
                    from controllers, kubelets, and user requests simultaneously.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use etcd
                    instead of a relational database not because etcd is trendy, but because we need a
                    distributed key-value store with strong consistency, watch semantics, and lease-based
                    liveness detection. PostgreSQL could store the data, but it lacks native watch support
                    (controllers need to react to state changes in real-time) and lease primitives.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we reason about the overall architecture pattern:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized Monolith</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>A single binary managing 10K nodes is a single point of failure. It cannot scale scheduling, networking, and storage independently. A bug in the scheduler could crash the entire control plane.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peer-to-Peer</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Decentralized consensus across 10K nodes would have unacceptable latency. Gossip protocols cannot provide the strong consistency needed for scheduling decisions. Two schedulers might assign the same resources.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Control Plane / Data Plane Split</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>A small, replicated control plane (3-7 nodes) makes all decisions. Worker nodes (data plane) execute those decisions locally. This separates brain from muscle. The control plane uses consensus (Raft) for strong consistency. Worker nodes operate autonomously when the control plane is temporarily unreachable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The control plane / data plane split is not chosen arbitrarily.
                  It is the only architecture that provides strong consistency for scheduling decisions
                  (via a small consensus group) while scaling to thousands of worker nodes. The control plane
                  is the brain; worker nodes are the hands. The brain does not need 10,000 copies. It needs
                  3-7 highly available replicas that agree on the state of the world.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the control plane and data plane components. Identify the API server, scheduler, controller manager, etcd, and node agents. Show how they communicate.',
                    },
                    {
                      title: 'Deep-Dive the Scheduler',
                      desc: 'Zoom into the scheduling algorithm. Design the filtering and scoring pipeline, bin packing strategy, and affinity rules. This is where you prove algorithmic depth.',
                    },
                    {
                      title: 'Networking Model',
                      desc: 'Define how pods get IPs, how services are discovered, and how traffic is load-balanced. Overlay networks, DNS-based discovery, and kube-proxy alternatives.',
                    },
                    {
                      title: 'API Design and State Model',
                      desc: 'Define the declarative API objects (Pod, Deployment, Service) and how controllers reconcile desired state with actual state. This is the contract users build against.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can etcd handle 300K objects with watch streams? Can the scheduler process 1,000 pods/second? Numbers catch wishful thinking.',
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
                    Many candidates start listing Kubernetes components (kube-apiserver, kube-scheduler,
                    kube-controller-manager) without explaining why they exist. The interviewer does not want
                    a Kubernetes documentation recital. They want to see you derive each component from a
                    constraint. "We need a scheduler because..." is infinitely more valuable than "Kubernetes
                    has a scheduler."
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
                  Before diving into the design, let us define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Users declare desired state (container image, replicas, resource limits) and the platform ensures it</li>
                      <li>Automatic bin-packing of containers onto nodes based on resource requirements</li>
                      <li>Service discovery and internal DNS for container-to-container communication</li>
                      <li>Built-in load balancing across container replicas</li>
                      <li>Automated rollouts and rollbacks with zero-downtime deployments</li>
                      <li>Persistent storage orchestration with dynamic volume provisioning</li>
                      <li>Health checking (liveness, readiness, startup probes) with automatic restarts</li>
                      <li>Secret and configuration management injected into containers</li>
                      <li>Multi-tenancy with namespace isolation, resource quotas, and network policies</li>
                      <li>Horizontal and vertical auto-scaling based on metrics</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability for the control plane (99.99% uptime SLA)</li>
                      <li>Pod scheduling latency under 5 seconds (p99), target under 500ms (p50)</li>
                      <li>Support for 10,000+ nodes per cluster</li>
                      <li>Support for 300,000+ pods running concurrently</li>
                      <li>Network throughput of 10+ Gbps per node with microsecond overhead</li>
                      <li>etcd read/write latency under 10ms (p99)</li>
                      <li>Graceful degradation when control plane is unavailable (nodes continue running pods)</li>
                      <li>Extensible architecture (custom controllers, custom schedulers, CNI plugins)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Graceful degradation when control plane is unavailable"</strong> — This requirement
                    forces the architecture to be split into control plane and data plane. Worker nodes must
                    cache enough state locally to continue running existing pods even if they cannot reach the
                    API server. The node agent (kubelet) must operate autonomously.
                    <br /><br />
                    <strong>"99.99% control plane availability"</strong> — This means at most 52 minutes of
                    downtime per year. The API server must be horizontally scalable and stateless (state lives
                    in etcd). etcd must run as a 3-5 node Raft cluster. Every control plane component must
                    support leader election for active-passive HA.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on core orchestration: scheduling, networking, storage, health
                    checking, and multi-tenancy. We will not cover advanced topics like federation (multi-cluster
                    management), serverless runtimes, or GPU scheduling in full detail, but will note where
                    they fit into the architecture.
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
                  Back-of-the-envelope calculations are <strong>the mechanism by which we eliminate technology
                  options</strong>. Each number below directly disqualifies certain approaches and forces
                  specific technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Cluster Nodes</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">300K+</div>
                    <div className="estimation-card__label">Running Pods</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5K+</div>
                    <div className="estimation-card__label">Services</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;500ms</div>
                    <div className="estimation-card__label">Scheduling p50</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Server QPS</td>
                        <td>10K kubelets x 1 heartbeat/10s + controllers + users</td>
                        <td><code>~3,000-5,000</code></td>
                        <td>Multiple API server replicas behind a load balancer. Single instance handles ~1,500 QPS.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>etcd Object Count</td>
                        <td>300K pods + 10K nodes + 5K services + 50K configmaps + 20K secrets</td>
                        <td><code>~400K objects</code></td>
                        <td>etcd database size of approximately 2-4GB. Fits in memory. Must compact and defragment regularly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>etcd Write QPS</td>
                        <td>Pod status updates + node heartbeats + controller reconciliation</td>
                        <td><code>~10,000-15,000</code></td>
                        <td>etcd Raft consensus requires disk fsync per write. NVMe SSDs essential. Sequential write throughput is the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Watch Streams</td>
                        <td>10K kubelets + 50 controllers + 100 user watchers</td>
                        <td><code>~10,150</code></td>
                        <td>Each watch is a long-lived gRPC stream. API server must handle 10K+ concurrent streams. Memory for watch caches becomes significant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pod Scheduling Rate</td>
                        <td>Peak: 1,000+ pods/second during deployment rollouts</td>
                        <td><code>~1,000/s peak</code></td>
                        <td>Scheduler must evaluate 10K nodes per pod. At 1,000 pods/s, that is 10M node evaluations/second. Cannot brute-force; need filtering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Rules</td>
                        <td>5K services x avg 3 endpoints each</td>
                        <td><code>~15K iptables rules</code></td>
                        <td>iptables rule evaluation is O(N). At 15K rules, every packet traverses 15K rules. IPVS with O(1) hashing is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster Network Bandwidth</td>
                        <td>10K nodes x 10 Gbps per node</td>
                        <td><code>~100 Tbps aggregate</code></td>
                        <td>Overlay network encapsulation adds 50-byte overhead per packet. At high throughput, VXLAN overhead becomes measurable. Consider direct routing.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: etcd Is the Bottleneck</strong>
                    At scale, etcd becomes the single most critical bottleneck. Every state change flows through
                    etcd. Its write throughput (limited by Raft consensus and disk fsync) caps the entire
                    system's throughput. Google's Borg uses a Paxos-replicated store (Chubby) for the same
                    reason. The design of the entire platform must minimize unnecessary writes to etcd.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ WHY THIS ARCHITECTURE ============ */}
          <section id="why-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Why This Architecture: Deriving Each Component
                </h2>
                <p>
                  Every component in the architecture exists because a specific constraint demands it.
                  Here we trace the logical chain from problem to solution.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why etcd (Distributed Key-Value Store)?',
                      desc: 'Constraint: 400K objects of cluster state must be strongly consistent, replicated, and support real-time change notifications (watches). PostgreSQL stores data but lacks native watch semantics — controllers would need to poll, adding latency and load. etcd provides linearizable reads, watch streams (push-based change notifications), lease-based TTLs (for node liveness detection), and transactions (compare-and-swap for leader election). It uses Raft consensus across 3-5 nodes for fault tolerance. The trade-off: etcd is limited to ~8GB database size and ~15K writes/s. But our state fits in 2-4GB, so this is acceptable.',
                    },
                    {
                      title: 'Why a Centralized API Server?',
                      desc: 'Constraint: Every component (scheduler, controllers, kubelets, users) needs to read and write cluster state. If each component accessed etcd directly, we would have 10K+ clients hitting etcd, exceeding its connection limits. The API server acts as a gateway: it validates requests, enforces RBAC, serializes objects, and multiplexes etcd access. It also maintains an in-memory watch cache, serving most read requests without hitting etcd at all. Multiple API server replicas run behind a load balancer for horizontal scaling.',
                    },
                    {
                      title: 'Why a Separate Scheduler?',
                      desc: 'Constraint: Scheduling is computationally expensive (evaluating 10K nodes against dozens of constraints per pod) and must not block other control plane operations. If scheduling were embedded in the API server, a burst of 1,000 pod creations would block all API requests. By separating the scheduler into its own process, it runs asynchronously: it watches for unscheduled pods, makes placement decisions, and writes the binding back to the API server. Multiple scheduler instances can run for different workload classes.',
                    },
                    {
                      title: 'Why Controller Manager (Control Loops)?',
                      desc: 'Constraint: The platform must reconcile desired state with actual state for dozens of different resource types (Deployments, ReplicaSets, DaemonSets, Jobs, etc.). Each reconciliation loop has different logic. Embedding all of them in one monolith would create a deployment bottleneck. Instead, each controller is a single-purpose control loop: the ReplicaSet controller ensures the right number of pods exist; the Node controller detects failed nodes; the Endpoint controller updates service endpoints. They all watch the API server for changes and take corrective action.',
                    },
                    {
                      title: 'Why Node Agents (Kubelet)?',
                      desc: 'Constraint: The control plane cannot directly manage containers on 10K nodes — it would need SSH access and would be a single point of failure. Instead, each node runs an agent (kubelet) that receives pod specifications from the API server, manages the container runtime locally, reports node status via heartbeats, and executes health checks. The agent pattern decouples the control plane from the data plane. If the control plane goes down, kubelets continue running existing pods.',
                    },
                    {
                      title: 'Why Overlay Networks?',
                      desc: 'Constraint: Every pod needs a unique IP address, and pods on different nodes must communicate without NAT. Physical network routers do not know about pod IPs. An overlay network (VXLAN, Geneve, WireGuard) encapsulates pod-to-pod traffic in node-to-node packets. The physical network sees node IPs; the overlay provides virtual connectivity between pods. The trade-off: encapsulation adds ~50 bytes of overhead per packet and ~5% CPU overhead. For high-performance workloads, direct routing (BGP peering with physical routers) eliminates this overhead.',
                    },
                    {
                      title: 'Why a Service Mesh?',
                      desc: 'Constraint: Microservices need mutual TLS, retries, circuit breaking, and observability without modifying application code. Implementing this in every application is error-prone and language-dependent. A service mesh like Istio injects a sidecar proxy (Envoy) alongside each pod. The proxy handles mTLS, load balancing, retries, and telemetry transparently. The trade-off: each sidecar consumes ~50MB RAM and adds ~1ms latency per hop. At 300K pods, that is 15TB of additional RAM cluster-wide. Service mesh is optional and should only be deployed when the observability and security benefits justify the cost.',
                    },
                    {
                      title: 'Why Prometheus for Monitoring?',
                      desc: 'Constraint: The platform must expose metrics for 10K nodes and 300K pods. Traditional push-based monitoring (agents push to a central server) would overwhelm the collection endpoint. Prometheus uses a pull model: it scrapes metrics endpoints on a schedule. This is naturally rate-limited and resilient to burst failures. Prometheus also provides a powerful query language (PromQL) for alerting rules. The trade-off: pull-based monitoring has a scrape interval (15-30 seconds) so it is not truly real-time. For sub-second alerting, event-based systems complement Prometheus.',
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
                    <strong>The Derivation Principle</strong>
                    Notice that we did not start with "let us use etcd" or "let us add a service mesh." We
                    started with constraints (consistency, scale, isolation) and derived the technology choices.
                    This is the difference between a junior engineer who lists components and a senior engineer
                    who justifies them. In an interview, the justification IS the answer.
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
                  Now that we have justified every component, let us see how they connect. The system
                  follows a <strong>control plane / data plane architecture</strong> where a small group of
                  replicated control plane nodes make decisions and a large fleet of worker nodes execute them.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                  <svg viewBox="0 0 900 680" style={{ width: '100%', height: 'auto' }}>
                    {/* Background grid */}
                    <defs>
                      <linearGradient id="controlPlaneGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.08" />
                      </linearGradient>
                      <linearGradient id="dataPlaneGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.12" />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.06" />
                      </linearGradient>
                      <linearGradient id="arrowGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#818cf8" />
                      </linearGradient>
                      <marker id="arrowHead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6 Z" fill="#60a5fa" />
                      </marker>
                    </defs>

                    {/* User/CLI Layer */}
                    <rect x="340" y="10" width="220" height="40" rx="8" fill="rgba(251, 191, 36, 0.15)" stroke="#fbbf24" strokeWidth="1.5" />
                    <text x="450" y="35" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="600">Users / CLI / CI-CD Pipelines</text>

                    {/* Arrow: Users -> API Server */}
                    <line x1="450" y1="50" x2="450" y2="90" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowHead)" />

                    {/* Control Plane Region */}
                    <rect x="40" y="90" width="820" height="230" rx="12" fill="url(#controlPlaneGrad)" stroke="#6366f1" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="60" y="112" fill="#a78bfa" fontSize="11" fontWeight="700" letterSpacing="1">CONTROL PLANE</text>

                    {/* API Server */}
                    <rect x="310" y="120" width="280" height="50" rx="8" fill="rgba(99, 102, 241, 0.25)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="450" y="150" textAnchor="middle" fill="#e0e7ff" fontSize="14" fontWeight="700">API Server (REST / gRPC)</text>

                    {/* etcd */}
                    <rect x="680" y="120" width="150" height="50" rx="8" fill="rgba(234, 179, 8, 0.2)" stroke="#eab308" strokeWidth="1.5" />
                    <text x="755" y="150" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">etcd (Raft)</text>

                    {/* Arrow: API Server -> etcd */}
                    <line x1="590" y1="145" x2="680" y2="145" stroke="#eab308" strokeWidth="1.5" markerEnd="url(#arrowHead)" />
                    <text x="635" y="138" textAnchor="middle" fill="#eab308" fontSize="9" fontWeight="500">read/write</text>

                    {/* Scheduler */}
                    <rect x="80" y="200" width="200" height="45" rx="8" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="180" y="228" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="600">Scheduler (Bin Packing)</text>

                    {/* Controller Manager */}
                    <rect x="320" y="200" width="260" height="45" rx="8" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="450" y="228" textAnchor="middle" fill="#bfdbfe" fontSize="12" fontWeight="600">Controller Manager (Reconcilers)</text>

                    {/* Cloud Controller */}
                    <rect x="620" y="200" width="210" height="45" rx="8" fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="725" y="228" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="600">Cloud Controller Manager</text>

                    {/* Arrows from components to API Server */}
                    <line x1="180" y1="200" x2="370" y2="170" stroke="#10b981" strokeWidth="1" markerEnd="url(#arrowHead)" />
                    <line x1="450" y1="200" x2="450" y2="170" stroke="#3b82f6" strokeWidth="1" markerEnd="url(#arrowHead)" />
                    <line x1="725" y1="200" x2="530" y2="170" stroke="#a855f7" strokeWidth="1" markerEnd="url(#arrowHead)" />

                    {/* Monitoring / Service Mesh labels */}
                    <rect x="80" y="265" width="160" height="38" rx="6" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="1" />
                    <text x="160" y="289" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="600">Prometheus + Grafana</text>

                    <rect x="270" y="265" width="160" height="38" rx="6" fill="rgba(14, 165, 233, 0.15)" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="350" y="289" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="600">Service Mesh (Istio)</text>

                    <rect x="460" y="265" width="160" height="38" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="540" y="289" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">DNS (CoreDNS)</text>

                    {/* Data Plane Region */}
                    <rect x="40" y="340" width="820" height="320" rx="12" fill="url(#dataPlaneGrad)" stroke="#10b981" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="60" y="362" fill="#6ee7b7" fontSize="11" fontWeight="700" letterSpacing="1">DATA PLANE (WORKER NODES)</text>

                    {/* Arrow: Control Plane -> Data Plane */}
                    <line x1="450" y1="320" x2="450" y2="340" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowHead)" />

                    {/* Node 1 */}
                    <rect x="60" y="380" width="240" height="260" rx="10" fill="rgba(30, 41, 59, 0.8)" stroke="#475569" strokeWidth="1" />
                    <text x="180" y="402" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">NODE 1</text>

                    {/* Kubelet */}
                    <rect x="80" y="415" width="200" height="35" rx="6" fill="rgba(99, 102, 241, 0.2)" stroke="#818cf8" strokeWidth="1" />
                    <text x="180" y="437" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">Kubelet (Node Agent)</text>

                    {/* Container Runtime */}
                    <rect x="80" y="460" width="200" height="35" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="180" y="482" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="600">Container Runtime (containerd)</text>

                    {/* Kube-proxy */}
                    <rect x="80" y="505" width="200" height="30" rx="6" fill="rgba(14, 165, 233, 0.15)" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="180" y="524" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="600">kube-proxy (IPVS)</text>

                    {/* Pods in Node 1 */}
                    <rect x="85" y="548" width="88" height="40" rx="6" fill="rgba(251, 191, 36, 0.2)" stroke="#fbbf24" strokeWidth="1" />
                    <text x="129" y="563" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="600">Pod A</text>
                    <text x="129" y="578" textAnchor="middle" fill="#fbbf24" fontSize="8">app:web</text>

                    <rect x="185" y="548" width="88" height="40" rx="6" fill="rgba(251, 191, 36, 0.2)" stroke="#fbbf24" strokeWidth="1" />
                    <text x="229" y="563" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="600">Pod B</text>
                    <text x="229" y="578" textAnchor="middle" fill="#fbbf24" fontSize="8">app:api</text>

                    {/* Envoy Sidecar labels */}
                    <rect x="85" y="595" width="88" height="20" rx="4" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="0.5" />
                    <text x="129" y="609" textAnchor="middle" fill="#f9a8d4" fontSize="8">Envoy Sidecar</text>

                    <rect x="185" y="595" width="88" height="20" rx="4" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="0.5" />
                    <text x="229" y="609" textAnchor="middle" fill="#f9a8d4" fontSize="8">Envoy Sidecar</text>

                    {/* Node 2 */}
                    <rect x="330" y="380" width="240" height="260" rx="10" fill="rgba(30, 41, 59, 0.8)" stroke="#475569" strokeWidth="1" />
                    <text x="450" y="402" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">NODE 2</text>

                    <rect x="350" y="415" width="200" height="35" rx="6" fill="rgba(99, 102, 241, 0.2)" stroke="#818cf8" strokeWidth="1" />
                    <text x="450" y="437" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">Kubelet (Node Agent)</text>

                    <rect x="350" y="460" width="200" height="35" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="450" y="482" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="600">Container Runtime (containerd)</text>

                    <rect x="350" y="505" width="200" height="30" rx="6" fill="rgba(14, 165, 233, 0.15)" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="450" y="524" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="600">kube-proxy (IPVS)</text>

                    <rect x="355" y="548" width="88" height="40" rx="6" fill="rgba(251, 191, 36, 0.2)" stroke="#fbbf24" strokeWidth="1" />
                    <text x="399" y="563" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="600">Pod C</text>
                    <text x="399" y="578" textAnchor="middle" fill="#fbbf24" fontSize="8">app:db</text>

                    <rect x="455" y="548" width="88" height="40" rx="6" fill="rgba(251, 191, 36, 0.2)" stroke="#fbbf24" strokeWidth="1" />
                    <text x="499" y="563" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="600">Pod D</text>
                    <text x="499" y="578" textAnchor="middle" fill="#fbbf24" fontSize="8">app:cache</text>

                    <rect x="355" y="595" width="88" height="20" rx="4" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="0.5" />
                    <text x="399" y="609" textAnchor="middle" fill="#f9a8d4" fontSize="8">Envoy Sidecar</text>

                    <rect x="455" y="595" width="88" height="20" rx="4" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="0.5" />
                    <text x="499" y="609" textAnchor="middle" fill="#f9a8d4" fontSize="8">Envoy Sidecar</text>

                    {/* Node N */}
                    <rect x="600" y="380" width="240" height="260" rx="10" fill="rgba(30, 41, 59, 0.8)" stroke="#475569" strokeWidth="1" />
                    <text x="720" y="402" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">NODE N (... up to 10K+)</text>

                    <rect x="620" y="415" width="200" height="35" rx="6" fill="rgba(99, 102, 241, 0.2)" stroke="#818cf8" strokeWidth="1" />
                    <text x="720" y="437" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">Kubelet (Node Agent)</text>

                    <rect x="620" y="460" width="200" height="35" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="720" y="482" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="600">Container Runtime (containerd)</text>

                    <rect x="620" y="505" width="200" height="30" rx="6" fill="rgba(14, 165, 233, 0.15)" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="720" y="524" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="600">kube-proxy (IPVS)</text>

                    <rect x="625" y="548" width="88" height="40" rx="6" fill="rgba(251, 191, 36, 0.2)" stroke="#fbbf24" strokeWidth="1" />
                    <text x="669" y="563" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="600">Pod E</text>
                    <text x="669" y="578" textAnchor="middle" fill="#fbbf24" fontSize="8">app:ml</text>

                    <rect x="725" y="548" width="88" height="40" rx="6" fill="rgba(251, 191, 36, 0.2)" stroke="#fbbf24" strokeWidth="1" />
                    <text x="769" y="563" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="600">Pod F</text>
                    <text x="769" y="578" textAnchor="middle" fill="#fbbf24" fontSize="8">app:worker</text>

                    <rect x="625" y="595" width="88" height="20" rx="4" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="0.5" />
                    <text x="669" y="609" textAnchor="middle" fill="#f9a8d4" fontSize="8">Envoy Sidecar</text>

                    <rect x="725" y="595" width="88" height="20" rx="4" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="0.5" />
                    <text x="769" y="609" textAnchor="middle" fill="#f9a8d4" fontSize="8">Envoy Sidecar</text>

                    {/* Overlay Network line */}
                    <line x1="300" y1="640" x2="600" y2="640" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4,3" />
                    <text x="450" y="656" textAnchor="middle" fill="#06b6d4" fontSize="10" fontWeight="600">Overlay Network (VXLAN / Geneve / WireGuard)</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'User Interface Layer',
                      desc: 'CLI (kubectl), web dashboards, and CI/CD pipelines communicate with the API server via REST or gRPC. All requests are authenticated (mTLS client certificates or bearer tokens) and authorized (RBAC policies). Why a single API endpoint? Because a unified API is the contract that all tooling builds against. If the scheduler and controllers had separate APIs, every tool would need to know about multiple endpoints.',
                    },
                    {
                      title: 'Control Plane (Brain)',
                      desc: 'Three to seven replicated nodes running the API server, scheduler, controller manager, and etcd. The API server is stateless and horizontally scalable. The scheduler and controller manager use leader election — only one instance is active; others are hot standbys. etcd uses Raft consensus for strong consistency. Why 3-7 nodes? Raft requires a majority quorum. With 3 nodes, you tolerate 1 failure. With 5 nodes, you tolerate 2 failures. Beyond 7, the consensus overhead outweighs the additional fault tolerance.',
                    },
                    {
                      title: 'Infrastructure Services',
                      desc: 'Cross-cutting concerns that span the entire cluster: CoreDNS for service discovery (translating service names to cluster IPs), Prometheus and Grafana for monitoring and alerting, and optionally Istio service mesh for mTLS and traffic management. These run as pods on the cluster itself (self-hosted), demonstrating the platform\'s ability to manage its own infrastructure.',
                    },
                    {
                      title: 'Data Plane (Worker Nodes)',
                      desc: 'Each of the 10K+ worker nodes runs three components: a kubelet (node agent that manages pod lifecycle), a container runtime (containerd or CRI-O that actually runs containers), and kube-proxy (networking rules for service load balancing). Pods are the atomic deployment unit — one or more containers sharing a network namespace and storage volumes. Each pod gets a unique IP address from the overlay network.',
                    },
                    {
                      title: 'Network Fabric',
                      desc: 'An overlay network (VXLAN, Geneve, or WireGuard) provides pod-to-pod connectivity across nodes. Every pod can reach every other pod by IP address without NAT. The CNI (Container Network Interface) plugin is responsible for assigning IPs and configuring routes. This abstraction allows swapping network implementations without changing the platform.',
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

          {/* ============ CONTROL PLANE ARCHITECTURE ============ */}
          <section id="control-plane">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Control Plane Architecture
                </h2>
                <p>
                  The control plane is the brain of the orchestration platform. It stores all cluster state,
                  makes scheduling decisions, and runs reconciliation loops. Understanding the control plane
                  deeply is critical because <strong>every failure mode in the platform traces back to a
                  control plane component</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  etcd: The Source of Truth
                </h3>
                <p>
                  <TechTooltip techId="etcd">etcd</TechTooltip> is a distributed key-value store that uses
                  the Raft consensus algorithm to replicate data across 3-5 nodes. It is the single source of
                  truth for all cluster state. Every object in the platform (pods, services, deployments, secrets)
                  is serialized as a protobuf and stored as a key-value pair in etcd.
                </p>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>etcd Feature</th>
                        <th>How the Platform Uses It</th>
                        <th>Why This Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Linearizable Reads</td>
                        <td>Scheduler reads node resources before making placement decisions</td>
                        <td>Without linearizability, two schedulers might read stale resource data and double-book a node, causing OOM kills.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Watch Streams</td>
                        <td>Controllers watch for resource changes (e.g., "notify me when a pod is deleted")</td>
                        <td>Without watches, controllers would poll etcd every second. At 50 controllers x 1 QPS = 50 QPS of wasted reads. Watches are push-based and near-instant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lease-based TTLs</td>
                        <td>Node heartbeats are stored as leases. If a node stops renewing its lease, etcd auto-deletes it.</td>
                        <td>Node failure detection without a separate heartbeat service. etcd handles liveness inherently. Default lease TTL is 40 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transactions (CAS)</td>
                        <td>Leader election for scheduler and controller manager uses compare-and-swap on a lock key.</td>
                        <td>Prevents split-brain: only one scheduler can win the lock and make scheduling decisions. Others are standby.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compaction</td>
                        <td>Old revisions of keys are periodically compacted to reclaim space.</td>
                        <td>Without compaction, etcd database grows unbounded. At 15K writes/s, revision history would consume GBs per hour.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>etcd Performance Tuning</strong>
                    <br />
                    etcd performance is dominated by disk I/O. Each Raft commit requires an fsync to WAL (Write-Ahead Log).
                    On spinning disks, fsync takes 10-20ms, limiting throughput to 50-100 writes/s. On NVMe SSDs, fsync
                    takes 0.1-0.5ms, enabling 10,000-15,000 writes/s. This is why <strong>NVMe SSDs are mandatory</strong>{' '}
                    for production etcd clusters. The difference between HDD and NVMe is the difference between a cluster
                    that handles 100 nodes and one that handles 10,000.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  API Server: The Gateway
                </h3>
                <p>
                  The API server is the only component that communicates directly with etcd. All other
                  components (scheduler, controllers, kubelets) interact with the cluster state through the
                  API server. This design provides several critical benefits:
                </p>
                <ul className="inline-list">
                  <li><strong>Admission control:</strong> Every write request passes through a chain of admission controllers that validate and mutate objects. For example, a ResourceQuota admission controller rejects pod creations that would exceed namespace limits.</li>
                  <li><strong>Authentication and authorization:</strong> The API server verifies client identity (certificates, tokens) and checks RBAC policies before allowing any operation.</li>
                  <li><strong>Watch cache:</strong> The API server maintains an in-memory cache of recent changes. Most watch requests are served from this cache, not from etcd. This reduces etcd load by 90%+.</li>
                  <li><strong>API versioning:</strong> Objects can be stored in one version but served in another. The API server handles conversion, enabling backward-compatible API evolution.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Controller Manager: The Reconciliation Engine
                </h3>
                <p>
                  The controller manager runs dozens of independent control loops, each responsible for
                  reconciling one type of resource. The reconciliation pattern is the heart of the platform:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Generic reconciliation loop (runs for each controller)
func reconcile(desired_state, actual_state):
    diff = compute_diff(desired_state, actual_state)

    if diff.has_missing_resources:
        create(diff.missing)       // e.g., create pods to reach desired replica count

    if diff.has_extra_resources:
        delete(diff.extra)         // e.g., delete excess pods during scale-down

    if diff.has_outdated_resources:
        update(diff.outdated)      // e.g., rolling update to new container image

    // Re-enqueue after interval to handle transient failures
    requeue_after(30 * seconds)`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Controller</th>
                        <th>Watches</th>
                        <th>Reconciles</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ReplicaSet Controller</td>
                        <td>ReplicaSet objects, Pod objects</td>
                        <td>Ensures the correct number of pod replicas are running. Creates or deletes pods to match the desired count.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment Controller</td>
                        <td>Deployment objects, ReplicaSet objects</td>
                        <td>Manages rolling updates by creating new ReplicaSets and scaling down old ones. Handles rollback on failure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node Controller</td>
                        <td>Node heartbeats (leases)</td>
                        <td>Detects node failures when heartbeats stop. Marks nodes as NotReady. After grace period, evicts all pods from failed node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Endpoint Controller</td>
                        <td>Service objects, Pod objects</td>
                        <td>Maintains the list of healthy pod IPs behind each service. Updates when pods are created, deleted, or fail health checks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Namespace Controller</td>
                        <td>Namespace objects</td>
                        <td>When a namespace is deleted, cascades deletion to all resources within it (pods, services, configmaps, etc.).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Level-Triggered vs. Edge-Triggered</strong>
                    <br />
                    Controllers use a <strong>level-triggered</strong> reconciliation model: they compare the
                    full desired state to the full actual state on every loop iteration. This is in contrast to
                    edge-triggered systems that react only to changes. The benefit: if a controller crashes and
                    restarts, it rebuilds the full picture from the API server and corrects any drift. No events
                    are missed. This makes the system self-healing even in the face of controller failures.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SCHEDULING ALGORITHM ============ */}
          <section id="scheduling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Scheduling Algorithm
                </h2>
                <p>
                  The scheduler is responsible for assigning unscheduled pods to nodes. This is a variant
                  of the <strong>bin packing problem</strong> (NP-hard in the general case), so we use
                  heuristics to find good-enough solutions in sub-second time. The algorithm runs in two
                  phases: <strong>filtering</strong> (eliminate infeasible nodes) and <strong>scoring</strong>{' '}
                  (rank feasible nodes).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Phase 1: Filtering (Predicates)
                </h3>
                <p>
                  Filtering eliminates nodes that cannot run the pod. Each filter is a hard constraint — if
                  any filter rejects a node, that node is excluded. Filters run in order of computational cost
                  (cheapest first) to short-circuit early.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Filter</th>
                        <th>What It Checks</th>
                        <th>Why It Exists</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NodeResourcesFit</td>
                        <td>Node has enough CPU, memory, and GPU for the pod's resource requests</td>
                        <td>Without this, pods would be scheduled on overcommitted nodes, causing OOM kills and CPU throttling. This is the most fundamental constraint.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NodeAffinity</td>
                        <td>Node labels match the pod's nodeAffinity rules (e.g., "must run on GPU nodes")</td>
                        <td>Different workloads need different hardware. ML training pods need GPU nodes; web servers need high-network nodes. Affinity ensures correct placement.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PodAntiAffinity</td>
                        <td>No conflicting pods are already running on the node (e.g., "do not co-locate two database replicas")</td>
                        <td>Anti-affinity prevents correlated failures. If both database replicas are on the same node and that node fails, you lose all replicas. Anti-affinity forces them onto different nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TaintToleration</td>
                        <td>Pod has tolerations that match the node's taints (e.g., node is tainted "gpu-only")</td>
                        <td>Taints reserve nodes for specific workloads. A node with expensive GPUs should not run a simple nginx pod. Only pods that explicitly tolerate the taint can be scheduled there.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>VolumeBinding</td>
                        <td>Required persistent volumes are available in the node's availability zone</td>
                        <td>Persistent volumes are zone-scoped. A pod requesting a volume in us-east-1a cannot be scheduled on a node in us-east-1b. The volume cannot cross zones.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TopologySpread</td>
                        <td>Pod placement satisfies topology spread constraints (e.g., "spread evenly across zones")</td>
                        <td>Ensures high availability. If all replicas are in one zone and that zone fails, the service goes down. Topology spread forces distribution across failure domains.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Phase 2: Scoring (Priorities)
                </h3>
                <p>
                  After filtering, the remaining feasible nodes are scored from 0-100 on each scoring function.
                  Scores are weighted and summed. The node with the highest total score wins.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scoring Function</th>
                        <th>Strategy</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LeastRequestedPriority</td>
                        <td>Prefers nodes with the most free resources (spreading)</td>
                        <td>Default strategy. Maximizes headroom for burst workloads. Best when you want even resource distribution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MostRequestedPriority</td>
                        <td>Prefers nodes with the least free resources (bin packing)</td>
                        <td>Cloud environments where you pay per node. Pack pods tightly to minimize the number of active nodes, then auto-scale down idle nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BalancedResourceAllocation</td>
                        <td>Prefers nodes where CPU and memory utilization are balanced</td>
                        <td>Prevents scenarios where a node has 90% CPU used but 10% memory used. Such imbalance wastes resources and limits schedulability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>InterPodAffinity</td>
                        <td>Scores higher if preferred co-located pods are on the same node</td>
                        <td>Co-locate a web server and its cache on the same node for lower network latency (localhost communication instead of overlay network hop).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ImageLocality</td>
                        <td>Scores higher if the node already has the container image cached</td>
                        <td>Pulling a 2GB container image takes 30+ seconds. If the node already has it, the pod starts in under 1 second. Significant for large ML images.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Scheduling Performance at Scale
                </h3>
                <p>
                  At 10,000 nodes, evaluating every node for every pod takes too long. The scheduler uses
                  several optimizations:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Percentage-based feasibility check:</strong> Once the scheduler finds enough feasible
                    nodes (default: max(100, 5% of cluster size) = 500 nodes at 10K), it stops filtering and
                    moves to scoring. This bounds scheduling latency regardless of cluster size.
                  </li>
                  <li>
                    <strong>Scheduling queue with priorities:</strong> Pods are enqueued with priority levels.
                    System-critical pods (DNS, monitoring) schedule before user workloads. Preemption evicts
                    lower-priority pods when higher-priority pods cannot be scheduled.
                  </li>
                  <li>
                    <strong>Informer cache:</strong> The scheduler maintains an in-memory snapshot of all node
                    states (from API server watches). It never queries the API server synchronously during
                    scheduling. This eliminates network round-trips from the hot path.
                  </li>
                  <li>
                    <strong>Parallelism:</strong> Multiple pods can be scored concurrently using goroutine pools.
                    The binding step (writing the scheduling decision to etcd) is serialized to prevent conflicts.
                  </li>
                </ul>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Scheduling Pipeline Pseudocode</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`func schedule(pod):
    // Phase 1: Filter
    feasible_nodes = []
    for node in cluster_snapshot.nodes:
        if all_filters_pass(pod, node):
            feasible_nodes.append(node)
        if len(feasible_nodes) >= percentageOfNodesToScore:
            break   // Early termination optimization

    if len(feasible_nodes) == 0:
        mark_pod_unschedulable(pod)
        try_preemption(pod)    // Evict lower-priority pods
        return

    // Phase 2: Score
    scores = {}
    for node in feasible_nodes:
        scores[node] = weighted_sum([
            w1 * least_requested_score(pod, node),
            w2 * balanced_resource_score(pod, node),
            w3 * image_locality_score(pod, node),
            w4 * inter_pod_affinity_score(pod, node),
        ])

    best_node = max(scores, key=scores.get)

    // Phase 3: Bind
    api_server.bind(pod, best_node)  // Writes to etcd`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Resource Requests vs. Limits</strong>
                    <br />
                    The scheduler uses <strong>resource requests</strong> (guaranteed minimum) for placement
                    decisions, not limits (maximum allowed). A pod requesting 1 CPU and limiting to 4 CPUs is
                    guaranteed 1 CPU on the node but can burst to 4 if resources are available. This enables
                    overcommitment: a 32-CPU node can host 40 pods each requesting 1 CPU, knowing they will not
                    all burst simultaneously. The risk: if they do all burst, the kernel's CFS (Completely Fair
                    Scheduler) throttles them. This trade-off increases cluster utilization from ~30% to ~60-80%.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SERVICE DISCOVERY & NETWORKING ============ */}
          <section id="service-discovery">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Service Discovery and Networking
                </h2>
                <p>
                  Networking is the second hardest problem in container orchestration. The fundamental
                  requirement: <strong>every pod gets a unique IP, and any pod can communicate with any other
                  pod without NAT</strong>. This is called the "flat network" model, and it simplifies
                  application development enormously (no port mapping, no NAT traversal).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Overlay Networks
                </h3>
                <p>
                  Pods on different nodes need to communicate, but the physical network only knows about
                  node IPs. An overlay network creates a virtual Layer 2/3 network on top of the physical
                  network:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technology</th>
                        <th>Encapsulation</th>
                        <th>Overhead</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>VXLAN</td>
                        <td>UDP encapsulation with 50-byte header</td>
                        <td>~5-10% throughput reduction</td>
                        <td>Default for most environments. Works across any L3 network. No router configuration needed. Widely supported.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Direct Routing (BGP)</td>
                        <td>No encapsulation — pod CIDRs advertised via BGP</td>
                        <td>Near-zero</td>
                        <td>High-performance workloads where 5% overhead matters. Requires BGP-capable routers (ToR switches). Used in bare-metal and advanced cloud setups.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WireGuard</td>
                        <td>Encrypted tunnel (ChaCha20-Poly1305)</td>
                        <td>~3-5% with hardware offload</td>
                        <td>When pod-to-pod encryption is required (multi-tenant or compliance scenarios). Modern CPUs handle WireGuard encryption with minimal overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>eBPF (Cilium)</td>
                        <td>Programmable in-kernel networking</td>
                        <td>Lower than iptables</td>
                        <td>Replaces kube-proxy entirely. O(1) service routing (hash table lookup instead of iptables chain traversal). Best performance at scale.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Service Discovery via DNS
                </h3>
                <p>
                  Pods are ephemeral — they get new IPs when recreated. Applications cannot hardcode pod
                  IPs. The platform solves this with <strong>Services</strong>: a stable virtual IP (ClusterIP)
                  that load-balances to the set of healthy pods matching a label selector. DNS maps service
                  names to ClusterIPs.
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">DNS Resolution Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Pod A wants to talk to the "user-service" in namespace "production"
# DNS query: user-service.production.svc.cluster.local

# CoreDNS resolves this to the Service's ClusterIP:
# user-service.production.svc.cluster.local -> 10.96.45.12

# kube-proxy (IPVS) on the node routes 10.96.45.12 to a healthy pod:
# 10.96.45.12 -> 10.244.3.7:8080 (Pod running user-service)

# Full DNS hierarchy:
# <service>.<namespace>.svc.<cluster-domain>
# user-service.production.svc.cluster.local`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Load Balancing: kube-proxy and Beyond
                </h3>
                <p>
                  kube-proxy runs on every node and maintains network rules that route traffic from
                  Service ClusterIPs to pod endpoints. At scale, the choice of implementation matters greatly:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Implementation</th>
                        <th>Mechanism</th>
                        <th>Complexity</th>
                        <th>Performance at 5K+ Services</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>iptables</td>
                        <td>Linux netfilter rules, one chain per service</td>
                        <td>O(N) per packet</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Slow. 15K+ rules mean every packet traverses a long chain. Rule updates take seconds and lock the table.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IPVS</td>
                        <td>Linux kernel Layer-4 load balancer with hash table</td>
                        <td>O(1) per packet</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Fast. Hash-based lookup regardless of service count. Supports weighted round-robin, least-connections.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>eBPF (Cilium)</td>
                        <td>BPF programs attached to network hooks in kernel</td>
                        <td>O(1) per packet</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Fastest. Bypasses netfilter entirely. Programmable: can implement custom load balancing, observability, and security in-kernel.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: Network Performance</strong>
                    <br />
                    When discussing networking at scale, mention the iptables-to-IPVS transition. At 5,000+
                    services, iptables rule updates alone take 5+ seconds, during which new connections may
                    be dropped. IPVS reduces this to milliseconds. Mentioning this shows you understand
                    production-scale networking, not just textbook concepts.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Ingress and External Traffic
                </h3>
                <p>
                  ClusterIPs are internal-only. External traffic enters through Ingress controllers:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong><TechTooltip techId="nginx">NGINX</TechTooltip> Ingress Controller:</strong>{' '}
                    Runs as a pod, watches Ingress resources, and configures NGINX to route HTTP/HTTPS
                    traffic to the correct services based on hostname and path rules. Handles TLS termination,
                    rate limiting, and request routing.
                  </li>
                  <li>
                    <strong><TechTooltip techId="envoy">Envoy</TechTooltip>-based Ingress (Gateway API):</strong>{' '}
                    More expressive routing rules, traffic splitting for canary deployments, header-based
                    routing, and gRPC support. The emerging standard replacing traditional Ingress resources.
                  </li>
                  <li>
                    <strong>Cloud Load Balancer integration:</strong> On cloud providers, LoadBalancer-type
                    Services automatically provision external load balancers (ALB, NLB, GLB) that route
                    traffic to NodePort services on worker nodes.
                  </li>
                </ul>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STORAGE ORCHESTRATION ============ */}
          <section id="storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💾</span>
                  Storage Orchestration
                </h2>
                <p>
                  Containers are ephemeral by design — when a container restarts, its filesystem is reset.
                  But many workloads (databases, message queues, ML model checkpoints) need persistent
                  storage. The platform must abstract diverse storage backends behind a uniform interface.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Persistent Volume Architecture
                </h3>
                <p>
                  The storage model uses three abstractions to decouple storage provisioning from consumption:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Abstraction</th>
                        <th>Who Creates It</th>
                        <th>What It Represents</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>StorageClass</td>
                        <td>Cluster administrator</td>
                        <td>A class of storage (e.g., "fast-ssd", "cheap-hdd") with provisioner, parameters, and reclaim policy. Defines what types of storage are available.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PersistentVolumeClaim (PVC)</td>
                        <td>Application developer</td>
                        <td>A request for storage: "I need 100GB of fast-ssd storage with ReadWriteOnce access." The developer does not know or care which backend provides it.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PersistentVolume (PV)</td>
                        <td>Dynamic provisioner (CSI driver)</td>
                        <td>The actual storage resource: an EBS volume, NFS share, or Ceph RBD image. Created automatically when a PVC is filed. Bound 1:1 to a PVC.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Container Storage Interface (CSI)
                </h3>
                <p>
                  CSI is a standard API that allows any storage vendor to integrate with the platform via a
                  plugin. This is a critical design decision: rather than embedding storage-specific code into
                  the platform core, CSI externalizes it into pluggable drivers.
                </p>
                <ul className="inline-list">
                  <li><strong>CSI Controller:</strong> Runs as a deployment. Handles volume creation, deletion, expansion, and snapshot operations. Communicates with the storage backend API (e.g., AWS EBS API, Ceph API).</li>
                  <li><strong>CSI Node Plugin:</strong> Runs as a DaemonSet on every node. Handles mounting volumes into pods, formatting filesystems, and managing device attachments.</li>
                  <li><strong>Volume Lifecycle:</strong> Provision (create storage) ➜ Attach (connect to node) ➜ Mount (mount into pod) ➜ Unmount ➜ Detach ➜ Delete or Retain.</li>
                </ul>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Storage Backend</th>
                        <th>Access Mode</th>
                        <th>Use Case</th>
                        <th>Trade-offs</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cloud Block (EBS/PD)</td>
                        <td>ReadWriteOnce</td>
                        <td>Single-pod databases (PostgreSQL, MySQL)</td>
                        <td>Zone-locked. Cannot attach to nodes in different AZs. Fast (SSD), but single-writer only.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NFS / EFS</td>
                        <td>ReadWriteMany</td>
                        <td>Shared file systems (CMS media, ML training data)</td>
                        <td>Slower than block storage. Higher latency. But supports multi-writer, which block storage cannot.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ceph RBD</td>
                        <td>ReadWriteOnce / ReadWriteMany</td>
                        <td>On-premises distributed storage</td>
                        <td>Requires operating a Ceph cluster. High operational complexity. But provides both block and file semantics with replication.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="s3">S3</TechTooltip> (via CSI)</td>
                        <td>ReadWriteMany (FUSE mount)</td>
                        <td>Large datasets, ML training data, log archives</td>
                        <td>High throughput for sequential reads. Poor for random writes (object store, not filesystem). Use for read-heavy bulk data.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Storage and Scheduling Interaction</strong>
                    <br />
                    Storage constraints directly affect scheduling. A pod requesting an EBS volume in
                    us-east-1a can only be scheduled on nodes in us-east-1a. The scheduler's VolumeBinding
                    filter enforces this. With topology-aware volume provisioning (WaitForFirstConsumer), the
                    volume is not created until the pod is scheduled, allowing the scheduler to choose the best
                    node first and then provision storage in that zone. This prevents the "volume in wrong zone"
                    anti-pattern.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HEALTH CHECKING & SELF-HEALING ============ */}
          <section id="health-checking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🩺</span>
                  Health Checking and Self-Healing
                </h2>
                <p>
                  Self-healing is the ability of the platform to detect and recover from failures automatically,
                  without human intervention. This is achieved through a combination of probes (at the pod level)
                  and controllers (at the cluster level).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Pod-Level Health Probes
                </h3>
                <p>
                  The kubelet on each node executes three types of health probes for every container:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Probe Type</th>
                        <th>Purpose</th>
                        <th>Failure Action</th>
                        <th>Configuration Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Liveness Probe</td>
                        <td>Is the process alive and not deadlocked?</td>
                        <td>Container is killed and restarted by kubelet</td>
                        <td>HTTP GET /healthz every 10s, timeout 3s, 3 consecutive failures to trigger restart</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Readiness Probe</td>
                        <td>Is the process ready to serve traffic?</td>
                        <td>Pod is removed from Service endpoints (no traffic routed to it)</td>
                        <td>HTTP GET /ready every 5s. Fails during initialization, DB connection loss, or cache warming</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Startup Probe</td>
                        <td>Has the process finished starting up?</td>
                        <td>Liveness and readiness probes are not started until startup probe succeeds</td>
                        <td>HTTP GET /started with 300s timeout for slow-starting apps (JVM warmup, large model loading)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Health Probe Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`containers:
  - name: web-app
    image: myapp:v2.1.0
    ports:
      - containerPort: 8080
    livenessProbe:
      httpGet:
        path: /healthz
        port: 8080
      initialDelaySeconds: 15
      periodSeconds: 10
      failureThreshold: 3
    readinessProbe:
      httpGet:
        path: /ready
        port: 8080
      periodSeconds: 5
      failureThreshold: 2
    startupProbe:
      httpGet:
        path: /started
        port: 8080
      periodSeconds: 5
      failureThreshold: 60     # 60 x 5s = 300s max startup time`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Node-Level Failure Detection
                </h3>
                <p>
                  Nodes report their status to the API server via heartbeats (lease renewals in etcd). The
                  Node Controller detects failures and triggers recovery:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Heartbeat Stops (T+0s)',
                      desc: 'Node\'s kubelet stops renewing its lease in etcd (due to network partition, node crash, or kubelet crash). The API server\'s watch on leases fires.',
                    },
                    {
                      title: 'Node Marked Unknown (T+40s)',
                      desc: 'After the default node-monitor-grace-period (40 seconds), the Node Controller marks the node as "NotReady". This is a grace period to avoid false positives from transient network blips.',
                    },
                    {
                      title: 'Pod Eviction Timer Starts (T+40s)',
                      desc: 'The pod-eviction-timeout (default 5 minutes) begins. During this window, the platform waits — the node might recover. Pods continue running if the node is actually alive but network-partitioned.',
                    },
                    {
                      title: 'Pod Eviction (T+5m 40s)',
                      desc: 'If the node does not recover, all pods are evicted. The ReplicaSet controller detects that pod count has dropped below the desired count and creates replacement pods on healthy nodes. StatefulSet pods are recreated with the same identity and persistent volumes.',
                    },
                    {
                      title: 'Node Cleanup (T+variable)',
                      desc: 'Cloud Controller Manager terminates the underlying VM (if using cloud provider). The node object is eventually garbage collected. Resources are freed for new scheduling.',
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
                    <strong>PodDisruptionBudget (PDB): Controlled Disruption</strong>
                    <br />
                    Self-healing must not cause cascading failures. A PodDisruptionBudget declares the minimum
                    number of replicas that must remain available during voluntary disruptions (node drains,
                    upgrades). For example, a PDB of <code>minAvailable: 2</code> on a 3-replica service ensures
                    that at most 1 pod is evicted at a time. Without PDBs, draining a node could simultaneously
                    evict all replicas of a service, causing an outage during what should be a routine maintenance
                    operation.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-TENANCY & RESOURCE ISOLATION ============ */}
          <section id="multi-tenancy">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏢</span>
                  Multi-Tenancy and Resource Isolation
                </h2>
                <p>
                  In a shared cluster, multiple teams or applications must coexist without interfering with
                  each other. Multi-tenancy requires isolation across three dimensions: <strong>resource
                  limits</strong>, <strong>network boundaries</strong>, and <strong>access control</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Namespaces: Logical Isolation
                </h3>
                <p>
                  Namespaces partition the cluster into logical groups. Each team or environment gets a namespace.
                  Resources in different namespaces are invisible to each other by default (with proper RBAC).
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Namespace Hierarchy Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`cluster
├── namespace: team-payments
│   ├── deployment/payment-api (8 replicas)
│   ├── service/payment-api
│   ├── configmap/payment-config
│   └── secret/stripe-api-key
├── namespace: team-search
│   ├── deployment/search-api (12 replicas)
│   ├── statefulset/elasticsearch (3 replicas)
│   └── service/search-api
├── namespace: team-ml
│   ├── job/model-training-v42
│   ├── deployment/inference-server (20 replicas)
│   └── persistentvolumeclaim/training-data
└── namespace: kube-system  (platform components)
    ├── deployment/coredns
    ├── daemonset/kube-proxy
    └── deployment/metrics-server`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Resource Quotas: Preventing Resource Starvation
                </h3>
                <p>
                  Without quotas, one team could deploy 10,000 pods and consume all cluster resources, starving
                  other teams. ResourceQuotas set per-namespace limits:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Quota Type</th>
                        <th>Example Limit</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU Requests</td>
                        <td>100 cores per namespace</td>
                        <td>Prevents a single team from reserving all cluster CPU. Forces teams to right-size their requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Requests</td>
                        <td>256 GB per namespace</td>
                        <td>Memory is non-compressible. Overcommitting memory causes OOM kills (unlike CPU which just throttles). Quotas prevent cluster-wide OOM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pod Count</td>
                        <td>500 pods per namespace</td>
                        <td>Each pod consumes API server memory (watch cache), etcd storage, and network resources. Unbounded pod creation can overwhelm the control plane.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PVC Count and Storage</td>
                        <td>50 PVCs, 1 TB total</td>
                        <td>Persistent volumes have real cost (EBS charges per GB-month). Quotas prevent runaway storage provisioning.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  LimitRange: Per-Pod Defaults and Constraints
                </h3>
                <p>
                  While ResourceQuotas cap total namespace usage, LimitRange sets defaults and bounds for
                  individual pods. If a developer deploys a pod without specifying resource requests, the
                  LimitRange assigns defaults. If a pod requests 1,000 CPUs, the LimitRange rejects it.
                  This prevents both "forgot to set limits" and "accidentally requested entire cluster" scenarios.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Network Policies: Network-Level Isolation
                </h3>
                <p>
                  By default, any pod can communicate with any other pod in the cluster. Network Policies
                  restrict this by defining allow-lists:
                </p>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Network Policy Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Only allow traffic from frontend pods to backend pods
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: backend-allow-frontend-only
  namespace: team-payments
spec:
  podSelector:
    matchLabels:
      app: payment-api          # Apply to backend pods
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: payment-frontend  # Only from frontend pods
        - namespaceSelector:
            matchLabels:
              name: team-payments    # Only from same namespace
      ports:
        - port: 8080
          protocol: TCP`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Defense in Depth</strong>
                    <br />
                    Multi-tenancy isolation has three layers: (1) RBAC prevents unauthorized API access,
                    (2) ResourceQuotas prevent resource starvation, and (3) NetworkPolicies prevent unauthorized
                    network access. All three are needed. RBAC alone does not prevent a compromised pod from
                    attacking other pods over the network. NetworkPolicies alone do not prevent a team from
                    consuming all CPU. The layers are complementary, not redundant.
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
                  The API follows a <strong>declarative, resource-oriented</strong> design. Users submit
                  desired-state documents (YAML or JSON), and the platform continuously reconciles actual
                  state to match. The API is RESTful, versioned, and served via the API server over
                  <TechTooltip techId="grpc">gRPC</TechTooltip> (internal) and HTTPS (external).
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core API Resources
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Endpoint</th>
                        <th>Description</th>
                        <th>Design Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/namespaces/{'{'}<span style={{ color: '#94a3b8' }}>ns</span>{'}'}/pods</code></td>
                        <td>Create a pod</td>
                        <td>Pod spec is declarative. The API server validates, admits, persists to etcd, and the scheduler asynchronously assigns a node.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/namespaces/{'{'}<span style={{ color: '#94a3b8' }}>ns</span>{'}'}/pods</code></td>
                        <td>List pods in namespace</td>
                        <td>Supports label selectors (?labelSelector=app=web), field selectors, and watch (?watch=true) for real-time streaming.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/apis/apps/v1/namespaces/{'{'}<span style={{ color: '#94a3b8' }}>ns</span>{'}'}/deployments/{'{'}<span style={{ color: '#94a3b8' }}>name</span>{'}'}</code></td>
                        <td>Update a deployment</td>
                        <td>Uses optimistic concurrency (resourceVersion). If the object was modified since last read, the update is rejected with 409 Conflict. Client retries with fresh version.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#ef4444' }}>DELETE</code></td>
                        <td><code>/api/v1/namespaces/{'{'}<span style={{ color: '#94a3b8' }}>ns</span>{'}'}/pods/{'{'}<span style={{ color: '#94a3b8' }}>name</span>{'}'}</code></td>
                        <td>Delete a pod</td>
                        <td>Supports graceful termination (terminationGracePeriodSeconds). The pod receives SIGTERM, has 30s to shut down cleanly, then receives SIGKILL.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/nodes</code></td>
                        <td>List all nodes</td>
                        <td>Returns node capacity (total CPU/memory), allocatable (capacity minus system reserved), and conditions (Ready, DiskPressure, MemoryPressure).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/namespaces/{'{'}<span style={{ color: '#94a3b8' }}>ns</span>{'}'}/services</code></td>
                        <td>Create a service</td>
                        <td>Allocates a ClusterIP from the service CIDR. Creates DNS entries in CoreDNS. Endpoint controller begins tracking matching pods.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Pod Spec Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: v1
kind: Pod
metadata:
  name: web-server
  namespace: production
  labels:
    app: web
    version: v2.1.0
spec:
  containers:
    - name: web
      image: myapp:v2.1.0
      ports:
        - containerPort: 8080
      resources:
        requests:
          cpu: "500m"         # 0.5 CPU cores guaranteed
          memory: "256Mi"     # 256 MB guaranteed
        limits:
          cpu: "2"            # Can burst to 2 cores
          memory: "512Mi"     # Hard limit — OOM kill if exceeded
      env:
        - name: DB_HOST
          valueFrom:
            secretKeyRef:
              name: db-credentials
              key: host
  nodeSelector:
    disktype: ssd
  tolerations:
    - key: "dedicated"
      operator: "Equal"
      value: "web-tier"
      effect: "NoSchedule"`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Declarative Over Imperative?</strong>
                    <br />
                    An imperative API would say: "Create 3 pods." A declarative API says: "I want 3 pods to
                    exist." The difference: if one of 3 pods crashes, the imperative approach requires an
                    external system to detect the failure and issue a new "create 1 pod" command. The declarative
                    approach simply compares desired (3) to actual (2) and creates the difference. The desired
                    state document is idempotent — you can apply it 100 times and the result is the same. This
                    makes the system self-healing by design, not by bolt-on.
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
                  Scaling a container orchestration platform involves scaling both the <strong>platform
                  itself</strong> (control plane, networking) and the <strong>workloads running on it</strong>{' '}
                  (auto-scaling pods and nodes). Each scaling mechanism addresses a specific bottleneck.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '⚡',
                      title: 'Horizontal Pod Autoscaler (HPA)',
                      desc: 'Scales pod replicas based on CPU, memory, or custom metrics. Targets a utilization percentage (e.g., 70% CPU). When average CPU across pods exceeds 70%, HPA increases replica count. When it drops below, HPA scales down (with a 5-minute cooldown to prevent thrashing). Uses the metrics-server or Prometheus Adapter for metric collection.',
                    },
                    {
                      icon: '📊',
                      title: 'Vertical Pod Autoscaler (VPA)',
                      desc: 'Adjusts resource requests and limits for individual pods based on historical usage. If a pod consistently uses 100m CPU but requests 1000m, VPA recommends or automatically reduces the request. This improves bin packing — over-requested resources waste cluster capacity. VPA restarts pods to apply new limits (disruptive but necessary).',
                    },
                    {
                      icon: '🖥️',
                      title: 'Cluster Autoscaler',
                      desc: 'Adds or removes worker nodes from the cluster. When pods are pending (unschedulable due to insufficient resources), the autoscaler provisions new nodes from the cloud provider. When nodes are underutilized (<50% for 10+ minutes), pods are drained and the node is terminated. This directly controls infrastructure cost.',
                    },
                    {
                      icon: '🧠',
                      title: 'etcd Scaling',
                      desc: <>The <TechTooltip techId="etcd">etcd</TechTooltip> cluster cannot simply add more nodes (Raft performance degrades beyond 7 members). Instead: (1) Use NVMe SSDs for sub-millisecond fsync. (2) Separate etcd from API server onto dedicated machines. (3) Use API server watch cache to reduce etcd read load. (4) Tune compaction intervals to prevent database growth.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'API Server Scaling',
                      desc: 'API servers are stateless — add more replicas behind a load balancer. Each API server maintains its own watch cache (in-memory copy of recent etcd changes). At 10K nodes, 3-5 API server replicas handle the load. The bottleneck shifts to etcd write throughput, not API server capacity.',
                    },
                    {
                      icon: '🔀',
                      title: 'Networking Scaling (eBPF)',
                      desc: <>At 5K+ services, replace iptables-based kube-proxy with eBPF (Cilium). O(1) service routing via kernel hash tables. Eliminates iptables chain traversal and rule-update latency. <TechTooltip techId="envoy">Envoy</TechTooltip>-based service mesh scales load balancing per-pod with L7 awareness (gRPC, HTTP/2).</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Scaling Numbers at Google/Kubernetes Scale</strong>
                    <br />
                    Google's Borg manages over 10,000 nodes per cell (equivalent of a Kubernetes cluster).
                    Kubernetes SIG Scalability tests against the following thresholds: 5,000 nodes, 150,000 pods,
                    5,000 services, API call latency under 1 second (p99), pod startup latency under 5 seconds
                    (p99). Beyond these numbers, additional architectural patterns are needed: sharded API
                    servers, multi-cluster federation, or hierarchical scheduling.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BOTTLENECKS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most critical bottlenecks in a container orchestration platform and how to
                  address each one.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>etcd Write Throughput</td>
                        <td>Every state change (pod creation, status update, heartbeat) is a write to etcd via Raft consensus</td>
                        <td>NVMe SSDs for sub-ms fsync. Reduce heartbeat frequency (10s default). Batch status updates. Separate etcd events from main etcd database.</td>
                        <td>Scheduling latency increases from milliseconds to seconds. API server requests time out. Cluster becomes unresponsive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Server Watch Cache Memory</td>
                        <td>10K kubelets each watching multiple resource types. Watch cache stores recent changes in memory.</td>
                        <td>Tune watch cache sizes per resource type. Use bookmark events to reduce memory. Limit list/watch scope with selectors.</td>
                        <td>API server OOM. All watchers disconnect and reconnect (thundering herd), amplifying the problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduler Throughput</td>
                        <td>Burst pod creations (e.g., deploying 1,000 replicas) flood the scheduling queue</td>
                        <td>percentageOfNodesToScore limits node evaluation. Scheduling profiles allow parallel scheduling for independent workloads. Preemption for high-priority pods.</td>
                        <td>Pods stay in Pending state for minutes. Deployment rollouts stall. User-facing impact.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>iptables Rule Update Latency</td>
                        <td>At 5K+ services, updating iptables rules on every node takes 5-10 seconds, locking the table</td>
                        <td>Switch to IPVS mode (O(1) lookups). Or use Cilium eBPF (bypasses iptables entirely). Incremental rule updates.</td>
                        <td>New services are not reachable for seconds after creation. Connections are dropped during rule updates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Container Image Pull Latency</td>
                        <td>Large images (2GB+ for ML workloads) take 60+ seconds to pull from registry</td>
                        <td>Pre-pull images via DaemonSet. Use image caching on nodes. Use lazy-pulling (stargz/nydus) to start containers before full image download. Multi-stage builds to reduce image size.</td>
                        <td>Pod startup time is dominated by image pull, not scheduling. Users perceive slow deployments.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DNS Resolution Overload</td>
                        <td>Every service-to-service call triggers a DNS lookup. At 300K pods, CoreDNS receives millions of queries/second.</td>
                        <td>Node-local DNS cache (NodeLocalDNS) reduces cross-node DNS traffic. Increase CoreDNS replicas. Use headless services with client-side caching where possible.</td>
                        <td>DNS timeouts cause application-level errors (connection refused, name resolution failed). Cascading failures.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates production experience. Say: "The biggest
                    risk at 10K nodes is etcd write throughput becoming the bottleneck for the entire control
                    plane. Here is how I would mitigate it..." This immediately signals senior-level thinking
                    to the interviewer.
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
                  Every architectural decision is a trade-off. The mark of a senior engineer is not making
                  the "right" choice — it is being able to <strong>articulate what you are giving up and why
                  the trade-off is worth it</strong> given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>etcd over PostgreSQL</td>
                        <td>Watch semantics, lease-based TTLs, linearizable reads, native Raft consensus</td>
                        <td>Limited to ~8GB database size. No SQL queries. No JOINs. Limited tooling ecosystem.</td>
                        <td>Controllers need push-based change notifications (watches). PostgreSQL requires polling via LISTEN/NOTIFY or change data capture — more complex and higher latency. etcd was purpose-built for this use case.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Declarative over imperative API</td>
                        <td>Self-healing, idempotency, GitOps compatibility, drift detection</td>
                        <td>Higher complexity in control loops, eventual consistency between desired and actual state</td>
                        <td>Imperative systems require external monitoring to detect and recover from failures. Declarative systems are self-healing by construction. At 300K pods, manual recovery is impossible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Control plane / data plane split</td>
                        <td>Control plane consensus with small quorum, data plane scales to 10K+ nodes independently</td>
                        <td>Network partition between planes causes scheduling to halt (existing pods unaffected)</td>
                        <td>A 10K-node consensus group would have unacceptable commit latency (100ms+ per write). 3-5 node consensus commits in 1-5ms. The split is mandatory for performance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Overlay network over direct routing</td>
                        <td>Works on any infrastructure. No router configuration needed. Portable across cloud and bare metal.</td>
                        <td>5-10% throughput overhead due to encapsulation. Extra CPU for packet wrapping/unwrapping.</td>
                        <td>Most workloads are not network-bandwidth-bound. The operational simplicity of "works everywhere" outweighs the performance cost for 95% of use cases. High-performance workloads can opt into BGP direct routing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-pod IP (flat network)</td>
                        <td>No port conflicts. Containers can use any port. Simplified service discovery. No NAT complexity.</td>
                        <td>Larger IP space consumption. Potential IP exhaustion in large clusters (/16 = 65K IPs).</td>
                        <td>Port mapping (Docker-style -p 8080:80) creates port conflicts in multi-tenant environments. With per-pod IPs, every pod is a first-class network citizen. IP exhaustion is solved by using /12 or dual-stack IPv4/IPv6.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Service mesh (optional)</td>
                        <td>mTLS, observability, traffic control, retries without code changes</td>
                        <td>~50MB RAM per sidecar, ~1ms latency per hop, operational complexity of managing Istio/Envoy</td>
                        <td>Service mesh is not required for all clusters. Use it when: (a) you need zero-trust networking (mTLS everywhere), (b) you need deep traffic observability, or (c) you need advanced traffic management (canary, A/B). For simple clusters, it is overhead without benefit.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Container Orchestration</strong>
                    <br />
                    The control plane is a <strong>CP system</strong> (Consistency + Partition Tolerance). During
                    a network partition between etcd nodes, the minority partition stops accepting writes
                    (unavailable) to prevent split-brain. This is the correct trade-off: if two schedulers in
                    different partitions both schedule pods to the same resources, you get double-booking and
                    OOM kills. Strong consistency for scheduling decisions is non-negotiable.
                    <br /><br />
                    However, the data plane is <strong>AP-like</strong>: during a control plane outage, kubelets
                    continue running existing pods (available), even though they cannot receive new scheduling
                    decisions (stale state). This hybrid CP-control-plane + AP-data-plane design is deliberate
                    and optimal for the requirements.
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
                  <li><span>1.</span>"Large-scale cluster management at Google with Borg" - Verma et al. (EuroSys 2015) — The paper that inspired Kubernetes</li>
                  <li><span>2.</span>"Omega: flexible, scalable schedulers for large compute clusters" - Schwarzkopf et al. (EuroSys 2013) — Shared-state scheduling architecture</li>
                  <li><span>3.</span>"Kubernetes: Up and Running" by Brendan Burns, Joe Beda, Kelsey Hightower (O'Reilly) — Comprehensive guide from Kubernetes co-founders</li>
                  <li><span>4.</span>"Designing Distributed Systems" by Brendan Burns (O'Reilly) — Patterns for container-based distributed systems</li>
                  <li><span>5.</span>"In Search of an Understandable Consensus Algorithm (Raft)" - Ongaro, Ousterhout (Stanford) — The consensus algorithm behind etcd</li>
                  <li><span>6.</span>"Kubernetes Scalability thresholds" - SIG Scalability documentation — Official performance targets and benchmarks</li>
                  <li><span>7.</span>"Container Networking From Scratch" - KubeCon talk by Kristen Jacobs — Deep dive into CNI and overlay networks</li>
                  <li><span>8.</span>"Life of a Packet in Kubernetes" - KubeCon talk by Michael Rubin — End-to-end network path through the platform</li>
                  <li><span>9.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 8-9 on distributed consensus and consistency</li>
                  <li><span>10.</span>"BPF Performance Tools" by Brendan Gregg — Understanding eBPF for high-performance networking (Cilium)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'etcd', name: 'etcd', icon: '🗄️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'istio', name: 'Istio', icon: '🕸️' },
                    { id: 'envoy', name: 'Envoy', icon: '🔀' },
                    { id: 'consul', name: 'Consul', icon: '🔍' },
                    { id: 'terraform', name: 'Terraform', icon: '🏗️' },
                    { id: 'grpc', name: 'gRPC', icon: '⚡' },
                    { id: 'nginx', name: 'NGINX', icon: '🌐' },
                    { id: 'redis', name: 'Redis', icon: '🔴' },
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

export default ContainerOrchestration;
