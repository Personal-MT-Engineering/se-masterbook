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
  { id: 'parsing', label: 'Query Parsing & AST' },
  { id: 'logical-plan', label: 'Logical Plan & Rewrite Rules' },
  { id: 'cost-model', label: 'Cost Model & Statistics' },
  { id: 'physical-plan', label: 'Physical Plan Selection' },
  { id: 'join-ordering', label: 'Join Ordering Problem' },
  { id: 'adaptive-execution', label: 'Adaptive Query Execution' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function QueryOptimizer() {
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
            <h1 className="problem-detail__title">Design a Query Optimizer</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #37</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">Google, Oracle, Microsoft, CockroachDB, Databricks</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--cloud">Architecture</span>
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
                    <span className="summary-box__item-value">Design a query optimizer that transforms declarative SQL into efficient physical execution plans</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Millions of queries/sec, tables with billions of rows, joins across 10+ tables</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Plan space explosion (N! join orderings), cardinality estimation errors, cost model accuracy</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">AST parsing, logical/physical plan trees, dynamic programming, histograms, adaptive execution</span>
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
                  A query optimizer is the brain of every relational database system. When a user writes a SQL query,
                  they declare <strong>what</strong> data they want, not <strong>how</strong> to retrieve it. The query
                  optimizer bridges this gap by transforming the declarative SQL statement into an efficient
                  physical execution plan that minimizes resource consumption — CPU cycles, disk I/O, memory,
                  and network transfer.
                </p>
                <p>
                  The optimizer in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> evaluates thousands of
                  possible execution strategies for a single query and selects the one with the lowest estimated cost.
                  Oracle's optimizer processes over <strong>1 billion queries per day</strong> across its cloud
                  customers. Google's F1 and Spanner databases optimize queries that span globally distributed
                  shards across continents. CockroachDB's optimizer must handle distributed joins across nodes
                  while maintaining serializable isolation.
                </p>
                <p>
                  This is one of the most intellectually demanding system design problems because it sits at the
                  intersection of <strong>compiler design</strong> (parsing, AST generation), <strong>discrete
                  optimization</strong> (searching an exponential plan space), <strong>statistics</strong> (cardinality
                  estimation), and <strong>systems engineering</strong> (cache-aware algorithms, memory management).
                  Companies like Google, Oracle, Microsoft, CockroachDB, and Databricks ask this question to assess
                  a candidate's ability to reason about complex, multi-layered systems.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    The query optimizer is not just a database internals question. It tests your ability to design
                    a system that makes optimal decisions under uncertainty (imprecise statistics), within strict
                    time budgets (optimization must complete in milliseconds), and across a combinatorially
                    explosive search space. These are the same skills needed for any large-scale system design.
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
                  Designing a query optimizer requires a structured, first-principles approach. Rather than
                  memorizing PostgreSQL internals, we derive the architecture by understanding <strong>what
                  problem each component solves</strong> and <strong>why simpler alternatives fail</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the Fundamental Transformation
                </h3>
                <p>
                  A query optimizer performs a single conceptual task: it transforms a <strong>declarative specification</strong>{' '}
                  (SQL) into an <strong>imperative execution plan</strong> (a tree of physical operators). This is
                  analogous to a compiler transforming high-level source code into machine instructions. The key insight
                  is that there are many valid execution plans for any given query, but their performance can differ
                  by <strong>orders of magnitude</strong> — a poorly optimized join on a billion-row table can take
                  hours instead of milliseconds.
                </p>
                <ul className="inline-list">
                  <li><strong>Input:</strong> A SQL string like "SELECT * FROM orders JOIN customers ON orders.cust_id = customers.id WHERE orders.total &gt; 100"</li>
                  <li><strong>Output:</strong> A physical plan tree specifying exact algorithms — e.g., "Hash Join (Index Scan on customers, Sequential Scan on orders with filter total &gt; 100)"</li>
                  <li><strong>Goal:</strong> Minimize total execution cost (I/O + CPU + memory + network)</li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When you frame the optimizer as a compiler (SQL → plan tree) with a cost-based search over
                    the plan space, the interviewer knows you understand the fundamental abstraction. Most
                    candidates describe it as "choosing indexes" — that is only a tiny fraction of what an
                    optimizer does.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of query optimization are equally difficult. We rank sub-problems to know
                  where to invest our design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Join Ordering</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>For N tables, there are N! possible join orderings. With 10 tables, that is 3,628,800 orderings. With 15 tables, it is over 1 trillion. Exhaustive search is impossible — we need dynamic programming or heuristics.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cardinality Estimation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Estimating how many rows pass through each operator is the foundation of cost estimation. Errors compound multiplicatively through joins — a 2x error per join becomes 1024x error after 10 joins.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost Model Design</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Hard</td>
                        <td>The cost model must accurately reflect real hardware behavior — sequential vs. random I/O, cache effects, parallelism. An inaccurate cost model makes optimal search useless.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Logical Rewrite Rules</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Predicate pushdown, projection pruning, and subquery decorrelation are well-understood transformations, but the interaction between rules can create infinite rewrite loops.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SQL Parsing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood compiler front-end problem. Lexer + parser + semantic analysis. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Join ordering and cardinality estimation are the two hardest problems.
                  Together they determine whether the optimizer produces a plan that runs in 10ms or 10 hours.
                  This is where 70% of our design effort should go.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive the Pipeline Architecture
                </h3>
                <p>
                  The optimizer naturally decomposes into a pipeline of stages, each solving one sub-problem.
                  This is not an arbitrary choice — it mirrors the structure of every production optimizer
                  (PostgreSQL, Oracle, SQL Server, CockroachDB):
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Parsing',
                      desc: 'Transform the SQL string into an Abstract Syntax Tree (AST). This is the front-end. Catches syntax errors early.',
                    },
                    {
                      title: 'Semantic Analysis & Binding',
                      desc: 'Resolve table names, column references, and types against the catalog. Verify that the query is semantically valid. "Does table orders exist? Does it have column cust_id?"',
                    },
                    {
                      title: 'Logical Plan Generation',
                      desc: 'Convert the AST into a tree of logical operators (Scan, Filter, Join, Project, Aggregate). This represents what the query does, not how.',
                    },
                    {
                      title: 'Logical Rewrite / Optimization',
                      desc: 'Apply equivalence-preserving transformations: push predicates down, eliminate redundant projections, decorrelate subqueries. Reduces the plan space before cost-based search.',
                    },
                    {
                      title: 'Physical Plan Enumeration & Cost-Based Selection',
                      desc: 'Enumerate physical implementations for each logical operator (Hash Join vs. Merge Join vs. Nested Loop), estimate costs using statistics, and select the cheapest plan. This is the core of the optimizer.',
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
                    Many candidates describe the optimizer as "it picks the right index." Index selection is only
                    one small decision within physical plan selection. The optimizer also decides join algorithms,
                    join ordering, whether to use sorting or hashing for aggregation, whether to parallelize
                    operators, and whether to materialize intermediate results. Reducing it to index selection
                    shows a shallow understanding.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Two Optimizer Architectures
                </h3>
                <p>
                  Production optimizers follow one of two main architectures:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Architecture</th>
                        <th>Examples</th>
                        <th>Approach</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascades / Volcano</td>
                        <td>SQL Server, CockroachDB, Apache Calcite</td>
                        <td>Top-down, rule-driven exploration. Uses memoization to avoid re-computing equivalent sub-plans. More modular and extensible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>System R / Bottom-Up DP</td>
                        <td>PostgreSQL, MySQL, DB2</td>
                        <td>Bottom-up dynamic programming. Enumerate plans for single tables, then 2-table joins, then 3-table joins, etc. Simpler to implement, well-understood complexity bounds.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Design choice:</strong> We will design a System R-style bottom-up optimizer because it is
                  more intuitive to explain, has clear complexity analysis, and is the foundation that PostgreSQL
                  uses. We will note where Cascades differs and why some systems prefer it.
                </p>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every stage in the pipeline exists because removing it would cause a specific failure mode.
                    Without parsing, we cannot validate syntax. Without logical rewrites, the plan space is
                    unnecessarily large. Without cost estimation, we are guessing. Without physical plan selection,
                    we cannot exploit hardware capabilities. Each layer is load-bearing.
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
                  Before diving into component design, we define what the query optimizer must achieve.
                  In an interview, these requirements scope the problem and drive every subsequent decision.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Parse SQL queries into an Abstract Syntax Tree (AST)</li>
                      <li>Validate queries against the schema catalog (semantic analysis)</li>
                      <li>Generate a logical plan from the AST</li>
                      <li>Apply equivalence-preserving rewrite rules (predicate pushdown, projection pruning)</li>
                      <li>Enumerate physical plan alternatives for each logical operator</li>
                      <li>Estimate cost of each physical plan using table/column statistics</li>
                      <li>Select the plan with minimum estimated cost</li>
                      <li>Support plan caching for repeated queries (prepared statements)</li>
                      <li>Handle subqueries, CTEs, window functions, and set operations</li>
                      <li>Generate EXPLAIN output for query plan visualization</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Optimization latency under 50ms for typical OLTP queries (5-10 tables)</li>
                      <li>Handle OLAP queries with 20+ table joins within 500ms optimization time</li>
                      <li>Cardinality estimates within 10x of actual for 90% of queries</li>
                      <li>Plan quality should be within 2x of true optimal for common query patterns</li>
                      <li>Memory usage bounded — cannot allocate unbounded memory for plan enumeration</li>
                      <li>Graceful degradation — fall back to heuristics if optimization budget is exceeded</li>
                      <li>Statistics must be refreshed without blocking query processing</li>
                      <li>Thread-safe — multiple queries must be optimized concurrently</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Optimization latency under 50ms"</strong> — This budget constraint is critical. For a
                    10-table join, the naive search space is 10! = 3,628,800 orderings, each with multiple join
                    algorithm choices. We cannot evaluate all of them in 50ms. This forces us to use dynamic
                    programming (which exploits optimal substructure to reduce complexity from O(N!) to O(3^N))
                    or heuristics for very large joins.
                    <br /><br />
                    <strong>"Cardinality estimates within 10x of actual"</strong> — This sounds loose, but even 10x
                    errors compound multiplicatively through multi-way joins. If each join introduces a 3x estimation
                    error, after 5 joins the cumulative error is 3^5 = 243x. This is why advanced statistics
                    (multi-column histograms, sketches) are essential, not optional.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core SELECT query optimization pipeline. We will not cover
                    DML optimization (INSERT/UPDATE/DELETE plan selection), DDL processing, or materialized view
                    matching in detail, but will note where they interact with the optimizer.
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
                  Back-of-the-envelope calculations for a query optimizer are different from typical system design
                  problems. Instead of network bandwidth and storage, we care about <strong>plan space sizes</strong>,
                  <strong> optimization time budgets</strong>, and <strong>memory consumption during planning</strong>.
                  These numbers directly determine which algorithms are feasible.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M+</div>
                    <div className="estimation-card__label">Queries/sec (large OLTP)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">N!</div>
                    <div className="estimation-card__label">Join Orderings (N tables)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;50ms</div>
                    <div className="estimation-card__label">OLTP Optimization Budget</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10^6</div>
                    <div className="estimation-card__label">Possible Plans (10-table query)</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Join orderings (5 tables)</td>
                        <td>5! = 120</td>
                        <td><code>120</code></td>
                        <td>Easily enumerable. Exhaustive search is fine for small queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Join orderings (10 tables)</td>
                        <td>10! = 3,628,800</td>
                        <td><code>~3.6M</code></td>
                        <td>Too large for brute force. Dynamic programming reduces to 2^10 x 10 = ~10K subproblems.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Join orderings (15 tables)</td>
                        <td>15!</td>
                        <td><code>~1.3 trillion</code></td>
                        <td>Even DP is expensive (2^15 = 32K subproblems). Need greedy heuristics or time-bounded search.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Join orderings (20 tables)</td>
                        <td>20!</td>
                        <td><code>~2.4 x 10^18</code></td>
                        <td>DP infeasible (2^20 = 1M subproblems with high constant). Must use greedy or genetic algorithms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Physical plan choices per join</td>
                        <td>3 join algos x 2 directions</td>
                        <td><code>6</code></td>
                        <td>Multiplied across all joins: 6^N options layered on top of ordering choices.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan cache entries</td>
                        <td>~100K unique query templates</td>
                        <td><code>~200MB</code></td>
                        <td>Fits in memory. LRU eviction handles growth. Plan cache avoids re-optimization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Statistics storage per table</td>
                        <td>100 columns x 256-bucket histogram</td>
                        <td><code>~100KB</code></td>
                        <td>For 10K tables: ~1GB total. Easily fits in shared memory for fast access.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cardinality error propagation</td>
                        <td>3x error per join, 5 joins</td>
                        <td><code>243x cumulative</code></td>
                        <td>Errors compound multiplicatively. Drives need for multi-column statistics and adaptive execution.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Plan Space Size Matters</strong>
                    The total plan space for a query with N tables is approximately (2N-2)! / (N-1)! for
                    left-deep trees alone. When we also consider bushy trees (where both inputs to a join can
                    themselves be joins), the space grows to the Catalan number C(N-1) multiplied by N!.
                    For 10 tables, the bushy plan space exceeds 17 billion plans. This is why cost-based
                    pruning (branch-and-bound) and dynamic programming are absolutely essential — brute
                    force is physically impossible even for modest query sizes.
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
                  <span className="content-section__title-icon">🏗️</span>
                  Why This Architecture
                </h2>
                <p>
                  The pipeline architecture (Parser → Logical Planner → Rewriter → Cost Estimator → Physical Planner)
                  is not arbitrary. Every alternative has been tried and found wanting. Here is why each major
                  architectural decision is made:
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Why Separate Logical and Physical Plans?
                </h3>
                <p>
                  A naive approach would go directly from SQL to physical operators. This fails because:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Rewrite rules operate on logical semantics.</strong> Predicate pushdown does not care
                    whether a join is implemented as a hash join or merge join. Separating logical and physical
                    layers means rewrite rules are written once, regardless of the physical implementation.
                  </li>
                  <li>
                    <strong>The physical search space is smaller after logical optimization.</strong> Pushing a
                    filter below a join can reduce the number of rows by 100x, making certain join algorithms
                    (like nested-loop) suddenly viable. Logical rewrites prune the physical search space.
                  </li>
                  <li>
                    <strong>Testability and modularity.</strong> Logical plan correctness can be verified independently
                    of physical plan optimality. This separation of concerns is what makes optimizer development
                    tractable for a team of engineers.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why Cost-Based Over Rule-Based Optimization?
                </h3>
                <p>
                  Early systems like Oracle V5 used purely rule-based optimizers: "always use an index if available,"
                  "always do nested-loop joins." This approach fails because the optimal strategy depends on the
                  data distribution. A table scan is faster than an index scan when the predicate selects more than
                  ~15-20% of rows. Whether 15% or 80% of rows match depends on the actual data, not the query
                  structure. Only a cost-based approach that uses statistics can make data-dependent decisions.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why Dynamic Programming for Join Ordering?
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Complexity</th>
                        <th>Quality</th>
                        <th>Fits?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exhaustive (brute force)</td>
                        <td>O(N!)</td>
                        <td>Optimal</td>
                        <td style={{ color: '#ef4444' }}>Only for N &le; 6</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dynamic Programming</td>
                        <td>O(3^N) for bushy, O(N x 2^N) for left-deep</td>
                        <td>Optimal within class</td>
                        <td style={{ color: '#10b981' }}>Good for N &le; 12-15</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Greedy heuristics</td>
                        <td>O(N^2) to O(N^3)</td>
                        <td>Near-optimal for many workloads</td>
                        <td style={{ color: '#10b981' }}>Necessary for N &gt; 15</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Genetic algorithms</td>
                        <td>Configurable (generations x population)</td>
                        <td>Unpredictable</td>
                        <td style={{ color: '#f59e0b' }}>PostgreSQL uses for N &gt; 12 (GEQO)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Design decision:</strong> Use DP for queries up to ~12 tables (covers 99%+ of OLTP workloads),
                  and fall back to greedy heuristics for larger queries. PostgreSQL uses GEQO (Genetic Query Optimization)
                  as its fallback, but greedy is more predictable and easier to reason about.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Real-World Validation</strong>
                    This architecture is not theoretical. PostgreSQL, CockroachDB, Apache Calcite (used by
                    Hive, Flink, Drill), and Databricks all follow this fundamental pipeline. The differences
                    are in implementation details (top-down vs. bottom-up search, rule application strategy),
                    not in the overall structure.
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
                  <span className="content-section__title-icon">🏛️</span>
                  High-Level Architecture
                </h2>
                <p>
                  The following diagram shows the end-to-end query optimization pipeline. The SQL query enters
                  from the left, flows through each stage, and emerges as an optimized physical execution plan
                  on the right. The Statistics Catalog and Plan Cache are shared resources accessed by multiple
                  stages.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 520" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15,23,42,0.6)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.15)' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="qo-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(99,102,241,0.06)" strokeWidth="0.5" />
                      </pattern>
                      <marker id="qo-arrow" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#818cf8" />
                      </marker>
                      <linearGradient id="qo-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.25" />
                      </linearGradient>
                      <linearGradient id="qo-grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.25" />
                      </linearGradient>
                      <linearGradient id="qo-grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.25" />
                      </linearGradient>
                      <linearGradient id="qo-grad-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.25" />
                      </linearGradient>
                    </defs>
                    <rect width="1100" height="520" fill="url(#qo-grid)" />

                    {/* Title */}
                    <text x="550" y="32" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Query Optimizer Pipeline</text>

                    {/* SQL Query Input */}
                    <rect x="20" y="180" width="100" height="60" rx="10" fill="url(#qo-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="70" y="205" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">SQL</text>
                    <text x="70" y="222" textAnchor="middle" fill="#fcd34d" fontSize="10" fontFamily="Inter, system-ui, sans-serif">Query</text>

                    {/* Parser */}
                    <rect x="155" y="170" width="110" height="80" rx="12" fill="url(#qo-grad-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="210" y="198" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Parser</text>
                    <text x="210" y="215" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Lexer + Grammar</text>
                    <text x="210" y="228" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Semantic Check</text>

                    {/* Arrow: SQL -> Parser */}
                    <line x1="120" y1="210" x2="153" y2="210" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#qo-arrow)" />

                    {/* AST node */}
                    <rect x="300" y="180" width="80" height="60" rx="10" fill="url(#qo-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="340" y="206" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">AST</text>
                    <text x="340" y="222" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Syntax Tree</text>

                    {/* Arrow: Parser -> AST */}
                    <line x1="265" y1="210" x2="298" y2="210" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#qo-arrow)" />

                    {/* Logical Planner */}
                    <rect x="415" y="160" width="120" height="100" rx="12" fill="url(#qo-grad-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="475" y="190" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Logical</text>
                    <text x="475" y="206" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Planner</text>
                    <text x="475" y="225" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Rewrite Rules</text>
                    <text x="475" y="238" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Predicate Pushdown</text>

                    {/* Arrow: AST -> Logical Planner */}
                    <line x1="380" y1="210" x2="413" y2="210" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#qo-arrow)" />

                    {/* Cost Estimator */}
                    <rect x="570" y="160" width="120" height="100" rx="12" fill="url(#qo-grad-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="630" y="190" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Cost</text>
                    <text x="630" y="206" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Estimator</text>
                    <text x="630" y="225" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Cardinality Est.</text>
                    <text x="630" y="238" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">I/O + CPU Model</text>

                    {/* Arrow: Logical Planner -> Cost Estimator */}
                    <line x1="535" y1="210" x2="568" y2="210" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#qo-arrow)" />

                    {/* Physical Planner */}
                    <rect x="725" y="160" width="120" height="100" rx="12" fill="url(#qo-grad-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="785" y="190" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Physical</text>
                    <text x="785" y="206" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Planner</text>
                    <text x="785" y="225" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Join Algorithms</text>
                    <text x="785" y="238" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Access Paths</text>

                    {/* Arrow: Cost Estimator -> Physical Planner */}
                    <line x1="690" y1="210" x2="723" y2="210" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#qo-arrow)" />

                    {/* Execution Engine */}
                    <rect x="880" y="170" width="110" height="80" rx="12" fill="url(#qo-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="935" y="198" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Execution</text>
                    <text x="935" y="215" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Engine</text>
                    <text x="935" y="232" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Volcano Iterator</text>

                    {/* Arrow: Physical Planner -> Execution Engine */}
                    <line x1="845" y1="210" x2="878" y2="210" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#qo-arrow)" />

                    {/* Statistics Catalog - bottom */}
                    <rect x="350" y="340" width="180" height="80" rx="12" fill="url(#qo-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="440" y="368" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Statistics Catalog</text>
                    <text x="440" y="385" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Histograms, NDV, Row Counts</text>
                    <text x="440" y="398" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Multi-Column Stats</text>

                    {/* Arrow: Statistics -> Cost Estimator */}
                    <line x1="500" y1="340" x2="615" y2="262" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="6,3" markerEnd="url(#qo-arrow)" />
                    {/* Arrow: Statistics -> Logical Planner */}
                    <line x1="400" y1="340" x2="460" y2="262" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="6,3" markerEnd="url(#qo-arrow)" />

                    {/* Plan Cache - bottom right */}
                    <rect x="620" y="340" width="180" height="80" rx="12" fill="url(#qo-grad-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="710" y="368" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Plan Cache</text>
                    <text x="710" y="385" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Query Template → Plan</text>
                    <text x="710" y="398" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">LRU Eviction</text>

                    {/* Arrow: Plan Cache -> Physical Planner */}
                    <line x1="730" y1="340" x2="790" y2="262" stroke="#8b5cf6" strokeWidth="1.2" strokeDasharray="6,3" markerEnd="url(#qo-arrow)" />

                    {/* Adaptive Execution feedback arrow */}
                    <path d="M 935 250 L 935 470 L 630 470 L 630 422" fill="none" stroke="#10b981" strokeWidth="1.2" strokeDasharray="6,3" markerEnd="url(#qo-arrow)" />
                    <text x="780" y="488" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">Adaptive Re-optimization (runtime stats feedback)</text>

                    {/* Schema Catalog - top */}
                    <rect x="155" y="60" width="160" height="65" rx="12" fill="url(#qo-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="235" y="85" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Schema Catalog</text>
                    <text x="235" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Tables, Columns, Indexes</text>
                    <text x="235" y="115" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, system-ui, sans-serif">Constraints, Types</text>

                    {/* Arrow: Schema Catalog -> Parser */}
                    <line x1="215" y1="125" x2="210" y2="168" stroke="#10b981" strokeWidth="1.2" strokeDasharray="6,3" markerEnd="url(#qo-arrow)" />

                    {/* Legend */}
                    <rect x="20" y="455" width="12" height="12" rx="2" fill="#3b82f6" fillOpacity="0.3" stroke="#3b82f6" strokeWidth="1" />
                    <text x="38" y="465" fill="#94a3b8" fontSize="10" fontFamily="Inter, system-ui, sans-serif">Processing Stage</text>
                    <rect x="160" y="455" width="12" height="12" rx="2" fill="#10b981" fillOpacity="0.3" stroke="#10b981" strokeWidth="1" />
                    <text x="178" y="465" fill="#94a3b8" fontSize="10" fontFamily="Inter, system-ui, sans-serif">Data / Output</text>
                    <rect x="280" y="455" width="12" height="12" rx="2" fill="#f59e0b" fillOpacity="0.3" stroke="#f59e0b" strokeWidth="1" />
                    <text x="298" y="465" fill="#94a3b8" fontSize="10" fontFamily="Inter, system-ui, sans-serif">Metadata Store</text>
                    <rect x="410" y="455" width="12" height="12" rx="2" fill="#8b5cf6" fillOpacity="0.3" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="428" y="465" fill="#94a3b8" fontSize="10" fontFamily="Inter, system-ui, sans-serif">Cache</text>
                    <line x1="510" y1="461" x2="545" y2="461" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="552" y="465" fill="#94a3b8" fontSize="10" fontFamily="Inter, system-ui, sans-serif">Data flow</text>
                    <line x1="620" y1="461" x2="655" y2="461" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="6,3" />
                    <text x="662" y="465" fill="#94a3b8" fontSize="10" fontFamily="Inter, system-ui, sans-serif">Metadata lookup</text>
                  </svg>
                </div>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Reading the Diagram</strong>
                    The main data flow runs left to right: SQL text enters the Parser, gets converted to an AST,
                    then to a logical plan, through cost estimation, to a physical plan, and finally to the
                    execution engine. The Statistics Catalog and Plan Cache are consulted by the cost estimator
                    and physical planner respectively. The dashed feedback arrow from the execution engine
                    represents adaptive query execution, where runtime statistics are fed back to improve
                    future optimization decisions.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ QUERY PARSING & AST ============ */}
          <section id="parsing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Deep Dive: Query Parsing and Abstract Syntax Tree
                </h2>
                <p>
                  The parser is the front-end of the optimizer pipeline. It transforms raw SQL text into a
                  structured Abstract Syntax Tree (AST) that subsequent stages can manipulate programmatically.
                  This is identical in concept to how a programming language compiler parses source code.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Lexer (Tokenization)
                </h3>
                <p>
                  The lexer breaks the SQL string into a stream of tokens. Each token has a type and a value.
                  The lexer handles keywords, identifiers, literals, operators, and whitespace.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Input SQL
SELECT o.total, c.name
FROM orders o
JOIN customers c ON o.cust_id = c.id
WHERE o.total > 100 AND c.country = 'US'

-- Token stream produced by lexer:
[KEYWORD:SELECT] [IDENT:o] [DOT] [IDENT:total] [COMMA]
[IDENT:c] [DOT] [IDENT:name] [KEYWORD:FROM] [IDENT:orders]
[IDENT:o] [KEYWORD:JOIN] [IDENT:customers] [IDENT:c]
[KEYWORD:ON] [IDENT:o] [DOT] [IDENT:cust_id] [EQUALS]
[IDENT:c] [DOT] [IDENT:id] [KEYWORD:WHERE] [IDENT:o]
[DOT] [IDENT:total] [GT] [LITERAL:100] [KEYWORD:AND]
[IDENT:c] [DOT] [IDENT:country] [EQUALS] [STRING:'US']`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Parser (Grammar-Driven AST Construction)
                </h3>
                <p>
                  The parser consumes the token stream and builds an AST according to the SQL grammar. Most
                  production databases use a <strong>recursive descent parser</strong> (PostgreSQL) or a{' '}
                  <strong>parser generator</strong> like Yacc/Bison (MySQL). The grammar defines the legal
                  structure of SQL statements.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`AST for the query above:

SelectStatement
├── ProjectionList
│   ├── ColumnRef(table=o, column=total)
│   └── ColumnRef(table=c, column=name)
├── FromClause
│   └── JoinExpr
│       ├── left: TableRef(name=orders, alias=o)
│       ├── right: TableRef(name=customers, alias=c)
│       ├── type: INNER
│       └── condition: BinaryExpr(=)
│           ├── ColumnRef(table=o, column=cust_id)
│           └── ColumnRef(table=c, column=id)
└── WhereClause
    └── AndExpr
        ├── BinaryExpr(>)
        │   ├── ColumnRef(table=o, column=total)
        │   └── Literal(100)
        └── BinaryExpr(=)
            ├── ColumnRef(table=c, column=country)
            └── StringLiteral('US')`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Semantic Analysis (Name Resolution and Type Checking)
                </h3>
                <p>
                  After building the AST, the semantic analyzer validates it against the <strong>schema
                  catalog</strong>. This stage resolves table names, column references, and checks type
                  compatibility:
                </p>
                <ul className="inline-list">
                  <li><strong>Name resolution:</strong> Does table "orders" exist? Does it have column "total"? Is alias "o" unambiguous?</li>
                  <li><strong>Type checking:</strong> Is "total &gt; 100" valid? (Yes, if total is numeric.) Is "country = 100" valid? (No, if country is VARCHAR.)</li>
                  <li><strong>Scope resolution:</strong> In correlated subqueries, which scope does each column reference belong to?</li>
                  <li><strong>Privilege checking:</strong> Does the current user have SELECT permission on both tables?</li>
                </ul>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parser Component</th>
                        <th>PostgreSQL Implementation</th>
                        <th>CockroachDB Implementation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lexer</td>
                        <td>Hand-written C lexer (scan.l)</td>
                        <td>Go lexer generated from grammar</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parser</td>
                        <td>Bison-generated LALR parser (gram.y)</td>
                        <td>Hand-written recursive descent (Go)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AST Nodes</td>
                        <td>C structs with tagged unions</td>
                        <td>Go interfaces with concrete types</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Analysis</td>
                        <td>parse_analyze() in analyze.c</td>
                        <td>optbuilder package</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Design Detail: View Expansion</strong>
                    During semantic analysis, if the query references a view, the optimizer replaces the
                    view reference with the view's definition query. This is called <strong>view expansion</strong>.
                    The expanded query is then optimized as a single unit, allowing the optimizer to push
                    predicates through view boundaries — something that would be impossible if views were
                    executed as black boxes.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LOGICAL PLAN & REWRITE RULES ============ */}
          <section id="logical-plan">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Deep Dive: Logical Plan Generation and Rewrite Rules
                </h2>
                <p>
                  The logical plan represents the query as a tree of <strong>relational algebra operators</strong>.
                  Unlike the AST (which mirrors SQL syntax), the logical plan uses a canonical form that makes
                  it easier to apply optimization transformations. The key operators are Scan, Filter (Selection),
                  Project, Join, Aggregate, Sort, and Limit.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  AST to Logical Plan Conversion
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Initial Logical Plan (directly from AST):

Project [o.total, c.name]
└── Filter [o.total > 100 AND c.country = 'US']
    └── Join [o.cust_id = c.id]
        ├── Scan [orders AS o]
        └── Scan [customers AS c]

Note: Filter is ABOVE the Join. This means we first join
ALL orders with ALL customers, then filter. Very expensive!`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Rewrite Rule 1: Predicate Pushdown
                </h3>
                <p>
                  The most impactful rewrite rule. Move filter predicates as close to the data source as
                  possible. A predicate that references only one table can be pushed below the join to filter
                  rows before they enter the join operator. This can reduce join input by orders of magnitude.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`After Predicate Pushdown:

Project [o.total, c.name]
└── Join [o.cust_id = c.id]
    ├── Filter [o.total > 100]    -- pushed down to orders
    │   └── Scan [orders AS o]
    └── Filter [c.country = 'US'] -- pushed down to customers
        └── Scan [customers AS c]

Impact: If orders has 100M rows and only 5M have total > 100,
we reduced join input from 100M to 5M rows (20x improvement).
If only 10% of customers are in 'US', that's another 10x.
Combined: 200x fewer row comparisons in the join.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Rewrite Rule 2: Projection Pruning
                </h3>
                <p>
                  Remove columns that are not needed by any upstream operator. If the final projection only
                  needs o.total and c.name, there is no reason to carry o.order_date, o.shipping_address, etc.
                  through the join. This reduces memory consumption and improves cache utilization.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`After Projection Pruning:

Project [o.total, c.name]
└── Join [o.cust_id = c.id]
    ├── Filter [o.total > 100]
    │   └── Scan [orders AS o]
    │       columns: [total, cust_id]  -- only needed columns
    └── Filter [c.country = 'US']
        └── Scan [customers AS c]
            columns: [id, name, country] -- only needed columns

If orders has 50 columns at avg 20 bytes each = 1KB/row,
but we only need 2 columns at ~12 bytes = 12 bytes/row.
That's ~83x less data read from disk per row.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Rewrite Rule 3: Subquery Decorrelation
                </h3>
                <p>
                  Correlated subqueries are executed once per row of the outer query, making them extremely
                  expensive. Decorrelation transforms them into equivalent joins, enabling the optimizer to
                  choose efficient join algorithms.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Before: Correlated subquery (executes inner query per outer row)
SELECT c.name FROM customers c
WHERE c.id IN (
  SELECT o.cust_id FROM orders o
  WHERE o.total > 100
)

-- After decorrelation: Equivalent semi-join
SELECT c.name FROM customers c
SEMI JOIN orders o ON c.id = o.cust_id
WHERE o.total > 100

-- The semi-join can now use hash join, merge join, etc.
-- Instead of executing the subquery 1M times (once per customer),
-- we execute a single join operation.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Additional Rewrite Rules
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Rule</th>
                        <th>Transformation</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Constant Folding</td>
                        <td>WHERE x &gt; 3 + 4 becomes WHERE x &gt; 7</td>
                        <td>Eliminates runtime computation. Enables better cardinality estimation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Join Elimination</td>
                        <td>Remove joins where the joined table contributes no columns to output and has a unique key constraint</td>
                        <td>Can eliminate entire tables from the query. Common with denormalized schemas.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Predicate Simplification</td>
                        <td>WHERE x = 5 AND x &gt; 3 becomes WHERE x = 5</td>
                        <td>Reduces predicate evaluation cost. Improves cardinality estimates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Outer-to-Inner Join</td>
                        <td>LEFT JOIN with WHERE clause on right table that rejects NULLs becomes INNER JOIN</td>
                        <td>INNER JOIN has more optimization freedom (commutative, associative).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DISTINCT Elimination</td>
                        <td>Remove DISTINCT when output is already unique (e.g., includes a primary key)</td>
                        <td>Avoids expensive sort or hash aggregation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Rule Interaction and Termination</strong>
                    Rewrite rules can interact in surprising ways. Applying rule A might enable rule B, and vice versa.
                    A naive "apply all rules in a loop until nothing changes" approach can diverge or oscillate.
                    Production optimizers use a <strong>fixed-point iteration</strong> with a maximum iteration count,
                    or organize rules into ordered phases where each phase runs to completion before the next begins.
                    CockroachDB's optimizer uses the Cascades framework where rules are exploration rules that
                    expand the search space rather than rewriting in place, avoiding this problem entirely.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COST MODEL & STATISTICS ============ */}
          <section id="cost-model">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Deep Dive: Cost Model and Statistics
                </h2>
                <p>
                  The cost model is the heart of the optimizer. It assigns a numeric cost to each candidate
                  physical plan, allowing the optimizer to compare plans and select the cheapest one. The
                  cost model depends on <strong>cardinality estimates</strong> (how many rows flow through each
                  operator) which in turn depend on <strong>table and column statistics</strong>. If the
                  statistics are wrong, the cost estimates are wrong, and the optimizer picks the wrong plan.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Statistics Collection
                </h3>
                <p>
                  The optimizer maintains statistics about the data in each table. These are collected by
                  the ANALYZE command (PostgreSQL) or automatically by the auto-analyze daemon. Key statistics:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Statistic</th>
                        <th>What It Measures</th>
                        <th>Used For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Row Count (N)</td>
                        <td>Total number of rows in the table</td>
                        <td>Base for all cardinality estimates. Sequential scan cost = N x per_row_cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NDV (Number of Distinct Values)</td>
                        <td>Distinct values per column</td>
                        <td>Selectivity of equality predicates: sel(x = v) = 1/NDV(x). Also used for GROUP BY estimates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Histograms</td>
                        <td>Distribution of values in equal-depth or equal-width buckets</td>
                        <td>Range predicate selectivity: sel(x &gt; 100) = fraction of histogram above 100. Handles skewed distributions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Most Common Values (MCV)</td>
                        <td>The K most frequent values and their frequencies</td>
                        <td>Handles heavy hitters. sel(country = 'US') uses MCV if 'US' is frequent, otherwise falls back to histogram.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Null Fraction</td>
                        <td>Percentage of NULL values per column</td>
                        <td>Adjusts selectivity: sel(x IS NOT NULL) = 1 - null_fraction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Correlation</td>
                        <td>Physical ordering correlation between column values and row positions</td>
                        <td>Determines if index scan produces sequential or random I/O. High correlation = sequential = cheap.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Cardinality Estimation Formulas
                </h3>
                <p>
                  Cardinality estimation calculates the expected number of rows output by each operator.
                  These estimates cascade through the plan tree — the output cardinality of one operator
                  becomes the input cardinality of its parent.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Selectivity Formulas:

