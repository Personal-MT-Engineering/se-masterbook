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
  { id: 'entity-modeling', label: 'Entity & Relationship Modeling' },
  { id: 'graph-storage', label: 'Graph Storage Engine' },
  { id: 'query-processing', label: 'Query Processing & Traversal' },
  { id: 'ingestion-pipeline', label: 'Extraction & Ingestion Pipeline' },
  { id: 'reasoning-engine', label: 'Reasoning & Inference Engine' },
  { id: 'search-ai-integration', label: 'Search & AI Integration' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function KnowledgeGraphSystem() {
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
            <h1 className="problem-detail__title">Design a Knowledge Graph System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Amazon, Microsoft, LinkedIn</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--ai">AI Architecture</span>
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
                    <span className="summary-box__item-value">Design a scalable knowledge graph that stores billions of entities and trillions of relationships with sub-second query latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10B+ entities, 1T+ edges, 500K+ queries/sec, 100M+ daily ingested facts</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Entity resolution, distributed graph traversal, ontology evolution, real-time inference</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Neo4j/Custom Graph Store, Kafka, Spark, Elasticsearch, Redis, Embedding Models</span>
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
                  A Knowledge Graph is a structured representation of real-world entities and the relationships
                  between them. Unlike traditional relational databases that store data in rigid tables, knowledge
                  graphs model data as a flexible network of nodes (entities) and edges (relationships), each
                  enriched with properties and semantic types. Google introduced the concept publicly in 2012
                  with the phrase "things, not strings," fundamentally changing how search engines understand
                  the world.
                </p>
                <p>
                  Today, knowledge graphs power some of the most critical systems in technology.{' '}
                  <strong>Google's Knowledge Graph</strong> contains over 500 billion facts about 5 billion
                  entities, powering search panels, Google Assistant, and YouTube recommendations.{' '}
                  <strong>Meta's Social Graph</strong> encodes relationships between 3 billion users.{' '}
                  <strong>Amazon's Product Graph</strong> links billions of products with attributes, reviews,
                  and purchase patterns. <strong>LinkedIn's Economic Graph</strong> maps 1 billion members to
                  companies, skills, and job openings.
                </p>
                <p>
                  Designing a knowledge graph system is one of the most challenging system design problems
                  because it sits at the intersection of <strong>distributed systems</strong>,{' '}
                  <strong>database engineering</strong>, <strong>natural language processing</strong>, and{' '}
                  <strong>machine learning</strong>. It tests your ability to handle graph-specific challenges
                  like multi-hop traversals, entity disambiguation, schema evolution, and real-time inference
                  at planetary scale.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    When asked to "Design a Knowledge Graph," clarify the domain immediately. A general-purpose
                    knowledge graph (like Google's) is vastly different from a domain-specific one (like a
                    biomedical ontology). The scope determines whether you focus on extraction pipelines,
                    graph storage, or query optimization. Ask: "Is this a general web-scale KG or a
                    domain-specific one?"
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
                  mental model a senior engineer uses to approach a knowledge graph system.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Before thinking about graph databases or NLP pipelines, ask: <strong>what does the system
                  actually do?</strong> A knowledge graph, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> Structured and unstructured data sources are processed to extract entities and relationships (facts).</li>
                  <li><strong>Store path:</strong> Entities, relationships, and their properties are persisted in a graph structure that supports efficient traversal.</li>
                  <li><strong>Query path:</strong> Users and downstream systems query the graph for specific facts, patterns, or multi-hop traversals.</li>
                  <li><strong>Reason path:</strong> The system infers new facts from existing ones using rules, embeddings, or learned models.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: the knowledge graph has a <strong>high write
                  complexity but even higher read complexity</strong>. Writing a single fact (e.g., "Albert Einstein
                  was born in Ulm") is straightforward. But answering "Find all Nobel Prize winners who studied
                  at universities in Germany and collaborated with physicists who later worked in the United States"
                  requires traversing potentially millions of nodes across multiple relationship types. This
                  observation drives the architecture toward aggressive indexing and caching of traversal patterns.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When you start by identifying the four core paths (ingest, store, query, reason) and their
                    relative complexity, the interviewer knows you understand that a knowledge graph is not
                    just "a database with relationships." The reasoning and inference layer is what distinguishes
                    it from a generic graph database.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity to know where
                  to spend our design time:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It's Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Graph Traversal</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Multi-hop queries across a partitioned graph require cross-shard communication. A 3-hop query on 10B nodes can touch millions of partitions. No single machine can hold the full graph in memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Entity Resolution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Determining that "J.F. Kennedy," "John F. Kennedy," "JFK," and "the 35th President" all refer to the same entity. Requires fuzzy matching, context analysis, and human-in-the-loop verification at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ontology Evolution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>The schema must evolve without downtime. Adding a new relationship type or modifying entity hierarchies must not break existing queries or require reindexing trillions of edges.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Knowledge Extraction from Text</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>NLP pipelines must extract structured triples from unstructured text with high precision. Low precision pollutes the graph; low recall misses critical facts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inference & Reasoning</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Deriving new facts from existing ones (e.g., transitive closure, type inheritance). Computationally expensive but well-understood algorithms exist.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API & Query Language</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low-Medium</td>
                        <td>Exposing graph data via SPARQL, Cypher, or GraphQL. The query language itself is standardized; the challenge is efficient query planning.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Distributed graph traversal and entity resolution are where 60%
                  of the design effort should go. These are the problems that break naive implementations and
                  are where interviewers probe deepest.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10B entities with 1T edges</strong> — Average 100 edges per entity. At ~500 bytes per
                    entity and ~200 bytes per edge, the raw graph is ~5TB (entities) + ~200TB (edges) = ~205TB.
                    No single machine holds this. We need distributed graph storage with intelligent partitioning.
                  </li>
                  <li>
                    <strong>500K queries/sec with sub-100ms P99</strong> — A 3-hop traversal touching 10K nodes
                    cannot scan random disk pages. The working set must be in memory or on NVMe SSDs with
                    aggressive caching of hot subgraphs.
                  </li>
                  <li>
                    <strong>100M new facts/day</strong> — ~1,150 writes/sec sustained. Not extreme, but each
                    write triggers entity resolution, index updates, and potential inference cascades.
                    The write amplification factor is 10-50x.
                  </li>
                  <li>
                    <strong>Global availability</strong> — Knowledge graphs power search, assistants, and
                    recommendations worldwide. Multi-region replication with eventual consistency for reads
                    and a single leader region for writes is the standard pattern.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use a
                    native graph store instead of a relational database with JOIN tables not because graph
                    databases are "cooler," but because a 5-hop JOIN across tables with 1 trillion rows
                    would require scanning terabytes of intermediate results. The index-free adjacency
                    property of native graph stores makes each hop O(1) per neighbor, reducing a 5-hop
                    query from minutes to milliseconds.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  We evaluate architecture options based on our constraints:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Graph DB</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>A single Neo4j instance handles ~34B nodes with Enterprise edition but cannot serve 500K QPS. Vertical scaling has hard limits. Single point of failure is unacceptable for production.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RDB + Graph Overlay</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Store entities in PostgreSQL, relationships in adjacency tables. Works for shallow queries (1-2 hops) but multi-hop traversals degrade exponentially due to JOIN cost. Not viable for our query patterns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Graph + Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Partition the graph across shards with locality-aware placement. Separate services for ingestion, storage, query, and reasoning. Each scales independently. The ingestion pipeline needs GPU instances for NLP; the query engine needs high-memory instances for caching.</td>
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
                      desc: 'Identify the major services: Ingestion Pipeline, Entity Resolution Service, Graph Store, Query Engine, Reasoning Engine, API Gateway. Draw the data flow between them.',
                    },
                    {
                      title: 'Deep-Dive the Graph Storage Layer',
                      desc: 'Design the partitioning strategy, index structures, and replication model. This is the heart of the system — everything depends on how efficiently we store and traverse the graph.',
                    },
                    {
                      title: 'Entity & Ontology Modeling',
                      desc: 'Define the schema: entity types, relationship types, property schemas, and how the ontology evolves over time without breaking existing data.',
                    },
                    {
                      title: 'Query Engine & Traversal Optimization',
                      desc: 'Design the query planner, traversal strategies (BFS/DFS), and caching layers. Multi-hop queries are the performance bottleneck.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Verify storage capacity, memory requirements for caching, network bandwidth for cross-shard traversals, and throughput under peak load.',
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
                    Many candidates jump straight to "use Neo4j" without explaining why a graph database is
                    needed at all. Always start from the access patterns: "Our queries require 3-5 hop
                    traversals across heterogeneous relationship types. In a relational model, each hop is a
                    JOIN. A 5-way JOIN across tables with billions of rows is computationally infeasible.
                    A native graph store with index-free adjacency reduces each hop to a pointer chase — O(1)
                    per neighbor regardless of total graph size."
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 20, marginBottom: 16 }}>
                  Functional Requirements
                </h3>
                <div className="grid grid--2">
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Entity Management</h4>
                    <ul className="inline-list" style={{ fontSize: '0.92rem' }}>
                      <li>Create, read, update, and delete entities with typed properties</li>
                      <li>Support hierarchical entity types (Person → Scientist → Physicist)</li>
                      <li>Entity deduplication and merging across data sources</li>
                      <li>Version history for entity attributes</li>
                    </ul>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Relationship Management</h4>
                    <ul className="inline-list" style={{ fontSize: '0.92rem' }}>
                      <li>Typed, directed relationships with properties (e.g., workedAt with startDate, endDate)</li>
                      <li>Support for relationship cardinality constraints</li>
                      <li>Temporal relationships (valid time ranges)</li>
                      <li>Provenance tracking: source, confidence score, extraction method</li>
                    </ul>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Query & Traversal</h4>
                    <ul className="inline-list" style={{ fontSize: '0.92rem' }}>
                      <li>Multi-hop graph traversal (up to 6 hops)</li>
                      <li>Pattern matching across entity and relationship types</li>
                      <li>Aggregation queries (shortest path, connected components)</li>
                      <li>Full-text search on entity names and properties</li>
                    </ul>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Knowledge Extraction</h4>
                    <ul className="inline-list" style={{ fontSize: '0.92rem' }}>
                      <li>Ingest structured data (databases, APIs, CSV/JSON)</li>
                      <li>Extract triples from unstructured text (NER + relation extraction)</li>
                      <li>Entity resolution: link mentions to canonical entities</li>
                      <li>Confidence scoring and human-in-the-loop validation</li>
                    </ul>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Non-Functional Requirements
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Requirement</th>
                        <th>Target</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Latency (1-hop)</td>
                        <td>P99 &lt; 10ms</td>
                        <td>Powers real-time search results and autocomplete. Users expect instant responses.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Latency (3-hop)</td>
                        <td>P99 &lt; 100ms</td>
                        <td>Multi-hop queries serve recommendation engines and knowledge panels. Must complete within a single page load.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Throughput</td>
                        <td>500K QPS</td>
                        <td>Aggregated demand from search, assistant, recommendations, and internal tools.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingestion Throughput</td>
                        <td>100M facts/day</td>
                        <td>Continuous extraction from web crawl, partner feeds, and user-generated content.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Availability</td>
                        <td>99.99%</td>
                        <td>Downtime directly impacts search quality and assistant accuracy for billions of users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Freshness</td>
                        <td>&lt; 5 min for critical facts</td>
                        <td>Breaking news, stock price changes, and election results must propagate quickly.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CAPACITY ESTIMATION ============ */}
          <section id="capacity">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔢</span>
                  Capacity Estimation
                </h2>
                <p>
                  Back-of-envelope calculations are essential to validate architectural decisions. Let us
                  derive the numbers for a Google-scale knowledge graph.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Storage Requirements
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Storage Calculation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Entities:
  Count:           10 billion (10^10)
  Avg size:        500 bytes (entity_id + type + properties + metadata)
  Raw storage:     10B × 500B = 5 TB
  With indexes:    5 TB × 3 (primary + type index + name index) = 15 TB
  With replicas:   15 TB × 3 (replication factor) = 45 TB

