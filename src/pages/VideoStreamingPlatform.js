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
  { id: 'ingestion', label: 'Video Ingestion & Transcoding' },
  { id: 'abr-streaming', label: 'Adaptive Bitrate Streaming' },
  { id: 'cdn-architecture', label: 'CDN Architecture & Edge Caching' },
  { id: 'catalog', label: 'Content Catalog & Metadata' },
  { id: 'recommendation', label: 'Recommendation & Personalization' },
  { id: 'drm', label: 'DRM & Content Protection' },
  { id: 'api', label: 'API Design' },
  { id: 'dataflow', label: 'Data Flow' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function VideoStreamingPlatform() {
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
            <h1 className="problem-detail__title">Design a Video Streaming Platform (like Netflix)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 60 min read</span>
              <span className="problem-detail__meta-item">🏢 Netflix, YouTube, Disney+, Amazon, Hulu</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--caching">Caching</span>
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
                    <span className="summary-box__item-value">Design a scalable video streaming platform supporting on-demand playback worldwide</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">200M+ subscribers, 15% of global downstream bandwidth, 17,000+ titles</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Video transcoding pipeline, adaptive bitrate streaming, global CDN, DRM protection</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Microservices, S3, Kafka, Redis, Cassandra, CDN (Open Connect), Elasticsearch</span>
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
                  Netflix is the world's leading subscription video-on-demand (SVOD) streaming service. It
                  delivers movies, TV series, and documentaries to over <strong>200 million subscribers</strong>{' '}
                  across 190+ countries. At peak hours, Netflix accounts for approximately{' '}
                  <strong>15% of all global downstream internet bandwidth</strong> — more than any other single
                  application on the planet.
                </p>
                <p>
                  The platform hosts over <strong>17,000 titles</strong>, each encoded in dozens of formats and
                  resolutions. A single movie can consume <strong>over 10 TB of storage</strong> when you account
                  for all transcoded variants (4K HDR, 1080p, 720p, 480p, various codecs, audio tracks, and
                  subtitle streams). The total content library exceeds <strong>hundreds of petabytes</strong>.
                </p>
                <p>
                  Designing a system like Netflix is one of the most challenging and rewarding system design
                  interview questions. It tests your understanding of video processing pipelines, content
                  delivery networks, adaptive streaming protocols, digital rights management, and recommendation
                  engines — all operating at unprecedented global scale.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying the scope with your interviewer. "Design Netflix" can mean many things:
                    the content ingestion pipeline, the streaming delivery system, the recommendation engine, or
                    the full platform. Focus on the end-to-end streaming path first (upload to playback), then
                    expand into recommendation and DRM if time permits.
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
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Strip away the brand name and reduce it to fundamental operations. A video streaming
                  platform, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> Content producers upload raw video files that must be processed into streamable formats.</li>
                  <li><strong>Delivery path:</strong> Users request content that must be served with minimal buffering from edge locations worldwide.</li>
                  <li><strong>Discovery path:</strong> Users browse and search a catalog, receiving personalized recommendations.</li>
                  <li><strong>Protection path:</strong> Content must be encrypted and license-controlled to prevent piracy.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>write-once, read-millions asymmetry</strong>. A movie
                  is uploaded and transcoded once but streamed millions of times. This single observation drives
                  the entire architecture toward aggressive caching, edge delivery, and pre-computation of
                  transcoded variants.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you identify the write-once-read-millions pattern and its
                    implications for caching strategy, they immediately know you are reasoning about the
                    system's fundamental access patterns rather than just listing technologies.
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
                        <th>Why It Is Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video Transcoding Pipeline</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Each title must be encoded into 100+ variants (codec x resolution x bitrate x audio). A single 4K movie takes 100+ GPU-hours. Must process thousands of titles concurrently without blocking the release schedule.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global Content Delivery</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Delivering 15% of global bandwidth requires edge servers in thousands of ISP networks. A single cache miss on a popular title can overwhelm origin servers. Must maintain sub-second startup time globally.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adaptive Bitrate Streaming</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>The player must continuously adapt video quality to network conditions without visible buffering. ABR algorithms balance quality, rebuffering risk, and bandwidth estimation in real time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendation Engine</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Must personalize for 200M users in real time. Netflix attributes 80% of watch time to recommendations. Cold start problem for new users and new content.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DRM and Content Protection</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must support multiple DRM systems (Widevine, FairPlay, PlayReady) across all device types. License acquisition must be fast enough to not delay playback start.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Catalog and Search</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>17,000 titles with rich metadata. Full-text search, faceted filtering, localization. Well-understood problem with Elasticsearch.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The transcoding pipeline and CDN delivery are the hardest
                  problems. This is where 60% of our design effort should go. An interviewer will probe
                  deeply into how video gets from raw upload to the user's screen.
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
                    <strong>~100 Tbps peak egress bandwidth</strong> — Netflix consumes 15% of global
                    downstream traffic during peak hours. No single data center or CDN provider can handle
                    this alone. This forces a dedicated CDN (Open Connect) embedded inside ISP networks.
                  </li>
                  <li>
                    <strong>Hundreds of petabytes of stored content</strong> — Each title stored in 100+
                    variants. This rules out anything except object storage designed for exabyte scale.
                  </li>
                  <li>
                    <strong>200M concurrent potential viewers</strong> — At peak, tens of millions stream
                    simultaneously. Each viewer downloads 3-7 GB/hour for HD content. The system must
                    maintain sub-100ms response times for manifest and segment requests.
                  </li>
                  <li>
                    <strong>Sub-2-second playback start time</strong> — Users abandon if buffering takes
                    longer. This requires pre-positioned content at edge locations and optimized initial
                    segment delivery.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use a
                    custom CDN (Open Connect) instead of just CloudFront not because custom is "better," but
                    because at 15% of global bandwidth, third-party CDN costs would exceed $1 billion per year
                    and still not provide the required ISP-level cache placement. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we can reason about architecture. We evaluate three broad options:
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
                        <td>Transcoding requires GPU instances, catalog service needs CPU + memory, CDN control plane needs low-latency networking. Coupling these into one deployable unit wastes resources and creates deployment bottlenecks across 1000+ engineers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA (Service-Oriented)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better separation, but SOA typically implies shared databases and heavyweight ESB. Netflix needs independent data ownership per service and lightweight RPC communication.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Independent deployment, independent scaling, polyglot tech stacks. Transcoding Service scales to thousands of GPU instances while Catalog Service stays at dozens of CPU instances. Each team owns their service end-to-end. Netflix pioneered this approach.</td>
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
                      desc: 'Draw the boxes and arrows. Identify services, data stores, and communication patterns. This gives the interviewer (and you) a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Components',
                      desc: 'Zoom into the transcoding pipeline and CDN architecture. Design the encoding ladder, chunk-based processing, and edge cache hierarchy. This is where you prove depth.',
                    },
                    {
                      title: 'Streaming Protocol Design',
                      desc: 'Define the ABR algorithm, manifest structure, and segment sizes. The player-side logic is as important as the server-side delivery infrastructure.',
                    },
                    {
                      title: 'API and Data Model',
                      desc: 'Define the contract between client and server. Include playback session management, DRM license acquisition, and recommendation API endpoints.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does your CDN have enough capacity for peak load? Does your transcoding cluster complete new titles on schedule? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to drawing CDN boxes and transcoding pipelines without first
                    understanding the bitrate math and storage implications. Without first calculating that a
                    single title requires 10 TB across all variants, you will underestimate the storage and
                    delivery challenge by orders of magnitude.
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
                      <li>Content producers can upload raw video files for processing</li>
                      <li>Users can browse and search a content catalog</li>
                      <li>Users can stream video content on demand with adaptive quality</li>
                      <li>Users receive personalized content recommendations</li>
                      <li>Content is protected by DRM across all device types</li>
                      <li>Users can pause, resume, and seek within video playback</li>
                      <li>Watch history and progress are synced across devices</li>
                      <li>Multiple audio tracks and subtitle languages are supported</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime SLA)</li>
                      <li>Playback start time under 2 seconds (p99)</li>
                      <li>Zero visible buffering on stable connections</li>
                      <li>Support 200M+ subscribers across 190+ countries</li>
                      <li>Handle 15% of global downstream bandwidth at peak</li>
                      <li>Content must be encrypted at rest and in transit</li>
                      <li>Horizontal scalability for all services</li>
                      <li>Eventual consistency acceptable for catalog and recommendations</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Playback start under 2 seconds"</strong> — This constraint forces content to be
                    pre-positioned at edge locations close to users. You cannot fetch a 4K video segment from a
                    central origin 5,000 miles away and deliver it in under 2 seconds. The CDN architecture is
                    a direct consequence of this latency requirement.
                    <br /><br />
                    <strong>"99.99% availability"</strong> — This means at most 52 minutes of downtime per year.
                    Every component must have redundancy. If a CDN edge node fails, traffic must seamlessly
                    reroute to the next nearest node. If the recommendation service is down, users must still
                    be able to browse and play content.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we will focus on the core streaming pipeline: video ingestion, transcoding,
                    CDN delivery, and adaptive playback. We will cover recommendation and DRM at a high level
                    but will not deep-dive into live streaming, user-generated content, or social features.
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
                    <div className="estimation-card__value">200M+</div>
                    <div className="estimation-card__label">Subscribers</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~15%</div>
                    <div className="estimation-card__label">Global Bandwidth</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">17K+</div>
                    <div className="estimation-card__label">Titles in Library</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~100 Tbps</div>
                    <div className="estimation-card__label">Peak Egress</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Viewers (Peak)</td>
                        <td>200M x 10% simultaneous</td>
                        <td><code>~20M</code></td>
                        <td>CDN must serve 20M simultaneous streams. No single origin can handle this. Edge delivery is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bandwidth per HD Stream</td>
                        <td>5 Mbps average bitrate</td>
                        <td><code>5 Mbps</code></td>
                        <td>20M streams x 5 Mbps = 100 Tbps peak. This is why Netflix built its own CDN — no third-party CDN can economically serve this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage per Title</td>
                        <td>120 variants x avg 80 GB each</td>
                        <td><code>~10 TB</code></td>
                        <td>4K master + multiple codecs (H.264, H.265, VP9, AV1) x resolutions x bitrates + audio + subtitles. Object storage with lifecycle policies is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Library Storage</td>
                        <td>17,000 titles x 10 TB</td>
                        <td><code>~170 PB</code></td>
                        <td>Exceeds any single storage system. Distributed object storage across multiple regions required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transcoding Compute</td>
                        <td>120 variants x 100 GPU-hours per title</td>
                        <td><code>~12,000 GPU-hours/title</code></td>
                        <td>Must parallelize across hundreds of GPUs. Cloud-based elastic compute (spot instances) makes this economically viable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Segment Request QPS</td>
                        <td>20M viewers x 1 segment/4s</td>
                        <td><code>~5M QPS</code></td>
                        <td>Each viewer requests a new 4-second segment every 4 seconds. CDN edge nodes must handle millions of QPS collectively.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Data Egress</td>
                        <td>100M viewing hours/day x 2.25 GB/hr</td>
                        <td><code>~225 PB/day</code></td>
                        <td>At CDN rates of $0.02/GB, this would cost $4.5M/day from a third-party CDN. This is why Netflix invested in Open Connect.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: CDN-Dominated System</strong>
                    Unlike most web applications where the database is the bottleneck, in a video streaming
                    platform the <strong>content delivery network is the bottleneck</strong>. 99%+ of all bytes
                    served are video segments from edge caches. The backend services (catalog, auth,
                    recommendations) handle lightweight JSON payloads. This single observation means the CDN
                    architecture deserves more design attention than the database schema.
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
                      title: 'Why a Custom CDN (Open Connect)?',
                      desc: 'Constraint: 100 Tbps peak egress, 225 PB/day of video data, delivered to 190+ countries. Third-party CDNs (CloudFront, Akamai) charge $0.02-0.05/GB. At 225 PB/day, that is $4.5-11.25 million per day. By placing dedicated appliances (Open Connect Appliances, or OCAs) inside ISP networks, Netflix eliminates transit costs entirely. The ISP benefits too: Netflix traffic no longer traverses expensive peering links. Over 95% of Netflix traffic is now served from within the viewer\'s own ISP network.',
                    },
                    {
                      title: 'Why a Transcoding Pipeline (Not Real-Time)?',
                      desc: 'Constraint: Each title needs 100+ encoding variants to support all device types and network conditions. Real-time transcoding at 4K would require dedicated GPU hardware per concurrent viewer — at 20M concurrent streams, that is 20M GPUs. Impossible. Instead, we transcode offline (ahead of time), storing all variants in S3. The cost is higher storage, but storage ($0.023/GB/month) is 1000x cheaper than real-time GPU compute. This is the fundamental trade-off: compute once, store many, serve from cache.',
                    },
                    {
                      title: 'Why Object Storage (S3)?',
                      desc: 'Constraint: 170 PB of video content, write-once-read-millions pattern, 11 nines durability required. No filesystem or block storage scales to hundreds of petabytes with geographic replication. S3 provides unlimited capacity, automatic cross-AZ replication, lifecycle policies for storage tiering (Glacier for rarely-accessed old content), and native integration with CDN for origin pulls. Video segments are immutable objects — a perfect fit for object storage\'s append-only model.',
                    },
                    {
                      title: 'Why Kafka for Event Streaming?',
                      desc: 'Constraint: When a user plays a video, 10+ downstream systems must be notified (analytics, recommendations, billing, QoS monitoring, A/B testing). Synchronous calls from the playback service to each downstream system would add latency and create coupling. Kafka decouples producers from consumers. The playback event is published once, and each system consumes independently. If the recommendation engine is slow, playback is unaffected. Kafka also enables real-time analytics on viewing patterns.',
                    },
                    {
                      title: 'Why Redis for Session and Metadata Cache?',
                      desc: 'Constraint: 5M+ QPS for segment manifest lookups, sub-10ms latency requirement. When a player requests the next segment, it first fetches the manifest to determine available bitrates. This lookup must be near-instant. Redis provides sub-millisecond reads from memory. A Redis cluster with 50 nodes handles the manifest QPS while also caching user session data (watch progress, selected audio track, subtitle preference).',
                    },
                    {
                      title: 'Why Elasticsearch for Catalog Search?',
                      desc: 'Constraint: Users search by title, actor, genre, director, and keywords across 17,000+ titles in 30+ languages. Relational databases use B-tree indexes — good for exact matches, terrible for fuzzy search like "stranger things season 3" or "movies with Tom Hanks." Elasticsearch uses inverted indexes with language-specific analyzers, enabling typo tolerance, synonym matching, and relevance ranking. It is a secondary index, not the source of truth — catalog data lives in PostgreSQL.',
                    },
                    {
                      title: 'Why Microservices?',
                      desc: 'Constraint: Transcoding needs GPU instances, recommendation needs ML training clusters, catalog needs CPU + memory, CDN control plane needs low-latency networking. Netflix has 1000+ engineers working on different parts of the system. A monolith would mean all teams deploy to one codebase — a merge conflict nightmare. Microservices let the transcoding team use Python/FFmpeg, the recommendation team use Scala/Spark, and the API team use Java/Spring — each with independent deployment pipelines.',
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
                    Notice that we did not start with "let's use Kafka" or "let's build a custom CDN." We
                    started with constraints (bandwidth cost, latency, storage scale) and derived the technology
                    choices. This is the difference between a junior engineer who lists technologies and a senior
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
                  follows a microservices architecture with a clear separation between the{' '}
                  <strong>control plane</strong> (API requests, metadata, recommendations) and the{' '}
                  <strong>data plane</strong> (video segment delivery via CDN).
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <h3 style={{ textAlign: 'center', marginBottom: 24, fontSize: '1.1rem', color: '#60a5fa' }}>
                    Video Streaming Platform - Architecture Overview
                  </h3>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', height: 'auto' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(99,102,241,0.05)" strokeWidth="0.5" />
                      </pattern>
                      <linearGradient id="uploadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#6366f1" />
                      </linearGradient>
                      <linearGradient id="transGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#d97706" />
                      </linearGradient>
                      <linearGradient id="storageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <linearGradient id="cdnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#2563eb" />
                      </linearGradient>
                      <linearGradient id="clientGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#db2777" />
                      </linearGradient>
                      <linearGradient id="serviceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#0891b2" />
                      </linearGradient>
                      <linearGradient id="analyticsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f472b6" />
                        <stop offset="100%" stopColor="#e11d48" />
                      </linearGradient>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowOrange" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                    </defs>
                    <rect width="1000" height="720" fill="url(#grid)" />

                    {/* Row 1: Content Upload */}
                    <rect x="50" y="30" width="180" height="60" rx="12" fill="url(#uploadGrad)" opacity="0.9" />
                    <text x="140" y="55" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">Content Upload</text>
                    <text x="140" y="73" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10">Raw Video Ingest</text>

                    {/* Arrow: Upload -> Transcoding */}
                    <line x1="230" y1="60" x2="310" y2="60" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowOrange)" strokeDasharray="6,3" />

                    {/* Row 1: Transcoding Pipeline */}
                    <rect x="320" y="30" width="200" height="60" rx="12" fill="url(#transGrad)" opacity="0.9" />
                    <text x="420" y="55" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">Transcoding Pipeline</text>
                    <text x="420" y="73" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10">GPU Cluster - FFmpeg / AV1</text>

                    {/* Arrow: Transcoding -> Object Storage */}
                    <line x1="520" y1="60" x2="600" y2="60" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen)" strokeDasharray="6,3" />

                    {/* Row 1: Object Storage */}
                    <rect x="610" y="30" width="180" height="60" rx="12" fill="url(#storageGrad)" opacity="0.9" />
                    <text x="700" y="55" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">Object Storage (S3)</text>
                    <text x="700" y="73" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10">170 PB+ Content Library</text>

                    {/* Arrow: Object Storage -> CDN */}
                    <line x1="700" y1="90" x2="700" y2="150" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <text x="720" y="125" fill="#94a3b8" fontSize="9">Origin Pull</text>

                    {/* Row 2: CDN Edge Layer */}
                    <rect x="250" y="155" width="500" height="70" rx="14" fill="url(#cdnGrad)" opacity="0.9" />
                    <text x="500" y="180" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">CDN Edge Network (Open Connect)</text>
                    <text x="500" y="200" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10">Thousands of edge servers inside ISP networks - 95%+ cache hit rate</text>

                    {/* Arrow: CDN -> Client */}
                    <line x1="500" y1="225" x2="500" y2="290" stroke="#ec4899" strokeWidth="2.5" markerEnd="url(#arrowhead)" />
                    <text x="520" y="262" fill="#94a3b8" fontSize="9">Video Segments</text>

                    {/* Row 3: Client Players */}
                    <rect x="300" y="295" width="400" height="60" rx="12" fill="url(#clientGrad)" opacity="0.9" />
                    <text x="500" y="320" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">Client Player (ABR Engine)</text>
                    <text x="500" y="338" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10">Smart TV / Mobile / Web / Console - HLS / DASH</text>

                    {/* Divider line */}
                    <line x1="50" y1="385" x2="950" y2="385" stroke="rgba(99,102,241,0.2)" strokeWidth="1" strokeDasharray="8,4" />
                    <text x="500" y="400" textAnchor="middle" fill="#64748b" fontSize="10" fontStyle="italic">Control Plane (API Layer)</text>

                    {/* Row 4: Backend Services */}
                    <rect x="50" y="420" width="170" height="55" rx="10" fill="url(#serviceGrad)" opacity="0.85" />
                    <text x="135" y="443" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Catalog Service</text>
                    <text x="135" y="460" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">Metadata + Search</text>

                    <rect x="240" y="420" width="170" height="55" rx="10" fill="url(#serviceGrad)" opacity="0.85" />
                    <text x="325" y="443" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Recommendation</text>
                    <text x="325" y="460" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">Personalization Engine</text>

                    <rect x="430" y="420" width="170" height="55" rx="10" fill="url(#serviceGrad)" opacity="0.85" />
                    <text x="515" y="443" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">DRM Service</text>
                    <text x="515" y="460" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">License + Encryption</text>

                    <rect x="620" y="420" width="170" height="55" rx="10" fill="url(#serviceGrad)" opacity="0.85" />
                    <text x="705" y="443" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Playback Service</text>
                    <text x="705" y="460" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">Session + QoS</text>

                    <rect x="810" y="420" width="140" height="55" rx="10" fill="url(#serviceGrad)" opacity="0.85" />
                    <text x="880" y="443" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">User Service</text>
                    <text x="880" y="460" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">Auth + Profiles</text>

                    {/* Arrows from client to services */}
                    <line x1="400" y1="355" x2="135" y2="420" stroke="rgba(99,102,241,0.4)" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="430" y1="355" x2="325" y2="420" stroke="rgba(99,102,241,0.4)" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="500" y1="355" x2="515" y2="420" stroke="rgba(99,102,241,0.4)" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="570" y1="355" x2="705" y2="420" stroke="rgba(99,102,241,0.4)" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Row 5: Infrastructure Layer */}
                    <rect x="50" y="520" width="200" height="50" rx="10" fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.3)" strokeWidth="1" />
                    <text x="150" y="543" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="600">Kafka (Event Bus)</text>
                    <text x="150" y="558" textAnchor="middle" fill="#94a3b8" fontSize="9">Viewing events, analytics</text>

                    <rect x="280" y="520" width="200" height="50" rx="10" fill="rgba(251,191,36,0.15)" stroke="rgba(251,191,36,0.3)" strokeWidth="1" />
                    <text x="380" y="543" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Redis (Cache Layer)</text>
                    <text x="380" y="558" textAnchor="middle" fill="#94a3b8" fontSize="9">Sessions, manifests, metadata</text>

                    <rect x="510" y="520" width="200" height="50" rx="10" fill="rgba(168,85,247,0.15)" stroke="rgba(168,85,247,0.3)" strokeWidth="1" />
                    <text x="610" y="543" textAnchor="middle" fill="#a855f7" fontSize="11" fontWeight="600">Flink (Stream Processing)</text>
                    <text x="610" y="558" textAnchor="middle" fill="#94a3b8" fontSize="9">Real-time analytics pipeline</text>

                    <rect x="740" y="520" width="210" height="50" rx="10" fill="rgba(34,211,238,0.15)" stroke="rgba(34,211,238,0.3)" strokeWidth="1" />
                    <text x="845" y="543" textAnchor="middle" fill="#22d3ee" fontSize="11" fontWeight="600">Prometheus + Grafana</text>
                    <text x="845" y="558" textAnchor="middle" fill="#94a3b8" fontSize="9">Monitoring + Alerting</text>

                    {/* Arrows from services to infrastructure */}
                    <line x1="135" y1="475" x2="150" y2="520" stroke="rgba(99,102,241,0.3)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="325" y1="475" x2="380" y2="520" stroke="rgba(99,102,241,0.3)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="705" y1="475" x2="610" y2="520" stroke="rgba(99,102,241,0.3)" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Row 6: Data Layer */}
                    <rect x="50" y="615" width="180" height="50" rx="10" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />
                    <text x="140" y="638" textAnchor="middle" fill="#818cf8" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="140" y="653" textAnchor="middle" fill="#94a3b8" fontSize="9">Users, subscriptions, billing</text>

                    <rect x="260" y="615" width="180" height="50" rx="10" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />
                    <text x="350" y="638" textAnchor="middle" fill="#818cf8" fontSize="11" fontWeight="600">Cassandra</text>
                    <text x="350" y="653" textAnchor="middle" fill="#94a3b8" fontSize="9">Viewing history, events</text>

                    <rect x="470" y="615" width="180" height="50" rx="10" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />
                    <text x="560" y="638" textAnchor="middle" fill="#818cf8" fontSize="11" fontWeight="600">Elasticsearch</text>
                    <text x="560" y="653" textAnchor="middle" fill="#94a3b8" fontSize="9">Content search + discovery</text>

                    <rect x="680" y="615" width="180" height="50" rx="10" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />
                    <text x="770" y="638" textAnchor="middle" fill="#818cf8" fontSize="11" fontWeight="600">S3 (Object Store)</text>
                    <text x="770" y="653" textAnchor="middle" fill="#94a3b8" fontSize="9">Video segments + assets</text>

                    {/* Arrows from infra to data */}
                    <line x1="150" y1="570" x2="140" y2="615" stroke="rgba(99,102,241,0.25)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="380" y1="570" x2="350" y2="615" stroke="rgba(99,102,241,0.25)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="610" y1="570" x2="560" y2="615" stroke="rgba(99,102,241,0.25)" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Legend */}
                    <rect x="50" y="690" width="12" height="12" rx="2" fill="#f59e0b" opacity="0.8" />
                    <text x="68" y="700" fill="#94a3b8" fontSize="9">Data Plane (Video)</text>
                    <rect x="200" y="690" width="12" height="12" rx="2" fill="#6366f1" opacity="0.8" />
                    <text x="218" y="700" fill="#94a3b8" fontSize="9">Control Plane (API)</text>
                    <rect x="350" y="690" width="12" height="12" rx="2" fill="#10b981" opacity="0.8" />
                    <text x="368" y="700" fill="#94a3b8" fontSize="9">Storage</text>
                    <rect x="450" y="690" width="12" height="12" rx="2" fill="#ec4899" opacity="0.8" />
                    <text x="468" y="700" fill="#94a3b8" fontSize="9">Client</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Content Ingestion Layer',
                      desc: 'Content producers upload raw video masters (often ProRes or DNxHR format, 50-200 GB per title) via secure transfer. These are deposited into a staging area in S3. An upload service validates integrity (checksum comparison) and registers the title in the content management system. Why not direct upload to the transcoding cluster? Because raw masters may need quality review, metadata tagging, and rights verification before transcoding begins — a human-in-the-loop process.',
                    },
                    {
                      title: 'Transcoding Pipeline',
                      desc: 'The most compute-intensive component. A distributed GPU cluster processes each title into 100+ encoding variants using a DAG-based workflow orchestrator. Each variant is a specific combination of codec (H.264, H.265, VP9, AV1), resolution (4K, 1080p, 720p, 480p), and bitrate. The pipeline chunks each video into segments, encodes them in parallel across hundreds of machines, then reassembles the output. Why chunk-based? Because encoding a 2-hour movie as a single job would take days; chunking enables parallelism that completes in hours.',
                    },
                    {
                      title: 'Object Storage (Origin)',
                      desc: 'All transcoded segments are stored in S3 as the single source of truth. The storage is organized by title_id/variant_id/segment_number. S3 lifecycle policies move infrequently accessed content to cheaper tiers (S3 Glacier). Why S3 and not a distributed filesystem like HDFS? Because video segments are immutable, write-once objects — S3\'s exact sweet spot. HDFS is designed for batch analytics with sequential reads, not random-access serving of individual segments.',
                    },
                    {
                      title: 'CDN Edge Layer (Open Connect)',
                      desc: 'Thousands of Open Connect Appliances (OCAs) deployed inside ISP networks worldwide. Each OCA is a high-capacity server (100+ TB storage, 100 Gbps networking) that caches the most popular content for that region. When a user presses play, the Playback Service directs them to the nearest OCA with the content cached. The CDN handles 95%+ of all video traffic — origin S3 serves less than 5%. Why inside the ISP? Because traffic that stays within the ISP network does not cross expensive peering links, saving both Netflix and the ISP money.',
                    },
                    {
                      title: 'Control Plane Services',
                      desc: 'Five microservices handle the non-video API traffic: Catalog Service (browse, search, metadata), Recommendation Service (personalized rankings), DRM Service (license acquisition, key management), Playback Service (session management, CDN steering, QoS), and User Service (auth, profiles, subscriptions). These services run on AWS and handle lightweight JSON payloads — a fundamentally different scaling profile from the CDN data plane.',
                    },
                    {
                      title: 'Data and Analytics Layer',
                      desc: 'Polyglot persistence — each data store chosen for its access pattern. PostgreSQL for ACID-compliant user/billing data. Cassandra for high-throughput viewing history writes. Elasticsearch for content search. Kafka streams viewing events to Flink for real-time analytics (QoS monitoring, A/B test metrics) and to Spark for batch analytics (recommendation model training). Prometheus and Grafana provide system-level observability.',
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

          {/* ============ VIDEO INGESTION & TRANSCODING ============ */}
          <section id="ingestion">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎬</span>
                  Video Ingestion and Transcoding Pipeline
                </h2>
                <p>
                  The transcoding pipeline is the most compute-intensive component of the entire system.
                  It transforms raw video masters into hundreds of streamable variants optimized for every
                  device and network condition. Understanding this pipeline is critical because it directly
                  determines storage cost, streaming quality, and time-to-availability for new content.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Codec Selection: Why Multiple Codecs?
                </h3>
                <p>
                  A codec (coder-decoder) compresses raw video into a streamable format. Different codecs
                  offer different compression efficiency vs. device compatibility trade-offs:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Codec</th>
                        <th>Compression Efficiency</th>
                        <th>Device Support</th>
                        <th>When Netflix Uses It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>H.264 (AVC)</td>
                        <td>Baseline (1x)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Universal</td>
                        <td>Fallback for legacy devices (old smart TVs, feature phones). Every device made since 2005 supports H.264.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>H.265 (HEVC)</td>
                        <td>~40% better than H.264</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Most modern devices</td>
                        <td>Primary codec for 4K HDR content. Same visual quality at 40% less bandwidth. Used on Apple devices, game consoles, modern smart TVs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>VP9</td>
                        <td>~35% better than H.264</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Chrome, Android, smart TVs</td>
                        <td>Royalty-free alternative to HEVC. Used on Android devices and Chrome browsers. Avoids HEVC licensing costs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AV1</td>
                        <td>~50% better than H.264</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>New devices only</td>
                        <td>The future. Royalty-free, best compression. Netflix uses it for mobile streams where bandwidth savings matter most. Requires hardware decode support (2021+ devices).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not Just Use the Best Codec (AV1) for Everything?</strong>
                    <br />
                    Because 60% of Netflix viewers use devices that cannot hardware-decode AV1. Software decoding
                    AV1 on an older smart TV would drain the CPU, causing stuttering and overheating. Each codec
                    exists to serve a specific device cohort. The transcoding pipeline must produce all variants
                    because the player selects the best codec its hardware supports at runtime.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Bitrate Ladder: Per-Title Encoding
                </h3>
                <p>
                  A bitrate ladder defines the set of resolution-bitrate pairs available for a title. The
                  naive approach is a fixed ladder (same bitrates for all content). Netflix uses{' '}
                  <strong>per-title encoding</strong> — the ladder is optimized for each title's visual complexity:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Resolution</th>
                        <th>Fixed Ladder (Old)</th>
                        <th>Per-Title: Animation</th>
                        <th>Per-Title: Action Film</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4K (2160p)</td>
                        <td>16,000 kbps</td>
                        <td>8,000 kbps</td>
                        <td>15,000 kbps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1080p</td>
                        <td>5,800 kbps</td>
                        <td>2,500 kbps</td>
                        <td>5,500 kbps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>720p</td>
                        <td>3,000 kbps</td>
                        <td>1,200 kbps</td>
                        <td>2,800 kbps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>480p</td>
                        <td>1,500 kbps</td>
                        <td>600 kbps</td>
                        <td>1,400 kbps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>360p</td>
                        <td>750 kbps</td>
                        <td>300 kbps</td>
                        <td>700 kbps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>240p</td>
                        <td>375 kbps</td>
                        <td>150 kbps</td>
                        <td>350 kbps</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Why per-title encoding?</strong> An animated show (e.g., "Arcane") has flat colors
                  and smooth gradients — it compresses extremely well. An action movie (e.g., "Extraction")
                  has explosions, fast motion, and complex textures — it needs more bits. Using a fixed ladder
                  wastes bandwidth on animation (over-encoding) while under-serving action content. Netflix
                  reported per-title encoding saves <strong>20% bandwidth on average</strong> with no quality loss.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Chunk-Based Parallel Transcoding
                </h3>
                <p>
                  Encoding a 2-hour 4K movie as a single sequential job would take 48+ hours on a single GPU.
                  Instead, the pipeline uses chunk-based parallelism:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Scene Detection and Chunking',
                      desc: 'The video is analyzed for scene boundaries (shot changes) and split into chunks of 2-10 seconds each at scene-change points. Why at scene boundaries? Because encoding across a scene change creates visual artifacts (the encoder cannot efficiently predict frames across completely different scenes). A 2-hour movie produces ~1,500-3,000 chunks.',
                    },
                    {
                      title: 'Distributed Encoding',
                      desc: <>Each chunk is independently encoded across a fleet of GPU instances managed by <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>. For a single title with 120 variants, this means 120 x 2,000 chunks = 240,000 encoding tasks. These are distributed across hundreds of GPU nodes. A spot instance fleet makes this economically viable — Netflix uses EC2 spot instances at 60-80% discount.</>,
                    },
                    {
                      title: 'Quality Verification',
                      desc: 'Each encoded chunk is verified against quality metrics (VMAF score, which correlates with human perception). Chunks below the quality threshold are re-encoded with adjusted parameters. This catches encoding failures without human review.',
                    },
                    {
                      title: 'Assembly and Packaging',
                      desc: <>Verified chunks are concatenated into complete video streams, packaged into HLS and DASH formats with proper segment alignment, and stored in <TechTooltip techId="s3">S3</TechTooltip>. Manifests (playlist files) are generated listing all available variants and their segment URLs.</>,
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
                    <strong>Parallelism Math</strong>
                    <br />
                    A 2-hour movie split into 2,000 chunks, each taking ~30 seconds to encode on a GPU. Sequential:
                    2,000 x 30s = 16.7 hours per variant, x 120 variants = 83 days total. With 500 GPUs in parallel:
                    each variant takes 2,000/500 x 30s = 2 minutes, x 120 variants = 4 hours total. This is why
                    distributed transcoding is not optional — it is the only way to make content available within
                    a production release schedule.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ADAPTIVE BITRATE STREAMING ============ */}
          <section id="abr-streaming">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Adaptive Bitrate Streaming
                </h2>
                <p>
                  Adaptive Bitrate (ABR) streaming is the core innovation that makes internet video viable.
                  Instead of delivering a single fixed-quality stream, ABR allows the player to dynamically
                  switch between quality levels segment-by-segment based on real-time network conditions.
                  This is what prevents buffering on slow connections while maximizing quality on fast ones.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Streaming Protocols: HLS vs. DASH
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>HLS (HTTP Live Streaming)</th>
                        <th>DASH (Dynamic Adaptive Streaming)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Developer</td>
                        <td>Apple</td>
                        <td>MPEG (open standard)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Container Format</td>
                        <td>MPEG-TS or fMP4</td>
                        <td>fMP4 (fragmented MP4)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Manifest Format</td>
                        <td>.m3u8 (text-based playlist)</td>
                        <td>.mpd (XML-based)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Device Support</td>
                        <td>iOS, macOS, most smart TVs</td>
                        <td>Android, Chrome, smart TVs, consoles</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DRM Support</td>
                        <td>FairPlay (Apple)</td>
                        <td>Widevine (Google), PlayReady (Microsoft)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Netflix Usage</td>
                        <td>Apple devices only</td>
                        <td>All other platforms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Why does Netflix support both?</strong> Because Apple devices mandate HLS and refuse
                  to play DASH. Since Apple users represent a significant portion of Netflix's subscriber base,
                  supporting HLS is non-negotiable. For all other platforms, DASH provides more flexibility
                  (codec-agnostic, better multi-period support). The transcoding pipeline produces both formats.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  How ABR Works: Segment-by-Segment Adaptation
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Manifest Request',
                      desc: 'Player requests the manifest file (e.g., movie.mpd for DASH). The manifest lists all available quality levels (representations) with their bitrates, resolutions, and segment URLs. Example: 240p at 375 kbps, 480p at 1500 kbps, 720p at 3000 kbps, 1080p at 5800 kbps, 4K at 16000 kbps. The player now knows all available options.',
                    },
                    {
                      title: 'Initial Segment Selection',
                      desc: 'The player starts with a conservative bitrate (typically 480p-720p) to minimize startup delay. Why not start at the highest quality? Because the player has not yet measured the network speed. Starting high risks a buffer underrun and visible stall within the first few seconds — the worst user experience.',
                    },
                    {
                      title: 'Bandwidth Estimation',
                      desc: 'After downloading each segment, the player measures the download throughput: segment_size / download_time. It maintains a sliding window of the last 5-10 measurements to estimate available bandwidth. Why a sliding window? Because a single measurement can be noisy (a brief Wi-Fi drop). The window smooths out transient fluctuations.',
                    },
                    {
                      title: 'Quality Switching Decision',
                      desc: 'The ABR algorithm compares estimated bandwidth to available bitrate levels and selects the highest quality that can be downloaded faster than real-time playback. The key constraint: the next segment must be downloaded before the current segment finishes playing. If estimated bandwidth is 6 Mbps, the algorithm selects 1080p (5.8 Mbps) with a safety margin, not 4K (16 Mbps) which would cause buffering.',
                    },
                    {
                      title: 'Buffer Management',
                      desc: 'The player maintains a playback buffer of 30-120 seconds. If the buffer drops below a low threshold (e.g., 10 seconds), the algorithm aggressively downgrades quality to refill it. If the buffer exceeds a high threshold (e.g., 60 seconds), it cautiously upgrades quality. This hysteresis prevents rapid oscillation between quality levels (which is visually jarring).',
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  ABR Buffer Thresholds
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Buffer Level</th>
                        <th>Threshold</th>
                        <th>Player Behavior</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Critical Low</td>
                        <td>0-5 seconds</td>
                        <td>Emergency: drop to lowest quality immediately</td>
                        <td>Playback stall is imminent. Sacrifice quality entirely to avoid visible buffering spinner.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>Low</td>
                        <td>5-15 seconds</td>
                        <td>Downgrade one quality level per segment</td>
                        <td>Buffer is draining. Gradually reduce quality to rebuild buffer without a jarring jump.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Stable</td>
                        <td>15-60 seconds</td>
                        <td>Maintain current quality</td>
                        <td>Sufficient buffer for stable playback. No quality changes reduce visual disruption.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#3b82f6' }}>High</td>
                        <td>60-120 seconds</td>
                        <td>Cautiously upgrade one level</td>
                        <td>Buffer headroom allows a quality upgrade attempt. If it causes buffer drain, we can revert safely.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Netflix's ABR Innovation</strong>
                    <br />
                    Netflix's ABR algorithm is more sophisticated than simple bandwidth estimation. It uses a
                    model trained on millions of streaming sessions to predict future bandwidth (not just
                    measure past bandwidth). For example, if a viewer is on a cellular connection and the signal
                    strength is declining, the model preemptively downgrades quality before buffering occurs.
                    Netflix reported this approach reduced rebuffering events by <strong>43%</strong> while
                    increasing average video quality by <strong>9%</strong>.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Segment Size Trade-off
                </h3>
                <p>
                  Each video is split into fixed-duration segments (typically 2-6 seconds). The segment
                  duration is a critical design parameter:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Segment Duration</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2 seconds</td>
                        <td>Fast quality adaptation, low startup latency</td>
                        <td>More HTTP requests (higher CDN QPS), worse compression efficiency</td>
                        <td>Mobile networks with high variability</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4 seconds (Netflix default)</td>
                        <td>Good balance of adaptation speed and efficiency</td>
                        <td>Moderate startup latency</td>
                        <td>General use — the sweet spot for most devices</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>6-10 seconds</td>
                        <td>Better compression, fewer requests</td>
                        <td>Slow quality adaptation, higher startup latency</td>
                        <td>Stable connections (fiber, wired smart TVs)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CDN ARCHITECTURE ============ */}
          <section id="cdn-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  CDN Architecture and Edge Caching
                </h2>
                <p>
                  The Content Delivery Network is the backbone of Netflix's delivery infrastructure. Netflix's
                  custom CDN, called <strong>Open Connect</strong>, is responsible for delivering over{' '}
                  <strong>95% of all video traffic</strong>. Understanding its architecture is essential because
                  it is the single most impactful component in the entire system.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Open Connect Architecture: Three-Tier Cache Hierarchy
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Location</th>
                        <th>Storage</th>
                        <th>Cache Hit Rate</th>
                        <th>Content Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 1: Embedded OCAs</td>
                        <td>Inside ISP networks</td>
                        <td>100-280 TB SSD</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>95%+</td>
                        <td>Top popular content for that region. Pre-filled during off-peak hours (2am-6am local time). Serves the vast majority of requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 2: IXP OCAs</td>
                        <td>Internet Exchange Points</td>
                        <td>500+ TB</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>99%+</td>
                        <td>Broader content catalog. Catches cache misses from Tier 1. Serves as a regional aggregate cache.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 3: Origin (S3)</td>
                        <td>AWS Regions</td>
                        <td>Unlimited (S3)</td>
                        <td style={{ color: '#3b82f6', fontWeight: 600 }}>100%</td>
                        <td>Complete library. Serves only when both Tier 1 and Tier 2 miss. Less than 5% of traffic reaches origin.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cache Fill Strategy: Proactive vs. Reactive
                </h3>
                <p>
                  Most CDNs use reactive caching: content is cached only after the first request (cache miss).
                  Netflix uses <strong>proactive pre-filling</strong> to eliminate cold-start misses:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Predictive Content Placement',
                      desc: 'Every night during off-peak hours (2am-6am local time), the Open Connect control plane pushes the most-likely-to-be-watched content to each OCA. Predictions are based on regional viewing patterns, new releases, trending content, and the recommendation engine\'s output. Why off-peak? Because daytime bandwidth is fully consumed by active viewers; fill operations would compete with live streams.',
                    },
                    {
                      title: 'Popularity-Based Tiering',
                      desc: 'Content is ranked by predicted popularity per region. The top 20% of titles (which account for 80% of views — Pareto distribution) are always cached on Tier 1 OCAs. The next 60% live on Tier 2 IXP OCAs. The long tail (old, rarely-watched titles) stays on origin S3 only. This ensures the highest cache hit rate possible with finite edge storage.',
                    },
                    {
                      title: 'Consistent Hashing for Content Distribution',
                      desc: <>Content is distributed across OCAs within an ISP using <TechTooltip techId="nginx">consistent hashing</TechTooltip> on the content ID. This ensures each piece of content is on a deterministic set of OCAs, avoiding duplication. When an OCA fails, only its portion of content shifts to neighboring nodes — no thundering herd.</>,
                    },
                    {
                      title: 'CDN Steering (Playback Service)',
                      desc: 'When a user presses play, the Playback Service (running on AWS) determines the best OCA to serve the request based on: (1) network proximity (BGP-based), (2) current load on each OCA, (3) content availability, (4) real-time health checks. The manifest URLs are rewritten to point to the selected OCA. If that OCA becomes unavailable mid-stream, the player automatically fails over to the next-best OCA.',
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
                    <strong>Why 95%+ Cache Hit Rate Matters</strong>
                    <br />
                    At 100 Tbps peak traffic, a 95% cache hit rate means only 5 Tbps reaches origin servers.
                    If the cache hit rate dropped to 80%, origin would need to serve 20 Tbps — 4x more,
                    requiring 4x the origin infrastructure. Every percentage point of cache hit rate saved
                    at Netflix scale translates to millions of dollars in infrastructure cost. This is why
                    the proactive fill strategy and popularity-based tiering are worth the engineering
                    investment.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  OCA Hardware Specifications
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Small OCA</th>
                        <th>Large OCA</th>
                        <th>Why This Spec</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage</td>
                        <td>36 x 8TB SSD (280 TB)</td>
                        <td>60 x 16TB SSD (960 TB)</td>
                        <td>SSD for random-access read performance. Content is served from many concurrent streams reading different segments.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Networking</td>
                        <td>4 x 25 Gbps (100 Gbps)</td>
                        <td>4 x 100 Gbps (400 Gbps)</td>
                        <td>Bandwidth is the primary bottleneck. A single OCA serves thousands of concurrent streams at 5+ Mbps each.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU</td>
                        <td>16-core Xeon</td>
                        <td>32-core Xeon</td>
                        <td>Minimal CPU needed — serving is mostly I/O bound. CPU handles TLS termination and HTTP response assembly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RAM</td>
                        <td>64 GB</td>
                        <td>256 GB</td>
                        <td>OS page cache for hot segments. The most popular segments of the most popular titles live in RAM for sub-ms access.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONTENT CATALOG & METADATA ============ */}
          <section id="catalog">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📚</span>
                  Content Catalog and Metadata Service
                </h2>
                <p>
                  The content catalog is the central registry for all titles on the platform. While it
                  handles a fraction of the traffic compared to the CDN, it is critical for content
                  discovery, browse experience, and search — the entry point to every viewing session.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Catalog Data Model
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">PostgreSQL Schema (Simplified)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Core content metadata (source of truth)
CREATE TABLE titles (
  title_id        UUID PRIMARY KEY,
  title_type      ENUM('movie', 'series', 'documentary'),
  name            TEXT NOT NULL,
  original_lang   VARCHAR(5),
  release_year    INT,
  maturity_rating VARCHAR(10),
  duration_min    INT,           -- NULL for series
  synopsis        TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Multi-language metadata
CREATE TABLE title_localizations (
  title_id    UUID REFERENCES titles(title_id),
  locale      VARCHAR(10),       -- e.g., 'en-US', 'ja-JP'
  name        TEXT NOT NULL,
  synopsis    TEXT,
  PRIMARY KEY (title_id, locale)
);

-- Genre/tag associations (many-to-many)
CREATE TABLE title_genres (
  title_id    UUID REFERENCES titles(title_id),
  genre_id    INT REFERENCES genres(genre_id),
  relevance   FLOAT DEFAULT 1.0, -- weighted relevance
  PRIMARY KEY (title_id, genre_id)
);

-- Encoding variants available for each title
CREATE TABLE title_variants (
  variant_id  UUID PRIMARY KEY,
  title_id    UUID REFERENCES titles(title_id),
  codec       VARCHAR(10),       -- 'h264', 'h265', 'vp9', 'av1'
  resolution  VARCHAR(10),       -- '2160p', '1080p', '720p', etc.
  bitrate_kbps INT,
  manifest_url TEXT NOT NULL,    -- S3 path to manifest
  segment_duration_sec FLOAT DEFAULT 4.0
);

-- Viewing history for recommendations
-- Stored in Cassandra for high write throughput
-- Schema shown here conceptually
-- viewing_history (
--   user_id UUID,  (partition key)
--   watched_at TIMESTAMP,  (clustering key DESC)
--   title_id UUID,
--   progress_pct FLOAT,
--   device_type TEXT
-- );`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Search Architecture
                </h3>
                <p>
                  Content search uses a dual-store pattern:{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> is the source of truth for
                  catalog data, while <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> is
                  the search index. Changes in PostgreSQL are propagated to Elasticsearch via{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> CDC (Change Data Capture) events.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔍',
                      title: 'Full-Text Search',
                      desc: <>Title names, actor names, director names, and synopses are indexed in <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> with language-specific analyzers. A search for "stranger" matches "Stranger Things" through tokenization. Typo tolerance ("stranegr things") uses edit distance matching.</>,
                    },
                    {
                      icon: '🏷️',
                      title: 'Faceted Filtering',
                      desc: 'Users can filter by genre, release year, maturity rating, and language. Elasticsearch aggregations power the facet counts (e.g., "Action (234), Comedy (189)") displayed in the UI. Facets are pre-computed and cached in Redis for sub-10ms response.',
                    },
                    {
                      icon: '🎯',
                      title: 'Autocomplete',
                      desc: 'As the user types, prefix suggestions appear within 100ms. Elasticsearch edge-ngram tokenizer indexes partial words. A search for "str" suggests "Stranger Things", "Stripes", "The Staircase". Results are ranked by popularity in the user\'s region.',
                    },
                    {
                      icon: '🌍',
                      title: 'Localized Results',
                      desc: 'Search results are localized per region. A search in Japan returns Japanese titles first, with localized metadata. Elasticsearch multi-language analyzers handle Japanese tokenization (morphological analysis) differently from English (whitespace splitting).',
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
                    <strong>Metadata Caching Strategy</strong>
                    <br />
                    Title metadata is cached aggressively in <TechTooltip techId="redis">Redis</TechTooltip>{' '}
                    because the same titles appear on millions of users' homepages simultaneously. A single
                    Redis lookup for title metadata replaces a PostgreSQL query for each of 20M concurrent
                    users browsing the catalog. Cache TTL is 5 minutes — catalog changes are infrequent, so
                    eventual consistency is acceptable. Cache invalidation is triggered by Kafka events when
                    catalog data changes.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RECOMMENDATION & PERSONALIZATION ============ */}
          <section id="recommendation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Recommendation and Personalization
                </h2>
                <p>
                  Netflix attributes <strong>80% of content watched</strong> to its recommendation system.
                  It is not an add-on feature — it is the core product. Without effective recommendations,
                  users would spend more time searching than watching, leading to churn.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Recommendation Architecture Overview
                </h3>
                <p>
                  The recommendation system operates in three layers, each with different latency and
                  freshness requirements:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Computation</th>
                        <th>Latency</th>
                        <th>Freshness</th>
                        <th>Technology</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Offline (Batch)</td>
                        <td>Train collaborative filtering models, compute user taste profiles</td>
                        <td>Hours</td>
                        <td>Updated daily</td>
                        <td><TechTooltip techId="spark">Apache Spark</TechTooltip> on GPU clusters</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Nearline (Streaming)</td>
                        <td>Update user signals based on recent viewing activity</td>
                        <td>Minutes</td>
                        <td>Near real-time</td>
                        <td><TechTooltip techId="flink">Apache Flink</TechTooltip> consuming from <TechTooltip techId="kafka">Kafka</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online (Real-time)</td>
                        <td>Final ranking and personalization at request time</td>
                        <td>Milliseconds</td>
                        <td>Instant</td>
                        <td>Custom serving layer with <TechTooltip techId="redis">Redis</TechTooltip> feature store</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Collaborative Filtering: The Core Algorithm
                </h3>
                <p>
                  Collaborative filtering works on the principle: "Users who watched similar content in the
                  past will enjoy similar content in the future." Netflix uses a matrix factorization approach:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Build the Interaction Matrix',
                      desc: 'A sparse matrix where rows are users (200M) and columns are titles (17K). Cell values represent interaction strength (watch completion percentage, ratings, replays). Most cells are empty — a user has watched only 100-500 titles out of 17,000.',
                    },
                    {
                      title: 'Matrix Factorization',
                      desc: 'Decompose the 200M x 17K matrix into two lower-rank matrices: User embeddings (200M x 128 dimensions) and Title embeddings (17K x 128 dimensions). Each user and title becomes a 128-dimensional vector capturing latent features (e.g., preference for dark themes, fast pacing, female leads). This is computed daily on Spark GPU clusters.',
                    },
                    {
                      title: 'Score Prediction',
                      desc: 'For a given user, compute the dot product of their embedding with every title embedding. The result is a predicted score for each title. Sort by score to get a ranked recommendation list. The top-200 candidates per user are pre-computed offline and stored in Cassandra.',
                    },
                    {
                      title: 'Online Re-ranking',
                      desc: 'At request time, the pre-computed candidates are re-ranked using real-time signals: time of day, device type, recent viewing history, currently trending titles. A lightweight neural network performs the re-ranking in under 50ms. This ensures recommendations feel fresh even between daily batch updates.',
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

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Not Just Use Real-Time Recommendations?</strong>
                    <br />
                    Computing matrix factorization for 200M users in real time would require enormous GPU
                    resources. Instead, the three-layer architecture (batch + streaming + online) balances
                    freshness with compute cost. The batch layer handles the heavy computation daily. The
                    streaming layer catches recent signals (if a user just watched a horror movie, boost horror
                    recommendations). The online layer adds context (evening viewing might favor dramas over
                    documentaries). This architecture keeps response times under 100ms while maintaining
                    personalization quality.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Homepage Personalization
                </h3>
                <p>
                  The Netflix homepage is not just a list of recommendations — it is a <strong>two-dimensional
                  personalization problem</strong>. The rows are genre categories (which rows appear and in
                  what order is personalized). Within each row, the titles and their ordering are personalized.
                  Even the artwork for each title is personalized — a fan of comedies sees the funny scene
                  from a movie, while an action fan sees the explosion scene from the same movie.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DRM & CONTENT PROTECTION ============ */}
          <section id="drm">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  DRM and Content Protection
                </h2>
                <p>
                  Digital Rights Management (DRM) is a contractual requirement imposed by content studios.
                  Without DRM, Netflix cannot license content from studios like Disney, Warner Bros., or
                  Universal. The DRM system must encrypt content, manage decryption keys, enforce usage
                  rules (e.g., no downloads on rooted devices), and do all of this without adding
                  perceptible latency to playback startup.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-DRM Architecture
                </h3>
                <p>
                  No single DRM system works across all devices. Netflix must support three DRM providers:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>DRM System</th>
                        <th>Provider</th>
                        <th>Platforms</th>
                        <th>Encryption Standard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Widevine</td>
                        <td>Google</td>
                        <td>Android, Chrome, Chromecast, smart TVs</td>
                        <td>CENC (Common Encryption) with AES-128-CTR</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FairPlay</td>
                        <td>Apple</td>
                        <td>iOS, macOS, Apple TV, Safari</td>
                        <td>SAMPLE-AES with CBCS mode</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PlayReady</td>
                        <td>Microsoft</td>
                        <td>Xbox, Windows, some smart TVs</td>
                        <td>CENC (Common Encryption) with AES-128-CTR</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  DRM License Acquisition Flow
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Content Encryption (Offline)',
                      desc: 'During transcoding, each video segment is encrypted using AES-128 with a content key. The content key is unique per title and per encoding variant. Encrypted segments are stored in S3 and served via CDN — even if intercepted, they are useless without the decryption key. The content key itself is encrypted and stored in a key management service (KMS).',
                    },
                    {
                      title: 'License Request (Playback Start)',
                      desc: 'When the user presses play, the client player sends a license request to the DRM Service. The request includes: device attestation (proof the device is legitimate), user authentication token, and the content ID. The DRM Service verifies the user\'s subscription, checks device trust level, and determines maximum allowed quality (e.g., 4K only on L1 Widevine devices).',
                    },
                    {
                      title: 'License Response',
                      desc: 'The DRM Service returns an encrypted license containing: the content decryption key (wrapped with the device\'s public key), usage rules (expiration time, maximum playback window, offline download permissions), and output protection requirements (HDCP level for external displays). Only the intended device can unwrap the key.',
                    },
                    {
                      title: 'Secure Decryption and Playback',
                      desc: 'The client\'s DRM module (running in a Trusted Execution Environment on the device) decrypts the content key and uses it to decrypt video segments in real time as they are played. The decrypted content never leaves the secure hardware boundary — it goes directly from the DRM module to the display output. This prevents screen recording on properly secured devices.',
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
                    <strong>DRM Latency Constraint</strong>
                    <br />
                    The license acquisition round-trip must complete in under <strong>500ms</strong> to meet
                    the 2-second playback start target (the other 1.5 seconds are consumed by manifest fetch,
                    initial segment download, and decoder initialization). This means the DRM Service must
                    be deployed in multiple regions with <TechTooltip techId="redis">Redis</TechTooltip>{' '}
                    caching of recently issued licenses. If a user pauses and resumes within 24 hours, the
                    cached license is reused without a server round-trip.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Device Security Levels
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Security Level</th>
                        <th>Description</th>
                        <th>Max Quality Allowed</th>
                        <th>Example Devices</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>L1 (Hardware)</td>
                        <td>All crypto operations in TEE (Trusted Execution Environment)</td>
                        <td>4K HDR</td>
                        <td>Modern smart TVs, Pixel phones, Apple devices</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>L2 (Partial)</td>
                        <td>Crypto in TEE but decryption in software</td>
                        <td>1080p</td>
                        <td>Some Android devices, older smart TVs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>L3 (Software)</td>
                        <td>All operations in software (no hardware protection)</td>
                        <td>480p</td>
                        <td>Chrome browser on desktop, rooted devices</td>
                      </tr>
                    </tbody>
                  </table>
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
                  The API is the contract between the client player and the backend services. Netflix uses
                  a mix of REST for catalog/browse operations and{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> for internal service-to-service
                  communication. All external APIs are versioned and authenticated via JWT tokens.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core Endpoints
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
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/browse</code></td>
                        <td>Fetch personalized homepage</td>
                        <td>Returns rows of title cards with pre-computed recommendations. Cursor-based pagination for infinite scroll. Cached in Redis per user with 5-minute TTL.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/titles/:id</code></td>
                        <td>Get title details</td>
                        <td>Returns metadata, available variants, similar titles. Heavy Redis caching — same title served to millions of users. Cache invalidation via Kafka on metadata changes.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/playback/start</code></td>
                        <td>Initialize playback session</td>
                        <td>Returns: manifest URL (pointing to best OCA), DRM license server URL, session token. Playback Service selects optimal CDN node based on client IP, device type, and OCA load.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/playback/heartbeat</code></td>
                        <td>Report playback progress</td>
                        <td>Client sends every 30 seconds with: watch position, current bitrate, buffer health, rebuffering count. Enables resume-from-where-you-left-off and QoS monitoring.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/search?q=...</code></td>
                        <td>Search content catalog</td>
                        <td>Routed to Elasticsearch. Returns ranked results with autocomplete suggestions. Results personalized by viewing history and region.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/drm/license</code></td>
                        <td>Acquire DRM license</td>
                        <td>Client sends device attestation and content ID. Server returns encrypted license with decryption keys and usage rules. Must complete in under 500ms.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Playback Session Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "session_id": "sess_a1b2c3d4e5",
  "title_id": "tt_netflix_001",
  "manifest": {
    "dash_url": "https://oca-us-east-42.nflxvideo.net/manifest/tt_001.mpd",
    "hls_url": "https://oca-us-east-42.nflxvideo.net/manifest/tt_001.m3u8"
  },
  "drm": {
    "widevine_url": "https://drm.netflix.com/v1/wv/license",
    "fairplay_url": "https://drm.netflix.com/v1/fp/license",
    "playready_url": "https://drm.netflix.com/v1/pr/license"
  },
  "cdn_fallbacks": [
    "oca-us-east-17.nflxvideo.net",
    "oca-us-east-33.nflxvideo.net"
  ],
  "resume_position_ms": 1834500,
  "max_quality": "2160p",
  "audio_tracks": ["en-5.1", "en-stereo", "es-5.1", "ja-stereo"],
  "subtitle_tracks": ["en", "es", "ja", "fr", "de", "pt-BR"],
  "server_timestamp": "2026-02-15T20:30:00Z"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why CDN Fallbacks in the Response?</strong>
                    <br />
                    The response includes backup OCA addresses so the player can automatically switch if the
                    primary OCA becomes unavailable mid-stream. This eliminates a server round-trip to the
                    Playback Service for failover — the player handles it locally in under 100ms. At Netflix
                    scale, even rare OCA failures (0.01%) affect thousands of users, so seamless failover is
                    critical for the "zero rebuffering" goal.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA FLOW ============ */}
          <section id="dataflow">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Data Flow: End-to-End Playback Lifecycle
                </h2>
                <p>
                  Let us trace a complete viewing session from the moment a user presses play to the video
                  appearing on screen. Understanding this end-to-end flow demonstrates how all components
                  work together.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'T+0ms: User Presses Play',
                      desc: 'Client sends POST /api/v1/playback/start with title_id, device info, and auth token. Request hits the API Gateway, which validates the JWT and routes to the Playback Service.',
                    },
                    {
                      title: 'T+50ms: Playback Service Processes Request',
                      desc: <>Playback Service checks subscription status (Redis cache, 1ms). Looks up available encoding variants for the title (<TechTooltip techId="redis">Redis</TechTooltip> cache, 1ms). Selects the optimal OCA based on client IP geolocation and real-time OCA health metrics. Generates a session token and returns manifest URL, DRM endpoints, and CDN fallbacks.</>,
                    },
                    {
                      title: 'T+100ms: DRM License Acquisition',
                      desc: 'Client sends device attestation to the DRM Service. Service verifies device trust level, generates content decryption key wrapped with device public key, and returns the license. The decryption key is loaded into the device\'s secure hardware module.',
                    },
                    {
                      title: 'T+200ms: Manifest Fetch',
                      desc: 'Client fetches the DASH/HLS manifest from the assigned OCA. The manifest lists all available quality levels with segment URLs. The ABR algorithm selects an initial bitrate (typically 720p-1080p depending on measured network speed from previous sessions).',
                    },
                    {
                      title: 'T+300ms: First Segment Download',
                      desc: 'Client requests the first video segment (4 seconds of content) from the OCA. The OCA serves it from SSD storage (or RAM for hot content) with sub-5ms disk latency. The encrypted segment is decrypted by the DRM module and passed to the video decoder.',
                    },
                    {
                      title: 'T+800ms-1.5s: Playback Begins',
                      desc: 'Video appears on screen. The player immediately begins downloading the next 2-3 segments to build buffer headroom. ABR algorithm starts measuring actual throughput and adjusts quality. If initial measurement shows 25 Mbps available, it upgrades to 4K.',
                    },
                    {
                      title: 'T+1.5s+: Steady-State Streaming',
                      desc: <>The player continuously: (1) downloads segments 30-120 seconds ahead, (2) adjusts quality per ABR algorithm, (3) sends heartbeat events every 30 seconds to the Playback Service. Heartbeats are published to <TechTooltip techId="kafka">Kafka</TechTooltip> for real-time analytics and recommendation engine updates.</>,
                    },
                    {
                      title: 'Session End: Progress Persistence',
                      desc: <>When the user stops watching, a final heartbeat records the exact watch position. This is written to <TechTooltip techId="cassandra">Cassandra</TechTooltip> (viewing history) and the user's profile cache in Redis. When the user opens Netflix on any device, the "continue watching" row shows the exact resume point.</>,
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

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Latency Budget Breakdown</strong>
                    <br />
                    The 2-second playback start target is distributed as: API Gateway + Playback Service (100ms),
                    DRM license (150ms), manifest fetch (100ms), first segment download (500-1000ms), decoder
                    initialization (150-300ms). Each component has a strict latency budget. If any component
                    exceeds its budget, the entire playback start experience degrades. This is why every
                    component is optimized independently and monitored with{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> p99 latency dashboards on{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip>.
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
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first if a new season of Squid Game drops?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CDN Thundering Herd</td>
                        <td>Millions of users start streaming a new release simultaneously at midnight</td>
                        <td>Pre-fill OCAs with the new content 24 hours before release. Stagger release times by region. Request coalescing at edge for duplicate segment requests.</td>
                        <td>Cache misses overwhelm origin S3. Playback start times spike to 10+ seconds. Users see buffering spinners.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OCA Disk I/O Saturation</td>
                        <td>Too many concurrent streams on a single OCA exhaust SSD read IOPS</td>
                        <td>OS page cache keeps hot segments in RAM. CDN steering distributes load across OCAs. Automatic traffic shedding redirects overflow to backup OCAs.</td>
                        <td>Segment download times increase, triggering ABR downgrades. Users see quality drops on a popular OCA.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DRM License Service Overload</td>
                        <td>Every new playback session requires a license. Spike in new sessions during prime time.</td>
                        <td>License caching — reuse licenses for the same user+title for 24 hours. Multi-region deployment. Circuit breaker with graceful degradation (allow playback with cached license if service is down).</td>
                        <td>License acquisition fails. Users cannot start playback. This is a P0 incident.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transcoding Queue Backlog</td>
                        <td>Multiple new titles uploaded simultaneously before a major release slate</td>
                        <td>Priority queue with business-critical titles getting more GPU resources. Elastic GPU fleet using spot instances. Can burst to 10x normal capacity in minutes.</td>
                        <td>New titles are not available on release day. Studio contracts may have SLA penalties for late availability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendation Service Latency</td>
                        <td>Complex ML models take too long under peak load</td>
                        <td>Pre-computed recommendations stored in Redis. Online re-ranking is lightweight. If re-ranking times out, serve pre-computed results without re-ranking (graceful degradation).</td>
                        <td>Homepage loads slowly or shows generic (non-personalized) rows. User engagement drops.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Viewing event consumers cannot keep up with the event volume during peak viewing hours</td>
                        <td>Auto-scale consumer groups. Increase Kafka partition count for parallelism. <TechTooltip techId="kafka">Kafka</TechTooltip> retains events for 7 days — no data loss. Non-critical consumers can lag safely.</td>
                        <td>Recommendation updates are delayed. "Continue watching" positions are stale. Analytics dashboards show gaps.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the thundering herd problem on new releases demonstrates you
                    understand real-world operational challenges. Say: "The biggest risk in this design is
                    a global premiere event like Squid Game Season 2, where 10M+ users press play within
                    minutes. Here is how the CDN pre-fill and request coalescing mitigate it..." This
                    instantly signals senior-level operational thinking.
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
                  Every architectural decision is a trade-off. The mark of a senior engineer is not
                  making the "right" choice — it is being able to <strong>articulate what you are giving up
                  and why the trade-off is worth it</strong> given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-transcode all variants (offline)</td>
                        <td>Sub-second segment delivery, no compute at serving time, CDN-friendly</td>
                        <td>Massive storage cost (~10 TB per title x 17K titles = 170 PB), long processing time per title</td>
                        <td>Storage costs $0.023/GB/month on S3. Real-time transcoding for 20M concurrent viewers would require millions of GPUs — orders of magnitude more expensive. Store once, serve billions of times.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom CDN (Open Connect) vs. third-party</td>
                        <td>Eliminated $1B+/year CDN costs, ISP-level latency, full control over cache strategy</td>
                        <td>Massive upfront investment in hardware and ISP partnerships, operational complexity</td>
                        <td>At 15% of global bandwidth, third-party CDN costs are prohibitive. Netflix amortized the Open Connect investment within 2 years and now saves billions annually.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-title encoding (vs. fixed ladder)</td>
                        <td>20% bandwidth savings, better visual quality at lower bitrates</td>
                        <td>More complex transcoding pipeline, per-title analysis step adds processing time</td>
                        <td>20% bandwidth savings at Netflix scale = tens of millions of dollars per year in CDN and ISP costs. The additional transcoding complexity is a one-time investment per title.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multiple codecs (H.264, H.265, VP9, AV1)</td>
                        <td>Best quality per device, royalty-free options (VP9, AV1) reduce licensing costs</td>
                        <td>4x storage per title, more complex client-side codec negotiation</td>
                        <td>AV1 saves 50% bandwidth vs H.264 on supported devices. With billions of viewing hours, the bandwidth savings far exceed the incremental storage and engineering cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Three-layer recommendation (batch + stream + online)</td>
                        <td>Fresh recommendations, manageable compute costs, sub-100ms response time</td>
                        <td>System complexity, three codebases to maintain, potential consistency gaps between layers</td>
                        <td>Pure real-time recommendations for 200M users would require impractical GPU resources. Pure batch would serve stale recommendations. The hybrid is the only architecture that balances freshness and cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency for viewing history</td>
                        <td>High write throughput in Cassandra, multi-region replication without coordination</td>
                        <td>A user switching devices may see a slightly outdated "continue watching" position for 1-2 seconds</td>
                        <td>Strong consistency would require synchronous cross-region writes — adding 100ms+ latency to every heartbeat. Users tolerate a 1-second resume offset. They do not tolerate a 100ms slower playback experience.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The Netflix streaming platform is primarily an <strong>AP system</strong> (Availability +
                    Partition Tolerance). During a network partition between regions, all regions continue
                    serving content (availability), but recommendation updates and viewing history may be
                    temporarily out of sync (consistency sacrifice). This is the correct trade-off: a user
                    seeing slightly stale recommendations is acceptable; the app being unavailable is not.
                    <br /><br />
                    Exception: DRM license validation is a <strong>CP subsystem</strong>. If the license
                    service cannot verify a device's entitlement, playback must be denied — serving content
                    to unauthorized devices would violate studio contracts and could result in content being
                    pulled from the platform entirely.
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
                  <li><span>1.</span>"Netflix Open Connect" - Netflix Partner Help Center (official CDN documentation)</li>
                  <li><span>2.</span>"Per-Title Encode Optimization" - Netflix Tech Blog (bitrate ladder optimization)</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters on replication, partitioning, and stream processing</li>
                  <li><span>4.</span>"System Design Interview Vol. 2" by Alex Xu — Chapter on Video Streaming System Design</li>
                  <li><span>5.</span>"High Quality Video Encoding at Scale" - Netflix Tech Blog (transcoding pipeline architecture)</li>
                  <li><span>6.</span>"Toward a Practical Perceptual Video Quality Metric" - Netflix (VMAF quality metric)</li>
                  <li><span>7.</span>"The Netflix Recommender System" - ACM (collaborative filtering at scale)</li>
                  <li><span>8.</span>"Adaptive Streaming at Netflix" - Netflix Tech Blog (ABR algorithm design)</li>
                  <li><span>9.</span>"Zuul 2: The Netflix Journey to Asynchronous, Non-Blocking Systems" - Netflix Tech Blog</li>
                  <li><span>10.</span>"Keystone Real-time Stream Processing Platform" - Netflix Tech Blog (Kafka/Flink infrastructure)</li>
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
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'nginx', name: 'Nginx', icon: '🔄' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'flink', name: 'Apache Flink', icon: '🌊' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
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

export default VideoStreamingPlatform;