1. Equality:     sel(col = value) = 1 / NDV(col)
2. Range:        sel(col > value) = (max - value) / (max - min)
                 [or use histogram for accuracy]
3. AND:          sel(A AND B) = sel(A) * sel(B)
                 [assumes independence - often wrong!]
4. OR:           sel(A OR B) = sel(A) + sel(B) - sel(A) * sel(B)
5. NOT:          sel(NOT A) = 1 - sel(A)
6. LIKE 'abc%':  sel ≈ 1/NDV (prefix match) or heuristic (10%)
7. IN (v1..vk):  sel = k / NDV(col)

Join Cardinality:
  |R JOIN S ON R.a = S.b| = |R| * |S| / max(NDV(R.a), NDV(S.b))

  Intuition: Each row in R matches |S|/NDV(S.b) rows in S.
  Total matches = |R| * |S|/NDV(S.b). Symmetric for S side.
  We take the max to get the tighter estimate.

Output Cardinality Examples:
  orders: 100M rows, NDV(cust_id) = 5M
  customers: 5M rows, NDV(id) = 5M

  |orders JOIN customers| = 100M * 5M / max(5M, 5M) = 100M
  (Makes sense: each order matches exactly one customer)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Independence Assumption Problem
                </h3>
                <p>
                  The formula sel(A AND B) = sel(A) * sel(B) assumes columns A and B are statistically
                  independent. In practice, columns are often correlated. For example, city and zip_code
                  are perfectly correlated — knowing one determines the other. The independence assumption
                  causes the optimizer to drastically underestimate the selectivity of conjunctive predicates
                  on correlated columns.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Example: Correlated columns cause estimation errors

