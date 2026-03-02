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
  { id: 'environment-simulation', label: 'Environment Simulation' },
  { id: 'agent-architecture', label: 'Agent Architecture' },
  { id: 'experience-replay', label: 'Experience Replay & Memory' },
  { id: 'distributed-training', label: 'Distributed Training' },
  { id: 'policy-evaluation', label: 'Policy Evaluation & Deployment' },
  { id: 'reward-engineering', label: 'Reward Engineering & Curriculum' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ReinforcementLearningPlatform() {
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
            <h1 className="problem-detail__title">Design a Reinforcement Learning Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 DeepMind, OpenAI, NVIDIA, Meta, Amazon</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Distributed Systems</span>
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
                    <span className="summary-box__item-value">Design a scalable platform for training, evaluating, and deploying RL agents across diverse environments</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1000+ parallel environments, 1M+ steps/sec, 100+ concurrent experiments</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Distributed actor-learner coordination, experience replay at scale, GPU utilization, reward engineering</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PyTorch, Kubernetes, Redis, Kafka, S3, gRPC, Prometheus</span>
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
                  A Reinforcement Learning (RL) platform is infrastructure that enables researchers and engineers
                  to train agents that learn optimal behavior through interaction with environments. Unlike
                  supervised learning where labeled data is provided upfront, RL agents must explore environments,
                  collect experience through trial-and-error, and iteratively improve their policies to maximize
                  cumulative reward.
                </p>
                <p>
                  Companies like <strong>DeepMind</strong> (AlphaGo, AlphaStar), <strong>OpenAI</strong> (Dota 2,
                  robotics), <strong>NVIDIA</strong> (Isaac Gym for sim-to-real), <strong>Meta</strong> (recommendation
                  systems), and <strong>Amazon</strong> (warehouse robotics, supply chain optimization) all operate
                  large-scale RL platforms. These systems must coordinate thousands of parallel environment simulators,
                  manage terabytes of experience data, and efficiently utilize hundreds of GPUs for policy optimization.
                </p>
                <p>
                  Designing an RL platform tests your ability to handle the unique challenges of RL at scale:
                  the tight coupling between data generation and model training, the massive memory requirements
                  of experience replay buffers, the need for distributed actor-learner architectures, and the
                  complexity of reward engineering and curriculum learning.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    RL platform design is distinct from standard ML inference or training platforms.
                    The key differentiator is the <strong>online data generation loop</strong> — the model
                    generates its own training data by interacting with environments, creating a tight
                    feedback cycle that must be carefully orchestrated at scale.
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
                  architecture from first principles</strong> by understanding the unique properties of
                  reinforcement learning workloads. Here is the exact mental model to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the RL Training Loop
                </h3>
                <p>
                  Before thinking about distributed systems, understand what RL fundamentally does.
                  Strip away the complexity and reduce it to a core loop:
                </p>
                <ul className="inline-list">
                  <li><strong>Environment step:</strong> The agent takes an action, the environment returns the next observation, reward, and done flag.</li>
                  <li><strong>Experience collection:</strong> Transitions (state, action, reward, next_state) are stored in a replay buffer.</li>
                  <li><strong>Policy optimization:</strong> A neural network is trained on batches sampled from the replay buffer to improve decision-making.</li>
                  <li><strong>Evaluation:</strong> The updated policy is periodically tested on held-out episodes to measure progress.</li>
                </ul>
                <p>
                  This decomposition is critical because it reveals the <strong>data generation bottleneck</strong>.
                  Unlike supervised learning where data exists a priori, RL must generate its own data. The speed of
                  environment simulation directly bounds the speed of training. This single observation drives the
                  entire architecture toward massively parallel environment execution.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you start with "The fundamental bottleneck in RL is the coupling
                    between data generation and model training — let me decompose the training loop first,"
                    they immediately know you understand RL systems engineering, not just the algorithms.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of an RL platform are equally difficult. We rank sub-problems by complexity
                  to know where to invest our design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Actor-Learner Coordination</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Thousands of actors generate experience while learners update policies on GPUs. Synchronizing parameters without stalling either side requires careful pipelining and versioning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Experience Replay at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Replay buffers can reach 100GB+ of transitions. Prioritized sampling, efficient insertion, and memory management across distributed nodes is a systems challenge.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Environment Simulation Throughput</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Physics-based environments (robotics, games) are computationally expensive. Achieving 1M+ steps/sec requires GPU-accelerated and vectorized environments.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reward Engineering</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Poorly shaped rewards cause training failures. The platform must support iterative reward design, curriculum learning, and reward model training.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Experiment Tracking</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem — logging hyperparameters, metrics, and artifacts. Tools like MLflow or Weights and Biases solve this.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The distributed actor-learner coordination is the hardest problem.
                  This is where 50% of our design effort should go. An interviewer will probe deeply on how actors
                  and learners communicate, how staleness is managed, and how you scale each independently.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>1M+ environment steps/sec</strong> — A single CPU can run a basic Gym environment
                    at roughly 1,000 steps/sec. To hit 1M we need 1,000+ parallel environments, or GPU-accelerated
                    vectorized simulation. This rules out single-machine training.
                  </li>
                  <li>
                    <strong>100GB+ replay buffer</strong> — With high-dimensional observations (84x84x4 Atari frames
                    at 1M transitions = ~28GB, or 256-dim continuous states at 10M transitions = ~40GB), replay buffers
                    exceed single-machine RAM. We need distributed or tiered memory.
                  </li>
                  <li>
                    <strong>100+ concurrent experiments</strong> — Each experiment uses different hyperparameters,
                    algorithms, or environments. Resource isolation and scheduling across a GPU cluster is essential.
                  </li>
                  <li>
                    <strong>Sub-10ms policy inference latency</strong> — Actors must query the policy network to
                    select actions. If inference takes longer than the environment step, the GPU sits idle waiting
                    for observations. Batched inference on GPU is required.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    a distributed actor-learner architecture not because it is impressive, but because
                    a single machine physically cannot run 1,000 environments AND train a neural network
                    on GPU simultaneously. The constraint forced the separation.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on RL Requirements
                </h3>
                <p>
                  Now we reason about architecture. The RL training loop dictates three broad options:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single-Machine (Stable-Baselines3)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Cannot exceed single-GPU throughput. One machine runs maybe 32 vectorized environments and trains on one GPU. At 1M steps/sec with complex policies, this is 10-100x too slow.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Synchronous Distributed (Horovod-style)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Works for supervised learning where data is pre-collected. But RL generates data online — synchronous barriers between actors and learners waste GPU time waiting for the slowest actor.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Asynchronous Actor-Learner (IMPALA/Ape-X)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Actors and learners run independently. Actors generate experience using a slightly stale policy, learners consume from a shared buffer. No synchronization barriers. Scales linearly with actors.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The asynchronous actor-learner architecture is not chosen because
                  it is trendy. It is chosen because the RL data generation loop creates a producer-consumer
                  problem: actors produce experience at varying rates (environments have different step costs),
                  and learners consume it for gradient updates. Asynchronous decoupling maximizes utilization of
                  both CPU (for simulation) and GPU (for training) resources.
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
                      desc: 'Draw the boxes and arrows: environment simulators, actors, experience buffer, learners, parameter server, evaluation service. Identify data flow and communication patterns.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into the actor-learner coordination. Design the experience transport, parameter distribution, and staleness management. This is where you prove depth.',
                    },
                    {
                      title: 'Experience Replay Design',
                      desc: 'Define the replay buffer architecture — centralized vs. distributed, prioritized vs. uniform, memory management, and sampling strategies.',
                    },
                    {
                      title: 'Environment Simulation Pipeline',
                      desc: 'Design for maximum throughput — vectorized environments, GPU acceleration, batched stepping, and observation preprocessing.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your replay buffer hold 10M transitions in memory? Does your actor fleet generate enough steps/sec to keep the learner GPU saturated? Numbers catch wishful thinking.',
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
                    Many candidates design an RL platform as if it were a standard ML training platform with
                    a data pipeline feeding into a trainer. The critical difference is that data generation
                    and training are tightly coupled in RL — the policy being trained determines what data
                    gets generated. Ignoring this coupling leads to architectures that cannot handle on-policy
                    algorithms or manage experience staleness.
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
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Support multiple RL algorithms (DQN, PPO, SAC, A3C, IMPALA)</li>
                      <li>Run parallel environment simulations (CPU and GPU-accelerated)</li>
                      <li>Manage distributed experience replay buffers with prioritized sampling</li>
                      <li>Coordinate actor-learner communication with parameter distribution</li>
                      <li>Track experiments with hyperparameters, metrics, and checkpoints</li>
                      <li>Evaluate policies against benchmarks and custom metrics</li>
                      <li>Support curriculum learning and reward shaping workflows</li>
                      <li>Deploy trained policies for real-time inference</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Environment throughput of 1M+ steps/sec across the cluster</li>
                      <li>Training throughput of 100K+ gradient samples/sec per learner GPU</li>
                      <li>Policy inference latency under 10ms for actor action selection</li>
                      <li>Support 100+ concurrent experiments with resource isolation</li>
                      <li>Fault tolerance: actor failures do not crash training</li>
                      <li>Replay buffer capacity of 100GB+ with efficient prioritized sampling</li>
                      <li>Horizontal scalability — adding actors linearly increases throughput</li>
                      <li>Checkpoint and resume training from any point</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Fault tolerance: actor failures do not crash training"</strong> — This single statement
                    dictates that actors must be stateless workers. If an actor crashes, the learner continues
                    training on buffered experience while a replacement actor spins up. This is why we decouple
                    actors from learners via an experience buffer rather than direct communication.
                    <br /><br />
                    <strong>"1M+ steps/sec"</strong> — This means we cannot rely on Python-based Gym
                    environments running serially. We need vectorized environments (running N environments
                    in a single process via SubprocVecEnv) or GPU-accelerated simulators (NVIDIA Isaac Gym
                    runs 10,000+ environments on a single GPU). The throughput requirement forces our
                    simulation technology choices.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core RL training platform: environment simulation, experience
                    collection, distributed training, and policy evaluation. We will not cover sim-to-real transfer,
                    multi-task learning, or model-based RL in detail, but will note how they fit into the architecture.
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
                    <div className="estimation-card__value">1M+</div>
                    <div className="estimation-card__label">Steps/sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1,024</div>
                    <div className="estimation-card__label">Parallel Envs</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100GB+</div>
                    <div className="estimation-card__label">Replay Buffer</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">256</div>
                    <div className="estimation-card__label">GPUs in Cluster</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Env Steps per Actor</td>
                        <td>32 vectorized envs x 30 steps/sec each</td>
                        <td><code>~1,000 steps/sec</code></td>
                        <td>One actor node is far too slow. Need 1,000+ actors or GPU-accelerated environments.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Actors for 1M Steps/sec</td>
                        <td>1,000,000 / 1,000 per actor</td>
                        <td><code>~1,000 actors</code></td>
                        <td>Cluster-scale orchestration required. Kubernetes for scheduling and auto-scaling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Experience Data Rate</td>
                        <td>1M steps/sec x 1KB per transition</td>
                        <td><code>~1 GB/sec</code></td>
                        <td>Replay buffer must sustain 1 GB/sec write throughput. In-memory storage required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replay Buffer Size (Atari)</td>
                        <td>1M frames x 84x84x4 bytes</td>
                        <td><code>~28 GB</code></td>
                        <td>Fits in single machine RAM (128GB). For larger buffers, need distributed memory or disk-backed tiering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replay Buffer Size (Robotics)</td>
                        <td>10M transitions x 10KB per transition</td>
                        <td><code>~100 GB</code></td>
                        <td>Exceeds single machine. Need distributed replay (sharded across Redis nodes) or tiered storage with S3 backing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Learner GPU Throughput</td>
                        <td>256 batch x 400 updates/sec</td>
                        <td><code>~100K samples/sec</code></td>
                        <td>Must keep GPU saturated. If experience generation is slower than consumption, GPU idles. Actor count must be tuned.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parameter Broadcast</td>
                        <td>50MB model x 1,000 actors x every 100 steps</td>
                        <td><code>~5 GB/sec network</code></td>
                        <td>Cannot broadcast full model to every actor every step. Need incremental updates or pull-based parameter serving.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Compute-Bound vs. Data-Bound</strong>
                    RL training oscillates between two regimes. In <strong>data-bound</strong> mode, the learner
                    GPU is idle because actors have not generated enough fresh experience. In{' '}
                    <strong>compute-bound</strong> mode, actors have filled the buffer but the GPU cannot process
                    gradients fast enough. The optimal architecture keeps both saturated simultaneously. This
                    balance drives the ratio of actors-to-learners and is the most important tuning knob.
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
                      title: 'Why Separate Actors and Learners?',
                      desc: 'Constraint: Environment simulation is CPU-bound; policy optimization is GPU-bound. A single machine would alternate between CPU (stepping environments) and GPU (training), wasting whichever is idle. Separating actors (CPU workers running environments) from learners (GPU workers running backprop) lets both run at 100% utilization simultaneously. The actor fleet is sized to saturate the learner GPU throughput.',
                    },
                    {
                      title: 'Why a Centralized Experience Replay Buffer?',
                      desc: 'Constraint: Off-policy algorithms (DQN, SAC) need to sample from historical experience. Each actor generates a stream of transitions, but the learner needs random access across ALL actors\' experience for i.i.d. sampling. A centralized buffer (backed by Redis) collects experience from all actors and serves uniform/prioritized samples to learners. Without centralization, each learner would only see one actor\'s correlated trajectory — violating the i.i.d. assumption and degrading training.',
                    },
                    {
                      title: 'Why a Parameter Server?',
                      desc: 'Constraint: 1,000 actors need the latest policy weights to generate on-policy or near-on-policy experience. Broadcasting a 50MB model to 1,000 actors every update would require 50GB of network bandwidth per update. A parameter server stores the latest weights and lets actors PULL them on their own schedule. Actors that are mid-episode continue with slightly stale weights (acceptable for off-policy methods). This pull-based approach reduces network traffic by 10-100x compared to broadcast.',
                    },
                    {
                      title: 'Why Kafka for Experience Transport?',
                      desc: 'Constraint: 1,000 actors produce 1M transitions/sec. The learner must consume them reliably without data loss. If an actor sends transitions directly to the replay buffer and the buffer service crashes, data is lost. Kafka provides durable, ordered, high-throughput message delivery. Actors publish transitions to Kafka topics. The replay buffer service consumes from Kafka, ensuring no data loss even during failures. Kafka\'s partitioning also enables parallel consumption across multiple replay buffer shards.',
                    },
                    {
                      title: 'Why Kubernetes for Orchestration?',
                      desc: 'Constraint: 100+ concurrent experiments, each requiring different resource profiles (some need 8 actors, others need 500; some need 1 GPU, others need 8). Manual resource management is impossible. Kubernetes provides declarative resource scheduling: each experiment specifies its actor count, GPU requirements, and memory needs. K8s handles scheduling, auto-scaling, health checks, and restart-on-failure. An actor crash triggers automatic replacement within seconds.',
                    },
                    {
                      title: 'Why GPU-Accelerated Environments?',
                      desc: 'Constraint: Physics-based environments (robotics, continuous control) run at 30-100 steps/sec on CPU. Even with 1,000 actors, that is only 100K steps/sec — 10x short of our target. GPU-accelerated simulators (NVIDIA Isaac Gym, Brax) run environments entirely on GPU, achieving 10,000+ environments per GPU at 1,000+ steps/sec each. A single A100 GPU can simulate 10M steps/sec for simple environments. This eliminates the CPU-to-GPU data transfer bottleneck entirely.',
                    },
                    {
                      title: 'Why S3 for Checkpoints and Experience Archives?',
                      desc: 'Constraint: Experiments run for days to weeks, generating terabytes of checkpoints, replay buffer snapshots, and evaluation rollouts. Local disk on Kubernetes pods is ephemeral — pod restarts lose data. S3 provides durable, cheap, unlimited object storage. Checkpoints are saved to S3 every N training steps. If a learner crashes, it resumes from the latest S3 checkpoint. Old replay buffer data is archived to S3 for offline analysis and experience replay preloading.',
                    },
                    {
                      title: 'Why Prometheus and Grafana for Monitoring?',
                      desc: 'Constraint: With 1,000+ actors and multiple learner GPUs, failures can be silent. An actor might slow down due to memory pressure; a learner\'s loss might diverge. Without real-time observability, hours of GPU compute can be wasted on a failed experiment. Prometheus scrapes metrics (steps/sec, GPU utilization, loss curves, replay buffer size, parameter staleness) from every component. Grafana dashboards visualize them in real-time. Alerts trigger when metrics breach thresholds.',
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
                    Notice that we did not start with "let us use Kafka" or "let us use Kubernetes." We started
                    with constraints (throughput, fault tolerance, resource heterogeneity) and derived the
                    technology choices. This is the difference between a junior engineer who lists technologies
                    and a senior engineer who justifies them. In an interview, the justification IS the answer.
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
                  Now that we have justified every component, here is how they connect. The system
                  follows a distributed <strong>actor-learner architecture</strong> where data flows in a
                  continuous loop: environments generate experience, actors collect it, buffers store it,
                  learners optimize from it, and updated policies flow back to actors.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, background: 'rgba(15,23,42,0.6)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.15)' }}>
                    <defs>
                      <marker id="rl-arrow" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="rl-arrow-green" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="rl-arrow-amber" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <linearGradient id="rl-grad-env" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="rl-grad-buffer" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#f97316" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="rl-grad-learner" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="rl-grad-policy" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="rl-grad-eval" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="rl-grad-tracker" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#ec4899" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#be185d" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="450" y="32" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">RL Platform Architecture — Actor-Learner Loop</text>

                    {/* Environment Simulators */}
                    <rect x="30" y="60" width="200" height="110" rx="12" fill="url(#rl-grad-env)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="130" y="85" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="700">ENVIRONMENT SIMULATORS</text>
                    <text x="130" y="105" textAnchor="middle" fill="#94a3b8" fontSize="9">Vectorized / GPU-accelerated</text>
                    <rect x="50" y="115" width="68" height="22" rx="4" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" strokeWidth="0.8" />
                    <text x="84" y="130" textAnchor="middle" fill="#c4b5fd" fontSize="8">Env 1..32</text>
                    <rect x="126" y="115" width="68" height="22" rx="4" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" strokeWidth="0.8" />
                    <text x="160" y="130" textAnchor="middle" fill="#c4b5fd" fontSize="8">Env 33..64</text>
                    <text x="130" y="158" textAnchor="middle" fill="#64748b" fontSize="8">x N Actor Workers</text>

                    {/* Actor Workers */}
                    <rect x="30" y="200" width="200" height="80" rx="12" fill="url(#rl-grad-policy)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="130" y="225" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="700">ACTOR WORKERS</text>
                    <text x="130" y="242" textAnchor="middle" fill="#94a3b8" fontSize="9">Policy inference + env stepping</text>
                    <text x="130" y="258" textAnchor="middle" fill="#64748b" fontSize="8">1,000 actors x 32 envs each</text>
                    <text x="130" y="270" textAnchor="middle" fill="#64748b" fontSize="8">gRPC to Parameter Server</text>

                    {/* Arrow: Env -> Actors */}
                    <line x1="130" y1="170" x2="130" y2="198" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#rl-arrow)" />
                    <text x="144" y="188" fill="#8b5cf6" fontSize="7">obs, reward</text>

                    {/* Experience Buffer (center) */}
                    <rect x="310" y="130" width="280" height="120" rx="14" fill="url(#rl-grad-buffer)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="450" y="158" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">EXPERIENCE REPLAY BUFFER</text>
                    <text x="450" y="176" textAnchor="middle" fill="#94a3b8" fontSize="9">Distributed Redis cluster + S3 tiering</text>
                    <rect x="330" y="188" width="105" height="22" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="382" y="203" textAnchor="middle" fill="#fca5a5" fontSize="8">Prioritized Sampling</text>
                    <rect x="445" y="188" width="105" height="22" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="497" y="203" textAnchor="middle" fill="#fca5a5" fontSize="8">100GB+ Capacity</text>
                    <text x="450" y="237" textAnchor="middle" fill="#64748b" fontSize="8">Insertion: 1M transitions/sec | Sampling: 100K batches/sec</text>

                    {/* Arrow: Actors -> Buffer */}
                    <line x1="230" y1="240" x2="308" y2="200" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#rl-arrow)" />
                    <text x="258" y="212" fill="#3b82f6" fontSize="7">transitions</text>

                    {/* Kafka (between actors and buffer) */}
                    <rect x="260" y="290" width="120" height="44" rx="8" fill="rgba(249,115,22,0.1)" stroke="#f97316" strokeWidth="1.2" />
                    <text x="320" y="312" textAnchor="middle" fill="#fdba74" fontSize="9" fontWeight="600">Kafka</text>
                    <text x="320" y="325" textAnchor="middle" fill="#64748b" fontSize="7">Experience Stream</text>

                    {/* Arrow: Actors -> Kafka */}
                    <line x1="195" y1="280" x2="260" y2="305" stroke="#f97316" strokeWidth="1.2" markerEnd="url(#rl-arrow)" />

                    {/* Arrow: Kafka -> Buffer */}
                    <line x1="380" y1="305" x2="420" y2="252" stroke="#f97316" strokeWidth="1.2" markerEnd="url(#rl-arrow)" />

                    {/* Learner (GPU) */}
                    <rect x="310" y="310" width="280" height="110" rx="14" fill="url(#rl-grad-learner)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="450" y="338" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">LEARNER (GPU CLUSTER)</text>
                    <text x="450" y="356" textAnchor="middle" fill="#94a3b8" fontSize="9">PyTorch DDP / Multi-GPU Training</text>
                    <rect x="330" y="365" width="75" height="20" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="367" y="379" textAnchor="middle" fill="#6ee7b7" fontSize="8">DQN</text>
                    <rect x="412" y="365" width="75" height="20" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="449" y="379" textAnchor="middle" fill="#6ee7b7" fontSize="8">PPO</text>
                    <rect x="494" y="365" width="75" height="20" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="531" y="379" textAnchor="middle" fill="#6ee7b7" fontSize="8">SAC</text>
                    <text x="450" y="410" textAnchor="middle" fill="#64748b" fontSize="8">100K+ gradient samples/sec per A100 GPU</text>

                    {/* Arrow: Buffer -> Learner */}
                    <line x1="450" y1="252" x2="450" y2="308" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#rl-arrow)" />
                    <text x="462" y="280" fill="#ef4444" fontSize="7">sampled batches</text>

                    {/* Policy Network / Parameter Server */}
                    <rect x="660" y="200" width="210" height="100" rx="12" fill="url(#rl-grad-policy)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="765" y="225" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="700">PARAMETER SERVER</text>
                    <text x="765" y="242" textAnchor="middle" fill="#94a3b8" fontSize="9">Policy Network Weights</text>
                    <text x="765" y="260" textAnchor="middle" fill="#64748b" fontSize="8">Pull-based distribution</text>
                    <text x="765" y="275" textAnchor="middle" fill="#64748b" fontSize="8">Versioned parameters</text>
                    <text x="765" y="290" textAnchor="middle" fill="#64748b" fontSize="8">gRPC serving</text>

                    {/* Arrow: Learner -> Parameter Server */}
                    <line x1="590" y1="360" x2="660" y2="280" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#rl-arrow-green)" />
                    <text x="632" y="310" fill="#10b981" fontSize="7">updated weights</text>

                    {/* Arrow: Parameter Server -> Actors (curved path going up) */}
                    <path d="M 765 200 L 765 120 L 232 120" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" markerEnd="url(#rl-arrow)" />
                    <text x="500" y="112" textAnchor="middle" fill="#3b82f6" fontSize="7">pull latest policy weights</text>

                    {/* Evaluation Service */}
                    <rect x="660" y="340" width="210" height="80" rx="12" fill="url(#rl-grad-eval)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="765" y="365" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">EVALUATION SERVICE</text>
                    <text x="765" y="382" textAnchor="middle" fill="#94a3b8" fontSize="9">Periodic policy benchmarking</text>
                    <text x="765" y="398" textAnchor="middle" fill="#64748b" fontSize="8">Deterministic eval episodes</text>
                    <text x="765" y="410" textAnchor="middle" fill="#64748b" fontSize="8">Win-rate, avg return, success %</text>

                    {/* Arrow: Parameter Server -> Evaluation */}
                    <line x1="765" y1="300" x2="765" y2="338" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#rl-arrow-amber)" />
                    <text x="780" y="322" fill="#f59e0b" fontSize="7">checkpoint</text>

                    {/* Experiment Tracker */}
                    <rect x="310" y="460" width="280" height="70" rx="12" fill="url(#rl-grad-tracker)" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="450" y="485" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="700">EXPERIMENT TRACKER</text>
                    <text x="450" y="502" textAnchor="middle" fill="#94a3b8" fontSize="9">MLflow / W&B — Metrics, checkpoints, hyperparams</text>
                    <text x="450" y="518" textAnchor="middle" fill="#64748b" fontSize="8">Convergence curves | Reward plots | Video rollouts</text>

                    {/* Arrow: Learner -> Experiment Tracker */}
                    <line x1="450" y1="420" x2="450" y2="458" stroke="#ec4899" strokeWidth="1.2" markerEnd="url(#rl-arrow)" />
                    <text x="462" y="442" fill="#ec4899" fontSize="7">metrics + logs</text>

                    {/* Arrow: Evaluation -> Experiment Tracker */}
                    <line x1="700" y1="420" x2="590" y2="475" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#rl-arrow-amber)" />
                    <text x="660" y="445" fill="#f59e0b" fontSize="7">eval results</text>

                    {/* S3 Checkpoint Store */}
                    <rect x="660" y="460" width="210" height="60" rx="12" fill="rgba(99,102,241,0.08)" stroke="#6366f1" strokeWidth="1.2" />
                    <text x="765" y="485" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">S3 Checkpoint Store</text>
                    <text x="765" y="502" textAnchor="middle" fill="#64748b" fontSize="8">Model snapshots, replay archives</text>

                    {/* Arrow: Learner -> S3 */}
                    <line x1="560" y1="420" x2="660" y2="475" stroke="#6366f1" strokeWidth="1.0" strokeDasharray="4 3" markerEnd="url(#rl-arrow)" />

                    {/* Kubernetes Orchestration border */}
                    <rect x="15" y="48" width="870" height="540" rx="18" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="8 4" />
                    <text x="450" y="578" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">Kubernetes Cluster — Auto-scaling, Health Checks, Resource Scheduling</text>

                    {/* Prometheus + Grafana */}
                    <rect x="30" y="310" width="160" height="50" rx="8" fill="rgba(234,179,8,0.08)" stroke="#eab308" strokeWidth="1" />
                    <text x="110" y="332" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="600">Prometheus + Grafana</text>
                    <text x="110" y="350" textAnchor="middle" fill="#64748b" fontSize="7">Steps/sec, GPU util, loss</text>

                    {/* Arrow: Learner -> Prometheus */}
                    <line x1="310" y1="370" x2="190" y2="340" stroke="#eab308" strokeWidth="0.8" strokeDasharray="3 2" />
                    {/* Arrow: Actors -> Prometheus */}
                    <line x1="110" y1="280" x2="110" y2="310" stroke="#eab308" strokeWidth="0.8" strokeDasharray="3 2" />

                    {/* Legend */}
                    <rect x="30" y="395" width="180" height="85" rx="8" fill="rgba(15,23,42,0.5)" stroke="#334155" strokeWidth="0.8" />
                    <text x="40" y="412" fill="#94a3b8" fontSize="8" fontWeight="600">DATA FLOW LEGEND</text>
                    <line x1="40" y1="425" x2="68" y2="425" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="74" y="429" fill="#94a3b8" fontSize="7">Experience / transitions</text>
                    <line x1="40" y1="440" x2="68" y2="440" stroke="#10b981" strokeWidth="1.5" />
                    <text x="74" y="444" fill="#94a3b8" fontSize="7">Updated model weights</text>
                    <line x1="40" y1="455" x2="68" y2="455" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="74" y="459" fill="#94a3b8" fontSize="7">Policy weight pulls</text>
                    <line x1="40" y1="470" x2="68" y2="470" stroke="#f59e0b" strokeWidth="1.2" />
                    <text x="74" y="474" fill="#94a3b8" fontSize="7">Evaluation + checkpoints</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Environment Simulation Layer',
                      desc: 'Runs thousands of parallel environment instances. Each actor worker manages a batch of vectorized environments. For physics-based tasks, GPU-accelerated simulators (Isaac Gym, Brax) run on dedicated GPU nodes. Why vectorized? Because Python\'s GIL prevents true parallelism within a process — vectorized environments use a single process with NumPy/JAX batch operations, avoiding per-step Python overhead.',
                    },
                    {
                      title: 'Actor Layer',
                      desc: 'Actor workers run the policy inference loop: receive observations from environments, query the policy network for actions, step the environments, and package transitions. Actors are stateless — they pull policy weights from the parameter server periodically. Why stateless? Because stateless actors can be killed and replaced instantly by Kubernetes without losing training state.',
                    },
                    {
                      title: 'Experience Transport Layer (Kafka)',
                      desc: 'Actors publish transitions to Kafka topics partitioned by experiment ID. The replay buffer service consumes from these topics. Why Kafka and not direct writes? Because Kafka provides backpressure, durability, and replay capability. If the replay buffer is temporarily slow, Kafka buffers the transitions without blocking actors.',
                    },
                    {
                      title: 'Replay Buffer Layer (Redis + S3)',
                      desc: 'A distributed Redis cluster stores the hot replay buffer in memory for fast random sampling. Old transitions are archived to S3. Prioritized Experience Replay (PER) assigns sampling priorities based on TD-error magnitude. Why Redis? Because uniform random sampling from 100GB of data requires sub-millisecond random access — only in-memory storage achieves this.',
                    },
                    {
                      title: 'Learner Layer (GPU)',
                      desc: 'Learner nodes with A100/H100 GPUs consume batches from the replay buffer and run gradient updates. For multi-GPU training, PyTorch DDP synchronizes gradients across GPUs. Updated weights are pushed to the parameter server. Why separate from actors? Because GPU resources are expensive and must be utilized at 95%+ — mixing environment stepping with gradient computation wastes GPU cycles on CPU-bound work.',
                    },
                    {
                      title: 'Evaluation and Experiment Tracking Layer',
                      desc: 'The evaluation service periodically loads the latest checkpoint and runs deterministic evaluation episodes (fixed seeds, no exploration). Results are logged to the experiment tracker (MLflow/W&B). Why deterministic evaluation? Because stochastic policy exploration adds variance to metrics. Deterministic evaluation gives a clean signal of whether the policy is actually improving.',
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

          {/* ============ ENVIRONMENT SIMULATION ============ */}
          <section id="environment-simulation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎮</span>
                  Environment Simulation
                </h2>
                <p>
                  The environment simulation layer is the data engine of the RL platform. Its throughput
                  directly determines how fast agents can learn. Here we design for maximum steps/sec while
                  supporting diverse environment types — from simple Atari games to high-fidelity robotics.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Simulation Strategies: From CPU to GPU
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Steps/sec (per node)</th>
                        <th>Best For</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serial (single env)</td>
                        <td><code>30-1,000</code></td>
                        <td>Debugging, simple envs</td>
                        <td>Easy to implement but hopelessly slow at scale. Only for development.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SubprocVecEnv (multi-process)</td>
                        <td><code>1,000-10,000</code></td>
                        <td>Atari, board games</td>
                        <td>Spawns N Python processes, each running one env. IPC overhead limits scaling beyond 32-64 envs per node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vectorized (batched NumPy/JAX)</td>
                        <td><code>10,000-100,000</code></td>
                        <td>Continuous control, custom envs</td>
                        <td>Single process, all envs in one array operation. Requires env to be implemented in vectorized math — not all envs support this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU-Accelerated (Isaac Gym/Brax)</td>
                        <td><code>100,000-10,000,000</code></td>
                        <td>Robotics, physics simulation</td>
                        <td>Entire env runs on GPU. Eliminates CPU-GPU data transfer. Requires env to be written in CUDA/JAX. Maximum throughput.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  GPU-Accelerated Environment Pipeline
                </h3>
                <p>
                  For high-fidelity environments (robotics, continuous control), we use GPU-accelerated simulation.
                  The key insight is that physics simulation is embarrassingly parallel — stepping 10,000 independent
                  environments is equivalent to a single batched GPU kernel call.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Conceptual)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# GPU-Accelerated Vectorized Environment (Isaac Gym style)
