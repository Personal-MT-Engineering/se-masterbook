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
  { id: 'references', label: 'References' },
];

function OracleCloudComponents() {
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
            <h1 className="problem-detail__title">Oracle Cloud Components for System Design</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #93</span>
              <span className="problem-detail__meta-item">75 min read</span>
              <span className="problem-detail__meta-item">Oracle, FedEx, Nissan, 8x8, Zoom</span>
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
                    <span className="summary-box__item-value">Understanding Oracle Cloud (OCI) services and when to use each in system design</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">~25 core services across 8 categories</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Database-centric workloads, enterprise migrations, cost optimization vs AWS/Azure</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Categories</span>
                    <span className="summary-box__item-value">Compute, Storage, Database, Networking, Messaging, Security, Monitoring, ML/AI</span>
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
                  <span className="content-section__title-icon">{"📌"}</span>
                  Introduction
                </h2>
                <p>
                  Oracle Cloud Infrastructure (OCI) launched its Gen2 cloud platform in 2016 and now holds
                  approximately 2-3% of the global cloud market share, placing it as the #4 cloud provider
                  behind AWS, Azure, and GCP. Unlike the other major clouds that evolved organically, OCI was
                  built from scratch as a "Gen 2" cloud -- meaning Oracle learned from the architectural mistakes
                  and limitations of AWS and Azure before writing a single line of code.
                </p>
                <p>
                  The key differentiators that set OCI apart are its <strong>Autonomous Database</strong> (the
                  only self-driving, self-securing, self-repairing database in any cloud), <strong>bare metal
                  compute</strong> (no hypervisor overhead, direct hardware access), and consistently
                  better <strong>price/performance</strong> ratios compared to equivalent AWS or Azure services.
                  OCI is the only cloud that runs Oracle Database natively, which is critical for the thousands
                  of enterprises whose core systems depend on Oracle technology.
                </p>
                <p>
                  OCI is used by major enterprises that have validated its performance claims. <strong>Zoom</strong> moved
                  a significant portion of its infrastructure from AWS to OCI during its explosive 2020 growth,
                  citing better performance and lower costs. <strong>FedEx</strong> runs logistics workloads
                  on OCI. <strong>Nissan</strong> uses OCI for connected vehicle data processing. <strong>8x8</strong> runs
                  its communications platform on OCI, and <strong>Vodafone</strong> leverages OCI for its
                  enterprise applications.
                </p>
                <p>
                  OCI's core strengths in system design interviews center around <strong>database workloads</strong> (where
                  Autonomous Database is unmatched), <strong>bare metal compute</strong> (for latency-sensitive
                  or license-constrained workloads), <strong>consistent low pricing</strong> (no surprise bills --
                  OCI pricing is simpler than AWS), and <strong>high-performance networking</strong> (flat,
                  non-oversubscribed network with RDMA support).
                </p>

                <div className="note note--info">
                  <span className="note__icon">{"💡"}</span>
                  <div className="note__content">
                    <strong>OCI is the dark horse of cloud</strong> -- less market share but competitive on
                    performance and price. In system design interviews, mentioning OCI shows breadth of knowledge
                    and awareness of alternatives beyond the AWS/Azure/GCP trio. It is especially relevant when
                    the problem involves Oracle Database workloads, bare metal requirements, or cost-sensitive
                    enterprise migrations.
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
                  <span className="content-section__title-icon">{"⚡"}</span>
                  Compute Services
                </h2>
                <p>
                  OCI Compute services provide flexible infrastructure for running applications, from bare metal
                  servers with zero hypervisor overhead to serverless functions. OCI's unique advantage is its
                  flexible shapes that let you independently choose OCPU and memory, and its bare metal instances
                  that provide dedicated hardware without virtualization.
                </p>

                {/* OCI Compute Instances */}
                <h3>OCI Compute Instances</h3>
                <p>
                  <strong>What it is:</strong> Virtual machines and bare metal instances that form the backbone of
                  OCI compute. Bare metal instances provide dedicated physical servers with no hypervisor overhead,
                  while VMs offer flexible, scalable compute with KVM-based virtualization.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Bare metal instances give you the entire physical server -- no
                  hypervisor, no noisy neighbors, no virtualization tax. This means consistent, predictable
                  performance that is critical for database workloads and license-constrained software. VMs use
                  KVM-based virtualization. OCI's unique "flexible shapes" let you choose OCPUs (Oracle CPUs,
                  each equivalent to one physical core with hyperthreading) and RAM independently, so you pay
                  only for what you need rather than picking from fixed instance types.
                </p>
                <p>
                  <strong>Configuration:</strong> Shapes include VM.Standard (general purpose), BM.Standard (bare
                  metal general purpose), GPU shapes (for ML training and inference), HPC shapes (high-performance
                  computing with RDMA networking), and Ampere A1 ARM shapes (for cost-optimized workloads -- up
                  to 50% cheaper than x86). Flexible shapes let you select 1-64 OCPUs with 1-64 GB RAM per OCPU.
                  Preemptible instances offer up to 50% savings for fault-tolerant workloads, and capacity
                  reservations guarantee compute availability.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> General-purpose compute for web servers and
                  application tiers. Bare metal for database workloads where you need maximum I/O performance
                  and predictable latency. ARM-based Ampere A1 instances for cost-optimized microservices and
                  containerized workloads. HPC shapes for scientific computing, financial modeling, and
                  genomics pipelines.
                </p>

                {/* OCI Functions */}
                <h3>OCI Functions</h3>
                <p>
                  <strong>What it is:</strong> Serverless functions built on the open-source Fn Project. OCI Functions
                  lets you run code without provisioning or managing servers, paying only for the compute time
                  consumed during function execution.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Unlike AWS Lambda which uses a proprietary runtime, OCI Functions
                  is built on the open-source Fn Project, meaning your functions run in standard Docker containers.
                  This eliminates vendor lock-in -- you can run the same function code locally, on any Docker host,
                  or on OCI. Functions are event-driven and triggered by API Gateway requests, OCI Events, OCI
                  Queue messages, or OCI Streaming records.
                </p>
                <p>
                  <strong>Configuration:</strong> Memory allocation from 128MB to 2GB. Maximum timeout of 5 minutes
                  per invocation. Triggers include API Gateway (HTTP endpoints), Events service (resource lifecycle),
                  Queue (message processing), and Streaming (stream processing). Fn context provides configuration
                  management for function environments.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Event-driven processing such as image resizing
                  on object upload, webhook handling, or notification processing. Lightweight API backends for
                  low-traffic endpoints. Automation tasks like resource tagging, compliance checks, or
                  scheduled cleanup operations.
                </p>

                {/* OKE */}
                <h3>Oracle Container Engine for Kubernetes (OKE)</h3>
                <p>
                  <strong>What it is:</strong> Managed Kubernetes service that provides a free managed control plane
                  with worker nodes running on OCI Compute. OKE simplifies deploying, managing, and scaling
                  containerized applications using Kubernetes.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> OKE provides a free managed Kubernetes control plane (unlike EKS
                  which charges $0.10/hour). Worker nodes run on OCI Compute instances across availability domains.
                  Virtual nodes offer a serverless option where you do not manage the underlying infrastructure at
                  all -- OCI handles node provisioning, scaling, and patching. Networking supports both Flannel
                  (overlay networking) and OCI VCN-Native Pod Networking (each pod gets a VNIC directly on the VCN
                  for better performance and security).
                </p>
                <p>
                  <strong>Configuration:</strong> Node pools define groups of worker nodes with the same shape and
                  image. Shapes range from standard VMs to bare metal and GPU instances. Virtual nodes provide
                  serverless Kubernetes without managing node infrastructure. Enhanced clusters offer advanced
                  features like virtual nodes, workload identity, and cluster add-ons (CoreDNS, kube-proxy,
                  Kubernetes Dashboard).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Container orchestration for microservices
                  architectures. Running Kubernetes workloads that need tight integration with OCI networking
                  and storage. Any system design that requires container scheduling, auto-scaling, and service
                  discovery on OCI.
                </p>

                {/* OCI Container Instances */}
                <h3>OCI Container Instances</h3>
                <p>
                  <strong>What it is:</strong> Serverless containers that let you run containers directly on OCI
                  without managing servers or orchestration platforms. Think of it as "Docker run" in the cloud --
                  no Kubernetes complexity required.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> You provide a container image, specify the compute shape, and OCI
                  runs it. No cluster management, no node pools, no orchestration overhead. Billing is per-second
                  based on the OCPU and memory allocated. Containers run in isolated compute environments with
                  direct VCN integration for networking.
                </p>
                <p>
                  <strong>Configuration:</strong> Flexible shapes let you choose OCPU and memory independently.
                  Multiple containers can run per instance, sharing the allocated compute resources. VCN integration
                  provides private networking, and containers can access OCI services through service gateways.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Quick container workloads that do not need
                  orchestration. Batch processing jobs, CI/CD pipeline runners, data processing tasks, and
                  one-off container executions where Kubernetes would be overkill.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STORAGE SERVICES ============ */}
          <section id="storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"💾"}</span>
                  Storage Services
                </h2>
                <p>
                  OCI Storage services provide durable, scalable storage for every workload type -- from
                  high-performance block storage for databases to cost-effective archive storage for compliance
                  data. OCI storage stands out with its straightforward pricing and automatic tiering capabilities.
                </p>

                {/* OCI Object Storage */}
                <h3>OCI Object Storage</h3>
                <p>
                  <strong>What it is:</strong> Highly durable object storage for unstructured data with automatic
                  tiering capabilities. OCI Object Storage provides 11 nines (99.999999999%) of durability and
                  organizes data using a namespace-based hierarchy unique to OCI.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Data is organized into buckets within a tenancy namespace. Objects
                  are stored with regional durability across multiple fault domains. OCI Object Storage uses a
                  namespace-based organization model where each tenancy gets a unique namespace, preventing bucket
                  name collisions across customers (unlike S3's global namespace). Data is automatically replicated
                  across fault domains within a region for durability.
                </p>
                <p>
                  <strong>Configuration:</strong> Three storage tiers -- Standard (frequent access, low latency),
                  Infrequent Access (monthly access, lower cost), and Archive (rare access, lowest cost with ~1
                  hour restore time). Lifecycle rules automate tier transitions. Retention rules enforce immutability
                  for compliance. Versioning tracks object history. Pre-authenticated requests provide time-limited
                  access without IAM credentials.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Storing unstructured data like images, videos,
                  logs, and documents. Backup and disaster recovery storage. Data lake foundation for analytics
                  workloads. Media storage and delivery. Static content hosting for web applications.
                </p>

                {/* OCI Block Volumes */}
                <h3>OCI Block Volumes</h3>
                <p>
                  <strong>What it is:</strong> High-performance network-attached block storage for compute instances.
                  Block Volumes provide persistent storage for boot volumes and data volumes with configurable
                  performance levels and cross-region replication.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Block Volumes are network-attached storage using the iSCSI protocol.
                  They are independent of compute instances, meaning you can detach a volume from one instance and
                  attach it to another. Regional replication keeps a synchronized copy of your volume in another
                  region for disaster recovery. Both boot volumes (OS disk) and data volumes (additional storage)
                  use the same Block Volume infrastructure.
                </p>
                <p>
                  <strong>Configuration:</strong> Four performance levels -- Lower Cost (2 IOPS/GB), Balanced (60
                  IOPS/GB), Higher Performance (75 IOPS/GB), and Ultra High Performance (90-225 IOPS/GB with
                  multi-path enabled). Volume groups let you manage multiple volumes as a single unit for
                  coordinated backups. Cross-region replication provides asynchronous replication to a different
                  region for DR.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Primary storage for virtual machines and database
                  instances. High-IOPS workloads like databases and transactional systems. Boot volumes for compute
                  instances. Any workload requiring persistent, high-performance block-level storage.
                </p>

                {/* OCI File Storage */}
                <h3>OCI File Storage</h3>
                <p>
                  <strong>What it is:</strong> Managed NFS file system that provides shared, persistent storage
                  accessible from multiple compute instances simultaneously. File Storage supports NFSv3 with
                  snapshots, clones, and cross-availability-domain replication.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> File Storage provides a fully managed NFSv3 file system. You create
                  a file system and a mount target (a network endpoint in your VCN), then mount the file system on
                  any compute instance in the same VCN. Snapshots provide point-in-time copies, and clones create
                  writable copies of file systems for testing or development. Replication keeps copies synchronized
                  across availability domains.
                </p>
                <p>
                  <strong>Configuration:</strong> Mount targets act as NFS endpoints in your subnet. Export paths
                  define the mount point for each file system. Snapshots are space-efficient point-in-time copies.
                  Replication provides cross-AD data protection. Aggregate throughput can reach up to 100 Gbps
                  per file system.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Shared file storage for application clusters
                  that need concurrent access. Linux workloads that require POSIX-compliant file systems. Container
                  persistent storage for OKE pods. HPC shared data where multiple compute nodes need access to the
                  same dataset.
                </p>

                {/* OCI Archive Storage */}
                <h3>OCI Archive Storage</h3>
                <p>
                  <strong>What it is:</strong> Extremely low-cost cold archival storage for data that is rarely
                  accessed but must be retained for compliance, regulatory, or backup purposes. Archive Storage
                  uses the same API as Object Storage but at a fraction of the cost.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Archive Storage is implemented as a storage tier within OCI Object
                  Storage, using the same API and management tools. When you store an object in the Archive tier,
                  it is moved to cold storage. To access archived data, you must first restore it, which takes
                  approximately 1 hour. Once restored, the object is available for download for a configurable
                  period before returning to archive.
                </p>
                <p>
                  <strong>Configuration:</strong> Retention rules enforce minimum storage duration for compliance
                  (e.g., 7 years for financial data). Restore latency is approximately 1 hour for first-byte
                  delivery. Lifecycle rules can automatically transition objects from Standard to Infrequent Access
                  to Archive based on age or access patterns.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Compliance archives where regulations require
                  long-term data retention (HIPAA, SOX, GDPR). Long-term backups of databases and application
                  data. Regulatory data retention for financial services, healthcare, and government workloads.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATABASE SERVICES ============ */}
          <section id="database">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🗄️"}</span>
                  Database Services
                </h2>
                <p>
                  Database services are where OCI truly shines. Oracle has decades of database expertise, and OCI
                  is the only cloud where Oracle Database runs natively (not in a VM). The Autonomous Database is
                  OCI's crown jewel -- a self-managing database that handles tuning, patching, and scaling
                  automatically using machine learning.
                </p>

                {/* Oracle Autonomous Database */}
                <h3>Oracle Autonomous Database</h3>
                <p>
                  <strong>What it is:</strong> A self-driving, self-securing, self-repairing Oracle database that
                  uses machine learning to automate tuning, patching, scaling, and security. This is THE killer
                  feature of OCI and the primary reason many enterprises choose Oracle Cloud over competitors.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Autonomous Database comes in two primary workload types --
                  Autonomous Transaction Processing (ATP) optimized for OLTP workloads and Autonomous Data
                  Warehouse (ADW) optimized for analytical queries. The database uses ML-driven tuning to
                  automatically create indexes, adjust memory allocation, and optimize query plans based on
                  actual usage patterns. Auto-patching applies security updates with zero downtime using rolling
                  updates across RAC nodes. Auto-scaling can increase compute and storage resources automatically
                  when demand spikes, then scale back down to save costs.
                </p>
                <p>
                  <strong>Configuration:</strong> OCPU count determines compute capacity (1-128 OCPUs). Storage
                  scales from 1 TB to 128 TB. Auto-scaling can triple the base OCPU count during peak periods.
                  Workload types include ATP (transactions), ADW (analytics), JSON (document database), and APEX
                  (low-code application development). Autonomous Container Database allows multiple pluggable
                  databases to share infrastructure for fleet management.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Oracle Database workloads requiring minimal
                  operational overhead. OLTP systems needing automatic performance tuning. Data warehouse and
                  analytics platforms. JSON document stores for semi-structured data. Enterprise applications
                  migrating from on-premises Oracle to cloud. This is the go-to answer whenever the problem
                  involves Oracle Database or enterprise data workloads.
                </p>

                {/* MySQL HeatWave */}
                <h3>MySQL HeatWave</h3>
                <p>
                  <strong>What it is:</strong> Managed MySQL database service with an integrated in-memory analytics
                  engine called HeatWave. This unique combination lets you run both transactional and analytical
                  queries on the same database without ETL to a separate data warehouse.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> The MySQL database handles standard OLTP workloads. When you need
                  analytics, the HeatWave cluster loads data into a massively parallel, in-memory processing
                  engine that runs analytical queries up to 400x faster than standard MySQL. The key innovation
                  is that OLTP and OLAP queries run on the same data -- no ETL, no data movement, no stale copies.
                  HeatWave Lakehouse extends this to query data directly in OCI Object Storage.
                </p>
                <p>
                  <strong>Configuration:</strong> MySQL shape determines the database server compute and memory.
                  HeatWave cluster nodes (1-512 nodes) provide the in-memory analytics capacity. HeatWave
                  Lakehouse enables querying CSV, Parquet, and other file formats directly in Object Storage
                  without loading them into the database.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> MySQL workloads that also need real-time analytics
                  without a separate data warehouse. Avoiding the complexity and cost of ETL pipelines to separate
                  OLAP systems. Mixed OLTP/OLAP workloads where data freshness is critical. Applications currently
                  running MySQL that need analytics capabilities.
                </p>

                {/* OCI NoSQL Database */}
                <h3>OCI NoSQL Database</h3>
                <p>
                  <strong>What it is:</strong> Fully managed NoSQL database supporting key-value and document data
                  models with predictable single-digit millisecond latency. OCI NoSQL provides both provisioned
                  and on-demand capacity modes with global table replication.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI NoSQL is a fully managed, multi-model database that delivers
                  consistent single-digit millisecond response times at any scale. It supports both fixed-schema
                  and schema-less (JSON) data models. Capacity can be provisioned (you specify read and write
                  units) or on-demand (automatically scales based on traffic). Global tables replicate data across
                  OCI regions for low-latency reads and disaster recovery.
                </p>
                <p>
                  <strong>Configuration:</strong> Read and write capacity units for provisioned mode, or on-demand
                  mode that auto-scales. Table-level configuration for isolation. TTL (time-to-live) automatically
                  expires old data. Secondary indexes support efficient queries on non-primary-key columns.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> High-throughput key-value workloads like user
                  profiles and preferences. Session stores for web applications. IoT data ingestion where you need
                  fast writes at scale. Gaming leaderboards and player state management. Any scenario requiring
                  predictable low-latency NoSQL access.
                </p>

                {/* Exadata Cloud Service */}
                <h3>Exadata Cloud Service</h3>
                <p>
                  <strong>What it is:</strong> Oracle Exadata hardware running in the cloud -- the same engineered
                  system that powers the largest Oracle Database deployments on-premises. Exadata Cloud Service
                  delivers the highest possible Oracle Database performance in OCI.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> Exadata uses purpose-built infrastructure with RDMA networking
                  between compute and storage servers, smart storage that offloads SQL processing to the storage
                  layer, and persistent memory for caching. In the cloud, you get the same Exadata hardware in
                  quarter-rack, half-rack, or full-rack configurations, providing massive compute and storage
                  capacity.
                </p>
                <p>
                  <strong>Configuration:</strong> Rack size determines the infrastructure scale (quarter, half,
                  or full rack). OCPU count can be elastically scaled within the rack capacity. Storage capacity
                  is determined by the number of storage servers. The full Exadata Database Machine specifications
                  apply, including compression, columnar processing, and storage indexing.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Highest-performance Oracle Database workloads
                  that need maximum throughput and lowest latency. Mission-critical enterprise databases where
                  downtime costs millions per hour. Database consolidation where many Oracle databases need to
                  run on shared infrastructure efficiently.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ NETWORKING & CONTENT DELIVERY ============ */}
          <section id="networking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🌐"}</span>
                  Networking & Content Delivery
                </h2>
                <p>
                  OCI networking is built on a flat, non-oversubscribed network fabric that delivers consistent
                  performance regardless of load. Unlike other clouds where network performance varies with
                  "noisy neighbor" effects, OCI guarantees the network bandwidth you provision.
                </p>

                {/* VCN */}
                <h3>Virtual Cloud Network (VCN)</h3>
                <p>
                  <strong>What it is:</strong> An isolated, software-defined virtual network that forms the
                  networking foundation for every OCI architecture. VCN is OCI's equivalent of AWS VPC, providing
                  subnets, routing, security, and gateway services.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> A VCN is a regional resource spanning all availability domains in
                  a region. Within a VCN, you create subnets (public or private) in specific availability domains
                  or regionally. Security lists provide stateful firewall rules at the subnet level. Route tables
                  control traffic flow between subnets and to external destinations. Gateways connect the VCN to
                  the internet (Internet Gateway), private networks (NAT Gateway for outbound-only), and OCI
                  services (Service Gateway for private access to Object Storage, etc.).
                </p>
                <p>
                  <strong>Configuration:</strong> CIDR blocks define the IP address space (e.g., 10.0.0.0/16).
                  Subnets segment the VCN by function (web tier, app tier, database tier). Security lists and
                  Network Security Groups (NSGs) provide layered firewall rules. VCN peering connects VCNs
                  within or across regions. Dynamic Routing Gateway (DRG) connects to on-premises networks
                  and other VCNs.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Every OCI architecture requires a VCN -- it is
                  the networking foundation. Use it to isolate workloads, control traffic flow, and enforce
                  network-level security boundaries.
                </p>

                {/* OCI Load Balancer */}
                <h3>OCI Load Balancer</h3>
                <p>
                  <strong>What it is:</strong> A managed load balancing service supporting both Layer 7
                  (HTTP/HTTPS) and Layer 4 (TCP) traffic distribution across backend servers. OCI Load Balancer
                  provides SSL termination, health checks, and flexible bandwidth shapes.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Load Balancers can be public (internet-facing) or private
                  (internal). They use flexible shapes where you choose minimum and maximum bandwidth (10 Mbps
                  to 8 Gbps), and the load balancer auto-scales within that range. Backend sets group your servers
                  and define health check policies. SSL termination offloads encryption/decryption from your
                  application servers.
                </p>
                <p>
                  <strong>Configuration:</strong> Flexible bandwidth shape from 10 Mbps to 8 Gbps. Backend sets
                  define server groups with health check policies (HTTP, TCP, or HTTPS). Routing policies support
                  path-based routing, hostname-based routing, and header-based routing. SSL/TLS certificates for
                  HTTPS termination. WAF integration provides web application firewall protection.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Traffic distribution across web and application
                  tiers. SSL offloading to reduce compute overhead on application servers. Path-based routing
                  for microservices (e.g., /api/users to user service, /api/orders to order service). Internal
                  load balancing between application tiers.
                </p>

                {/* OCI DNS */}
                <h3>OCI DNS</h3>
                <p>
                  <strong>What it is:</strong> A managed DNS service with global anycast network, traffic management
                  steering policies, and health checks. OCI DNS provides authoritative DNS resolution and
                  intelligent traffic routing.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI DNS provides authoritative DNS hosting on a global anycast
                  network, ensuring DNS queries are resolved from the nearest point of presence. Traffic management
                  steering policies enable intelligent routing based on health checks, geographic location, or
                  weighted distribution. Health checks monitor endpoint availability and automatically remove
                  unhealthy endpoints from DNS responses.
                </p>
                <p>
                  <strong>Configuration:</strong> Zones host your DNS records (A, AAAA, CNAME, MX, TXT, etc.).
                  Steering policies include failover (active-passive), load balancer (weighted distribution),
                  geolocation (route by user location), and ASN (route by autonomous system number). Health checks
                  verify endpoint availability before including them in responses.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Domain name management for applications.
                  DNS-based traffic steering for multi-region deployments. Failover routing for disaster recovery.
                  Geolocation-based routing to direct users to the nearest region.
                </p>

                {/* OCI WAF */}
                <h3>OCI WAF</h3>
                <p>
                  <strong>What it is:</strong> A web application firewall that protects applications from common
                  web exploits, bots, and DDoS attacks. OCI WAF integrates with Load Balancer and provides
                  OWASP Top 10 protection out of the box.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> WAF inspects incoming HTTP/HTTPS traffic against a set of
                  protection rules. It detects and blocks SQL injection, cross-site scripting (XSS), remote
                  file inclusion, and other OWASP Top 10 vulnerabilities. Bot management identifies and blocks
                  malicious bots while allowing legitimate ones (search engine crawlers). Access control rules
                  can whitelist or blacklist traffic based on IP, geography, or request characteristics.
                </p>
                <p>
                  <strong>Configuration:</strong> WAF policies define the protection rules and actions. Protection
                  rules cover OWASP Top 10 threats with configurable actions (detect, block, or allow). Rate
                  limiting prevents abuse by limiting requests per IP or per session. Bot management uses
                  fingerprinting and challenges to detect automated traffic. Access rules provide IP-based
                  and geo-based filtering.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Protecting public-facing web applications from
                  common exploits. Defending against OWASP Top 10 vulnerabilities. Bot mitigation for
                  e-commerce, login pages, and API endpoints. Rate limiting to prevent API abuse.
                </p>

                {/* FastConnect */}
                <h3>FastConnect</h3>
                <p>
                  <strong>What it is:</strong> A dedicated, private network connection between your on-premises
                  data center and OCI. FastConnect bypasses the public internet for consistent, low-latency,
                  high-bandwidth connectivity.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> FastConnect establishes a private peering connection through
                  either a network partner (like Equinix, Megaport, or AT&T) or direct colocation at an Oracle
                  data center. Connection speeds range from 1 Gbps to 10 Gbps. Redundant connections are
                  supported for high availability. Traffic flows over a dedicated link rather than the public
                  internet, providing consistent latency and bandwidth.
                </p>
                <p>
                  <strong>Configuration:</strong> Port speed (1 Gbps or 10 Gbps). Connection type (partner or
                  colocation). Virtual circuits define the logical connections over the physical link. BGP
                  configuration handles dynamic routing between on-premises and OCI networks.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Hybrid cloud architectures connecting on-premises
                  and OCI resources. High-bandwidth data transfer for database replication or backup. Latency-
                  sensitive workloads that cannot tolerate public internet variability. Compliance requirements
                  that mandate private connectivity.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MESSAGING & STREAMING ============ */}
          <section id="messaging">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"📨"}</span>
                  Messaging & Streaming
                </h2>
                <p>
                  OCI messaging services enable asynchronous communication between application components,
                  supporting both real-time streaming and traditional message queuing patterns. These services
                  are essential for building loosely coupled, event-driven architectures.
                </p>

                {/* OCI Streaming */}
                <h3>OCI Streaming</h3>
                <p>
                  <strong>What it is:</strong> A managed, serverless streaming platform that is compatible with the
                  Apache Kafka API. OCI Streaming enables real-time data ingestion, processing, and delivery at
                  scale without managing Kafka clusters.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI Streaming provides a Kafka-compatible API, meaning existing
                  Kafka producers and consumers can connect with minimal code changes. Data is organized into
                  streams with configurable partitions for parallelism. Consumer groups coordinate consumption
                  across multiple consumers. Messages are retained for a configurable period (default 24 hours,
                  up to 7 days) and can be replayed from any offset.
                </p>
                <p>
                  <strong>Configuration:</strong> Number of partitions determines throughput and parallelism.
                  Retention period (24 hours to 7 days) controls how long messages are stored. Stream pools
                  group related streams and define shared settings like encryption and networking. Kafka Connect
                  harness enables integration with external systems for data import/export.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Real-time event streaming for IoT data, clickstream
                  analytics, and activity feeds. Log ingestion from distributed applications. Kafka workloads
                  migrating to OCI that need managed infrastructure. Event-driven architectures requiring durable
                  message delivery.
                </p>

                {/* OCI Queue */}
                <h3>OCI Queue</h3>
                <p>
                  <strong>What it is:</strong> A managed message queue service that provides reliable, at-least-once
                  message delivery between application components. OCI Queue decouples producers and consumers
                  with standard queuing semantics.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI Queue implements standard message queue semantics. Producers
                  send messages to a queue, and consumers poll for messages. Visibility timeout ensures a message
                  is processed by only one consumer at a time -- once a consumer receives a message, it becomes
                  invisible to other consumers for the timeout duration. If the consumer does not delete the
                  message before the timeout expires, it becomes available again. Dead letter queues (DLQ) capture
                  messages that fail processing after a configurable number of attempts.
                </p>
                <p>
                  <strong>Configuration:</strong> Retention period determines how long messages remain in the queue
                  (up to 7 days). Visibility timeout (30 seconds to 12 hours) controls how long a message is
                  hidden after being received. Dead letter queue receives messages after max delivery attempts.
                  Channel limit controls concurrent consumer connections.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Decoupling microservices that communicate
                  asynchronously. Async processing of tasks like image resizing, email sending, or report
                  generation. Work distribution across a pool of worker instances. Buffering requests during
                  traffic spikes to protect downstream services.
                </p>

                {/* OCI Events */}
                <h3>OCI Events</h3>
                <p>
                  <strong>What it is:</strong> An event routing service that automatically captures resource
                  lifecycle events from OCI services and routes them to target services for processing. OCI
                  Events enables reactive, event-driven automation.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI services automatically emit events when resources change state
                  (e.g., instance launched, object uploaded, database backup completed). The Events service
                  captures these events and routes them to targets based on rules you define. Rules match events
                  by event type and optional conditions (e.g., only events from a specific compartment or with
                  specific tags).
                </p>
                <p>
                  <strong>Configuration:</strong> Rules define which events to match (event type + conditions)
                  and which actions to trigger. Actions include invoking OCI Functions (serverless processing),
                  publishing to OCI Streaming (for downstream consumers), and sending OCI Notifications (email,
                  Slack, PagerDuty).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Reacting to OCI resource changes (e.g., trigger
                  processing when a file is uploaded to Object Storage). Event-driven automation such as
                  auto-tagging resources, security remediation, or cost management actions. Building serverless
                  workflows that chain Functions with Events.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECURITY & IDENTITY ============ */}
          <section id="security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🔒"}</span>
                  Security & Identity
                </h2>
                <p>
                  OCI security services provide identity management, encryption, and threat detection. OCI's
                  compartment model is unique among cloud providers and offers a powerful resource isolation
                  mechanism that simplifies multi-tenant and multi-project governance.
                </p>

                {/* OCI IAM */}
                <h3>OCI IAM with Identity Domains</h3>
                <p>
                  <strong>What it is:</strong> The identity and access management service that controls who can
                  access OCI resources and what they can do. OCI IAM is unique because of its compartment model,
                  which provides hierarchical resource isolation not found in AWS or Azure.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI IAM uses a compartment-based model for resource organization
                  and access control. Compartments are logical containers that hold OCI resources -- think of them
                  as folders with permission boundaries. Policies use a human-readable HCL-like syntax: "Allow
                  group NetworkAdmins to manage virtual-network-family in compartment Production." Identity domains
                  provide user management, authentication (including MFA), and federation with external identity
                  providers (SAML, OIDC).
                </p>
                <p>
                  <strong>Configuration:</strong> Compartments create a hierarchy for resource isolation (e.g.,
                  Production/WebTier, Production/DataTier, Development). Groups organize users by role. Policies
                  grant permissions using the "Allow group X to verb resource-type in compartment Y" syntax.
                  Identity domains manage users, groups, and authentication settings. MFA adds multi-factor
                  authentication. Federation integrates with external identity providers.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Every OCI architecture requires IAM -- it is the
                  foundational security service. Compartments are especially valuable for multi-team organizations,
                  multi-environment setups (dev/staging/prod), and compliance requirements that demand resource
                  isolation. Compartments are unique to OCI and worth highlighting in interviews.
                </p>

                {/* OCI Vault */}
                <h3>OCI Vault</h3>
                <p>
                  <strong>What it is:</strong> A managed key management and secrets management service that provides
                  HSM-backed encryption keys and secure storage for application secrets like database passwords,
                  API keys, and certificates.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI Vault stores master encryption keys in FIPS 140-2 Level 3
                  certified Hardware Security Modules (HSMs). These keys are used to encrypt data across OCI
                  services (Object Storage, Block Volumes, databases). Secrets management stores sensitive values
                  with versioning, rotation policies, and access control. You can bring your own keys (BYOK) or
                  let OCI manage them.
                </p>
                <p>
                  <strong>Configuration:</strong> Key type -- software-protected keys (stored in software) or
                  HSM-protected keys (stored in dedicated HSMs). Vault type -- Default (shared partition) or
                  Virtual Private (dedicated partition). Secrets support automatic rotation with configurable
                  rotation schedules and versioning for rollback.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Encryption key management for data-at-rest
                  encryption across OCI services. Secrets storage for database credentials, API keys, and
                  certificates. Customer-managed encryption keys (CMEK) when compliance requires you to control
                  your own keys. Any system that needs centralized, auditable secrets management.
                </p>

                {/* OCI Cloud Guard */}
                <h3>OCI Cloud Guard</h3>
                <p>
                  <strong>What it is:</strong> A security posture management service that continuously monitors
                  your OCI environment for misconfigurations, threats, and suspicious activity. Cloud Guard can
                  automatically remediate detected issues using responder recipes.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Cloud Guard uses detector recipes to identify security problems --
                  such as public buckets, open security lists, unencrypted volumes, or suspicious user activity.
                  When a problem is detected, responder recipes define what action to take: notify the security
                  team, disable the offending resource, or apply a fix automatically. This creates a closed-loop
                  security system that detects and remediates issues without manual intervention.
                </p>
                <p>
                  <strong>Configuration:</strong> Detector recipes define what to look for (misconfiguration,
                  activity anomalies, threat indicators). Responder recipes define remediation actions (disable
                  resource, modify security list, send notification). Target definitions scope which compartments
                  Cloud Guard monitors. Managed lists maintain whitelists and blacklists for IPs, users, and
                  resources.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Security monitoring and compliance enforcement
                  across your OCI tenancy. Detecting misconfigurations before they become breaches. Threat
                  detection for suspicious user or resource behavior. Auto-remediation of common security issues
                  like overly permissive access or unencrypted data.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING & OBSERVABILITY ============ */}
          <section id="monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"📊"}</span>
                  Monitoring & Observability
                </h2>
                <p>
                  OCI monitoring and observability services provide the visibility needed to operate applications
                  reliably in the cloud. From infrastructure metrics and centralized logging to distributed
                  tracing, these services form the observability foundation for OCI workloads.
                </p>

                {/* OCI Monitoring */}
                <h3>OCI Monitoring</h3>
                <p>
                  <strong>What it is:</strong> The core metrics, alarms, and notifications service for OCI.
                  Monitoring collects performance and health metrics from all OCI services and lets you define
                  alarms that trigger notifications when thresholds are breached.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI Monitoring automatically collects metrics from all OCI
                  services -- compute CPU utilization, block volume IOPS, load balancer request counts, database
                  sessions, and hundreds more. Custom metrics let you publish application-specific data. Alarms
                  use Monitoring Query Language (MQL) to define threshold conditions and trigger actions through
                  notification topics. MQL provides flexible querying with aggregation, grouping, and statistical
                  functions.
                </p>
                <p>
                  <strong>Configuration:</strong> Metrics namespaces organize metrics by service (oci_computeagent,
                  oci_blockstore, oci_lbaas, etc.). Alarms define MQL queries with threshold conditions (e.g.,
                  "CpuUtilization[5m].mean() &gt; 80"). Notification topics deliver alerts via email, Slack,
                  PagerDuty, or OCI Functions for custom handling.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Every OCI architecture needs monitoring -- it
                  is the foundational observability service. Use it for infrastructure health monitoring, capacity
                  planning, auto-scaling triggers, and SLA tracking. Define alarms for critical metrics like CPU,
                  memory, disk, error rates, and latency.
                </p>

                {/* OCI Logging */}
                <h3>OCI Logging</h3>
                <p>
                  <strong>What it is:</strong> A centralized log management service that collects, indexes, and
                  stores logs from OCI services, custom applications, and audit trails. OCI Logging provides
                  searchable, durable log storage with integration to downstream analytics.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>High</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI Logging collects three types of logs: service logs (emitted
                  by OCI services like Load Balancer, API Gateway, Object Storage), custom logs (from your
                  applications via the unified monitoring agent), and audit logs (all API calls to OCI services).
                  Log groups organize logs for access control and lifecycle management. Service connectors route
                  logs to downstream destinations like Streaming, Object Storage, or Functions for processing
                  and long-term retention.
                </p>
                <p>
                  <strong>Configuration:</strong> Log groups organize logs and define retention policies. Service
                  connectors route logs to OCI Streaming (for real-time processing), Object Storage (for archival),
                  or Functions (for custom processing). The unified monitoring agent runs on compute instances to
                  collect application logs and forward them to OCI Logging.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Centralized logging for all application and
                  infrastructure logs. Compliance requirements that mandate audit trail retention. Troubleshooting
                  application issues with searchable, indexed logs. Log analytics pipelines that process logs
                  through Streaming and Functions.
                </p>

                {/* OCI APM */}
                <h3>OCI Application Performance Monitoring (APM)</h3>
                <p>
                  <strong>What it is:</strong> A distributed tracing and application performance monitoring service
                  compatible with OpenTelemetry. OCI APM provides end-to-end visibility into application
                  performance with trace analysis, synthetic monitoring, and real-user monitoring.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI APM collects distributed traces from applications instrumented
                  with OpenTelemetry or OCI APM agents. Traces show the complete path of a request across services,
                  with timing data for each span. Trace explorer lets you search and analyze traces to identify
                  slow services, error-prone endpoints, and performance bottlenecks. Synthetic monitoring
                  proactively tests application availability from multiple locations.
                </p>
                <p>
                  <strong>Configuration:</strong> APM domains define the scope of monitoring (e.g., per application
                  or per environment). Data keys authenticate trace data uploads from agents. Span filters reduce
                  noise by excluding health checks or internal traffic. Synthetic monitors run scripted browser
                  or API tests on schedules from multiple vantage points.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Application performance debugging for microservices
                  architectures. Distributed tracing to understand request flow across services. Synthetic
                  monitoring for proactive availability testing. Identifying latency bottlenecks and error hotspots
                  in complex distributed systems.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ML & AI SERVICES ============ */}
          <section id="ml-ai">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🤖"}</span>
                  ML & AI Services
                </h2>
                <p>
                  OCI provides machine learning and AI services ranging from managed ML platforms for custom model
                  development to pre-built AI services for common tasks. OCI's AI strategy emphasizes data
                  isolation and enterprise security, with dedicated AI clusters for fine-tuning that keep your
                  data completely separate from other customers.
                </p>

                {/* OCI Data Science */}
                <h3>OCI Data Science</h3>
                <p>
                  <strong>What it is:</strong> A managed machine learning platform that provides JupyterLab
                  notebooks, model training, model catalog, and deployment services. OCI Data Science is designed
                  for data scientists and ML engineers who need to build, train, and deploy custom models.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Data Science provides JupyterLab notebook sessions running on
                  configurable compute shapes (including GPU shapes for deep learning). Conda environments manage
                  Python dependencies and pre-installed ML frameworks (TensorFlow, PyTorch, scikit-learn). Jobs
                  run training scripts on dedicated compute without blocking notebook sessions. The model catalog
                  stores trained models with versioning and metadata. Model deployment creates HTTPS endpoints
                  for real-time inference with auto-scaling.
                </p>
                <p>
                  <strong>Configuration:</strong> Notebook sessions use configurable shapes (VM.Standard, GPU,
                  BM.GPU). Conda environments provide pre-built ML environments or custom environments. Model
                  deployment endpoints specify compute shape, instance count, and bandwidth. Pipelines orchestrate
                  multi-step ML workflows.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Custom ML model development for problems where
                  pre-built AI services are insufficient. Data science workflows involving exploratory data
                  analysis, feature engineering, model training, and evaluation. Deploying custom models as
                  real-time inference endpoints.
                </p>

                {/* OCI AI Services */}
                <h3>OCI AI Services</h3>
                <p>
                  <strong>What it is:</strong> A collection of pre-built AI services for common tasks including
                  Vision (image analysis), Language (text analysis), Speech (speech-to-text), Document
                  Understanding (document extraction), and Anomaly Detection. These services provide REST APIs
                  for adding AI capabilities without building custom models.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Each AI service exposes REST APIs for specific tasks. Vision
                  provides image classification, object detection, and OCR. Language provides sentiment analysis,
                  key phrase extraction, named entity recognition, and language detection. Speech converts audio
                  to text. Document Understanding extracts tables, key-value pairs, and text from documents. Anomaly
                  Detection identifies unusual patterns in time-series data. Most services support custom model
                  training to improve accuracy on your specific data.
                </p>
                <p>
                  <strong>Configuration:</strong> Configuration is service-specific. Vision supports custom models
                  trained on your image data. Language supports custom text classification and NER models. Speech
                  supports custom vocabulary for domain-specific terms. Anomaly Detection sensitivity thresholds
                  control the trade-off between false positives and missed anomalies.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Adding AI capabilities to applications without
                  the cost and complexity of custom model training. Document processing pipelines for invoice
                  extraction, contract analysis, or form processing. Language analysis for customer feedback,
                  support tickets, or content moderation. Image analysis for product categorization or quality
                  inspection.
                </p>

                {/* OCI Generative AI */}
                <h3>OCI Generative AI</h3>
                <p>
                  <strong>What it is:</strong> A managed generative AI service offering text generation,
                  summarization, and embeddings powered by Cohere and Meta Llama models. OCI Generative AI
                  provides dedicated AI clusters for fine-tuning with complete data isolation -- your training
                  data never leaves your tenancy.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> OCI Generative AI provides pre-trained foundation models for text
                  generation (Cohere Command, Meta Llama), text summarization, and text embeddings. For custom use
                  cases, dedicated AI clusters provide GPU infrastructure for fine-tuning models on your data with
                  complete tenancy isolation -- unlike shared inference endpoints, your data and model weights
                  remain entirely within your cloud tenancy. Serving endpoints provide low-latency inference for
                  both base and fine-tuned models.
                </p>
                <p>
                  <strong>Configuration:</strong> Model selection includes Cohere Command (for generation and
                  summarization), Cohere Embed (for embeddings), and Meta Llama models. Dedicated clusters provide
                  isolated GPU infrastructure for fine-tuning with configurable training parameters. Serving
                  endpoints host models for real-time inference with configurable compute capacity.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Generative AI applications like chatbots, content
                  generation, and summarization. Text generation for customer-facing features. RAG (Retrieval
                  Augmented Generation) systems using OCI Generative AI embeddings with a vector store.
                  Enterprise AI applications where data isolation and security are mandatory -- OCI's dedicated
                  cluster model ensures your data never mixes with other customers.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REFERENCES ============ */}
          <section id="references">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"📚"}</span>
                  References & Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>"Oracle Cloud Infrastructure Documentation" - Oracle Official Documentation (docs.oracle.com/en-us/iaas)</li>
                  <li><span>2.</span>"OCI Architecture Center: Reference Architectures" - Oracle Cloud Best Practices and Design Patterns</li>
                  <li><span>3.</span>"Oracle Autonomous Database Technical Overview" - Oracle White Paper on Self-Driving Database Technology</li>
                  <li><span>4.</span>"How Zoom Chose Oracle Cloud to Support Its Rapid Growth" - Oracle Customer Case Study (2020)</li>
                  <li><span>5.</span>"OCI vs AWS: A Technical Comparison" - Oracle Cloud Infrastructure Architecture Guide</li>
                  <li><span>6.</span>"MySQL HeatWave: The Only MySQL Service with an Integrated Query Accelerator" - Oracle MySQL HeatWave Documentation</li>
                </ul>
              </div>
            </AnimatedSection>
          </section>
        </main>
      </div>
    </div>
  );
}

export default OracleCloudComponents;