-- Table: addresses (10M rows)
-- NDV(city) = 10,000
-- NDV(state) = 50

SELECT * FROM addresses
WHERE city = 'San Francisco' AND state = 'CA'

-- Independence assumption:
-- sel = (1/10000) * (1/50) = 1/500,000
-- Estimated rows = 10M / 500,000 = 20 rows

-- Reality: Everyone in SF is in CA
-- sel(city = 'SF') = 1/10000
-- Actual rows ≈ 10M / 10000 = 1,000 rows

-- The optimizer underestimates by 50x!
-- This might cause it to choose Nested Loop (good for small results)
-- instead of Hash Join (good for large results)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Cost Model Formulas
                </h3>
                <p>
                  The cost model combines cardinality estimates with hardware-specific cost factors to produce
                  a total cost for each operator. <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> uses
                  a cost model with two components: startup cost (time to produce the first row) and total cost
                  (time to produce all rows).
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`PostgreSQL Cost Model Parameters:
  seq_page_cost    = 1.0   (baseline: reading a sequential page)
  random_page_cost = 4.0   (random I/O is ~4x more expensive)
  cpu_tuple_cost   = 0.01  (processing one row)
  cpu_index_tuple_cost = 0.005
  cpu_operator_cost = 0.0025

Sequential Scan Cost:
  cost = (pages * seq_page_cost) + (rows * cpu_tuple_cost)
  Example: 100M rows, 800K pages
  cost = (800,000 * 1.0) + (100,000,000 * 0.01) = 1,800,000

Index Scan Cost:
  cost = (index_pages * random_page_cost)
       + (matching_rows * cpu_index_tuple_cost)
       + (heap_fetches * random_page_cost)
       + (matching_rows * cpu_tuple_cost)

Hash Join Cost:
  build_cost = |inner| * cpu_tuple_cost    (build hash table)
  probe_cost = |outer| * cpu_tuple_cost    (probe for each outer row)
  total = build_cost + probe_cost
        + scan_cost(inner) + scan_cost(outer)

Merge Join Cost (if inputs already sorted):
  cost = (|outer| + |inner|) * cpu_operator_cost
       + scan_cost(outer) + scan_cost(inner)
  (Linear in input sizes — very efficient for sorted data)

Nested Loop Join Cost:
  cost = |outer| * scan_cost(inner)
  (Quadratic — terrible for large inputs, great for small ones)`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why random_page_cost = 4.0?</strong>
                    On spinning disks, random I/O requires a seek (5-10ms) while sequential I/O benefits from
                    prefetching (0.1ms per page). The 4x ratio is a reasonable default. On SSDs, random I/O is only
                    ~1.1-1.5x more expensive than sequential. This is why PostgreSQL allows you to tune
                    random_page_cost per tablespace — setting it to 1.1 for SSD-backed storage causes the optimizer
                    to prefer index scans more often, which is correct for SSD workloads.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Column Statistics and Sketches
                </h3>
                <p>
                  To address the independence assumption, modern optimizers support multi-column statistics:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Multi-column histograms:</strong> Joint distribution of two or more columns. PostgreSQL
                    supports these via CREATE STATISTICS. They capture correlations like (city, state).
                  </li>
                  <li>
                    <strong>HyperLogLog sketches:</strong> Approximate NDV for column combinations. Used when
                    exact multi-column histograms are too expensive to maintain.
                  </li>
                  <li>
                    <strong>Functional dependencies:</strong> PostgreSQL 10+ can detect that city determines state
                    and adjust selectivity accordingly, even without full multi-column histograms.
                  </li>
                  <li>
                    <strong>Sampling-based estimation:</strong> At optimization time, run a small sample query
                    to estimate cardinality. Used by some systems (e.g., SQL Server's CE model uses sample-based
                    "stats probing" for complex predicates).
                  </li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Cardinality Estimation Is the Achilles' Heel</strong>
                    Research consistently shows that cardinality estimation errors are the #1 cause of suboptimal
                    query plans. A 2015 study by Leis et al. ("How Good Are Query Optimizers, Really?") found
                    that PostgreSQL's estimates can be off by <strong>1000x or more</strong> for multi-join
                    queries. This is not a PostgreSQL-specific problem — all optimizers struggle with this.
                    It is an inherent limitation of trying to predict the output size of operations on
                    correlated, skewed real-world data using compact statistical summaries.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PHYSICAL PLAN SELECTION ============ */}
          <section id="physical-plan">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Deep Dive: Physical Plan Selection
                </h2>
                <p>
                  Physical plan selection maps each logical operator to one or more physical implementations,
                  estimates the cost of each combination, and selects the cheapest complete plan. This is where
                  the optimizer makes concrete decisions about <strong>which algorithms to use</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Join Algorithms
                </h3>
                <p>
                  The choice of join algorithm is the single most impactful decision the optimizer makes.
                  The wrong algorithm can make a query 10,000x slower. Here are the three fundamental
                  join algorithms:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Complexity</th>
                        <th>When to Use</th>
                        <th>Memory</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Nested Loop Join</td>
                        <td>O(|R| x |S|)</td>
                        <td>Small outer table (&lt;1000 rows) with index on inner table. Also the only option for non-equi joins (e.g., R.a &lt; S.b).</td>
                        <td>O(1) — streams both inputs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hash Join</td>
                        <td>O(|R| + |S|)</td>
                        <td>Large equi-joins where the smaller table fits in memory. The workhorse of OLAP queries.</td>
                        <td>O(min(|R|, |S|)) — builds hash table on smaller input</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sort-Merge Join</td>
                        <td>O(|R| log|R| + |S| log|S|)</td>
                        <td>When inputs are already sorted (from index scans or previous sort operators). Also good for non-equality joins on ordered data.</td>
                        <td>O(sort buffer) or O(1) if pre-sorted</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Example: Join 100M orders with 5M customers

