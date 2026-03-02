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
  { id: 'ot-vs-crdt', label: 'OT vs CRDTs' },
  { id: 'document-model', label: 'Document Model' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'sync-protocol', label: 'Sync Protocol' },
  { id: 'cursor-presence', label: 'Cursor & Presence' },
  { id: 'offline-conflict', label: 'Offline & Conflicts' },
  { id: 'version-history', label: 'Version History' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function CollaborativeEditor() {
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
            <h1 className="problem-detail__title">Design a Real-Time Collaborative Editor (like Google Docs)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Microsoft, Notion, Figma, Coda</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--database">Database</span>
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
                    <span className="summary-box__item-value">Design a real-time collaborative document editor supporting simultaneous editing by multiple users</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100M+ documents, 10M DAU, up to 100 concurrent editors per document</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Conflict resolution, real-time sync, cursor tracking, offline support, version history</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">OT/CRDTs, WebSocket, Redis Pub/Sub, PostgreSQL, S3, Kafka</span>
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
                  A real-time collaborative editor allows multiple users to simultaneously view and edit the same
                  document, with changes propagated to all participants in near real-time. Google Docs, launched in 2006,
                  pioneered this space and remains the benchmark. Today, Notion, Figma, Coda, and Microsoft Loop all
                  implement variations of this paradigm.
                </p>
                <p>
                  The fundamental challenge is deceptively simple: when two users type at the same position in a document
                  at the same time, the system must ensure that both edits are preserved, both users see a consistent
                  result, and neither user experiences lag or data loss. Solving this at scale with{' '}
                  <strong>sub-50ms operation latency</strong>, support for <strong>100 concurrent editors</strong> per
                  document, and <strong>millions of active documents</strong> is one of the most intellectually demanding
                  system design problems in software engineering.
                </p>
                <p>
                  Unlike typical CRUD applications where conflicts are rare and can be handled with optimistic locking,
                  a collaborative editor must handle conflicts as the <strong>normal case</strong>, not the exception.
                  Every keystroke from every user is a potential conflict that must be resolved deterministically and
                  instantly.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This question tests deep knowledge of distributed systems fundamentals: consistency models,
                    conflict resolution algorithms, real-time communication protocols, and data modeling for
                    tree-structured documents. Start by clarifying the document type (plain text, rich text, or
                    block-based like Notion) as this fundamentally changes the algorithm choice.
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
                  A collaborative editor is fundamentally different from most system design problems. Instead of
                  optimizing for throughput (like Instagram) or latency to a database (like URL shortener), we are
                  optimizing for <strong>convergence</strong> — ensuring all clients eventually see the same document
                  state despite concurrent, conflicting edits. Here is the mental model for deriving the architecture.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the Core Invariant
                </h3>
                <p>
                  The system must satisfy one unbreakable invariant: <strong>all users who have received the same set of
                  operations must see the identical document state</strong>, regardless of the order in which those
                  operations arrived. This is called <strong>convergence</strong>, and it is the single constraint that
                  drives every architectural decision.
                </p>
                <ul className="inline-list">
                  <li><strong>Intent preservation:</strong> If User A types "hello" at position 5, the word "hello" must appear in the final document, even if User B simultaneously deleted text around position 5.</li>
                  <li><strong>Causality preservation:</strong> If operation B was created after the user saw the result of operation A, then B must be applied after A on all replicas.</li>
                  <li><strong>Convergence:</strong> All replicas that have received the same set of operations must be in the same state. There is zero tolerance for divergence.</li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you frame the problem as "achieving convergence under concurrent mutations," the interviewer
                    knows you understand the fundamental computer science challenge. Most candidates jump straight to
                    "use WebSockets" without addressing why naive broadcasting of edits causes document divergence.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Why Naive Approaches Fail
                </h3>
                <p>
                  Consider the simplest approach: each client sends its edits to the server, the server broadcasts
                  them to all other clients, and each client applies them locally. This fails immediately:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Example: Naive Broadcast Failure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Document: "ABCD"

User A: Insert "X" at position 1  → "AXBCD"
User B: Delete char at position 2 → "ABD"

Both operations sent simultaneously.

User A applies B's delete at position 2: "AXBD"  (deletes "B" from "AXBCD")
User B applies A's insert at position 1: "AXBD"  (inserts "X" into "ABD")

Lucky case: both converge to "AXBD"

But consider:
User A: Insert "X" at position 1  → "AXBCD"
User B: Insert "Y" at position 1  → "AYBCD"

User A applies B's insert at pos 1: "AYXBCD"
User B applies A's insert at pos 1: "AXYBCD"

DIVERGENCE! "AYXBCD" ≠ "AXYBCD"
The documents are permanently inconsistent.`}</pre>
                  </div>
                </div>
                <p>
                  This example proves that <strong>raw operation broadcasting without transformation is fundamentally broken</strong>.
                  We need an algorithm that transforms operations based on concurrent edits so that all clients converge
                  to the same state. This is the core insight that leads us to either Operational Transformation (OT) or
                  Conflict-free Replicated Data Types (CRDTs).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Identify the Hardest Sub-Problems
                </h3>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conflict Resolution Algorithm</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must guarantee convergence for all possible interleavings of concurrent operations. OT requires correct transformation functions for every operation pair. CRDTs require careful unique ID assignment and tombstone management.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Synchronization</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Sub-50ms latency for operation propagation. Must handle network partitions, reconnections, and operation reordering gracefully. WebSocket connections must be kept alive across millions of concurrent sessions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Document Model</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Rich text documents are trees, not strings. Formatting spans, nested lists, tables, and embedded media require a hierarchical data model with operations defined over tree structures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Offline Support</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Users may edit offline for hours, then reconnect with hundreds of pending operations that must be reconciled with changes made by online users during that time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Version History</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must support point-in-time snapshots, undo/redo per user (not global), and a revision timeline. Storing every operation forever is expensive; periodic compaction is needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cursor and Selection Tracking</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Lower</td>
                        <td>Must broadcast cursor positions and text selections of all active users. Positions must be transformed as the document changes so cursors do not drift to wrong locations.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The conflict resolution algorithm is the nucleus of the entire system.
                  Every other component (sync protocol, storage, versioning) is shaped by whether we choose OT or CRDTs.
                  This is where 50% or more of the design effort should be focused.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Derive Architecture from Constraints
                </h3>
                <p>
                  The constraints force specific architectural decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Sub-50ms operation latency</strong> — Operations must be applied locally first (optimistic
                    updates), then sent to the server asynchronously. This rules out a lock-based approach where clients
                    wait for server confirmation before applying edits.
                  </li>
                  <li>
                    <strong>100 concurrent editors per document</strong> — The server must handle up to 100 WebSocket
                    connections per document session, transforming and broadcasting operations to all participants.
                    This is manageable per-document but requires careful session management at scale.
                  </li>
                  <li>
                    <strong>100M+ documents</strong> — Not all documents are active simultaneously. We need hot/cold
                    tiering: active documents in memory, dormant documents in persistent storage. A document session
                    manager must load and unload documents based on activity.
                  </li>
                  <li>
                    <strong>Offline support</strong> — Clients must maintain a local operation log and reconcile on
                    reconnection. CRDTs handle this more naturally than OT because CRDTs do not require a central
                    server for transformation.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>
                    We did not start with "let us use WebSockets and CRDTs." We started with the convergence
                    invariant, proved that naive broadcasting fails, identified that a conflict resolution algorithm
                    is mandatory, and then evaluated OT versus CRDTs based on our specific requirements. The
                    technology choices are consequences of the constraints, not assumptions.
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
                  Before diving into the design, we define the functional and non-functional requirements.
                  In an interview, discussing these with the interviewer scopes the problem and prevents
                  wasted effort on features that are out of scope.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Multiple users can edit the same document simultaneously</li>
                      <li>Changes are visible to all collaborators in real-time (under 50ms perceived latency)</li>
                      <li>Rich text support: bold, italic, headings, lists, links, images</li>
                      <li>Cursor and selection positions of all active users are visible</li>
                      <li>Offline editing with automatic sync on reconnection</li>
                      <li>Full version history with point-in-time restore</li>
                      <li>Per-user undo/redo (undoing your changes, not others)</li>
                      <li>Document sharing with permissions (view, comment, edit)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Operation propagation latency under 50ms (p95) for online users</li>
                      <li>Support 100 concurrent editors per document</li>
                      <li>Handle 100M+ total documents, 1M+ concurrently active</li>
                      <li>Strong eventual consistency: all replicas converge</li>
                      <li>High availability (99.99% uptime)</li>
                      <li>Document size up to 10MB of text content (approximately 5M characters)</li>
                      <li>No data loss: every acknowledged edit is durable</li>
                      <li>Graceful degradation under load (increased latency, not errors)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Shape the Design</strong>
                    <br />
                    <strong>"Under 50ms operation latency"</strong> — This rules out any approach where clients wait
                    for server confirmation before showing edits. The client must apply operations locally
                    (optimistically) and reconcile later. This is the fundamental reason we need OT or CRDTs.
                    <br /><br />
                    <strong>"Strong eventual consistency"</strong> — This is stronger than regular eventual consistency.
                    It means not just "replicas will eventually agree" but "replicas that have received the same set of
                    operations are guaranteed to be in the same state." This eliminates algorithms that might converge
                    probabilistically.
                    <br /><br />
                    <strong>"100 concurrent editors"</strong> — This bounds the fan-out per document operation. Each
                    edit must be broadcast to at most 99 other clients. At 5 keystrokes per second per user, that is
                    500 operations per second per document session — manageable for a single server process.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on text-based collaborative editing. We will not cover real-time
                    collaborative design tools (like Figma) which operate on a 2D canvas with different CRDT
                    requirements, or spreadsheet collaboration (like Google Sheets) which requires formula
                    dependency graph recalculation.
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
                  Collaborative editors have a unique load profile: the traffic is not uniform across documents.
                  A small percentage of documents are being actively edited at any time, but those active documents
                  generate intense real-time traffic. The calculations below reveal where the bottlenecks lie.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100M</div>
                    <div className="estimation-card__label">Total Documents</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Daily Active Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1M</div>
                    <div className="estimation-card__label">Concurrent Docs</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;50ms</div>
                    <div className="estimation-card__label">Op Latency Target</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent WebSocket Connections</td>
                        <td>1M active docs x 3 avg editors</td>
                        <td><code>~3M</code></td>
                        <td>Requires a fleet of WebSocket gateway servers. Each server handles approximately 50K connections; need 60+ gateway instances.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Operations per Second (Global)</td>
                        <td>3M users x 2 ops/sec avg</td>
                        <td><code>~6M ops/sec</code></td>
                        <td>Each operation is small (tens of bytes), but the volume is enormous. Operations are scoped per-document, so the load distributes well across document session servers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ops per Document per Second</td>
                        <td>100 editors x 5 keystrokes/sec</td>
                        <td><code>~500 ops/sec max</code></td>
                        <td>A single server process can handle this. No need to shard a single document session across servers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Operation Storage (Daily)</td>
                        <td>6M ops/sec x 86,400s x 100 bytes avg</td>
                        <td><code>~52 TB/day</code></td>
                        <td>Operations must be compacted into snapshots periodically. Cannot store raw operation logs forever. Snapshots every 1000 ops reduce storage by approximately 100x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Document Snapshot Storage</td>
                        <td>100M docs x 50KB avg</td>
                        <td><code>~5 TB</code></td>
                        <td>Fits comfortably in a distributed database cluster. Not a storage bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Presence Update Bandwidth</td>
                        <td>3M users x 2 cursor updates/sec x 50 bytes</td>
                        <td><code>~300 MB/sec</code></td>
                        <td>Presence is ephemeral and lossy — we can drop updates under load. Use a separate channel from document operations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active Document Memory</td>
                        <td>1M docs x 200KB avg in-memory state</td>
                        <td><code>~200 GB</code></td>
                        <td>Distributed across document session servers. With 50 servers at 16GB each for document state, this is comfortably handled.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Per-Document Scoping</strong>
                    Unlike Instagram where a single feed service must aggregate data from millions of sources,
                    a collaborative editor naturally partitions by document. Each document session is independent.
                    This means the system scales linearly by adding more document session servers. The bottleneck
                    is not aggregate throughput but rather the maximum load on a single document (100 editors at
                    500 ops/sec), which a single server handles easily.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ OT VS CRDTs ============ */}
          <section id="ot-vs-crdt">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Operational Transformation vs CRDTs
                </h2>
                <p>
                  The conflict resolution algorithm is the heart of a collaborative editor. There are two
                  families of algorithms: <strong>Operational Transformation (OT)</strong> and{' '}
                  <strong>Conflict-free Replicated Data Types (CRDTs)</strong>. Understanding the trade-offs
                  between them is essential for making an informed architecture decision.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Operational Transformation (OT)
                </h3>
                <p>
                  OT was invented in 1989 by Ellis and Gibbs. Google Docs uses OT. The core idea: when a remote
                  operation arrives, <strong>transform it against all concurrent operations</strong> that have been
                  applied locally since the remote operation was created. The transformed operation, when applied,
                  produces the same result as if both operations had been applied in the same order.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">OT Transformation Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Document: "ABCD" (version 0)

User A (at version 0): Insert("X", pos=1) → "AXBCD"
User B (at version 0): Insert("Y", pos=3) → "ABCYD"

Server receives A's op first, applies it: "AXBCD" (version 1)
Server receives B's op (created at version 0, server is at version 1):
  Transform(Insert("Y", 3), Insert("X", 1)):
    Since A inserted at pos 1, which is before pos 3,
    B's position shifts right by 1: Insert("Y", 4)
  Apply transformed op: "AXBCYD" (version 2)

Send transformed op to User A: Insert("Y", 4)
Send original op to User B: Insert("X", 1)
  But B must also transform: B is at "ABCYD", applying Insert("X", 1) → "AXBCYD" ✓

All clients converge to "AXBCYD" ✓`}</pre>
                  </div>
                </div>

                <p style={{ marginTop: 20 }}>
                  <strong>OT Transformation Rules:</strong>
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Operation A</th>
                        <th>Operation B</th>
                        <th>Transformation Rule</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Insert(char, posA)</td>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Insert(char, posB)</td>
                        <td>If posA &lt; posB: B shifts right by 1. If posA &gt; posB: A shifts right by 1. If posA = posB: break tie by user ID ordering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Insert(char, posA)</td>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delete(posB)</td>
                        <td>If posA &lt;= posB: B shifts right by 1. If posA &gt; posB: A shifts left by 1.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delete(posA)</td>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delete(posB)</td>
                        <td>If posA &lt; posB: B shifts left by 1. If posA &gt; posB: A shifts left by 1. If posA = posB: both become no-ops (same char deleted).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Conflict-free Replicated Data Types (CRDTs)
                </h3>
                <p>
                  CRDTs take a fundamentally different approach. Instead of transforming operations, they assign
                  each character a <strong>globally unique, immutable position identifier</strong> that determines
                  its order in the document. Characters are never moved — they are inserted between existing IDs and
                  marked as deleted (tombstoned) rather than removed. Because IDs are unique and the ordering is
                  deterministic, all replicas converge without any transformation.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">CRDT Position ID Example (Simplified)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Document: "ABCD"
Internal representation with position IDs:
  (0.1, "A"), (0.3, "B"), (0.5, "C"), (0.7, "D")

User A: Insert "X" between A and B
  Generate ID between 0.1 and 0.3 → 0.2
  Result: (0.1, "A"), (0.2, "X"), (0.3, "B"), (0.5, "C"), (0.7, "D")

User B (concurrently): Insert "Y" between A and B
  Generate ID between 0.1 and 0.3 → 0.15 (different random fraction)
  Result: (0.1, "A"), (0.15, "Y"), (0.3, "B"), (0.5, "C"), (0.7, "D")

When both operations are merged:
  Sort all characters by position ID:
  (0.1, "A"), (0.15, "Y"), (0.2, "X"), (0.3, "B"), (0.5, "C"), (0.7, "D")
  Document: "AYXBCD"

Both replicas arrive at the same result by sorting. No transformation needed. ✓

Common CRDT types for text:
  - RGA (Replicated Growable Array): Linked list with unique IDs
  - LSEQ: Logarithmic-space allocation of positions
  - Yjs YATA: Yet Another Transformation Approach (hybrid)
  - Automerge RGA: Optimized RGA with columnar encoding`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Head-to-Head Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>OT</th>
                        <th>CRDTs</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server Requirement</td>
                        <td>Requires a central server to serialize and transform operations</td>
                        <td>Can work peer-to-peer, no central server required</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Offline Support</td>
                        <td style={{ color: '#f59e0b' }}>Difficult — offline operations must be transformed against all missed server operations on reconnect</td>
                        <td style={{ color: '#10b981' }}>Natural — operations are commutative, merge in any order</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Overhead</td>
                        <td style={{ color: '#10b981' }}>Low — document is a plain string/tree, no per-character metadata</td>
                        <td style={{ color: '#f59e0b' }}>Higher — each character carries a unique ID plus tombstones for deleted chars</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Correctness Complexity</td>
                        <td style={{ color: '#ef4444' }}>Very hard — transformation functions must satisfy TP1/TP2 properties. Many published algorithms have been proven incorrect.</td>
                        <td style={{ color: '#10b981' }}>Easier — correctness comes from mathematical properties (commutativity, idempotency) of the data type itself</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intent Preservation</td>
                        <td style={{ color: '#10b981' }}>Excellent — transformations are designed to preserve user intent</td>
                        <td style={{ color: '#f59e0b' }}>Good but sometimes surprising — interleaving of concurrent inserts at the same position can appear non-intuitive</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Used By</td>
                        <td>Google Docs, Microsoft Office Online</td>
                        <td>Figma, Notion (partially), Automerge, Yjs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Document Size Limits</td>
                        <td style={{ color: '#10b981' }}>No inherent overhead growth — document size equals content size</td>
                        <td style={{ color: '#f59e0b' }}>Metadata overhead: 2-5x raw content size due to position IDs and tombstones (mitigated by compaction)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 24 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Our Design Choice: Hybrid Approach</strong>
                    <br />
                    For this design, we use <strong>OT with a central server</strong> for online real-time
                    collaboration (Google Docs approach) and maintain a <strong>CRDT-based local document
                    model</strong> for offline support. The central OT server provides strong ordering guarantees
                    and simpler debugging for the common case (online editing), while the CRDT fallback handles
                    the edge case of offline reconciliation. This is the approach used by modern editors like
                    Google Docs (OT online) and Notion (CRDT-inspired offline merge).
                    <br /><br />
                    <strong>Why not pure CRDT?</strong> The memory overhead of CRDTs (2-5x) is significant for
                    large documents. A 10MB document would require 20-50MB of CRDT metadata in memory. With 1M
                    active documents, that is 20-50TB of additional memory across the cluster. The OT server
                    approach avoids this overhead for the common case.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DOCUMENT MODEL ============ */}
          <section id="document-model">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Document Model and Data Structure
                </h2>
                <p>
                  A rich text document is not a flat string — it is a <strong>tree</strong>. The document model
                  defines what operations are possible, how the document is stored, and how conflicts are resolved.
                  Getting the data model right is critical because changing it later requires migrating every
                  existing document.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Tree-Based Document Structure
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Document Tree Model (JSON Representation)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "type": "document",
  "id": "doc_a1b2c3",
  "children": [
    {
      "type": "heading",
      "level": 1,
      "id": "blk_001",
      "children": [
        { "type": "text", "value": "Project Plan", "marks": ["bold"] }
      ]
    },
    {
      "type": "paragraph",
      "id": "blk_002",
      "children": [
        { "type": "text", "value": "This document outlines the ", "marks": [] },
        { "type": "text", "value": "key milestones", "marks": ["bold", "italic"] },
        { "type": "text", "value": " for Q1 2026.", "marks": [] }
      ]
    },
    {
      "type": "bulleted_list",
      "id": "blk_003",
      "children": [
        {
          "type": "list_item",
          "id": "blk_004",
          "children": [
            { "type": "text", "value": "Design review: Feb 20", "marks": [] }
          ]
        },
        {
          "type": "list_item",
          "id": "blk_005",
          "children": [
            { "type": "text", "value": "Implementation: Mar 15", "marks": [] }
          ]
        }
      ]
    },
    {
      "type": "image",
      "id": "blk_006",
      "src": "https://cdn.example.com/images/diagram.png",
      "alt": "Architecture diagram"
    }
  ]
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Operation Types on the Document Tree
                </h3>
                <p>
                  Operations are the atomic units of change. Every user action (typing, formatting, deleting,
                  moving blocks) is decomposed into one or more operations. The set of operation types must be
                  complete (able to express any edit) and minimal (no redundant operations).
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Operation</th>
                        <th>Parameters</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>insert_text</td>
                        <td>block_id, offset, text</td>
                        <td>insert_text(blk_002, 5, "new ") — inserts "new " at character 5 in block blk_002</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>delete_text</td>
                        <td>block_id, offset, length</td>
                        <td>delete_text(blk_002, 0, 4) — deletes 4 characters starting at offset 0</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>add_mark</td>
                        <td>block_id, offset, length, mark_type</td>
                        <td>add_mark(blk_002, 5, 3, "bold") — bolds 3 characters starting at offset 5</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>remove_mark</td>
                        <td>block_id, offset, length, mark_type</td>
                        <td>remove_mark(blk_002, 5, 3, "italic") — removes italic from 3 characters</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>insert_block</td>
                        <td>parent_id, index, block</td>
                        <td>insert_block(doc_a1b2c3, 2, new_paragraph) — inserts a new block at position 2</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>delete_block</td>
                        <td>block_id</td>
                        <td>delete_block(blk_005) — removes the block and all its children</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>move_block</td>
                        <td>block_id, new_parent_id, new_index</td>
                        <td>move_block(blk_004, blk_003, 1) — reorders a list item</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>set_block_property</td>
                        <td>block_id, property, value</td>
                        <td>set_block_property(blk_001, "level", 2) — changes heading from H1 to H2</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Database Schema
                </h3>
                <p>
                  The persistent storage uses <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> for document
                  metadata and access control, with document content stored in a combination of PostgreSQL (for the
                  latest snapshot) and <TechTooltip techId="s3">S3</TechTooltip> (for version history snapshots).
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Document metadata
CREATE TABLE documents (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title           TEXT NOT NULL DEFAULT 'Untitled',
    owner_id        UUID NOT NULL REFERENCES users(id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    current_version BIGINT NOT NULL DEFAULT 0,
    content_snapshot JSONB,  -- Latest document tree (denormalized for fast reads)
    size_bytes      INTEGER DEFAULT 0,
    is_deleted      BOOLEAN DEFAULT false
);

-- Operation log (append-only, the source of truth)
CREATE TABLE operations (
    id              BIGSERIAL PRIMARY KEY,
    document_id     UUID NOT NULL REFERENCES documents(id),
    version         BIGINT NOT NULL,  -- Sequential version within this document
    user_id         UUID NOT NULL REFERENCES users(id),
    op_type         TEXT NOT NULL,     -- insert_text, delete_text, etc.
    op_data         JSONB NOT NULL,    -- Operation parameters
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (document_id, version)
);
CREATE INDEX idx_ops_doc_version ON operations(document_id, version);

-- Version history snapshots (periodic checkpoints)
CREATE TABLE snapshots (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id     UUID NOT NULL REFERENCES documents(id),
    version         BIGINT NOT NULL,
    content         JSONB NOT NULL,    -- Full document tree at this version
    s3_key          TEXT,              -- S3 key for large snapshots (>1MB)
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (document_id, version)
);

-- Document access control
CREATE TABLE document_permissions (
    document_id     UUID NOT NULL REFERENCES documents(id),
    user_id         UUID NOT NULL REFERENCES users(id),
    permission      TEXT NOT NULL CHECK (permission IN ('view', 'comment', 'edit', 'admin')),
    granted_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (document_id, user_id)
);

-- Active sessions (ephemeral, cleaned up on disconnect)
CREATE TABLE active_sessions (
    session_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id     UUID NOT NULL REFERENCES documents(id),
    user_id         UUID NOT NULL REFERENCES users(id),
    server_id       TEXT NOT NULL,     -- Which document session server owns this
    cursor_position JSONB,             -- {block_id, offset}
    connected_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_heartbeat  TIMESTAMPTZ NOT NULL DEFAULT now()
);`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why an Operation Log + Snapshots (Not Just Latest State)?</strong>
                    <br />
                    Storing the operation log is essential for three reasons: (1) Version history — users can scrub
                    through the timeline of changes. (2) Conflict resolution — the OT server needs the operation
                    history to transform late-arriving operations. (3) Undo/redo — per-user undo requires knowing
                    which operations belong to which user. However, replaying millions of operations from the
                    beginning is too slow, so we take periodic snapshots. To reconstruct any version, we load the
                    nearest snapshot and replay operations from there.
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
                  The architecture is organized around the real-time collaboration pipeline. The key insight is
                  that document editing sessions are stateful — unlike stateless REST APIs, each active document
                  has an in-memory session on a specific server. This statefulness drives the architecture toward
                  a session-affinity model with careful failover handling.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', background: 'var(--bg-secondary)', borderRadius: 16, padding: 32, overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, display: 'block', margin: '0 auto' }}>
                    {/* Background grid */}
                    <defs>
                      <linearGradient id="collab-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.15 }} />
                        <stop offset="100%" style={{ stopColor: '#6366f1', stopOpacity: 0.08 }} />
                      </linearGradient>
                      <linearGradient id="collab-grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.15 }} />
                        <stop offset="100%" style={{ stopColor: '#059669', stopOpacity: 0.08 }} />
                      </linearGradient>
                      <linearGradient id="collab-grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#8b5cf6', stopOpacity: 0.15 }} />
                        <stop offset="100%" style={{ stopColor: '#7c3aed', stopOpacity: 0.08 }} />
                      </linearGradient>
                      <linearGradient id="collab-grad-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#f59e0b', stopOpacity: 0.15 }} />
                        <stop offset="100%" style={{ stopColor: '#d97706', stopOpacity: 0.08 }} />
                      </linearGradient>
                      <marker id="collab-arrow" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                      </marker>
                    </defs>

                    {/* Client Layer */}
                    <rect x="30" y="15" width="840" height="70" rx="12" fill="url(#collab-grad-blue)" stroke="#3b82f6" strokeWidth="1" strokeOpacity="0.3" />
                    <text x="50" y="38" fill="#3b82f6" fontSize="11" fontWeight="700" letterSpacing="1">CLIENT EDITORS</text>
                    <rect x="50" y="48" width="110" height="28" rx="6" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
                    <text x="105" y="66" fill="#e2e8f0" fontSize="10" textAnchor="middle">Web Editor</text>
                    <rect x="180" y="48" width="110" height="28" rx="6" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
                    <text x="235" y="66" fill="#e2e8f0" fontSize="10" textAnchor="middle">iOS App</text>
                    <rect x="310" y="48" width="110" height="28" rx="6" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
                    <text x="365" y="66" fill="#e2e8f0" fontSize="10" textAnchor="middle">Android App</text>
                    <rect x="440" y="48" width="110" height="28" rx="6" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
                    <text x="495" y="66" fill="#e2e8f0" fontSize="10" textAnchor="middle">Desktop App</text>
                    <rect x="580" y="48" width="160" height="28" rx="6" fill="#1e293b" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 2" />
                    <text x="660" y="66" fill="#94a3b8" fontSize="10" textAnchor="middle">Local CRDT Replica</text>

                    {/* Arrows from clients to WebSocket Gateway */}
                    <line x1="235" y1="85" x2="350" y2="130" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#collab-arrow)" />
                    <line x1="365" y1="85" x2="400" y2="130" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#collab-arrow)" />
                    <line x1="495" y1="85" x2="450" y2="130" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#collab-arrow)" />
                    <text x="500" y="115" fill="#94a3b8" fontSize="9" fontStyle="italic">WebSocket</text>

                    {/* WebSocket Gateway Layer */}
                    <rect x="250" y="130" width="300" height="50" rx="10" fill="url(#collab-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="400" y="152" fill="#10b981" fontSize="12" fontWeight="700" textAnchor="middle">WebSocket Gateway</text>
                    <text x="400" y="170" fill="#94a3b8" fontSize="9" textAnchor="middle">Connection Management, Auth, Routing</text>

                    {/* Arrows from gateway to services */}
                    <line x1="340" y1="180" x2="200" y2="230" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#collab-arrow)" />
                    <line x1="400" y1="180" x2="450" y2="230" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#collab-arrow)" />
                    <line x1="460" y1="180" x2="700" y2="230" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#collab-arrow)" />

                    {/* OT/CRDT Engine */}
                    <rect x="80" y="230" width="240" height="70" rx="10" fill="url(#collab-grad-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="200" y="255" fill="#8b5cf6" fontSize="12" fontWeight="700" textAnchor="middle">OT/CRDT Engine</text>
                    <text x="200" y="272" fill="#94a3b8" fontSize="9" textAnchor="middle">Transform Ops, Resolve Conflicts</text>
                    <text x="200" y="288" fill="#94a3b8" fontSize="9" textAnchor="middle">Maintain Document Sessions</text>

                    {/* Document Service */}
                    <rect x="350" y="230" width="200" height="70" rx="10" fill="url(#collab-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="450" y="255" fill="#10b981" fontSize="12" fontWeight="700" textAnchor="middle">Document Service</text>
                    <text x="450" y="272" fill="#94a3b8" fontSize="9" textAnchor="middle">CRUD, Permissions</text>
                    <text x="450" y="288" fill="#94a3b8" fontSize="9" textAnchor="middle">Snapshot Management</text>

                    {/* Presence Service */}
                    <rect x="600" y="230" width="200" height="70" rx="10" fill="url(#collab-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="700" y="255" fill="#f59e0b" fontSize="12" fontWeight="700" textAnchor="middle">Presence Service</text>
                    <text x="700" y="272" fill="#94a3b8" fontSize="9" textAnchor="middle">Cursor Positions, Selections</text>
                    <text x="700" y="288" fill="#94a3b8" fontSize="9" textAnchor="middle">User Awareness, Typing Indicators</text>

                    {/* Collaboration Bus (Kafka) */}
                    <rect x="200" y="340" width="500" height="45" rx="8" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="450" y="362" fill="#f97316" fontSize="11" fontWeight="700" textAnchor="middle">Collaboration Event Bus (Kafka)</text>
                    <text x="450" y="376" fill="#94a3b8" fontSize="9" textAnchor="middle">Operation Events, Presence Updates, Document Lifecycle</text>

                    {/* Arrows to bus */}
                    <line x1="200" y1="300" x2="350" y2="340" stroke="#64748b" strokeWidth="1" markerEnd="url(#collab-arrow)" />
                    <line x1="450" y1="300" x2="450" y2="340" stroke="#64748b" strokeWidth="1" markerEnd="url(#collab-arrow)" />
                    <line x1="700" y1="300" x2="550" y2="340" stroke="#64748b" strokeWidth="1" markerEnd="url(#collab-arrow)" />

                    {/* Arrows from bus to storage */}
                    <line x1="320" y1="385" x2="150" y2="430" stroke="#64748b" strokeWidth="1" markerEnd="url(#collab-arrow)" />
                    <line x1="400" y1="385" x2="370" y2="430" stroke="#64748b" strokeWidth="1" markerEnd="url(#collab-arrow)" />
                    <line x1="500" y1="385" x2="580" y2="430" stroke="#64748b" strokeWidth="1" markerEnd="url(#collab-arrow)" />
                    <line x1="580" y1="385" x2="770" y2="430" stroke="#64748b" strokeWidth="1" markerEnd="url(#collab-arrow)" />

                    {/* Storage Layer */}
                    <rect x="30" y="420" width="840" height="185" rx="12" fill="url(#collab-grad-blue)" stroke="#3b82f6" strokeWidth="1" strokeOpacity="0.2" />
                    <text x="50" y="445" fill="#3b82f6" fontSize="11" fontWeight="700" letterSpacing="1">STORAGE LAYER</text>

                    {/* Redis */}
                    <rect x="50" y="460" width="170" height="55" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="135" y="483" fill="#ef4444" fontSize="11" fontWeight="700" textAnchor="middle">Redis</text>
                    <text x="135" y="500" fill="#94a3b8" fontSize="9" textAnchor="middle">Session State, Pub/Sub</text>
                    <text x="135" y="510" fill="#94a3b8" fontSize="8" textAnchor="middle">Presence Cache, Op Buffer</text>

                    {/* PostgreSQL */}
                    <rect x="250" y="460" width="200" height="55" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="350" y="483" fill="#3b82f6" fontSize="11" fontWeight="700" textAnchor="middle">PostgreSQL</text>
                    <text x="350" y="500" fill="#94a3b8" fontSize="9" textAnchor="middle">Documents, Operations Log</text>
                    <text x="350" y="510" fill="#94a3b8" fontSize="8" textAnchor="middle">Permissions, User Data</text>

                    {/* S3 Revision Store */}
                    <rect x="480" y="460" width="180" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="570" y="483" fill="#f59e0b" fontSize="11" fontWeight="700" textAnchor="middle">S3 Revision Store</text>
                    <text x="570" y="500" fill="#94a3b8" fontSize="9" textAnchor="middle">Version Snapshots</text>
                    <text x="570" y="510" fill="#94a3b8" fontSize="8" textAnchor="middle">Document History Archive</text>

                    {/* Elasticsearch */}
                    <rect x="690" y="460" width="160" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="770" y="483" fill="#10b981" fontSize="11" fontWeight="700" textAnchor="middle">Elasticsearch</text>
                    <text x="770" y="500" fill="#94a3b8" fontSize="9" textAnchor="middle">Document Search</text>
                    <text x="770" y="510" fill="#94a3b8" fontSize="8" textAnchor="middle">Full-Text Index</text>

                    {/* Monitoring */}
                    <rect x="50" y="540" width="400" height="50" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="1" strokeDasharray="4 2" />
                    <text x="250" y="562" fill="#6366f1" fontSize="10" fontWeight="600" textAnchor="middle">Monitoring: Prometheus + Grafana</text>
                    <text x="250" y="578" fill="#94a3b8" fontSize="9" textAnchor="middle">Op Latency, Convergence Lag, Connection Count, Error Rates</text>

                    {/* Session Manager */}
                    <rect x="480" y="540" width="370" height="50" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="1" strokeDasharray="4 2" />
                    <text x="665" y="562" fill="#6366f1" fontSize="10" fontWeight="600" textAnchor="middle">Document Session Manager</text>
                    <text x="665" y="578" fill="#94a3b8" fontSize="9" textAnchor="middle">Load/Unload Docs, Server Affinity, Failover</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Component-by-Component Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'WebSocket Gateway',
                      desc: 'Clients connect via persistent WebSocket connections. The gateway handles authentication (JWT verification on connection), connection lifecycle management, and routes operations to the correct document session server. Why WebSocket instead of HTTP long-polling or Server-Sent Events? WebSocket provides full-duplex, low-overhead communication. Each operation is tens of bytes — HTTP headers would be larger than the payload. At 6M ops/sec, the overhead difference is significant.',
                    },
                    {
                      title: 'OT/CRDT Engine (Document Session Servers)',
                      desc: 'The core of the system. Each active document has an in-memory session on exactly one server. The session maintains the current document state, the operation history buffer, and the transformation logic. When an operation arrives, it is transformed against concurrent operations, applied to the server state, assigned a version number, and broadcast to all other clients in the session. Why stateful servers instead of stateless? OT transformation requires knowledge of the current document state and recent operation history. Loading this from a database on every operation would add 5-10ms per operation, exceeding our 50ms latency budget.',
                    },
                    {
                      title: 'Presence Service',
                      desc: 'Tracks cursor positions, text selections, and online status of all users in a document session. Presence data is ephemeral — it is stored in Redis with a short TTL and is never persisted to disk. Why a separate service? Presence updates are high-frequency (2 per second per user) but low-value. If a presence update is lost, the next one arrives in 500ms. Separating presence from document operations ensures that presence traffic cannot interfere with the critical operation pipeline.',
                    },
                    {
                      title: 'Collaboration Event Bus (Kafka)',
                      desc: 'Decouples the real-time operation pipeline from downstream consumers: search indexing, analytics, version history snapshots, and notification triggers. Operations are published to Kafka after being applied. Why Kafka instead of direct service calls? The search indexer, analytics pipeline, and snapshot service have different throughput capacities. If the search indexer is slow, it should not slow down real-time editing. Kafka provides buffering, replay, and independent consumer scaling.',
                    },
                    {
                      title: 'Storage Layer (Polyglot Persistence)',
                      desc: 'Redis for session state and presence (ephemeral, sub-millisecond reads). PostgreSQL for document metadata, operation logs, and permissions (ACID guarantees, relational queries). S3 for version history snapshots (cheap, durable, infrequently accessed). Elasticsearch for full-text document search (inverted index, tokenization). Each store is chosen for its specific access pattern — no single database excels at all of them.',
                    },
                    {
                      title: 'Document Session Manager',
                      desc: 'Manages the lifecycle of document sessions: loading a document from PostgreSQL into memory when the first user connects, maintaining server affinity so all users editing the same document connect to the same OT server, handling failover when an OT server crashes (loading the document on a new server and reconnecting clients), and unloading dormant documents to free memory. Uses consistent hashing on document_id to determine server assignment.',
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

          {/* ============ SYNC PROTOCOL ============ */}
          <section id="sync-protocol">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Real-Time Synchronization Protocol
                </h2>
                <p>
                  The synchronization protocol defines how operations flow between clients and the server.
                  It must handle network latency, packet loss, reconnections, and out-of-order delivery while
                  maintaining the convergence invariant. We use a protocol inspired by Google Docs OT protocol
                  (published by Google in their 2010 Wave paper).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Client State Machine
                </h3>
                <p>
                  Each client maintains a state machine with three states. This state machine is the key to
                  understanding how the protocol handles the asynchronous nature of network communication.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Client State Machine</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`State 1: SYNCHRONIZED
  - Client and server are in agreement on the document state.
  - Client version matches server version.
  - When user makes an edit:
      → Apply operation locally (instant feedback)
      → Send operation to server
      → Transition to AWAITING_ACK

State 2: AWAITING_ACK
  - Client has sent an operation, waiting for server acknowledgment.
  - If server sends ACK for our operation:
      → Transition back to SYNCHRONIZED
  - If server sends someone else's operation:
      → Transform the incoming op against our pending op
      → Apply the transformed op locally
      → Stay in AWAITING_ACK
  - If user makes another edit while waiting:
      → Buffer the new operation
      → Transition to AWAITING_ACK_WITH_BUFFER

State 3: AWAITING_ACK_WITH_BUFFER
  - Client has one in-flight operation and one or more buffered operations.
  - If server sends ACK for our in-flight operation:
      → Compose all buffered operations into one
      → Send composed operation to server
      → Transition to AWAITING_ACK
  - If server sends someone else's operation:
      → Transform incoming op against in-flight op → op'
      → Transform op' against buffer → op''
      → Transform buffer against incoming op (the reverse)
      → Apply op'' locally
      → Stay in AWAITING_ACK_WITH_BUFFER
  - If user makes another edit:
      → Append to buffer
      → Stay in AWAITING_ACK_WITH_BUFFER`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Server-Side Operation Processing
                </h3>
                <p>
                  The server acts as the <strong>single source of truth</strong> for operation ordering. It assigns
                  each operation a monotonically increasing version number, ensuring a total order. This is the key
                  advantage of centralized OT over decentralized CRDTs.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Server-Side Processing (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function handleOperation(clientOp, clientVersion, sessionId):
    session = getDocumentSession(sessionId)
    serverVersion = session.currentVersion

    # Client may be behind — transform against missed operations
    if clientVersion < serverVersion:
        # Get all operations between client's version and server's version
        missedOps = session.getOperations(clientVersion, serverVersion)

        # Transform client's op against each missed op sequentially
        transformedOp = clientOp
        for missedOp in missedOps:
            transformedOp = transform(transformedOp, missedOp)

        clientOp = transformedOp

    # Apply the (possibly transformed) operation
    session.apply(clientOp)
    session.currentVersion += 1

    # Persist to operation log (async, batched for throughput)
    operationLog.append(sessionId, session.currentVersion, clientOp)

    # Send ACK to the originating client
    sendAck(clientOp.userId, session.currentVersion)

    # Broadcast transformed operation to all OTHER clients
    for client in session.clients:
        if client.userId != clientOp.userId:
            sendOperation(client, clientOp, session.currentVersion)

    # Publish to Kafka for downstream consumers
    kafka.publish("doc-operations", {
        documentId: sessionId,
        version: session.currentVersion,
        operation: clientOp
    })`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  WebSocket Message Protocol
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Message Type</th>
                        <th>Direction</th>
                        <th>Payload</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>op</td>
                        <td>Client → Server</td>
                        <td>version, ops array, client_id</td>
                        <td>Send local operations to server for transformation and broadcast</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ack</td>
                        <td>Server → Client</td>
                        <td>version</td>
                        <td>Acknowledge receipt and processing of client operation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>remote_op</td>
                        <td>Server → Client</td>
                        <td>version, ops array, user_id</td>
                        <td>Broadcast a transformed operation from another user</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>cursor</td>
                        <td>Bidirectional</td>
                        <td>user_id, block_id, offset, selection_end</td>
                        <td>Share cursor position and text selection</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>join</td>
                        <td>Client → Server</td>
                        <td>document_id, auth_token, last_known_version</td>
                        <td>Join a document editing session. Server sends missed operations if client is behind.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>sync</td>
                        <td>Server → Client</td>
                        <td>document_snapshot, version, active_users</td>
                        <td>Full document state sent on initial join or after a long disconnection</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ping/pong</td>
                        <td>Bidirectional</td>
                        <td>timestamp</td>
                        <td>Keep-alive and latency measurement (every 30 seconds)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Only One In-Flight Operation?</strong>
                    <br />
                    The protocol intentionally limits each client to one in-flight (unacknowledged) operation at a
                    time. Additional edits are buffered and composed into a single operation sent after the ACK.
                    This simplifies the transformation logic enormously: the server only needs to transform
                    the incoming operation against operations that happened after the client's known version. If
                    we allowed multiple in-flight operations, the transformation would need to account for the
                    ordering between the client's own in-flight operations, which leads to combinatorial complexity.
                    Google Docs uses this exact approach.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CURSOR & PRESENCE ============ */}
          <section id="cursor-presence">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">👥</span>
                  Cursor and Selection Tracking
                </h2>
                <p>
                  A collaborative editor must show where each user is working in the document. This includes
                  cursor positions (a blinking caret), text selections (highlighted ranges), and awareness
                  indicators (user avatars, typing indicators). This feature is what makes collaboration
                  feel "real-time" — without it, users would not know they are editing alongside others.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  The Cursor Transformation Problem
                </h3>
                <p>
                  Cursor positions are <strong>not static</strong> — they must be transformed whenever the
                  document changes. If User A's cursor is at position 10 and User B inserts 5 characters
                  at position 3, User A's cursor must shift to position 15. Without transformation, cursors
                  would drift to incorrect positions, confusing users.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Cursor Transformation Logic</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function transformCursor(cursor, operation):
    // cursor = { block_id, offset }
    // operation = insert_text | delete_text | insert_block | ...

    if operation.type == "insert_text":
        if cursor.block_id == operation.block_id:
            if cursor.offset > operation.offset:
                cursor.offset += operation.text.length
            // If cursor is before or at insertion point, no change

    elif operation.type == "delete_text":
        if cursor.block_id == operation.block_id:
            if cursor.offset > operation.offset + operation.length:
                cursor.offset -= operation.length
            elif cursor.offset > operation.offset:
                cursor.offset = operation.offset  // Cursor was inside deleted range

    elif operation.type == "delete_block":
        if cursor.block_id == operation.block_id:
            cursor = fallback_to_parent_block(cursor)  // Block was deleted

    return cursor

// Selection is two cursors (anchor + focus), both independently transformed
function transformSelection(selection, operation):
    return {
        anchor: transformCursor(selection.anchor, operation),
        focus: transformCursor(selection.focus, operation)
    }`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Presence Architecture
                </h3>
                <p>
                  Presence data flows through a separate channel from document operations. This separation
                  is critical: if the presence channel is slow or lossy, it must not affect the document
                  operation pipeline.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Presence Data</th>
                        <th>Update Frequency</th>
                        <th>Storage</th>
                        <th>Delivery Guarantee</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cursor Position</td>
                        <td>On every cursor move (throttled to 50ms)</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> with 10s TTL</td>
                        <td>Best-effort — if an update is lost, the next one arrives in under 100ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text Selection</td>
                        <td>On selection change (throttled to 100ms)</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> with 10s TTL</td>
                        <td>Best-effort — selections are ephemeral</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online/Offline Status</td>
                        <td>On connect/disconnect + 30s heartbeat</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> with 60s TTL</td>
                        <td>Eventually consistent — user appears offline after 60s of no heartbeats</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Typing Indicator</td>
                        <td>Debounced: show after 100ms of typing, hide after 2s of inactivity</td>
                        <td>In-memory only (not persisted)</td>
                        <td>Best-effort — purely cosmetic</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Color Assignment</td>
                        <td>On session join (one-time)</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> per document session</td>
                        <td>Deterministic — hash(user_id) mod color_palette.length</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Separate Presence from Operations?</strong>
                    <br />
                    Document operations require <strong>exactly-once, ordered delivery</strong> — losing or
                    reordering an operation would corrupt the document. Presence updates require{' '}
                    <strong>at-most-once, unordered delivery</strong> — a missed cursor update is harmless.
                    Mixing them in the same channel would force the entire pipeline to operate at the stricter
                    guarantee level, wasting resources. By separating them, we can use{' '}
                    <TechTooltip techId="redis">Redis Pub/Sub</TechTooltip> for presence (fast, lossy) and
                    the OT server's ordered operation log for document operations (reliable, ordered).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ OFFLINE & CONFLICT RESOLUTION ============ */}
          <section id="offline-conflict">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Offline Support and Conflict Resolution
                </h2>
                <p>
                  Users may lose connectivity while editing — on a plane, in a tunnel, or simply due to
                  a flaky Wi-Fi connection. The system must allow continued editing offline and seamlessly
                  merge changes when connectivity is restored. This is the scenario where CRDTs provide
                  the most value.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Offline Editing Strategy
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Detect Disconnection',
                      desc: 'Client detects loss of WebSocket connection (network error, ping timeout after 30s, or server-sent close frame). The client transitions to offline mode. The local document state, the last known server version, and all pending operations are preserved in IndexedDB (browser) or local SQLite (native apps).',
                    },
                    {
                      title: 'Continue Editing Locally',
                      desc: 'The client continues to accept user edits, applying them to the local document state and appending them to a local operation log. The editor feels completely normal — there is no indication of offline status except a subtle banner. Operations are tagged with a local sequence number and the last known server version at the time of disconnection.',
                    },
                    {
                      title: 'Reconnection and Sync',
                      desc: 'When connectivity is restored, the client sends a "sync" request with its last known server version. The server responds with all operations that happened since that version. The client must now reconcile: (a) transform all local offline operations against the server operations, (b) apply the server operations (transformed against local ops) to the local state, and (c) send the transformed local operations to the server.',
                    },
                    {
                      title: 'Conflict Resolution During Merge',
                      desc: 'The merge uses the same OT transformation functions as online editing, but applied in batch. If User A edited paragraph 3 offline while User B deleted paragraph 3 online, the transformation must handle this gracefully: A\'s edits to the deleted paragraph become no-ops, and A sees that their changes were lost because the paragraph no longer exists. A notification or visual indicator shows what was auto-merged.',
                    },
                    {
                      title: 'Verification and Convergence',
                      desc: 'After reconciliation, the client computes a checksum of its document state and compares it with the server\'s checksum for the same version. If they match, convergence is confirmed. If they diverge (a bug), the client falls back to fetching the full document snapshot from the server, discarding local state. This is a safety net — it should never trigger in a correct implementation.',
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
                  Conflict Scenarios and Resolution Strategies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Conflict Scenario</th>
                        <th>Resolution Strategy</th>
                        <th>User Experience</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Both users edit same paragraph</td>
                        <td>OT transformation preserves both edits. Character-level merge ensures both users' text appears in the document.</td>
                        <td>Seamless — both edits are preserved in their intended positions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User A edits a block User B deleted</td>
                        <td>A's edit operations on the deleted block become no-ops after transformation. The block remains deleted.</td>
                        <td>A is notified that their edits were lost because the target block was deleted. Undo can restore.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Both users move the same block</td>
                        <td>Last-writer-wins for block position. The server-ordered operation takes precedence.</td>
                        <td>The block may jump to an unexpected position. User can undo and re-move.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent formatting changes</td>
                        <td>Formatting marks are additive — both applied. If contradictory (bold and unbold), last-writer-wins.</td>
                        <td>Text may briefly flicker between formats. Final state is deterministic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User edits offline for hours</td>
                        <td>On reconnect, all offline operations are transformed against the full server history since disconnection. If transformation fails (too many conflicts), fall back to three-way merge.</td>
                        <td>A merge summary dialog shows what was auto-merged and what conflicts need manual resolution.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Long-Offline Problem</strong>
                    <br />
                    If a user edits offline for days, the operation history between their last known version and
                    the current server version could be millions of operations. Transforming against all of them
                    is computationally expensive. The solution: set a maximum offline divergence threshold (for example,
                    10,000 server operations). Beyond this, the client downloads the latest server snapshot and
                    performs a three-way merge (common ancestor, server state, client state) at the block level
                    rather than the character level. This is similar to a Git merge and may require manual conflict
                    resolution for heavily edited blocks.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ VERSION HISTORY ============ */}
          <section id="version-history">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📜</span>
                  Version History and Snapshots
                </h2>
                <p>
                  Version history allows users to view previous states of the document, understand who changed
                  what and when, and restore to any previous version. This is one of the most valued features
                  in collaborative editors — it provides a safety net against accidental deletion and a
                  transparency mechanism for team collaboration.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Snapshot Strategy
                </h3>
                <p>
                  Storing every single operation forever is impractical (52 TB/day from our capacity estimation).
                  Instead, we use a tiered storage strategy combining operation logs with periodic snapshots.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Retention</th>
                        <th>Granularity</th>
                        <th>Storage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Operations</td>
                        <td>Last 24 hours</td>
                        <td>Every individual operation</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> (in-memory buffer) + <TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recent Snapshots</td>
                        <td>Last 30 days</td>
                        <td>Snapshot every 100 operations or 5 minutes</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Archive Snapshots</td>
                        <td>Last 365 days</td>
                        <td>Snapshot every 1,000 operations or 1 hour</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> (Standard)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deep Archive</td>
                        <td>Indefinite</td>
                        <td>Daily snapshots only</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> (Glacier)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Undo/Redo: Per-User, Not Global
                </h3>
                <p>
                  Undo in a collaborative editor is fundamentally different from undo in a single-user editor.
                  When User A presses Ctrl+Z, they expect to undo <strong>their own last action</strong>,
                  not User B's last action. This requires tracking the authorship of every operation.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Per-User Undo Algorithm</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function handleUndo(userId, documentSession):
    # Find the most recent non-undone operation by this user
    userOps = documentSession.operationLog.filter(op => op.userId == userId && !op.undone)
    if userOps.isEmpty():
        return  # Nothing to undo

    lastOp = userOps.last()

    # Generate the inverse operation
    inverseOp = generateInverse(lastOp)
    # insert_text("hello", pos=5) → delete_text(pos=5, length=5)
    # delete_text(pos=5, length=3) → insert_text(deleted_text, pos=5)
    # add_mark(bold, 5, 10) → remove_mark(bold, 5, 10)

    # Transform the inverse against all operations that happened AFTER lastOp
    subsequentOps = documentSession.operationLog.after(lastOp.version)
    transformedInverse = inverseOp
    for op in subsequentOps:
        transformedInverse = transform(transformedInverse, op)

    # Apply the transformed inverse as a new operation
    documentSession.apply(transformedInverse)
    lastOp.undone = true  # Mark the original as undone

    # The inverse itself is a regular operation — it goes through the normal
    # OT pipeline and is broadcast to all clients.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Revision Timeline
                </h3>
                <p>
                  The revision timeline groups individual operations into meaningful revisions for display
                  in the version history UI. A revision is a set of related operations by the same user
                  within a time window.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Revision Grouping Logic</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Revision grouping rules:
1. Consecutive operations by the same user within 5 minutes → one revision
2. A gap of >5 minutes between operations → new revision
3. A different user's operation → new revision for that user
4. Named checkpoints (user clicks "Save version") → explicit revision boundary

Example timeline:
  Version 1-47:   Alice types paragraph (10:00 - 10:03) → Revision 1 "Alice edited"
  Version 48-52:  Bob fixes typo (10:04 - 10:04) → Revision 2 "Bob edited"
  Version 53-120: Alice adds section (10:05 - 10:12) → Revision 3 "Alice edited"
  Version 121:    Alice names version "Draft v2" → Revision 4 "Draft v2" (pinned)
  Version 122-200: Carol adds comments (10:30 - 10:45) → Revision 5 "Carol edited"

To restore to Revision 1:
  1. Load snapshot nearest to version 47
  2. Replay operations from snapshot version to 47
  3. Present the document state for preview
  4. If user confirms, generate inverse operations for versions 48-200
  5. Apply inverse operations (forward) to bring document from v200 to v47 state`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Forward-Apply Inverses Instead of Restoring the Snapshot?</strong>
                    <br />
                    Restoring by replacing the document with an old snapshot would instantly overwrite all other
                    users' cursors and in-progress edits. Instead, applying inverse operations through the OT
                    pipeline means the restoration is treated as a regular set of edits. Other users see the
                    changes flow through normally, their cursors transform correctly, and they can even undo the
                    restoration. This preserves the collaborative invariant.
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
                  The API has two layers: a REST API for document management (CRUD, sharing, history)
                  and a WebSocket API for real-time collaboration. REST handles the request-response
                  patterns; WebSocket handles the streaming, bidirectional operation flow.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  REST API Endpoints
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
                        <td><code>/api/v1/documents</code></td>
                        <td>Create a new document</td>
                        <td>Returns document ID and initial WebSocket URL. Template parameter optionally pre-populates content.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/documents/:id</code></td>
                        <td>Get document metadata and latest snapshot</td>
                        <td>Returns title, permissions, last modified, collaborators, and the latest content snapshot. Does NOT use the WebSocket channel — this is for initial page load.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/documents/:id/share</code></td>
                        <td>Share with users or generate link</td>
                        <td>Accepts email, permission level. Can generate a public link with view/edit/comment access. Uses PostgreSQL transaction to update document_permissions atomically.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/documents/:id/history</code></td>
                        <td>Get revision timeline</td>
                        <td>Returns grouped revisions with author, timestamp, and summary. Cursor-paginated for documents with thousands of revisions.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/documents/:id/history/:version</code></td>
                        <td>Get document at specific version</td>
                        <td>Loads nearest snapshot from S3, replays operations to target version. Cached in Redis for repeated access (common when user scrubs timeline).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/documents/:id/restore/:version</code></td>
                        <td>Restore to a previous version</td>
                        <td>Generates and applies inverse operations through the OT pipeline. Does not replace the document — it is a forward operation that other users see.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  API Response Example: Document with Collaborators
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "document": {
    "id": "doc_7f3a9b2e",
    "title": "Q1 2026 Product Roadmap",
    "owner": {
      "id": "user_abc123",
      "name": "Alice Chen",
      "avatar_url": "https://cdn.example.com/avatars/alice.jpg"
    },
    "created_at": "2026-01-15T09:00:00Z",
    "updated_at": "2026-02-16T14:23:17Z",
    "current_version": 4782,
    "size_bytes": 47320,
    "active_editors": [
      {
        "user_id": "user_abc123",
        "name": "Alice Chen",
        "color": "#3b82f6",
        "cursor": { "block_id": "blk_042", "offset": 15 }
      },
      {
        "user_id": "user_def456",
        "name": "Bob Martinez",
        "color": "#10b981",
        "cursor": { "block_id": "blk_017", "offset": 0 }
      }
    ],
    "websocket_url": "wss://collab.example.com/ws/doc_7f3a9b2e",
    "permissions": {
      "current_user": "edit",
      "shared_with": 5,
      "public_link": null
    }
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why a Specific WebSocket URL per Document?</strong>
                    <br />
                    The <code>websocket_url</code> encodes the document ID and routes the client to the specific
                    WebSocket gateway server that has affinity with the OT server hosting this document's session.
                    This avoids an extra hop: instead of connecting to a generic gateway that then routes internally,
                    the client connects directly to the right gateway. The URL is generated by the Document Session
                    Manager based on consistent hashing of the document ID.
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
                  A senior engineer anticipates failure modes. Collaborative editors have unique bottlenecks
                  that differ from typical web applications. The stateful nature of document sessions and
                  the real-time latency requirements create failure modes that would not exist in a stateless
                  REST API.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OT Server Memory Exhaustion</td>
                        <td>Too many active document sessions loaded in memory on one server</td>
                        <td>LRU eviction of idle sessions (no edits for 10 minutes). Limit of 5,000 active sessions per server. Session Manager rebalances when a server exceeds 80% memory.</td>
                        <td>Server OOM crash. All document sessions on that server are lost, requiring reload from PostgreSQL (5-10s recovery per document).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket Connection Storm</td>
                        <td>Thousands of users open the same viral document simultaneously (e.g., company-wide announcement)</td>
                        <td>Connection rate limiting per document (max 100 editors, additional users get read-only view). Queue excess connections. Horizontal scaling of WebSocket gateways.</td>
                        <td>Gateway overload, dropped connections for users in other documents on the same gateway.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OT Transformation Backlog</td>
                        <td>100 users typing simultaneously generates 500 ops/sec. Each op must be transformed against concurrent ops.</td>
                        <td>Operation batching: collect operations for 10ms windows, transform as a batch. Compose consecutive same-user operations before transformation. Cap at 100 concurrent editors.</td>
                        <td>Operation latency exceeds 50ms target. Users experience visible lag between typing and seeing their own text appear.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large Document Performance</td>
                        <td>Documents approaching the 10MB / 5M character limit. OT operations on very long text spans become slow.</td>
                        <td>Block-level operation scoping: operations reference a block_id, so transformation only considers operations on the same block. A 10MB document with 500 blocks means each block is approximately 20KB — manageable.</td>
                        <td>Typing latency increases linearly with document size, becoming unusable beyond 1M characters.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL Operation Log Growth</td>
                        <td>6M ops/sec globally means billions of rows per day in the operations table</td>
                        <td>Partition operations table by document_id and version range. Compact old operations into snapshots (delete ops older than 24h once a snapshot exists). Archive snapshots to <TechTooltip techId="s3">S3</TechTooltip>.</td>
                        <td>Database disk full. Query performance degrades as table grows. Index maintenance becomes expensive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server Failover Latency</td>
                        <td>OT server crashes, and all document sessions on it must be re-established on other servers</td>
                        <td>Standby replicas: each active session has a warm standby on a different server that receives operation log updates via <TechTooltip techId="kafka">Kafka</TechTooltip>. Failover time: 1-2 seconds. Clients auto-reconnect via the WebSocket reconnection protocol.</td>
                        <td>Users experience 5-10 seconds of "disconnected" state while sessions are rebuilt from PostgreSQL. Some in-flight operations may be lost if not yet persisted.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Strategy</strong>
                    Proactively discussing the stateful nature of OT servers as a bottleneck demonstrates
                    deep understanding. Say: "The biggest operational risk in this design is OT server failures
                    because document sessions are stateful. Here is how I would mitigate it with warm standby
                    replicas..." This signals senior-level thinking about reliability.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OT over pure CRDTs for online editing</td>
                        <td>Lower memory overhead (no per-character IDs), simpler document model, better intent preservation</td>
                        <td>Requires a central server per document session. Cannot do true peer-to-peer editing.</td>
                        <td>Our system already has servers. The 2-5x memory overhead of CRDTs at 1M active documents would cost millions in additional RAM. OT's central server is a natural fit for our architecture.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stateful OT servers</td>
                        <td>Sub-50ms operation latency (no database round-trip per operation)</td>
                        <td>Server affinity required. Failover is more complex than stateless services. Cannot simply add servers and load-balance.</td>
                        <td>The 50ms latency target is non-negotiable for a good editing experience. Stateless OT (loading document from DB on every operation) would add 5-10ms per operation, potentially exceeding the budget under load.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Operation log + snapshots (not just snapshots)</td>
                        <td>Fine-grained version history, per-user undo, ability to replay any time range</td>
                        <td>Significantly more storage (52 TB/day of raw operations). Requires compaction and tiered storage management.</td>
                        <td>Version history and per-user undo are core features. Without the operation log, we could only offer "save points" like traditional desktop editors, losing the collaborative advantage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate presence from operations</td>
                        <td>Document operations have exactly-once ordered delivery. Presence has low overhead best-effort delivery.</td>
                        <td>Two communication channels to maintain. Cursor positions may briefly lag behind document state.</td>
                        <td>Mixing them would force presence to have the same reliability guarantees as operations, wasting bandwidth and adding complexity. A 100ms cursor lag is imperceptible to humans.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Block-level operation scoping</td>
                        <td>OT transformation is O(n) where n is operations within a block, not the entire document. Documents can grow large without performance degradation.</td>
                        <td>Cross-block operations (e.g., selecting text across two paragraphs) require decomposition into multiple block-level operations.</td>
                        <td>Without block scoping, transformation cost grows with document size — a 10MB document would have unacceptable latency. Block scoping keeps each transformation local (approximately 20KB per block).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL over Cassandra for operations</td>
                        <td>ACID transactions for operation ordering. Strong consistency within a document. Rich query capabilities for version history.</td>
                        <td>Write throughput is lower than Cassandra. Requires sharding for 6M ops/sec globally.</td>
                        <td>Operations within a document must be strictly ordered (version 1, 2, 3...). Cassandra's eventual consistency could deliver operations out of order, breaking the OT algorithm. PostgreSQL's sequential consistency is the correct choice for this access pattern.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Max 100 concurrent editors per document</td>
                        <td>Bounded operation fan-out. Single-server document sessions. Predictable performance.</td>
                        <td>Cannot support all-hands meetings with 1000+ people editing simultaneously.</td>
                        <td>Documents with 100+ editors are extremely rare and typically abuse cases (a shared company doc used as a chat room). For view-only access, there is no limit — only editing is capped.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem Application</strong>
                    <br />
                    The collaborative editor is a <strong>CP system within a document session</strong> (operations
                    are strictly ordered by the central OT server) but an <strong>AP system across the broader
                    infrastructure</strong> (offline clients can continue editing, sacrificing consistency for
                    availability). This dual nature is deliberate: within a live editing session, users expect
                    immediate consistency (I see your edit right after you make it). During network partitions,
                    users expect to keep working (availability), accepting that reconciliation will happen later
                    (eventual consistency).
                    <br /><br />
                    The <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> operation log is the ground
                    truth. Even if the OT server crashes, no acknowledged operation is lost because it has been
                    persisted to the operation log before the acknowledgment is sent to the client.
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
                  <li><span>1.</span>"Real Differences between OT and CRDT for Co-Editors" by Xiao Lv et al. (2019) — Academic comparison of OT and CRDT approaches</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapter 5 on replication and conflict resolution</li>
                  <li><span>3.</span>"Google Docs: Operational Transformation" — Google Research internal paper on the OT protocol used in Google Docs</li>
                  <li><span>4.</span>"CRDT: Conflict-free Replicated Data Types" by Marc Shapiro et al. (2011) — Foundational paper on CRDTs</li>
                  <li><span>5.</span>"Yjs: A Framework for Shared Editing" — Open-source CRDT library used by many collaborative editors</li>
                  <li><span>6.</span>"Automerge: A JSON-like Data Structure for Building Collaborative Applications" by Martin Kleppmann</li>
                  <li><span>7.</span>"How Figma's Multiplayer Technology Works" — Figma Engineering Blog on their CRDT-based approach</li>
                  <li><span>8.</span>"System Design Interview Vol. 2" by Alex Xu — Chapter on collaborative editing systems</li>
                  <li><span>9.</span>"Jupiter: A Multi-User Editor for the Web" by Nichols et al. — Original OT algorithm that Google Docs is based on</li>
                  <li><span>10.</span>"Peritext: A CRDT for Rich Text Collaboration" by Ink and Switch — How to apply CRDTs to rich text with formatting</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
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

export default CollaborativeEditor;
