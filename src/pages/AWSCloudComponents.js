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

function AWSCloudComponents() {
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
            <h1 className="problem-detail__title">AWS Cloud Components for System Design</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 Amazon, Netflix, Airbnb, Uber, Stripe</span>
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
                    <span className="summary-box__item-value">Understanding AWS services and when to use each in system design</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">~40 core services across 9 categories</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Choosing the right service, understanding trade-offs, cost optimization</span>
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
                  Amazon Web Services launched in <strong>March 2006</strong> with just two services:{' '}
                  <TechTooltip techId="s3">Amazon S3</TechTooltip> (Simple Storage Service) and{' '}
                  <TechTooltip techId="ec2">Amazon EC2</TechTooltip> (Elastic Compute Cloud). Those two
                  primitives -- object storage and virtual machines -- ignited the cloud computing revolution.
                  Today, AWS offers <strong>200+ fully managed services</strong> spanning compute, storage,
                  databases, machine learning, IoT, robotics, quantum computing, and satellite ground stations.
                  It is by far the most comprehensive cloud platform on the planet.
                </p>
                <p>
                  As of 2024, AWS holds approximately <strong>33% of the global cloud infrastructure market</strong>,
                  making it the clear leader ahead of Microsoft Azure (~22%) and Google Cloud Platform (~11%).
                  AWS generates over <strong>$90 billion in annual revenue</strong> and is Amazon's primary profit
                  engine, contributing the majority of the company's operating income despite representing a
                  fraction of total revenue.
                </p>
                <p>
                  The companies that depend on AWS read like a Fortune 500 roster: <strong>Netflix</strong> (AWS's
                  largest customer, running 100% of its streaming infrastructure on AWS), <strong>Airbnb</strong>,{' '}
                  <strong>Uber</strong>, <strong>Stripe</strong>, <strong>NASA</strong>, <strong>Capital One</strong>,{' '}
                  <strong>Samsung</strong>, and <strong>BMW</strong>. When Netflix streams to 250 million subscribers
                  simultaneously, every frame is served from AWS infrastructure.
                </p>
                <p>
                  For system design interviews, you do not need to memorize all 200+ services. What you need
                  is deep knowledge of approximately <strong>40 core services</strong> -- the building blocks
                  that appear repeatedly in well-architected systems. This guide covers each of those services
                  in detail: what it is, how it works internally, key configuration options, and most
                  importantly, <strong>when to reach for it in a system design interview</strong>.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Interviewers do not expect you to know every AWS service. Nobody does -- not even AWS
                    Solutions Architects know all 200+. What matters is knowing the core ~40 services well
                    enough to make informed architecture decisions, articulate trade-offs, and explain why you
                    chose service X over service Y. This guide uses a frequency badge system to help you
                    prioritize: focus on the red (Very High) and orange (High) services first, then layer in
                    yellow (Medium) and green (Low) as time permits.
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
                  Compute is the foundation of any cloud architecture. AWS offers a spectrum of compute options
                  ranging from raw virtual machines (EC2) to fully serverless functions (Lambda), with container
                  orchestration (ECS/EKS) in between. The right choice depends on your workload characteristics,
                  team expertise, and operational preferences.
                </p>

                {/* EC2 */}
                <h3>Amazon EC2 (Elastic Compute Cloud)</h3>
                <p>
                  <strong>What it is:</strong> Virtual servers in the cloud that provide resizable compute
                  capacity. EC2 is the original AWS compute service and remains the backbone of most large-scale
                  deployments. You choose the instance type, operating system, storage, and networking
                  configuration, giving you full control over the virtual machine.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> EC2 instances run on AWS's custom Nitro hypervisor (successor
                  to the original Xen-based system). The Nitro system offloads networking, storage, and security
                  to dedicated hardware cards, giving near bare-metal performance. Instances are backed by EBS
                  (network-attached block storage) or ephemeral instance store (local NVMe SSDs that are lost
                  on stop/terminate). You launch instances from Amazon Machine Images (AMIs), which are
                  pre-configured templates containing the OS and software stack. Auto Scaling Groups (ASGs)
                  automatically adjust the number of running instances based on demand metrics like CPU
                  utilization, request count, or custom CloudWatch metrics.
                </p>
                <p>
                  <strong>Configuration:</strong> Instance families are organized by workload type --{' '}
                  <strong>General Purpose</strong> (t3, m5, m6i) for balanced workloads,{' '}
                  <strong>Compute Optimized</strong> (c5, c6g) for CPU-intensive tasks,{' '}
                  <strong>Memory Optimized</strong> (r5, r6g, x2idn) for in-memory databases and caches,{' '}
                  <strong>Storage Optimized</strong> (i3, d3) for high sequential I/O, and{' '}
                  <strong>Accelerated Computing</strong> (p3, p4d, g4dn, inf1) for GPU/ML workloads. Pricing
                  models include On-Demand (pay by the second), Reserved Instances (1-3 year commitment for
                  up to 72% savings), Spot Instances (up to 90% savings but can be interrupted with 2 minutes
                  notice), and Savings Plans (flexible commitment-based pricing).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> EC2 is the default compute choice when you
                  need full OS control, persistent stateful services, GPU workloads (ML training/inference),
                  legacy applications that cannot be containerized, or workloads that require specific kernel
                  configurations. Use Auto Scaling Groups with target tracking policies for elastic scaling.
                  In interviews, start with EC2 when discussing any stateful service, then consider whether
                  containers or serverless would be a better fit.
                </p>

                {/* Lambda */}
                <h3>AWS Lambda</h3>
                <p>
                  <strong>What it is:</strong> A serverless compute service that runs your code in response
                  to events without provisioning or managing servers. You pay only for the compute time you
                  consume -- there is no charge when your code is not running. Lambda is the core of AWS's
                  serverless ecosystem.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Lambda functions run inside Firecracker microVMs -- lightweight
                  virtual machines that boot in under 125 milliseconds. When a function is invoked for the first
                  time (or when scaling up), Lambda creates a new execution environment (cold start). Subsequent
                  invocations can reuse the same environment (warm start), which is significantly faster. The
                  runtime initializes your code, and the handler function processes each event. Lambda
                  automatically scales by running more concurrent instances of your function -- up to thousands
                  of concurrent executions. Each function execution is stateless, though you can cache data in
                  the /tmp directory (up to 10GB) between warm invocations.
                </p>
                <p>
                  <strong>Configuration:</strong> Memory allocation ranges from 128 MB to 10,240 MB (10 GB),
                  and CPU power scales proportionally with memory. Maximum execution timeout is 15 minutes.
                  Concurrency limits can be set per function (reserved concurrency) or per account (default
                  1,000 concurrent executions, can be increased). Lambda Layers let you share common
                  dependencies across functions. Provisioned Concurrency pre-warms a specified number of
                  execution environments to eliminate cold starts for latency-sensitive workloads. Supported
                  runtimes include Node.js, Python, Java, Go, .NET, Ruby, and custom runtimes via container
                  images.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Lambda excels in event-driven architectures:
                  processing S3 upload events (image resizing, thumbnail generation), handling API Gateway
                  requests (serverless REST/GraphQL APIs), processing SQS/SNS messages, running scheduled
                  tasks (cron jobs via EventBridge), and gluing services together. Avoid Lambda for
                  long-running processes (over 15 min), workloads requiring persistent connections (WebSockets
                  are better on EC2/ECS), or extremely latency-sensitive paths where cold starts are unacceptable.
                </p>

                {/* ECS */}
                <h3>Amazon ECS (Elastic Container Service)</h3>
                <p>
                  <strong>What it is:</strong> A fully managed container orchestration service that makes it
                  easy to deploy, manage, and scale containerized applications. ECS is AWS's native container
                  platform and is deeply integrated with the broader AWS ecosystem including IAM, CloudWatch,
                  ALB, and VPC.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> You define your application as a Task Definition, which
                  specifies one or more Docker containers, their images, CPU/memory requirements, port mappings,
                  environment variables, and logging configuration. A Service ensures a specified number of
                  task instances are running and handles rolling deployments and integration with load
                  balancers. Tasks run on a Cluster, which is a logical grouping of EC2 instances or Fargate
                  capacity. The ECS agent on each EC2 instance communicates with the ECS control plane to
                  schedule and monitor tasks. ECS integrates natively with Application Load Balancers for
                  dynamic port mapping, enabling multiple task instances on a single EC2 host.
                </p>
                <p>
                  <strong>Configuration:</strong> Choose between two launch types: <strong>EC2 launch type</strong>{' '}
                  (you manage the underlying EC2 instances, giving full control over instance types, AMIs, and
                  placement) or <strong>Fargate launch type</strong> (serverless -- AWS manages the infrastructure
                  entirely). Task definitions specify CPU (256 to 4096 units) and memory (512 MB to 30 GB for
                  Fargate). Service auto-scaling adjusts the number of running tasks based on CloudWatch metrics
                  or step scaling policies. Capacity Providers manage the EC2 Auto Scaling integration.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> ECS is ideal for teams building containerized
                  microservices on AWS and who want a simpler, more tightly integrated experience than Kubernetes.
                  Use ECS when you do not need multi-cloud portability and want deep AWS-native integration. It
                  is an excellent choice for microservices architectures with ALB-based routing, background
                  workers, and batch processing. Many AWS-heavy shops prefer ECS over EKS for its lower
                  operational overhead.
                </p>

                {/* EKS */}
                <h3>Amazon EKS (Elastic Kubernetes Service)</h3>
                <p>
                  <strong>What it is:</strong> A managed Kubernetes service that runs the Kubernetes control
                  plane across multiple Availability Zones for high availability. EKS is certified Kubernetes
                  conformant, meaning you can use standard Kubernetes tooling, plugins, and manifests without
                  modification.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> AWS manages the Kubernetes control plane (API server, etcd,
                  scheduler, controller manager) across three Availability Zones. You manage the worker nodes
                  where your application pods run. Worker nodes can be self-managed EC2 instances, managed
                  node groups (AWS handles provisioning and lifecycle), or Fargate profiles (serverless pods).
                  EKS integrates with AWS services through add-ons: AWS Load Balancer Controller for ALB/NLB
                  ingress, Amazon VPC CNI for pod networking with VPC IP addresses, EBS CSI Driver for persistent
                  volumes, and IAM Roles for Service Accounts (IRSA) for fine-grained pod-level IAM permissions.
                </p>
                <p>
                  <strong>Configuration:</strong> Cluster version (EKS supports multiple Kubernetes versions),
                  node groups (instance types, scaling configuration, AMI type), Fargate profiles (namespace
                  and label selectors), add-ons (CoreDNS, kube-proxy, VPC CNI), logging (API server,
                  authenticator, controller manager, scheduler, audit logs to CloudWatch), and encryption
                  (envelope encryption of Kubernetes secrets using KMS).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Choose EKS when your team already has Kubernetes
                  expertise, when you need multi-cloud portability (K8s manifests work across clouds), when you
                  require the rich Kubernetes ecosystem (Helm charts, operators, service meshes like Istio), or
                  when you have complex orchestration needs (StatefulSets, DaemonSets, custom controllers). EKS
                  adds operational complexity compared to ECS, so only choose it when the Kubernetes ecosystem
                  provides concrete value.
                </p>

                {/* Fargate */}
                <h3>AWS Fargate</h3>
                <p>
                  <strong>What it is:</strong> A serverless compute engine for containers that works with both
                  ECS and EKS. Fargate removes the need to provision, configure, or scale clusters of virtual
                  machines to run containers. You define your application containers, and Fargate handles all
                  the underlying infrastructure.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> When you launch a task or pod on Fargate, AWS provisions a
                  dedicated compute environment with the exact CPU and memory you specified. Each Fargate task
                  runs in its own kernel runtime environment, providing strong isolation between tasks. Fargate
                  manages the full lifecycle: pulling container images from ECR, allocating an ENI (Elastic
                  Network Interface) in your VPC, mounting EFS volumes if configured, and running your containers
                  with the specified resource limits. Under the hood, Fargate uses Firecracker microVMs (the
                  same technology powering Lambda).
                </p>
                <p>
                  <strong>Configuration:</strong> Task-level CPU (0.25 to 4 vCPU) and memory (0.5 GB to 30 GB)
                  with specific valid combinations. No EC2 instance management, no AMI updates, no capacity
                  planning. Fargate supports EFS for persistent storage, CloudWatch Logs for logging, and VPC
                  networking. Fargate Spot provides the same 2-minute interruption model as EC2 Spot for
                  fault-tolerant workloads at up to 70% savings.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Fargate is ideal for small-to-medium container
                  workloads where you do not want to manage EC2 instances, teams without deep infrastructure
                  expertise, batch processing jobs, and workloads with variable or unpredictable traffic. The
                  trade-off is higher per-unit cost compared to EC2 (roughly 20-30% more) and less control over
                  the underlying infrastructure. In system design interviews, Fargate is a great default for
                  container workloads unless you have a specific reason to manage EC2 instances.
                </p>

                {/* Elastic Beanstalk */}
                <h3>AWS Elastic Beanstalk</h3>
                <p>
                  <strong>What it is:</strong> A Platform-as-a-Service (PaaS) offering that automates the
                  deployment and scaling of web applications and services. You upload your code, and Beanstalk
                  automatically handles capacity provisioning, load balancing, auto-scaling, and application
                  health monitoring.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟢 Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> Beanstalk provisions and configures standard AWS resources
                  under the hood -- EC2 instances, Elastic Load Balancers, Auto Scaling Groups, and optionally
                  RDS databases. It uses pre-configured platform environments for popular languages and
                  frameworks. You deploy code using the Beanstalk CLI, console, or API, and Beanstalk handles
                  rolling deployments, blue-green deployments, and rollbacks. You retain full access to the
                  underlying resources and can customize them via configuration files (.ebextensions) or
                  platform hooks.
                </p>
                <p>
                  <strong>Configuration:</strong> Supported platforms include Java, .NET, Node.js, PHP, Python,
                  Ruby, Go, and Docker. Environment types: Web Server (for HTTP request handling) or Worker
                  (for background processing from SQS). Deployment policies include All-at-Once, Rolling,
                  Rolling with Additional Batch, and Immutable. You can customize instance types, VPC settings,
                  database configurations, and environment variables.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Beanstalk is primarily used for rapid
                  prototyping, simple web applications, and teams that want PaaS simplicity without leaving
                  AWS. It rarely appears in system design interviews because it abstracts away the very
                  architectural decisions that interviewers want to hear you discuss. If you mention Beanstalk,
                  acknowledge it as a quick deployment option but explain that in a production system at scale,
                  you would likely use ECS/EKS or EC2 with custom infrastructure for finer control.
                </p>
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
                  AWS storage services span three fundamental paradigms: object storage (S3), block storage (EBS),
                  and file storage (EFS). Each serves a distinct access pattern and workload type. Understanding
                  which to use when is critical for system design.
                </p>

                {/* S3 */}
                <h3>Amazon S3 (Simple Storage Service)</h3>
                <p>
                  <strong>What it is:</strong> An object storage service offering virtually unlimited storage
                  capacity with industry-leading durability, availability, and performance. S3 stores data as
                  objects within buckets and is one of the most foundational services in all of AWS -- it was
                  literally the first service launched.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Objects (files up to 5 TB each) are stored in buckets (flat
                  namespaces with globally unique names). S3 provides <strong>11 nines (99.999999999%) of
                  durability</strong> by automatically replicating data across a minimum of three Availability
                  Zones within a region. As of December 2020, S3 provides strong read-after-write consistency
                  for all operations -- PUT new objects and overwrite PUTs are immediately consistent without
                  any performance or availability trade-offs. S3 uses a key-value store model internally, where
                  the key is the object name and the value is the object data plus metadata. Multipart upload
                  enables efficient uploading of large objects (recommended for objects over 100 MB). S3 Transfer
                  Acceleration uses CloudFront edge locations to accelerate uploads over long distances.
                </p>
                <p>
                  <strong>Configuration:</strong> Storage classes provide cost optimization:{' '}
                  <strong>S3 Standard</strong> (frequently accessed data),{' '}
                  <strong>S3 Intelligent-Tiering</strong> (automatic cost optimization for unknown access patterns),{' '}
                  <strong>S3 Standard-IA</strong> (infrequent access, lower storage cost, higher retrieval cost),{' '}
                  <strong>S3 One Zone-IA</strong> (infrequent access, single AZ, 20% cheaper than Standard-IA),{' '}
                  <strong>S3 Glacier Instant Retrieval</strong>,{' '}
                  <strong>S3 Glacier Flexible Retrieval</strong>, and{' '}
                  <strong>S3 Glacier Deep Archive</strong>. Lifecycle policies automate transitions between
                  storage classes. Versioning preserves all versions of objects. Server-side encryption supports
                  SSE-S3, SSE-KMS, and SSE-C. Bucket policies and ACLs control access. Event notifications
                  trigger Lambda, SQS, or SNS on object changes.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> S3 appears in virtually every system design.
                  Use it for static asset storage and delivery (images, videos, CSS, JS via CloudFront), data
                  lake storage (raw and processed data for analytics), backup and disaster recovery, log
                  storage and archival, static website hosting, application artifacts (deployment packages,
                  configuration files), and as an event source triggering Lambda functions. When discussing
                  S3 in interviews, always mention the durability guarantee, storage class optimization, and
                  how it integrates with CloudFront for low-latency delivery.
                </p>

                {/* EBS */}
                <h3>Amazon EBS (Elastic Block Store)</h3>
                <p>
                  <strong>What it is:</strong> High-performance block storage volumes designed for use with
                  EC2 instances. EBS provides persistent, network-attached storage that persists independently
                  from the life of an EC2 instance. Think of EBS as a virtual hard drive that you can attach,
                  detach, and reattach to instances.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> EBS volumes are network-attached block devices that replicate
                  data within a single Availability Zone for durability. Data is accessed at the block level
                  (like a traditional hard drive), making EBS suitable for file systems and databases. EBS
                  volumes can be attached to a single EC2 instance (or multiple instances with io2 Multi-Attach).
                  Snapshots provide point-in-time backups stored in S3, and they are incremental -- only changed
                  blocks are stored. Snapshots can be copied across regions for disaster recovery.
                </p>
                <p>
                  <strong>Configuration:</strong> Volume types optimized for different workloads:{' '}
                  <strong>gp3</strong> (General Purpose SSD, baseline 3,000 IOPS, up to 16,000 IOPS, most
                  cost-effective for most workloads),{' '}
                  <strong>io2 Block Express</strong> (Provisioned IOPS SSD, up to 256,000 IOPS, for
                  latency-sensitive transactional databases),{' '}
                  <strong>st1</strong> (Throughput Optimized HDD, for big data, data warehouses, log processing),{' '}
                  <strong>sc1</strong> (Cold HDD, lowest cost for infrequently accessed data). Volume size
                  ranges from 1 GiB to 64 TiB. Encryption is supported using KMS keys, and all data in transit
                  between EC2 and EBS is encrypted on Nitro-based instances.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> EBS is the default storage choice for EC2-hosted
                  databases (RDS uses EBS under the hood), boot volumes for EC2 instances, and any workload
                  requiring persistent block-level storage. In system design, mention EBS when discussing
                  database storage, specifically the volume type: gp3 for general workloads, io2 for
                  high-performance databases like production OLTP systems. Remember that EBS volumes are
                  AZ-scoped, so cross-AZ access requires snapshots and volume recreation.
                </p>

                {/* EFS */}
                <h3>Amazon EFS (Elastic File System)</h3>
                <p>
                  <strong>What it is:</strong> A fully managed, elastic, shared file system based on NFS (Network
                  File System) protocol. Unlike EBS (which attaches to a single instance), EFS can be mounted
                  simultaneously by thousands of EC2 instances, ECS tasks, and Lambda functions across multiple
                  Availability Zones.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> EFS provides a POSIX-compliant file system accessible via the
                  NFS v4.1 protocol. File system storage automatically grows and shrinks as you add and remove
                  files -- there is no need to provision capacity in advance. Data is stored redundantly across
                  multiple Availability Zones within a region. EFS uses mount targets (ENIs in your VPC subnets)
                  to provide access points for EC2 instances. Access points provide application-specific entry
                  points with POSIX user/group enforcement.
                </p>
                <p>
                  <strong>Configuration:</strong> Performance modes: <strong>General Purpose</strong> (lowest
                  latency, ideal for web serving and CMS) and <strong>Max I/O</strong> (higher aggregate
                  throughput, for highly parallelized workloads like big data). Throughput modes:{' '}
                  <strong>Bursting</strong> (scales with file system size),{' '}
                  <strong>Provisioned</strong> (specified throughput independent of size), and{' '}
                  <strong>Elastic</strong> (automatically scales throughput). Storage classes: Standard and
                  Infrequent Access (IA), with lifecycle management policies to automatically move files between
                  classes based on access patterns.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Use EFS when multiple compute instances need
                  shared file system access: content management systems (WordPress, Drupal), shared configuration
                  files, containerized applications needing shared persistent storage, machine learning training
                  data shared across instances, and web serving environments where application code is shared
                  across a fleet. EFS is more expensive per GB than EBS, so use it only when shared access is
                  genuinely required.
                </p>

                {/* Glacier */}
                <h3>S3 Glacier / Glacier Deep Archive</h3>
                <p>
                  <strong>What it is:</strong> Extremely low-cost archival storage classes within S3, designed
                  for data that is rarely accessed but must be retained for long periods. Glacier provides
                  the cheapest storage in AWS at the cost of slower retrieval times, ranging from minutes
                  to 12 hours.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Data is stored in S3 buckets using Glacier storage classes
                  (since 2021, Glacier is fully integrated into S3). Objects transitioned to Glacier are stored
                  in archives within vaults. The extremely low cost (~$1/TB/month for Deep Archive) is achieved
                  by storing data on magnetic tape-based media with slower access characteristics. Retrieval
                  involves submitting a restore request, waiting for the data to become available, and then
                  downloading it. Vault Lock policies enforce compliance controls like WORM (Write Once Read
                  Many) for regulatory requirements.
                </p>
                <p>
                  <strong>Configuration:</strong> Three Glacier tiers within S3:{' '}
                  <strong>Glacier Instant Retrieval</strong> (millisecond access, ideal for data accessed once
                  per quarter),{' '}
                  <strong>Glacier Flexible Retrieval</strong> (Expedited: 1-5 min, Standard: 3-5 hours, Bulk:
                  5-12 hours), and{' '}
                  <strong>Glacier Deep Archive</strong> (Standard: 12 hours, Bulk: 48 hours, cheapest storage
                  in AWS). S3 Lifecycle policies automate the transition of objects to Glacier tiers based on
                  age. Minimum storage duration charges apply (90 days for Glacier, 180 days for Deep Archive).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Glacier is essential when discussing long-term
                  data retention strategies: compliance and regulatory archives (financial records, healthcare
                  data that must be retained for 7-10 years), backup storage for disaster recovery, media
                  archives (video, audio masters), and scientific data preservation. In interviews, mention
                  Glacier when designing data lifecycle policies: hot data in S3 Standard, warm data in S3-IA,
                  and cold data in Glacier. Always pair with S3 Lifecycle policies for automated tiering.
                </p>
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
                  AWS offers purpose-built databases for virtually every data model: relational, key-value,
                  document, graph, time-series, in-memory, and columnar. The right database choice is often
                  the most impactful decision in a system design interview. AWS advocates for using specialized
                  databases for specific workloads rather than forcing everything into a single general-purpose
                  database.
                </p>

                {/* RDS */}
                <h3>Amazon RDS (Relational Database Service)</h3>
                <p>
                  <strong>What it is:</strong> A managed relational database service that supports six popular
                  database engines: MySQL, PostgreSQL, MariaDB, Oracle, Microsoft SQL Server, and Amazon Aurora.
                  RDS handles routine database tasks like provisioning, patching, backups, recovery, and
                  replication, freeing you to focus on application logic.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> RDS runs database instances on EC2 under the hood, but
                  abstracts away OS access and infrastructure management. Automated backups create daily
                  snapshots and capture transaction logs, enabling point-in-time recovery to any second within
                  the retention period (up to 35 days). Multi-AZ deployments maintain a synchronous standby
                  replica in a different AZ for automatic failover (typically 60-120 seconds). Read replicas
                  use asynchronous replication to offload read traffic -- RDS supports up to 5 read replicas
                  for MySQL/PostgreSQL (Aurora supports up to 15). Storage uses EBS volumes with auto-scaling
                  that automatically increases storage when usage approaches capacity.
                </p>
                <p>
                  <strong>Configuration:</strong> Instance classes range from db.t3.micro (development) to
                  db.r6g.16xlarge (production, 512 GB RAM). Multi-AZ deployment for high availability.
                  Read replicas for read scaling (can be cross-region). Storage types: gp3 (general purpose),
                  io2 (high IOPS for transactional workloads). Encryption at rest (KMS) and in transit (TLS).
                  Parameter groups for database engine tuning. Option groups for engine-specific features.
                  Enhanced monitoring for OS-level metrics.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> RDS is the default choice for any workload
                  requiring ACID transactions, complex joins, and structured data with well-defined schemas.
                  Use it for user account data, order management, financial transactions, inventory systems,
                  and any domain where data integrity is paramount. In interviews, always discuss: Multi-AZ
                  for HA, read replicas for read scaling, and the 5 read replica limit (mention Aurora if
                  you need more). RDS is write-limited to a single primary instance -- if write scaling is
                  needed, discuss sharding strategies or switching to DynamoDB.
                </p>

                {/* DynamoDB */}
                <h3>Amazon DynamoDB</h3>
                <p>
                  <strong>What it is:</strong> A fully managed NoSQL key-value and document database that
                  delivers single-digit millisecond performance at any scale. DynamoDB is serverless -- there
                  are no servers to provision, patch, or manage, and it automatically scales tables to adjust
                  for capacity and maintain performance.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> DynamoDB stores data in tables, and each table requires a
                  primary key: either a partition key alone (hash key) or a composite of partition key + sort
                  key (hash + range). Data is automatically partitioned across multiple storage nodes based on
                  the partition key hash value. Each partition can handle 3,000 RCU (Read Capacity Units) and
                  1,000 WCU (Write Capacity Units). DynamoDB uses B-trees for indexing and stores three replicas
                  across three AZs for durability. Consistent reads are served from the leader replica;
                  eventually consistent reads can be served from any replica (cheaper, 2x throughput). DynamoDB
                  Accelerator (DAX) provides an in-memory cache layer that reduces read latency from milliseconds
                  to microseconds.
                </p>
                <p>
                  <strong>Configuration:</strong> Capacity modes: <strong>On-Demand</strong> (pay-per-request,
                  no capacity planning) or <strong>Provisioned</strong> (specify RCU/WCU, with auto-scaling).
                  Global Secondary Indexes (GSI) allow querying on non-primary-key attributes (separate
                  provisioned throughput). Local Secondary Indexes (LSI) allow alternate sort keys on the same
                  partition key (must be defined at table creation). TTL (Time-to-Live) automatically deletes
                  expired items. DynamoDB Streams capture item-level changes for event-driven processing (powers
                  CDC, materialized views, and replication). Global Tables provide multi-region, multi-active
                  replication for globally distributed applications.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> DynamoDB excels at high-throughput, low-latency
                  key-value access patterns: session stores, user profiles, shopping carts, gaming leaderboards
                  (using sort keys), IoT device data, real-time bidding, and any workload with known access
                  patterns that can be modeled with partition/sort keys. Avoid DynamoDB for workloads requiring
                  complex joins, ad-hoc queries across multiple attributes, or transactions spanning many items.
                  In interviews, always discuss your data model (access patterns drive the key design), mention
                  hot partition risks, and explain GSI usage for secondary access patterns.
                </p>

                {/* Aurora */}
                <h3>Amazon Aurora</h3>
                <p>
                  <strong>What it is:</strong> A cloud-native relational database that is fully compatible with
                  MySQL and PostgreSQL but delivers up to 5x the throughput of standard MySQL and 3x the
                  throughput of standard PostgreSQL. Aurora was built from the ground up for the cloud, with a
                  revolutionary storage architecture that separates compute from storage.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Aurora's key innovation is its distributed storage layer. Data
                  is stored in a shared, fault-tolerant, self-healing storage volume that automatically grows
                  up to 128 TB. The storage layer maintains <strong>6 copies of your data across 3 Availability
                  Zones</strong>, using a quorum-based protocol: writes require 4/6 acknowledgments, reads
                  require 3/6. This design tolerates the loss of an entire AZ (2 copies) without affecting write
                  availability, and the loss of 2 AZs without affecting read availability. Only redo log records
                  (not full pages) are shipped to the storage layer, reducing network I/O by 46x compared to
                  MySQL. Read replicas share the same underlying storage, so replica lag is typically under 20ms
                  (vs. seconds for traditional MySQL replication).
                </p>
                <p>
                  <strong>Configuration:</strong> Instance types match RDS offerings (db.r6g, db.r5, etc.).
                  Up to <strong>15 read replicas</strong> with automatic failover priority. Aurora Serverless v2
                  automatically scales compute capacity in fine-grained increments based on demand (from 0.5 to
                  128 ACUs). Aurora Global Database replicates data across up to 5 regions with less than 1
                  second lag, enabling cross-region disaster recovery and low-latency global reads. Backtrack
                  allows rewinding the database to a specific point in time without restoring from a backup.
                  Parallel Query offloads analytical queries to the storage layer.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Choose Aurora over standard RDS when you need
                  higher performance, more read replicas (15 vs 5), faster failover (under 30 seconds vs 60-120
                  seconds), or automatic storage scaling. Aurora is ideal for production relational workloads
                  at scale: e-commerce platforms, SaaS applications, content management systems, and any
                  workload that benefits from MySQL/PostgreSQL compatibility with cloud-native performance.
                  In interviews, explaining Aurora's 6-copy quorum architecture demonstrates deep technical
                  knowledge.
                </p>

                {/* ElastiCache */}
                <h3>Amazon ElastiCache</h3>
                <p>
                  <strong>What it is:</strong> A fully managed in-memory caching service that supports two
                  popular open-source engines: Redis and Memcached. ElastiCache delivers microsecond read
                  latency and is used to accelerate applications by caching frequently accessed data that would
                  otherwise require expensive database queries.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> ElastiCache provisions and manages clusters of in-memory cache
                  nodes. For <strong>Redis</strong>: supports cluster mode (sharding data across up to 500 shards
                  with up to 5 replicas per shard), replication for HA, automatic failover, backup/restore,
                  encryption, and rich data structures (strings, hashes, lists, sets, sorted sets, streams,
                  HyperLogLog). For <strong>Memcached</strong>: supports simple key-value caching with
                  multi-threaded architecture and auto-discovery, but no persistence or replication. Redis
                  Cluster mode uses hash slots (16,384 slots distributed across shards) for consistent hashing.
                </p>
                <p>
                  <strong>Configuration:</strong> Node types range from cache.t3.micro to cache.r6g.16xlarge.
                  Redis cluster mode: disabled (single shard with up to 5 replicas) or enabled (multiple shards
                  for horizontal scaling). Encryption at rest and in transit. AUTH token for Redis authentication.
                  Automatic backups (Redis only) with configurable retention. Parameter groups for engine tuning
                  (maxmemory-policy, eviction strategies). Subnet groups for VPC placement.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> ElastiCache (Redis) appears in almost every
                  system design interview as a caching layer. Common patterns: database query caching (reduce
                  RDS/DynamoDB load), session store (stateless application servers), real-time leaderboards
                  (Redis sorted sets), rate limiting (Redis counters with TTL), pub/sub messaging (Redis
                  Pub/Sub or Streams), and distributed locking (Redis SET NX). When discussing caching in
                  interviews, always mention cache invalidation strategy (TTL, write-through, cache-aside),
                  eviction policy (LRU, LFU), and the thundering herd problem.
                </p>

                {/* Redshift */}
                <h3>Amazon Redshift</h3>
                <p>
                  <strong>What it is:</strong> A fully managed, petabyte-scale cloud data warehouse that uses
                  columnar storage and massively parallel processing (MPP) to deliver fast query performance
                  on large datasets. Redshift is optimized for Online Analytical Processing (OLAP) workloads
                  and complex analytical queries.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> A Redshift cluster consists of a <strong>leader node</strong>{' '}
                  (receives queries, develops execution plans, coordinates compute nodes) and one or more{' '}
                  <strong>compute nodes</strong> (store data and execute queries in parallel). Data is stored in
                  columnar format, which dramatically improves compression ratios and query performance for
                  analytical workloads that scan specific columns. Zone maps store min/max values per block,
                  allowing the query engine to skip irrelevant data blocks. Redshift Spectrum extends queries
                  to data in S3 without loading it into the cluster. Concurrency Scaling automatically adds
                  transient clusters to handle query spikes.
                </p>
                <p>
                  <strong>Configuration:</strong> Node types: <strong>RA3</strong> (managed storage, compute
                  and storage scale independently, recommended for most use cases) and <strong>DC2</strong>{' '}
                  (dense compute, local SSD storage for datasets under 1TB). Distribution styles: KEY, EVEN,
                  ALL, AUTO. Sort keys: COMPOUND or INTERLEAVED. Workload Management (WLM) queues for query
                  prioritization. Data sharing allows sharing live data across Redshift clusters without copying.
                  Materialized views for precomputed query results.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Redshift is the go-to choice when designing
                  analytics pipelines, BI dashboards, data warehousing solutions, and any workload involving
                  complex aggregations over large datasets. In system design interviews, mention Redshift when
                  the problem involves offline analytics, reporting, or data warehousing -- not for real-time
                  transactional workloads (use RDS/Aurora for OLTP). Common architecture: operational data in
                  RDS/DynamoDB, ETL pipeline via Glue/Lambda, analytical queries in Redshift, dashboards via
                  QuickSight.
                </p>

                {/* DocumentDB */}
                <h3>Amazon DocumentDB</h3>
                <p>
                  <strong>What it is:</strong> A fully managed document database service that is MongoDB-compatible,
                  designed for JSON-based data models. DocumentDB implements the Apache 2.0 open-source MongoDB
                  3.6 and 4.0 APIs, allowing you to use existing MongoDB drivers, tools, and application code
                  with minimal changes.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> DocumentDB uses an architecture similar to Aurora: compute is
                  separated from a distributed, fault-tolerant, self-healing storage layer that replicates six
                  copies of data across three Availability Zones. The storage volume automatically grows in 10
                  GB increments up to 128 TB. DocumentDB supports up to 15 read replicas with automatic failover
                  (promotion typically takes under 30 seconds). Indexing supports single-field, compound,
                  multi-key, text, and geospatial indexes. Change streams capture real-time data modifications
                  for event-driven architectures.
                </p>
                <p>
                  <strong>Configuration:</strong> Instance classes from db.t3.medium to db.r6g.16xlarge. Cluster
                  volumes with automatic storage scaling. Up to 15 read replicas. Encryption at rest (KMS) and
                  in transit (TLS). Automated backups with continuous backup to S3. Cluster parameter groups for
                  engine configuration. VPC-only deployment for network isolation.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> DocumentDB is the right choice when you have a
                  MongoDB workload you want to run on AWS with managed infrastructure, or when your data model
                  is document-oriented (JSON) with flexible schemas -- user profiles with varying attributes,
                  product catalogs with different category structures, content management systems. In interviews,
                  choose DocumentDB over MongoDB Atlas when the rest of your stack is on AWS and you want deeper
                  integration with VPC, IAM, and CloudWatch.
                </p>

                {/* Neptune */}
                <h3>Amazon Neptune</h3>
                <p>
                  <strong>What it is:</strong> A fast, fully managed graph database service optimized for storing
                  billions of relationships and querying graphs with millisecond latency. Neptune supports two
                  popular graph query languages: Apache TinkerPop Gremlin (property graph) and W3C SPARQL (RDF
                  graph).
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟢 Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> Neptune uses a purpose-built, high-performance graph engine
                  optimized for storing billions of relationships and querying graphs with millisecond latency.
                  Like Aurora and DocumentDB, Neptune uses a distributed, fault-tolerant storage layer with 6
                  copies across 3 AZs. The engine is optimized for graph traversals -- following relationships
                  is a constant-time operation regardless of total graph size, unlike relational joins which
                  degrade with table size. Neptune supports ACID transactions for data consistency.
                </p>
                <p>
                  <strong>Configuration:</strong> Instance types from db.t3.medium to db.r6g.16xlarge. Up to
                  15 read replicas. Automated backups and point-in-time recovery. Neptune Streams for
                  change data capture. Neptune ML for graph neural network predictions directly in graph
                  queries. Bulk loading from S3 for initial data ingestion.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Neptune is the right choice when the problem
                  involves highly connected data: social networks (friend-of-friend queries, mutual connections),
                  knowledge graphs (semantic search, entity relationships), fraud detection (detecting rings of
                  suspicious accounts), recommendation engines (collaborative filtering via graph traversal),
                  and network topology mapping. In interviews, mention Neptune when the access pattern involves
                  traversing relationships multiple hops deep -- this is where graph databases vastly outperform
                  relational joins.
                </p>

                {/* Timestream */}
                <h3>Amazon Timestream</h3>
                <p>
                  <strong>What it is:</strong> A fast, scalable, fully managed time-series database purpose-built
                  for collecting, storing, and analyzing time-series data such as IoT sensor readings, application
                  metrics, and operational telemetry. Timestream is serverless and automatically scales to handle
                  trillions of events per day.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟢 Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> Timestream uses a dual-tier storage architecture:{' '}
                  <strong>memory store</strong> for recent, frequently accessed data (optimized for fast
                  point-in-time queries) and <strong>magnetic store</strong> for historical data (optimized for
                  fast analytical queries at lower cost). Data is automatically moved from memory to magnetic
                  store based on retention policies. The query engine uses adaptive query processing that
                  automatically selects the optimal access method. Built-in time-series functions include
                  interpolation, smoothing, and approximation for gap-filling and data analysis.
                </p>
                <p>
                  <strong>Configuration:</strong> Memory store retention (1 hour to 2 years). Magnetic store
                  retention (1 day to 200 years). No capacity planning needed (serverless). Tables with
                  dimensions (metadata attributes) and measures (time-varying values). Multi-measure records
                  for efficient storage of correlated measurements. Scheduled queries for precomputing
                  aggregations.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Timestream is specialized for time-series
                  workloads: IoT device telemetry (sensor data, GPS tracking), DevOps monitoring (application
                  metrics, infrastructure health), industrial equipment monitoring, and financial tick data. In
                  interviews, use Timestream when the problem involves time-stamped data with high write
                  throughput and time-range queries. For general monitoring, consider whether CloudWatch metrics
                  are sufficient before introducing Timestream.
                </p>

                {/* MemoryDB */}
                <h3>Amazon MemoryDB for Redis</h3>
                <p>
                  <strong>What it is:</strong> A durable, Redis-compatible, in-memory database that delivers
                  ultra-fast performance with Multi-AZ durability. Unlike ElastiCache (which is a cache that can
                  lose data), MemoryDB is a full-fledged database that uses a distributed transaction log to
                  durably store every write across multiple AZs.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> MemoryDB stores data in-memory for microsecond read latency
                  and single-digit millisecond write latency, while durably storing every write in a
                  Multi-AZ transaction log. This means data survives node failures, process crashes, and even
                  full AZ outages without data loss. Under the hood, MemoryDB maintains an in-memory primary
                  with synchronous replication to a distributed, durable transaction log before acknowledging
                  writes. Read replicas serve reads from their in-memory copy. The entire Redis API is supported,
                  including data structures, Lua scripting, pub/sub, and streams.
                </p>
                <p>
                  <strong>Configuration:</strong> Node types from db.t4g.small to db.r7g.16xlarge. Shards for
                  horizontal partitioning (up to 500 shards). Replicas per shard (up to 5) for read scaling and
                  HA. TLS encryption in transit. At-rest encryption with KMS. ACL-based authentication.
                  Snapshot and restore for backup.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> MemoryDB is the right choice when you need
                  Redis performance with database-level durability -- eliminating the need for a separate cache
                  and database. Use cases include session stores (where losing session data is unacceptable),
                  real-time leaderboards that must survive failures, financial ledgers requiring microsecond
                  access, and any scenario where you currently use ElastiCache + RDS and want to simplify to
                  a single durable in-memory store. In interviews, mentioning MemoryDB as an alternative to the
                  ElastiCache + RDS pattern demonstrates awareness of newer AWS offerings.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ NETWORKING & CONTENT DELIVERY ============ */}
          <section id="networking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Networking & Content Delivery
                </h2>
                <p>
                  Networking is the invisible backbone of every cloud architecture. AWS networking services
                  control how traffic flows between your services, to your users, and across the global
                  internet. Mastering VPC, load balancers, and CDN configurations is non-negotiable for
                  system design interviews.
                </p>

                {/* VPC */}
                <h3>Amazon VPC (Virtual Private Cloud)</h3>
                <p>
                  <strong>What it is:</strong> A logically isolated virtual network that you define within AWS.
                  VPC gives you complete control over your virtual networking environment: IP address ranges,
                  subnets, route tables, and network gateways. Every AWS resource that requires network
                  connectivity runs inside a VPC.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> A VPC spans all Availability Zones in a region. You subdivide
                  it into <strong>subnets</strong>, each residing in a single AZ.{' '}
                  <strong>Public subnets</strong> have a route to an Internet Gateway (IGW) for internet-facing
                  resources. <strong>Private subnets</strong> route outbound traffic through a NAT Gateway (for
                  internet access without inbound exposure). <strong>Route tables</strong> control traffic routing
                  between subnets and to/from the internet. <strong>Security groups</strong> act as stateful
                  firewalls at the instance level (allow rules only). <strong>Network ACLs</strong> act as
                  stateless firewalls at the subnet level (allow and deny rules). VPC Peering connects two VPCs
                  for private traffic. VPC Endpoints provide private connectivity to AWS services (S3, DynamoDB,
                  etc.) without traversing the internet. Transit Gateway provides a hub-and-spoke model for
                  connecting hundreds of VPCs and on-premises networks.
                </p>
                <p>
                  <strong>Configuration:</strong> CIDR blocks (/16 to /28 for subnets). Security groups (inbound
                  and outbound rules by protocol, port, and source). NACLs (numbered rules evaluated in order).
                  Internet Gateway for public internet access. NAT Gateway for private subnet outbound access.
                  VPC Flow Logs for network traffic monitoring (to CloudWatch Logs or S3). VPC Endpoints:
                  Gateway endpoints (S3, DynamoDB -- free) and Interface endpoints (most other services -- per
                  hour + per GB charge). DNS resolution and DNS hostnames settings.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Every AWS architecture diagram should show a
                  VPC. The standard pattern is: public subnets (ALB, NAT Gateway, bastion hosts), private
                  subnets (application servers, databases), and isolated subnets (no internet access, for
                  sensitive data). In interviews, demonstrating proper network segmentation -- placing databases
                  in private subnets, using security groups for least-privilege access, and using VPC endpoints
                  to keep S3 traffic off the public internet -- shows security awareness.
                </p>

                {/* CloudFront */}
                <h3>Amazon CloudFront</h3>
                <p>
                  <strong>What it is:</strong> A global Content Delivery Network (CDN) with over 450 edge
                  locations (Points of Presence) across 90+ cities in 48 countries. CloudFront caches and
                  delivers content from the edge location closest to the user, dramatically reducing latency
                  for both static and dynamic content.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> CloudFront distributions map one or more origins (S3 buckets,
                  ALB, EC2 instances, or any HTTP server) to edge locations worldwide. When a user requests
                  content, DNS routes the request to the nearest edge location. If the content is cached
                  (cache hit), CloudFront serves it directly. If not (cache miss), CloudFront fetches it from
                  a Regional Edge Cache (larger mid-tier cache) or the origin, caches it, and serves it. Cache
                  behaviors define how different URL patterns are handled (TTL, query string forwarding, headers,
                  cookies). TLS termination happens at the edge, and connections to the origin use keep-alive
                  for reduced latency. Lambda@Edge and CloudFront Functions allow running code at the edge for
                  request/response manipulation, A/B testing, URL rewrites, and authentication.
                </p>
                <p>
                  <strong>Configuration:</strong> Origins and origin groups (with failover). Cache behaviors
                  (path patterns, TTL, allowed HTTP methods, compression). Cache policies and origin request
                  policies (which headers/cookies/query strings to forward). SSL/TLS certificates (ACM
                  integration). Price class (all edge locations, or restricted to cheaper regions). Geo
                  restrictions (whitelist/blacklist countries). Signed URLs and signed cookies for private
                  content. Real-time logging to Kinesis Data Streams. AWS WAF integration for security.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> CloudFront should be mentioned in any design
                  involving content delivery to end users: static website hosting (S3 + CloudFront), image and
                  video delivery, API acceleration (caching API responses at the edge), live and on-demand video
                  streaming (HLS/DASH), and DDoS protection (CloudFront absorbs layer 3/4 attacks automatically).
                  In interviews, always pair S3 with CloudFront for static assets, and discuss cache invalidation
                  strategies for dynamic content.
                </p>

                {/* Route 53 */}
                <h3>Amazon Route 53</h3>
                <p>
                  <strong>What it is:</strong> A highly available and scalable Domain Name System (DNS) web
                  service that translates human-readable domain names into IP addresses. Route 53 also provides
                  domain registration, DNS routing, and health checking capabilities.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Route 53 uses a global network of DNS servers using Anycast
                  routing, meaning DNS queries are automatically routed to the nearest DNS server for lowest
                  latency. Route 53 provides 100% availability SLA. Health checks monitor the health of your
                  resources (endpoints, CloudWatch alarms) and can automatically route traffic away from
                  unhealthy endpoints. Route 53 supports DNSSEC for DNS response authentication. Alias records
                  are a Route 53 extension that maps domain names to AWS resources (ALB, CloudFront, S3, etc.)
                  without the overhead of CNAME resolution.
                </p>
                <p>
                  <strong>Configuration:</strong> Routing policies provide sophisticated traffic management:{' '}
                  <strong>Simple</strong> (single resource),{' '}
                  <strong>Weighted</strong> (distribute traffic by percentage -- ideal for canary deployments),{' '}
                  <strong>Latency-based</strong> (route to the lowest-latency region),{' '}
                  <strong>Failover</strong> (active-passive with health checks),{' '}
                  <strong>Geolocation</strong> (route based on user's geographic location),{' '}
                  <strong>Geoproximity</strong> (route based on proximity with bias),{' '}
                  <strong>Multivalue Answer</strong> (return multiple healthy IPs). TTL values control how long
                  DNS resolvers cache responses.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Route 53 appears whenever you need domain
                  management and traffic routing. Key patterns: latency-based routing for multi-region
                  deployments, failover routing for disaster recovery (active-passive), weighted routing for
                  blue-green and canary deployments, and geolocation routing for compliance (e.g., keeping EU
                  traffic in EU regions). In interviews, Route 53 is the entry point of your architecture --
                  the first service traffic hits before reaching CloudFront or your load balancer.
                </p>

                {/* API Gateway */}
                <h3>Amazon API Gateway</h3>
                <p>
                  <strong>What it is:</strong> A fully managed service for creating, publishing, maintaining,
                  monitoring, and securing APIs at any scale. API Gateway handles all the tasks involved in
                  accepting and processing up to hundreds of thousands of concurrent API calls, including
                  traffic management, authorization, monitoring, and API version management.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> API Gateway provides three API types: <strong>REST APIs</strong>{' '}
                  (full feature set with API keys, request validation, WAF integration, caching, and canary
                  deployments), <strong>HTTP APIs</strong> (simpler and cheaper, designed for proxying to Lambda
                  and HTTP backends), and <strong>WebSocket APIs</strong> (for real-time, two-way communication).
                  Incoming requests are matched against resources and methods, passed through authorizers
                  (Cognito, Lambda, IAM), transformed via mapping templates, and forwarded to backend
                  integrations (Lambda, HTTP endpoints, AWS services). Response caching at the API level reduces
                  backend load. Usage plans and API keys provide per-client throttling and quota management.
                </p>
                <p>
                  <strong>Configuration:</strong> REST API vs HTTP API (HTTP API is 70% cheaper but fewer
                  features). Authorizers: <strong>Cognito User Pool</strong> (JWT validation),{' '}
                  <strong>Lambda authorizer</strong> (custom auth logic, token or request-based),{' '}
                  <strong>IAM</strong> (SigV4 signing). Throttling: account-level (10,000 RPS default) and
                  per-method throttling. Caching: 0.5GB to 237GB, configurable TTL. Stages for environment
                  management (dev, staging, prod). Custom domain names with ACM certificates. Request/response
                  transformation via VTL mapping templates.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> API Gateway is the standard front door for
                  serverless architectures (API Gateway + Lambda). Use it for REST/HTTP API exposure, rate
                  limiting and throttling, authentication and authorization at the API layer, request/response
                  transformation, and API versioning. In interviews, pair API Gateway with Lambda for serverless
                  APIs, or with ALB for container-based microservices. Mention the 29-second integration timeout
                  limit for REST APIs (not suitable for long-running operations -- use async patterns with SQS
                  instead).
                </p>

                {/* ELB */}
                <h3>Elastic Load Balancing (ALB / NLB / CLB)</h3>
                <p>
                  <strong>What it is:</strong> AWS provides three types of load balancers: Application Load
                  Balancer (ALB) for HTTP/HTTPS traffic at Layer 7, Network Load Balancer (NLB) for TCP/UDP/TLS
                  traffic at Layer 4, and Classic Load Balancer (CLB) as a legacy option. ALB and NLB are the
                  two you need to know for system design.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> <strong>ALB</strong> operates at Layer 7 (HTTP/HTTPS) and
                  provides advanced request routing: path-based routing (/api/* to one target group, /web/* to
                  another), host-based routing (api.example.com vs www.example.com), HTTP header and query
                  string routing, and weighted target groups for canary deployments. ALB supports WebSocket
                  connections, HTTP/2, gRPC, and native integration with WAF and Cognito.{' '}
                  <strong>NLB</strong> operates at Layer 4 (TCP/UDP/TLS) and provides ultra-low latency (under
                  100 microseconds) by passing through TCP connections directly to targets. NLB supports static
                  IP addresses (one per AZ), PrivateLink integration, and can handle millions of requests per
                  second. NLB preserves the client source IP address by default.
                </p>
                <p>
                  <strong>Configuration:</strong> Target groups (instances, IP addresses, Lambda functions for
                  ALB). Health checks (protocol, path, interval, thresholds). Listener rules (conditions and
                  actions). Cross-zone load balancing (distributes traffic evenly across all registered targets
                  in all AZs). Sticky sessions (ALB: application cookie or duration-based). TLS termination
                  (at the load balancer or pass-through for NLB). Access logs to S3. Connection draining
                  (deregistration delay).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> ALB is the default choice for HTTP/HTTPS
                  workloads: web applications, REST APIs, microservices with path-based routing, and gRPC
                  services. NLB is the choice for TCP-level workloads: real-time gaming, IoT, VoIP, financial
                  trading systems requiring ultra-low latency, and any protocol that is not HTTP. In interviews,
                  always specify which load balancer type and explain why. A common pattern: CloudFront → ALB →
                  ECS/EC2 for web traffic, and NLB → ECS/EC2 for internal gRPC service-to-service communication.
                </p>

                {/* Direct Connect */}
                <h3>AWS Direct Connect</h3>
                <p>
                  <strong>What it is:</strong> A dedicated, private network connection from your on-premises
                  data center to AWS, bypassing the public internet entirely. Direct Connect provides consistent
                  network performance, reduced bandwidth costs, and a more secure connection compared to
                  VPN-over-internet.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#27ae60', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟢 Low</span>
                </div>
                <p>
                  <strong>How it works:</strong> You establish a physical cross-connect at an AWS Direct Connect
                  location (co-location facility). The connection uses 802.1Q VLANs to partition the physical
                  connection into multiple virtual interfaces: <strong>Private VIF</strong> (access VPC resources
                  via private IP), <strong>Public VIF</strong> (access all AWS public services), and{' '}
                  <strong>Transit VIF</strong> (access VPCs through Transit Gateway). Connection speeds are 1
                  Gbps, 10 Gbps, or 100 Gbps for dedicated connections. Hosted connections through AWS Partners
                  offer speeds from 50 Mbps to 10 Gbps. Link Aggregation Groups (LAGs) bundle multiple
                  connections for increased bandwidth and redundancy.
                </p>
                <p>
                  <strong>Configuration:</strong> Dedicated connections (1/10/100 Gbps -- physical port at
                  Direct Connect location) vs hosted connections (partner-provisioned, 50 Mbps to 10 Gbps).
                  Virtual interfaces (Private, Public, Transit). BGP peering for route advertisement. MACsec
                  encryption for physical layer security on 10 Gbps and 100 Gbps connections. Resiliency models:
                  single connection (no redundancy), high resiliency (connections at two locations), maximum
                  resiliency (two connections per location at two locations).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Direct Connect appears in hybrid cloud
                  architectures, large-scale data migration (AWS Snow Family + Direct Connect), compliance
                  scenarios requiring private connectivity (healthcare, finance), and workloads with high
                  bandwidth requirements between on-premises and AWS. In interviews, mention Direct Connect
                  when designing hybrid architectures or when the problem involves migrating from on-premises
                  to AWS with a need for consistent, private network connectivity.
                </p>

                {/* Global Accelerator */}
                <h3>AWS Global Accelerator</h3>
                <p>
                  <strong>What it is:</strong> A networking service that uses the AWS global backbone network to
                  route traffic to optimal endpoints, providing static Anycast IP addresses as a fixed entry
                  point to your application. Global Accelerator improves availability and performance for
                  global applications by up to 60%.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Global Accelerator provides two static Anycast IP addresses that
                  are advertised from multiple AWS edge locations. User traffic enters the AWS global network at
                  the edge location closest to the user and traverses the AWS backbone (rather than the
                  congestion-prone public internet) to reach your application endpoint. Health checks
                  continuously monitor endpoint health, and traffic is automatically rerouted to healthy
                  endpoints in other regions within seconds. Unlike CloudFront (which caches content), Global
                  Accelerator optimizes the network path for non-cacheable content.
                </p>
                <p>
                  <strong>Configuration:</strong> Accelerators with two static IPs. Listeners (TCP, UDP -- port
                  and protocol). Endpoint groups (one per region, with traffic dials for percentage-based
                  traffic shifting). Endpoints (ALB, NLB, EC2 instances, Elastic IPs). Client affinity (NONE
                  or SOURCE_IP for sticky sessions). Health check configuration per endpoint group. Custom
                  routing accelerators for mapping users to specific endpoints.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Global Accelerator is ideal for global
                  applications requiring consistent, low-latency performance: multi-region active-active
                  architectures, gaming (low-latency global player connectivity), VoIP and real-time
                  applications, and multi-region failover (faster than DNS-based failover with Route 53 because
                  it does not rely on DNS TTL expiry). In interviews, distinguish between CloudFront (caching
                  at the edge) and Global Accelerator (network path optimization without caching). Use both
                  together: CloudFront for static/cacheable content, Global Accelerator for dynamic/non-cacheable
                  traffic.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MESSAGING & STREAMING ============ */}
          <section id="messaging">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📨</span>
                  Messaging & Streaming
                </h2>
                <p>
                  Messaging and streaming services are the glue that holds distributed systems together. They
                  decouple producers from consumers, buffer traffic spikes, enable event-driven architectures,
                  and provide the asynchronous communication backbone for microservices. Understanding the
                  differences between queues (SQS), pub/sub (SNS), event buses (EventBridge), and streams
                  (Kinesis/MSK) is critical.
                </p>

                {/* SQS */}
                <h3>Amazon SQS (Simple Queue Service)</h3>
                <p>
                  <strong>What it is:</strong> A fully managed message queuing service that enables you to
                  decouple and scale microservices, distributed systems, and serverless applications. SQS
                  eliminates the complexity of managing and operating message-oriented middleware. It was one of
                  the first AWS services, launched alongside S3 and EC2 in 2006.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> SQS offers two queue types: <strong>Standard queues</strong>{' '}
                  provide unlimited throughput with at-least-once delivery and best-effort ordering (messages
                  may be delivered more than once and out of order). <strong>FIFO queues</strong> provide
                  exactly-once processing and strict ordering within message groups, with a throughput of 300
                  messages/second (or 3,000 with batching and high throughput mode). Messages are stored
                  redundantly across multiple AZs. A consumer receives a message, it becomes invisible for the{' '}
                  <strong>visibility timeout</strong> period (default 30 seconds), and the consumer must delete
                  the message after processing. If the consumer fails, the message reappears in the queue.
                  Dead Letter Queues (DLQ) capture messages that fail processing after a configurable number
                  of receive attempts.
                </p>
                <p>
                  <strong>Configuration:</strong> Queue type (Standard vs FIFO). Message retention period (1
                  minute to 14 days, default 4 days). Visibility timeout (0 seconds to 12 hours). Maximum
                  message size (256 KB, use S3 for larger payloads via Extended Client Library). Long polling
                  (reduces empty responses and cost by waiting up to 20 seconds for messages). DLQ with
                  maxReceiveCount threshold. Encryption (SSE-SQS or SSE-KMS). Access policies for cross-account
                  access. Delay queues (postpone delivery of new messages, 0-15 minutes).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> SQS is the default choice for decoupling
                  microservices and buffering writes. Common patterns: work queue (producer creates tasks,
                  consumers process them), write buffering (queue writes during traffic spikes, process at
                  a sustainable rate), fan-out when combined with SNS (SNS topic → multiple SQS queues), and
                  request smoothing. In interviews, always discuss: Standard vs FIFO trade-offs, idempotent
                  consumers (for at-least-once delivery), visibility timeout tuning, and DLQ configuration for
                  poison message handling.
                </p>

                {/* SNS */}
                <h3>Amazon SNS (Simple Notification Service)</h3>
                <p>
                  <strong>What it is:</strong> A fully managed pub/sub (publish/subscribe) messaging service
                  that enables you to decouple microservices, distributed systems, and event-driven
                  serverless applications. SNS delivers messages from publishers to multiple subscribers
                  simultaneously.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Messages are published to <strong>topics</strong>. Subscribers
                  to the topic receive the message through their chosen protocol. Supported subscription
                  protocols include SQS queues, Lambda functions, HTTP/HTTPS endpoints, email, SMS, and mobile
                  push notifications (APNS, FCM). The <strong>fan-out pattern</strong> is the most important:
                  a single message published to an SNS topic can be delivered to thousands of SQS queues
                  simultaneously. FIFO topics maintain strict ordering and provide exactly-once delivery to
                  FIFO SQS queue subscribers. Message filtering allows subscribers to receive only a subset of
                  messages based on filter policies applied to message attributes, reducing unnecessary
                  processing.
                </p>
                <p>
                  <strong>Configuration:</strong> Standard topics (high throughput, at-least-once delivery) vs
                  FIFO topics (ordered, exactly-once delivery). Message filtering policies (attribute-based
                  filtering per subscription). Delivery retry policies (configurable for HTTP/S endpoints).
                  Dead-letter queues for failed deliveries. Encryption with KMS. Cross-region delivery.
                  Message size up to 256 KB. Large message support via Extended Client Library (S3 for payload).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> SNS is the answer whenever you need one-to-many
                  messaging. The canonical pattern is <strong>SNS + SQS fan-out</strong>: an order is placed
                  (published to SNS topic), and it simultaneously triggers inventory update (SQS queue 1),
                  email notification (SQS queue 2), analytics pipeline (SQS queue 3), and fraud detection
                  (Lambda subscription). In interviews, use SNS when a single event needs to trigger multiple
                  independent actions. Compare with EventBridge for more complex event routing, and with
                  Kinesis for ordered stream processing.
                </p>

                {/* EventBridge */}
                <h3>Amazon EventBridge</h3>
                <p>
                  <strong>What it is:</strong> A serverless event bus service that connects application data
                  from your own apps, SaaS applications, and AWS services. EventBridge is the successor to
                  CloudWatch Events and provides a more powerful, flexible event routing mechanism with schema
                  discovery and registry.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> Events from various sources flow into an <strong>event bus</strong>.{' '}
                  <strong>Rules</strong> evaluate incoming events against <strong>event patterns</strong>{' '}
                  (JSON-based matching on event structure and content) and route matching events to one or more{' '}
                  <strong>targets</strong> (Lambda, SQS, SNS, Step Functions, Kinesis, ECS tasks, API Gateway,
                  and 20+ other targets). The default event bus receives events from AWS services automatically.
                  Custom event buses receive events from your applications. Partner event buses receive events
                  from SaaS providers (Zendesk, Datadog, Auth0, etc.). The Schema Registry automatically
                  discovers and stores event schemas, generating code bindings for your applications. Event
                  Archive and Replay allows you to store events and replay them for debugging or reprocessing.
                </p>
                <p>
                  <strong>Configuration:</strong> Event buses (default, custom, partner). Rules with event
                  patterns (content-based filtering on any JSON field). Targets (up to 5 targets per rule).
                  Input transformation (reshape events before delivery). Archive policies (retention period,
                  event pattern filter). Scheduler (cron and rate-based scheduling for one-time or recurring
                  events). API destinations for HTTP endpoints with OAuth support. Cross-account and cross-region
                  event delivery.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> EventBridge excels in event-driven architectures
                  where you need sophisticated content-based routing. Use it for orchestrating workflows across
                  microservices, SaaS integration (reacting to events from third-party services), audit logging
                  (capturing all state changes), scheduled tasks (replacing CloudWatch Events cron), and
                  decoupled microservices with schema-validated events. In interviews, choose EventBridge over
                  SNS when you need content-based filtering, schema validation, event archive/replay, or SaaS
                  integration. Choose SNS when you need simple fan-out with maximum throughput.
                </p>

                {/* Kinesis */}
                <h3>Amazon Kinesis</h3>
                <p>
                  <strong>What it is:</strong> A platform for real-time data streaming that makes it easy to
                  collect, process, and analyze streaming data at any scale. Kinesis consists of four services:{' '}
                  <strong>Data Streams</strong> (core streaming), <strong>Data Firehose</strong> (delivery to
                  destinations), <strong>Data Analytics</strong> (SQL on streams), and <strong>Video Streams</strong>{' '}
                  (real-time video processing).
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> <strong>Kinesis Data Streams</strong> is a massively scalable,
                  real-time data streaming service. Data is organized into <strong>shards</strong> -- each shard
                  provides 1 MB/s write and 2 MB/s read capacity. Producers send records with a{' '}
                  <strong>partition key</strong> that determines which shard receives the record (via MD5
                  hashing). Data is retained for 24 hours by default (configurable up to 365 days). Consumers
                  read records using the Kinesis Client Library (KCL) or Lambda. <strong>Enhanced fan-out</strong>{' '}
                  provides dedicated 2 MB/s read throughput per consumer per shard (vs. shared 2 MB/s in
                  standard mode). <strong>Kinesis Data Firehose</strong> automatically loads streaming data into
                  S3, Redshift, OpenSearch, Splunk, or HTTP endpoints with optional transformation via Lambda.
                </p>
                <p>
                  <strong>Configuration:</strong> Data Streams: shard count (manual scaling or on-demand mode
                  that auto-scales), retention period (24 hours to 365 days), encryption (KMS). Firehose:
                  buffer size (1-128 MB) and buffer interval (60-900 seconds), data transformation (Lambda),
                  compression (GZIP, Snappy), format conversion (Parquet, ORC). Analytics: SQL queries on
                  streaming data, reference data for enrichment. On-demand mode eliminates shard management
                  with automatic scaling.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Kinesis is the choice for real-time data
                  ingestion and processing: clickstream analytics, real-time dashboards, log and event
                  aggregation, IoT telemetry, real-time anomaly detection, and live leaderboards. Use Kinesis
                  Data Streams when you need ordered records, multiple consumers, and replay capability.
                  Use Firehose when you need simple delivery to a destination (S3, Redshift) without custom
                  consumer code. In interviews, compare with SQS: Kinesis preserves ordering, supports multiple
                  consumers reading the same data, and allows replay -- SQS provides simpler per-message
                  processing with automatic scaling.
                </p>

                {/* MSK */}
                <h3>Amazon MSK (Managed Streaming for Apache Kafka)</h3>
                <p>
                  <strong>What it is:</strong> A fully managed service for Apache Kafka that makes it easy to
                  build and run applications that use Kafka to process streaming data. MSK manages the Kafka
                  brokers and Apache ZooKeeper nodes, handling provisioning, configuration, patching, and
                  monitoring.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> MSK runs fully managed Apache Kafka clusters. Kafka brokers
                  store messages in topics partitioned across brokers for parallel processing. Producers write
                  to topic partitions, and consumer groups read from partitions (each partition is consumed by
                  exactly one consumer in a group). MSK manages the underlying EC2 instances, storage (EBS),
                  and ZooKeeper ensemble. Data is replicated across AZs based on the replication factor. MSK
                  Serverless provides a serverless option that automatically provisions and scales capacity.
                  MSK Connect runs fully managed Apache Kafka Connect workers for source and sink connectors
                  (e.g., Debezium for CDC from databases, S3 sink for archival).
                </p>
                <p>
                  <strong>Configuration:</strong> Broker instance types (kafka.m5.large to kafka.m5.24xlarge).
                  Number of brokers per AZ. Storage per broker (EBS, 1 GB to 16 TB). Kafka version.
                  Configuration properties (replication factor, min.insync.replicas, retention). Authentication
                  (IAM, SASL/SCRAM, mTLS). Encryption (TLS in transit, KMS at rest). MSK Serverless (no
                  infrastructure management, auto-scaling). Tiered storage for cost-effective long-term
                  retention.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Choose MSK when the team already has Kafka
                  expertise, when you need Kafka-specific features (compacted topics, exactly-once semantics,
                  Kafka Streams, Connect ecosystem), or when the streaming topology is complex (multiple
                  consumer groups, stream processing joins, windowed aggregations). In interviews, compare with
                  Kinesis: MSK provides the full Kafka ecosystem and richer processing semantics, while Kinesis
                  is simpler to operate and deeply integrated with AWS. Default to Kinesis for AWS-native
                  architectures; choose MSK when Kafka-specific features are needed.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECURITY & IDENTITY ============ */}
          <section id="security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Security & Identity
                </h2>
                <p>
                  Security is not an afterthought -- it is a foundational layer that permeates every component
                  of your architecture. AWS operates on a shared responsibility model: AWS secures the
                  infrastructure, and you secure your applications and data. Knowing the core security services
                  is essential for any system design discussion.
                </p>

                {/* IAM */}
                <h3>AWS IAM (Identity and Access Management)</h3>
                <p>
                  <strong>What it is:</strong> The foundational security service that controls who (authentication)
                  can do what (authorization) in your AWS account. IAM enables you to manage access to AWS
                  services and resources securely using identities (users, groups, roles) and policies (JSON
                  documents that define permissions).
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> IAM is a global service (not region-specific). <strong>Users</strong>{' '}
                  represent individual people or applications with long-term credentials. <strong>Groups</strong>{' '}
                  are collections of users that share the same permissions. <strong>Roles</strong> provide
                  temporary credentials (via AWS Security Token Service / STS) for entities that need to assume
                  permissions -- EC2 instances, Lambda functions, cross-account access, and federated users.{' '}
                  <strong>Policies</strong> are JSON documents that specify permissions using the Effect (Allow/Deny),
                  Action (API operations), Resource (ARN), and Condition (constraints) fields. IAM evaluates
                  policies using a deny-by-default model: if no policy explicitly allows an action, it is denied.
                  An explicit deny in any policy overrides any allow. Identity-based policies attach to users/groups/roles;
                  resource-based policies attach to resources (S3 buckets, SQS queues, etc.).
                </p>
                <p>
                  <strong>Configuration:</strong> Identity-based policies (managed and inline). Resource-based
                  policies. Permission boundaries (maximum permissions an entity can have). Service control
                  policies (SCPs, for AWS Organizations). Session policies for temporary credentials. MFA
                  (virtual, hardware, U2F). Password policies. Access Analyzer (identifies resources shared
                  externally). IAM Access Advisor (shows last-accessed permissions for least-privilege tuning).
                  IAM Identity Center (successor to SSO) for centralized access management.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> IAM is relevant in every system design
                  discussion. Key principles to mention: least-privilege access (grant only the permissions
                  needed), use roles instead of long-term credentials (EC2 instance roles, Lambda execution
                  roles), service-linked roles for AWS service permissions, and cross-account access via role
                  assumption. In interviews, mentioning IAM roles for service-to-service communication (instead
                  of hardcoded credentials) and explaining the principle of least privilege demonstrates
                  security-conscious design thinking.
                </p>

                {/* KMS */}
                <h3>AWS KMS (Key Management Service)</h3>
                <p>
                  <strong>What it is:</strong> A managed service for creating and controlling cryptographic keys
                  used to encrypt your data. KMS integrates with virtually every AWS service that stores data,
                  making it easy to encrypt data at rest across your entire infrastructure with centralized key
                  management.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> KMS uses a hierarchy of keys. <strong>Customer Master Keys
                  (CMKs)</strong> are the primary resource -- they never leave KMS and are protected by FIPS
                  140-2 Level 3 validated hardware security modules (HSMs). KMS uses <strong>envelope
                  encryption</strong>: the CMK encrypts a data key, and the data key encrypts your actual data.
                  This means KMS only needs to be called to encrypt/decrypt the small data key, not the entire
                  dataset. Automatic key rotation generates new cryptographic material annually while keeping the
                  same CMK ID and ARN, so applications do not need to change. KMS supports symmetric keys
                  (AES-256), asymmetric keys (RSA, ECC), and HMAC keys.
                </p>
                <p>
                  <strong>Configuration:</strong> Key types: AWS managed keys (created automatically by AWS
                  services, free), customer managed keys (you create and control, $1/month), and custom key
                  stores (CloudHSM-backed for compliance). Key policies (resource-based policies controlling
                  key access). Grants (temporary permissions for specific operations). Key aliases for
                  human-readable references. Multi-region keys for cross-region encryption/decryption. Deletion
                  with configurable waiting period (7-30 days).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> KMS should be mentioned whenever discussing
                  data encryption: S3 server-side encryption (SSE-KMS), EBS volume encryption, RDS/Aurora
                  encryption at rest, DynamoDB encryption, SQS message encryption, and CloudWatch Logs
                  encryption. In interviews, explaining envelope encryption and why KMS uses it (performance --
                  you only call KMS for the small data key, not the multi-GB dataset) demonstrates deep
                  understanding of cryptographic architecture.
                </p>

                {/* WAF */}
                <h3>AWS WAF (Web Application Firewall)</h3>
                <p>
                  <strong>What it is:</strong> A web application firewall that helps protect your web applications
                  or APIs against common web exploits and bots that may affect availability, compromise security,
                  or consume excessive resources. WAF integrates with CloudFront, ALB, API Gateway, and AppSync.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> WAF inspects incoming HTTP/HTTPS requests and evaluates them
                  against a set of <strong>rules</strong> organized into <strong>Web ACLs</strong> (Access Control
                  Lists). Rules can match on IP addresses, HTTP headers, request body, URI strings, query
                  parameters, and more. Actions include Allow, Block, Count (monitor without blocking), and
                  CAPTCHA. <strong>Rate-based rules</strong> automatically block IPs that exceed a request
                  threshold within a 5-minute window. <strong>AWS Managed Rules</strong> provide pre-configured
                  rule groups for common threats: Core Rule Set (CRS), SQL injection, XSS, known bad inputs,
                  and bot control. Custom rules use JSON-based rule statements for precise matching.
                </p>
                <p>
                  <strong>Configuration:</strong> Web ACLs with ordered rule evaluation (first match wins).
                  Rule groups (managed or custom). IP sets for whitelist/blacklist. Regex pattern sets.
                  Rate-based rules (100-2,000,000,000 requests per 5-minute window per IP). Logging to
                  Kinesis Data Firehose, S3, or CloudWatch Logs. Bot Control managed rule group for bot
                  detection and mitigation. Fraud Control for account creation and login fraud.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> WAF should be mentioned when designing
                  internet-facing applications that need protection against SQL injection, cross-site scripting
                  (XSS), request forgery, and DDoS at the application layer (Layer 7). Common pattern:
                  CloudFront + WAF for edge protection. In interviews, mention WAF when discussing rate limiting
                  (WAF rate-based rules complement API Gateway throttling) and security layers (defense in depth:
                  Shield for L3/L4, WAF for L7, Security Groups for VPC).
                </p>

                {/* Shield */}
                <h3>AWS Shield</h3>
                <p>
                  <strong>What it is:</strong> A managed DDoS (Distributed Denial of Service) protection service
                  that safeguards web applications running on AWS. Shield comes in two tiers: Standard (free,
                  automatic) and Advanced (paid, comprehensive protection with 24/7 DDoS Response Team access).
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> <strong>Shield Standard</strong> is automatically enabled for
                  all AWS customers at no additional cost. It provides protection against the most common Layer
                  3 (network) and Layer 4 (transport) DDoS attacks: SYN floods, UDP reflection, and other
                  volumetric attacks. Protection is applied at CloudFront edge locations, Route 53, and ELB.{' '}
                  <strong>Shield Advanced</strong> ($3,000/month per organization) provides enhanced detection
                  using machine learning, near-real-time attack visibility via CloudWatch metrics, 24/7 access
                  to the AWS DDoS Response Team (DRT), cost protection (credit for scaling charges incurred
                  during an attack), and health-based detection that uses Route 53 health checks to improve
                  detection accuracy and reduce false positives.
                </p>
                <p>
                  <strong>Configuration:</strong> Shield Standard requires no configuration (automatic). Shield
                  Advanced: protected resources (CloudFront, Route 53, ALB, NLB, Elastic IPs, Global
                  Accelerator). WAF integration (Shield Advanced includes WAF at no extra cost for protected
                  resources). Health-based detection configuration. Attack notification via CloudWatch alarms
                  and SNS. Proactive engagement (DRT contacts you during detected events).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Mention Shield Standard as automatic baseline
                  DDoS protection in any architecture. Shield Advanced is relevant for mission-critical,
                  internet-facing applications in industries like gaming, finance, and media where DDoS attacks
                  are common and costly. In interviews, the defense-in-depth DDoS strategy is: Shield (L3/L4)
                  + WAF (L7) + CloudFront (absorb traffic at edge) + Auto Scaling (absorb traffic at origin).
                </p>

                {/* Cognito */}
                <h3>Amazon Cognito</h3>
                <p>
                  <strong>What it is:</strong> A fully managed service that provides user sign-up, sign-in, and
                  access control for web and mobile applications. Cognito has two main components: User Pools
                  (user directory and authentication) and Identity Pools (temporary AWS credentials for
                  accessing AWS services directly).
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> <strong>User Pools</strong> provide a complete user directory:
                  sign-up (with email/phone verification), sign-in (username/password, social login via Google,
                  Facebook, Apple, SAML/OIDC enterprise identity providers), MFA, account recovery, and user
                  profile management. After authentication, Cognito issues JWT tokens (ID token, access token,
                  refresh token). These tokens can be validated by API Gateway, ALB, or your application.{' '}
                  <strong>Identity Pools</strong> (Federated Identities) exchange identity tokens from User
                  Pools, social providers, or SAML providers for temporary AWS credentials (via STS), allowing
                  authenticated users to directly access AWS services (S3, DynamoDB) with fine-grained IAM
                  permissions. Lambda triggers allow customizing the authentication flow at key points
                  (pre sign-up, pre authentication, post confirmation, custom message, etc.).
                </p>
                <p>
                  <strong>Configuration:</strong> User pool settings: password policy, MFA (optional, required),
                  email/SMS verification, attribute schema (standard and custom attributes). App client settings:
                  OAuth flows (authorization code, implicit, client credentials), callback/logout URLs, allowed
                  scopes. Identity providers: social (Google, Facebook, Apple), SAML, OIDC. Lambda triggers for
                  customization. Hosted UI for zero-code authentication pages. Advanced security features:
                  adaptive authentication, compromised credentials detection.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Cognito is the default choice for authentication
                  in AWS-hosted web and mobile applications. Use it for user registration and login, social
                  identity federation (Sign in with Google/Apple), JWT-based API authentication (Cognito +
                  API Gateway), and mobile apps needing direct AWS service access. In interviews, Cognito
                  replaces the need to build custom authentication infrastructure. Mention it when discussing
                  the auth layer of your architecture: users authenticate via Cognito, receive JWTs, and
                  pass them to API Gateway (which validates via Cognito authorizer) for zero-custom-code
                  authentication.
                </p>

                {/* Secrets Manager */}
                <h3>AWS Secrets Manager</h3>
                <p>
                  <strong>What it is:</strong> A secrets management service that helps you protect access to
                  your applications, services, and IT resources by enabling you to manage, retrieve, and rotate
                  database credentials, API keys, and other secrets throughout their lifecycle. Secrets Manager
                  replaces hardcoded credentials in application code with runtime API calls.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Secrets are encrypted at rest using KMS and stored in Secrets
                  Manager. Applications retrieve secrets at runtime using the Secrets Manager API (GetSecretValue).
                  The key feature is <strong>automatic rotation</strong>: Secrets Manager can automatically
                  rotate credentials for supported services (RDS, Redshift, DocumentDB) using built-in Lambda
                  rotation functions. For custom secrets, you provide a Lambda function that implements the
                  rotation logic. Rotation happens without application downtime by using a staging system:
                  the new credential is created and tested before the old one is retired. Versioning with staging
                  labels (AWSCURRENT, AWSPENDING, AWSPREVIOUS) ensures seamless transitions.
                </p>
                <p>
                  <strong>Configuration:</strong> Secret types: database credentials (RDS, Redshift, DocumentDB
                  with built-in rotation), API keys, OAuth tokens, SSH keys, and arbitrary key-value pairs.
                  Rotation schedule (days between rotations). Resource policies for cross-account access.
                  Replication to other regions for multi-region applications. KMS encryption key selection.
                  Tagging for cost allocation and access control.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Secrets Manager should be mentioned whenever
                  your architecture requires credentials management: database connection strings, third-party
                  API keys, encryption keys, and service-to-service authentication tokens. In interviews,
                  emphasize that credentials should never be hardcoded or stored in environment variables.
                  Instead, applications retrieve them from Secrets Manager at runtime, with automatic rotation
                  ensuring credentials are regularly refreshed without manual intervention or application
                  redeployment.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING & OBSERVABILITY ============ */}
          <section id="monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Monitoring & Observability
                </h2>
                <p>
                  Observability is the ability to understand the internal state of a system by examining its
                  external outputs. AWS provides three pillars of observability: metrics (CloudWatch), logs
                  (CloudWatch Logs), and traces (X-Ray). Audit logging (CloudTrail) provides a fourth dimension
                  for security and compliance.
                </p>

                {/* CloudWatch */}
                <h3>Amazon CloudWatch</h3>
                <p>
                  <strong>What it is:</strong> The comprehensive monitoring and observability service for AWS
                  resources and applications. CloudWatch collects metrics, logs, and events, provides dashboards
                  and alarms, and enables automated actions based on the data it collects. It is the single pane
                  of glass for AWS monitoring.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e74c3c', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🔴 Very High</span>
                </div>
                <p>
                  <strong>How it works:</strong> <strong>CloudWatch Metrics</strong> collects time-series data
                  points organized by namespaces, dimensions, and metric names. AWS services automatically
                  publish default metrics (EC2 CPU utilization, RDS connections, Lambda invocations). Custom
                  metrics can be published via the PutMetricData API. <strong>CloudWatch Alarms</strong> evaluate
                  metrics against thresholds and trigger actions: SNS notifications, Auto Scaling policies, EC2
                  actions, and Systems Manager actions. <strong>CloudWatch Logs</strong> collects log data from
                  EC2 (via CloudWatch Agent), Lambda, ECS, API Gateway, and other services. Logs are organized
                  into log groups and log streams. <strong>CloudWatch Logs Insights</strong> provides a
                  purpose-built query language for interactive log analysis. <strong>CloudWatch Dashboards</strong>{' '}
                  provide customizable visualizations of metrics and logs. <strong>CloudWatch Contributor
                  Insights</strong> identifies top contributors to operational issues (e.g., top 10 IPs
                  generating 5xx errors).
                </p>
                <p>
                  <strong>Configuration:</strong> Metric resolution: standard (1-minute) or high-resolution
                  (1-second). Alarm thresholds: static, anomaly detection (ML-based), or math expressions.
                  Log retention: 1 day to 10 years (or never expire). Metric filters extract metric data
                  from log events. Subscription filters stream log data to Lambda, Kinesis, or OpenSearch.
                  Embedded Metric Format for publishing metrics directly from structured log events.
                  Cross-account observability for centralized monitoring across multiple AWS accounts.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> CloudWatch is part of every AWS architecture.
                  In interviews, mention it when discussing monitoring strategy: CPU/memory alarms for auto
                  scaling triggers, custom business metrics (orders per minute, error rates), log aggregation
                  and analysis, and operational dashboards. Key patterns: CloudWatch Alarm → SNS → PagerDuty
                  for alerting; CloudWatch Logs → Subscription Filter → Lambda for real-time log processing;
                  CloudWatch Metrics → Auto Scaling for reactive scaling.
                </p>

                {/* CloudTrail */}
                <h3>AWS CloudTrail</h3>
                <p>
                  <strong>What it is:</strong> A service that enables governance, compliance, operational
                  auditing, and risk auditing of your AWS account by recording every API call made to AWS
                  services. CloudTrail provides a complete history of AWS API activity: who made the call, from
                  where, when, and what the request/response was.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> CloudTrail captures two types of events:{' '}
                  <strong>Management events</strong> (control plane operations like CreateBucket, RunInstances,
                  CreateUser) are logged by default. <strong>Data events</strong> (data plane operations like
                  S3 GetObject/PutObject, Lambda Invoke) are optional due to high volume. Events are delivered
                  to an S3 bucket within approximately 15 minutes. CloudTrail can also deliver events to
                  CloudWatch Logs for real-time monitoring and alarming (e.g., alert when root account is used).
                  A trail can be configured for a single region or all regions. Organization trails capture
                  events across all accounts in an AWS Organization.
                </p>
                <p>
                  <strong>Configuration:</strong> Trail settings: single-region or multi-region, management
                  events (read/write/all), data events (S3, Lambda, DynamoDB). S3 bucket for log storage.
                  CloudWatch Logs group for real-time analysis. SNS topic for notifications. Log file validation
                  (digest files for tamper detection). KMS encryption of log files. CloudTrail Insights (detects
                  unusual API activity patterns). Event selectors for filtering which events to log. CloudTrail
                  Lake for SQL-based querying of events.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> CloudTrail is essential for compliance and
                  security-focused architectures. Mention it when discussing audit requirements (who changed
                  what and when), security incident investigation (forensic analysis of unauthorized access),
                  compliance reporting (PCI DSS, HIPAA, SOX require audit trails), and detecting unusual
                  activity (CloudTrail Insights). In interviews, CloudTrail + CloudWatch Logs + Metric Filters
                  + Alarms is a common pattern for real-time security monitoring (e.g., alert when someone
                  creates an IAM policy with administrator access).
                </p>

                {/* X-Ray */}
                <h3>AWS X-Ray</h3>
                <p>
                  <strong>What it is:</strong> A distributed tracing service that helps developers analyze and
                  debug production distributed applications, such as those built using microservices architecture.
                  X-Ray provides an end-to-end view of requests as they travel through your application,
                  identifying performance bottlenecks and errors.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> You instrument your application using the X-Ray SDK, which
                  automatically captures metadata for incoming HTTP requests. The SDK generates a{' '}
                  <strong>trace ID</strong> that is propagated through downstream service calls via HTTP headers
                  (X-Amzn-Trace-Id). Each service creates <strong>segments</strong> (units of work) and
                  optionally <strong>subsegments</strong> (for downstream calls, database queries, and external
                  HTTP requests). Segments are sent to the X-Ray daemon (a local process that batches and sends
                  data to the X-Ray service). The X-Ray console displays a <strong>service map</strong> showing
                  the topology of your application with latency distribution, error rates, and throughput for
                  each service. Traces can be filtered and analyzed to identify slow operations.
                </p>
                <p>
                  <strong>Configuration:</strong> Sampling rules control which requests are traced (default: 1
                  request per second + 5% of additional requests). Custom sampling rules can target specific
                  URLs, methods, or headers. Groups filter traces for analysis. Encryption using KMS.
                  Integration with Lambda (built-in, no SDK needed), ECS (X-Ray daemon as sidecar), API Gateway
                  (built-in), and ELB. X-Ray Analytics for advanced trace querying. CloudWatch ServiceLens
                  integrates X-Ray with CloudWatch for unified observability.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> X-Ray is the right tool when discussing
                  debugging and performance optimization in distributed systems: identifying latency bottlenecks
                  across microservices, visualizing service dependencies, detecting error propagation patterns,
                  and understanding the impact of downstream service degradation. In interviews, mention X-Ray
                  when the architecture involves multiple services communicating via HTTP/gRPC, and explain how
                  distributed tracing helps diagnose issues that are impossible to find with logs alone (e.g.,
                  a request is slow because service C is slow, but the user complaint points to service A).
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ML & AI SERVICES ============ */}
          <section id="ml-ai">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  ML & AI Services
                </h2>
                <p>
                  AWS provides a broad spectrum of ML/AI services, from fully managed training platforms to
                  API-based access to foundation models. For system design interviews, two services stand out:
                  SageMaker for custom ML workloads and Bedrock for generative AI applications.
                </p>

                {/* SageMaker */}
                <h3>Amazon SageMaker</h3>
                <p>
                  <strong>What it is:</strong> A fully managed machine learning platform that provides every
                  component needed for the end-to-end ML lifecycle: data labeling, feature engineering, model
                  training, tuning, deployment, and monitoring. SageMaker removes the heavy lifting from each
                  step of the ML workflow.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> <strong>SageMaker Studio</strong> provides a web-based IDE with
                  Jupyter notebooks for data exploration and model development. <strong>Training jobs</strong>{' '}
                  run on managed compute instances (CPU/GPU) with automatic scaling and distributed training
                  support. SageMaker supports built-in algorithms (XGBoost, Linear Learner, Object Detection),
                  popular frameworks (TensorFlow, PyTorch, MXNet), and custom containers. <strong>Model
                  hosting</strong> deploys models to real-time endpoints (for synchronous inference), batch
                  transform jobs (for offline batch inference), or serverless inference endpoints (for
                  intermittent traffic). <strong>SageMaker Pipelines</strong> provides MLOps workflow
                  orchestration. <strong>Model Registry</strong> tracks model versions, approval status, and
                  lineage. <strong>Model Monitor</strong> detects data drift and model quality degradation in
                  production.
                </p>
                <p>
                  <strong>Configuration:</strong> Training instance types: ml.m5 (general), ml.c5 (compute
                  optimized), ml.p3/p4d (GPU for deep learning), ml.trn1 (AWS Trainium for cost-effective
                  training). Spot training (up to 90% savings, with checkpointing). Inference instance types:
                  ml.m5 (general), ml.g4dn (GPU inference), ml.inf1/inf2 (AWS Inferentia for cost-effective
                  inference). Multi-model endpoints (host thousands of models on a single endpoint). Auto-scaling
                  for inference endpoints based on invocation metrics.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> SageMaker is the right choice when designing
                  systems that require custom ML model training and deployment: recommendation engines, fraud
                  detection, search relevance ranking, content moderation, and demand forecasting. In interviews,
                  discuss the full ML pipeline: training data in S3, training on SageMaker with GPU instances,
                  model artifacts stored in S3, deployment to a SageMaker endpoint behind API Gateway, and
                  Model Monitor for production drift detection. For inference-only workloads with pre-trained
                  models, consider Bedrock instead.
                </p>

                {/* Bedrock */}
                <h3>Amazon Bedrock</h3>
                <p>
                  <strong>What it is:</strong> A fully managed service that provides API access to foundation
                  models (FMs) from leading AI companies including Anthropic (Claude), Amazon (Titan), Meta
                  (Llama), Mistral, Cohere, and Stability AI. Bedrock allows you to build generative AI
                  applications without managing model infrastructure.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> Bedrock provides a unified API for invoking foundation models.
                  You send a prompt (text, image, or both for multimodal models) and receive a response. No
                  infrastructure to manage -- models run on AWS-managed compute.{' '}
                  <strong>Knowledge Bases</strong> enable Retrieval-Augmented Generation (RAG) by indexing your
                  data (from S3, Confluence, SharePoint) into a vector store (OpenSearch Serverless, Pinecone,
                  or others) and automatically retrieving relevant context to augment model prompts.{' '}
                  <strong>Agents</strong> enable models to take actions by defining action groups (Lambda
                  functions) that the model can invoke to interact with external systems. <strong>Model
                  customization</strong> includes fine-tuning (training on your data) and continued pre-training
                  for domain adaptation. <strong>Guardrails</strong> provide content filtering, topic avoidance,
                  PII redaction, and hallucination detection.
                </p>
                <p>
                  <strong>Configuration:</strong> Model selection based on capability and cost (Claude for
                  complex reasoning, Titan for embedding, Llama for open-weight customization). Inference
                  parameters: temperature, top_p, max_tokens. Provisioned throughput for guaranteed capacity.
                  Knowledge Base configuration: data source, chunking strategy, embedding model, vector store.
                  Agent configuration: action groups, knowledge bases, orchestration prompt. Guardrails: content
                  filters, denied topics, word filters, PII detection.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> Bedrock is increasingly relevant in modern
                  system design: chatbots and conversational AI, RAG-based document Q&A systems, content
                  generation pipelines, code generation assistants, summarization services, and AI-powered
                  search. In interviews, describe the RAG pattern when discussing AI-powered systems: user
                  query → embedding model → vector similarity search in knowledge base → relevant context
                  + user query → foundation model → response. Mention Guardrails for production safety and
                  responsible AI. For custom model training needs, use SageMaker; for pre-trained model
                  inference, use Bedrock.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DEVOPS & INFRASTRUCTURE ============ */}
          <section id="devops">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  DevOps & Infrastructure
                </h2>
                <p>
                  DevOps services bridge the gap between writing code and running it in production. Infrastructure
                  as Code (IaC) ensures your environments are reproducible, and CI/CD pipelines automate the
                  path from code commit to production deployment. These services are essential for building
                  reliable, repeatable systems at scale.
                </p>

                {/* CloudFormation */}
                <h3>AWS CloudFormation</h3>
                <p>
                  <strong>What it is:</strong> AWS's native Infrastructure as Code (IaC) service that lets you
                  model, provision, and manage AWS resources by writing templates in JSON or YAML. CloudFormation
                  treats infrastructure as code: version-controlled, reviewable, and repeatable across
                  environments.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#e67e22', color: 'white', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟠 High</span>
                </div>
                <p>
                  <strong>How it works:</strong> You write a <strong>template</strong> that declares the desired
                  state of your AWS resources (VPCs, EC2 instances, RDS databases, Lambda functions, etc.).
                  CloudFormation creates a <strong>stack</strong> from the template, provisioning resources in
                  the correct dependency order (e.g., VPC before subnets, subnets before EC2 instances).{' '}
                  <strong>Change sets</strong> preview changes before applying them, showing exactly what will
                  be created, modified, or deleted. <strong>Nested stacks</strong> allow modular templates
                  (e.g., a VPC stack referenced by an application stack). <strong>Stack sets</strong> deploy
                  stacks across multiple accounts and regions. <strong>Drift detection</strong> identifies
                  resources that have been manually modified outside of CloudFormation. Rollback triggers
                  automatically revert failed stack updates.
                </p>
                <p>
                  <strong>Configuration:</strong> Template sections: Resources (required -- the AWS resources),
                  Parameters (input values), Mappings (lookup tables), Conditions (conditional resource
                  creation), Outputs (return values, e.g., endpoint URLs), and Transform (macros and SAM).
                  Stack policies prevent accidental updates to critical resources. DeletionPolicy (Retain,
                  Snapshot, Delete) controls what happens to resources when the stack is deleted. Update policy
                  for Auto Scaling Groups (rolling update configuration).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> CloudFormation should be mentioned whenever
                  discussing infrastructure management and deployment automation. In interviews, stating that
                  your infrastructure is defined in CloudFormation templates demonstrates operational maturity.
                  Key patterns: separate stacks for networking, data, and application layers; nested stacks for
                  reusable components; stack sets for multi-region deployment. Note: in practice, many teams use
                  Terraform or CDK instead of raw CloudFormation, but the concepts are the same.
                </p>

                {/* CodePipeline */}
                <h3>AWS CodePipeline</h3>
                <p>
                  <strong>What it is:</strong> A fully managed continuous delivery service that automates the
                  build, test, and deploy phases of your release process every time there is a code change.
                  CodePipeline orchestrates the end-to-end workflow from source to production.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> A pipeline consists of a series of <strong>stages</strong>,
                  each containing one or more <strong>actions</strong>. The typical flow: <strong>Source</strong>{' '}
                  stage (triggered by a code change in CodeCommit, GitHub, S3, or ECR) → <strong>Build</strong>{' '}
                  stage (CodeBuild compiles code, runs unit tests, produces artifacts) → <strong>Test</strong>{' '}
                  stage (integration tests, security scans) → <strong>Deploy</strong> stage (CodeDeploy,
                  CloudFormation, ECS, S3, or Elastic Beanstalk). Actions can run in parallel within a stage.
                  Manual approval actions gate deployments to production. Artifacts (build outputs) are passed
                  between stages via S3. Each pipeline execution is tracked with detailed status and logs.
                </p>
                <p>
                  <strong>Configuration:</strong> Pipeline stages and actions. Source providers (CodeCommit,
                  GitHub, Bitbucket, S3, ECR). Build providers (CodeBuild, Jenkins). Deploy providers
                  (CodeDeploy, CloudFormation, ECS, S3, Elastic Beanstalk). Manual approval actions with SNS
                  notifications. Cross-region actions for multi-region deployments. Pipeline variables for
                  parameterized pipelines. Trigger filters (branch, file path) for selective execution.
                </p>
                <p>
                  <strong>When to use in System Design:</strong> CodePipeline is the AWS-native CI/CD
                  orchestrator. In interviews, mention it when discussing deployment automation: how code goes
                  from a developer's commit to running in production. The typical pattern: CodePipeline
                  orchestrates the workflow, CodeBuild handles compilation and testing, and CodeDeploy handles
                  the actual deployment to EC2/ECS. For teams using GitHub Actions or GitLab CI, CodePipeline
                  may not be needed, but understanding the concept of pipeline orchestration is essential.
                </p>

                {/* CodeBuild */}
                <h3>AWS CodeBuild</h3>
                <p>
                  <strong>What it is:</strong> A fully managed continuous integration service that compiles
                  source code, runs tests, and produces software packages ready to deploy. CodeBuild eliminates
                  the need to provision, manage, and scale your own build servers.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> A <strong>build project</strong> defines the source (CodeCommit,
                  GitHub, S3, Bitbucket), the build environment (Docker image with OS, runtime, and tools), and
                  the build commands (defined in a <strong>buildspec.yml</strong> file). When triggered, CodeBuild
                  provisions a fresh Docker container, downloads the source code, executes the build phases
                  (install, pre_build, build, post_build), and uploads artifacts to S3. Each build runs in an
                  isolated container that is destroyed after completion, ensuring clean builds. CodeBuild scales
                  automatically -- it can run hundreds of concurrent builds without waiting in a queue.
                </p>
                <p>
                  <strong>Configuration:</strong> Compute types: general1.small to general1.2xlarge (up to 72
                  vCPU, 145 GB memory, and GPU support). Build environments: AWS-managed images (Amazon Linux,
                  Ubuntu) or custom Docker images. Caching: S3 cache or local cache (Docker layer caching for
                  faster image builds). VPC access for builds that need to reach private resources (databases,
                  internal APIs). Environment variables (plaintext or from Secrets Manager/Parameter Store).
                  Build badges for status display. Report groups for test results (JUnit, Cucumber, etc.).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> CodeBuild handles the build and test phase of
                  CI/CD. In interviews, mention it when discussing how application artifacts are produced: source
                  code → CodeBuild (compile, unit test, lint, security scan, Docker build) → artifact in S3
                  or Docker image in ECR. A common pattern for container-based deployments: CodeBuild builds
                  Docker images, pushes to ECR, and CodePipeline/CodeDeploy handles the ECS deployment.
                </p>

                {/* CodeDeploy */}
                <h3>AWS CodeDeploy</h3>
                <p>
                  <strong>What it is:</strong> A fully managed deployment service that automates software
                  deployments to a variety of compute services including EC2, Fargate, ECS, and Lambda.
                  CodeDeploy makes it easier to rapidly release new features, avoid downtime during deployment,
                  and handle the complexity of updating applications.
                </p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ background: '#f1c40f', color: '#333', padding: '2px 10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>🟡 Medium</span>
                </div>
                <p>
                  <strong>How it works:</strong> CodeDeploy uses an <strong>AppSpec file</strong> that specifies
                  the deployment actions: which files to copy, which scripts to run at each lifecycle event
                  (BeforeInstall, AfterInstall, ApplicationStart, ValidateService, etc.). Deployment types:{' '}
                  <strong>In-place deployment</strong> (EC2 only -- stops the application on each instance,
                  installs the new version, and restarts, done in a rolling fashion across the deployment group).{' '}
                  <strong>Blue/green deployment</strong> (provisions a new set of instances/tasks with the new
                  version, reroutes traffic from old to new, then terminates old instances). For Lambda,
                  CodeDeploy supports traffic shifting: <strong>Canary</strong> (shift X% of traffic, wait,
                  then shift the rest), <strong>Linear</strong> (shift X% every Y minutes), and{' '}
                  <strong>All-at-once</strong>. Auto-rollback triggers on deployment failure or CloudWatch alarm
                  thresholds.
                </p>
                <p>
                  <strong>Configuration:</strong> Deployment groups (tagged EC2 instances, ECS services, Lambda
                  functions). Deployment configurations (OneAtATime, HalfAtATime, AllAtOnce, or custom
                  min-healthy-percentage). AppSpec file (lifecycle hooks and scripts). Auto-rollback settings
                  (on failure, on alarm thresholds). Load balancer integration (deregisters instances during
                  deployment). Blue/green settings (replacement environment provisioning, traffic rerouting,
                  original instance termination).
                </p>
                <p>
                  <strong>When to use in System Design:</strong> CodeDeploy handles the deployment phase of
                  CI/CD. In interviews, discuss deployment strategies: rolling deployments for gradual rollout
                  with the ability to stop on errors, blue/green for zero-downtime deployments with instant
                  rollback capability, and canary deployments for risk mitigation by testing with a small
                  percentage of traffic first. Mention auto-rollback with CloudWatch alarms -- if error rate
                  exceeds a threshold during deployment, CodeDeploy automatically rolls back. This demonstrates
                  mature deployment thinking.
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
                    <a href="https://aws.amazon.com/architecture/well-architected/" target="_blank" rel="noopener noreferrer">
                      AWS Well-Architected Framework
                    </a>{' '}
                    — The official framework for building secure, high-performing, resilient, and efficient cloud architectures
                  </li>
                  <li>
                    <a href="https://docs.aws.amazon.com/" target="_blank" rel="noopener noreferrer">
                      AWS Documentation
                    </a>{' '}
                    — Comprehensive documentation for every AWS service
                  </li>
                  <li>
                    <a href="https://aws.amazon.com/architecture/" target="_blank" rel="noopener noreferrer">
                      AWS Architecture Center
                    </a>{' '}
                    — Reference architecture diagrams and best practices
                  </li>
                  <li>
                    <a href="https://aws.amazon.com/whitepapers/" target="_blank" rel="noopener noreferrer">
                      AWS Whitepapers & Guides
                    </a>{' '}
                    — Technical whitepapers on AWS services, architecture, and security
                  </li>
                  <li>
                    <a href="https://www.youtube.com/@AWSEventsChannel" target="_blank" rel="noopener noreferrer">
                      AWS re:Invent Talks (YouTube)
                    </a>{' '}
                    — Deep-dive technical sessions from AWS engineers
                  </li>
                  <li>
                    <a href="https://netflixtechblog.com/" target="_blank" rel="noopener noreferrer">
                      Netflix Tech Blog
                    </a>{' '}
                    — How Netflix uses AWS services at scale
                  </li>
                  <li>
                    <a href="https://medium.com/airbnb-engineering" target="_blank" rel="noopener noreferrer">
                      Airbnb Engineering Blog
                    </a>{' '}
                    — Airbnb's cloud architecture and infrastructure decisions
                  </li>
                  <li>
                    <a href="https://aws.amazon.com/solutions/case-studies/" target="_blank" rel="noopener noreferrer">
                      AWS Customer Case Studies
                    </a>{' '}
                    — Real-world architecture examples from AWS customers
                  </li>
                  <li>
                    <a href="https://aws.amazon.com/blogs/architecture/" target="_blank" rel="noopener noreferrer">
                      AWS Architecture Blog
                    </a>{' '}
                    — Architecture patterns and best practices from AWS Solutions Architects
                  </li>
                  <li>
                    <a href="https://github.com/donnemartin/system-design-primer" target="_blank" rel="noopener noreferrer">
                      System Design Primer (GitHub)
                    </a>{' '}
                    — Community-maintained guide to system design with cloud service comparisons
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

export default AWSCloudComponents;