Option 1: Nested Loop (no index)
  Cost = 100M * 5M = 500 trillion comparisons
  Time ≈ years. Completely infeasible.

Option 2: Nested Loop (with index on customers.id)
  Cost = 100M * log(5M) ≈ 100M * 23 = 2.3B index lookups
  Each lookup ≈ 3 random I/Os = 6.9B random reads
  Time ≈ hours (with SSD), days (with HDD). Still bad.

Option 3: Hash Join
  Build phase: Hash 5M customers into memory (~500MB hash table)
  Probe phase: Scan 100M orders, probe hash table per row
  Cost = 5M + 100M = 105M operations
  Time ≈ 10-30 seconds. Excellent!

Option 4: Sort-Merge Join
  Sort orders by cust_id: O(100M * log(100M)) ≈ 2.7B comparisons
  Sort customers by id: O(5M * log(5M)) ≈ 110M comparisons
  Merge: O(100M + 5M)
  Time ≈ 30-60 seconds (dominated by sorting orders)
  But if orders already has an index on cust_id: ~15 seconds

Winner: Hash Join (unless data is pre-sorted)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Access Path Selection
                </h3>
                <p>
                  For each table scan in the plan, the optimizer chooses between multiple access paths:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Sequential Scan:</strong> Read every page of the table in order. Best when
                    selecting more than ~15-20% of rows, or when no useful index exists. Benefits from
                    OS prefetching.
                  </li>
                  <li>
                    <strong>Index Scan:</strong> Use a B-tree (or other) index to find matching rows, then
                    fetch the corresponding heap pages. Best for highly selective predicates (&lt;15% of rows).
                    Each matching row may require a random heap page read.
                  </li>
                  <li>
                    <strong>Index-Only Scan:</strong> If all required columns are in the index (a covering
                    index), we can skip the heap entirely. Best possible access path for compatible queries.
                  </li>
                  <li>
                    <strong>Bitmap Index Scan:</strong> Scan the index, build a bitmap of matching page IDs,
                    then read pages in physical order. Combines the selectivity of an index with the
                    sequential I/O pattern of a heap scan. Excellent for medium selectivity (1-20%).
                  </li>
                </ul>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- PostgreSQL EXPLAIN showing access path choice:

