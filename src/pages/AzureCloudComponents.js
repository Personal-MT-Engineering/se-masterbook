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

function AzureCloudComponents() {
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
            <h1 className="problem-detail__title">Azure Cloud Components for System Design</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 Microsoft, LinkedIn, GitHub, Samsung, BMW</span>
              <span className="problem-detail__meta-item">🏗️ Cloud & Fundamentals</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--distributed">Architecture</span>
              <span className="tag tag--distributed">Distributed</span>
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
                    <span className="summary-box__item-value">Understanding Azure services and when to use each in system design</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">~35 core services across 9 categories</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Choosing the right service, enterprise integration, hybrid cloud scenarios</span>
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
                  Microsoft Azure launched in <strong>February 2010</strong> and has grown to become the
                  world's second-largest cloud provider, commanding approximately <strong>25% of the global
                  cloud infrastructure market</strong> -- trailing only AWS. What sets Azure apart is
                  Microsoft's deep enterprise relationships: decades of Windows Server, SQL Server, Active
                  Directory, and Office 365 deployments give Azure a natural on-ramp that no other cloud
                  provider can replicate.
                </p>
                <p>
                  Azure is the cloud of choice for companies like <strong>LinkedIn</strong>,{' '}
                  <strong>GitHub</strong>, <strong>Samsung</strong>, <strong>BMW</strong>, and{' '}
                  <strong>Adobe</strong>. It powers everything from LinkedIn's social graph serving 900M+
                  members to GitHub's CI/CD infrastructure processing millions of workflow runs daily. With{' '}
                  <strong>60+ regions worldwide</strong> -- more than any other cloud provider -- Azure
                  offers unmatched geographic coverage for global applications.
                </p>
                <p>
                  Azure's strength in <strong>hybrid cloud</strong> is a key differentiator. Services like{' '}
                  <strong>Azure Arc</strong> and <strong>Azure Stack</strong> allow enterprises to extend
                  Azure management and services to on-premises data centers, edge locations, and even other
                  clouds. This makes Azure particularly compelling for regulated industries (finance,
                  healthcare, government) that cannot move entirely to the public cloud.
                </p>
                <p>
                  For system design interviews, you do not need to know all 200+ Azure services. Roughly{' '}
                  <strong>35 core services</strong> across 9 categories cover the vast majority of what
                  interviewers expect. This guide provides a comprehensive reference for each of those
                  services, organized by category, with clear guidance on when and why to choose each one.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    When designing on Azure, always mention Microsoft Entra ID (Azure AD) for identity, Azure
                    Monitor for observability, and VNets for networking -- these three are foundational to
                    every Azure architecture. Interviewers look for candidates who understand the platform
                    holistically rather than just individual services.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COMPUTE SERVICES ============ */}
          <section id="compute">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Compute Services
                </h2>
                <p>
                  Azure's compute services range from raw virtual machines for full control to fully
                  serverless functions for event-driven workloads. Choosing the right compute model is one
                  of the most important decisions in system design -- it affects cost, scalability,
                  operational complexity, and deployment speed.
                </p>

                {/* Azure Virtual Machines */}
                <h3>Azure Virtual Machines</h3>
                <p>
                  <strong>What it is:</strong> Azure Virtual Machines provide IaaS compute, similar to
                  AWS EC2. They offer a wide range of VM sizes optimized for different workload types, from
                  general-purpose computing to GPU-accelerated machine learning. VMs give you full control
                  over the operating system, runtime, and installed software.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Azure VMs run on the Hyper-V hypervisor. You select a VM
                  series and size that matches your workload requirements. <strong>VM Scale Sets (VMSS)</strong>{' '}
                  enable auto-scaling by automatically adding or removing VM instances based on demand or
                  schedule. <strong>Availability Sets</strong> distribute VMs across fault domains and update
                  domains within a data center, while <strong>Availability Zones</strong> distribute across
                  physically separate data centers within a region for higher resilience.
                </p>
                <p>
                  <strong>Configuration:</strong> VM series include B-series (burstable, cost-efficient),
                  D-series (general-purpose), E-series (memory-optimized), F-series (compute-optimized), and
                  N-series (GPU-enabled for ML/rendering). VMSS supports custom auto-scale rules and
                  scheduled scaling. Proximity placement groups co-locate VMs for low-latency communication.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> General-purpose compute workloads,
                  lift-and-shift migrations from on-premises, GPU-accelerated workloads (ML training,
                  rendering), legacy applications that require specific OS configurations, and any scenario
                  where you need full control over the infrastructure.
                </p>

                {/* Azure Functions */}
                <h3>Azure Functions</h3>
                <p>
                  <strong>What it is:</strong> Azure Functions is a serverless, event-driven compute
                  service that lets you run code without provisioning or managing infrastructure. Functions
                  automatically scale based on demand and you pay only for the compute time consumed. They
                  support multiple languages including C#, JavaScript, Python, Java, and PowerShell.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Azure Functions offers three hosting plans. The{' '}
                  <strong>Consumption plan</strong> scales automatically from zero to hundreds of instances
                  and bills per execution. The <strong>Premium plan</strong> provides pre-warmed instances
                  to eliminate cold starts and supports VNet integration. The <strong>Dedicated (App
                  Service) plan</strong> runs functions on existing App Service infrastructure for
                  predictable pricing.
                </p>
                <p>
                  <strong>Configuration:</strong> Functions are activated by triggers -- HTTP requests,
                  timer schedules, queue messages, blob storage events, Event Hub streams, and more. Input
                  and output bindings declaratively connect to other services without boilerplate code.{' '}
                  <strong>Durable Functions</strong> extend the model with stateful workflows, enabling
                  patterns like function chaining, fan-out/fan-in, and human interaction workflows.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Event-driven processing (e.g., image
                  resize on upload), lightweight API backends, scheduled tasks (cron jobs), lightweight
                  microservices, and any scenario where workload is bursty and paying for idle time is
                  wasteful.
                </p>

                {/* Azure Kubernetes Service */}
                <h3>Azure Kubernetes Service (AKS)</h3>
                <p>
                  <strong>What it is:</strong> AKS is a managed{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> service that simplifies
                  deploying, managing, and scaling containerized applications. Azure manages the Kubernetes
                  control plane for free -- you only pay for the worker nodes.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> AKS provides a free managed control plane (API server,
                  etcd, scheduler, controller manager). You configure <strong>node pools</strong> --
                  groups of VMs that serve as worker nodes. <strong>Azure CNI networking</strong> assigns
                  pod IPs from the VNet, enabling direct VNet integration.{' '}
                  <strong>KEDA (Kubernetes Event-Driven Autoscaling)</strong> enables scaling based on
                  event sources like queues and streams, complementing the built-in Horizontal Pod
                  Autoscaler.
                </p>
                <p>
                  <strong>Configuration:</strong> System node pools run critical Kubernetes pods while user
                  node pools run application workloads. Choose VM sizes per pool (e.g., GPU nodes for ML,
                  memory-optimized for caching). The cluster auto-scaler automatically adjusts node count.
                  Azure Policy for Kubernetes enforces organizational standards (e.g., no privileged
                  containers, required labels).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Container orchestration for microservices
                  architectures, teams with existing Kubernetes expertise, workloads requiring fine-grained
                  scaling control, and multi-cloud strategies where Kubernetes provides portability.
                </p>

                {/* Azure Container Instances */}
                <h3>Azure Container Instances (ACI)</h3>
                <p>
                  <strong>What it is:</strong> ACI is the fastest and simplest way to run a container in
                  Azure without managing any servers or orchestration platform. It provides serverless
                  containers with per-second billing and no cluster management overhead.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> ACI provisions containers in seconds without any VM or
                  orchestrator setup. You specify a container image, CPU, and memory, and ACI handles the
                  rest. Per-second billing means you pay only for the exact resources consumed. Container
                  groups allow running multiple related containers (sidecars) that share network and storage.
                </p>
                <p>
                  <strong>Configuration:</strong> Configure CPU cores (up to 4) and memory (up to 16 GB)
                  per container. Container groups enable sidecar patterns. Virtual network integration
                  allows ACI containers to communicate with resources in your VNet securely.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Quick, isolated container workloads that
                  do not need orchestration, burst scaling from AKS (using virtual nodes to offload spikes),
                  CI/CD build agents, batch processing jobs, and dev/test scenarios.
                </p>

                {/* Azure App Service */}
                <h3>Azure App Service</h3>
                <p>
                  <strong>What it is:</strong> Azure App Service is a fully managed PaaS for hosting web
                  applications, RESTful APIs, and mobile backends. It supports .NET, Java, Node.js, Python,
                  PHP, and Ruby with built-in CI/CD, auto-scaling, and deployment slots for zero-downtime
                  releases.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> App Service provides fully managed hosting with built-in
                  load balancing, auto-scaling, and patching. <strong>Deployment slots</strong> let you
                  deploy to a staging environment and swap to production with zero downtime. Built-in CI/CD
                  integration with GitHub, Azure DevOps, and Bitbucket automates deployments on code push.
                </p>
                <p>
                  <strong>Configuration:</strong> App Service Plans define the compute resources -- Free
                  and Shared tiers for dev/test, Basic for low-traffic apps, Standard for production with
                  auto-scale, and Premium for high-performance with VNet integration. Staging slots are
                  available on Standard tier and above. Custom domains and SSL certificates are supported
                  on all paid tiers.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Web applications and RESTful APIs where
                  you want managed infrastructure without containerization complexity, rapid development
                  scenarios, applications that benefit from deployment slots for blue-green deployments, and
                  teams that want simpler operations than Kubernetes.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Compute Decision Framework</strong>
                    Need full control? Use <strong>Virtual Machines</strong>. Event-driven and bursty?
                    Use <strong>Azure Functions</strong>. Running containers at scale? Use <strong>AKS</strong>.
                    Quick container job? Use <strong>ACI</strong>. Standard web app or API? Use{' '}
                    <strong>App Service</strong>. In interviews, justify your choice by referencing the
                    tradeoff between operational complexity and control.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STORAGE SERVICES ============ */}
          <section id="storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💾</span>
                  Storage Services
                </h2>
                <p>
                  Azure provides a comprehensive set of storage services for different data types and access
                  patterns. Understanding the distinction between object storage, block storage, file storage,
                  and data lake storage is critical for system design -- each serves fundamentally different
                  use cases.
                </p>

                {/* Azure Blob Storage */}
                <h3>Azure Blob Storage</h3>
                <p>
                  <strong>What it is:</strong> Azure Blob Storage is Microsoft's object storage solution,
                  analogous to Amazon S3. It stores massive amounts of unstructured data -- text, binary,
                  images, video, and any other file type. Data is organized into containers (similar to S3
                  buckets) that hold individual blobs.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Blob Storage supports three blob types:{' '}
                  <strong>block blobs</strong> for text and binary data (up to 190.7 TiB),{' '}
                  <strong>page blobs</strong> for random read/write operations (used by Azure Disk
                  Storage), and <strong>append blobs</strong> optimized for append operations like logging.
                  Four access tiers optimize cost: <strong>Hot</strong> for frequently accessed data,{' '}
                  <strong>Cool</strong> for infrequent access (30+ days), <strong>Cold</strong> for rare
                  access (90+ days), and <strong>Archive</strong> for long-term retention (180+ days) with
                  hours-long retrieval latency.
                </p>
                <p>
                  <strong>Configuration:</strong> Access tiers can be set per blob, with lifecycle management
                  policies to automatically transition blobs between tiers based on age or access patterns.
                  Immutability policies enforce WORM (Write Once, Read Many) for compliance. Blob versioning
                  maintains previous versions automatically. Server-side encryption (SSE) is enabled by
                  default using Microsoft-managed keys, with options for customer-managed keys via Key Vault.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Unstructured data storage (media files,
                  documents, logs), backup and disaster recovery, data lake raw layer, static website
                  hosting (Blob Storage can serve HTML/CSS/JS directly), and any scenario requiring
                  cost-optimized storage with tiered access patterns.
                </p>

                {/* Azure Disk Storage */}
                <h3>Azure Disk Storage</h3>
                <p>
                  <strong>What it is:</strong> Azure Disk Storage provides managed block storage volumes
                  for Azure Virtual Machines. These are the persistent disks that serve as OS disks and data
                  disks for VMs, offering different performance tiers to match workload requirements.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Azure offers four disk types, each targeting different
                  performance and cost profiles. <strong>Ultra Disks</strong> deliver up to 160,000 IOPS
                  and 4,000 MB/s throughput for the most demanding workloads. <strong>Premium SSDs</strong>{' '}
                  provide high-performance storage for production workloads. <strong>Standard SSDs</strong>{' '}
                  offer consistent performance at a lower price point. <strong>Standard HDDs</strong>{' '}
                  provide the lowest cost for infrequently accessed data.
                </p>
                <p>
                  <strong>Configuration:</strong> Choose disk type based on IOPS and throughput requirements.
                  Disk size ranges from 4 GiB to 64 TiB. Shared disks allow a single managed disk to be
                  attached to multiple VMs simultaneously for clustered applications. Server-side encryption
                  is enabled by default, with support for customer-managed keys and double encryption.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> VM OS and data disks, high-IOPS database
                  workloads (Ultra Disk for SAP HANA, large SQL Server), cost-optimized storage for
                  dev/test (Standard HDD), and clustered applications requiring shared storage.
                </p>

                {/* Azure Files */}
                <h3>Azure Files</h3>
                <p>
                  <strong>What it is:</strong> Azure Files provides fully managed file shares in the cloud
                  that are accessible via the industry-standard SMB (Server Message Block) and NFS (Network
                  File System) protocols. It serves as a drop-in replacement for on-premises file servers.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Azure Files is fully managed -- no file server VMs to
                  maintain. It supports <strong>SMB 3.0</strong> (Windows, Linux, macOS) and{' '}
                  <strong>NFS 4.1</strong> (Linux). <strong>Azure File Sync</strong> enables hybrid
                  scenarios by synchronizing on-premises Windows file servers with Azure Files, providing
                  local cache performance with cloud-scale storage.
                </p>
                <p>
                  <strong>Configuration:</strong> Premium tier provides SSD-backed storage for
                  latency-sensitive workloads. Standard tier offers HDD-backed storage with three
                  sub-tiers: transaction optimized, hot, and cool. Identity-based authentication integrates
                  with Microsoft Entra ID or on-premises Active Directory for access control.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Shared file storage for applications that
                  need traditional file system semantics, lift-and-shift migrations that rely on file shares,
                  container persistent storage (Azure Files can be mounted as volumes in AKS), and hybrid
                  file sharing with Azure File Sync.
                </p>

                {/* Azure Data Lake Storage Gen2 */}
                <h3>Azure Data Lake Storage Gen2</h3>
                <p>
                  <strong>What it is:</strong> Azure Data Lake Storage Gen2 combines the scalability and
                  cost-effectiveness of Azure Blob Storage with a hierarchical file system namespace,
                  creating an enterprise-grade data lake foundation. It is the recommended storage for big
                  data analytics on Azure.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Built on top of Blob Storage, Data Lake Storage Gen2 adds
                  a <strong>hierarchical namespace</strong> that organizes blobs into a true directory
                  structure. This enables HDFS-compatible access for Hadoop, Spark, and Databricks workloads.
                  Fine-grained access control is enforced through POSIX-style ACLs at the file and directory
                  level, complementing Azure RBAC.
                </p>
                <p>
                  <strong>Configuration:</strong> Enable hierarchical namespace when creating the storage
                  account (cannot be added later). RBAC controls management-plane access while ACLs control
                  data-plane access. Native integration with Azure Databricks, Azure Synapse Analytics, and
                  Azure HDInsight provides seamless analytics pipelines.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Big data analytics requiring a data lake
                  architecture, Hadoop and Spark workloads that need HDFS compatibility, scenarios requiring
                  fine-grained file-level permissions, and as the storage foundation for a modern lakehouse
                  architecture with Databricks or Synapse.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Storage Decision Framework</strong>
                    Unstructured objects (images, videos, backups)? Use <strong>Blob Storage</strong>.
                    VM disks? Use <strong>Disk Storage</strong>. Shared file system? Use{' '}
                    <strong>Azure Files</strong>. Data lake for analytics? Use{' '}
                    <strong>Data Lake Storage Gen2</strong>. In system design, always specify the access
                    tier (hot/cool/archive) for Blob Storage -- it shows cost awareness.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATABASE SERVICES ============ */}
          <section id="database">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Database Services
                </h2>
                <p>
                  Azure offers a rich set of managed database services spanning relational, NoSQL, caching,
                  and analytics workloads. In system design, the database choice often drives the entire
                  architecture -- understanding the tradeoffs between consistency, latency, scalability, and
                  cost is essential.
                </p>

                {/* Azure SQL Database */}
                <h3>Azure SQL Database</h3>
                <p>
                  <strong>What it is:</strong> Azure SQL Database is a fully managed relational database
                  engine based on the latest stable version of Microsoft SQL Server. It handles patching,
                  backups, high availability, and scaling automatically, making it the go-to choice for
                  OLTP relational workloads on Azure.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Azure SQL Database offers two deployment models:{' '}
                  <strong>single database</strong> for isolated workloads and <strong>elastic pools</strong>{' '}
                  for multiple databases sharing a pool of resources. The <strong>Hyperscale</strong> tier
                  supports databases up to 100 TB with rapid scale-out read replicas and nearly instantaneous
                  backups. The <strong>serverless</strong> compute tier auto-pauses the database during
                  inactivity, reducing costs for intermittent workloads.
                </p>
                <p>
                  <strong>Configuration:</strong> Two purchasing models -- <strong>DTU</strong> (bundled
                  compute/storage/IO) for simplicity and <strong>vCore</strong> (independent compute and
                  storage scaling) for flexibility. Service tiers include General Purpose (standard
                  workloads), Business Critical (low-latency with local SSD and read replicas), and
                  Hyperscale (massive scale with distributed storage architecture). Read replicas enable
                  offloading read traffic.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Relational/OLTP workloads, enterprise
                  applications with complex queries and transactions, the .NET ecosystem where SQL Server
                  is the natural fit, and any scenario requiring ACID compliance with managed scaling up
                  to 100 TB.
                </p>

                {/* Azure Cosmos DB */}
                <h3>Azure Cosmos DB</h3>
                <p>
                  <strong>What it is:</strong> Azure Cosmos DB is a globally distributed, multi-model NoSQL
                  database service. It natively supports key-value, document, graph, and column-family data
                  models through multiple APIs (SQL/Core, MongoDB, Cassandra, Gremlin, Table). Cosmos DB is
                  Azure's flagship database for global-scale, low-latency applications.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cosmos DB provides <strong>turnkey global distribution</strong>{' '}
                  -- add or remove regions with a single click and data is automatically replicated. It
                  offers <strong>five well-defined consistency levels</strong>: Strong, Bounded Staleness,
                  Session, Consistent Prefix, and Eventual -- giving you fine-grained control over the
                  consistency-latency tradeoff. Data is partitioned by a <strong>partition key</strong> you
                  choose, enabling horizontal scaling. Single-digit-millisecond reads and writes are backed
                  by SLA guarantees.
                </p>
                <p>
                  <strong>Configuration:</strong> Choose a consistency level based on your requirements
                  (Strong for financial data, Session for user profiles, Eventual for analytics).
                  Throughput is measured in <strong>Request Units per second (RU/s)</strong> -- provisioned
                  mode for predictable workloads or serverless mode for intermittent traffic. Multi-region
                  writes enable active-active global deployments where each region handles both reads and
                  writes.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Globally distributed applications requiring
                  low latency (gaming leaderboards, user profiles), multi-model data needs within a single
                  service, scenarios where you need fine-grained consistency control (the 5 levels are a
                  unique differentiator), and any workload requiring single-digit-millisecond response times
                  at global scale.
                </p>

                {/* Azure Cache for Redis */}
                <h3>Azure Cache for Redis</h3>
                <p>
                  <strong>What it is:</strong> Azure Cache for Redis is a fully managed, in-memory data
                  store based on the open-source Redis. It provides sub-millisecond data access for caching,
                  session management, real-time analytics, and message brokering scenarios.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Azure Cache for Redis offers four tiers.{' '}
                  <strong>Basic</strong> is a single-node cache for development. <strong>Standard</strong>{' '}
                  adds replication with a primary/replica pair. <strong>Premium</strong> adds clustering
                  (up to 10 shards), VNet integration, data persistence (RDB/AOF), and geo-replication.{' '}
                  <strong>Enterprise</strong> tier is powered by Redis Enterprise and adds modules like
                  RediSearch, RedisBloom, and RedisTimeSeries.
                </p>
                <p>
                  <strong>Configuration:</strong> Cache size ranges from 250 MB (Basic) to over 1 TB
                  (Enterprise). Clustering shards data across multiple nodes for horizontal scaling.
                  Geo-replication (active-passive on Premium, active-active on Enterprise) enables
                  cross-region scenarios. Data persistence options include RDB snapshots and AOF logging.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Application caching (database query results,
                  API responses), session store for web applications, pub/sub messaging for real-time
                  features, rate limiting, distributed locking, and real-time leaderboards.
                </p>

                {/* Azure Synapse Analytics */}
                <h3>Azure Synapse Analytics</h3>
                <p>
                  <strong>What it is:</strong> Azure Synapse Analytics is a unified analytics platform that
                  brings together enterprise data warehousing, big data analytics, and data integration into
                  a single service. It is the evolution of Azure SQL Data Warehouse, now expanded to cover
                  the full analytics lifecycle.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Synapse provides three compute engines.{' '}
                  <strong>Dedicated SQL pool</strong> is an MPP (Massively Parallel Processing) data warehouse
                  for structured data at petabyte scale. <strong>Serverless SQL pool</strong> enables ad-hoc
                  querying of data in the data lake without provisioning compute. <strong>Apache Spark
                  pool</strong> provides big data processing for unstructured and semi-structured data.
                </p>
                <p>
                  <strong>Configuration:</strong> Dedicated SQL pools use DWUs (Data Warehouse Units) to
                  scale compute -- from DW100c to DW30000c. Serverless SQL uses a pay-per-query model based
                  on data processed. Spark pools are configured by node size (Small, Medium, Large, XL) and
                  node count with auto-scale support.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Enterprise data warehousing at petabyte
                  scale, big data analytics combining structured and unstructured data, BI workloads with
                  Power BI integration, and scenarios where you need a unified platform for data
                  warehousing, data lake, and data integration.
                </p>

                {/* Azure Table Storage */}
                <h3>Azure Table Storage</h3>
                <p>
                  <strong>What it is:</strong> Azure Table Storage is a NoSQL key-value store that provides
                  massive scale at low cost. It stores structured, non-relational data with a schemaless
                  design, making it suitable for simple data access patterns that do not require complex
                  queries or relationships.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> Data is partitioned by a <strong>PartitionKey</strong> and
                  uniquely identified within a partition by a <strong>RowKey</strong>. The combination
                  serves as the primary key. Table Storage is schemaless -- each entity (row) can have
                  different properties. There are no secondary indexes, so all efficient queries must use
                  PartitionKey and/or RowKey.
                </p>
                <p>
                  <strong>Configuration:</strong> Table Storage is part of an Azure Storage account --
                  no separate provisioning is needed. Access is controlled via shared access signatures
                  (SAS tokens) or storage account keys. Storage accounts provide redundancy options (LRS,
                  ZRS, GRS, RA-GRS).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Simple structured data with key-based
                  access patterns, logging and diagnostic data, IoT telemetry data with time-series
                  partitioning. Consider using the <strong>Cosmos DB Table API</strong> instead if you
                  need global distribution, secondary indexes, or higher performance SLAs.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Database Decision Framework</strong>
                    Relational with ACID? Use <strong>Azure SQL Database</strong>. Global NoSQL with
                    tunable consistency? Use <strong>Cosmos DB</strong>. In-memory caching? Use{' '}
                    <strong>Azure Cache for Redis</strong>. Enterprise analytics? Use{' '}
                    <strong>Synapse Analytics</strong>. Simple key-value on a budget? Use{' '}
                    <strong>Table Storage</strong>. In interviews, always justify your consistency model
                    choice for Cosmos DB -- the 5 levels are a favorite topic.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ NETWORKING SERVICES ============ */}
          <section id="networking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Networking & Content Delivery
                </h2>
                <p>
                  Networking is foundational to every Azure architecture. Understanding the layered approach
                  -- from VNets that provide isolation to global load balancers that distribute traffic --
                  is critical for designing resilient, performant, and secure systems.
                </p>

                {/* Azure Virtual Network */}
                <h3>Azure Virtual Network (VNet)</h3>
                <p>
                  <strong>What it is:</strong> Azure Virtual Network is the fundamental networking building
                  block in Azure, analogous to AWS VPC. It provides an isolated network environment where
                  you deploy Azure resources with full control over IP addressing, DNS settings, security
                  policies, and routing. Every Azure architecture starts with a VNet.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> A VNet is defined by an address space (e.g., 10.0.0.0/16)
                  and divided into <strong>subnets</strong>. <strong>Network Security Groups (NSGs)</strong>{' '}
                  filter traffic at the subnet and NIC level with allow/deny rules. <strong>Route
                  tables</strong> control traffic flow. <strong>VNet peering</strong> connects VNets
                  (even across regions) with low-latency, private connectivity over the Microsoft backbone.{' '}
                  <strong>Service endpoints</strong> and <strong>Private Link</strong> provide private
                  connectivity to Azure PaaS services without going over the public internet.
                </p>
                <p>
                  <strong>Configuration:</strong> Define address spaces and subnets carefully to avoid
                  overlaps (especially for peering). NSG rules use priority-based evaluation (lower number
                  = higher priority). VNet peering is non-transitive by default. Private Link creates a
                  private endpoint with a private IP in your VNet for services like Azure SQL, Storage, and
                  Cosmos DB.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Every Azure architecture -- VNet is the
                  networking foundation. Mention it when discussing network isolation, security boundaries,
                  and private connectivity between services. It is the first thing you should draw in any
                  Azure architecture diagram.
                </p>

                {/* Azure Front Door */}
                <h3>Azure Front Door</h3>
                <p>
                  <strong>What it is:</strong> Azure Front Door is a global, scalable entry point that
                  combines Layer 7 load balancing, CDN acceleration, SSL offloading, and Web Application
                  Firewall (WAF) into a single service. It uses Microsoft's global edge network with 170+
                  points of presence.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Front Door uses <strong>Anycast</strong> to route users to
                  the nearest edge location. It provides global HTTP/HTTPS load balancing across multiple
                  backends (regions, external endpoints). SSL offloading terminates TLS at the edge for
                  faster connections. Built-in caching reduces origin load. WAF integration protects against
                  OWASP Top 10, bot attacks, and custom rules.
                </p>
                <p>
                  <strong>Configuration:</strong> Define routing rules to map URL paths to origin groups.
                  Configure origin groups with backends and health probes. Caching rules can be set per
                  route. WAF policies support managed rule sets (OWASP, bot protection) and custom rules.
                  Health probes detect unhealthy backends and route traffic away automatically.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Global web applications requiring low
                  latency, CDN for static and dynamic content, WAF protection for web applications,
                  multi-region failover with instant traffic redirection, and SSL offloading at the edge.
                </p>

                {/* Azure Traffic Manager */}
                <h3>Azure Traffic Manager</h3>
                <p>
                  <strong>What it is:</strong> Azure Traffic Manager is a DNS-based global traffic routing
                  service. Unlike Front Door, it operates at the DNS level -- it does not proxy traffic but
                  instead directs clients to the appropriate endpoint during DNS resolution.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> When a client resolves a DNS name, Traffic Manager returns
                  the IP address of the most appropriate endpoint based on the configured routing method.
                  It is not a proxy and does not see the actual traffic -- it operates purely at DNS
                  resolution time. Health checks monitor endpoint availability and automatically remove
                  unhealthy endpoints from DNS responses.
                </p>
                <p>
                  <strong>Configuration:</strong> Six routing methods:{' '}
                  <strong>Priority</strong> (active-passive failover),{' '}
                  <strong>Weighted</strong> (distribute by percentage),{' '}
                  <strong>Performance</strong> (lowest latency),{' '}
                  <strong>Geographic</strong> (route by user location),{' '}
                  <strong>MultiValue</strong> (return multiple healthy endpoints), and{' '}
                  <strong>Subnet</strong> (map client IP ranges to endpoints).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Multi-region DNS failover (active-passive),
                  geographic routing for compliance (keep EU data in EU), blue-green deployments at the DNS
                  level, and non-HTTP workloads (TCP/UDP) where Front Door's Layer 7 features are not
                  needed.
                </p>

                {/* Azure Application Gateway */}
                <h3>Azure Application Gateway</h3>
                <p>
                  <strong>What it is:</strong> Azure Application Gateway is a regional Layer 7 (HTTP/HTTPS)
                  load balancer with built-in Web Application Firewall (WAF) capabilities. Unlike Front Door
                  which is global, Application Gateway operates within a single Azure region.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Application Gateway provides <strong>URL path-based
                  routing</strong> (e.g., /api/* to API servers, /images/* to storage),{' '}
                  <strong>cookie-based session affinity</strong> for stateful applications,{' '}
                  <strong>SSL termination</strong> to offload encryption from backends, and{' '}
                  <strong>WAF v2</strong> with OWASP Core Rule Set protection. It integrates with VMSS,
                  App Service, and AKS backends.
                </p>
                <p>
                  <strong>Configuration:</strong> Choose between Standard v2 (load balancing only) and
                  WAF v2 (load balancing + WAF) SKUs. Auto-scaling adjusts capacity based on traffic.
                  Backend pools define the targets (VMs, VMSS, App Service, IP addresses). Health probes
                  monitor backend health with configurable intervals and thresholds.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Regional HTTP/HTTPS load balancing,
                  WAF protection within a region, SSL offloading for backend services, URL-based routing
                  to different microservices, and as the ingress controller for AKS clusters.
                </p>

                {/* Azure Load Balancer */}
                <h3>Azure Load Balancer</h3>
                <p>
                  <strong>What it is:</strong> Azure Load Balancer is a Layer 4 (TCP/UDP) load balancer
                  that distributes incoming traffic across healthy backend instances. It operates at the
                  transport layer, making it protocol-agnostic and suitable for any TCP or UDP workload.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Azure Load Balancer uses a <strong>hash-based
                  distribution</strong> algorithm (5-tuple: source IP, source port, destination IP,
                  destination port, protocol) to map traffic to healthy backends. Health probes (TCP, HTTP,
                  HTTPS) detect unhealthy instances and stop routing traffic to them.{' '}
                  <strong>HA Ports</strong> enable load balancing across all ports simultaneously, useful
                  for network virtual appliances.
                </p>
                <p>
                  <strong>Configuration:</strong> Public Load Balancer distributes internet traffic to
                  backends. Internal Load Balancer distributes traffic within a VNet. Standard SKU supports
                  availability zones, 1000+ backend instances, and outbound rules. Basic SKU is free but
                  limited. Backend pools can contain VMs, VMSS instances, or IP addresses.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> TCP/UDP workloads (database clusters,
                  custom protocols), non-HTTP traffic that Application Gateway cannot handle, internal
                  microservice communication within a VNet, and as a building block in multi-tier
                  architectures.
                </p>

                {/* Azure DNS */}
                <h3>Azure DNS</h3>
                <p>
                  <strong>What it is:</strong> Azure DNS is a hosting service for DNS domains that provides
                  name resolution using Microsoft's global network of DNS servers. It supports both public
                  DNS zones (internet-facing) and private DNS zones (VNet-internal name resolution).
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Azure DNS uses <strong>Anycast networking</strong> so
                  queries are answered by the closest available DNS server for high performance and
                  availability. <strong>Private DNS zones</strong> provide name resolution within VNets
                  without needing custom DNS servers -- essential for Private Link endpoints and
                  internal service discovery.
                </p>
                <p>
                  <strong>Configuration:</strong> Create DNS zones and manage record sets (A, AAAA, CNAME,
                  MX, TXT, SRV, etc.). Private DNS zones are linked to VNets for automatic registration
                  and resolution. Alias record sets point directly to Azure resources (Traffic Manager,
                  Front Door, public IPs) and update automatically when the resource IP changes.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Domain hosting and management, private
                  DNS for VNet name resolution (especially with Private Link), and service discovery
                  within Azure architectures.
                </p>

                {/* Azure ExpressRoute */}
                <h3>Azure ExpressRoute</h3>
                <p>
                  <strong>What it is:</strong> Azure ExpressRoute provides a dedicated, private connection
                  between your on-premises infrastructure and Azure, bypassing the public internet entirely.
                  It is analogous to AWS Direct Connect and is the backbone of enterprise hybrid cloud
                  architectures.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> ExpressRoute establishes Layer 2 or Layer 3 connections
                  through connectivity providers (e.g., Equinix, AT&T, Megaport) at peering locations
                  worldwide. Bandwidth options range from 50 Mbps to 100 Gbps. Traffic flows over
                  Microsoft's private network, not the internet, providing predictable latency, higher
                  throughput, and enhanced security.
                </p>
                <p>
                  <strong>Configuration:</strong> Two peering types:{' '}
                  <strong>Private peering</strong> connects to VNets, and{' '}
                  <strong>Microsoft peering</strong> connects to Microsoft 365 and Azure PaaS services.{' '}
                  <strong>Global Reach</strong> enables site-to-site connectivity through Microsoft's
                  backbone (e.g., connecting a London office to a Tokyo office via Azure).{' '}
                  <strong>FastPath</strong> bypasses the ExpressRoute gateway for improved data-path
                  performance.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Hybrid cloud architectures requiring
                  private, high-bandwidth connectivity, compliance scenarios where data must not traverse
                  the public internet, consistent low-latency connections for latency-sensitive workloads,
                  and large-scale data transfers between on-premises and Azure.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Networking Layer Guide</strong>
                    Global Layer 7 (HTTP)? Use <strong>Front Door</strong>.
                    DNS-based global routing? Use <strong>Traffic Manager</strong>.
                    Regional Layer 7? Use <strong>Application Gateway</strong>.
                    Layer 4 (TCP/UDP)? Use <strong>Load Balancer</strong>.
                    Private hybrid connection? Use <strong>ExpressRoute</strong>.
                    A common interview pattern is to combine these: Front Door globally, Application
                    Gateway regionally, and Load Balancer for internal tiers.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MESSAGING SERVICES ============ */}
          <section id="messaging">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📨</span>
                  Messaging & Streaming
                </h2>
                <p>
                  Azure provides four distinct messaging services, each designed for different patterns.
                  Understanding the difference between enterprise messaging (Service Bus), event streaming
                  (Event Hubs), event routing (Event Grid), and simple queuing (Queue Storage) is a
                  frequent interview topic.
                </p>

                {/* Azure Service Bus */}
                <h3>Azure Service Bus</h3>
                <p>
                  <strong>What it is:</strong> Azure Service Bus is a fully managed enterprise message broker
                  supporting both message queues (point-to-point) and publish-subscribe topics. It provides
                  advanced features like message ordering, deduplication, transactions, sessions, and
                  dead-letter queues that are essential for enterprise integration patterns.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong>{' '}
                  <strong>Queues</strong> provide FIFO messaging for point-to-point communication -- each
                  message is consumed by exactly one receiver.{' '}
                  <strong>Topics and subscriptions</strong> enable publish-subscribe patterns -- a message
                  sent to a topic is delivered to all matching subscriptions. <strong>Sessions</strong>{' '}
                  guarantee ordered processing of related messages. <strong>Transactions</strong> enable
                  atomic operations across queues. <strong>Dead-letter queues</strong> capture messages
                  that fail processing after maximum retry attempts.
                </p>
                <p>
                  <strong>Configuration:</strong> Three tiers: Basic (queues only), Standard (queues +
                  topics, shared infrastructure), and Premium (dedicated resources, VNet integration,
                  messages up to 100 MB). Auto-forwarding chains queues together. Duplicate detection
                  windows prevent reprocessing. Message TTL and lock duration are configurable.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Enterprise messaging with ordering
                  guarantees, transactional processing (e.g., order processing), request-reply patterns,
                  decoupling microservices with guaranteed delivery, and any scenario requiring FIFO,
                  deduplication, or dead-letter handling.
                </p>

                {/* Azure Event Hubs */}
                <h3>Azure Event Hubs</h3>
                <p>
                  <strong>What it is:</strong> Azure Event Hubs is a big data streaming platform capable of
                  ingesting millions of events per second. It is Azure's equivalent to Apache Kafka and even
                  provides a Kafka-compatible endpoint, allowing existing Kafka applications to connect
                  without code changes.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Event Hubs uses a <strong>partitioned consumer model</strong>{' '}
                  -- events are distributed across partitions and consumed by consumer groups. Each consumer
                  group gets an independent view of the event stream. <strong>Event Hubs Capture</strong>{' '}
                  automatically writes streaming data to Azure Blob Storage or Data Lake Storage for
                  long-term retention and analytics.
                </p>
                <p>
                  <strong>Configuration:</strong> Scale with <strong>throughput units</strong> (Standard tier,
                  1 TU = 1 MB/s ingress, 2 MB/s egress) or <strong>processing units</strong> (Premium tier).
                  Configure the number of partitions (2 to 32 on Standard, up to 100 on Dedicated). Enable
                  the Kafka endpoint for Kafka protocol compatibility. Dedicated clusters provide single-tenant
                  infrastructure for the highest throughput.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> High-throughput event ingestion (IoT
                  telemetry, clickstream data), real-time analytics pipelines, log and metric streaming,
                  as a managed Kafka replacement, and any scenario requiring millions of events per second
                  with ordered processing within partitions.
                </p>

                {/* Azure Event Grid */}
                <h3>Azure Event Grid</h3>
                <p>
                  <strong>What it is:</strong> Azure Event Grid is a serverless event routing service that
                  enables event-driven architectures with built-in support for Azure service events. It
                  provides reactive, push-based event delivery at massive scale with per-event pricing.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Event Grid follows a reactive event model. <strong>Event
                  sources</strong> (Azure services like Blob Storage, Resource Groups, or custom
                  applications) publish events to <strong>topics</strong>. <strong>Event
                  subscriptions</strong> route events to handlers (Azure Functions, Logic Apps, webhooks,
                  Event Hubs, Service Bus). Events are pushed to subscribers -- no polling needed.
                </p>
                <p>
                  <strong>Configuration:</strong> System topics are automatically created for Azure service
                  events. Custom topics accept events from your applications. Event subscriptions support
                  filtering by event type, subject prefix/suffix, and advanced filters on event data.
                  Dead-letter destinations capture undeliverable events. Retry policies with exponential
                  backoff ensure delivery.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Event-driven architectures where services
                  react to state changes (e.g., blob uploaded, resource created), serverless event routing
                  between Azure services, replacing polling with push-based notifications, and orchestrating
                  workflows triggered by infrastructure events.
                </p>

                {/* Azure Queue Storage */}
                <h3>Azure Queue Storage</h3>
                <p>
                  <strong>What it is:</strong> Azure Queue Storage is a simple, cost-effective message
                  queuing service built into Azure Storage accounts. It provides reliable messaging between
                  application components with no separate service provisioning required.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Queue Storage is a REST-based queue accessible over HTTP/HTTPS.
                  Messages can be up to 64 KB in size with a default retention of 7 days (configurable up
                  to 7 days). Messages are retrieved with a visibility timeout -- while invisible, no other
                  consumer can access the message, providing at-least-once delivery semantics.
                </p>
                <p>
                  <strong>Configuration:</strong> Queue Storage is part of an Azure Storage account -- no
                  separate service needs to be provisioned. This makes it extremely easy to set up and
                  very cost-effective. Access is controlled via storage account keys or SAS tokens.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Simple queuing scenarios where advanced
                  features (ordering, transactions, pub/sub) are not needed, very large queues exceeding
                  80 GB, cost-sensitive scenarios (significantly cheaper than Service Bus), and as a
                  lightweight work queue for background processing.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Messaging Decision Framework</strong>
                    Enterprise messaging with ordering and transactions? Use <strong>Service Bus</strong>.
                    High-throughput event streaming? Use <strong>Event Hubs</strong>.
                    Reactive event routing? Use <strong>Event Grid</strong>.
                    Simple, cheap queue? Use <strong>Queue Storage</strong>.
                    A common pattern is to combine Event Grid (trigger) with Service Bus (reliable
                    processing) for robust event-driven architectures.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECURITY SERVICES ============ */}
          <section id="security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Security & Identity
                </h2>
                <p>
                  Security is a shared responsibility in the cloud. Azure provides identity management,
                  secret storage, threat detection, and DDoS protection as managed services. In system
                  design interviews, mentioning security controls (especially identity and secret management)
                  demonstrates mature architectural thinking.
                </p>

                {/* Microsoft Entra ID */}
                <h3>Microsoft Entra ID (Azure AD)</h3>
                <p>
                  <strong>What it is:</strong> Microsoft Entra ID (formerly Azure Active Directory) is
                  Microsoft's cloud-based identity and access management platform. It provides
                  authentication, authorization, and identity governance for applications, users, and
                  services across Azure, Microsoft 365, and thousands of third-party SaaS applications.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Entra ID is a cloud-native directory service supporting
                  modern authentication protocols: <strong>OAuth 2.0</strong> and{' '}
                  <strong>OpenID Connect (OIDC)</strong> for web and API authentication, and{' '}
                  <strong>SAML 2.0</strong> for enterprise SSO.{' '}
                  <strong>Conditional Access</strong> policies enforce access rules based on user identity,
                  device, location, and risk level.{' '}
                  <strong>Multi-Factor Authentication (MFA)</strong> adds a second verification step.{' '}
                  <strong>Managed Identities</strong> provide automatic credential management for Azure
                  resources, eliminating the need to store secrets in code.
                </p>
                <p>
                  <strong>Configuration:</strong> App registrations define applications and their
                  permissions. Service principals are the identity objects used for authentication.
                  Managed identities (system-assigned or user-assigned) give Azure resources an
                  automatic identity in Entra ID. Conditional access policies can require MFA, block
                  risky sign-ins, or restrict access by location.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Authentication and authorization for any
                  application (web, mobile, API), Single Sign-On (SSO) across enterprise applications,
                  B2C identity for consumer-facing apps (Azure AD B2C), managed identities for
                  service-to-service authentication (eliminates secrets), and as the identity foundation
                  for every Azure architecture.
                </p>

                {/* Azure Key Vault */}
                <h3>Azure Key Vault</h3>
                <p>
                  <strong>What it is:</strong> Azure Key Vault is a cloud service for securely storing and
                  managing secrets (API keys, passwords, connection strings), cryptographic keys, and
                  SSL/TLS certificates. It centralizes secret management and provides auditing of all
                  access.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Key Vault stores three types of objects: secrets
                  (arbitrary strings), keys (cryptographic keys for encryption/signing), and certificates
                  (X.509 certificates with automatic renewal). All objects are backed by{' '}
                  <strong>Hardware Security Modules (HSMs)</strong> on the Premium tier.{' '}
                  <strong>Soft delete</strong> protects against accidental deletion with a retention period.{' '}
                  <strong>Purge protection</strong> prevents even administrators from permanently deleting
                  objects until the retention period expires.
                </p>
                <p>
                  <strong>Configuration:</strong> Standard tier uses software-protected keys; Premium tier
                  uses HSM-protected keys (FIPS 140-2 Level 2). Access can be controlled via access
                  policies (legacy) or Azure RBAC (recommended). Secrets can be set to auto-rotate with
                  Event Grid notifications. Certificates support auto-renewal with integrated CAs
                  (DigiCert, GlobalSign) or self-signed.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Centralized secret management for
                  application configuration, encryption key management for data-at-rest encryption,
                  SSL/TLS certificate management with automatic renewal, and any scenario where hardcoded
                  secrets in code or config files must be eliminated.
                </p>

                {/* Microsoft Sentinel */}
                <h3>Microsoft Sentinel</h3>
                <p>
                  <strong>What it is:</strong> Microsoft Sentinel is a cloud-native Security Information
                  and Event Management (SIEM) and Security Orchestration, Automation, and Response (SOAR)
                  solution. It provides intelligent security analytics across your entire enterprise using
                  AI and machine learning.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Sentinel ingests data from <strong>data connectors</strong>{' '}
                  (Azure services, Microsoft 365, AWS, third-party firewalls, etc.) into a Log Analytics
                  workspace. <strong>AI-powered analytics rules</strong> correlate events and detect threats
                  that would be invisible to manual analysis. <strong>Automated response playbooks</strong>{' '}
                  (built on Logic Apps) can take immediate action -- isolate a compromised VM, disable a
                  user account, or create an incident ticket.
                </p>
                <p>
                  <strong>Configuration:</strong> Configure data connectors to ingest security-relevant
                  data. Analytics rules define detection logic (scheduled queries, Microsoft security
                  alerts, ML-based anomaly detection). Workbooks provide visualization dashboards.
                  Playbooks automate incident response. Threat intelligence feeds enrich detections with
                  known indicators of compromise.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Enterprise security monitoring and threat
                  detection, automated incident response, compliance auditing, and security operations
                  center (SOC) automation.
                </p>

                {/* Azure DDoS Protection */}
                <h3>Azure DDoS Protection</h3>
                <p>
                  <strong>What it is:</strong> Azure DDoS Protection defends Azure applications against
                  Distributed Denial of Service attacks. It provides always-on traffic monitoring and
                  automatic attack mitigation without impacting application availability.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong>{' '}
                  <strong>Basic tier</strong> is free and always-on, providing infrastructure-level
                  protection for all Azure services.{' '}
                  <strong>Standard tier</strong> provides adaptive tuning that learns your application's
                  normal traffic patterns and automatically detects and mitigates attacks. It provides
                  real-time metrics, alerts, and detailed attack analytics through Azure Monitor
                  integration.
                </p>
                <p>
                  <strong>Configuration:</strong> DDoS Protection plans are associated with a subscription
                  and can protect public IP addresses across multiple VNets. Telemetry provides real-time
                  visibility into attack vectors, traffic volume, and mitigation actions. Standard tier
                  includes cost protection -- Azure credits service costs incurred during a DDoS attack.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Protecting public-facing applications
                  from volumetric, protocol, and application-layer DDoS attacks, and any architecture
                  with public IP addresses exposed to the internet.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Security Best Practices in System Design</strong>
                    Always mention: <strong>Managed Identities</strong> (no secrets in code),{' '}
                    <strong>Key Vault</strong> (centralized secrets), <strong>Private Link</strong>{' '}
                    (no public endpoints for PaaS), and <strong>NSGs</strong> (network segmentation).
                    These four patterns demonstrate security-first thinking in interviews.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING SERVICES ============ */}
          <section id="monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Monitoring & Observability
                </h2>
                <p>
                  Observability is the ability to understand the internal state of your system from its
                  external outputs. Azure Monitor is the umbrella platform, with Application Insights
                  for APM and Log Analytics for centralized logging. In system design, always include
                  monitoring -- it is not optional.
                </p>

                {/* Azure Monitor */}
                <h3>Azure Monitor</h3>
                <p>
                  <strong>What it is:</strong> Azure Monitor is the comprehensive monitoring platform for
                  Azure. It collects, analyzes, and acts on telemetry from cloud and on-premises
                  environments. It is the single pane of glass for metrics, logs, alerts, and
                  auto-scaling across your entire Azure infrastructure.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Azure Monitor automatically collects platform metrics and
                  activity logs from all Azure resources. <strong>Metrics</strong> are numerical time-series
                  data (CPU usage, request count, latency) stored for 93 days. <strong>Logs</strong> are
                  semi-structured records queried using <strong>Kusto Query Language (KQL)</strong> in Log
                  Analytics workspaces. <strong>Alerts</strong> evaluate conditions and trigger actions
                  (email, SMS, webhook, Azure Function, Logic App). Custom metrics can be emitted from
                  applications.
                </p>
                <p>
                  <strong>Configuration:</strong> Configure metric alerts for threshold-based and
                  dynamic-threshold alerting. Log alerts use KQL queries on Log Analytics data. Action
                  groups define notification and automation targets. Autoscale rules use Monitor metrics
                  to automatically scale Azure resources (VMSS, App Service, etc.). Diagnostic settings
                  route resource logs to Log Analytics, Storage, or Event Hubs.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Every Azure architecture -- Azure Monitor
                  is the foundational monitoring platform. Mention it for infrastructure monitoring, alerting,
                  auto-scaling triggers, and as the data source for dashboards and incident response.
                </p>

                {/* Application Insights */}
                <h3>Application Insights</h3>
                <p>
                  <strong>What it is:</strong> Application Insights is an Application Performance Monitoring
                  (APM) service within Azure Monitor. It provides deep observability into application
                  behavior including request rates, response times, failure rates, dependency calls, and
                  distributed traces across microservices.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong>{' '}
                  <strong>Auto-instrumentation</strong> captures telemetry with minimal code changes for
                  supported frameworks (.NET, Java, Node.js, Python).{' '}
                  <strong>Distributed tracing</strong> correlates requests across microservices using
                  W3C Trace Context.{' '}
                  <strong>Dependency tracking</strong> automatically detects calls to databases, HTTP
                  services, and Azure services.{' '}
                  <strong>Live Metrics Stream</strong> shows real-time performance with 1-second latency.
                </p>
                <p>
                  <strong>Configuration:</strong> Sampling controls the volume of telemetry collected
                  (adaptive, fixed-rate, or ingestion sampling). Availability tests ping your application
                  endpoints from multiple global locations. Custom events and metrics track
                  business-specific KPIs. Smart Detection uses ML to automatically identify performance
                  anomalies and failure patterns.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Application performance monitoring for
                  web apps and APIs, distributed tracing across microservices architectures, error tracking
                  and failure analysis, and availability monitoring from global locations.
                </p>

                {/* Log Analytics */}
                <h3>Log Analytics</h3>
                <p>
                  <strong>What it is:</strong> Log Analytics is the log aggregation and query engine within
                  Azure Monitor. It provides a centralized workspace for collecting, storing, and analyzing
                  log data from virtually any source using the powerful Kusto Query Language (KQL).
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> A <strong>Log Analytics workspace</strong> serves as the
                  central repository for all log data. Data flows in from Azure resources (via diagnostic
                  settings), virtual machines (via agents), custom applications, and third-party sources.{' '}
                  <strong>Kusto Query Language (KQL)</strong> provides a rich, SQL-like syntax for querying
                  and analyzing log data at scale. Queries can join across tables, compute aggregations,
                  and render visualizations.
                </p>
                <p>
                  <strong>Configuration:</strong> Data retention is configurable from 30 to 730 days (30
                  days free, longer retention at additional cost). Daily cap limits ingestion volume to
                  control costs. Diagnostic settings on Azure resources specify which log categories to
                  send to the workspace. Multiple workspaces can be used for data sovereignty or access
                  control boundaries.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Centralized log management across all
                  Azure resources and applications, security analysis and compliance auditing (Microsoft
                  Sentinel sits on top of Log Analytics), troubleshooting and root cause analysis, and
                  as the query engine for Azure Monitor alerts and dashboards.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Observability Triad</strong>
                    A complete monitoring strategy covers three pillars:{' '}
                    <strong>Metrics</strong> (Azure Monitor), <strong>Traces</strong> (Application
                    Insights), and <strong>Logs</strong> (Log Analytics). In system design, always
                    mention all three. A common gap is forgetting distributed tracing -- critical for
                    microservices architectures.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ML/AI SERVICES ============ */}
          <section id="ml-ai">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  ML & AI Services
                </h2>
                <p>
                  Azure provides AI services at three levels of abstraction: pre-built APIs (Cognitive
                  Services) for common AI tasks, hosted foundation models (Azure OpenAI Service) for
                  generative AI, and a full ML platform (Azure Machine Learning) for custom model
                  development. Choose the right level based on your customization needs.
                </p>

                {/* Azure Machine Learning */}
                <h3>Azure Machine Learning</h3>
                <p>
                  <strong>What it is:</strong> Azure Machine Learning is an end-to-end platform for the
                  complete machine learning lifecycle -- from data preparation and model training to
                  deployment and monitoring. It supports both code-first (Python SDK) and low-code
                  (Designer) approaches to building ML solutions.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> An Azure ML <strong>workspace</strong> is the central
                  resource for ML activities. <strong>Compute instances</strong> provide development
                  environments; <strong>compute clusters</strong> scale out for distributed training.{' '}
                  <strong>Pipelines</strong> define reproducible ML workflows. The{' '}
                  <strong>model registry</strong> versions and tracks trained models.{' '}
                  <strong>Managed endpoints</strong> deploy models for real-time or batch inference with
                  built-in scaling and monitoring.
                </p>
                <p>
                  <strong>Configuration:</strong> Compute targets range from single VMs to multi-node GPU
                  clusters. Environments define reproducible Docker-based runtime configurations.
                  Managed online endpoints provide real-time inference with auto-scaling and blue-green
                  deployment. Batch endpoints process large datasets asynchronously. MLflow integration
                  enables experiment tracking and model management.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Custom ML model training and deployment,
                  ML pipelines for automated retraining, scenarios requiring full control over model
                  architecture and training process, and enterprise ML operations (MLOps).
                </p>

                {/* Azure OpenAI Service */}
                <h3>Azure OpenAI Service</h3>
                <p>
                  <strong>What it is:</strong> Azure OpenAI Service provides managed access to OpenAI's
                  foundation models (GPT-4, GPT-4o, DALL-E, Whisper, text-embedding models) with Azure's
                  enterprise security, compliance, and networking controls. It bridges cutting-edge AI
                  capabilities with enterprise requirements.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> You <strong>deploy</strong> specific model versions to your
                  Azure OpenAI resource and call them via REST API or SDKs. Your data is not used to train
                  the shared models. <strong>Content filtering</strong> is built-in to detect and block
                  harmful content. All Azure security controls apply -- VNet integration, Private Link,
                  managed identities, and diagnostic logging.
                </p>
                <p>
                  <strong>Configuration:</strong> Create model deployments with specific versions and
                  capacity. Quotas are measured in <strong>Tokens Per Minute (TPM)</strong> and{' '}
                  <strong>Requests Per Minute (RPM)</strong>. Content filters can be customized by
                  severity level. Fine-tuning is available for select models to customize behavior with
                  your domain-specific data.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Generative AI applications (chatbots,
                  content generation, code assistants) that require enterprise security and compliance,
                  RAG (Retrieval-Augmented Generation) architectures, scenarios where data must not leave
                  your Azure tenant, and organizations with existing Azure investment.
                </p>

                {/* Azure Cognitive Services */}
                <h3>Azure Cognitive Services</h3>
                <p>
                  <strong>What it is:</strong> Azure Cognitive Services (now part of Azure AI Services)
                  provides pre-built AI APIs for vision, speech, language, and decision tasks. These APIs
                  abstract away the complexity of ML, allowing developers to add AI capabilities without
                  any machine learning expertise.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cognitive Services exposes REST APIs and SDKs for specific
                  AI tasks: <strong>Vision</strong> (image analysis, OCR, face detection),{' '}
                  <strong>Speech</strong> (speech-to-text, text-to-speech, translation),{' '}
                  <strong>Language</strong> (sentiment analysis, entity recognition, question answering),
                  and <strong>Decision</strong> (anomaly detection, content moderation, personalizer). No
                  ML expertise is needed to use these APIs.
                </p>
                <p>
                  <strong>Configuration:</strong> Choose a pricing tier based on expected call volume.
                  Custom models can be trained for domain-specific accuracy (Custom Vision, Custom Speech,
                  Custom Language Understanding). Containerized versions enable deployment at the edge
                  or in air-gapped environments for latency and compliance requirements.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Adding AI capabilities to applications
                  without custom model training (OCR for document processing, sentiment analysis for
                  reviews, speech-to-text for transcription), prototyping AI features quickly, and
                  edge deployments via containers.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>AI Service Selection</strong>
                    Need a pre-built API (vision, speech, language)? Use <strong>Cognitive Services</strong>.
                    Need GPT-4 or DALL-E with enterprise controls? Use <strong>Azure OpenAI Service</strong>.
                    Need custom model training? Use <strong>Azure Machine Learning</strong>.
                    In interviews, start with the simplest option and only move to more complex services
                    when the requirements demand it.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DEVOPS SERVICES ============ */}
          <section id="devops">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  DevOps & Infrastructure
                </h2>
                <p>
                  Azure DevOps provides a complete platform for the software development lifecycle, from
                  planning and version control to CI/CD and artifact management. In system design, the
                  deployment pipeline is as important as the application architecture itself.
                </p>

                {/* Azure DevOps */}
                <h3>Azure DevOps</h3>
                <p>
                  <strong>What it is:</strong> Azure DevOps is a comprehensive DevOps platform providing
                  five integrated services: <strong>Azure Boards</strong> (work tracking),{' '}
                  <strong>Azure Repos</strong> (Git repositories), <strong>Azure Pipelines</strong> (CI/CD),{' '}
                  <strong>Azure Test Plans</strong> (testing), and <strong>Azure Artifacts</strong> (package
                  management). It serves as a one-stop shop for the entire software development lifecycle.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong>{' '}
                  <strong>Azure Repos</strong> provides Git repositories with branch policies, pull
                  request reviews, and code search.{' '}
                  <strong>Azure Boards</strong> offers Kanban boards, sprint planning, and work item
                  tracking with traceability from requirements to code to deployment.{' '}
                  <strong>Azure Pipelines</strong> executes CI/CD workflows defined in YAML.{' '}
                  <strong>Azure Artifacts</strong> hosts NuGet, npm, Maven, and Python packages.
                </p>
                <p>
                  <strong>Configuration:</strong> Organizations contain projects, which contain repos,
                  boards, and pipelines. Pipeline agents can be Microsoft-hosted (managed VMs) or
                  self-hosted (your own machines for custom requirements). Service connections authenticate
                  pipelines to Azure subscriptions, container registries, and other external services.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Full DevOps lifecycle management,
                  enterprise CI/CD with audit trails, Azure-native development teams, and organizations
                  that want an integrated platform rather than assembling separate tools.
                </p>

                {/* Azure Pipelines */}
                <h3>Azure Pipelines</h3>
                <p>
                  <strong>What it is:</strong> Azure Pipelines is a CI/CD service that builds, tests, and
                  deploys code to any platform and cloud. While it is part of Azure DevOps, it can also be
                  used standalone with GitHub or other Git providers. It supports YAML-based pipeline
                  definitions for infrastructure-as-code approach to CI/CD.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Pipelines are defined in YAML with a hierarchical
                  structure: <strong>stages</strong> (logical phases like Build, Test, Deploy) contain{' '}
                  <strong>jobs</strong> (units of work that run on an agent) which contain{' '}
                  <strong>steps</strong> (individual tasks). Multi-stage pipelines enable complex workflows
                  with approvals and gates between stages.{' '}
                  <strong>Environments</strong> represent deployment targets (dev, staging, production) with
                  approval gates, deployment history, and rollback capabilities.
                </p>
                <p>
                  <strong>Configuration:</strong> Triggers define when pipelines run (code push, pull
                  request, schedule, manual). Agent pools provide the compute (Microsoft-hosted with
                  pre-installed tools, or self-hosted for custom environments). Variable groups store
                  shared configuration. Environments support deployment strategies including rolling,
                  canary, and blue-green.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Automated build and test workflows,
                  multi-environment deployment pipelines with approval gates, deployment strategies
                  (canary, blue-green, rolling), and any scenario requiring reproducible, auditable
                  CI/CD processes.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>DevOps in System Design</strong>
                    In interviews, briefly mention your CI/CD strategy. A production-grade system needs
                    automated testing, staged deployments (dev/staging/prod), and rollback capability.
                    Mentioning deployment slots (App Service) or canary deployments (AKS + Pipelines)
                    shows operational maturity.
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
                  References
                </h2>
                <ul>
                  <li>
                    <a href="https://learn.microsoft.com/en-us/azure/architecture/" target="_blank" rel="noopener noreferrer">Azure Architecture Center</a> -- Official reference architectures and best practices
                  </li>
                  <li>
                    <a href="https://learn.microsoft.com/en-us/azure/well-architected/" target="_blank" rel="noopener noreferrer">Azure Well-Architected Framework</a> -- Pillars of reliability, security, cost optimization, operational excellence, and performance efficiency
                  </li>
                  <li>
                    <a href="https://learn.microsoft.com/en-us/azure/" target="_blank" rel="noopener noreferrer">Azure Documentation</a> -- Comprehensive documentation for all Azure services
                  </li>
                  <li>
                    <a href="https://azure.microsoft.com/en-us/products/" target="_blank" rel="noopener noreferrer">Azure Products Directory</a> -- Complete listing of Azure services by category
                  </li>
                  <li>
                    <a href="https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree" target="_blank" rel="noopener noreferrer">Azure Compute Decision Tree</a> -- Official guide for choosing the right compute service
                  </li>
                  <li>
                    <a href="https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/data-store-overview" target="_blank" rel="noopener noreferrer">Azure Data Store Decision Guide</a> -- Choosing the right data storage technology
                  </li>
                  <li>
                    <a href="https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/messaging" target="_blank" rel="noopener noreferrer">Azure Messaging Services Comparison</a> -- When to use Service Bus, Event Hubs, Event Grid, or Queue Storage
                  </li>
                  <li>
                    <a href="https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/load-balancing-overview" target="_blank" rel="noopener noreferrer">Azure Load Balancing Decision Guide</a> -- Choosing the right load balancer for your workload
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

export default AzureCloudComponents;