Edges (Relationships):
  Count:           1 trillion (10^12)
  Avg size:        200 bytes (src + dst + type + properties + provenance)
  Raw storage:     1T × 200B = 200 TB
  With indexes:    200 TB × 2.5 (forward + reverse + type index) = 500 TB
  With replicas:   500 TB × 3 = 1.5 PB

Embedding Vectors:
  Entity embeddings: 10B × 768 dims × 4 bytes = 30 TB
  With replicas:     30 TB × 3 = 90 TB

Total Storage:     ~1.6 PB (with indexes and replication)
Annual Growth:     ~15% (~240 TB/year)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Throughput Requirements
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Throughput Calculation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Read Path:
  Search queries:       200K QPS (entity lookups for search panels)
  Assistant queries:    100K QPS (multi-hop for question answering)
  Recommendation:       150K QPS (graph-based collaborative filtering)
  Internal tools:        50K QPS (analytics, ML feature extraction)
  Total Read QPS:       500K QPS
  Peak (2x average):   1M QPS

Write Path:
  Structured ingestion: 50M facts/day = 578 writes/sec
  NLP extraction:       40M facts/day = 463 writes/sec
  User corrections:     10M facts/day = 116 writes/sec
  Total Write:          ~1,150 writes/sec
  Write amplification:  ~20x (indexes, inference, replication)
  Effective Write Load: ~23K writes/sec