EXPLAIN ANALYZE
SELECT * FROM orders WHERE total > 100;

-- If selectivity < 15%: Uses Index Scan
-- Index Scan using idx_orders_total on orders
--   Index Cond: (total > 100)
--   Rows Removed by Filter: 0
--   Actual rows=50000 loops=1
--   Planning Time: 0.2ms  Execution Time: 45ms

-- If selectivity > 20%: Uses Seq Scan
-- Seq Scan on orders
--   Filter: (total > 100)
--   Rows Removed by Filter: 200000
--   Actual rows=800000 loops=1
--   Planning Time: 0.1ms  Execution Time: 120ms

-- The crossover point depends on:
-- 1. Table size and clustering factor
-- 2. random_page_cost setting (SSD vs HDD)
-- 3. Whether the index is covering`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Interesting Physical Properties
                </h3>
                <p>
                  Physical plans have <strong>interesting properties</strong> that propagate through the plan tree.
                  The most important is sort order. A merge join requires sorted inputs, but if a child operator
                  already produces sorted output (e.g., an index scan on the join key), we get the sort "for free."
                  The optimizer tracks these properties to avoid redundant sort operations.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Propagation Rule</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sort Order</td>
                        <td>Index scans produce sorted output. Merge join preserves outer sort order. Hash join destroys sort order.</td>
                        <td>Can eliminate explicit Sort operators. ORDER BY may be "free" with the right plan.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distribution (distributed DBs)</td>
                        <td>Data may be hash-partitioned or replicated across nodes. Joins on the partition key are local.</td>
                        <td>Avoids network shuffles. In CockroachDB, co-located data enables local joins.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parallelism</td>
                        <td>Hash join and seq scan can be parallelized. Nested loop is harder to parallelize.</td>
                        <td>Modern optimizers choose parallel plans when the speedup exceeds coordination cost.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Real Optimizer Example: CockroachDB's Distribution-Aware Planning</strong>
                    In <TechTooltip techId="cockroachdb">CockroachDB</TechTooltip>, the physical planner must also
                    decide data distribution. For a join between two tables sharded on different keys, the optimizer
                    has three choices: (1) shuffle both tables by join key, (2) broadcast the smaller table to all
                    nodes, or (3) move all data to a single node. Each has different network costs that the
                    distributed cost model must account for. This is the same join algorithm selection problem,
                    but with an additional dimension of network topology.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ JOIN ORDERING PROBLEM ============ */}
          <section id="join-ordering">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧩</span>
                  Deep Dive: The Join Ordering Problem
                </h2>
                <p>
                  Join ordering is the NP-hard combinatorial core of query optimization. For a query joining
                  N tables, the optimizer must determine the order in which to perform the joins. The choice
                  of ordering can change query execution time by <strong>multiple orders of magnitude</strong>{' '}
                  because intermediate result sizes depend critically on which tables are joined first.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Why Order Matters
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Three-table join: orders (100M), customers (5M), regions (200)
SELECT * FROM orders o
JOIN customers c ON o.cust_id = c.id
JOIN regions r ON c.region_id = r.id
WHERE r.name = 'West'

-- Ordering 1: (orders JOIN customers) JOIN regions
-- Step 1: orders JOIN customers = 100M rows (every order matches one customer)
-- Step 2: 100M rows JOIN regions (filter r.name='West') = ~25M rows
-- Total intermediate data: 100M rows processed

-- Ordering 2: (regions JOIN customers) JOIN orders
-- Step 1: regions(name='West') = 1 row JOIN customers = ~1.25M rows
-- Step 2: 1.25M rows JOIN orders = ~25M rows
-- Total intermediate data: 1.25M rows processed

-- Ordering 2 processes 80x less intermediate data!
-- The key insight: join the most selective table first.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Plan Space Size
                </h3>
                <p>
                  The number of possible join orderings depends on the tree shape and the number of tables:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>N (tables)</th>
                        <th>Left-Deep Trees</th>
                        <th>Bushy Trees</th>
                        <th>With Join Algorithms (x3 each)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3</td>
                        <td>6</td>
                        <td>12</td>
                        <td>~108</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5</td>
                        <td>120</td>
                        <td>1,680</td>
                        <td>~40K</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>8</td>
                        <td>40,320</td>
                        <td>5.7M</td>
                        <td>~37B</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>10</td>
                        <td>3,628,800</td>
                        <td>17.6B</td>
                        <td>~1 trillion</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>15</td>
                        <td>1.3 x 10^12</td>
                        <td>~10^17</td>
                        <td>Intractable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>20</td>
                        <td>2.4 x 10^18</td>
                        <td>~10^25</td>
                        <td>Intractable</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  Left-deep trees are join trees where every right child is a base table (linear pipeline).
                  Bushy trees allow both children of a join to be intermediate results (enabling more parallelism).
                  The formula for bushy trees with N tables is (2(N-1))! / (N-1)!.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Dynamic Programming (System R Algorithm)
                </h3>
                <p>
                  The System R algorithm, invented at IBM in 1979, exploits <strong>optimal substructure</strong>:
                  the optimal plan for joining a set of tables S can be decomposed into the optimal plan
                  for joining some subset S1 with its complement S2 = S \ S1. This allows us to build
                  optimal plans bottom-up using dynamic programming.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`System R Dynamic Programming Algorithm:

