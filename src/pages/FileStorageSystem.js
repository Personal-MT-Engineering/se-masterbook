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
  { id: 'chunking', label: 'File Chunking & Deduplication' },
  { id: 'sync-engine', label: 'Sync Engine' },
  { id: 'metadata', label: 'Metadata Service' },
  { id: 'block-storage', label: 'Block Storage & Replication' },
  { id: 'notifications', label: 'Notification & Real-Time Updates' },
  { id: 'bandwidth', label: 'Bandwidth Optimization' },
  { id: 'database', label: 'Database Design' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function FileStorageSystem() {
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
            <h1 className="problem-detail__title">Design a File Storage System (like Dropbox)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Dropbox, Google, Microsoft, Box, Apple</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--database">Database</span>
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
                    <span className="summary-box__item-value">Design a cloud file storage and synchronization platform</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">700M+ users, 15B+ files, 1.2 exabytes of data</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">File chunking, delta sync, conflict resolution, deduplication</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Chunk-based storage, S3, PostgreSQL, Redis, Kafka, WebSocket</span>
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
                  A cloud file storage system like Dropbox allows users to store files in the cloud, synchronize
                  them across multiple devices, and share them with others. Dropbox launched in 2007 and now
                  serves over <strong>700 million registered users</strong> storing more than{' '}
                  <strong>1.2 exabytes</strong> of data across <strong>15 billion files</strong>.
                </p>
                <p>
                  The fundamental challenge is deceptively simple: keep a folder on your computer in sync with
                  the cloud. But at scale, this requires solving some of the hardest problems in distributed
                  systems: conflict resolution when two users edit the same file simultaneously, efficient
                  bandwidth usage when only a few bytes in a 10GB file change, and deduplication when millions
                  of users upload the same popular attachment.
                </p>
                <p>
                  Designing a file storage system is a premier system design interview question because it touches
                  on chunking algorithms, distributed consensus, storage economics, real-time notifications, and
                  the interplay between client-side and server-side logic. Unlike most system design problems
                  where the client is a thin layer, here the desktop client is a critical component of the architecture.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying the scope with your interviewer. "File storage system" can mean anything
                    from a simple backup tool to a full collaboration suite. Focus first on core sync (upload,
                    download, sync across devices), then expand to sharing, versioning, and collaboration if
                    time permits.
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
                  mental model a senior engineer or interviewer expects you to follow, step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Before thinking about servers, databases, or any technology, ask: <strong>what does the
                  system actually do?</strong> Strip away the brand name and reduce it to fundamental
                  operations. A file storage system, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Write path:</strong> A user saves or modifies a file on their local machine, and the change propagates to the cloud.</li>
                  <li><strong>Read path:</strong> A user opens a file or syncs a new device, and the latest version is downloaded from the cloud.</li>
                  <li><strong>Sync path:</strong> Changes from one device propagate to all other devices linked to the same account, maintaining a consistent view of the file system.</li>
                  <li><strong>Share path:</strong> A user grants another user access to a file or folder, creating a shared namespace that syncs independently for each participant.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: unlike most web applications that are read-heavy,
                  a file storage system is <strong>write-heavy during active work sessions</strong>. A user editing
                  a document may save every few seconds, generating continuous writes. Meanwhile, reads happen
                  primarily during initial sync or when a shared collaborator opens the file. The write-to-read
                  ratio during active editing can be 10:1 or higher.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When a candidate recognizes that the client-side component (the desktop app watching for file
                    changes) is just as architecturally important as the server, the interviewer knows they
                    understand the problem deeply. Most candidates focus only on the server; strong candidates
                    design the client-server protocol as a unified system.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all features are equally difficult. We rank sub-problems by complexity to know
                  where to spend our design time:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It is Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sync Engine & Conflict Resolution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>When two users edit the same file offline and reconnect simultaneously, the system must detect the conflict, determine which changes can be merged, and resolve gracefully without data loss. This is a distributed consensus problem with no perfect solution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>File Chunking & Delta Sync</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>When a user modifies 1 byte of a 10GB file, uploading the entire file wastes bandwidth. We need to split files into chunks, detect which chunks changed, and transmit only the deltas. The chunking boundary algorithm must be content-aware to avoid cascade effects.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deduplication at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Millions of users upload the same email attachments, OS installer files, and shared documents. Storing N copies wastes petabytes. Content-addressable storage using cryptographic hashes can achieve 60-70% dedup ratios, but the lookup index must handle billions of entries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata Management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>A hierarchical file tree with versioning, permissions, and sharing creates complex relational data. Must support fast lookups (list directory contents) and transactional updates (rename a folder with 10,000 children atomically).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Economics</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>At 1.2 exabytes, even a 1% storage cost reduction saves millions per year. Hot/cold tiering, erasure coding vs. replication, and compression all affect the bottom line.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Authentication & Sharing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood ACL-based permissions. Standard OAuth for authentication. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The sync engine and chunking algorithm are the hardest problems.
                  This is where 60% of your design time should go. An interviewer asking "Design Dropbox" wants
                  to hear you reason through delta sync and conflict resolution, not describe a generic REST API.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We do not pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>15 billion files with metadata</strong> — Each file has a path, permissions, version history,
                    and chunk manifest. At ~1KB of metadata per file, that is 15TB of metadata alone. A single
                    PostgreSQL instance handles ~2TB comfortably. We need sharding or a distributed metadata store.
                  </li>
                  <li>
                    <strong>1.2 exabytes of raw data</strong> — No filesystem or block storage handles this.
                    We need object storage (<TechTooltip techId="s3">S3</TechTooltip>) with multi-region replication
                    and lifecycle tiering to manage cost.
                  </li>
                  <li>
                    <strong>Billions of sync operations per day</strong> — When a user saves a file, the change must
                    propagate to all linked devices within seconds. Long polling or WebSocket connections for 100M+
                    concurrent connected clients require a dedicated notification infrastructure.
                  </li>
                  <li>
                    <strong>Bandwidth is the primary bottleneck</strong> — Unlike Instagram where compute is the
                    bottleneck, Dropbox is bandwidth-constrained. Every byte saved through delta sync and
                    compression directly impacts both user experience and infrastructure cost.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    content-defined chunking instead of fixed-size chunking not because it is more sophisticated,
                    but because fixed-size chunking breaks when a single byte is inserted at the beginning of a
                    file — every chunk boundary shifts, forcing re-upload of the entire file. The constraint
                    (bandwidth efficiency) forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we can reason about architecture. We have three broad options:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolith</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>The sync engine, metadata service, block storage, and notification system have completely different scaling profiles. A notification service handling millions of WebSocket connections cannot share a process with CPU-intensive chunk hashing. Coupling them in a monolith wastes resources and creates deployment risk.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA (Service-Oriented)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better than monolith, but SOA typically implies shared databases and heavyweight protocols. The metadata service needs ACID transactions while the block service needs raw throughput — sharing a database would bottleneck both.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Independent services with independent data stores. The Sync Engine scales based on connected clients, the Block Service scales based on storage throughput, and the Notification Service scales based on concurrent WebSocket connections. Each team owns their service end-to-end with independent deployment cycles.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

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
                      desc: 'Draw the boxes and arrows. Identify the client daemon, sync engine, metadata service, block storage, and notification service. This gives the interviewer (and you) a mental map of data flow.',
                    },
                    {
                      title: 'Deep-Dive: Chunking & Delta Sync',
                      desc: 'The core differentiator. Design the content-defined chunking algorithm, deduplication index, and delta sync protocol. This is where you prove depth.',
                    },
                    {
                      title: 'Sync Engine & Conflict Resolution',
                      desc: 'How do we detect changes, order them, and resolve conflicts? This requires understanding vector clocks, operational transform, or last-writer-wins semantics.',
                    },
                    {
                      title: 'Database Schema & Access Patterns',
                      desc: 'Define the metadata model for files, chunks, users, and permissions. The access pattern (list directory, get chunk manifest) drives the schema.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can the dedup index fit in memory? Does the metadata store handle the write throughput? Numbers catch wishful thinking.',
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
                    Many candidates treat "Design Dropbox" as "Design a file upload API." They describe a REST
                    endpoint that accepts file uploads and stores them in S3. This misses the entire point.
                    The hard part is not uploading files — it is keeping them in sync across devices with
                    minimal bandwidth, handling conflicts, and deduplicating storage at exabyte scale.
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
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Users can upload, download, and delete files</li>
                      <li>Files sync automatically across all linked devices</li>
                      <li>Users can share files and folders with specific permissions (view, edit)</li>
                      <li>File versioning — users can view and restore previous versions</li>
                      <li>Offline editing with automatic sync when connectivity resumes</li>
                      <li>Real-time notifications when shared files are modified</li>
                      <li>Support for files up to 50GB in size</li>
                      <li>Folder hierarchy with nested directory support</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime SLA)</li>
                      <li>Strong consistency for metadata (file tree must never be stale)</li>
                      <li>Eventual consistency acceptable for file content propagation</li>
                      <li>Low sync latency — changes visible on other devices within 5 seconds</li>
                      <li>Bandwidth efficiency — only transfer changed portions of files</li>
                      <li>Durability — 11 nines (99.999999999%) data durability</li>
                      <li>Support for 100M+ concurrent connected clients</li>
                      <li>Handle files of any type (binary, text, media)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Strong consistency for metadata"</strong> — This means when a user renames a file,
                    every device must see the new name before seeing any content changes to that file. If metadata
                    were eventually consistent, a device could try to write chunks to a file that was already
                    deleted on another device. This forces us to use a strongly consistent metadata store
                    (<TechTooltip techId="postgresql">PostgreSQL</TechTooltip>) rather than an eventually
                    consistent one like Cassandra.
                    <br /><br />
                    <strong>"Bandwidth efficiency"</strong> — This single requirement drives the most complex
                    part of the design: content-defined chunking and delta sync. Without this requirement,
                    we could simply re-upload entire files on every change — dramatically simpler but
                    unusable for users with large files on slow connections.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on core file sync and storage. We will not cover real-time
                    collaborative editing (Google Docs style), mobile-specific optimizations, or admin/audit
                    features in detail, but will note how they fit into the architecture.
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
                  Back-of-the-envelope calculations are not just an interview ritual — they are
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number below
                  directly disqualifies certain approaches and forces specific technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">700M</div>
                    <div className="estimation-card__label">Registered Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100M</div>
                    <div className="estimation-card__label">Daily Active</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1.2 EB</div>
                    <div className="estimation-card__label">Total Storage</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~12K</div>
                    <div className="estimation-card__label">Upload QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Files per User</td>
                        <td>15B files / 700M users</td>
                        <td><code>~21 files</code></td>
                        <td>Power users store 100K+ files. The distribution is heavily skewed — design for the long tail.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Upload Volume</td>
                        <td>100M DAU x 5 syncs x 2MB avg</td>
                        <td><code>~1 PB/day</code></td>
                        <td>With dedup (60% ratio), net new storage is ~400TB/day. Still massive — S3-class storage required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Upload QPS</td>
                        <td>1B daily syncs / 86,400s</td>
                        <td><code>~12,000</code></td>
                        <td>Each sync involves multiple chunk uploads. Actual chunk upload QPS is 12K x 5 chunks avg = 60K QPS.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata Size</td>
                        <td>15B files x 1KB metadata</td>
                        <td><code>~15 TB</code></td>
                        <td>Fits in a sharded PostgreSQL cluster (10 shards x 1.5TB each). Single-instance PostgreSQL cannot handle this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chunk Index Size</td>
                        <td>15B files x 5 chunks x 40B per entry</td>
                        <td><code>~3 TB</code></td>
                        <td>The dedup index maps chunk hashes to storage locations. At 3TB, it does not fit in RAM — needs a distributed store.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bandwidth Savings</td>
                        <td>Delta sync saves ~90% vs full upload</td>
                        <td><code>~900 TB/day saved</code></td>
                        <td>Without delta sync, bandwidth costs would be 10x higher. This single optimization justifies the chunking complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Connections</td>
                        <td>100M DAU x 2.5 devices avg</td>
                        <td><code>~250M</code></td>
                        <td>Each connected client maintains a persistent connection for real-time notifications. Need dedicated notification infrastructure.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Bandwidth-Bound System</strong>
                    Unlike Instagram (compute-bound) or Twitter (memory-bound for feeds), Dropbox is
                    <strong> bandwidth-bound</strong>. The most impactful optimization is reducing bytes
                    transferred. Every architectural decision — chunking, dedup, compression, delta sync —
                    exists to minimize bandwidth. If you can only discuss one deep-dive topic in the
                    interview, make it the chunking and delta sync mechanism.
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
                  Every box in the architecture diagram exists because a specific constraint demands it.
                  Here we trace the logical chain from problem to solution for each major component.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why a Desktop Client Daemon?',
                      desc: 'Constraint: Files change on the local filesystem. We need to detect changes instantly without polling the entire directory tree. A background daemon uses OS-level file system watchers (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows) to receive push notifications when any file changes. Without this, we would need to periodically scan all files and compare checksums — O(N) work for every sync check, which is too slow for users with 100K+ files.',
                    },
                    {
                      title: 'Why a Sync Engine (separate from the API)?',
                      desc: 'Constraint: Sync is stateful and bidirectional. A REST API is request-response (stateless). The sync engine maintains the state of what each client has seen (a sync cursor), orchestrates the upload/download of changed chunks, handles retry and resume for interrupted transfers, and resolves conflicts. This is fundamentally different from a CRUD API and needs its own service with persistent connections to clients.',
                    },
                    {
                      title: 'Why Content-Defined Chunking (not fixed-size)?',
                      desc: 'Constraint: When a user inserts 10 bytes at the beginning of a file, every fixed-size chunk boundary shifts, causing all chunks to be re-uploaded. Content-defined chunking uses a rolling hash (Rabin fingerprint) to set boundaries based on file content. An insertion only affects the chunk containing the insertion point — all other chunks remain identical. This reduces re-upload from 100% of the file to ~1 chunk (~4MB). At 1PB/day of uploads, this saves hundreds of terabytes of bandwidth daily.',
                    },
                    {
                      title: 'Why a Separate Metadata Service?',
                      desc: 'Constraint: File tree operations (list directory, rename folder, check permissions) require ACID transactions and complex queries (recursive CTEs for nested folders). Block storage operations require raw sequential throughput. These are fundamentally different workloads. The metadata service uses PostgreSQL for transactional correctness; the block service uses S3 for unlimited object storage. Coupling them would mean choosing a database that is mediocre at both tasks instead of excellent at one.',
                    },
                    {
                      title: 'Why Kafka for Event Propagation?',
                      desc: 'Constraint: When a file changes, 5+ things must happen: update metadata, notify other devices, update sharing permissions, log audit trail, trigger webhooks. If the sync engine called each service synchronously, a slow notification service would block the entire upload. Kafka decouples these: the sync engine publishes one "file_changed" event, and each downstream service consumes it independently. If the audit service is down, uploads continue unaffected.',
                    },
                    {
                      title: 'Why S3 for Block Storage (not a custom filesystem)?',
                      desc: 'Constraint: 1.2 exabytes with 11 nines durability. Dropbox originally built their own block storage (Magic Pocket) because S3 costs were too high at their scale ($20M+/year savings). For our design, S3 provides the right abstraction: unlimited capacity, built-in replication across availability zones, lifecycle policies for tiering, and pay-per-use pricing. At smaller scale, S3 is the correct choice. At Dropbox-scale (exabytes), building custom storage becomes economically justified.',
                    },
                    {
                      title: 'Why a Dedicated Notification Service?',
                      desc: 'Constraint: 250M concurrent connections, each waiting for real-time updates. WebSocket connections are long-lived and memory-intensive (~10KB per connection). At 250M connections with 10KB each, that is 2.5TB of connection state. This must be handled by dedicated servers optimized for connection management (event-loop based, minimal per-connection overhead), separate from the CPU-intensive sync and chunking logic.',
                    },
                    {
                      title: 'Why Redis for the Dedup Index?',
                      desc: 'Constraint: Before uploading a chunk, the client sends its hash. The server must check if this hash already exists in storage (dedup lookup). At 60K chunk uploads per second, this lookup must be sub-millisecond. The dedup index has ~75 billion entries (15B files x 5 chunks). With a 40-byte entry (32B hash + 8B pointer), that is 3TB — too large for a single Redis instance but fits in a Redis cluster with 30 nodes at 128GB each. The alternative (PostgreSQL B-tree index) would add 5-10ms per lookup, creating a 300-600ms overhead per file upload.',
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
                    Notice that we did not start with "let us use Kafka" or "let us use Redis." We started
                    with constraints (bandwidth, latency, consistency) and derived the technology choices.
                    This is the difference between a junior engineer who lists technologies and a senior
                    engineer who justifies them. In an interview, the justification IS the answer.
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
                  uses a layered architecture where the desktop client is a first-class component,
                  not just a thin consumer of REST APIs.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 720" style={{ width: '100%', maxWidth: 900, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                    {/* Title */}
                    <text x="450" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">File Storage System — High-Level Architecture</text>

                    {/* Client Layer */}
                    <rect x="30" y="55" width="840" height="75" rx="10" fill="rgba(99, 102, 241, 0.08)" stroke="rgba(99, 102, 241, 0.25)" strokeDasharray="6,3" />
                    <text x="50" y="75" fill="#818cf8" fontSize="11" fontWeight="600">CLIENT LAYER</text>
                    <rect x="60" y="85" width="160" height="36" rx="8" fill="rgba(99, 102, 241, 0.18)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="140" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">Desktop Client</text>
                    <rect x="250" y="85" width="160" height="36" rx="8" fill="rgba(99, 102, 241, 0.18)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="330" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">File Watcher</text>
                    <rect x="440" y="85" width="160" height="36" rx="8" fill="rgba(99, 102, 241, 0.18)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="520" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">Chunking Engine</text>
                    <rect x="630" y="85" width="160" height="36" rx="8" fill="rgba(99, 102, 241, 0.18)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="710" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">Local Index DB</text>

                    {/* Arrow from Client to Sync Engine */}
                    <line x1="450" y1="130" x2="450" y2="160" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />
                    <defs>
                      <marker id="arrowBlue" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowPurple" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#a78bfa" />
                      </marker>
                      <marker id="arrowOrange" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                    </defs>

                    {/* Sync Engine */}
                    <rect x="300" y="160" width="300" height="45" rx="10" fill="rgba(96, 165, 250, 0.18)" stroke="#60a5fa" strokeWidth="2" />
                    <text x="450" y="187" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">Sync Engine</text>

                    {/* Arrow from Sync Engine to API Gateway */}
                    <line x1="450" y1="205" x2="450" y2="235" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* API Gateway */}
                    <rect x="300" y="235" width="300" height="45" rx="10" fill="rgba(16, 185, 129, 0.18)" stroke="#10b981" strokeWidth="2" />
                    <text x="450" y="262" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">API Gateway (Auth, Rate Limit, Routing)</text>

                    {/* Arrows from API Gateway to services */}
                    <line x1="350" y1="280" x2="170" y2="325" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                    <line x1="450" y1="280" x2="450" y2="325" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                    <line x1="550" y1="280" x2="730" y2="325" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* Service Layer */}
                    <rect x="30" y="315" width="840" height="85" rx="10" fill="rgba(16, 185, 129, 0.05)" stroke="rgba(16, 185, 129, 0.2)" strokeDasharray="6,3" />
                    <text x="50" y="335" fill="#10b981" fontSize="11" fontWeight="600">SERVICE LAYER</text>

                    <rect x="60" y="345" width="200" height="42" rx="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="160" y="371" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">Metadata Service</text>

                    <rect x="290" y="345" width="200" height="42" rx="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="390" y="371" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">Block Service</text>

                    <rect x="520" y="345" width="200" height="42" rx="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="620" y="371" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">Notification Service</text>

                    {/* Notification Service arrow back up to client */}
                    <line x1="750" y1="366" x2="810" y2="366" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="5,3" />
                    <line x1="810" y1="130" x2="810" y2="366" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowPurple)" />
                    <text x="825" y="250" fill="#a78bfa" fontSize="9" fontWeight="500" transform="rotate(90, 825, 250)">WebSocket / Long Poll</text>

                    {/* Kafka Event Bus */}
                    <rect x="300" y="420" width="300" height="40" rx="10" fill="rgba(245, 158, 11, 0.18)" stroke="#f59e0b" strokeWidth="2" />
                    <text x="450" y="445" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">Kafka Event Bus</text>

                    {/* Arrows from services to Kafka */}
                    <line x1="160" y1="387" x2="350" y2="425" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowOrange)" />
                    <line x1="390" y1="387" x2="420" y2="420" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowOrange)" />
                    <line x1="620" y1="387" x2="550" y2="425" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowOrange)" />

                    {/* Data Layer */}
                    <rect x="30" y="485" width="840" height="220" rx="10" fill="rgba(239, 68, 68, 0.04)" stroke="rgba(239, 68, 68, 0.15)" strokeDasharray="6,3" />
                    <text x="50" y="505" fill="#ef4444" fontSize="11" fontWeight="600">DATA LAYER</text>

                    {/* PostgreSQL */}
                    <rect x="50" y="520" width="150" height="55" rx="8" fill="rgba(96, 165, 250, 0.12)" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="125" y="542" textAnchor="middle" fill="#60a5fa" fontSize="11" fontWeight="700">PostgreSQL</text>
                    <text x="125" y="562" textAnchor="middle" fill="#94a3b8" fontSize="10">(Metadata, Users)</text>

                    {/* Redis Dedup Index */}
                    <rect x="220" y="520" width="150" height="55" rx="8" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="295" y="542" textAnchor="middle" fill="#ef4444" fontSize="11" fontWeight="700">Redis Cluster</text>
                    <text x="295" y="562" textAnchor="middle" fill="#94a3b8" fontSize="10">(Dedup Index, Cache)</text>

                    {/* S3 Object Storage */}
                    <rect x="390" y="520" width="150" height="55" rx="8" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="465" y="542" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Object Storage (S3)</text>
                    <text x="465" y="562" textAnchor="middle" fill="#94a3b8" fontSize="10">(File Chunks)</text>

                    {/* CDN */}
                    <rect x="560" y="520" width="150" height="55" rx="8" fill="rgba(167, 139, 250, 0.12)" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="635" y="542" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="700">CDN</text>
                    <text x="635" y="562" textAnchor="middle" fill="#94a3b8" fontSize="10">(Edge Caching)</text>

                    {/* Elasticsearch */}
                    <rect x="730" y="520" width="130" height="55" rx="8" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="795" y="542" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">Elasticsearch</text>
                    <text x="795" y="562" textAnchor="middle" fill="#94a3b8" fontSize="10">(File Search)</text>

                    {/* Arrows from Kafka to data stores */}
                    <line x1="380" y1="460" x2="125" y2="518" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#arrowBlue)" />
                    <line x1="420" y1="460" x2="295" y2="518" stroke="#ef4444" strokeWidth="1.2" />
                    <line x1="450" y1="460" x2="465" y2="518" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#arrowGreen)" />
                    <line x1="520" y1="460" x2="795" y2="518" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowOrange)" />

                    {/* Storage Tiers */}
                    <rect x="50" y="600" width="250" height="45" rx="8" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                    <text x="175" y="618" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="600">HOT TIER (SSD) — Frequently Accessed</text>
                    <text x="175" y="635" textAnchor="middle" fill="#94a3b8" fontSize="9">Last 30 days, $0.023/GB/mo</text>

                    <rect x="325" y="600" width="250" height="45" rx="8" fill="rgba(96, 165, 250, 0.08)" stroke="rgba(96, 165, 250, 0.3)" strokeWidth="1" />
                    <text x="450" y="618" textAnchor="middle" fill="#60a5fa" fontSize="10" fontWeight="600">WARM TIER (HDD) — Infrequent Access</text>
                    <text x="450" y="635" textAnchor="middle" fill="#94a3b8" fontSize="9">30-90 days, $0.0125/GB/mo</text>

                    <rect x="600" y="600" width="260" height="45" rx="8" fill="rgba(167, 139, 250, 0.08)" stroke="rgba(167, 139, 250, 0.3)" strokeWidth="1" />
                    <text x="730" y="618" textAnchor="middle" fill="#a78bfa" fontSize="10" fontWeight="600">COLD TIER (Archive) — Rare Access</text>
                    <text x="730" y="635" textAnchor="middle" fill="#94a3b8" fontSize="9">90+ days, $0.004/GB/mo</text>

                    {/* Arrow from S3 to tiers */}
                    <line x1="465" y1="575" x2="175" y2="598" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                    <line x1="465" y1="575" x2="450" y2="598" stroke="rgba(96, 165, 250, 0.4)" strokeWidth="1" />
                    <line x1="465" y1="575" x2="730" y2="598" stroke="rgba(167, 139, 250, 0.4)" strokeWidth="1" />

                    {/* Data flow labels */}
                    <text x="415" y="152" fill="#60a5fa" fontSize="9" fontWeight="500">Chunks + Metadata</text>
                    <text x="415" y="227" fill="#60a5fa" fontSize="9" fontWeight="500">HTTPS / gRPC</text>

                    {/* Legend */}
                    <rect x="50" y="665" width="10" height="10" rx="2" fill="#60a5fa" />
                    <text x="65" y="674" fill="#94a3b8" fontSize="9">Metadata Flow</text>
                    <rect x="170" y="665" width="10" height="10" rx="2" fill="#10b981" />
                    <text x="185" y="674" fill="#94a3b8" fontSize="9">Data Flow</text>
                    <rect x="270" y="665" width="10" height="10" rx="2" fill="#f59e0b" />
                    <text x="285" y="674" fill="#94a3b8" fontSize="9">Event Flow</text>
                    <rect x="370" y="665" width="10" height="10" rx="2" fill="#a78bfa" />
                    <text x="385" y="674" fill="#94a3b8" fontSize="9">Notification Flow</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer (Desktop Daemon)',
                      desc: 'The desktop client is not a thin wrapper around REST calls. It is a sophisticated application that watches the filesystem for changes, splits files into content-defined chunks, computes rolling hashes for deduplication, maintains a local SQLite index of known chunks, and manages upload/download queues with retry logic. The client does as much work as possible locally (chunking, hashing, compression) to minimize server-side compute and bandwidth.',
                    },
                    {
                      title: 'Sync Engine',
                      desc: 'The stateful orchestrator. Maintains a sync cursor per client (the last event each client has processed), determines the minimal set of operations needed to bring a client up to date, resolves conflicts when two clients modify the same file, and coordinates the upload/download of chunks. Uses gRPC for efficient bidirectional streaming with clients.',
                    },
                    {
                      title: 'API Gateway',
                      desc: 'Centralizes authentication (verify JWT/OAuth tokens once), rate limiting (prevent abuse), and request routing. API endpoints are versioned (/api/v2/). The gateway also handles TLS termination and request logging. Why not put auth in each service? Because every service would independently validate tokens, duplicating logic and creating inconsistency risk.',
                    },
                    {
                      title: 'Service Layer (Metadata + Block + Notification)',
                      desc: 'Three services with fundamentally different scaling profiles. The Metadata Service handles file tree operations with ACID guarantees (PostgreSQL). The Block Service handles raw chunk storage with maximum throughput (S3). The Notification Service manages millions of persistent connections (WebSocket/long-poll). Decoupling them means the Block Service can scale horizontally for throughput without affecting metadata consistency.',
                    },
                    {
                      title: 'Data Layer (Polyglot Persistence)',
                      desc: 'PostgreSQL for relational metadata (files, users, permissions, versions). Redis for the dedup index and hot caches. S3 for chunk storage with lifecycle tiering. Elasticsearch for file search. Each store is chosen for its specific access pattern — no single database excels at all of them.',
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

          {/* ============ FILE CHUNKING & DEDUPLICATION ============ */}
          <section id="chunking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔪</span>
                  File Chunking & Deduplication
                </h2>
                <p>
                  Chunking is the foundation of the entire system. Every optimization — delta sync,
                  deduplication, parallel upload, resumable transfer — depends on splitting files into
                  independently addressable chunks. The choice of chunking algorithm has massive implications
                  for bandwidth efficiency.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Fixed-Size vs. Content-Defined Chunking
                </h3>
                <p>
                  The naive approach is fixed-size chunking: split the file every 4MB. This is simple but
                  has a catastrophic flaw:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Problem Illustration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Original file (fixed 4MB chunks):
  [Chunk A: bytes 0-4M] [Chunk B: bytes 4M-8M] [Chunk C: bytes 8M-12M]

After inserting 10 bytes at position 0:
  [Chunk A': bytes 0-4M]  [Chunk B': bytes 4M-8M]  [Chunk C': bytes 8M-12M]
   ^^ ALL different!        ^^ ALL different!         ^^ ALL different!

Result: 100% of chunks changed. Must re-upload entire file.
         Bandwidth wasted: 12MB instead of ~4MB.`}</pre>
                  </div>
                </div>

                <p style={{ marginTop: 20 }}>
                  <strong>Content-defined chunking (CDC)</strong> solves this by using the file content itself
                  to determine chunk boundaries. A rolling hash (typically Rabin fingerprint) slides over the
                  file byte by byte. When the hash value modulo a target size equals a magic number, a chunk
                  boundary is placed.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Content-Defined Chunking Algorithm</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function contentDefinedChunk(fileData) {
  const WINDOW_SIZE = 48;       // Rolling hash window
  const TARGET_SIZE = 4 * 1024 * 1024;  // 4MB target chunk
  const MIN_SIZE = 1 * 1024 * 1024;     // 1MB minimum
  const MAX_SIZE = 8 * 1024 * 1024;     // 8MB maximum
  const MAGIC = 0x0003FFFF;     // Mask for ~4MB average

  let chunks = [];
  let chunkStart = 0;
  let hash = new RabinFingerprint(WINDOW_SIZE);

  for (let i = 0; i < fileData.length; i++) {
    hash.slide(fileData[i]);
    let chunkLen = i - chunkStart + 1;

    if (chunkLen >= MIN_SIZE) {
      // Check if rolling hash indicates a boundary
      if ((hash.value & MAGIC) === MAGIC || chunkLen >= MAX_SIZE) {
        chunks.push({
          offset: chunkStart,
          length: chunkLen,
          hash: sha256(fileData.slice(chunkStart, i + 1))
        });
        chunkStart = i + 1;
        hash.reset();
      }
    }
  }
  // Handle remaining bytes as final chunk
  if (chunkStart < fileData.length) {
    chunks.push({
      offset: chunkStart,
      length: fileData.length - chunkStart,
      hash: sha256(fileData.slice(chunkStart))
    });
  }
  return chunks;
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">CDC Result — Same File After Insertion</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Original file (content-defined chunks):
  [Chunk A: boundary at content X] [Chunk B: boundary at content Y] [Chunk C: rest]

After inserting 10 bytes at position 0:
  [Chunk A': only this changed]    [Chunk B: SAME hash!]             [Chunk C: SAME hash!]

Result: Only 1 chunk changed. Upload only ~4MB instead of 12MB.
         Bandwidth saved: 67%.`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Value</th>
                        <th>Why This Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Target Chunk Size</td>
                        <td><code>4 MB</code></td>
                        <td>Balance between dedup granularity (smaller = better dedup) and metadata overhead (smaller = more chunks to track). Dropbox uses 4MB. Google Drive uses 256KB-8MB adaptive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Minimum Chunk Size</td>
                        <td><code>1 MB</code></td>
                        <td>Prevents pathologically small chunks from random data patterns. Without a minimum, worst-case generates millions of tiny chunks for a single file.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Maximum Chunk Size</td>
                        <td><code>8 MB</code></td>
                        <td>Guarantees progress even if the rolling hash never hits a natural boundary (e.g., a file of all zeros). Without a max, the entire file could be one chunk.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rolling Hash Window</td>
                        <td><code>48 bytes</code></td>
                        <td>Rabin fingerprint window size. Larger windows are more stable but slower. 48 bytes provides good boundary stability with acceptable CPU cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chunk Hash Algorithm</td>
                        <td><code>SHA-256</code></td>
                        <td>Collision probability of 2^-128 for 256-bit hashes. With 75 billion chunks, expected collisions: essentially zero. MD5 would be faster but has known collision attacks — a malicious user could craft two different files with the same chunk hash.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Deduplication: How It Saves 60% of Storage
                </h3>
                <p>
                  Content-addressable storage means each chunk is identified by its SHA-256 hash. If two
                  users upload the same file (or even files with overlapping content), the chunks have
                  identical hashes and are stored only once.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Dedup Upload Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Client:                          Server:
  1. Split file into chunks
  2. Compute SHA-256 for each
  3. Send chunk hashes to server  →  4. Check Redis dedup index
                                       for each hash
                                     5. Return: "need chunks [2, 5]"
                                        (others already exist)
  6. Upload ONLY chunks 2 and 5  →  7. Store new chunks in S3
                                     8. Update dedup index in Redis
                                     9. Create file manifest pointing
                                        to all chunk hashes

Result: Only 2 of 5 chunks uploaded. 60% bandwidth saved.
        Storage: 0 new bytes for duplicate chunks.`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dedup Scenario</th>
                        <th>Typical Ratio</th>
                        <th>Real-World Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Identical Files</td>
                        <td><code>99%+</code></td>
                        <td>Email attachments forwarded to 50 people. Same PDF stored once, referenced 50 times.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Similar Files</td>
                        <td><code>60-80%</code></td>
                        <td>Presentation deck edited by 10 team members. Most slides unchanged across versions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OS/App Files</td>
                        <td><code>90%+</code></td>
                        <td>Millions of users backing up the same OS installer, application binaries, or library files.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Overall System</td>
                        <td><code>~60%</code></td>
                        <td>Dropbox reported 60%+ dedup ratio in production. 1.2EB logical = ~480EB physical storage saved.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Dedup Index Architecture</strong>
                    <br />
                    The dedup index maps chunk_hash to storage_location. With 75 billion entries at 40 bytes
                    each (32B SHA-256 + 8B S3 pointer), the index is ~3TB. We store it in a{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> cluster (30 nodes x 128GB) for
                    sub-millisecond lookups. A Bloom filter layer in front of Redis reduces unnecessary
                    lookups by 50% — if the Bloom filter says "definitely not present," we skip the Redis
                    call entirely. False positive rate of 1% is acceptable because it only causes an extra
                    Redis lookup, not data corruption.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SYNC ENGINE ============ */}
          <section id="sync-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Sync Engine
                </h2>
                <p>
                  The sync engine is the brain of the system. It answers the question: "Given the current
                  state of a client and the current state of the server, what is the minimal set of
                  operations to make them identical?" This is a distributed state reconciliation problem.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Delta Sync: Minimizing Bandwidth
                </h3>
                <p>
                  Delta sync goes beyond chunking. Even within a changed chunk, we can compute the binary
                  diff and transmit only the changed bytes. The sync protocol works in layers:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Layer 1: File-Level Change Detection',
                      desc: 'The file watcher detects a file modification. The client compares the file\'s new mtime and size against the local index. If they differ, the file is marked as "possibly changed" and moves to the next layer.',
                    },
                    {
                      title: 'Layer 2: Chunk-Level Comparison',
                      desc: 'The client re-chunks the file using content-defined chunking and computes hashes. It compares the new chunk list against the previous chunk list stored in the local index. Only chunks with new hashes proceed to upload. Typical result: 1-2 chunks changed out of 10+.',
                    },
                    {
                      title: 'Layer 3: Binary Delta Within Chunks',
                      desc: 'For each changed chunk, the client computes a binary diff (rsync-style rolling checksum) between the old and new versions of that chunk. If the diff is smaller than the chunk itself (often 90%+ savings for small edits), only the diff is transmitted. The server applies the patch to reconstruct the new chunk.',
                    },
                    {
                      title: 'Layer 4: Compression',
                      desc: 'The delta (or full chunk if delta is not beneficial) is compressed using LZ4 (fast) or zstd (better ratio). Text files compress 70-80%. Binary files (images, videos) compress 5-10%. The client chooses the algorithm based on content type.',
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

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>File Size</th>
                        <th>Change</th>
                        <th>Naive Upload</th>
                        <th>Delta Sync Upload</th>
                        <th>Savings</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Word document edit</td>
                        <td>5 MB</td>
                        <td>Fix a typo</td>
                        <td>5 MB</td>
                        <td>~50 KB</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>99%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Add slide to PPT</td>
                        <td>50 MB</td>
                        <td>1 new slide</td>
                        <td>50 MB</td>
                        <td>~4.5 MB</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>91%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Append to log file</td>
                        <td>500 MB</td>
                        <td>10KB appended</td>
                        <td>500 MB</td>
                        <td>~15 KB</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>99.99%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Re-encode video</td>
                        <td>2 GB</td>
                        <td>Full re-encode</td>
                        <td>2 GB</td>
                        <td>~2 GB</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>~0%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Conflict Resolution
                </h3>
                <p>
                  Conflicts occur when two clients modify the same file while disconnected (or before sync
                  completes). The system must handle this gracefully without data loss.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Used When</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Last-Writer-Wins (LWW)</td>
                        <td>The most recent write (by server timestamp) is kept as the primary version. The losing version is saved as a "conflicted copy" with the editor's name and timestamp appended to the filename.</td>
                        <td>Binary files (images, PDFs) where automatic merging is impossible. This is Dropbox's default strategy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Operational Transform (OT)</td>
                        <td>Each edit is represented as an operation (insert, delete, modify at position X). Concurrent operations are transformed to account for each other's effects, then applied in a deterministic order.</td>
                        <td>Text files and documents where character-level merging is possible. Used by Google Docs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CRDTs</td>
                        <td>Conflict-free Replicated Data Types guarantee eventual consistency without coordination. Operations are commutative and idempotent, so they can be applied in any order.</td>
                        <td>Structured data (JSON configs, key-value stores). Higher memory overhead but mathematically guaranteed convergence.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Conflict Detection Using Version Vectors</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Each client maintains a version vector
// Format: { device_id: sequence_number }

Client A's view: { A: 5, B: 3 }   // A made 5 edits, knows B's 3
Client B's view: { A: 3, B: 4 }   // B made 4 edits, knows A's 3

// When both sync to server:
// A's vector doesn't dominate B's (A:5>3 but B:3<4)
// B's vector doesn't dominate A's (B:4>3 but A:3<5)
// Result: CONFLICT detected

// Server resolution:
1. Accept the version with later timestamp as "winner"
2. Save the other as "filename (conflicted copy - DeviceB - 2026-02-16).ext"
3. Notify both clients of the conflict
4. User manually resolves by keeping/merging/deleting copies`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Why Not Always Use OT/CRDTs?</strong>
                    <br />
                    Operational Transform requires understanding the file format to decompose edits into
                    operations. For a .docx file (which is a ZIP of XML files), you would need to parse the
                    XML, understand Word's schema, transform operations at the XML level, and repackage the
                    ZIP. This is enormously complex for every file format. Dropbox chose LWW with conflicted
                    copies because it works for ALL file types without format-specific logic. Google Docs can
                    use OT because they control the document format.
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Sync Cursor Mechanism</strong>
                    <br />
                    Each client maintains a <strong>sync cursor</strong> — a server-side sequence number
                    representing the last event the client has processed. When the client reconnects, it
                    sends its cursor to the server. The server responds with all events after that cursor.
                    This is similar to{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> consumer offsets. If a client has been
                    offline for a long time, the server sends a full directory listing instead of replaying
                    thousands of individual events (a "snapshot" optimization).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ METADATA SERVICE ============ */}
          <section id="metadata">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📁</span>
                  Metadata Service
                </h2>
                <p>
                  The metadata service is the source of truth for the file system's logical structure.
                  It stores the file tree, versioning information, sharing permissions, and chunk manifests.
                  It is the most consistency-critical component — if metadata is wrong, files are lost
                  or corrupted, even if chunks are perfectly stored.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  File Tree Representation
                </h3>
                <p>
                  The file tree is stored in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> using
                  a <strong>path enumeration pattern</strong> with materialized paths. Each file/folder row
                  stores its full path as a string, enabling efficient directory listings and subtree operations.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL — Core Metadata Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Namespace: one per user account or shared folder
CREATE TABLE namespaces (
  namespace_id   BIGINT PRIMARY KEY,
  owner_user_id  BIGINT NOT NULL,
  quota_bytes    BIGINT DEFAULT 2147483648,  -- 2GB free tier
  used_bytes     BIGINT DEFAULT 0
);

-- File/Folder entries
CREATE TABLE file_entries (
  entry_id       BIGINT PRIMARY KEY,
  namespace_id   BIGINT NOT NULL REFERENCES namespaces,
  path           TEXT NOT NULL,               -- "/Documents/report.pdf"
  parent_path    TEXT NOT NULL,               -- "/Documents"
  entry_type     VARCHAR(10) NOT NULL,        -- 'file' or 'folder'
  size_bytes     BIGINT DEFAULT 0,
  content_hash   CHAR(64),                    -- SHA-256 of chunk hashes
  version        BIGINT NOT NULL DEFAULT 1,
  modified_at    TIMESTAMP NOT NULL,
  modified_by    BIGINT NOT NULL,             -- user_id
  is_deleted     BOOLEAN DEFAULT FALSE,       -- soft delete for undo
  UNIQUE(namespace_id, path)
);

-- Chunk manifest: maps files to their constituent chunks
CREATE TABLE chunk_manifests (
  entry_id       BIGINT NOT NULL REFERENCES file_entries,
  version        BIGINT NOT NULL,
  chunk_index    INT NOT NULL,                -- order within file
  chunk_hash     CHAR(64) NOT NULL,           -- SHA-256
  chunk_size     INT NOT NULL,
  PRIMARY KEY (entry_id, version, chunk_index)
);

-- Version history for point-in-time restore
CREATE TABLE file_versions (
  entry_id       BIGINT NOT NULL REFERENCES file_entries,
  version        BIGINT NOT NULL,
  size_bytes     BIGINT NOT NULL,
  content_hash   CHAR(64) NOT NULL,
  modified_at    TIMESTAMP NOT NULL,
  modified_by    BIGINT NOT NULL,
  change_type    VARCHAR(20),                 -- 'create', 'modify', 'rename', 'delete'
  PRIMARY KEY (entry_id, version)
);

-- Sharing permissions
CREATE TABLE sharing_permissions (
  share_id       BIGINT PRIMARY KEY,
  namespace_id   BIGINT NOT NULL REFERENCES namespaces,
  path_prefix    TEXT NOT NULL,               -- shared folder path
  grantee_id     BIGINT NOT NULL,             -- user or group ID
  permission     VARCHAR(10) NOT NULL,        -- 'view', 'edit', 'admin'
  granted_at     TIMESTAMP NOT NULL,
  granted_by     BIGINT NOT NULL
);

-- Indexes for common access patterns
CREATE INDEX idx_entries_parent ON file_entries(namespace_id, parent_path);
CREATE INDEX idx_entries_ns_path ON file_entries(namespace_id, path);
CREATE INDEX idx_sharing_grantee ON sharing_permissions(grantee_id);`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Versioning: How File History Works
                </h3>
                <p>
                  Every file modification creates a new version. The chunk manifest for each version records
                  which chunks compose that version. Because chunks are content-addressed, unchanged chunks
                  between versions are shared — the version history only stores the new/changed chunk references.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Version</th>
                        <th>Chunks</th>
                        <th>New Storage</th>
                        <th>Explanation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>v1 (initial)</td>
                        <td><code>[A, B, C]</code></td>
                        <td>12 MB (3 chunks)</td>
                        <td>All chunks are new, stored in S3.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>v2 (edit middle)</td>
                        <td><code>[A, B', C]</code></td>
                        <td>4 MB (1 new chunk)</td>
                        <td>Only chunk B changed. A and C are references to existing chunks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>v3 (append data)</td>
                        <td><code>[A, B', C, D]</code></td>
                        <td>4 MB (1 new chunk)</td>
                        <td>New chunk D appended. Previous chunks unchanged.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 12 }}>
                  To restore v1, the system reads the v1 chunk manifest <code>[A, B, C]</code> and
                  reassembles the file from those chunks. Chunks A and C still exist in S3 (shared with
                  later versions). Chunk B still exists because it has not been garbage-collected yet
                  (retention policy: 60 days for free tier, unlimited for paid).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Sharing & Permissions Model
                </h3>
                <p>
                  Sharing creates a <strong>namespace mount</strong>. When User A shares folder "/Projects"
                  with User B, a reference appears in User B's file tree as "/Shared/A's Projects". Both users'
                  clients sync against the same namespace for that folder. Permission checks happen at the
                  metadata service level — the block service has no concept of permissions and serves any
                  chunk to any authenticated service request.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Sharding the Metadata Store</strong>
                    <br />
                    With 15TB of metadata, we shard <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>{' '}
                    by <code>namespace_id</code>. Why? Because all operations (list directory, create file,
                    check permissions) are scoped to a single namespace. Sharding by namespace ensures these
                    operations are single-shard queries (fast). Cross-namespace operations (searching across
                    shared folders) require scatter-gather but are rare and can tolerate higher latency.
                    We use 16 logical shards mapped to physical nodes via consistent hashing, allowing
                    online resharding as data grows.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BLOCK STORAGE & REPLICATION ============ */}
          <section id="block-storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💾</span>
                  Block Storage & Replication
                </h2>
                <p>
                  The block storage layer handles the physical storage and replication of file chunks.
                  At 1.2 exabytes, storage cost is the largest expense. Every design decision here
                  directly impacts the company's bottom line.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Erasure Coding vs. Replication
                </h3>
                <p>
                  The naive approach to durability is 3x replication: store 3 copies of every chunk across
                  different machines. This provides excellent availability but at 3x storage cost. For
                  1.2 exabytes, that means 3.6 exabytes physical storage. At $0.02/GB/month, that is
                  $72M/month — unsustainable.
                </p>
                <p>
                  <strong>Erasure coding</strong> provides equivalent durability at 1.5x overhead instead of
                  3x. It works by splitting data into k data blocks and computing m parity blocks. Any k
                  of the (k+m) blocks can reconstruct the original data. If any m blocks are lost, the
                  data survives.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Storage Overhead</th>
                        <th>Fault Tolerance</th>
                        <th>Monthly Cost (1.2EB)</th>
                        <th>Read Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3x Replication</td>
                        <td>3.0x</td>
                        <td>Survives 2 failures</td>
                        <td style={{ color: '#ef4444' }}>$72M/mo</td>
                        <td style={{ color: '#10b981' }}>Low (direct read)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reed-Solomon (10,4)</td>
                        <td>1.4x</td>
                        <td>Survives 4 failures</td>
                        <td style={{ color: '#10b981' }}>$33.6M/mo</td>
                        <td style={{ color: '#f59e0b' }}>Medium (decode needed)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid (Hot: 3x, Cold: EC)</td>
                        <td>~1.8x overall</td>
                        <td>2-4 failures depending on tier</td>
                        <td style={{ color: '#10b981' }}>$43.2M/mo</td>
                        <td style={{ color: '#10b981' }}>Low for hot data</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Dropbox Built Magic Pocket</strong>
                    <br />
                    Dropbox stored all data on <TechTooltip techId="s3">S3</TechTooltip> until 2016.
                    At their scale (500+ petabytes at the time), S3 costs exceeded $75M/year. They built
                    Magic Pocket — a custom storage system using erasure coding on commodity hardware — saving
                    an estimated $75M over two years. For our design at smaller scale, S3 is the right choice.
                    The break-even point for custom storage is approximately 100PB.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Availability Zones & Geographic Replication
                </h3>
                <p>
                  Chunks are replicated across multiple availability zones (AZs) within a region and
                  optionally across regions for disaster recovery.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Replication Topology</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Region: US-East
  ├── AZ-1 (us-east-1a): Primary data shards 1-100
  ├── AZ-2 (us-east-1b): Replica of shards 1-100
  └── AZ-3 (us-east-1c): Erasure coding parity blocks

Region: EU-West (Disaster Recovery)
  ├── AZ-1 (eu-west-1a): Async replica (RPO: 15 min)
  └── AZ-2 (eu-west-1b): Cold standby

Write Path:
  Client → US-East AZ-1 (sync write)
        → US-East AZ-2 (sync write, 2-AZ durability)
        → US-East AZ-3 (async, erasure parity)
        → EU-West AZ-1 (async, cross-region DR)

Read Path:
  Client → Nearest AZ with data (latency-based routing)
        → If unavailable, failover to next AZ
        → Cross-region read only if entire region fails`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Storage Tiering: Optimizing Cost
                </h3>
                <p>
                  Not all data is equally hot. Files accessed in the last 30 days account for 80% of reads
                  but only 20% of storage. Automatic tiering moves cold data to cheaper storage classes.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Access Pattern</th>
                        <th>Storage Cost</th>
                        <th>Retrieval Cost</th>
                        <th>Retrieval Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot (S3 Standard)</td>
                        <td>Last 30 days</td>
                        <td>$0.023/GB/mo</td>
                        <td>Free</td>
                        <td>&lt; 100ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Warm (S3 IA)</td>
                        <td>30-90 days</td>
                        <td>$0.0125/GB/mo</td>
                        <td>$0.01/GB</td>
                        <td>&lt; 100ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold (S3 Glacier)</td>
                        <td>90 days - 1 year</td>
                        <td>$0.004/GB/mo</td>
                        <td>$0.03/GB</td>
                        <td>1-5 minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Archive (Glacier Deep)</td>
                        <td>1+ years</td>
                        <td>$0.00099/GB/mo</td>
                        <td>$0.05/GB</td>
                        <td>12-48 hours</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Cost Savings from Tiering</strong>
                    <br />
                    Without tiering, storing 1.2EB at hot tier pricing costs $27.6M/month. With tiering
                    (20% hot, 30% warm, 30% cold, 20% archive), the blended cost drops to ~$8.4M/month —
                    a <strong>70% reduction</strong>. The trade-off: accessing cold data takes minutes instead
                    of milliseconds. This is acceptable because 95% of file accesses are to recently modified files.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ NOTIFICATION & REAL-TIME UPDATES ============ */}
          <section id="notifications">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔔</span>
                  Notification & Real-Time Updates
                </h2>
                <p>
                  When a file changes on one device, all other devices linked to the same account (or shared
                  folder) must be notified within seconds. This requires a persistent connection between
                  each client and the server, capable of pushing events in real time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Long Polling vs. WebSocket vs. Server-Sent Events
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>Used By</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Long Polling</td>
                        <td>Client sends HTTP request. Server holds it open until data is available or timeout (60s). Client immediately re-opens after response.</td>
                        <td>Works through all proxies and firewalls. Simple to implement. Stateless server.</td>
                        <td>Higher latency (up to timeout). More HTTP overhead from re-establishing connections.</td>
                        <td>Dropbox (historically)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket</td>
                        <td>Full-duplex persistent TCP connection. Server can push messages at any time without client polling.</td>
                        <td>Lowest latency. Minimal overhead per message. Bidirectional.</td>
                        <td>Stateful — server must track each connection. Harder to scale behind load balancers. Firewall issues in some corporate networks.</td>
                        <td>Google Drive</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server-Sent Events</td>
                        <td>Server pushes events over a long-lived HTTP connection. Unidirectional (server to client only).</td>
                        <td>Simple protocol. Auto-reconnect built into browsers. Works through HTTP proxies.</td>
                        <td>Unidirectional only. Limited browser connections per domain (6).</td>
                        <td>Some web-only services</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 20 }}>
                  <strong>Our choice: Hybrid approach.</strong> Use long polling as the primary mechanism
                  (maximum compatibility with corporate firewalls and proxies) and WebSocket as an upgrade
                  when available. The notification service detects if the client supports WebSocket during
                  the initial handshake and upgrades transparently.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Notification Architecture
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Notification Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`1. User A modifies "report.pdf" on Laptop
2. Laptop client uploads changed chunks to Block Service
3. Sync Engine updates metadata and publishes event to Kafka:
   {
     "type": "file_modified",
     "namespace_id": 42,
     "path": "/Documents/report.pdf",
     "version": 7,
     "modified_by": "device_A",
     "timestamp": "2026-02-16T10:30:00Z"
   }

4. Notification Service consumes the Kafka event
5. Looks up all devices subscribed to namespace 42:
   - Device B (User A's phone): connected via long-poll
   - Device C (User A's desktop): connected via WebSocket
   - Device D (User B, shared folder): connected via WebSocket

6. Pushes notification to each device:
   - Device B: HTTP response on pending long-poll request
   - Device C: WebSocket push message
   - Device D: WebSocket push message

7. Each device receives notification, fetches new metadata
   from Sync Engine, downloads changed chunks, and
   reconstructs the updated file locally.

Total latency (file saved → other devices updated):
   Typical: 2-5 seconds
   P99: < 10 seconds`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Scaling to 250M Concurrent Connections</strong>
                    <br />
                    Each notification server handles ~500K connections (limited by file descriptors and memory).
                    At 250M connections, we need ~500 notification servers. When a{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> event arrives, the notification service must
                    find which server holds each target device's connection. We maintain a{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> hash map of{' '}
                    <code>device_id → notification_server_id</code>. When a device connects, it registers in
                    Redis. When an event needs delivery, the notification service looks up the target server
                    and forwards the event via an internal pub/sub channel. This is the same pattern used by
                    WhatsApp and Discord for connection routing.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Handling Offline Devices</strong>
                    <br />
                    If a device is offline when a notification arrives, the event is not lost. The device's
                    sync cursor remains at the last processed event. When the device reconnects, it sends
                    its cursor to the Sync Engine, which replays all missed events. This "catch-up" mechanism
                    means the notification service only needs to handle real-time delivery — durability is
                    handled by the Sync Engine's event log (backed by{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> with 7-day retention).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BANDWIDTH OPTIMIZATION ============ */}
          <section id="bandwidth">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Bandwidth Optimization
                </h2>
                <p>
                  Bandwidth is both the primary cost driver and the primary user experience bottleneck.
                  Every byte saved makes sync faster for users and cheaper for the company. The system
                  employs multiple layers of optimization, each building on the last.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Compression: Choosing the Right Algorithm
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Compression Ratio</th>
                        <th>Speed (Compress)</th>
                        <th>Speed (Decompress)</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LZ4</td>
                        <td>2.1:1</td>
                        <td>780 MB/s</td>
                        <td>4,970 MB/s</td>
                        <td>Real-time sync where speed matters more than ratio. Default for most file types.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Zstandard (zstd)</td>
                        <td>2.8:1</td>
                        <td>510 MB/s</td>
                        <td>1,380 MB/s</td>
                        <td>Text-heavy files (code, documents, logs) where ratio improvement justifies CPU cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>None (passthrough)</td>
                        <td>1:1</td>
                        <td>N/A</td>
                        <td>N/A</td>
                        <td>Already-compressed files (JPEG, MP4, ZIP). Attempting compression wastes CPU with zero benefit.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  The client detects file type and chooses the compression strategy. A content-type heuristic
                  (first 512 bytes) determines compressibility. If the trial compression of a 4KB sample
                  achieves less than 5% reduction, the chunk is sent uncompressed.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Differential Sync: Beyond Chunk-Level
                </h3>
                <p>
                  For frequently edited files (documents, spreadsheets), even chunk-level delta sync leaves
                  room for improvement. <strong>Differential sync</strong> computes a binary patch between
                  the old and new versions of a changed chunk, transmitting only the difference.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Differential Sync Protocol</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// rsync-inspired rolling checksum algorithm
function computeDelta(oldChunk, newChunk) {
  // Step 1: Build checksum index of old chunk
  // Divide old chunk into 512-byte blocks
  // Compute weak (Adler-32) and strong (MD5) checksums for each block
  const blockIndex = buildBlockIndex(oldChunk, BLOCK_SIZE=512);

  // Step 2: Roll through new chunk looking for matching blocks
  let delta = [];
  let pos = 0;
  let unmatchedStart = 0;

  while (pos < newChunk.length) {
    let weakHash = rollingChecksum(newChunk, pos, BLOCK_SIZE);

    if (blockIndex.hasWeakMatch(weakHash)) {
      let strongHash = md5(newChunk.slice(pos, pos + BLOCK_SIZE));
      let match = blockIndex.getStrongMatch(weakHash, strongHash);

      if (match) {
        // Emit unmatched bytes as literal data
        if (unmatchedStart < pos) {
          delta.push({ type: 'literal', data: newChunk.slice(unmatchedStart, pos) });
        }
        // Emit reference to old chunk's block
        delta.push({ type: 'copy', offset: match.offset, length: BLOCK_SIZE });
        pos += BLOCK_SIZE;
        unmatchedStart = pos;
        continue;
      }
    }
    pos++;
  }
  // Remaining unmatched bytes
  if (unmatchedStart < newChunk.length) {
    delta.push({ type: 'literal', data: newChunk.slice(unmatchedStart) });
  }
  return delta;
}

// Typical result for a small edit in a 4MB chunk:
// Delta size: 2-50KB (vs. 4MB full chunk upload)
// Bandwidth savings: 95-99%`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Combined Bandwidth Savings
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Optimization Layer</th>
                        <th>Individual Savings</th>
                        <th>Cumulative Transfer</th>
                        <th>Example (50MB PPT, 1 slide added)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>No optimization (baseline)</td>
                        <td>0%</td>
                        <td>50 MB</td>
                        <td>Upload entire file</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content-defined chunking</td>
                        <td>~90%</td>
                        <td>~5 MB</td>
                        <td>Only 1-2 changed chunks of 12 total</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>+ Binary delta within chunk</td>
                        <td>~80% of remaining</td>
                        <td>~1 MB</td>
                        <td>Delta patch of changed chunks</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>+ Compression (zstd)</td>
                        <td>~60% of remaining</td>
                        <td>~400 KB</td>
                        <td>Compress the delta/chunk data</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>+ Dedup (if same slide shared)</td>
                        <td>0-100%</td>
                        <td>0 - 400 KB</td>
                        <td>If another user already uploaded identical content: 0 bytes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Net Result: 99.2% bandwidth reduction</strong> for this common scenario.
                    A 50MB PowerPoint edit transfers only 400KB. On a 10 Mbps connection, this syncs in
                    0.3 seconds instead of 40 seconds. The combined optimizations turn Dropbox from
                    "annoyingly slow" to "instantaneous" for everyday use cases.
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
                  The database design uses a <strong>polyglot persistence strategy</strong>. This is not
                  a buzzword — it is a direct consequence of having access patterns that no single database
                  can serve well. Let us trace the reasoning for each choice.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data</th>
                        <th>Database</th>
                        <th>Access Pattern</th>
                        <th>Why This Database?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>File Metadata</td>
                        <td><code>PostgreSQL</code></td>
                        <td>List directory, get file info, rename, permissions check</td>
                        <td>File operations require ACID transactions. Renaming a folder with 10,000 children must be atomic — either all paths update or none do. No eventually consistent store can guarantee this. PostgreSQL with recursive CTEs handles hierarchical queries natively.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chunk Index</td>
                        <td><code>Redis Cluster</code></td>
                        <td>Lookup by SHA-256 hash, check existence</td>
                        <td>Sub-millisecond lookup required for 60K dedup checks per second. The index is a simple key-value map (hash to storage location). No relational queries, no transactions needed. Redis provides the lowest latency for this access pattern.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>File Chunks</td>
                        <td><code>S3</code></td>
                        <td>Write once, read many, never update</td>
                        <td>Chunks are immutable content-addressed blobs. S3 provides unlimited capacity, 11 nines durability, automatic replication, and lifecycle tiering. No filesystem or block storage offers this combination at exabyte scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Accounts</td>
                        <td><code>PostgreSQL</code></td>
                        <td>Auth lookup, profile updates, subscription management</td>
                        <td>User data requires strong consistency (password changes must be immediate) and complex queries (billing, admin). Small dataset (~700M rows) fits in a sharded PostgreSQL cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Log</td>
                        <td><code>Kafka</code></td>
                        <td>Append-only, ordered by namespace, consumed by multiple services</td>
                        <td>Change events must be durably stored, ordered within a namespace, and consumed by multiple independent services (notification, search index, analytics). Kafka's partitioned log with consumer groups is purpose-built for this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>File Search</td>
                        <td><code>Elasticsearch</code></td>
                        <td>Full-text search on file names, content preview</td>
                        <td>Users search for files by name, content, or metadata. Relational B-tree indexes handle exact matches but cannot perform fuzzy matching or ranking. Elasticsearch with inverted indexes and BM25 scoring handles this natively.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Connection Registry</td>
                        <td><code>Redis</code></td>
                        <td>Map device_id to notification server</td>
                        <td>Real-time lookup of which notification server holds each device's WebSocket connection. Sub-millisecond latency, ephemeral data (TTL on disconnect). Redis hash maps are ideal for this.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Sharding Strategy</strong>
                    <br />
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> metadata is sharded by{' '}
                    <code>namespace_id</code>. Why? Because all file operations are scoped to a namespace
                    (a user's account or a shared folder). Listing "/Documents" in namespace 42 only queries
                    the shard holding namespace 42 — a single-shard read. Cross-namespace operations (global
                    search) use scatter-gather across all shards, which is acceptable since they are infrequent.
                    <br /><br />
                    The <TechTooltip techId="redis">Redis</TechTooltip> chunk index is sharded by chunk hash
                    (consistent hashing). Since chunk hashes are uniformly distributed (SHA-256 output), this
                    naturally balances load across Redis nodes without hot spots.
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
                  The API serves two distinct client types: the desktop sync client (which uses a specialized
                  sync protocol over <TechTooltip techId="grpc">gRPC</TechTooltip>) and the web/mobile app
                  (which uses REST for file management and sharing). Both go through the same API Gateway
                  for authentication and rate limiting.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core REST Endpoints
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
                        <td><code>/api/v2/files/upload_session</code></td>
                        <td>Start chunked upload</td>
                        <td>Returns a session_id and pre-signed S3 URLs for each chunk. Client uploads chunks directly to S3 in parallel, bypassing app servers for large file transfers.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v2/files/commit</code></td>
                        <td>Finalize upload</td>
                        <td>Client sends chunk hashes and file metadata. Server verifies all chunks exist, creates file entry, updates namespace usage. Atomic operation — file appears only after all chunks are confirmed.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v2/files/download</code></td>
                        <td>Download a file</td>
                        <td>Returns pre-signed S3 URLs for each chunk. Client downloads chunks in parallel and reassembles locally. For small files (&lt;4MB), returns the content directly.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v2/files/list_folder</code></td>
                        <td>List directory contents</td>
                        <td>Cursor-based pagination. Returns file entries with metadata (name, size, modified_at, content_hash). Cursor encodes (namespace_id, last_path) for consistent pagination.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v2/files/delta</code></td>
                        <td>Get changes since cursor</td>
                        <td>The core sync endpoint. Client sends its cursor (last known server state). Server returns all file changes since that cursor. Used by the desktop client to stay in sync.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v2/sharing/add_member</code></td>
                        <td>Share folder with user</td>
                        <td>Creates a sharing_permission entry and mounts the shared namespace in the grantee's file tree. Triggers notification to the new collaborator.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v2/files/versions</code></td>
                        <td>List file version history</td>
                        <td>Returns all versions with timestamp, author, and size. Each version can be downloaded or restored. Cursor-based for files with thousands of versions.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Delta Sync API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — /api/v2/files/delta Response</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "entries": [
    {
      "tag": "file",
      "path": "/Documents/report.pdf",
      "id": "id:abc123",
      "size": 15728640,
      "content_hash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      "modified_at": "2026-02-16T10:30:00Z",
      "modified_by": {
        "user_id": "u_xyz789",
        "display_name": "Alice Chen"
      },
      "version": 7,
      "chunks": [
        { "hash": "a1b2c3...", "size": 4194304, "offset": 0 },
        { "hash": "d4e5f6...", "size": 4194304, "offset": 4194304 },
        { "hash": "g7h8i9...", "size": 4194304, "offset": 8388608 },
        { "hash": "j0k1l2...", "size": 2945728, "offset": 12582912 }
      ]
    },
    {
      "tag": "deleted",
      "path": "/Documents/old_draft.txt",
      "id": "id:def456"
    },
    {
      "tag": "folder",
      "path": "/Documents/New Folder",
      "id": "id:ghi789"
    }
  ],
  "cursor": "AAGhR2Js...",
  "has_more": false,
  "reset": false
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Cursor-Based Sync (Not Timestamp-Based)</strong>
                    <br />
                    Using timestamps for sync ("give me all changes after T") has a subtle bug: if two changes
                    happen at the exact same timestamp, one may be missed on subsequent sync. Server clocks
                    can also drift between shards. Instead, we use a <strong>monotonically increasing sequence
                    number</strong> per namespace as the cursor. Each change increments the sequence. The client
                    sends "give me all changes after sequence 42" — the server returns changes 43, 44, 45...
                    This guarantees no missed events and is resilient to clock skew.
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
                  Each component of the system scales differently based on its bottleneck. Understanding
                  what resource each component is bounded by determines the scaling strategy.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Bottleneck</th>
                        <th>Scaling Strategy</th>
                        <th>Target Capacity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Gateway</td>
                        <td>CPU (TLS termination)</td>
                        <td>Horizontal scaling behind <TechTooltip techId="nginx">NGINX</TechTooltip> L4 load balancer. Each gateway instance handles 50K req/s.</td>
                        <td>20 instances for 1M req/s peak</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sync Engine</td>
                        <td>Memory (connection state)</td>
                        <td>Horizontal. Stateless design — client state stored in Redis. Any instance can serve any client. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> HPA scales on connection count.</td>
                        <td>100 instances x 100K connections each</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata Service</td>
                        <td>Disk I/O (PostgreSQL)</td>
                        <td>Vertical scaling (larger NVMe SSDs) + horizontal sharding by namespace_id. Read replicas for read-heavy operations (list_folder).</td>
                        <td>16 shards x 3 replicas = 48 PostgreSQL instances</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Block Service</td>
                        <td>Network bandwidth</td>
                        <td>Horizontal. Stateless proxy to S3. Scale based on network throughput. Use CDN for downloads to reduce origin bandwidth.</td>
                        <td>50 instances with 10Gbps each</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Notification Service</td>
                        <td>File descriptors (connections)</td>
                        <td>Horizontal. Each instance handles 500K WebSocket connections. Kernel tuning (ulimit, epoll) maximizes connections per instance.</td>
                        <td>500 instances for 250M connections</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Dedup Index</td>
                        <td>Memory (3TB index)</td>
                        <td>Redis Cluster with 30 shards. Each shard holds ~100GB. Consistent hashing distributes keys evenly across shards.</td>
                        <td>30 nodes x 128GB = 3.84TB capacity</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Event Bus</td>
                        <td>Disk throughput</td>
                        <td>Partitioned by namespace_id. More partitions = more parallelism. Replication factor 3 for durability.</td>
                        <td>100 brokers, 10K partitions</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Monitoring & Auto-Scaling</strong>
                    <br />
                    Each component emits metrics to <TechTooltip techId="prometheus">Prometheus</TechTooltip>{' '}
                    and visualized in <TechTooltip techId="grafana">Grafana</TechTooltip>. Key metrics:
                    sync latency (p50, p99), chunk upload throughput, dedup hit rate, notification delivery
                    latency, and storage utilization per tier.{' '}
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> Horizontal Pod Autoscaler
                    triggers on these metrics to automatically scale each service independently.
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
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  Every system has bottlenecks. Identifying them proactively and designing mitigations
                  is what separates a good design from a great one. Here are the primary bottlenecks
                  and how we address each.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Bottleneck: Metadata Database Hot Spots',
                      desc: 'Problem: A viral shared folder with 10,000 collaborators generates massive read traffic on a single PostgreSQL shard. Mitigation: (1) Add a Redis cache layer in front of metadata reads with 30-second TTL for directory listings. (2) Use read replicas for list_folder queries, reserving the primary for writes. (3) Rate-limit per-namespace read QPS to prevent a single hot namespace from overwhelming its shard.',
                    },
                    {
                      title: 'Bottleneck: Thundering Herd on Reconnect',
                      desc: 'Problem: After a service outage, millions of clients reconnect simultaneously, all requesting their sync deltas at once. Mitigation: (1) Implement exponential backoff with jitter on client reconnect (random delay of 0-60 seconds). (2) Use a token bucket rate limiter at the API Gateway that dynamically adjusts based on server load. (3) Pre-compute "catch-up snapshots" during the outage so reconnecting clients get a single snapshot instead of replaying thousands of events.',
                    },
                    {
                      title: 'Bottleneck: Large Directory Rename',
                      desc: 'Problem: Renaming a folder with 100,000 files requires updating 100,000 path entries atomically in PostgreSQL. A single transaction holding 100K row locks causes timeout cascading. Mitigation: (1) Use a "namespace journal" pattern — record the rename as a single journal entry. (2) Apply path updates in batches of 1,000 in background. (3) Clients resolve paths through the journal, which maps old paths to new paths during the migration window.',
                    },
                    {
                      title: 'Bottleneck: Dedup Index Memory Pressure',
                      desc: 'Problem: The dedup index grows as users upload more unique content. At some point, the Redis cluster cannot hold the entire index in memory. Mitigation: (1) Implement a two-tier dedup index: Bloom filter (in-memory, 1 byte per chunk) as the first check, Redis as the second. (2) Evict chunk references for deleted/expired content during nightly garbage collection. (3) Use Redis-on-Flash (Intel Optane) for a 10x capacity increase at 2x cost.',
                    },
                    {
                      title: 'Bottleneck: Cross-Region Sync Latency',
                      desc: 'Problem: A user in Tokyo editing a file stored in US-East experiences 150ms+ round-trip latency per sync operation. Mitigation: (1) Deploy metadata service read replicas in each region. (2) Use a "write-local, replicate-async" pattern — the Tokyo replica accepts the write immediately and asynchronously replicates to US-East. (3) For shared folders with cross-region collaborators, use conflict resolution (LWW) to handle concurrent edits from different regions.',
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

          {/* ============ TRADE-OFFS & DECISIONS ============ */}
          <section id="tradeoffs">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Trade-offs & Decisions
                </h2>
                <p>
                  System design is fundamentally about trade-offs. There is no objectively "best" design —
                  only designs that are better for specific constraints. Here are the key trade-offs we made
                  and the reasoning behind each.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Option A (Chosen)</th>
                        <th>Option B (Rejected)</th>
                        <th>Why A Over B</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chunking</td>
                        <td style={{ color: '#10b981' }}>Content-defined (CDC)</td>
                        <td>Fixed-size (4MB blocks)</td>
                        <td>CDC saves 90%+ bandwidth on insertions/deletions at the cost of more complex client-side logic. The bandwidth savings far outweigh the engineering cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conflict Resolution</td>
                        <td style={{ color: '#10b981' }}>Last-Writer-Wins + conflicted copy</td>
                        <td>Operational Transform (auto-merge)</td>
                        <td>LWW works for all file types without format-specific parsing. OT would only work for text-based files and require understanding every file format. Simplicity and universality win.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata Store</td>
                        <td style={{ color: '#10b981' }}>PostgreSQL (sharded)</td>
                        <td>Cassandra</td>
                        <td>File tree operations require ACID transactions and complex queries (recursive path operations). Cassandra cannot do JOINs or transactions. The consistency requirement forced PostgreSQL despite its scaling limitations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Notification</td>
                        <td style={{ color: '#10b981' }}>Long polling (primary) + WebSocket (upgrade)</td>
                        <td>WebSocket only</td>
                        <td>Many corporate networks block WebSocket connections. Long polling works through any HTTP proxy. Falling back gracefully is more important than optimal latency for all clients.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Block Storage</td>
                        <td style={{ color: '#10b981' }}>S3 with lifecycle tiering</td>
                        <td>Custom storage (Magic Pocket)</td>
                        <td>Custom storage saves cost at 100PB+ scale but requires a dedicated infrastructure team. At our scale, S3 is more cost-effective when factoring in engineering time. We can always migrate later if scale justifies it.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sync Protocol</td>
                        <td style={{ color: '#10b981' }}>gRPC (binary, streaming)</td>
                        <td>REST (JSON)</td>
                        <td>Sync is a streaming protocol with bidirectional communication. gRPC provides native streaming, binary serialization (3-10x smaller than JSON), and strong typing via protobuf. REST would require polling and JSON parsing overhead on every sync cycle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dedup Scope</td>
                        <td style={{ color: '#10b981' }}>Global (cross-user)</td>
                        <td>Per-user only</td>
                        <td>Global dedup achieves 60% savings vs. 20% for per-user. The trade-off is a larger dedup index (3TB vs. distributed small indexes) and privacy concerns (the server can detect if two users have the same file). We mitigate privacy by using chunk-level dedup (knowing two users share a 4MB chunk reveals less than sharing a whole file).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Signal</strong>
                    <br />
                    Discussing trade-offs is where senior engineers separate themselves. A junior engineer
                    says "we use CDC for chunking." A senior engineer says "we use CDC instead of fixed-size
                    chunking because insertions at the beginning of a file would invalidate all fixed-size
                    boundaries, causing 100% re-upload. CDC adds client-side complexity (rolling hash
                    computation at ~500MB/s throughput) but reduces bandwidth by 90% for the most common
                    edit pattern. The complexity is justified because bandwidth is our primary constraint."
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
                  References & Further Reading
                </h2>
                <p>
                  These resources provide deeper dives into the specific technologies and algorithms discussed
                  in this design.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Topic</th>
                        <th>Resource</th>
                        <th>Key Takeaway</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dropbox Architecture</td>
                        <td>Dropbox Engineering Blog — "The Magic Pocket Infrastructure"</td>
                        <td>How Dropbox migrated from S3 to custom storage, saving $75M+ over two years using erasure coding on commodity hardware.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content-Defined Chunking</td>
                        <td>Muthitacharoen et al. — "A Low-bandwidth Network File System" (LBFS)</td>
                        <td>The foundational paper on using Rabin fingerprints for content-defined chunking. Introduced the rolling hash approach used by Dropbox, rsync, and LBFS.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delta Sync</td>
                        <td>Tridgell & Mackerras — "The rsync Algorithm"</td>
                        <td>The rolling checksum algorithm that enables efficient binary diffs. The foundation of rsync and the delta sync mechanism in file storage systems.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conflict Resolution</td>
                        <td>Shapiro et al. — "Conflict-free Replicated Data Types" (CRDTs)</td>
                        <td>Mathematical framework for data structures that can be replicated across distributed nodes with guaranteed eventual consistency and no coordination.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Erasure Coding</td>
                        <td>Reed & Solomon — "Polynomial Codes over Certain Finite Fields"</td>
                        <td>The mathematical foundation for Reed-Solomon codes used in storage systems, CDs, QR codes, and space communications.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sync Protocols</td>
                        <td>Dropbox Developer Documentation — "Files API v2"</td>
                        <td>Real-world API design for file sync: cursor-based delta, upload sessions, and content hashing.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Related Technologies
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
                  {[
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 's3', name: 'Amazon S3', icon: '🪣' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'nginx', name: 'NGINX', icon: '🌐' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📉' },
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

export default FileStorageSystem;