Network Bandwidth:
  Avg query response:   2 KB
  Read bandwidth:       500K × 2 KB = 1 GB/sec
  Cross-shard traffic:  ~5 GB/sec (multi-hop traversal coordination)
  Replication traffic:  ~500 MB/sec`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Infrastructure Estimate
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Instance Type</th>
                        <th>Count</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Graph Store Nodes</td>
                        <td>r6g.16xlarge (512GB RAM, NVMe)</td>
                        <td>~600</td>
                        <td>200 shards × 3 replicas. Each shard holds ~2.5TB of graph data with hot subgraph in memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Engine</td>
                        <td>c6i.8xlarge (32 vCPU, 64GB)</td>
                        <td>~200</td>
                        <td>Stateless query planners and traversal coordinators. CPU-bound for query optimization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingestion Workers</td>
                        <td>p4d.24xlarge (8x A100 GPU)</td>
                        <td>~50</td>
                        <td>NLP model inference for entity extraction and relation detection. GPU-intensive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Layer</td>
                        <td>r6g.4xlarge (128GB RAM)</td>
                        <td>~100</td>
                        <td>Redis cluster for hot entity caching, query result caching, and embedding vector cache.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Index</td>
                        <td>r5.4xlarge (128GB RAM)</td>
                        <td>~80</td>
                        <td>Elasticsearch cluster for full-text entity search and fuzzy matching.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Memory is the Bottleneck</strong>
                    <br />
                    Graph workloads are fundamentally memory-bound, not CPU-bound. A single traversal step
                    is a pointer chase — fast if the neighbor is in cache, 100x slower if it requires a disk
                    read. The goal is to keep the "hot" subgraph (frequently traversed entities and edges) in
                    memory. For a 200TB graph, if 5% is hot, we need 10TB of aggregate RAM across the cluster.
                    With 600 nodes at 512GB each, we have 300TB of RAM — more than enough for the working set.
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
                  <span className="content-section__title-icon">🏛️</span>
                  Why This Architecture
                </h2>
                <p>
                  Before presenting the architecture, let us justify each major decision. Every component
                  exists because the constraints demand it — not because it is conventional.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Why Native Graph Storage (Not RDB)</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      Relational databases store relationships in foreign key columns and resolve them via JOINs.
                      A 4-hop traversal becomes a 4-way JOIN. On tables with billions of rows, the query planner
                      must build hash tables or sort-merge intermediate results — each step multiplies latency.
                      Native graph stores use <strong>index-free adjacency</strong>: each node physically stores
                      pointers to its neighbors. Following a relationship is a direct memory dereference, not a
                      table scan. This makes traversal cost proportional to the result size, not the graph size.
                    </p>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Why Property Graph (Not RDF Triple Store)</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      RDF triple stores (subject-predicate-object) are great for semantic web standards but
                      lack native support for properties on relationships. In our system, a "workedAt" edge
                      carries startDate, endDate, role, and confidence. RDF requires reification (creating
                      a node to represent the edge) which doubles storage and complicates queries.
                      Property graphs natively support key-value pairs on both nodes and edges.
                    </p>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Why Separate Ingestion & Query Paths</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      Ingestion involves GPU-heavy NLP, entity resolution, and batch processing.
                      Querying requires low-latency, high-throughput graph traversals. These workloads have
                      opposite resource profiles (GPU vs. memory, batch vs. real-time). Coupling them means
                      a spike in ingestion degrades query latency. CQRS (Command Query Responsibility
                      Segregation) isolates these concerns.
                    </p>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Why Embedding Index Alongside Graph</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      Traditional graph queries are exact: "find all people who worked at Google." But many
                      real queries are fuzzy: "find companies similar to Google." Vector embeddings encode
                      semantic similarity, enabling approximate nearest neighbor search. The hybrid of
                      structured graph traversal + vector similarity search is what powers modern
                      knowledge-augmented AI systems.
                    </p>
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
                  The following diagram shows the end-to-end architecture of the knowledge graph system,
                  from data ingestion to query serving, including the reasoning and embedding subsystems.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 820" style={{ width: '100%', minWidth: 800, fontFamily: 'system-ui, sans-serif' }}>
                    <defs>
                      <marker id="kg-arrow" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="kg-arrow-green" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#34d399" />
                      </marker>
                      <marker id="kg-arrow-orange" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#fb923c" />
                      </marker>
                      <marker id="kg-arrow-purple" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#a78bfa" />
                      </marker>
                      <linearGradient id="kg-bg-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                      </linearGradient>
                      <filter id="kg-glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <filter id="kg-shadow">
                        <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3" floodColor="#000" />
                      </filter>
                    </defs>

                    {/* Background */}
                    <rect width="1100" height="820" rx="12" fill="url(#kg-bg-gradient)" stroke="#334155" strokeWidth="1" />

                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Knowledge Graph System — High-Level Architecture</text>

                    {/* ===== DATA SOURCES (Row 1) ===== */}
                    <text x="120" y="70" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">DATA SOURCES</text>

                    {/* Web Crawl */}
                    <rect x="20" y="80" width="110" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="75" y="100" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Web Crawl</text>
                    <text x="75" y="118" textAnchor="middle" fill="#64748b" fontSize="9">HTML / Text</text>

                    {/* Structured DBs */}
                    <rect x="145" y="80" width="110" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="200" y="100" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Databases</text>
                    <text x="200" y="118" textAnchor="middle" fill="#64748b" fontSize="9">SQL / NoSQL</text>

                    {/* APIs */}
                    <rect x="270" y="80" width="110" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="325" y="100" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Partner APIs</text>
                    <text x="325" y="118" textAnchor="middle" fill="#64748b" fontSize="9">REST / GraphQL</text>

                    {/* User Input */}
                    <rect x="395" y="80" width="110" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="450" y="100" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">User Edits</text>
                    <text x="450" y="118" textAnchor="middle" fill="#64748b" fontSize="9">Manual Curation</text>

                    {/* ===== INGESTION PIPELINE (Row 2) ===== */}
                    <text x="270" y="165" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">INGESTION PIPELINE</text>

                    {/* Kafka Ingestion Queue */}
                    <rect x="60" y="178" width="140" height="55" rx="8" fill="#1a2e1a" stroke="#34d399" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="130" y="198" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Message Queue</text>
                    <text x="130" y="215" textAnchor="middle" fill="#34d399" fontSize="9">Kafka</text>
                    <text x="130" y="226" textAnchor="middle" fill="#64748b" fontSize="8">100M events/day</text>

                    {/* NLP Extraction */}
                    <rect x="230" y="178" width="140" height="55" rx="8" fill="#2d1b4e" stroke="#a78bfa" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="300" y="198" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">NLP Extraction</text>
                    <text x="300" y="215" textAnchor="middle" fill="#a78bfa" fontSize="9">NER + RE Models</text>
                    <text x="300" y="226" textAnchor="middle" fill="#64748b" fontSize="8">GPU Cluster</text>

                    {/* Entity Resolution */}
                    <rect x="400" y="178" width="140" height="55" rx="8" fill="#2d1b4e" stroke="#a78bfa" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="470" y="198" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Entity Resolution</text>
                    <text x="470" y="215" textAnchor="middle" fill="#a78bfa" fontSize="9">Dedup + Linking</text>
                    <text x="470" y="226" textAnchor="middle" fill="#64748b" fontSize="8">Blocking + ML</text>

                    {/* Arrows from sources to Kafka */}
                    <line x1="75" y1="130" x2="110" y2="178" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#kg-arrow)" opacity="0.7" />
                    <line x1="200" y1="130" x2="140" y2="178" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#kg-arrow)" opacity="0.7" />
                    <line x1="325" y1="130" x2="160" y2="178" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#kg-arrow)" opacity="0.7" />
                    <line x1="450" y1="130" x2="180" y2="178" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#kg-arrow)" opacity="0.7" />

                    {/* Arrows within ingestion pipeline */}
                    <line x1="200" y1="205" x2="230" y2="205" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#kg-arrow-green)" />
                    <line x1="370" y1="205" x2="400" y2="205" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#kg-arrow-purple)" />

                    {/* ===== GRAPH STORE (Row 3 - Center) ===== */}
                    <text x="550" y="275" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">GRAPH STORE CLUSTER</text>

                    {/* Main Graph Store Box */}
                    <rect x="180" y="288" width="420" height="130" rx="10" fill="#0f172a" stroke="#60a5fa" strokeWidth="2" filter="url(#kg-shadow)" />
                    <text x="390" y="310" textAnchor="middle" fill="#60a5fa" fontSize="13" fontWeight="700">Distributed Graph Store</text>

                    {/* Shard 1 */}
                    <rect x="200" y="320" width="90" height="40" rx="6" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="245" y="337" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Shard 1</text>
                    <text x="245" y="352" textAnchor="middle" fill="#64748b" fontSize="8">Partition A-D</text>

                    {/* Shard 2 */}
                    <rect x="305" y="320" width="90" height="40" rx="6" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="350" y="337" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Shard 2</text>
                    <text x="350" y="352" textAnchor="middle" fill="#64748b" fontSize="8">Partition E-K</text>

                    {/* Shard N */}
                    <rect x="410" y="320" width="90" height="40" rx="6" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="455" y="337" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Shard N</text>
                    <text x="455" y="352" textAnchor="middle" fill="#64748b" fontSize="8">Partition ...</text>

                    {/* ... indicator */}
                    <text x="510" y="345" fill="#64748b" fontSize="14" fontWeight="700">...</text>

                    {/* Adjacency Index + Property Store */}
                    <rect x="200" y="370" width="140" height="35" rx="6" fill="#1a2e1a" stroke="#34d399" strokeWidth="1" />
                    <text x="270" y="392" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Adjacency Index (B+ Tree)</text>

                    <rect x="355" y="370" width="140" height="35" rx="6" fill="#1a2e1a" stroke="#34d399" strokeWidth="1" />
                    <text x="425" y="392" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Property Store (LSM)</text>

                    {/* Arrow from Entity Resolution to Graph Store */}
                    <line x1="470" y1="233" x2="390" y2="288" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#kg-arrow-purple)" />
                    <text x="450" y="260" fill="#a78bfa" fontSize="8" fontWeight="500">validated facts</text>

                    {/* ===== EMBEDDING INDEX (Right side) ===== */}
                    <rect x="650" y="288" width="180" height="70" rx="10" fill="#2d1b4e" stroke="#a78bfa" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="740" y="312" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="700">Embedding Index</text>
                    <text x="740" y="330" textAnchor="middle" fill="#a78bfa" fontSize="9">HNSW / FAISS</text>
                    <text x="740" y="345" textAnchor="middle" fill="#64748b" fontSize="8">768-dim vectors, 10B entities</text>

                    {/* Arrow from Graph Store to Embedding Index */}
                    <line x1="600" y1="340" x2="650" y2="330" stroke="#a78bfa" strokeWidth="1.2" markerEnd="url(#kg-arrow-purple)" strokeDasharray="4,3" />

                    {/* ===== REASONING ENGINE (Right side, below embedding) ===== */}
                    <rect x="650" y="378" width="180" height="70" rx="10" fill="#3b1a1a" stroke="#fb923c" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="740" y="400" textAnchor="middle" fill="#fdba74" fontSize="11" fontWeight="700">Reasoning Engine</text>
                    <text x="740" y="418" textAnchor="middle" fill="#fb923c" fontSize="9">Rule Engine + ML</text>
                    <text x="740" y="433" textAnchor="middle" fill="#64748b" fontSize="8">Transitive closure, inference</text>

                    {/* Arrow between Reasoning and Graph Store */}
                    <line x1="650" y1="410" x2="600" y2="380" stroke="#fb923c" strokeWidth="1.2" markerEnd="url(#kg-arrow-orange)" />
                    <line x1="600" y1="395" x2="650" y2="425" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#kg-arrow)" strokeDasharray="4,3" />

                    {/* ===== CACHE LAYER (Row 4) ===== */}
                    <rect x="220" y="450" width="340" height="55" rx="10" fill="#1a2e1a" stroke="#34d399" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="390" y="472" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Cache Layer</text>
                    <text x="390" y="490" textAnchor="middle" fill="#34d399" fontSize="9">Redis Cluster — Hot entities, query results, traversal shortcuts</text>
                    <text x="390" y="500" textAnchor="middle" fill="#64748b" fontSize="8">12TB aggregate memory, 2M ops/sec</text>

                    {/* Arrows Graph Store to Cache */}
                    <line x1="390" y1="418" x2="390" y2="450" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#kg-arrow-green)" />

                    {/* ===== QUERY ENGINE (Row 5) ===== */}
                    <rect x="180" y="535" width="420" height="70" rx="10" fill="#0f172a" stroke="#60a5fa" strokeWidth="2" filter="url(#kg-shadow)" />
                    <text x="390" y="560" textAnchor="middle" fill="#60a5fa" fontSize="13" fontWeight="700">Query Engine</text>

                    <rect x="200" y="570" width="115" height="28" rx="5" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="257" y="588" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Query Parser</text>

                    <rect x="330" y="570" width="115" height="28" rx="5" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="387" y="588" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Query Planner</text>

                    <rect x="460" y="570" width="115" height="28" rx="5" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="517" y="588" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Traversal Exec</text>

                    {/* Arrow Cache to Query Engine */}
                    <line x1="390" y1="505" x2="390" y2="535" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#kg-arrow)" />

                    {/* ===== SEARCH INDEX (Left side) ===== */}
                    <rect x="20" y="540" width="140" height="60" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="90" y="562" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Search Index</text>
                    <text x="90" y="578" textAnchor="middle" fill="#3b82f6" fontSize="9">Elasticsearch</text>
                    <text x="90" y="592" textAnchor="middle" fill="#64748b" fontSize="8">Full-text entity search</text>

                    {/* Arrow Search to Query Engine */}
                    <line x1="160" y1="570" x2="180" y2="570" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#kg-arrow)" strokeDasharray="4,3" />

                    {/* ===== API LAYER (Row 6) ===== */}
                    <rect x="220" y="640" width="340" height="55" rx="10" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="2" filter="url(#kg-shadow)" />
                    <text x="390" y="662" textAnchor="middle" fill="#60a5fa" fontSize="13" fontWeight="700">API Gateway</text>
                    <text x="390" y="680" textAnchor="middle" fill="#93c5fd" fontSize="9">GraphQL + REST + gRPC | Rate Limiting | Auth</text>
                    <text x="390" y="690" textAnchor="middle" fill="#64748b" fontSize="8">500K QPS, P99 &lt; 100ms</text>

                    {/* Arrow Query Engine to API */}
                    <line x1="390" y1="605" x2="390" y2="640" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#kg-arrow)" />

                    {/* ===== CONSUMERS (Row 7) ===== */}
                    <text x="390" y="725" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">CONSUMERS</text>

                    <rect x="60" y="740" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="125" y="760" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Search Engine</text>
                    <text x="125" y="778" textAnchor="middle" fill="#64748b" fontSize="9">Knowledge Panels</text>

                    <rect x="220" y="740" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="285" y="760" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">AI Assistant</text>
                    <text x="285" y="778" textAnchor="middle" fill="#64748b" fontSize="9">Question Answering</text>

                    <rect x="380" y="740" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="445" y="760" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Recommendations</text>
                    <text x="445" y="778" textAnchor="middle" fill="#64748b" fontSize="9">Collaborative Filter</text>

                    <rect x="540" y="740" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="605" y="760" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Analytics</text>
                    <text x="605" y="778" textAnchor="middle" fill="#64748b" fontSize="9">Dashboards / BI</text>

                    {/* Arrows API to consumers */}
                    <line x1="300" y1="695" x2="125" y2="740" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#kg-arrow)" opacity="0.6" />
                    <line x1="350" y1="695" x2="285" y2="740" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#kg-arrow)" opacity="0.6" />
                    <line x1="430" y1="695" x2="445" y2="740" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#kg-arrow)" opacity="0.6" />
                    <line x1="480" y1="695" x2="605" y2="740" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#kg-arrow)" opacity="0.6" />

                    {/* ===== MONITORING (Top right) ===== */}
                    <rect x="870" y="80" width="200" height="90" rx="8" fill="#1a2e1a" stroke="#34d399" strokeWidth="1" filter="url(#kg-shadow)" />
                    <text x="970" y="100" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Observability</text>
                    <text x="970" y="118" textAnchor="middle" fill="#34d399" fontSize="9">Prometheus + Grafana</text>
                    <text x="970" y="134" textAnchor="middle" fill="#64748b" fontSize="8">Latency, throughput, graph stats</text>
                    <text x="970" y="150" textAnchor="middle" fill="#64748b" fontSize="8">Entity count drift, stale fact alerts</text>
                    <text x="970" y="162" textAnchor="middle" fill="#64748b" fontSize="8">Cross-shard traversal heatmap</text>

                    {/* ===== ONTOLOGY MANAGER (Bottom right) ===== */}
                    <rect x="700" y="540" width="180" height="60" rx="8" fill="#3b1a1a" stroke="#fb923c" strokeWidth="1.5" filter="url(#kg-shadow)" />
                    <text x="790" y="562" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="600">Ontology Manager</text>
                    <text x="790" y="578" textAnchor="middle" fill="#fb923c" fontSize="9">Schema Registry</text>
                    <text x="790" y="592" textAnchor="middle" fill="#64748b" fontSize="8">Type hierarchy, constraints</text>

                    {/* Arrow Ontology to Query Engine */}
                    <line x1="700" y1="570" x2="600" y2="570" stroke="#fb923c" strokeWidth="1.2" markerEnd="url(#kg-arrow-orange)" strokeDasharray="4,3" />

                    {/* ===== DATA FLOW LABELS ===== */}
                    <text x="320" y="148" fill="#34d399" fontSize="8" fontWeight="500">raw data</text>
                    <text x="168" y="200" fill="#34d399" fontSize="8" fontWeight="500">events</text>
                    <text x="338" y="200" fill="#a78bfa" fontSize="8" fontWeight="500">triples</text>
                    <text x="390" y="442" fill="#34d399" fontSize="8" fontWeight="500">populate</text>
                    <text x="390" y="528" fill="#60a5fa" fontSize="8" fontWeight="500">lookup</text>
                    <text x="390" y="630" fill="#60a5fa" fontSize="8" fontWeight="500">results</text>

                    {/* Legend */}
                    <rect x="870" y="700" width="200" height="100" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                    <text x="970" y="720" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">Legend</text>
                    <line x1="885" y1="733" x2="920" y2="733" stroke="#60a5fa" strokeWidth="2" />
                    <text x="930" y="737" fill="#94a3b8" fontSize="9">Data flow</text>
                    <line x1="885" y1="753" x2="920" y2="753" stroke="#34d399" strokeWidth="2" />
                    <text x="930" y="757" fill="#94a3b8" fontSize="9">Cache / Queue</text>
                    <line x1="885" y1="773" x2="920" y2="773" stroke="#a78bfa" strokeWidth="2" />
                    <text x="930" y="777" fill="#94a3b8" fontSize="9">ML / Embedding</text>
                    <line x1="885" y1="793" x2="920" y2="793" stroke="#fb923c" strokeWidth="2" />
                    <text x="930" y="797" fill="#94a3b8" fontSize="9">Reasoning / Schema</text>
                  </svg>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Architecture Walkthrough</strong>
                    <br />
                    Data flows top-to-bottom: raw sources enter via <TechTooltip techId="kafka">Kafka</TechTooltip>,
                    pass through NLP extraction and entity resolution, then land in the distributed graph store.
                    The query path flows bottom-to-top: API requests hit the Query Engine, which checks the{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> cache first, then traverses the graph store
                    shards. The Reasoning Engine and Embedding Index sit alongside the graph store, enriching it
                    with inferred facts and semantic similarity capabilities.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ENTITY & RELATIONSHIP MODELING ============ */}
          <section id="entity-modeling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Entity & Relationship Modeling
                </h2>
                <p>
                  The ontology — the schema that defines what types of entities and relationships exist —
                  is the foundation of the knowledge graph. A well-designed ontology enables flexible queries
                  and seamless schema evolution. A poorly designed one creates technical debt that compounds
                  with every billion entities added.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Ontology Design: Type Hierarchy
                </h3>
                <p>
                  We use a hierarchical type system inspired by schema.org but adapted for our scale.
                  Entity types form an inheritance tree:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Ontology Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Entity Type Hierarchy:
  Thing
  ├── Person
  │   ├── Scientist
  │   │   ├── Physicist
  │   │   └── Biologist
  │   ├── Artist
  │   │   ├── Musician
  │   │   └── Actor
  │   └── Politician
  ├── Organization
  │   ├── Company
  │   ├── University
  │   └── Government
  ├── Place
  │   ├── City
  │   ├── Country
  │   └── Landmark
  ├── CreativeWork
  │   ├── Book
  │   ├── Film
  │   └── ScientificPaper
  └── Event
      ├── Election
      ├── War
      └── Conference

Relationship Types:
  BORN_IN(Person → Place, date: Date)
  WORKS_AT(Person → Organization, startDate: Date, endDate: Date?, role: String)
  STUDIED_AT(Person → University, degree: String, field: String)
  AUTHORED(Person → CreativeWork, year: Int)
  LOCATED_IN(Place → Place)          // City → Country
  SUBSIDIARY_OF(Company → Company)
  COLLABORATED_WITH(Person → Person, project: String)
  WON_AWARD(Person → Award, year: Int, category: String)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Entity Data Model
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "entity_id": "e_Q937",
  "canonical_name": "Albert Einstein",
  "types": ["Person", "Scientist", "Physicist"],
  "aliases": ["A. Einstein", "Einstein", "Albert Einstein"],
  "properties": {
    "birth_date": "1879-03-14",
    "death_date": "1955-04-18",
    "nationality": ["German", "Swiss", "American"],
    "fields": ["Theoretical Physics", "Quantum Mechanics"],
    "description": "German-born theoretical physicist"
  },
  "external_ids": {
    "wikidata": "Q937",
    "dbpedia": "Albert_Einstein",
    "freebase": "/m/0jcx"
  },
  "provenance": {
    "sources": ["wikipedia", "wikidata", "manual_curation"],
    "confidence": 0.99,
    "last_verified": "2026-02-15T10:00:00Z"
  },
  "embedding_vector": [0.023, -0.145, 0.891, ...]  // 768 dimensions
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Schema Evolution Strategy
                </h3>
                <p>
                  The ontology must evolve without downtime. We support three types of schema changes:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Change Type</th>
                        <th>Example</th>
                        <th>Strategy</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Additive</td>
                        <td>Add new entity type "Podcast"</td>
                        <td>Register in schema registry. No existing data changes. New entities can immediately use the type.</td>
                        <td style={{ color: '#10b981' }}>Zero downtime</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Modification</td>
                        <td>Add "middleName" property to Person</td>
                        <td>Schema-on-read: old entities return null for the new field. Backfill runs asynchronously to populate existing entities.</td>
                        <td style={{ color: '#f59e0b' }}>Gradual migration</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Destructive</td>
                        <td>Rename "WORKS_AT" to "EMPLOYED_BY"</td>
                        <td>Dual-write period: both old and new names work. Query engine rewrites old name to new. After migration window, deprecate old name.</td>
                        <td style={{ color: '#ef4444' }}>Multi-phase rollout</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Schema-on-Read</strong>
                    <br />
                    Unlike relational databases where ALTER TABLE locks the table, a knowledge graph with
                    10 billion entities cannot afford schema migrations that touch every row. Schema-on-read
                    means the application layer handles missing or new properties gracefully. The schema
                    registry defines what properties <em>can</em> exist, not what <em>must</em> exist. This
                    is analogous to how <TechTooltip techId="mongodb">MongoDB</TechTooltip> handles schema
                    flexibility, but with a formal type system layered on top.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GRAPH STORAGE ENGINE ============ */}
          <section id="graph-storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💾</span>
                  Graph Storage Engine
                </h2>
                <p>
                  The storage engine is the heart of the knowledge graph. It must support efficient
                  traversals, handle trillions of edges, and serve 500K QPS with sub-100ms latency.
                  We evaluate three storage paradigms and derive the optimal design.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Storage Paradigm Comparison
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Paradigm</th>
                        <th>Data Model</th>
                        <th>Traversal Cost</th>
                        <th>Best For</th>
                        <th>Limitation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adjacency List (Property Graph)</td>
                        <td>Nodes store neighbor pointers</td>
                        <td>O(1) per hop (index-free adjacency)</td>
                        <td>Local traversals, pattern matching</td>
                        <td>Harder to partition without cutting edges</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Triple Store (RDF)</td>
                        <td>Subject-Predicate-Object triples</td>
                        <td>O(log N) per hop (index lookup)</td>
                        <td>Semantic web, SPARQL queries, ontology reasoning</td>
                        <td>No native edge properties; reification adds overhead</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Wide-Column (Adjacency Table)</td>
                        <td>Row per node, columns for neighbors</td>
                        <td>O(log N) per hop (row lookup)</td>
                        <td>Simple graphs, social networks</td>
                        <td>Multi-hop requires multiple round trips; no native graph semantics</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Our choice: Adjacency List (Property Graph)</strong> — because our access pattern
                  is dominated by multi-hop traversals. Each hop being O(1) instead of O(log N) compounds
                  across hops. A 5-hop query with average degree 100 touches 10 billion potential paths.
                  The difference between O(1) and O(log N) per hop is the difference between 5ms and 500ms.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  On-Disk Layout
                </h3>
                <p>
                  The storage engine uses three separate stores, each optimized for its access pattern:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Storage Layout</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`1. NODE STORE (Fixed-size records, memory-mapped)
   ┌─────────────┬──────────┬─────────────┬──────────────┬────────────┐
   │ node_id (8B)│ type (4B)│ prop_ptr(8B)│ edge_ptr (8B)│ flags (4B) │
   └─────────────┴──────────┴─────────────┴──────────────┴────────────┘
   Record size: 32 bytes
   10B nodes × 32B = 320 GB (fits in memory across cluster)