Input: Tables T1, T2, ..., TN with join predicates
Output: Optimal join order

// Phase 1: Single-table access plans
for each table Ti:
    dp[{Ti}] = best_access_path(Ti)  // SeqScan, IndexScan, etc.

// Phase 2: Two-table joins
for each pair {Ti, Tj} with a join predicate:
    dp[{Ti, Tj}] = min over all join methods:
        cost(dp[{Ti}] JOIN dp[{Tj}])

// Phase 3: Three-table joins
for each triple {Ti, Tj, Tk}:
    dp[{Ti, Tj, Tk}] = min over all splits:
        cost(dp[{Ti}] JOIN dp[{Tj, Tk}])
        cost(dp[{Tj}] JOIN dp[{Ti, Tk}])
        cost(dp[{Tk}] JOIN dp[{Ti, Tj}])

// ... continue until we have dp[{T1, ..., TN}]

// Phase N: Full join
return dp[{T1, T2, ..., TN}]

Complexity: O(3^N) for general case, O(N * 2^N) for left-deep only
Space: O(2^N) to store optimal plans for each subset

For N=10: 3^10 = 59,049 subproblems (feasible in < 1ms)
For N=15: 3^15 = 14,348,907 subproblems (feasible in ~100ms)
For N=20: 3^20 = 3,486,784,401 subproblems (too slow)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Greedy Heuristics for Large Joins
                </h3>
                <p>
                  When N exceeds the DP threshold (typically 10-12 tables), the optimizer falls back to
                  greedy heuristics. The most common approach:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Greedy Join Ordering Algorithm:

1. Start with the table pair that produces the smallest result
2. Repeatedly join the next table that minimizes intermediate size

Example with 5 tables (A:100K, B:50K, C:200, D:10K, E:5K):
  Predicates: A-B, B-C, C-D, D-E

  Step 1: Join C-D (200 * 10K / max_ndv = 200 rows) → smallest
  Step 2: Join (C-D)-B (200 * 50K / max_ndv = 2K rows)
  Step 3: Join (C-D-B)-E (2K * 5K / max_ndv = 5K rows)
  Step 4: Join (C-D-B-E)-A (5K * 100K / max_ndv = 50K rows)

Complexity: O(N^2) per step * N steps = O(N^3)
Quality: Near-optimal for star schemas and chain joins.
         Can be poor for cyclic join graphs.

PostgreSQL's GEQO (Genetic Query Optimization):
- Uses genetic algorithms for N > geqo_threshold (default 12)
- Maintains a population of random join orderings
- Crossover and mutation to explore the space
- Converges to a good (but not provably optimal) ordering
- Non-deterministic: same query can get different plans!`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Insight: Join Graph Connectivity</strong>
                    In practice, not all pairs of tables have join predicates. The join graph (where nodes are
                    tables and edges are join predicates) is usually sparse. For a star schema (one fact table
                    connected to N dimension tables), there are only N join predicates, and the DP search space
                    is much smaller because we only consider connected subgraphs. This is why 10-table star
                    queries optimize quickly even though 10! is millions — the join graph prunes most of the space.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Real Optimizer Behavior Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Optimizer</th>
                        <th>Join Ordering Strategy</th>
                        <th>DP Threshold</th>
                        <th>Fallback</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL</td>
                        <td>Bottom-up DP (System R style)</td>
                        <td>12 tables (geqo_threshold)</td>
                        <td>GEQO (genetic algorithm)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CockroachDB</td>
                        <td>Cascades (top-down with memoization)</td>
                        <td>~8-10 tables (budget-based)</td>
                        <td>Greedy heuristic with cost-based tiebreaking</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SQL Server</td>
                        <td>Cascades framework</td>
                        <td>Adaptive (time budget)</td>
                        <td>Multi-phase: greedy then bounded DP</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Oracle</td>
                        <td>Cost-based transformation</td>
                        <td>Configurable</td>
                        <td>Adaptive search with join elimination</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Apache Spark</td>
                        <td>DP for small joins, broadcast for small tables</td>
                        <td>12 tables (spark.sql.cbo.joinReorder.dp.threshold)</td>
                        <td>Left-deep heuristic based on table sizes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Cross-Join Problem</strong>
                    Without join predicates, a cross-join between two tables with M and N rows produces M x N rows.
                    If the optimizer accidentally creates an intermediate cross-join (by choosing a bad ordering where
                    two tables have no direct predicate), the intermediate result can explode. Good optimizers
                    check join graph connectivity and never place two unconnected tables adjacent in the join order.
                    This constraint alone prunes a huge fraction of the search space.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ADAPTIVE QUERY EXECUTION ============ */}
          <section id="adaptive-execution">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔁</span>
                  Deep Dive: Adaptive Query Execution
                </h2>
                <p>
                  Traditional optimizers make all decisions before execution begins, based on estimated
                  statistics. When estimates are wrong (and they often are, especially for multi-join queries),
                  the plan may be catastrophically suboptimal. <strong>Adaptive Query Execution (AQE)</strong>{' '}
                  addresses this by allowing the optimizer to revise its decisions during execution, using
                  actual runtime statistics.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Problem: Estimation Errors Compound
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Scenario: 5-table join with 3x estimation error per join

Estimated vs. Actual cardinalities:
  After Join 1: Est. 10K     → Actual: 30K     (3x off)
  After Join 2: Est. 100K    → Actual: 900K    (9x off = 3^2)
  After Join 3: Est. 1M      → Actual: 27M     (27x off = 3^3)
  After Join 4: Est. 10M     → Actual: 810M    (81x off = 3^4)

The optimizer chose Hash Join for Join 4 assuming 10M rows.
Hash table for 10M rows needs ~1GB RAM — fits in memory.
Actual 810M rows need ~81GB — spills to disk repeatedly.
What should have been a 5-second query takes 45 minutes.

With AQE, after Join 1 produces 30K rows (not 10K),
the optimizer would re-plan the remaining joins with
the actual 30K cardinality, potentially switching from
Hash Join to Sort-Merge Join for later stages.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Adaptive Techniques
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technique</th>
                        <th>How It Works</th>
                        <th>Used By</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mid-Execution Re-optimization</td>
                        <td>After each pipeline-breaking operator (sort, hash build), compare actual rows to estimate. If off by more than threshold (e.g., 10x), re-optimize remaining plan.</td>
                        <td>Apache Spark AQE, IBM DB2 (adaptive optimization)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adaptive Join Selection</td>
                        <td>Start with Nested Loop, switch to Hash Join if actual input exceeds threshold. Or build a hash table but switch to sort-merge if it spills too much.</td>
                        <td>Oracle 12c+ (adaptive plans)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Statistics Feedback</td>
                        <td>After execution, store actual cardinalities. Next time the same query template is optimized, use stored actuals to correct the estimates.</td>
                        <td>SQL Server (CE feedback), Oracle (statistics feedback)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Partition Coalescing</td>
                        <td>After a shuffle, if partitions are much smaller than expected, merge adjacent partitions to reduce overhead of processing many tiny partitions.</td>
                        <td>Apache Spark AQE</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dynamic Partition Pruning</td>
                        <td>Use runtime values from one side of a join to prune partitions on the other side. Cannot be done at optimization time because the values are not yet known.</td>
                        <td>Apache Spark 3.0+, Databricks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Spark AQE in Detail
                </h3>
                <p>
                  <TechTooltip techId="spark">Apache Spark</TechTooltip> 3.0 introduced AQE as one of its
                  most significant query processing improvements. It works by breaking the execution into
                  stages separated by shuffle boundaries. After each shuffle completes, Spark has exact
                  partition sizes and row counts, enabling three re-optimizations:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Spark AQE Pipeline:

1. Optimize query → Initial physical plan
2. Execute until first shuffle boundary
3. Shuffle completes → actual partition stats available
4. Re-optimize remaining plan with actual stats:
   a. Coalesce small partitions (reduce task overhead)
   b. Switch join strategy (e.g., sort-merge → broadcast hash
      if one side turned out to be small)
   c. Optimize skewed joins (split large partitions)
5. Execute next stage
6. Repeat from step 3

Example: Initial plan uses Sort-Merge Join because
estimated table size is 500MB (too large for broadcast).
After scanning, actual size is 8MB.
AQE switches to Broadcast Hash Join → 10x speedup.

Configuration:
  spark.sql.adaptive.enabled = true  (default since Spark 3.2)
  spark.sql.adaptive.coalescePartitions.enabled = true
  spark.sql.adaptive.skewJoin.enabled = true
  spark.sql.adaptive.localShuffleReader.enabled = true`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Future: Learned Optimizers</strong>
                    Research systems like Bao (learned query optimizer, SIGMOD 2021) and Neo (deep reinforcement
                    learning for query optimization) use machine learning to improve cardinality estimation
                    and plan selection. Instead of hand-tuned cost models, these systems learn from actual
                    execution feedback. While not yet mainstream in production databases, this represents the
                    direction the field is moving — from hand-crafted heuristics toward data-driven optimization.
                    Google's BigQuery and Amazon Redshift have begun incorporating ML-based cardinality estimation
                    in production.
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
                  The query optimizer exposes its functionality through both internal APIs (used by the
                  database engine) and external APIs (used by database administrators and application
                  developers). Understanding these APIs is essential for both building and tuning an optimizer.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Internal Optimizer API
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Text</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Core optimizer interface (conceptual)