class GPUVectorizedEnv:
    def __init__(self, num_envs=4096, device='cuda:0'):
        self.num_envs = num_envs
        self.device = device
        # All state tensors live on GPU
        self.obs = torch.zeros(num_envs, obs_dim, device=device)
        self.rewards = torch.zeros(num_envs, device=device)
        self.dones = torch.zeros(num_envs, dtype=torch.bool, device=device)

    def step(self, actions):  # actions: [num_envs, action_dim] on GPU
        # Physics step - entirely on GPU, no CPU roundtrip
        self.obs = self._physics_step(self.obs, actions)  # Batched CUDA kernel
        self.rewards = self._compute_rewards(self.obs)     # Batched reward
        self.dones = self._check_termination(self.obs)     # Batched check
        # Auto-reset done environments in-place
        self.obs[self.dones] = self._reset_envs(self.dones.sum())
        return self.obs, self.rewards, self.dones, {}

    # Throughput: 4096 envs x 1000 steps/sec = 4M steps/sec on single A100`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why GPU Environments Change Everything</strong>
                    <br />
                    Traditional RL (CPU envs + GPU training) spends 80% of wall-clock time on environment
                    stepping and CPU-to-GPU data transfer. GPU-accelerated environments eliminate this
                    bottleneck entirely — observations never leave the GPU. A single A100 running 4,096
                    Isaac Gym environments achieves the same throughput as 1,000 CPU actor nodes. This
                    is why NVIDIA invested heavily in Isaac Gym and why{' '}
                    <TechTooltip techId="pytorch">PyTorch</TechTooltip> added GPU tensor environments
                    as a first-class concept.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Observation Preprocessing Pipeline
                </h3>
                <p>
                  Raw environment observations often need preprocessing before the policy network can
                  consume them. The preprocessing pipeline is designed to run on the same device as the
                  environment to avoid data transfer:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Operation</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Frame Stacking</td>
                        <td>Concatenate last 4 frames</td>
                        <td>Provides temporal information (velocity, direction) from static frames. Essential for Atari.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Normalization</td>
                        <td>Running mean/std normalization</td>
                        <td>Continuous observations can have vastly different scales. Normalization stabilizes training by keeping inputs in a consistent range.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reward Clipping/Scaling</td>
                        <td>Clip to [-1, 1] or normalize</td>
                        <td>Prevents reward magnitude from dominating gradients. Atari rewards range from 0 to 1000+; clipping makes learning stable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Action Mapping</td>
                        <td>Rescale [-1, 1] to env range</td>
                        <td>Neural networks output bounded values. Mapping to the environment action space ensures valid actions.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AGENT ARCHITECTURE ============ */}
          <section id="agent-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Agent Architecture
                </h2>
                <p>
                  The platform must support multiple RL algorithm families, each with fundamentally different
                  data requirements, network architectures, and training loops. The agent abstraction layer
                  provides a unified interface while allowing algorithm-specific optimizations.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Supported Algorithm Families
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Type</th>
                        <th>Data Requirement</th>
                        <th>Key Architecture Implications</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DQN (Deep Q-Network)</td>
                        <td>Off-policy, value-based</td>
                        <td>Replay buffer (any past experience)</td>
                        <td>Uses target network (copy of Q-network updated periodically). Epsilon-greedy exploration. Replay buffer can be large and stale. Simple to distribute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PPO (Proximal Policy Optimization)</td>
                        <td>On-policy, policy gradient</td>
                        <td>Fresh rollouts only (discard after use)</td>
                        <td>Requires data from the CURRENT policy. Cannot reuse old experience. Actors must synchronize with the learner after each update. Limits the actor-learner decoupling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SAC (Soft Actor-Critic)</td>
                        <td>Off-policy, actor-critic</td>
                        <td>Replay buffer (moderate staleness OK)</td>
                        <td>Entropy regularization encourages exploration. Uses two Q-networks to reduce overestimation. Continuous action spaces only. Most sample-efficient off-policy method.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IMPALA (Importance Weighted Actor-Learner)</td>
                        <td>Off-policy corrected, policy gradient</td>
                        <td>Slightly stale rollouts with V-trace correction</td>
                        <td>Designed for distributed training. V-trace importance weights correct for staleness between actor and learner policies. The gold standard for scalable RL.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Agent (MAPPO, QMIX)</td>
                        <td>Multi-agent cooperative/competitive</td>
                        <td>Joint experience from all agents</td>
                        <td>Each agent has its own policy but shares a centralized critic (CTDE paradigm). Replay buffer stores joint transitions. Communication overhead scales with agent count.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  On-Policy vs. Off-Policy: Architecture Impact
                </h3>
                <p>
                  The choice between on-policy and off-policy algorithms fundamentally changes the
                  platform architecture. This is a critical distinction that many candidates miss:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔄',
                      title: 'On-Policy (PPO)',
                      desc: 'Actors collect a fixed batch of rollouts, pause, wait for the learner to update, receive new weights, then resume collecting. This synchronization barrier means actors are idle during training and vice versa. GPU utilization drops to 50%. To compensate, we use LARGE batches (thousands of steps per update) to amortize the synchronization cost. Architecture: synchronous, lock-step actors and learner.',
                    },
                    {
                      icon: '📦',
                      title: 'Off-Policy (DQN/SAC)',
                      desc: 'Actors continuously generate experience into the replay buffer. The learner continuously samples and trains. No synchronization barriers. Both run at maximum throughput independently. GPU utilization stays at 95%+. The trade-off: slightly stale data in the buffer. Architecture: fully asynchronous actor-learner decoupling — which is why our default architecture assumes off-policy.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Network Architecture Abstraction
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Agent Interface)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class RLAgent(ABC):
    """Unified interface for all RL algorithms on the platform."""

    @abstractmethod
    def select_action(self, obs: Tensor) -> Tuple[Tensor, Dict]:
        """Actor-side: given observation, return action + metadata."""
        pass

    @abstractmethod
    def train_step(self, batch: ReplayBatch) -> Dict[str, float]:
        """Learner-side: given batch from replay, return loss metrics."""
        pass

    @abstractmethod
    def get_policy_state(self) -> Dict[str, Tensor]:
        """Return serializable policy weights for parameter server."""
        pass

    @abstractmethod
    def load_policy_state(self, state: Dict[str, Tensor]):
        """Load policy weights pulled from parameter server."""
        pass

    @property
    @abstractmethod
    def is_on_policy(self) -> bool:
        """Determines sync vs async actor-learner coordination."""
        pass`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: Multi-Agent Considerations</strong>
                    <br />
                    Multi-agent RL adds a layer of complexity: the environment is non-stationary from each
                    agent's perspective (other agents are changing their policies simultaneously). The platform
                    must support <strong>centralized training with decentralized execution (CTDE)</strong> —
                    during training, agents share a centralized critic that sees all agents' observations,
                    but during deployment, each agent acts independently using only its own observations.
                    This requires the replay buffer to store joint transitions and the training loop to
                    handle variable numbers of agents.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EXPERIENCE REPLAY & MEMORY ============ */}
          <section id="experience-replay">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Experience Replay & Memory Management
                </h2>
                <p>
                  The experience replay buffer is the <strong>central data store</strong> of the RL platform.
                  It receives transitions from all actors, serves sampled batches to learners, and must
                  handle massive throughput with low latency. Getting this right is critical for training
                  efficiency.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Replay Buffer Architecture
                </h3>
                <p>
                  We use a two-tier storage architecture: <TechTooltip techId="redis">Redis</TechTooltip> for
                  the hot tier (recent, high-priority transitions) and <TechTooltip techId="s3">S3</TechTooltip>{' '}
                  for the cold tier (archived experience for offline analysis and warm-starting new experiments).
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Storage</th>
                        <th>Capacity</th>
                        <th>Access Latency</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot (Active Replay)</td>
                        <td><code>Redis Cluster</code></td>
                        <td>100 GB</td>
                        <td>&lt;1ms</td>
                        <td>Active sampling for training. Prioritized Experience Replay with sum-tree indexing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Warm (Recent Archive)</td>
                        <td><code>NVMe SSD</code></td>
                        <td>1 TB</td>
                        <td>~1ms</td>
                        <td>Overflow from Redis. Recent transitions that may be promoted back to hot tier if priorities change.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold (Archive)</td>
                        <td><code>S3</code></td>
                        <td>Unlimited</td>
                        <td>50-100ms</td>
                        <td>Long-term storage for offline RL, analysis, and pre-loading buffers for new experiments.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Prioritized Experience Replay (PER)
                </h3>
                <p>
                  Not all transitions are equally informative. Transitions where the agent made a large
                  prediction error (high TD-error) are more valuable for learning than transitions the
                  agent already predicts well. PER samples transitions proportional to their priority,
                  dramatically accelerating convergence.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Prioritized Replay Buffer)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class PrioritizedReplayBuffer:
    """Distributed prioritized experience replay backed by Redis."""

    def __init__(self, capacity=10_000_000, alpha=0.6, beta=0.4):
        self.capacity = capacity
        self.alpha = alpha  # Priority exponent (0=uniform, 1=full priority)
        self.beta = beta    # IS weight correction (annealed to 1.0)
        self.sum_tree = SumTree(capacity)  # O(log N) sampling
        self.min_tree = MinTree(capacity)  # O(1) max IS weight

    def add(self, transition, td_error=None):
        # New transitions get maximum priority (ensure they are sampled at least once)
        priority = self._compute_priority(td_error) if td_error else self.max_priority
        self.sum_tree.add(priority, transition)

    def sample(self, batch_size=256):
        # Stratified sampling: divide total priority into batch_size segments
        segment = self.sum_tree.total() / batch_size
        indices, priorities, transitions = [], [], []
        for i in range(batch_size):
            a, b = segment * i, segment * (i + 1)
            value = random.uniform(a, b)
            idx, priority, transition = self.sum_tree.get(value)
            indices.append(idx)
            priorities.append(priority)
            transitions.append(transition)
        # Importance sampling weights to correct for non-uniform sampling bias
        weights = (len(self) * np.array(priorities) / self.sum_tree.total()) ** (-self.beta)
        weights /= weights.max()  # Normalize
        return indices, transitions, weights

    def update_priorities(self, indices, td_errors):
        for idx, td_error in zip(indices, td_errors):
            priority = self._compute_priority(td_error)
            self.sum_tree.update(idx, priority)

    # O(log N) insertion and sampling via sum-tree data structure`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Sum-Tree for Prioritized Sampling?</strong>
                    <br />
                    Naive prioritized sampling would iterate all N transitions to compute sampling
                    probabilities — O(N) per sample, which at N=10M is far too slow. The sum-tree
                    data structure stores cumulative priority sums in a binary tree, enabling O(log N)
                    proportional sampling. With N=10M, each sample requires only ~23 tree lookups
                    instead of 10M iterations. This is why PER is practical at scale.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Distributed Replay Buffer with Redis
                </h3>
                <p>
                  For replay buffers exceeding single-machine memory, we shard across a{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> cluster. Each shard holds a
                  portion of the buffer with its own local sum-tree. Sampling is performed in two stages:
                </p>
                <div className="step-flow" style={{ marginTop: 12 }}>
                  {[
                    {
                      title: 'Shard Selection',
                      desc: 'Each shard reports its total priority sum to a coordinator. The coordinator selects shards proportional to their total priority. Shards with higher-priority transitions are sampled more frequently.',
                    },
                    {
                      title: 'Local Sampling',
                      desc: 'The selected shard performs local sum-tree sampling to select specific transitions. This two-level sampling maintains the correctness of PER while distributing the memory load.',
                    },
                    {
                      title: 'Batch Assembly',
                      desc: 'Sampled transitions from multiple shards are assembled into a training batch and sent to the learner via gRPC. The batch includes importance sampling weights computed from global priority statistics.',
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
                    <strong>Memory Management Gotcha</strong>
                    <br />
                    A common mistake is storing raw observations in the replay buffer. For Atari (84x84x4
                    uint8 frames), 10M transitions = 28GB. But if you store the observations as float32
                    tensors (as many naive implementations do), the same buffer requires 112GB — 4x larger.
                    The platform must enforce uint8 storage for image observations and convert to float32
                    only when sampling batches for training. This optimization alone can make the difference
                    between fitting in memory and requiring expensive distributed sharding.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DISTRIBUTED TRAINING ============ */}
          <section id="distributed-training">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔀</span>
                  Distributed Training
                </h2>
                <p>
                  Distributed RL training is fundamentally different from distributed supervised learning.
                  In supervised learning, data is fixed and we distribute computation. In RL, data is
                  generated online and we must distribute <em>both</em> data generation and computation
                  while keeping them synchronized.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Actor-Learner Architectures
                </h3>
                <p>
                  Three major paradigms exist for distributed RL. Each makes different trade-offs between
                  staleness, throughput, and simplicity:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Architecture</th>
                        <th>Actor Count</th>
                        <th>Staleness</th>
                        <th>Throughput</th>
                        <th>Used By</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ape-X DQN</td>
                        <td>100-1000</td>
                        <td>Medium (periodic sync)</td>
                        <td>Very High</td>
                        <td>DeepMind, Atari benchmarks</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IMPALA</td>
                        <td>100-1000</td>
                        <td>Low (V-trace correction)</td>
                        <td>Very High</td>
                        <td>DeepMind, StarCraft, general-purpose</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SEED RL</td>
                        <td>1000+</td>
                        <td>Zero (centralized inference)</td>
                        <td>Maximum</td>
                        <td>Google, large-scale training</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed PPO</td>
                        <td>32-256</td>
                        <td>None (synchronous)</td>
                        <td>Moderate</td>
                        <td>OpenAI, robotics</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  IMPALA Architecture: Our Default Choice
                </h3>
                <p>
                  IMPALA (Importance Weighted Actor-Learner Architecture) is our default distributed RL
                  architecture because it combines high throughput with correctness guarantees. Here is
                  the data flow:
                </p>

                <div className="step-flow" style={{ marginTop: 12 }}>
                  {[
                    {
                      title: 'Actor Rollout Collection',
                      desc: 'Each actor runs a local copy of the policy on its vectorized environments. It collects a trajectory of T steps (typically T=20-80), recording (observation, action, reward, policy_logits) at each step. The actor\'s policy may be slightly stale (N gradient steps behind the learner). This staleness is the key trade-off.',
                    },
                    {
                      title: 'Trajectory Shipping via Kafka',
                      desc: 'Complete trajectories are serialized and published to Kafka topics. Unlike individual transitions (Ape-X), IMPALA ships entire trajectories because V-trace correction requires sequential data. Kafka partitioning ensures load balancing across learner consumers.',
                    },
                    {
                      title: 'V-Trace Importance Weight Correction',
                      desc: 'The learner receives trajectories generated by a stale policy (the actor\'s version). V-trace computes importance sampling ratios: rho_t = pi_learner(a|s) / pi_actor(a|s). These ratios correct for the distribution mismatch. Ratios are clipped (rho_bar, c_bar) to bound variance. This is what makes IMPALA an off-policy-corrected on-policy method.',
                    },
                    {
                      title: 'GPU Gradient Update',
                      desc: 'The learner computes policy gradient and value loss using V-trace-corrected targets on the GPU. Gradients are computed via PyTorch autograd and applied with Adam optimizer. Updated weights are pushed to the parameter server.',
                    },
                    {
                      title: 'Asynchronous Parameter Distribution',
                      desc: 'The parameter server stores the latest model weights. Actors pull new weights at the start of each rollout (not every step — too expensive). This pull-based approach minimizes network traffic while keeping actor staleness bounded to T steps x pull_interval.',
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
                  Parameter Server Design
                </h3>
                <p>
                  The parameter server is the nexus between learners and actors. It must handle high
                  read throughput (1,000 actors pulling weights) with low latency while maintaining
                  consistency. We use <TechTooltip techId="grpc">gRPC</TechTooltip> for communication
                  due to its efficient binary serialization and streaming support.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Protocol Buffer (Parameter Server API)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`service ParameterServer {
  // Learner pushes updated weights after each gradient step
  rpc PushWeights(WeightUpdate) returns (Ack);

  // Actors pull the latest policy weights
  rpc PullWeights(WeightRequest) returns (WeightResponse);

  // Streaming: actor subscribes to weight updates (push-based option)
  rpc StreamWeights(WeightRequest) returns (stream WeightResponse);
}

message WeightUpdate {
  int64 version = 1;           // Monotonically increasing version
  bytes serialized_state = 2;  // Compressed model state_dict
  string algorithm = 3;        // DQN, PPO, SAC, etc.
  int64 training_step = 4;     // Global training step counter
}

message WeightRequest {
  int64 current_version = 1;   // Actor's current version
  string experiment_id = 2;    // Multi-experiment isolation
}

// Delta compression: only send changed parameters
// For a 50MB model, delta updates are typically 1-5MB (90% savings)`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Staleness Management</strong>
                    <br />
                    Policy staleness (the gap between the actor's policy version and the learner's) is
                    the central tension in distributed RL. Too stale: actors generate experience from a
                    policy so old that training on it is useless. Too fresh (synchronous): actors idle
                    waiting for updates, wasting CPU. Our platform tracks staleness as a{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> metric and alerts when
                    the average staleness exceeds a configurable threshold (typically 5-10 gradient steps).
                    If staleness grows, the system auto-scales actors or reduces rollout length.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ POLICY EVALUATION & DEPLOYMENT ============ */}
          <section id="policy-evaluation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Policy Evaluation & Deployment
                </h2>
                <p>
                  A trained RL policy is useless if it cannot be reliably evaluated and deployed. The
                  evaluation service measures policy quality, and the deployment pipeline serves policies
                  for real-time inference in production environments.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Evaluation Service Design
                </h3>
                <p>
                  Evaluation must be decoupled from training to avoid distorting training throughput
                  metrics. The evaluation service runs as an independent{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> deployment:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Evaluation Type</th>
                        <th>Frequency</th>
                        <th>Episodes</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quick Eval</td>
                        <td>Every 10K training steps</td>
                        <td>10 episodes</td>
                        <td>Fast sanity check. Detects catastrophic failures (reward collapse) early. Low-confidence but frequent.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Standard Eval</td>
                        <td>Every 100K training steps</td>
                        <td>100 episodes</td>
                        <td>Main evaluation metric. Computes mean return with 95% confidence intervals. Used for hyperparameter comparison.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Benchmark</td>
                        <td>End of training</td>
                        <td>1,000 episodes</td>
                        <td>Publication-quality results. Low-variance estimate suitable for comparing against baselines and prior work.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Env Generalization</td>
                        <td>End of training</td>
                        <td>100 eps x N envs</td>
                        <td>Tests policy on unseen environment variations (different seeds, parameters). Measures generalization, not just memorization.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Convergence Metrics Dashboard
                </h3>
                <p>
                  The experiment tracker records and visualizes key convergence metrics in real-time
                  via <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>What It Measures</th>
                        <th>Healthy Range</th>
                        <th>Red Flag</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mean Episode Return</td>
                        <td>Average cumulative reward per episode</td>
                        <td>Monotonically increasing (with noise)</td>
                        <td>Sudden drop or plateau for more than 100K steps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Policy Entropy</td>
                        <td>Randomness of action selection</td>
                        <td>Gradually decreasing (converging to deterministic)</td>
                        <td>Collapse to near-zero early (premature convergence) or staying high (no learning)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Value Loss</td>
                        <td>Accuracy of value function predictions</td>
                        <td>Decreasing over training</td>
                        <td>Increasing or oscillating wildly (instability)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KL Divergence (PPO)</td>
                        <td>How much the policy changed per update</td>
                        <td>Within target KL range (0.01-0.02)</td>
                        <td>Exceeding target consistently (updates too large, learning unstable)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replay Buffer Utilization</td>
                        <td>Percentage of buffer capacity used</td>
                        <td>80-95% during active training</td>
                        <td>Below 50% (actors too slow) or 100% with high eviction rate (buffer too small)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Steps per Second (SPS)</td>
                        <td>Environment throughput across all actors</td>
                        <td>Stable at target (1M+ SPS)</td>
                        <td>Declining over time (memory leaks, environment slowdowns)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Policy Deployment Pipeline
                </h3>
                <p>
                  Once a policy passes evaluation thresholds, it enters the deployment pipeline for
                  production inference:
                </p>

                <div className="step-flow" style={{ marginTop: 12 }}>
                  {[
                    {
                      title: 'Model Export & Optimization',
                      desc: 'The PyTorch model is exported to TorchScript or ONNX for framework-independent inference. For latency-critical deployments, the model is further optimized with TensorRT (NVIDIA) or torch.compile for 2-5x speedup. Quantization (FP16/INT8) reduces model size and inference latency with minimal quality loss.',
                    },
                    {
                      title: 'Canary Deployment',
                      desc: 'The new policy is deployed alongside the current production policy. 5% of traffic is routed to the new policy. Metrics (latency, reward, failure rate) are monitored for 1-24 hours. If metrics degrade, automatic rollback occurs. This prevents deploying a policy that performs well in simulation but fails in production.',
                    },
                    {
                      title: 'Inference Serving',
                      desc: 'Policies are served via a low-latency inference service (TorchServe or custom gRPC server). The service supports batched inference — accumulating requests over a short window (1-5ms) and processing them in a single GPU forward pass. This achieves 10x better GPU utilization than per-request inference.',
                    },
                    {
                      title: 'Production Monitoring',
                      desc: 'The deployed policy is continuously monitored for distribution shift. If the production environment diverges from the training environment (new states the policy has never seen), alerts trigger retraining. This closes the loop between deployment and training.',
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
                    <strong>Sim-to-Real Gap</strong>
                    <br />
                    For robotics applications, the biggest deployment challenge is the sim-to-real gap.
                    A policy trained in simulation may fail in the real world due to physics inaccuracies.
                    The platform mitigates this with <strong>domain randomization</strong> — training with
                    randomized physics parameters (friction, mass, latency) so the policy learns to be
                    robust to variations. The environment simulation layer must support configurable
                    parameter distributions for this purpose.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REWARD ENGINEERING & CURRICULUM ============ */}
          <section id="reward-engineering">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎯</span>
                  Reward Engineering & Curriculum Learning
                </h2>
                <p>
                  Reward design is often called the "dark art" of RL. A poorly designed reward function
                  can lead to reward hacking (the agent finds unintended shortcuts), sparse reward problems
                  (the agent never receives signal), or misaligned behavior. The platform provides
                  systematic tools for reward engineering.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Reward Function Patterns
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pattern</th>
                        <th>Description</th>
                        <th>When to Use</th>
                        <th>Risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sparse Reward</td>
                        <td>+1 for goal, 0 otherwise</td>
                        <td>Simple goals with short horizons (e.g., reach a position)</td>
                        <td>Agent may never discover the reward in complex environments. Exploration becomes critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dense Shaping</td>
                        <td>Continuous signal guiding toward goal</td>
                        <td>Complex tasks where sparse reward is too hard to discover</td>
                        <td>Risk of reward hacking — agent optimizes the shaping signal instead of the true objective.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Potential-Based Shaping</td>
                        <td>R_shaped = R + gamma * Phi(s') - Phi(s)</td>
                        <td>Provably does not change the optimal policy while accelerating learning</td>
                        <td>Requires a good potential function Phi, which is itself an engineering challenge.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intrinsic Motivation</td>
                        <td>Reward for novelty/curiosity (e.g., prediction error)</td>
                        <td>Exploration-heavy tasks with very sparse external rewards</td>
                        <td>Agent may become a "curiosity addict" — exploring endlessly without solving the task.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Learned Reward (RLHF-style)</td>
                        <td>Neural network trained from human preferences</td>
                        <td>Tasks where the true reward is hard to specify mathematically</td>
                        <td>Reward model can have blind spots. Requires ongoing human feedback data collection.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Curriculum Learning Pipeline
                </h3>
                <p>
                  Curriculum learning starts the agent on easy tasks and progressively increases difficulty.
                  This mirrors how humans learn — you do not teach calculus before arithmetic. The platform
                  implements automatic curriculum progression:
                </p>

                <div className="step-flow" style={{ marginTop: 12 }}>
                  {[
                    {
                      title: 'Stage Definition',
                      desc: 'The researcher defines N curriculum stages with increasing difficulty. Each stage specifies environment parameters (e.g., obstacle count, enemy skill level, physics complexity). Stages are stored as configuration in the experiment tracker.',
                    },
                    {
                      title: 'Automatic Progression',
                      desc: 'The platform monitors the agent\'s success rate at the current stage. When the success rate exceeds a threshold (e.g., 80% over 1,000 episodes), the agent automatically advances to the next stage. This eliminates manual babysitting of long training runs.',
                    },
                    {
                      title: 'Experience Mixing',
                      desc: 'When advancing to a new stage, the replay buffer retains some experience from previous stages. This prevents catastrophic forgetting — the agent maintains proficiency on easier tasks while learning harder ones. The mixing ratio is configurable (e.g., 70% current stage, 30% previous).',
                    },
                    {
                      title: 'Adaptive Difficulty (Self-Play)',
                      desc: 'For competitive tasks, the curriculum IS the agent\'s own past versions. The agent plays against checkpoints of itself from different training stages. As it improves, its opponents get harder. This is how AlphaGo and OpenAI Five achieved superhuman performance — they were their own curriculum.',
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
                    <strong>Reward Hacking: The Silent Failure Mode</strong>
                    <br />
                    Reward hacking is when the agent finds a way to maximize the reward signal without
                    actually solving the intended task. Classic example: a boat racing agent learned to
                    spin in circles collecting small bonuses instead of finishing the race. The platform
                    mitigates this with: (1) video rollout recording for human inspection, (2) multi-objective
                    reward dashboards that show decomposed reward components, and (3) automated anomaly
                    detection that flags when reward increases but task success rate does not.
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>RLHF Integration</strong>
                    <br />
                    For language model alignment (the hottest application of RL today), the platform supports
                    Reinforcement Learning from Human Feedback (RLHF). A reward model is trained on human
                    preference pairs ("response A is better than response B"), then used as the reward signal
                    for PPO training. The platform manages the full pipeline: preference data collection,
                    reward model training, PPO optimization, and KL-constrained policy updates to prevent
                    the model from drifting too far from the supervised fine-tuned base.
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
                  Each scaling strategy addresses a specific bottleneck identified from our capacity
                  estimation. We do not apply scaling techniques randomly — each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🖥️',
                      title: 'Horizontal Actor Scaling',
                      desc: <>Actors are stateless CPU workers managed by <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> Horizontal Pod Autoscaler. When the learner GPU utilization drops below 90% (data-starved), K8s automatically adds more actor pods. Each actor runs 32 vectorized environments. Scaling from 100 to 1,000 actors gives a linear 10x increase in environment throughput — no code changes required.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'Multi-GPU Learner',
                      desc: <>For large policy networks (100M+ parameters), single-GPU training is too slow. <TechTooltip techId="pytorch">PyTorch</TechTooltip> Distributed Data Parallel (DDP) spreads gradient computation across 4-8 GPUs. Each GPU processes a portion of the sampled batch, gradients are all-reduced, and parameters are updated synchronously. Linear speedup up to 8 GPUs; beyond that, communication overhead dominates.</>,
                    },
                    {
                      icon: '📦',
                      title: 'Sharded Replay Buffer',
                      desc: <>When the replay buffer exceeds single-machine RAM, shard across a <TechTooltip techId="redis">Redis</TechTooltip> cluster (8-16 nodes, 64GB each = 512GB-1TB total). Consistent hashing distributes transitions. Each shard maintains a local sum-tree for prioritized sampling. A coordinator aggregates shard priorities for globally correct PER sampling.</>,
                    },
                    {
                      icon: '🔄',
                      title: 'Pipeline Parallelism',
                      desc: 'The RL training loop has three stages: (1) environment stepping, (2) experience transport, (3) gradient computation. These can be pipelined — while the learner computes gradients on batch N, actors are already generating data for batch N+2, and batch N+1 is in transit. This hides latency and keeps all components busy simultaneously.',
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Experiment Scheduling',
                      desc: <>100+ experiments share a finite GPU cluster. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> resource quotas and priority classes ensure fair sharing. High-priority experiments (near convergence) get guaranteed GPU access. Low-priority experiments (hyperparameter sweeps) use preemptible instances at 70% cost savings. Gang scheduling ensures multi-GPU experiments get all GPUs simultaneously or none.</>,
                    },
                    {
                      icon: '💾',
                      title: 'Checkpoint & Resume',
                      desc: <>Training runs last days to weeks. Any failure without checkpointing wastes all compute. The platform checkpoints to <TechTooltip techId="s3">S3</TechTooltip> every N training steps: model weights, optimizer state, replay buffer snapshot (sampled subset), and curriculum stage. Resume loads the latest checkpoint and continues seamlessly. Checkpoints are versioned and retained for rollback.</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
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
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks in an RL platform and how we address each one.
                  Interviewers often ask: "What would fail first if you doubled the actor count?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Starvation</td>
                        <td>Actors generate experience slower than the learner consumes it</td>
                        <td>Auto-scale actor count. Monitor replay buffer fill rate vs. learner sample rate. Maintain a target ratio of 4:1 (insert:sample).</td>
                        <td>Learner GPU sits idle at 30% utilization while you pay for a $30K/month A100. Waste of expensive compute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Experience Transport Saturation</td>
                        <td>Kafka throughput limit reached when 1,000+ actors push 1GB/sec of transitions</td>
                        <td>Increase Kafka partitions. Use compression (LZ4) for transitions — 3-5x reduction. Batch transitions before publishing (100 transitions per message instead of 1).</td>
                        <td>Actors block on Kafka publish, reducing environment throughput. Backpressure propagates to simulation layer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replay Buffer Memory Pressure</td>
                        <td>High-dimensional observations (images, point clouds) fill Redis beyond capacity</td>
                        <td>Observation compression (uint8 instead of float32 saves 4x). Tiered storage: evict oldest transitions to S3. Limit per-experiment buffer size with quotas.</td>
                        <td>Redis OOM kills. Replay buffer service crashes, stalling training until buffer is rebuilt.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parameter Server Hotspot</td>
                        <td>1,000 actors simultaneously pull 50MB model weights — 50GB/sec network load</td>
                        <td>Delta compression (send only changed parameters — typically 5-10% of total). Stagger actor pull schedules with jitter. Replicate parameter server across 3 nodes for read throughput.</td>
                        <td>Actors starved of fresh weights. Policy staleness grows, degrading training quality. V-trace corrections become extreme.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Policy Staleness Divergence</td>
                        <td>With very large actor fleets, some actors lag many gradient steps behind</td>
                        <td>Track per-actor staleness. Discard experience from actors whose policy version is more than K steps behind. Force-pull weights when staleness exceeds threshold.</td>
                        <td>Training on very stale experience causes the policy to diverge. Loss spikes, returns collapse.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reward Hacking / Training Instability</td>
                        <td>Agent finds exploit in reward function or gradient updates destabilize the policy</td>
                        <td>Automated rollback to last stable checkpoint when reward drops more than 2 standard deviations. Gradient clipping (max_grad_norm=0.5). Learning rate warmup and decay schedules.</td>
                        <td>Hours of GPU compute wasted on a diverged experiment. Agent learns degenerate behavior that does not transfer.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing RL-specific bottlenecks demonstrates you have built real RL systems.
                    Say: "The biggest operational risk in this design is GPU starvation — the learner's A100
                    GPU costs $30K/month and sits idle if actors cannot generate experience fast enough.
                    Here is how I would detect and mitigate it..." This instantly signals senior-level thinking.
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
                        <th>Why It Is Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Asynchronous actor-learner</td>
                        <td>Maximum throughput, no synchronization barriers, linear scaling with actors</td>
                        <td>Policy staleness — actors use slightly outdated weights</td>
                        <td>V-trace importance corrections bound the staleness impact. The throughput gain (5-10x) far outweighs the slight staleness penalty. IMPALA proved this at DeepMind scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized replay buffer (Redis)</td>
                        <td>Global prioritized sampling, simple architecture, single source of truth</td>
                        <td>Network bottleneck between actors and buffer, single point of failure</td>
                        <td>Redis cluster provides replication for fault tolerance. The alternative (local per-actor buffers) breaks PER and reduces sample diversity. Centralization is correct for off-policy methods.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU-accelerated environments</td>
                        <td>100x throughput improvement, zero CPU-GPU transfer cost</td>
                        <td>Environment must be rewritten in CUDA/JAX, debugging is harder, limited environment support</td>
                        <td>For physics-based tasks (robotics, continuous control), the throughput gain makes previously infeasible experiments possible. For simpler envs (Atari), CPU vectorization is sufficient.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka for experience transport</td>
                        <td>Durability, backpressure handling, replay capability, decoupled actors and buffer</td>
                        <td>Added latency (1-10ms per message), operational complexity of Kafka cluster</td>
                        <td>Without Kafka, a replay buffer crash loses in-flight transitions. At 1M transitions/sec, even 1 second of lost data means 1M transitions gone. Kafka is insurance against data loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prioritized experience replay</td>
                        <td>2-5x faster convergence by focusing on high-error transitions</td>
                        <td>Computational overhead of sum-tree, importance sampling weight correction, priority staleness</td>
                        <td>The convergence speedup reduces total GPU hours by 50-80%. At $3/GPU-hour for A100, PER saves thousands of dollars per experiment. The O(log N) overhead is negligible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pull-based parameter distribution</td>
                        <td>Actors control their own update schedule, reduces network traffic by 10-100x</td>
                        <td>Actors may run with stale weights longer than necessary</td>
                        <td>Push-based (broadcast to all 1,000 actors on every gradient step) requires 50GB/sec of network bandwidth. Pull-based requires only ~500MB/sec (actors pull at different times). The network savings are essential.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Exploration-Exploitation Trade-off at the Platform Level</strong>
                    <br />
                    The exploration-exploitation dilemma exists not just in RL algorithms but in how we
                    allocate platform resources. <strong>Exploration</strong>: running many diverse experiments
                    with different hyperparameters, algorithms, and reward functions to discover what works.
                    <strong> Exploitation</strong>: concentrating all GPU resources on the best-performing
                    experiment to push it to convergence quickly.
                    <br /><br />
                    The platform implements <strong>Hyperband scheduling</strong> — start many experiments with
                    small resource budgets, evaluate early, and progressively allocate more resources to
                    the most promising experiments while killing underperformers. This is the platform-level
                    equivalent of multi-armed bandit optimization.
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
                  <li><span>1.</span>"IMPALA: Scalable Distributed Deep-RL with Importance Weighted Actor-Learner Architectures" - Espeholt et al., DeepMind (2018)</li>
                  <li><span>2.</span>"Distributed Prioritized Experience Replay (Ape-X)" - Horgan et al., DeepMind (2018)</li>
                  <li><span>3.</span>"SEED RL: Scalable and Efficient Deep-RL with Accelerated Central Inference" - Espeholt et al., Google (2020)</li>
                  <li><span>4.</span>"Isaac Gym: High Performance GPU-Based Physics Simulation for Robot Learning" - Makoviychuk et al., NVIDIA (2021)</li>
                  <li><span>5.</span>"Proximal Policy Optimization Algorithms" - Schulman et al., OpenAI (2017)</li>
                  <li><span>6.</span>"Soft Actor-Critic: Off-Policy Maximum Entropy RL with a Stochastic Actor" - Haarnoja et al., UC Berkeley (2018)</li>
                  <li><span>7.</span>"Prioritized Experience Replay" - Schaul et al., DeepMind (2016)</li>
                  <li><span>8.</span>"Brax: A Differentiable Physics Engine for Large Scale Rigid Body Simulation" - Freeman et al., Google (2021)</li>
                  <li><span>9.</span>"Training language models to follow instructions with human feedback (RLHF)" - Ouyang et al., OpenAI (2022)</li>
                  <li><span>10.</span>"Dota 2 with Large Scale Distributed Reinforcement Learning" - Berner et al., OpenAI (2019)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'tensorflow', name: 'TensorFlow', icon: '🧠' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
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

export default ReinforcementLearningPlatform;