2. EDGE STORE (Doubly-linked list per node)
   ┌─────────────┬──────────┬──────────┬──────────┬──────────┬──────────┐
   │ edge_id (8B)│ src (8B) │ dst (8B) │ type (4B)│next_src  │next_dst  │
   │             │          │          │          │  (8B)    │  (8B)    │
   └─────────────┴──────────┴──────────┴──────────┴──────────┴──────────┘
   Record size: 44 bytes
   1T edges × 44B = 44 TB (on NVMe SSD, hot edges cached)

3. PROPERTY STORE (Variable-size, LSM-tree based)
   ┌─────────────┬────────────┬──────────────────────────┐
   │ owner_id(8B)│ key_id (4B)│ value (variable, avg 50B)│
   └─────────────┴────────────┴──────────────────────────┘
   Backed by RocksDB or LevelDB for efficient writes and compaction`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Graph Partitioning Strategy
                </h3>
                <p>
                  Partitioning a graph is fundamentally harder than partitioning a key-value store because
                  relationships cross partition boundaries. We use a <strong>vertex-cut partitioning</strong>{' '}
                  strategy:
                </p>
                <div className="grid grid--2" style={{ marginTop: 12 }}>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Edge-Cut (Traditional)</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      Partition nodes across shards. Edges that cross partitions require remote calls.
                      Problem: high-degree nodes (celebrities, major companies) have edges to millions of
                      partitions, creating hot spots and excessive cross-shard communication.
                    </p>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#34d399', marginBottom: 8, fontSize: '1rem' }}>Vertex-Cut (Our Approach)</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      Partition edges across shards. High-degree nodes are replicated across shards that
                      hold their edges. A node like "Google" exists on 50 shards, but each shard only holds
                      a subset of its edges. This distributes the load for high-degree nodes evenly.
                    </p>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Partitioning Algorithm</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def assign_partition(edge):
    """Vertex-cut: assign edges to minimize vertex replication"""
    src, dst = edge.source, edge.destination

    # Check if either endpoint is already assigned
    src_partitions = get_partitions(src)
    dst_partitions = get_partitions(dst)

    # Prefer partition that already contains both endpoints
    common = src_partitions & dst_partitions
    if common:
        return pick_least_loaded(common)

    # If only one endpoint is assigned, co-locate
    if src_partitions:
        return pick_least_loaded(src_partitions)
    if dst_partitions:
        return pick_least_loaded(dst_partitions)

    # Neither assigned: hash-based assignment
    return hash(src.id + dst.id) % NUM_PARTITIONS`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Replication vs. Partitioning</strong>
                    <br />
                    Each partition is replicated 3 times using Raft consensus for durability. One replica is
                    the leader (handles writes), two are followers (handle reads). This is separate from the
                    vertex-cut replication where a node's data exists across multiple partitions. The
                    distinction: partition replication is for fault tolerance; vertex replication is for
                    load distribution of high-degree nodes.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ QUERY PROCESSING & TRAVERSAL ============ */}
          <section id="query-processing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Query Processing & Traversal
                </h2>
                <p>
                  The query engine translates high-level graph queries (Cypher, SPARQL, or GraphQL) into
                  optimized traversal plans that execute across the distributed graph store. Query optimization
                  is where the system's performance is won or lost.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Query Language Support
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Cypher</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Find Nobel Prize winners who studied at German universities
// and collaborated with physicists who later worked in the US
MATCH (p:Person)-[:WON_AWARD]->(a:Award {name: "Nobel Prize"})
MATCH (p)-[:STUDIED_AT]->(u:University)-[:LOCATED_IN]->(c:Country {name: "Germany"})
MATCH (p)-[:COLLABORATED_WITH]->(collab:Physicist)
MATCH (collab)-[:WORKS_AT]->(org:Organization)-[:LOCATED_IN]->(us:Country {name: "United States"})
RETURN p.name, a.category, u.name, collab.name, org.name
ORDER BY a.year DESC
LIMIT 50`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">SPARQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Equivalent query in SPARQL (RDF-compatible interface)
PREFIX kg: <http://knowledgegraph.example.org/ontology/>

SELECT ?person ?award ?university ?collaborator ?org
WHERE {
  ?person a kg:Person .
  ?person kg:wonAward ?award .
  ?award kg:name "Nobel Prize" .
  ?person kg:studiedAt ?university .
  ?university kg:locatedIn ?country .
  ?country kg:name "Germany" .
  ?person kg:collaboratedWith ?collaborator .
  ?collaborator a kg:Physicist .
  ?collaborator kg:worksAt ?org .
  ?org kg:locatedIn ?us .
  ?us kg:name "United States" .
}
ORDER BY DESC(?award_year)
LIMIT 50`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Query Execution Pipeline
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Parse & Validate',
                      desc: 'Parse Cypher/SPARQL into an abstract syntax tree (AST). Validate entity types and relationship types against the schema registry. Reject queries with invalid types early.',
                    },
                    {
                      title: 'Query Planning (Cost-Based Optimizer)',
                      desc: 'Generate multiple execution plans using cardinality estimation. The optimizer uses statistics (node count per type, average degree per relationship type, selectivity of property filters) to choose the plan with minimum estimated I/O cost.',
                    },
                    {
                      title: 'Partition Routing',
                      desc: 'Determine which graph store shards contain the starting nodes. For pattern queries, identify the most selective starting point (e.g., "Nobel Prize" has fewer nodes than "Person") to minimize traversal fan-out.',
                    },
                    {
                      title: 'Distributed Traversal',
                      desc: 'Execute the traversal plan. For single-partition patterns, execute locally. For cross-partition patterns, use scatter-gather: the coordinator sends sub-traversals to relevant shards and merges results.',
                    },
                    {
                      title: 'Result Assembly & Caching',
                      desc: 'Merge partial results from shards, apply ordering and limits, cache the result. Frequently executed query patterns are cached at the query hash level.',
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
                  Graph Algorithm Support
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Use Case</th>
                        <th>Complexity</th>
                        <th>Implementation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shortest Path (BFS)</td>
                        <td>Find connection between two entities</td>
                        <td>O(V + E) per subgraph</td>
                        <td>Bidirectional BFS from both endpoints, meet in the middle. Reduces search space from O(d^k) to O(d^(k/2)).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PageRank</td>
                        <td>Entity importance scoring</td>
                        <td>O(iterations * E)</td>
                        <td>Computed offline using <TechTooltip techId="spark">Spark</TechTooltip> GraphX. Scores stored as entity properties and refreshed daily.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Community Detection</td>
                        <td>Cluster related entities</td>
                        <td>O(E * log V)</td>
                        <td>Louvain algorithm on graph snapshots. Used for topic clustering and recommendation diversification.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Connected Components</td>
                        <td>Entity resolution verification</td>
                        <td>O(V + E)</td>
                        <td>Union-Find on the entity resolution graph. Disconnected components may indicate missed merges.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>K-Hop Neighbors</td>
                        <td>Context retrieval for AI</td>
                        <td>O(d^k) worst case</td>
                        <td>Bounded BFS with type filters and early termination. Cache hot subgraphs in <TechTooltip techId="redis">Redis</TechTooltip>.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Query Optimization: Start from the Most Selective Node</strong>
                    <br />
                    In the Nobel Prize query above, the optimizer should start from "Nobel Prize" (a single Award
                    node) rather than "Person" (billions of nodes). Starting from the most selective node and
                    expanding outward minimizes the intermediate result set. This is analogous to how relational
                    query optimizers choose the smallest table for the driving side of a nested-loop join.
                    The cardinality estimator maintains histogram statistics per entity type and relationship type.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EXTRACTION & INGESTION PIPELINE ============ */}
          <section id="ingestion-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Knowledge Extraction & Ingestion Pipeline
                </h2>
                <p>
                  The ingestion pipeline transforms raw data from diverse sources into structured knowledge
                  graph facts (entity-relationship-entity triples with properties). This pipeline must
                  process 100M facts per day while maintaining high precision to avoid polluting the graph
                  with incorrect information.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Pipeline Architecture
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Source Connectors',
                      desc: 'Specialized connectors for each data source type: web crawler output (HTML), database CDC streams, API polling, file uploads (CSV/JSON). Each connector normalizes raw data into a common Document format with source metadata.',
                    },
                    {
                      title: 'Document Processing',
                      desc: 'Text extraction, language detection, deduplication (SimHash for near-duplicate detection). Documents are chunked into passages of 512 tokens for efficient NLP processing.',
                    },
                    {
                      title: 'Named Entity Recognition (NER)',
                      desc: 'Transformer-based NER model (fine-tuned BERT) identifies entity mentions in text. Outputs: mention spans with entity type labels (Person, Organization, Location, etc.) and confidence scores.',
                    },
                    {
                      title: 'Relation Extraction',
                      desc: 'Given pairs of entity mentions in a passage, a relation classifier predicts the relationship type. Uses a fine-tuned model trained on distant supervision from existing KG facts.',
                    },
                    {
                      title: 'Entity Resolution & Linking',
                      desc: 'Map extracted mentions to canonical entities in the existing graph. Uses blocking (candidate generation via name similarity) + ranking (ML model scoring on context, type, and co-occurrence features).',
                    },
                    {
                      title: 'Fact Validation & Scoring',
                      desc: 'Score each extracted fact by aggregating evidence from multiple sources. Facts with confidence above threshold (0.85) are auto-ingested. Below threshold, they enter a human review queue.',
                    },
                    {
                      title: 'Graph Writer',
                      desc: 'Validated facts are written to the graph store via a write-ahead log. Batch writes are preferred for throughput. Each write triggers index updates and notifies the reasoning engine for potential inference cascades.',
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
                  Entity Resolution Deep Dive
                </h3>
                <p>
                  Entity resolution is the single most impactful component of the ingestion pipeline.
                  Getting it wrong means either <strong>splitting</strong> (one real-world entity becomes
                  two graph nodes) or <strong>merging</strong> (two different entities become one node).
                  Both corrupt the graph.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class EntityResolver:
    def resolve(self, mention: EntityMention) -> Optional[str]:
        """Resolve a text mention to a canonical entity_id."""

        # Step 1: Blocking — generate candidates (fast, high recall)
        candidates = self.generate_candidates(mention)
        # Uses: trigram index, alias table, type-filtered search
        # Returns ~100 candidates in < 5ms

        # Step 2: Ranking — score candidates (accurate, lower recall ok)
        scored = []
        for candidate in candidates:
            features = self.extract_features(mention, candidate)
            # Features: name similarity (Jaro-Winkler), type match,
            # context overlap, co-occurring entities, popularity
            score = self.ranking_model.predict(features)
            scored.append((candidate, score))

        scored.sort(key=lambda x: x[1], reverse=True)

        # Step 3: Decision
        if scored[0][1] > 0.95:
            return scored[0][0].entity_id  # High confidence match
        elif scored[0][1] > 0.70:
            self.send_to_human_review(mention, scored[:5])
            return None  # Ambiguous — needs human judgment
        else:
            return self.create_new_entity(mention)  # No match found`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Precision-Recall Trade-off in Extraction</strong>
                    <br />
                    High precision (few false positives) means the graph contains reliable facts but misses
                    many true facts. High recall (few false negatives) means the graph is comprehensive but
                    contains noise. For a production knowledge graph, <strong>precision must be prioritized</strong>.
                    A false fact in the graph (e.g., "Einstein was born in France") propagates to search results,
                    AI assistants, and downstream systems. It is far easier to add missing facts later than to
                    remove incorrect ones that have already been cached, indexed, and served to users.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REASONING & INFERENCE ENGINE ============ */}
          <section id="reasoning-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Reasoning & Inference Engine
                </h2>
                <p>
                  The reasoning engine derives new facts from existing ones, filling gaps in the knowledge
                  graph that extraction pipelines miss. It operates in two modes: <strong>rule-based
                  reasoning</strong> (deterministic, explainable) and <strong>embedding-based inference</strong>{' '}
                  (probabilistic, for link prediction).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Rule-Based Reasoning
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Inference Rules</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Transitive closure rules
Rule: LOCATED_IN is transitive
  IF (A)-[:LOCATED_IN]->(B) AND (B)-[:LOCATED_IN]->(C)
  THEN (A)-[:LOCATED_IN]->(C)
  Example: "MIT is in Cambridge" + "Cambridge is in USA" → "MIT is in USA"