interface QueryOptimizer {
  // Main entry point: SQL string → executable plan
  optimize(sql: string, params: QueryParams): PhysicalPlan

  // Plan with explicit parameter bindings (prepared statements)
  optimizeParameterized(
    template: ParsedTemplate,
    bindings: ParamBindings
  ): PhysicalPlan

  // Get plan without executing (EXPLAIN)
  explain(sql: string, options: ExplainOptions): PlanDescription

  // Invalidate cached plans (after DDL changes)
  invalidateCache(tableOid: ObjectId): void

  // Force re-collection of statistics
  analyzeTable(tableOid: ObjectId, columns?: string[]): Statistics
}

interface PhysicalPlan {
  root: PhysicalOperator      // Root of the operator tree
  estimatedCost: Cost         // Total estimated cost
  estimatedRows: number       // Estimated output cardinality
  requiredMemory: number      // Peak memory requirement
  parallelDegree: number      // Degree of parallelism
}

interface PhysicalOperator {
  type: OperatorType          // HASH_JOIN, SEQ_SCAN, etc.
  children: PhysicalOperator[]
  outputColumns: Column[]
  estimatedRows: number
  estimatedCost: Cost
  properties: PhysicalProperties  // sort order, distribution
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  External API: EXPLAIN and Hints
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- 1. EXPLAIN: View the optimizer's chosen plan
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT o.total, c.name
FROM orders o JOIN customers c ON o.cust_id = c.id
WHERE o.total > 100;

-- Returns plan tree with:
--   Estimated vs actual rows at each node
--   Buffer hits/reads (cache vs disk)
--   Planning time and execution time
--   Memory used by hash tables and sorts

-- 2. Optimizer hints (Oracle, MySQL, CockroachDB)
SELECT /*+ HASH_JOIN(o, c) INDEX(o idx_orders_total) */
  o.total, c.name
FROM orders o JOIN customers c ON o.cust_id = c.id
WHERE o.total > 100;

-- 3. Plan forcing (SQL Server)
EXEC sp_create_plan_guide
  @name = 'force_hash_join',
  @stmt = 'SELECT ...',
  @type = 'SQL',
  @hints = 'OPTION (HASH JOIN)';

-- 4. Statistics management
ANALYZE orders;                          -- PostgreSQL
EXEC sp_updatestats;                     -- SQL Server
DBMS_STATS.GATHER_TABLE_STATS('orders'); -- Oracle`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Plan Cache API
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- PostgreSQL: View cached plans for prepared statements
SELECT * FROM pg_prepared_statements;

-- SQL Server: View plan cache contents and usage
SELECT
  cp.plan_handle,
  st.text AS query_text,
  cp.usecounts,
  cp.size_in_bytes,
  qp.query_plan
FROM sys.dm_exec_cached_plans cp
CROSS APPLY sys.dm_exec_sql_text(cp.plan_handle) st
CROSS APPLY sys.dm_exec_query_plan(cp.plan_handle) qp
ORDER BY cp.usecounts DESC;

-- Clear plan cache (useful after schema changes)
-- PostgreSQL:
DISCARD PLANS;
-- SQL Server:
DBCC FREEPROCCACHE;
-- Oracle:
ALTER SYSTEM FLUSH SHARED_POOL;`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Prepared Statement / Plan Cache Trade-off</strong>
                    Plan caching avoids re-optimization overhead for repeated queries. However, a cached plan
                    is optimized for the first set of parameter values. If later invocations use very different
                    parameter values (e.g., a highly selective value vs. a very common value), the cached plan
                    may be suboptimal. This is the <strong>parameter sniffing</strong> problem, well-known in
                    SQL Server. Solutions include: adaptive plans that work for multiple parameter distributions,
                    plan-per-parameter-range caching, or simply re-optimizing when runtime metrics deviate from
                    estimates.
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
                  Scaling a query optimizer involves two dimensions: handling <strong>more complex queries</strong>{' '}
                  (more tables, more predicates) and handling <strong>higher query throughput</strong> (more
                  concurrent queries). Each requires different strategies.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Scaling for Query Complexity
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Optimization Budget</td>
                        <td>Set a time limit for optimization. If exceeded, return the best plan found so far. Prevents runaway optimization for pathological queries.</td>
                        <td>Guarantees bounded planning time. May sacrifice plan quality for very complex queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tiered Search Strategy</td>
                        <td>Try DP first. If N exceeds threshold, fall back to greedy. If still too slow, use a heuristic based on table sizes only.</td>
                        <td>Best plan quality for common cases. Graceful degradation for edge cases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Branch-and-Bound Pruning</td>
                        <td>During DP enumeration, maintain the cost of the best complete plan found so far. Prune any partial plan whose cost already exceeds the best.</td>
                        <td>Dramatically reduces plans evaluated. 10x-100x speedup on real workloads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Join Predicate Graph Analysis</td>
                        <td>Only enumerate subsets connected by join predicates. Disconnected table pairs cannot be joined efficiently without cross-products.</td>
                        <td>For sparse join graphs (most real queries), reduces space by orders of magnitude.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Scaling for Query Throughput
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan Cache</td>
                        <td>Cache query template to plan mappings. Parameterized queries share plans. LRU eviction with size limits.</td>
                        <td>Eliminates re-optimization for 80-95% of OLTP queries. Single most effective throughput optimization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Optimization</td>
                        <td>Optimizer state is read-only (statistics, catalog). Multiple threads can optimize different queries simultaneously without locks on shared data.</td>
                        <td>Linear scaling with CPU cores for optimization throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Incremental Statistics</td>
                        <td>Update statistics incrementally as data changes, rather than full re-analysis. Use reservoir sampling for approximate histograms.</td>
                        <td>Statistics stay fresh without expensive ANALYZE operations blocking the system.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prepared Statement Pooling</td>
                        <td>Application-level connection poolers (PgBouncer, ProxySQL) share prepared statements across connections, maximizing cache hit rates.</td>
                        <td>Reduces optimization overhead per connection. Critical for serverless database platforms.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Distributed Query Optimization
                </h3>
                <p>
                  In distributed databases like <TechTooltip techId="cockroachdb">CockroachDB</TechTooltip>{' '}
                  and <TechTooltip techId="spark">Spark</TechTooltip>, the optimizer must additionally decide
                  how to distribute computation across nodes:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Data Placement Awareness:</strong> The optimizer knows which data resides on which
                    nodes. Joins between co-located data avoid network transfer. The cost model accounts for
                    network latency and bandwidth.
                  </li>
                  <li>
                    <strong>Shuffle vs. Broadcast:</strong> For joins where data is not co-located, either
                    shuffle both sides by the join key (expensive but works for any size) or broadcast the
                    smaller table to all nodes (cheap if the table is small, disastrous if large).
                  </li>
                  <li>
                    <strong>Two-Phase Optimization:</strong> First optimize the logical/physical plan ignoring
                    distribution. Then add distribution operators (Distribute, Gather, Broadcast) as a second
                    pass, choosing the cheapest distribution strategy.
                  </li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Monitoring Optimizer Performance</strong>
                    In production, use <TechTooltip techId="prometheus">Prometheus</TechTooltip> to track
                    optimization latency percentiles (p50, p99), plan cache hit rate, and the frequency of
                    plan regressions (queries whose execution time increased after re-optimization).
                    Use <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards to visualize these
                    metrics and set alerts for optimization time spikes or cache eviction storms.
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
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  Every component in the optimizer pipeline has failure modes. Understanding these
                  bottlenecks and their mitigations is what separates a textbook design from a
                  production-ready one.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Symptom</th>
                        <th>Root Cause</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stale Statistics</td>
                        <td>Query performance degrades over time. EXPLAIN shows estimates far from actuals.</td>
                        <td>Data distribution changed since last ANALYZE. Optimizer uses outdated histograms.</td>
                        <td>Auto-analyze triggers based on row change percentage. Monitor estimation accuracy with pg_stat_user_tables.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cardinality Estimation Cliff</td>
                        <td>A single bad estimate causes cascading poor plan choices. Query goes from 100ms to 10 minutes.</td>
                        <td>Correlated columns violate independence assumption. Multi-join error amplification.</td>
                        <td>Multi-column statistics (CREATE STATISTICS in PostgreSQL). Adaptive execution for runtime correction. Query hints as escape hatch.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan Cache Pollution</td>
                        <td>Unique queries (e.g., with literal values instead of parameters) fill the cache, evicting useful plans.</td>
                        <td>ORM frameworks or ad-hoc queries generating unique SQL strings.</td>
                        <td>Query normalization (strip literals, parameterize). Separate caches for ad-hoc vs. prepared statements.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Optimization Time Explosion</td>
                        <td>Query takes 5+ seconds to plan (before any execution). Common with 15+ table joins or complex subqueries.</td>
                        <td>DP enumeration exceeds time budget. Rewrite rules interact and loop.</td>
                        <td>Optimization time budget with fallback to greedy. Rewrite rule phase limits. Decompose complex queries into CTEs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parameter Sniffing</td>
                        <td>First execution is fast (selective value), subsequent executions with common values are slow (same plan used).</td>
                        <td>Plan cached for first parameter value. Not suitable for different value distributions.</td>
                        <td>Plan-per-parameter-range. OPTIMIZE FOR UNKNOWN hint. Periodic plan re-evaluation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan Regression</td>
                        <td>After upgrading database version or refreshing statistics, some queries become slower.</td>
                        <td>New statistics or optimizer improvements change plan choices. Some changes are regressions.</td>
                        <td>Plan baselines (Oracle SPM, SQL Server Plan Guides). A/B test new plans before adoption. Canary rollouts for optimizer changes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The "Optimizer Paradox"</strong>
                    Making the optimizer smarter can sometimes make things worse. A more accurate cost model
                    explores more of the plan space, which increases optimization time. Better statistics
                    cause plan changes, which can cause regressions for queries that happened to benefit from
                    the old (incorrect) estimates. This is why production databases have conservative optimization
                    settings by default and provide extensive knobs for DBAs to control optimizer behavior.
                  </div>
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
                  Trade-offs and Decisions
                </h2>
                <p>
                  Every design decision in a query optimizer involves trade-offs. Understanding these
                  trade-offs is what interviewers are really testing — not whether you can recite
                  PostgreSQL internals, but whether you can reason about competing constraints.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Option A</th>
                        <th>Option B</th>
                        <th>Our Choice and Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Optimizer Framework</td>
                        <td>System R (bottom-up DP)</td>
                        <td>Cascades (top-down with memoization)</td>
                        <td><strong>System R</strong> for simplicity and predictable complexity bounds. Cascades is more extensible but harder to implement and debug. PostgreSQL chose System R; CockroachDB chose Cascades.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan Space</td>
                        <td>Left-deep trees only</td>
                        <td>Bushy trees (full search)</td>
                        <td><strong>Left-deep for OLTP, bushy for OLAP.</strong> Left-deep trees are simpler, pipeline-friendly, and sufficient for most queries. Bushy trees enable inter-operator parallelism but exponentially increase the search space.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Statistics Granularity</td>
                        <td>Single-column only</td>
                        <td>Multi-column histograms</td>
                        <td><strong>Single-column default, multi-column on demand.</strong> Multi-column stats have O(C^2) storage cost for C columns. Collect them only for known-correlated column groups.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost Model Complexity</td>
                        <td>Simple (I/O count only)</td>
                        <td>Detailed (I/O + CPU + memory + cache effects)</td>
                        <td><strong>Detailed.</strong> A simple I/O-only model fails for in-memory workloads where CPU cost dominates. The marginal implementation cost of tracking CPU is low.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Optimization Time vs. Plan Quality</td>
                        <td>Spend more time, get better plans</td>
                        <td>Quick optimization, possibly suboptimal plans</td>
                        <td><strong>Budget-based:</strong> spend up to X ms optimizing, then stop. For OLTP (simple queries), optimization takes microseconds. For OLAP (complex queries), spending 500ms on optimization is worthwhile if execution takes minutes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan Caching Strategy</td>
                        <td>Cache generic plans (ignore parameter values)</td>
                        <td>Cache per parameter value</td>
                        <td><strong>Adaptive:</strong> Start with generic plan. If runtime shows it performs poorly for certain values, switch to per-value optimization. PostgreSQL does this automatically for prepared statements after 5 executions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adaptive Execution</td>
                        <td>Plan once, execute as-is</td>
                        <td>Re-optimize during execution</td>
                        <td><strong>Adaptive for OLAP workloads</strong> (Spark, Databricks). The overhead of re-optimization is negligible compared to the execution time of multi-minute queries. For OLTP (sub-millisecond queries), the overhead is not justified.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Strategy</strong>
                    When discussing trade-offs, always state: (1) what you chose, (2) why, (3) what you gave up,
                    and (4) when you would choose differently. For example: "We chose System R because it has
                    predictable O(3^N) complexity and is simpler to implement. We gave up the extensibility of
                    Cascades. If we were building a database that needed to support many execution environments
                    (distributed, GPU, FPGA), we would choose Cascades for its rule-based extensibility."
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Key Invariants to Maintain
                </h3>
                <ul className="inline-list">
                  <li>
                    <strong>Correctness over performance:</strong> The optimizer must never produce a plan
                    that returns incorrect results. A wrong answer fast is worse than a correct answer slowly.
                    Every rewrite rule must be proven equivalence-preserving.
                  </li>
                  <li>
                    <strong>Bounded optimization time:</strong> No query should cause the optimizer to hang.
                    Time budgets with fallback to simpler strategies are essential for production use.
                  </li>
                  <li>
                    <strong>Monotonic improvement under accurate statistics:</strong> If statistics are
                    perfectly accurate, the cost-based optimizer should always find a plan at least as good
                    as any heuristic. If it does not, there is a bug in the cost model.
                  </li>
                  <li>
                    <strong>Graceful degradation:</strong> With stale or missing statistics, the optimizer
                    should produce reasonable plans using default assumptions (uniform distribution, 10%
                    selectivity for range predicates), not catastrophically bad ones.
                  </li>
                </ul>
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
                <p>
                  The following resources provide deep dives into query optimization concepts discussed
                  in this design:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Resource</th>
                        <th>Focus Area</th>
                        <th>Why Read It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Selinger et al. (1979) "Access Path Selection in a Relational Database Management System"</td>
                        <td>System R optimizer, DP join ordering</td>
                        <td>The foundational paper. Every modern optimizer descends from this work. Introduces the DP algorithm for join ordering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Graefe (1995) "The Cascades Framework for Query Optimization"</td>
                        <td>Cascades / Volcano optimizer framework</td>
                        <td>The alternative to System R. Used by SQL Server, CockroachDB, and Apache Calcite. Top-down search with memoization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leis et al. (2015) "How Good Are Query Optimizers, Really?"</td>
                        <td>Cardinality estimation accuracy</td>
                        <td>Landmark study showing that cardinality estimation errors are the dominant source of suboptimal plans. Motivates adaptive execution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL Documentation: "Planner/Optimizer" chapter</td>
                        <td>PostgreSQL optimizer internals</td>
                        <td>Practical documentation of a real optimizer. Explains cost model parameters, GEQO, and statistics collection.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CockroachDB Blog: "How We Built a Cost-Based SQL Optimizer"</td>
                        <td>Cascades in practice, distributed optimization</td>
                        <td>Modern optimizer implementation using Cascades. Covers distributed planning and adaptive execution in a NewSQL database.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Marcus et al. (2021) "Bao: Making Learned Query Optimization Practical"</td>
                        <td>ML-based query optimization</td>
                        <td>Shows how reinforcement learning can improve plan selection by learning from execution feedback. Represents the frontier of optimizer research.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spark AQE Documentation</td>
                        <td>Adaptive query execution</td>
                        <td>Practical implementation of runtime re-optimization. Covers partition coalescing, join strategy switching, and skew handling.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Technologies Referenced
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginTop: 16 }}>
                  {[
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'cockroachdb', name: 'CockroachDB', icon: '🪳' },
                    { id: 'spark', name: 'Apache Spark', icon: '⚡' },
                    { id: 'redis', name: 'Redis', icon: '🔴' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'kafka', name: 'Apache Kafka', icon: '📨' },
                  ].map((tech) => (
                    <Link
                      key={tech.id}
                      to={`/tech/${tech.id}`}
                      style={{
                        display: 'block',
                        padding: '12px 16px',
                        background: 'rgba(99,102,241,0.08)',
                        borderRadius: 10,
                        border: '1px solid rgba(99,102,241,0.15)',
                        textDecoration: 'none',
                        transition: 'all 0.2s',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '1.3rem' }}>{tech.icon}</span>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                          {tech.name}
                        </span>
                        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>&rarr;</span>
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

export default QueryOptimizer;
