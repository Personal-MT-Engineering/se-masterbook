import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import TechTooltip from '../components/TechTooltip';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'introduction', label: 'Introduction' },
  { id: 'compute', label: 'Compute Services' },
  { id: 'storage', label: 'Storage Services' },
  { id: 'database', label: 'Database Services' },
  { id: 'networking', label: 'Networking & Content Delivery' },
  { id: 'messaging', label: 'Messaging & Streaming' },
  { id: 'security', label: 'Security & Identity' },
  { id: 'monitoring', label: 'Monitoring & Observability' },
  { id: 'ml-ai', label: 'ML & AI Services' },
  { id: 'devops', label: 'DevOps & Infrastructure' },
  { id: 'references', label: 'References' },
];

function GoogleCloudComponents() {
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
            &larr; Back to Problems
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
            <h1 className="problem-detail__title">Google Cloud Components for System Design</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Spotify, Twitter, PayPal, Target</span>
              <span className="problem-detail__meta-item">🏗️ Cloud & Fundamentals</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">system-design</span>
              <span className="tag tag--cloud">cloud</span>
              <span className="tag tag--distributed">architecture</span>
              <span className="tag tag--distributed">distributed</span>
              <span className="tag tag--scalability">scalability</span>
              <span className="tag tag--database">database</span>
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
                    <span className="summary-box__item-value">Understanding Google Cloud services and when to use each in system design</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">~30 core services across 9 categories</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Leveraging Google-scale infrastructure, choosing managed vs serverless, data analytics</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Categories</span>
                    <span className="summary-box__item-value">Compute, Storage, Database, Networking, Messaging, Security, Monitoring, ML/AI, DevOps</span>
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
                  Google Cloud Platform (GCP) launched in <strong>2008</strong> with App Engine as its first
                  product, and has grown to command roughly <strong>11% of the global cloud market share</strong>,
                  making it the third-largest cloud provider behind AWS and Azure. What sets GCP apart is that
                  it was born directly from Google's internal infrastructure -- the same systems that power
                  Search, YouTube, and Gmail at planetary scale.
                </p>
                <p>
                  Many of the most influential distributed systems technologies originated at Google and were
                  later open-sourced or commercialized as GCP services. <strong>Borg</strong> became{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>, the <strong>Bigtable paper</strong>{' '}
                  inspired HBase and Cassandra, <strong>Spanner</strong> became Cloud Spanner (the only globally
                  consistent relational database available as a service), and <strong>MapReduce</strong> laid
                  the foundation for modern data processing frameworks.
                </p>
                <p>
                  GCP's core strengths in system design interviews center around three areas:{' '}
                  <strong>Kubernetes</strong> (Google invented K8s and GKE remains the most mature managed
                  Kubernetes offering), <strong>data analytics</strong> (BigQuery is the gold standard for
                  serverless data warehousing), and <strong>ML/AI</strong> (Vertex AI, TPUs, and pre-trained
                  models). Major companies running on GCP include Spotify, Twitter/X, PayPal, Target, and
                  Snap.
                </p>
                <p>
                  For system design purposes, you need to understand approximately <strong>30 core
                  services</strong> across 9 categories. This guide covers each service with its architecture,
                  configuration options, and -- most importantly -- when to reach for it in a system design
                  interview.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Key Insight:</strong> GCP is the strongest cloud for data analytics and ML
                    workloads. If your system design involves large-scale data processing, real-time
                    analytics, or machine learning pipelines, GCP services like BigQuery, Dataflow, and
                    Vertex AI should be your first consideration.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COMPUTE ============ */}
          <section id="compute">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Compute Services
                </h2>
                <p>
                  GCP offers a full spectrum of compute options, from raw virtual machines to fully serverless
                  containers. The key decision in system design is how much operational overhead you are
                  willing to accept in exchange for control. Compute Engine gives maximum control, Cloud Run
                  gives zero-ops containers, and Cloud Functions handles individual event-driven functions.
                </p>

                {/* Compute Engine */}
                <h3>Compute Engine</h3>
                <p>
                  <strong>What it is:</strong> Infrastructure-as-a-Service (IaaS) virtual machines with both
                  predefined and custom machine types. Compute Engine provides the most flexible compute
                  option on GCP, supporting any workload that can run on a Linux or Windows VM.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Compute Engine uses KVM-based virtualization with live
                  migration, meaning Google can move your VM between physical hosts without downtime during
                  maintenance events. It supports sole-tenant nodes for compliance-sensitive workloads and
                  offers preemptible VMs (fixed 24-hour max) and spot VMs (no maximum duration but can be
                  reclaimed) at 60-91% discounts.
                </p>
                <p>
                  <strong>Configuration:</strong> Machine families include general-purpose (E2, N2),
                  compute-optimized (C2), memory-optimized (M2), and accelerator-optimized (A2/G2 for GPU
                  workloads). Pricing tiers span on-demand, committed use discounts (1-3 year), and
                  preemptible/spot. Managed instance groups enable auto-scaling and auto-healing.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> General-purpose compute needs, GPU/TPU
                  workloads for ML training, lift-and-shift migrations from on-premises, workloads requiring
                  custom machine types (exact CPU/memory ratios), and any scenario where you need full OS-level
                  control.
                </p>

                {/* Cloud Functions */}
                <h3>Cloud Functions</h3>
                <p>
                  <strong>What it is:</strong> Serverless event-driven functions available in 1st generation
                  and 2nd generation. Cloud Functions lets you deploy single-purpose code that runs in
                  response to events without managing any infrastructure.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> 2nd gen Cloud Functions are built on Cloud Run under the
                  hood, which gives them access to more triggers, longer timeouts (up to 60 minutes vs 9
                  minutes for 1st gen), larger instance sizes, concurrency support, and traffic splitting. The
                  function is packaged as a container and scales automatically based on incoming events.
                </p>
                <p>
                  <strong>Configuration:</strong> Supported runtimes include Node.js, Python, Go, and Java.
                  Key settings are memory allocation (up to 32 GB in 2nd gen), timeout duration, and trigger
                  type. Triggers include HTTP requests, Pub/Sub messages, Cloud Storage events, Firestore
                  changes, and Firebase Authentication events.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Event-driven processing (image uploaded to
                  Cloud Storage triggers a resize function), webhook handlers, lightweight API endpoints,
                  glue code connecting GCP services, and any scenario where you need short-lived compute
                  triggered by an event.
                </p>

                {/* GKE */}
                <h3>Google Kubernetes Engine (GKE)</h3>
                <p>
                  <strong>What it is:</strong> Managed Kubernetes service and the most mature managed K8s
                  offering available. Google invented Kubernetes (born from their internal Borg system), so
                  GKE benefits from first-party expertise and the fastest access to new K8s features.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> GKE offers two modes: Autopilot (fully managed -- Google
                  manages nodes, scaling, and security) and Standard (you manage node pools). Features
                  include node auto-provisioning, vertical/horizontal pod autoscaling, and multi-cluster
                  management with Anthos for hybrid and multi-cloud deployments.
                </p>
                <p>
                  <strong>Configuration:</strong> Choose Autopilot vs Standard mode, release channels (Rapid,
                  Regular, Stable) for version management, node pools with specific machine types, and
                  Workload Identity for secure access to GCP services from pods.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Container orchestration for microservices
                  architectures, workloads requiring fine-grained scaling and deployment control, multi-cloud
                  strategies using Anthos, and teams with existing Kubernetes expertise.
                </p>

                {/* Cloud Run */}
                <h3>Cloud Run</h3>
                <p>
                  <strong>What it is:</strong> Serverless container platform built on Knative that lets you
                  deploy any container without managing infrastructure. Cloud Run bridges the gap between
                  Functions (too limited) and Kubernetes (too complex).
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> You deploy any Docker container image, and Cloud Run handles
                  scaling, networking, and TLS. It scales to zero when there is no traffic (pay nothing) and
                  scales up automatically based on incoming requests. Billing is request-based -- you pay only
                  for the time your container handles requests.
                </p>
                <p>
                  <strong>Configuration:</strong> CPU and memory allocation per instance, concurrency (how
                  many simultaneous requests per container), minimum and maximum instance counts, and CPU
                  allocation mode (always allocated vs request-only, which affects pricing and cold starts).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Containerized applications without the
                  overhead of managing Kubernetes, HTTP APIs and web services, background workers processing
                  from Pub/Sub, and any workload where you want container flexibility with serverless
                  operations.
                </p>

                {/* App Engine */}
                <h3>App Engine</h3>
                <p>
                  <strong>What it is:</strong> Platform-as-a-Service (PaaS) offering in two flavors: Standard
                  environment (sandboxed, fast scale-up, limited runtimes) and Flexible environment (custom
                  runtimes on Compute Engine VMs via Docker).
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Standard environment runs in a sandbox with fast scale-up
                  (including scale to zero) and automatic security patches. Flexible environment runs
                  Docker containers on Compute Engine VMs, supporting any runtime but with slower scaling.
                  App Engine was GCP's first product (2008) and remains a simple way to deploy web apps.
                </p>
                <p>
                  <strong>Configuration:</strong> Standard vs Flexible environment, instance class (F1, F2,
                  F4 for Standard; customizable for Flexible), auto-scaling settings (min/max instances,
                  target utilization), and traffic splitting for canary deployments.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Simple web applications, rapid prototyping.
                  Note that App Engine is less common in modern architectures -- Cloud Run is generally
                  preferred for new projects as it offers more flexibility with the same serverless
                  operational model.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STORAGE ============ */}
          <section id="storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💾</span>
                  Storage Services
                </h2>
                <p>
                  GCP storage services cover the three fundamental storage types: object storage (Cloud
                  Storage), block storage (Persistent Disk), and file storage (Filestore). In system
                  design, Cloud Storage is used in nearly every architecture for static assets, backups,
                  and data lakes.
                </p>

                {/* Cloud Storage */}
                <h3>Cloud Storage</h3>
                <p>
                  <strong>What it is:</strong> Object storage service organized into buckets containing
                  objects, similar to Amazon S3. Cloud Storage is one of the most frequently used GCP
                  services, providing durable, highly available storage for any type of data.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cloud Storage offers four storage classes based on access
                  frequency: Standard (frequent access), Nearline (30-day minimum storage), Coldline
                  (90-day minimum), and Archive (365-day minimum). Each class trades lower storage cost
                  for higher retrieval cost. Objects are immutable; updating an object replaces it entirely.
                </p>
                <p>
                  <strong>Configuration:</strong> Storage class selection, lifecycle rules for automatic
                  transitions between classes, object versioning for accidental deletion protection,
                  retention policies for compliance, and Autoclass (automatically moves objects between
                  classes based on access patterns).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Static asset hosting (images, CSS, JS),
                  backup and disaster recovery, data lake storage for analytics pipelines, media storage
                  (video, audio), and static website hosting with Cloud CDN.
                </p>

                {/* Persistent Disk */}
                <h3>Persistent Disk</h3>
                <p>
                  <strong>What it is:</strong> Block storage volumes for Compute Engine VMs and GKE nodes.
                  Persistent Disks provide reliable, high-performance block storage that persists
                  independently of VM lifecycle.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Persistent Disks are network-attached (not local), which
                  means they survive VM deletion and can be snapshotted. They come in zonal (single zone)
                  and regional (replicated across two zones) variants. Snapshots are incremental and
                  can be used to create new disks in any region.
                </p>
                <p>
                  <strong>Configuration:</strong> Disk types include pd-standard (HDD, cheapest), pd-balanced
                  (SSD, good price/performance), pd-ssd (SSD, high IOPS), and pd-extreme (highest
                  performance, configurable IOPS). Size determines both capacity and IOPS/throughput.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> VM boot disks, database storage requiring
                  consistent I/O performance, any workload needing block-level storage attached to compute
                  instances.
                </p>

                {/* Filestore */}
                <h3>Filestore</h3>
                <p>
                  <strong>What it is:</strong> Managed NFS (Network File System) file storage service
                  providing shared file systems accessible from Compute Engine VMs and GKE clusters.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Filestore provides NFSv3-compatible file shares with high
                  throughput and regional availability. Instances are provisioned with a fixed capacity and
                  can be mounted by multiple clients simultaneously, making it ideal for shared workloads.
                </p>
                <p>
                  <strong>Configuration:</strong> Tiers include Basic HDD (cheapest), Basic SSD (low-latency),
                  Enterprise (multi-zone HA with snapshots), and High Scale SSD (up to 100 TB, highest
                  throughput). Capacity is provisioned at creation time.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Shared file storage across multiple VMs or
                  containers, GKE persistent volumes requiring ReadWriteMany access mode, media processing
                  workflows, and legacy applications requiring POSIX file system semantics.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATABASE ============ */}
          <section id="database">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Database Services
                </h2>
                <p>
                  GCP has the richest database portfolio of any cloud provider, reflecting Google's deep
                  history in database research. Cloud Spanner (globally consistent relational), Bigtable
                  (wide-column NoSQL), and BigQuery (serverless data warehouse) are all first-of-their-kind
                  services with no direct equivalent on other clouds.
                </p>

                {/* Cloud SQL */}
                <h3>Cloud SQL</h3>
                <p>
                  <strong>What it is:</strong> Managed relational database service supporting MySQL,
                  PostgreSQL, and SQL Server. Cloud SQL handles backups, replication, patching, and
                  failover so you can focus on your application.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cloud SQL provides fully managed database instances with
                  automated backups, binary logging for point-in-time recovery, and automated maintenance
                  windows. High availability uses regional instances with synchronous replication to a
                  standby in a different zone, with automatic failover.
                </p>
                <p>
                  <strong>Configuration:</strong> Machine type (shared-core to 96 vCPUs), storage type and
                  size (SSD or HDD, up to 64 TB), HA configuration (regional for production), read replicas
                  (up to 10, including cross-region), and network access (private IP recommended, authorized
                  networks for public).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Standard relational workloads, OLTP
                  applications, web application backends, any system needing ACID transactions at moderate
                  scale (up to ~10K QPS with read replicas).
                </p>

                {/* Cloud Spanner */}
                <h3>Cloud Spanner</h3>
                <p>
                  <strong>What it is:</strong> Globally distributed, strongly consistent relational database
                  that combines the benefits of relational structure with horizontal scalability. Spanner
                  is the only database of its kind available as a managed service.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Spanner uses TrueTime, a globally synchronized clock system
                  built on atomic clocks and GPS receivers in every Google data center. This enables external
                  consistency (the strongest consistency guarantee possible) across globally distributed data.
                  Data is automatically sharded across nodes, and Spanner handles rebalancing transparently.
                </p>
                <p>
                  <strong>Configuration:</strong> Capacity measured in processing units (100 PU minimum) or
                  nodes (1 node = 1000 PU). Deployment can be regional (single region, 99.999% SLA) or
                  multi-region (across continents, 99.999% SLA). Leader regions control write latency
                  placement.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Global transactions requiring strong
                  consistency (financial systems, inventory management), systems needing both SQL semantics
                  and horizontal scalability, and any workload that has outgrown Cloud SQL but still needs
                  relational guarantees.
                </p>

                {/* Cloud Bigtable */}
                <h3>Cloud Bigtable</h3>
                <p>
                  <strong>What it is:</strong> Wide-column NoSQL database -- the original. Google's 2006
                  Bigtable paper directly inspired Apache HBase and influenced Cassandra. Cloud Bigtable
                  is the managed version of this foundational technology.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Data is stored as sorted key-value pairs where row-key
                  design is critical for performance. Bigtable automatically splits data into tablets and
                  distributes them across nodes. Compaction merges and optimizes data files in the
                  background. There is no secondary index -- all access patterns must be designed around
                  the row key.
                </p>
                <p>
                  <strong>Configuration:</strong> Nodes with SSD or HDD storage, single or multi-cluster
                  replication (for HA and read scaling), and auto-scaling based on CPU utilization or
                  storage. Minimum of 1 node per cluster.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Time-series data (metrics, IoT sensor data),
                  high-throughput analytics workloads, and any system requiring consistent single-digit
                  millisecond latency at massive scale (greater than 10K QPS).
                </p>

                {/* Firestore */}
                <h3>Firestore</h3>
                <p>
                  <strong>What it is:</strong> Serverless document database with real-time synchronization
                  and offline support. Firestore is the evolution of the original Datastore and is deeply
                  integrated with Firebase for mobile and web development.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Data is organized as documents within collections. Firestore
                  provides real-time listeners that push updates to connected clients instantly, offline
                  support with automatic sync when connectivity is restored, and strong consistency for all
                  reads (unlike the eventual consistency of the original Datastore).
                </p>
                <p>
                  <strong>Configuration:</strong> Native mode (full Firestore features including real-time
                  sync) vs Datastore mode (backward compatible with legacy Datastore API), composite indexes
                  for complex queries, and TTL policies for automatic document expiration.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Mobile and web application backends
                  requiring real-time sync, serverless applications paired with Cloud Functions, user
                  profiles and session data, and any application where offline-first capability is needed.
                </p>

                {/* Memorystore */}
                <h3>Memorystore</h3>
                <p>
                  <strong>What it is:</strong> Fully managed in-memory data store service supporting both
                  Redis and Memcached. Memorystore provides sub-millisecond latency for caching and
                  real-time data access patterns.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Memorystore runs fully managed Redis or Memcached instances
                  in your VPC. Redis instances support high availability with automatic failover to replicas.
                  All data is stored in memory for sub-millisecond read/write latency. Redis instances
                  support persistence for durability.
                </p>
                <p>
                  <strong>Configuration:</strong> Choose Redis or Memcached engine. Redis tiers include Basic
                  (single node, no HA) and Standard (HA with replicas and automatic failover). Instance sizes
                  range from 1 GB to 300 GB of memory.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Application-level caching (database query
                  results, API responses), session storage, real-time analytics leaderboards, and pub/sub
                  messaging patterns using Redis.
                </p>

                {/* BigQuery */}
                <h3>BigQuery</h3>
                <p>
                  <strong>What it is:</strong> Serverless, petabyte-scale columnar data warehouse. BigQuery
                  is GCP's flagship analytics service and arguably the most innovative data warehouse
                  available on any cloud platform.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> BigQuery is built on three internal Google technologies:
                  Dremel (the distributed query engine), Colossus (the distributed storage system), and
                  Jupiter (the petabit-scale network). It is truly serverless -- there is no cluster to
                  provision, manage, or scale. You load data and run SQL queries; BigQuery handles
                  everything else.
                </p>
                <p>
                  <strong>Configuration:</strong> Pricing models include on-demand (pay per TB scanned) and
                  capacity-based (flat-rate slots). Performance optimization through partitioned tables (by
                  date, integer range, or ingestion time), clustered tables (sorted by specified columns),
                  materialized views, and BI Engine (in-memory acceleration for dashboards).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Analytics and business intelligence, OLAP
                  workloads, data warehousing, ML directly on warehouse data (BigQuery ML), streaming
                  analytics with real-time inserts, and any scenario requiring ad-hoc SQL queries over
                  massive datasets.
                </p>

                {/* AlloyDB */}
                <h3>AlloyDB</h3>
                <p>
                  <strong>What it is:</strong> PostgreSQL-compatible database built by Google that delivers
                  up to 4x the performance of standard PostgreSQL for transactional workloads and up to
                  100x for analytical queries.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> AlloyDB uses a disaggregated compute and storage
                  architecture where the storage layer is built on Google's distributed infrastructure. It
                  includes a columnar engine that automatically accelerates analytical queries without
                  requiring a separate data warehouse, and an ML-powered autovacuum system that optimizes
                  maintenance automatically.
                </p>
                <p>
                  <strong>Configuration:</strong> Primary instance for read-write operations, read pool
                  instances for scaling read traffic, cross-region replication for disaster recovery, and
                  automatic storage scaling.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> PostgreSQL workloads that need higher
                  performance without application changes, mixed OLTP/OLAP workloads (the columnar engine
                  handles analytics without needing BigQuery), and as an upgrade path from Cloud SQL
                  PostgreSQL.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ NETWORKING ============ */}
          <section id="networking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Networking & Content Delivery
                </h2>
                <p>
                  GCP networking has a unique design philosophy: VPCs are global by default (unlike
                  AWS and Azure where VPCs/VNets are regional). This simplifies multi-region architectures
                  significantly. Google's private backbone network, one of the largest in the world,
                  underlies all GCP networking.
                </p>

                {/* VPC */}
                <h3>VPC (Virtual Private Cloud)</h3>
                <p>
                  <strong>What it is:</strong> Global virtual network that forms the networking foundation
                  for every GCP architecture. Unlike AWS VPCs (regional) and Azure VNets (regional), GCP
                  VPCs span all regions automatically.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> A VPC is global by default, with subnets being regional.
                  This means VMs in different regions within the same VPC can communicate over internal IP
                  addresses without any peering or VPN setup. Firewall rules are applied at the VPC level
                  and can target instances using tags or service accounts.
                </p>
                <p>
                  <strong>Configuration:</strong> Subnets (regional, with primary and secondary IP ranges),
                  firewall rules (allow/deny with priority ordering), routes, VPC peering (connect separate
                  VPCs), Private Google Access (access GCP APIs without public IP), and Shared VPC
                  (centralized networking across projects).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Every GCP architecture requires VPC
                  configuration. It is the foundational networking layer for all compute, database, and
                  service deployments.
                </p>

                {/* Cloud CDN */}
                <h3>Cloud CDN</h3>
                <p>
                  <strong>What it is:</strong> Content delivery network that caches content at Google's
                  edge locations worldwide. Cloud CDN is tightly integrated with Cloud Load Balancing,
                  making it easy to enable caching for any load-balanced backend.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cloud CDN caches HTTP(S) responses at Google's edge points
                  of presence. It supports three cache modes: CACHE_ALL_STATIC (automatically cache static
                  content types), USE_ORIGIN_HEADERS (respect Cache-Control headers from your origin), and
                  FORCE_CACHE_ALL (cache everything regardless of headers).
                </p>
                <p>
                  <strong>Configuration:</strong> Cache mode selection, default and maximum TTL settings,
                  negative caching (cache 404s, 410s), signed URLs and signed cookies for access control,
                  and cache invalidation by URL path or tag.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Static content delivery (images, CSS, JS
                  files), API response acceleration for read-heavy endpoints, media distribution (video
                  streaming), and reducing latency for global users.
                </p>

                {/* Cloud DNS */}
                <h3>Cloud DNS</h3>
                <p>
                  <strong>What it is:</strong> Managed authoritative DNS service with 100% availability SLA.
                  Cloud DNS provides both public DNS (internet-facing) and private DNS (VPC-internal)
                  resolution.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cloud DNS uses anycast to serve DNS queries from the
                  nearest Google edge location, ensuring low latency globally. It supports DNSSEC for
                  authentication of DNS responses and private zones for internal service discovery within
                  VPCs.
                </p>
                <p>
                  <strong>Configuration:</strong> Public zones (internet-facing domains) and private zones
                  (VPC-internal names), routing policies including weighted (traffic splitting), geolocation
                  (route by client location), and failover (automatic failover to backup).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Domain name management, private DNS for
                  internal service discovery within VPCs, and DNS-based load balancing or geographic routing.
                </p>

                {/* Cloud Load Balancing */}
                <h3>Cloud Load Balancing</h3>
                <p>
                  <strong>What it is:</strong> Global and regional load balancing supporting both Layer 4
                  (TCP/UDP) and Layer 7 (HTTP/HTTPS) traffic. GCP load balancing requires no pre-warming
                  -- it can handle sudden traffic spikes without advance notice.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> The Global HTTP(S) Load Balancer is Envoy-based and provides
                  a single anycast IP address that routes traffic to the nearest healthy backend worldwide.
                  Regional load balancers handle TCP/UDP traffic within a single region. Internal load
                  balancers provide private load balancing within your VPC.
                </p>
                <p>
                  <strong>Configuration:</strong> Backend services define where traffic goes, health checks
                  determine backend availability, URL maps route requests to different backends based on
                  path/host, SSL certificates for HTTPS termination, and Cloud Armor integration for
                  security.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> All web traffic distribution, global anycast
                  load balancing for multi-region deployments, gRPC load balancing, WebSocket support, and
                  any architecture serving HTTP traffic.
                </p>

                {/* Cloud Armor */}
                <h3>Cloud Armor</h3>
                <p>
                  <strong>What it is:</strong> Web Application Firewall (WAF) and DDoS protection service
                  that applies security policies at the load balancer level to filter malicious traffic
                  before it reaches your application.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Security policies are attached to backend services on the
                  load balancer. Each policy contains ordered rules that allow, deny, rate limit, or
                  redirect traffic based on IP ranges, geographic origin, or request attributes.
                  Pre-configured WAF rules protect against OWASP Top 10 vulnerabilities. Adaptive
                  Protection uses ML to detect and mitigate attacks automatically.
                </p>
                <p>
                  <strong>Configuration:</strong> Security policies with prioritized rules, rule actions
                  (allow, deny, rate limit, redirect), pre-configured WAF rule sets (SQL injection, XSS),
                  and Adaptive Protection (ML-based threat detection).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> DDoS protection for public-facing services,
                  WAF for web application security, bot management, and rate limiting APIs.
                </p>

                {/* Cloud Interconnect */}
                <h3>Cloud Interconnect</h3>
                <p>
                  <strong>What it is:</strong> Dedicated or partner-based private network connection between
                  your on-premises infrastructure and GCP, bypassing the public internet for higher
                  bandwidth, lower latency, and more consistent performance.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> Dedicated Interconnect provides physical connections at
                  10 Gbps or 100 Gbps links directly to Google's network at colocation facilities. Partner
                  Interconnect connects through a supported service provider when you cannot meet Google
                  at a colocation facility. VLAN attachments carry traffic over the connection.
                </p>
                <p>
                  <strong>Configuration:</strong> Dedicated (direct physical connection) vs Partner (through
                  a provider), capacity selection, redundancy configuration (99.9% or 99.99% SLA), and
                  MACsec encryption for data-in-transit security.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Hybrid cloud architectures requiring private
                  connectivity, high-bandwidth data transfer between on-premises and cloud, and workloads
                  with strict latency or security requirements for cloud connectivity.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MESSAGING ============ */}
          <section id="messaging">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📨</span>
                  Messaging & Streaming
                </h2>
                <p>
                  GCP's messaging services are centered around Pub/Sub, a serverless messaging backbone
                  that handles both traditional pub/sub messaging and stream processing ingestion. Combined
                  with Dataflow for processing and Eventarc for routing, GCP provides a complete
                  event-driven architecture stack.
                </p>

                {/* Pub/Sub */}
                <h3>Cloud Pub/Sub</h3>
                <p>
                  <strong>What it is:</strong> Serverless messaging and event streaming service supporting
                  at-least-once and exactly-once delivery semantics. Pub/Sub is the backbone of
                  event-driven architectures on GCP.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Publishers send messages to topics, and subscribers receive
                  messages through subscriptions. Each subscription independently tracks which messages
                  have been acknowledged. Delivery modes include pull (subscribers request messages), push
                  (Pub/Sub sends to an HTTP endpoint), and BigQuery (writes directly to a table). Supports
                  message ordering with ordering keys and dead-letter queues for failed messages. Exactly-once
                  delivery is available for pull subscriptions.
                </p>
                <p>
                  <strong>Configuration:</strong> Subscription types (pull, push, BigQuery export), message
                  retention (up to 7 days), ordering keys for ordered delivery, message filtering
                  (server-side attribute filtering to reduce subscriber load), and dead-letter topics for
                  poison messages.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Event-driven architectures, decoupling
                  microservices, streaming data ingestion into BigQuery or Dataflow, fan-out patterns (one
                  event triggers multiple subscribers), and any asynchronous communication between services.
                </p>

                {/* Dataflow */}
                <h3>Dataflow</h3>
                <p>
                  <strong>What it is:</strong> Managed Apache Beam service for unified batch and stream data
                  processing. Dataflow is the execution engine for data pipelines that need to handle both
                  historical and real-time data with exactly-once processing guarantees.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Dataflow runs Apache Beam pipelines, which provide a unified
                  programming model for both batch and streaming. The same pipeline code can process bounded
                  (batch) and unbounded (streaming) data. Dataflow handles autoscaling workers, exactly-once
                  processing, and watermark tracking for late data. Templates allow reusable, parameterized
                  pipelines.
                </p>
                <p>
                  <strong>Configuration:</strong> Job type (batch or streaming), worker machine type and count,
                  autoscaling settings, Dataflow templates (pre-built or custom), and Apache Beam SDK
                  (Java, Python, Go).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Real-time stream processing (from Pub/Sub),
                  ETL pipelines (Cloud Storage to BigQuery), real-time analytics with windowing and
                  aggregations, and any workload needing unified batch and stream processing.
                </p>

                {/* Eventarc */}
                <h3>Eventarc</h3>
                <p>
                  <strong>What it is:</strong> Event routing service that connects event producers to Cloud
                  Run services, GKE workloads, and Workflows. Eventarc standardizes how events are
                  delivered across the GCP ecosystem.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Eventarc routes events from over 130 Google Cloud sources,
                  third-party SaaS providers, and custom applications to Cloud Run, GKE, or Cloud Workflows
                  destinations. Events follow the CloudEvents specification for standardized event format.
                </p>
                <p>
                  <strong>Configuration:</strong> Triggers define which events to capture and where to route
                  them, event filters narrow events by type or attributes, channels group related triggers,
                  and event providers define the event sources.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Event-driven serverless architectures,
                  connecting GCP service events to Cloud Run handlers, orchestrating multi-step workflows
                  triggered by events, and building reactive systems.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECURITY ============ */}
          <section id="security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Security & Identity
                </h2>
                <p>
                  GCP security is built on a zero-trust model with IAM at its foundation. Every API call
                  is authenticated and authorized through IAM. GCP's resource hierarchy
                  (Organization, Folder, Project) allows security policies to be inherited top-down, making
                  governance at scale more manageable.
                </p>

                {/* Cloud IAM */}
                <h3>Cloud IAM</h3>
                <p>
                  <strong>What it is:</strong> Identity and Access Management service that controls who
                  (identity) can do what (role) on which resource (policy). IAM is the foundational security
                  layer for every GCP deployment.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> IAM uses a model of members (users, service accounts,
                  Google groups), roles (collections of permissions -- predefined or custom), and policies
                  (bindings of members to roles on a resource). Policies are inherited down the resource
                  hierarchy: Organization policies apply to all folders, projects, and resources within.
                </p>
                <p>
                  <strong>Configuration:</strong> Policies at organization, folder, and project levels,
                  predefined roles (over 1000 available) vs custom roles (fine-grained permission sets),
                  service accounts for application identity, and Workload Identity Federation for external
                  identity providers (AWS, Azure AD, OIDC).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Every GCP architecture requires IAM
                  configuration. It is the foundational security layer controlling access to all resources
                  and services.
                </p>

                {/* Cloud KMS */}
                <h3>Cloud KMS</h3>
                <p>
                  <strong>What it is:</strong> Key Management Service for creating, managing, and using
                  cryptographic keys. Cloud KMS enables encryption at rest with customer-managed keys
                  (CMEK) across all GCP services.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Keys are organized in key rings (which are regional or
                  global) and support envelope encryption (data encrypted with a data encryption key, which
                  is itself encrypted with a key in KMS). Key rotation can be automatic on a schedule. Keys
                  can be software-backed, HSM-backed, or externally managed (Cloud External Key Manager).
                </p>
                <p>
                  <strong>Configuration:</strong> Key rings and keys organized by region, rotation period
                  (automatic rotation), protection level (SOFTWARE for standard, HSM for hardware security
                  module, EXTERNAL for keys held outside Google), and key purpose (encrypt/decrypt, sign,
                  MAC).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Encryption at rest with CMEK for compliance
                  requirements, CMEK for GCP services (Cloud Storage, BigQuery, Cloud SQL), digital signing
                  operations, and any system with regulatory key management requirements.
                </p>

                {/* Security Command Center */}
                <h3>Security Command Center</h3>
                <p>
                  <strong>What it is:</strong> Centralized security and risk management platform that
                  provides asset inventory, vulnerability detection, threat detection, and compliance
                  monitoring across your GCP organization.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> Security Command Center scans your GCP environment for
                  misconfigurations, vulnerabilities, and threats. It maintains an asset inventory,
                  detects common security misconfigurations (public buckets, open firewall rules), and
                  in Premium tier includes Event Threat Detection (detects active threats using log
                  analysis).
                </p>
                <p>
                  <strong>Configuration:</strong> Standard tier (free, basic vulnerability scanning) vs
                  Premium tier (advanced threat detection, compliance monitoring), findings management,
                  and notification channels for alerts.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Security posture management for
                  production environments, compliance monitoring (PCI DSS, HIPAA, CIS benchmarks),
                  and threat detection in security-sensitive architectures.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING ============ */}
          <section id="monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Monitoring & Observability
                </h2>
                <p>
                  GCP's observability stack is part of the Cloud Operations suite (formerly Stackdriver).
                  It provides integrated monitoring, logging, and tracing that work together to give
                  full visibility into your applications and infrastructure.
                </p>

                {/* Cloud Monitoring */}
                <h3>Cloud Monitoring</h3>
                <p>
                  <strong>What it is:</strong> Metrics collection, dashboarding, and alerting service that
                  forms the core of GCP's observability stack. Cloud Monitoring automatically collects
                  metrics from all GCP services without any additional configuration.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cloud Monitoring automatically collects over 1,500 metrics
                  from GCP services (CPU, memory, disk, network for Compute Engine; request count, latency
                  for Cloud Run; etc.). You can also send custom metrics via the API. Uptime checks probe
                  your endpoints from multiple global locations. SLO monitoring tracks your service level
                  objectives and burn rates.
                </p>
                <p>
                  <strong>Configuration:</strong> Custom dashboards with charts and widgets, alerting policies
                  with conditions and notification channels (email, Slack, PagerDuty, Pub/Sub), metric scopes
                  for multi-project monitoring, and uptime check configuration.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Every GCP architecture needs monitoring. It
                  is foundational for operational visibility, alerting on anomalies, tracking SLOs, and
                  understanding system health.
                </p>

                {/* Cloud Logging */}
                <h3>Cloud Logging</h3>
                <p>
                  <strong>What it is:</strong> Centralized log management service that automatically
                  collects platform logs, audit logs, and application logs from all GCP services.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cloud Logging automatically ingests platform logs (GCP
                  service operations) and audit logs (who did what, when) without configuration. Application
                  logs can be sent via agents or client libraries. The log router processes all incoming logs
                  and routes them to sinks (destinations). Log Analytics provides SQL-based querying through
                  a BigQuery-linked dataset.
                </p>
                <p>
                  <strong>Configuration:</strong> Log buckets for storage with configurable retention, sinks
                  for routing logs to BigQuery (for analytics), Cloud Storage (for archival), or Pub/Sub
                  (for streaming), retention periods per bucket, and exclusion filters to reduce costs by
                  dropping unwanted logs.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Centralized logging for all services,
                  compliance and security auditing (audit logs are immutable), troubleshooting and debugging,
                  and log-based metrics for alerting.
                </p>

                {/* Cloud Trace */}
                <h3>Cloud Trace</h3>
                <p>
                  <strong>What it is:</strong> Distributed tracing service that collects latency data from
                  your application to help identify performance bottlenecks across microservice architectures.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cloud Trace is compatible with OpenTelemetry and provides
                  automatic instrumentation for GCP services (App Engine, Cloud Run, Cloud Functions
                  automatically report traces). For custom applications, you instrument with OpenTelemetry
                  SDKs. Trace data shows the full request path across services with timing for each span.
                </p>
                <p>
                  <strong>Configuration:</strong> Sampling rate (percentage of requests traced), trace
                  analysis reports (auto-generated latency distributions), and latency reports showing
                  percentile breakdowns by URL.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Debugging latency in distributed
                  microservice architectures, identifying performance bottlenecks across service boundaries,
                  and performance optimization of multi-service request flows.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ML/AI ============ */}
          <section id="ml-ai">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  ML & AI Services
                </h2>
                <p>
                  GCP leads in ML/AI services, reflecting Google's research dominance in artificial
                  intelligence. From pre-trained APIs (Vision AI, Natural Language AI) to custom model
                  training (Vertex AI) to specialized hardware (TPUs), GCP provides the most complete
                  ML stack of any cloud provider.
                </p>

                {/* Vertex AI */}
                <h3>Vertex AI</h3>
                <p>
                  <strong>What it is:</strong> Unified ML platform that brings together model training,
                  deployment, and MLOps into a single service. Vertex AI is the hub for all custom ML
                  development on GCP.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Vertex AI combines AutoML (no-code model training) with
                  custom training (bring your own code using TensorFlow, PyTorch, XGBoost, etc.). It
                  includes a model registry for version management, pipelines for reproducible ML workflows,
                  a feature store for shared feature management, and model monitoring for detecting drift
                  and skew in production.
                </p>
                <p>
                  <strong>Configuration:</strong> Training compute (machine type, GPU/TPU selection),
                  endpoint deployment (traffic splitting, auto-scaling), pipeline DAG definitions, and
                  feature store configuration.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Custom ML model development and training,
                  MLOps pipelines for model lifecycle management, end-to-end ML workflows from data
                  preparation to production serving, and any system design requiring real-time ML inference.
                </p>

                {/* AutoML */}
                <h3>AutoML</h3>
                <p>
                  <strong>What it is:</strong> No-code ML model training service (now part of Vertex AI)
                  that enables teams to build custom ML models without deep machine learning expertise.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> AutoML uses transfer learning and neural architecture search
                  to automatically find the best model architecture for your data. You provide labeled
                  training data, and AutoML handles feature engineering, model selection, hyperparameter
                  tuning, and training. The resulting model can be deployed to a Vertex AI endpoint for
                  serving.
                </p>
                <p>
                  <strong>Configuration:</strong> Dataset (upload labeled data), model type (image
                  classification, object detection, text classification, tabular regression/classification,
                  video classification), and training budget (node hours).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Building ML models without deep expertise,
                  quick prototyping and baseline models, scenarios where labeled data is available but ML
                  engineering resources are limited.
                </p>

                {/* Vision AI */}
                <h3>Vision AI</h3>
                <p>
                  <strong>What it is:</strong> Pre-built computer vision APIs that provide image analysis
                  capabilities out of the box, without any model training. Simply send an image to the API
                  and receive structured analysis results.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> Vision AI exposes REST and gRPC APIs for multiple vision
                  tasks: label detection (identify objects and concepts), OCR (extract text from images),
                  face detection (detect faces and attributes), safe search (content moderation), and
                  product search (visual product matching). For custom needs, AutoML Vision allows training
                  on your own image data.
                </p>
                <p>
                  <strong>Configuration:</strong> Feature type selection (which analysis to perform), model
                  version, and optional custom model training through AutoML Vision for domain-specific
                  recognition.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Image analysis without building custom
                  models, OCR for document processing, content moderation for user-generated images, and
                  visual product search in e-commerce.
                </p>

                {/* Natural Language AI */}
                <h3>Natural Language AI</h3>
                <p>
                  <strong>What it is:</strong> Pre-built NLP APIs for text analysis including entity
                  recognition, sentiment analysis, syntax parsing, and content classification.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> Natural Language AI provides REST APIs for entity recognition
                  (identify people, places, organizations), sentiment analysis (determine positive/negative
                  tone at document and sentence level), syntax analysis (dependency parsing, POS tagging),
                  and content classification (categorize text into 700+ categories).
                </p>
                <p>
                  <strong>Configuration:</strong> Feature type selection, model version (latest or specific),
                  and optional custom entity extraction training for domain-specific entities.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Text analysis in content platforms,
                  sentiment analysis for customer feedback systems, entity extraction for search and
                  knowledge graphs, and content classification for recommendation systems.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DEVOPS ============ */}
          <section id="devops">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  DevOps & Infrastructure
                </h2>
                <p>
                  GCP's DevOps services cover the full CI/CD pipeline from building code to deploying
                  containers. Cloud Build handles CI, Cloud Deploy manages CD with progressive delivery,
                  and Artifact Registry stores all your build artifacts.
                </p>

                {/* Cloud Build */}
                <h3>Cloud Build</h3>
                <p>
                  <strong>What it is:</strong> Serverless CI/CD platform that executes build steps as
                  containers. Cloud Build can compile code, run tests, build Docker images, and deploy
                  applications without managing any build infrastructure.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Builds are defined as a series of steps in a YAML or JSON
                  configuration file. Each step runs in a Docker container (Google-provided or custom).
                  Steps can share data via a persistent workspace volume. Triggers automatically start
                  builds in response to source code changes.
                </p>
                <p>
                  <strong>Configuration:</strong> Build configuration (steps, images, arguments), triggers
                  (on push, pull request, manual, or Pub/Sub), machine type (standard or high-CPU), timeout
                  duration, and substitution variables for parameterization.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> CI/CD pipelines, building and pushing
                  Docker images to Artifact Registry, automated testing on every commit, and any build
                  automation workflow.
                </p>

                {/* Cloud Deploy */}
                <h3>Cloud Deploy</h3>
                <p>
                  <strong>What it is:</strong> Managed continuous delivery service for deploying applications
                  to GKE and Cloud Run with built-in promotion, approval, and rollback capabilities.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cloud Deploy models deployment as a delivery pipeline with
                  ordered stages (targets). A release is created from your build artifacts and promoted
                  through stages (e.g., dev, staging, production). Each promotion creates a rollout on
                  the target. Approval gates can require manual approval before production deployments.
                </p>
                <p>
                  <strong>Configuration:</strong> Pipeline stages defining the promotion sequence, target
                  definitions (GKE clusters or Cloud Run services), promotion rules, and approval
                  requirements.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Progressive delivery across multiple
                  environments, multi-environment deployments with promotion gates, canary and rolling
                  update strategies, and any deployment workflow requiring auditability and approval.
                </p>

                {/* Artifact Registry */}
                <h3>Artifact Registry</h3>
                <p>
                  <strong>What it is:</strong> Universal package and container image repository that supports
                  Docker containers, Maven, npm, Python, Go, Apt, and Yum packages in a single service.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Artifact Registry stores versioned artifacts with IAM-based
                  access control. It integrates with Cloud Build for automatic image publishing, with GKE
                  and Cloud Run for pulling images, and with vulnerability scanning for security. Remote
                  repositories can proxy and cache packages from upstream registries (Docker Hub, Maven
                  Central).
                </p>
                <p>
                  <strong>Configuration:</strong> Repository format (Docker, Maven, npm, etc.), cleanup
                  policies for automatic deletion of old artifacts, vulnerability scanning (automatic or
                  on-push), and remote repository caching.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Container image storage for GKE and Cloud
                  Run deployments, package management for internal libraries, vulnerability scanning as
                  part of the CI/CD pipeline, and caching external packages for reliability.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REFERENCES ============ */}
          <section id="references">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📚</span>
                  References
                </h2>
                <ul>
                  <li>
                    <a href="https://cloud.google.com/docs" target="_blank" rel="noopener noreferrer">
                      Google Cloud Documentation
                    </a>{' '}
                    -- Official documentation for all GCP services
                  </li>
                  <li>
                    <a href="https://cloud.google.com/architecture" target="_blank" rel="noopener noreferrer">
                      Google Cloud Architecture Center
                    </a>{' '}
                    -- Reference architectures and best practices
                  </li>
                  <li>
                    <a href="https://cloud.google.com/blog/products/databases" target="_blank" rel="noopener noreferrer">
                      Google Cloud Database Blog
                    </a>{' '}
                    -- Deep dives on Spanner, Bigtable, BigQuery, and more
                  </li>
                  <li>
                    <a href="https://sre.google/books/" target="_blank" rel="noopener noreferrer">
                      Google SRE Books
                    </a>{' '}
                    -- Site Reliability Engineering practices from Google
                  </li>
                  <li>
                    <a href="https://research.google/pubs/" target="_blank" rel="noopener noreferrer">
                      Google Research Papers
                    </a>{' '}
                    -- Original papers on Bigtable, Spanner, MapReduce, Borg, and more
                  </li>
                  <li>
                    <a href="https://cloud.google.com/certification" target="_blank" rel="noopener noreferrer">
                      Google Cloud Certifications
                    </a>{' '}
                    -- Professional Cloud Architect and other certification paths
                  </li>
                  <li>
                    <a href="https://www.youtube.com/googlecloudtech" target="_blank" rel="noopener noreferrer">
                      Google Cloud Tech YouTube
                    </a>{' '}
                    -- Video tutorials, product deep dives, and architecture discussions
                  </li>
                </ul>
              </div>
            </AnimatedSection>
          </section>

        </main>
      </div>
    </div>
  );
}

export default GoogleCloudComponents;