# Type inheritance rules
Rule: Subtype inherits parent properties
  IF entity.type = "Physicist" AND Physicist subclassOf Scientist
  THEN entity.type includes "Scientist" AND "Person"

# Inverse relationship rules
Rule: PARENT_OF implies CHILD_OF
  IF (A)-[:PARENT_OF]->(B)
  THEN (B)-[:CHILD_OF]->(A)

# Domain constraint rules
Rule: WORKS_AT implies Person and Organization
  IF (A)-[:WORKS_AT]->(B)
  THEN A.type must include "Person" AND B.type must include "Organization"
  Use: Detect type errors in extracted facts

# Temporal reasoning
Rule: Date consistency
  IF person.birth_date > person.death_date
  THEN flag as inconsistency for review`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Embedding-Based Link Prediction
                </h3>
                <p>
                  Knowledge graph embeddings encode entities and relationships as vectors in a continuous
                  space. We use these embeddings to predict missing links — relationships that likely exist
                  but have not been explicitly extracted.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Scoring Function</th>
                        <th>Strengths</th>
                        <th>Use in Our System</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TransE</td>
                        <td>h + r ≈ t (translation)</td>
                        <td>Simple, fast, good for 1-to-1 relations</td>
                        <td>Baseline model for simple relationships like BORN_IN, CAPITAL_OF</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RotatE</td>
                        <td>h * r ≈ t (rotation in complex space)</td>
                        <td>Handles symmetry, antisymmetry, inversion, composition</td>
                        <td>Primary model for complex relationships like COLLABORATED_WITH</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ComplEx</td>
                        <td>Re(h * r * conjugate(t))</td>
                        <td>Handles symmetric and antisymmetric relations</td>
                        <td>Used for symmetric relations like SIBLING_OF, SIMILAR_TO</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ConvE</td>
                        <td>CNN over reshaped embeddings</td>
                        <td>Higher parameter efficiency, captures complex patterns</td>
                        <td>Ensemble member for final link prediction scoring</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class LinkPredictor:
    def predict_missing_links(self, entity_id: str, relation_type: str, top_k: int = 10):
        """Predict most likely tail entities for (entity, relation, ?)"""

        h = self.entity_embeddings[entity_id]     # 768-dim vector
        r = self.relation_embeddings[relation_type] # 768-dim vector

        # RotatE scoring: h * r should be close to t
        predicted_t = h * r  # element-wise complex multiplication

        # Find nearest entities to predicted_t using FAISS
        distances, indices = self.faiss_index.search(
            predicted_t.reshape(1, -1), top_k * 10  # over-retrieve for filtering
        )

        # Filter: remove existing edges, apply type constraints
        candidates = []
        for idx, dist in zip(indices[0], distances[0]):
            candidate_id = self.index_to_entity[idx]
            if not self.edge_exists(entity_id, relation_type, candidate_id):
                if self.type_compatible(candidate_id, relation_type, "tail"):
                    candidates.append((candidate_id, float(dist)))

        return candidates[:top_k]`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Inference at Scale: Batch vs. Online</strong>
                    <br />
                    Rule-based inference (transitive closure, type inheritance) runs in batch mode using{' '}
                    <TechTooltip techId="spark">Spark</TechTooltip> on a nightly schedule. The full
                    transitive closure of LOCATED_IN produces ~50B inferred edges. These are materialized
                    in the graph store for O(1) query-time access.
                    <br /><br />
                    Embedding-based link prediction runs on-demand when a query returns sparse results.
                    If a user asks "Who else might have collaborated with Einstein?" and the graph has
                    only 5 explicit collaborators, the link predictor suggests 10 more with confidence scores.
                    This is computed in real-time (~50ms) using pre-computed embeddings and FAISS.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SEARCH & AI INTEGRATION ============ */}
          <section id="search-ai-integration">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧩</span>
                  Integration with Search & AI Systems
                </h2>
                <p>
                  A knowledge graph's value is realized through its integration with downstream systems.
                  The three primary consumers are search engines, AI assistants, and recommendation systems.
                  Each has distinct access patterns and latency requirements.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Search Engine Integration: Knowledge Panels
                </h3>
                <p>
                  When a user searches for "Albert Einstein," the search engine queries the knowledge graph
                  to render a structured knowledge panel alongside organic results. This requires:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">GraphQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Knowledge Panel Query (must complete in < 20ms)
query KnowledgePanel($entityId: ID!) {
  entity(id: $entityId) {
    name
    description
    image_url
    types
    properties {
      birth_date
      death_date
      nationality
    }
    relationships(types: ["WORKS_AT", "STUDIED_AT", "WON_AWARD"], limit: 5) {
      type
      target {
        name
        types
      }
      properties
    }
    related_entities(limit: 8) {
      name
      image_url
      relation_description
    }
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  AI Assistant Integration: Knowledge-Grounded QA
                </h3>
                <p>
                  AI assistants use the knowledge graph to ground their responses in verified facts,
                  reducing hallucination. The integration follows a Retrieval-Augmented Generation (RAG)
                  pattern adapted for graph data:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Query Understanding',
                      desc: 'Parse the user\'s natural language question into a structured intent. "When did Einstein win the Nobel Prize?" becomes: entity=Einstein, relation=WON_AWARD, filter=Nobel Prize, requested_property=year.',
                    },
                    {
                      title: 'Subgraph Retrieval',
                      desc: 'Retrieve the relevant subgraph: the entity, its direct neighbors matching the query intent, and 1-hop context. This provides structured facts for the LLM to reason over.',
                    },
                    {
                      title: 'Context Serialization',
                      desc: 'Convert the subgraph into a text format the LLM can consume. Each triple becomes a natural language sentence: "Albert Einstein won the Nobel Prize in Physics in 1921."',
                    },
                    {
                      title: 'Grounded Generation',
                      desc: 'The LLM generates a response using the retrieved facts as context. The response includes citations back to specific KG facts, enabling verification.',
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Recommendation System Integration
                </h3>
                <p>
                  The knowledge graph enables <strong>explainable recommendations</strong> that go beyond
                  collaborative filtering. Instead of "users who liked X also liked Y," the system can
                  provide: "Recommended because this author won the same award and studied at the same
                  university as authors you follow."
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def graph_based_recommendations(user_id: str, item_type: str, limit: int = 20):
    """Generate recommendations using knowledge graph paths."""

    # Get user's interaction history
    liked_entities = get_user_interactions(user_id, "LIKED")

    # Find entities connected through meaningful paths
    recommendations = []
    for entity in liked_entities:
        # 2-hop traversal through shared attributes
        candidates = graph.query("""
            MATCH (liked:Entity {id: $entity_id})
            MATCH (liked)-[r1]->(shared)<-[r2]-(candidate:Entity)
            WHERE candidate.type = $item_type
              AND NOT candidate.id IN $already_seen
              AND r1.type = r2.type  // same relationship type
            RETURN candidate, shared, r1.type as path_type,
                   COUNT(*) as shared_count
            ORDER BY shared_count DESC
            LIMIT 50
        """, entity_id=entity.id, item_type=item_type,
             already_seen=liked_entities)

        for rec in candidates:
            recommendations.append({
                "entity": rec.candidate,
                "explanation": f"Shares {rec.shared_count} {rec.path_type} "
                              f"connections with {entity.name}",
                "score": compute_relevance_score(rec)
            })

    # Deduplicate and re-rank
    return deduplicate_and_rank(recommendations, limit)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  API Design
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Endpoint</th>
                        <th>Description</th>
                        <th>Latency Target</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/entities/:id</code></td>
                        <td>Retrieve entity with properties and direct relationships</td>
                        <td>P99 &lt; 10ms</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/entities/:id/neighbors</code></td>
                        <td>Get k-hop neighbors with type and direction filters</td>
                        <td>P99 &lt; 50ms (2-hop)</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/query</code></td>
                        <td>Execute Cypher/SPARQL query against the graph</td>
                        <td>P99 &lt; 200ms</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/search?q=...</code></td>
                        <td>Full-text entity search with fuzzy matching</td>
                        <td>P99 &lt; 30ms</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/entities</code></td>
                        <td>Create or update an entity (with entity resolution)</td>
                        <td>P99 &lt; 500ms</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/paths?from=...&to=...</code></td>
                        <td>Find shortest path between two entities</td>
                        <td>P99 &lt; 100ms</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/similar</code></td>
                        <td>Find semantically similar entities via embeddings</td>
                        <td>P99 &lt; 50ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Three API Protocols</strong>
                    <br />
                    The API Gateway supports <TechTooltip techId="graphql">GraphQL</TechTooltip>, REST,
                    and <TechTooltip techId="grpc">gRPC</TechTooltip>. GraphQL is ideal for frontend
                    consumers that need flexible field selection (knowledge panels). REST is standard for
                    external partners. gRPC is used for internal service-to-service communication (search
                    engine, recommendation engine) where serialization efficiency and streaming matter.
                    All three share the same backend query engine.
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
                  Scaling a knowledge graph is fundamentally different from scaling a key-value store.
                  The interconnected nature of graph data means partitioning always creates cross-shard
                  edges, and caching must account for traversal locality, not just individual record access.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Horizontal Scaling
                </h3>
                <div className="grid grid--2" style={{ marginTop: 12 }}>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Graph Store Sharding</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      200 partitions across 600 nodes (3x replication). New partitions are added by splitting
                      existing ones based on edge count thresholds. The partition manager monitors shard sizes
                      and triggers automatic rebalancing when skew exceeds 20%.
                    </p>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Query Engine Scaling</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      Stateless query coordinators scale horizontally. Each coordinator can plan and execute
                      queries against any shard. Auto-scaling based on QPS: 200 instances at baseline,
                      up to 500 during peak hours. Scale-up latency is under 60 seconds.
                    </p>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Ingestion Pipeline Scaling</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      <TechTooltip techId="kafka">Kafka</TechTooltip> partitions map to consumer groups.
                      NLP extraction workers scale with GPU availability. Entity resolution uses a dedicated{' '}
                      <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> cluster for blocking
                      queries, scaling independently from the main search index.
                    </p>
                  </div>
                  <div className="card">
                    <h4 style={{ color: '#60a5fa', marginBottom: 8, fontSize: '1rem' }}>Cache Scaling</h4>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                      <TechTooltip techId="redis">Redis</TechTooltip> cluster with consistent hashing.
                      Three cache tiers: L1 (in-process, 1GB per query engine instance), L2 (Redis, 12TB
                      aggregate), L3 (graph store read replicas). Cache hit rates target: L1 40%, L2 35%,
                      only 25% of queries reach the graph store.
                    </p>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Region Deployment
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Region</th>
                        <th>Role</th>
                        <th>Graph Copy</th>
                        <th>Latency to Users</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>US-East (Primary)</td>
                        <td>Leader for writes, full compute</td>
                        <td>Full graph (read-write)</td>
                        <td>&lt; 20ms for US users</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>EU-West</td>
                        <td>Read replica, local ingestion</td>
                        <td>Full graph (read-only, async replicated)</td>
                        <td>&lt; 30ms for EU users</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AP-Southeast</td>
                        <td>Read replica, local ingestion</td>
                        <td>Full graph (read-only, async replicated)</td>
                        <td>&lt; 40ms for APAC users</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  Writes are routed to the primary region and replicated asynchronously to read replicas.
                  Replication lag is typically under 2 seconds but can spike to 30 seconds during bulk
                  ingestion. For critical facts (corrections, deletions), we use synchronous replication
                  to ensure immediate consistency across all regions.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Caching Strategy for Graph Data
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Caching Architecture</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Cache Key Design:
  Entity cache:     entity:{entity_id} → serialized entity + direct edges
  Query cache:      query:{hash(normalized_query)} → result set
  Subgraph cache:   subgraph:{entity_id}:{depth}:{edge_types} → serialized subgraph
  Embedding cache:  emb:{entity_id} → 768-dim float vector

Cache Invalidation:
  - Entity update → invalidate entity:{id} + all subgraph caches containing entity
  - New edge → invalidate both endpoint entities + affected subgraph caches
  - Schema change → invalidate all query caches (conservative)

TTL Strategy:
  - Popular entities (PageRank > 0.001): TTL = 1 hour
  - Normal entities: TTL = 24 hours
  - Query results: TTL = 10 minutes (trade freshness for throughput)
  - Embeddings: TTL = 7 days (recomputed weekly)`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Subgraph Caching: The Key Optimization</strong>
                    <br />
                    The most impactful cache optimization is <strong>subgraph caching</strong>. Instead
                    of caching individual entities and assembling traversal results at query time, we cache
                    entire 2-hop subgraphs for popular entities. When someone queries Einstein's knowledge
                    panel, the entire subgraph (Einstein + 200 direct neighbors + their key properties) is
                    served from a single cache read. This reduces a 200-node traversal to a single Redis GET,
                    cutting P99 from 50ms to 3ms.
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
                  Every distributed system has failure modes. Proactively identifying bottlenecks
                  and designing mitigations demonstrates senior-level engineering thinking.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Scenario</th>
                        <th>Mitigation</th>
                        <th>Without Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Supernode Problem</td>
                        <td>Entity like "United States" has 500M+ edges. Any query touching it becomes a hotspot.</td>
                        <td>Vertex-cut partitioning distributes edges across shards. Query planner detects supernodes and applies edge sampling or type-filtered traversal to limit fan-out.</td>
                        <td>Single shard overwhelmed. Queries involving popular entities timeout. Cascading failures across the cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Shard Traversal Storms</td>
                        <td>Multi-hop query touches entities on 100+ shards, generating thousands of RPC calls.</td>
                        <td>Locality-aware partitioning groups related entities together. Query planner limits traversal depth and parallelizes shard requests with bounded concurrency (max 50 concurrent shard RPCs).</td>
                        <td>Network saturation. Query latency spikes from 50ms to 5 seconds. Downstream services timeout waiting for KG responses.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Entity Resolution Cascade</td>
                        <td>Merging two entities triggers re-evaluation of all their edges, which triggers further merges.</td>
                        <td>Rate limit entity merges to 100/min. Process merge side-effects asynchronously via a dedicated queue. Circuit breaker on cascade depth (max 3 levels).</td>
                        <td>Unbounded cascade consumes all write capacity. Graph store becomes write-locked. Ingestion pipeline backs up for hours.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stale Cache Amplification</td>
                        <td>High-profile entity updated (e.g., CEO change) but cached subgraphs serve stale data for hours.</td>
                        <td>Event-driven invalidation via Kafka. Critical entity updates trigger immediate cache purge across all regions. TTL as a safety net, not primary mechanism.</td>
                        <td>AI assistant serves outdated facts. Search panels show wrong information. User trust erodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inference Explosion</td>
                        <td>New transitive rule added. Materialization generates 100B+ inferred edges, overwhelming storage.</td>
                        <td>Lazy materialization: only compute inferred edges when queried (with caching). Limit materialization to top-1M most-queried entities. Monitor inferred edge count per rule.</td>
                        <td>Storage doubles overnight. Write amplification causes ingestion pipeline to fall behind. Recovery takes days.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NLP Model Drift</td>
                        <td>Extraction model accuracy degrades over time as language patterns shift, injecting incorrect facts.</td>
                        <td>Continuous evaluation against gold-standard test set. Automated quality gates: if precision drops below 0.85, halt auto-ingestion and route all facts to human review.</td>
                        <td>Graph quality silently degrades. Downstream systems serve increasingly inaccurate information. Difficult to detect until user complaints spike.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the supernode problem and cross-shard traversal storms demonstrates
                    you understand graph-specific challenges that do not exist in key-value or document stores.
                    Say: "The biggest risk in a distributed knowledge graph is the supernode problem — entities
                    with millions of edges that become hotspots. Here is how I would mitigate it..." This
                    immediately signals deep graph systems experience.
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
                  Trade-offs & Key Decisions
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
                        <th>Why It's Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Property Graph over RDF</td>
                        <td>Native edge properties, simpler queries, better performance for traversals</td>
                        <td>W3C standard compliance, interoperability with semantic web tools, built-in OWL reasoning</td>
                        <td>Our primary access pattern is traversal-heavy, not reasoning-heavy. Edge properties (confidence, timestamps) are first-class requirements. We add a SPARQL compatibility layer for external consumers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vertex-cut over Edge-cut partitioning</td>
                        <td>Even load distribution for high-degree nodes, no single-shard hotspots</td>
                        <td>Node data replicated across shards, higher storage cost, more complex consistency model</td>
                        <td>Storage is cheap (~$0.023/GB/month). A hotspot on a popular entity (Google, USA) could take down an entire shard and cascade to dependent queries. The replication overhead is 1.5x — far less than the cost of frequent rebalancing with edge-cut.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency for reads</td>
                        <td>Higher read throughput, multi-region deployment without coordination overhead</td>
                        <td>Stale reads possible (up to 2 seconds typical, 30 seconds worst case)</td>
                        <td>Knowledge graph facts change slowly. "Einstein was born in Ulm" does not change. Even for dynamic facts (CEO of company X), a 2-second delay is imperceptible to end users. The alternative — synchronous cross-region replication — would add 100ms+ to every query.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Precision over recall in extraction</td>
                        <td>High-quality graph, trustworthy facts, fewer corrections needed</td>
                        <td>Missing facts, incomplete coverage, slower graph growth</td>
                        <td>A false fact in the graph is served to millions of users via search panels and AI assistants. The cost of a wrong answer (reputational damage, user trust erosion) far exceeds the cost of a missing answer. Missing facts are silently absent; wrong facts are loudly incorrect.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lazy vs. eager inference materialization</td>
                        <td>Bounded storage growth, no inference explosion risk</td>
                        <td>Higher query-time latency for inferred facts, cache dependency</td>
                        <td>Eager materialization of all transitive closure rules would generate 100B+ edges, doubling storage. Most inferred edges are never queried. Lazy computation with caching ensures we only pay the compute cost for actually-requested inferences.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom graph engine over off-the-shelf <TechTooltip techId="neo4j">Neo4j</TechTooltip></td>
                        <td>Full control over partitioning, storage format, query optimization, and scaling behavior</td>
                        <td>Massive engineering investment (years of development), no community ecosystem</td>
                        <td>At Google/Meta scale (10B+ nodes, 1T+ edges, 500K QPS), no off-the-shelf graph database meets all requirements. Neo4j Enterprise scales to ~34B nodes on a single cluster but cannot match the partitioning and multi-region requirements. The build-vs-buy calculus tips toward build at this scale.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Knowledge Graphs</strong>
                    <br />
                    Our knowledge graph is an <strong>AP system</strong> (Availability + Partition Tolerance).
                    During a network partition between US and EU data centers, both regions continue serving
                    queries (availability), but a fact added in the US may not appear in EU queries for several
                    minutes (consistency is sacrificed). This is the correct trade-off: a search engine that
                    returns slightly stale knowledge panels is acceptable. A search engine that returns no
                    knowledge panels is not.
                    <br /><br />
                    Exception: Entity merges and deletions use the primary region as the source of truth with
                    synchronous confirmation. Merging two entities incorrectly is catastrophic — it corrupts
                    all edges connected to both entities. This operation requires strong consistency, even at
                    the cost of higher latency.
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

                <ul className="references-list">
                  <li><span>1.</span>"Introducing the Knowledge Graph: Things, Not Strings" - Google Official Blog (2012)</li>
                  <li><span>2.</span>"TAO: Facebook's Distributed Data Store for the Social Graph" - USENIX ATC 2013</li>
                  <li><span>3.</span>"Knowledge Graphs" by Aidan Hogan et al. — ACM Computing Surveys (comprehensive survey)</li>
                  <li><span>4.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters on graph databases and distributed systems</li>
                  <li><span>5.</span>"Graph Databases" by Ian Robinson, Jim Webber, and Emil Eifrem (O'Reilly) — Neo4j-focused but principles apply broadly</li>
                  <li><span>6.</span>"Knowledge Graph Embedding: A Survey of Approaches and Applications" - IEEE TKDE</li>
                  <li><span>7.</span>"PowerGraph: Distributed Graph-Parallel Computation on Natural Graphs" - OSDI 2012 (vertex-cut partitioning)</li>
                  <li><span>8.</span>"Pregel: A System for Large-Scale Graph Processing" - Google Research (BSP model for graph computation)</li>
                  <li><span>9.</span>"UniKG: A Unified Interoperable Knowledge Graph Database System" - LinkedIn Engineering Blog</li>
                  <li><span>10.</span>"Amazon Neptune: Building a Fast and Reliable Graph Database Service" - AWS re:Invent</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'neo4j', name: 'Neo4j', icon: '🔗' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'graphql', name: 'GraphQL', icon: '📐' },
                    { id: 'grpc', name: 'gRPC', icon: '🔌' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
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

export default KnowledgeGraphSystem;
