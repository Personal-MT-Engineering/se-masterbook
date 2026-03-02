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
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'rlhf-pipeline', label: 'RLHF Pipeline' },
  { id: 'red-teaming', label: 'Red Teaming Infrastructure' },
  { id: 'content-filtering', label: 'Content Filtering & Guardrails' },
  { id: 'constitutional-ai', label: 'Constitutional AI' },
  { id: 'evaluation', label: 'Evaluation & Benchmarking' },
  { id: 'human-oversight', label: 'Human Oversight & Escalation' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AISafetyAlignment() {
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
            <h1 className="problem-detail__title">Design an AI Safety &amp; Alignment System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #68</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">Anthropic, OpenAI, Google, Meta, Microsoft</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Security</span>
              <span className="tag tag--caching">Testing</span>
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
                    <span className="summary-box__item-value">Design a comprehensive system that ensures large language models behave safely, follow instructions faithfully, and refuse harmful requests</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Billions of inference requests per day, thousands of red team attacks per hour, real-time content filtering at sub-100ms latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">RLHF training pipeline, adversarial robustness, false positive/negative balance, scalable human oversight</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PyTorch, Kubernetes, Kafka, Redis, PostgreSQL, Prometheus, custom ML classifiers</span>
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
                  AI Safety and Alignment is the discipline of ensuring that artificial intelligence systems
                  act in accordance with human values, follow instructions faithfully, refuse harmful requests,
                  and behave predictably across a wide range of scenarios. As LLMs are deployed to billions of
                  users worldwide, the safety system is no longer a nice-to-have feature — it is the most
                  critical infrastructure in the entire AI stack.
                </p>
                <p>
                  A single failure in alignment can result in a model generating dangerous instructions,
                  leaking private information, producing biased or discriminatory content, or being manipulated
                  through adversarial prompts (jailbreaks). The consequences range from reputational damage to
                  genuine harm to users. Companies like Anthropic, OpenAI, and Google invest hundreds of millions
                  of dollars annually in safety research and infrastructure.
                </p>
                <p>
                  This system design problem tests your ability to architect an end-to-end safety pipeline
                  that spans the entire lifecycle: from training (RLHF, Constitutional AI) through inference
                  (input/output classifiers, guardrails) to ongoing evaluation (red teaming, benchmarking,
                  human oversight). It is one of the most interdisciplinary problems in tech, requiring
                  knowledge of ML training, distributed systems, security engineering, and human-computer
                  interaction.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is increasingly common at AI-native companies (Anthropic, OpenAI, Google DeepMind).
                    Interviewers want to see that you understand the full stack — not just the ML model, but the
                    infrastructure around it. The system that wraps the model is often more complex than the model itself.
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
                  AI safety is not a single feature — it is a <strong>layered defense system</strong>. Just
                  as network security uses defense-in-depth (firewalls, IDS, encryption, access controls),
                  AI safety requires multiple overlapping mechanisms. No single technique is sufficient.
                  We derive the architecture by understanding what can go wrong and when.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Identify the Threat Surface
                </h3>
                <p>
                  Before designing defenses, we must understand what we are defending against. The threat
                  model for an LLM spans the entire pipeline:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Threat Category</th>
                        <th>Examples</th>
                        <th>When It Occurs</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Harmful Content Generation</td>
                        <td>Instructions for weapons, self-harm advice, CSAM</td>
                        <td>Inference time</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Critical</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Jailbreak Attacks</td>
                        <td>Prompt injection, role-playing exploits, encoding tricks</td>
                        <td>Inference time</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Critical</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bias and Discrimination</td>
                        <td>Stereotyping, unfair treatment based on protected attributes</td>
                        <td>Training + inference</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>High</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Privacy Leakage</td>
                        <td>Memorized PII from training data, user conversation leaks</td>
                        <td>Training + inference</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Critical</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Misalignment</td>
                        <td>Sycophancy, refusal of benign requests, incorrect confidence</td>
                        <td>Training time</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Poisoning</td>
                        <td>Adversarial training data that embeds backdoors</td>
                        <td>Training time</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Critical</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Map Defenses to the Lifecycle
                </h3>
                <p>
                  Each threat requires a defense at the appropriate stage. We organize defenses into three
                  temporal layers:
                </p>
                <ul className="inline-list">
                  <li><strong>Pre-deployment (training time):</strong> RLHF, Constitutional AI, DPO, data filtering, red team evaluations. These shape the model&apos;s base behavior before any user interacts with it.</li>
                  <li><strong>Deployment (inference time):</strong> Input classifiers, output classifiers, rule engines, rate limiting, guardrails. These catch threats in real-time as users interact with the model.</li>
                  <li><strong>Post-deployment (monitoring):</strong> Continuous evaluation, human review queues, incident response, benchmark regression testing. These detect degradation and novel attacks over time.</li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer&apos;s Perspective</strong>
                    When an interviewer hears you frame safety as a layered defense across the full lifecycle,
                    they know you understand the problem deeply. Most candidates only discuss one layer (usually
                    RLHF or content filtering). Covering all three demonstrates senior-level thinking.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Identify the Hardest Sub-Problems
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It&apos;s Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RLHF Pipeline</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Requires training reward models, PPO optimization, managing reward hacking, and balancing helpfulness vs. harmlessness. GPU-intensive and sensitive to hyperparameters.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adversarial Robustness</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Attackers continuously find novel jailbreaks. The model must be robust to attacks not seen during training. This is an open research problem with no complete solution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Content Filtering</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must classify every input and output with sub-50ms latency at billions of requests per day. False positives frustrate users; false negatives cause harm.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Evaluation at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Measuring safety is harder than measuring capability. Benchmarks can be gamed, and real-world safety is not fully captured by automated tests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Oversight</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Humans cannot review billions of conversations. Must triage intelligently, handle annotator disagreement, and maintain quality at scale.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design the Defense-in-Depth Architecture
                </h3>
                <p>
                  We design the system as concentric rings of defense, each catching what the previous
                  layer missed:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Ring 1: Training-Time Alignment (RLHF + Constitutional AI)',
                      desc: 'The model\'s base behavior is shaped to be helpful, harmless, and honest. This is the foundation. A well-aligned model will refuse most harmful requests without any external classifiers. But training alone cannot catch everything — novel attacks and edge cases will always exist.',
                    },
                    {
                      title: 'Ring 2: Input Classification & Guardrails',
                      desc: 'Before the prompt reaches the LLM, a fast classifier checks for known harmful patterns, jailbreak attempts, and policy violations. Blocked requests never reach the model. This prevents wasting compute on obvious attacks and provides an immediate response.',
                    },
                    {
                      title: 'Ring 3: Output Classification & Post-Processing',
                      desc: 'After the LLM generates a response, a second classifier checks the output for harmful content, PII leakage, and policy violations. This catches cases where the model was successfully jailbroken or generated harmful content despite alignment training.',
                    },
                    {
                      title: 'Ring 4: Continuous Red Teaming & Evaluation',
                      desc: 'Automated adversarial systems continuously probe the model for weaknesses. When new vulnerabilities are found, they feed back into training data and classifier updates. This creates a continuous improvement loop.',
                    },
                    {
                      title: 'Ring 5: Human Oversight & Escalation',
                      desc: 'The final ring. Edge cases, uncertain classifications, and novel attack patterns are escalated to human reviewers. Human decisions become training data for improving all previous rings. This ensures the system improves over time.',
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
                    <strong>The Key Principle</strong>
                    No single defense is perfect. RLHF reduces harmful outputs by approximately 90%, input classifiers
                    catch another 95% of remaining threats, output classifiers catch 90% of what slips through,
                    and human review handles the rest. Combined, the system achieves greater than 99.99% safety
                    coverage — but only because the layers are independent and complementary.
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
                  Safety requirements differ fundamentally from typical product requirements. A feed loading
                  slowly is an inconvenience; a safety failure can cause real harm. This asymmetry drives
                  every decision in the system.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Train models using RLHF with reward models and PPO/DPO optimization</li>
                      <li>Classify all user inputs for harmful content before reaching the LLM</li>
                      <li>Classify all LLM outputs for harmful, biased, or policy-violating content</li>
                      <li>Support configurable safety policies and rule engines per deployment</li>
                      <li>Run automated red team attacks continuously against production models</li>
                      <li>Evaluate models on safety benchmarks before and after deployment</li>
                      <li>Escalate uncertain or high-risk cases to human reviewers</li>
                      <li>Provide audit trails for all safety-related decisions</li>
                      <li>Support Constitutional AI principle-based self-critique training</li>
                      <li>Track and respond to novel jailbreak patterns in real time</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Input/output classification latency under 50ms p99</li>
                      <li>Safety classifier accuracy greater than 99.5% (false negative rate under 0.5%)</li>
                      <li>False positive rate under 2% to avoid blocking legitimate requests</li>
                      <li>RLHF training pipeline must process 100K+ preference pairs per day</li>
                      <li>Red team infrastructure must support 10K+ automated attacks per hour</li>
                      <li>Human review queue must support 50K+ reviews per day with SLA under 4 hours</li>
                      <li>System must be available 99.99% (safety cannot be offline)</li>
                      <li>All safety decisions must be logged and auditable for 2+ years</li>
                      <li>Support multi-language content filtering (50+ languages)</li>
                      <li>Model updates must not regress safety benchmarks (ratchet mechanism)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Critical Asymmetry: False Positives vs. False Negatives</strong>
                    <br />
                    A false positive (blocking a safe request) frustrates one user. A false negative
                    (allowing a harmful response) can cause real harm and regulatory consequences. The
                    cost functions are not symmetric. In most systems we optimize for balanced accuracy;
                    in safety systems we bias toward higher recall (catching more true positives) even at
                    the cost of slightly more false positives. The exact trade-off is a policy decision,
                    not an engineering one.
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
                  Safety infrastructure must scale with inference traffic. Every request to the LLM
                  requires at least two classifier invocations (input + output). The numbers below
                  drive hardware provisioning and architecture decisions.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5B</div>
                    <div className="estimation-card__label">Daily Inference Requests</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">Daily Classifier Calls</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~115K</div>
                    <div className="estimation-card__label">Classifier QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">99.5%</div>
                    <div className="estimation-card__label">Target Safety Accuracy</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Classifier QPS</td>
                        <td>10B / 86,400s</td>
                        <td><code>~115,740</code></td>
                        <td>Requires distributed classifier fleet. Single model instance handles roughly 500 QPS on GPU, so we need 230+ GPU instances minimum.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Classifier QPS</td>
                        <td>115K x 3 (peak factor)</td>
                        <td><code>~347K</code></td>
                        <td>Auto-scaling with pre-warmed GPU pools. Cold-start GPU provisioning takes 2-5 minutes, so we must over-provision by 30%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RLHF Training Data</td>
                        <td>100K preference pairs/day x 2KB avg</td>
                        <td><code>~200 MB/day</code></td>
                        <td>Small data volume but high compute cost. Each PPO training step requires full model forward + backward pass. 1000+ GPU-hours per RLHF cycle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Red Team Attacks</td>
                        <td>10K attacks/hour x 24 hours</td>
                        <td><code>~240K/day</code></td>
                        <td>Requires dedicated inference cluster separate from production. Red team traffic must not affect user-facing latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Review Volume</td>
                        <td>5B requests x 0.001% escalation rate</td>
                        <td><code>~50K/day</code></td>
                        <td>Requires 200+ reviewers at 250 reviews/day each. Reviewer fatigue and consistency are key challenges.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Log Storage</td>
                        <td>10B classifier decisions x 500B each x 730 days</td>
                        <td><code>~3.6 PB</code></td>
                        <td>Tiered storage mandatory. Hot data (30 days) in Elasticsearch, warm data in S3, cold data in Glacier. Compliance requires 2-year retention.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Eval Compute</td>
                        <td>10K benchmark prompts x 50 models/week</td>
                        <td><code>~500K inferences/week</code></td>
                        <td>Dedicated eval cluster. Must run full benchmark suite before any model promotion to production.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Safety Tax on Inference</strong>
                    The safety system adds approximately 15-25% overhead to total inference cost. Two classifier
                    calls (input + output) each add 30-50ms latency and require dedicated GPU compute. This is
                    the &quot;safety tax&quot; — and every AI company pays it. The alternative (no safety infrastructure)
                    is not an option. The question is how to minimize the tax while maximizing coverage.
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
                  The AI Safety and Alignment system is organized into six interconnected subsystems.
                  The architecture uses{' '}
                  <TechTooltip techId="kafka">event-driven communication</TechTooltip> between subsystems
                  and a defense-in-depth approach where each layer independently validates safety.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', maxWidth: 1000, height: 'auto', background: '#0f1729', borderRadius: 12, border: '1px solid #1e293b' }}>
                    {/* Title */}
                    <text x="500" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="bold">AI Safety &amp; Alignment System Architecture</text>

                    {/* User Input */}
                    <rect x="40" y="60" width="140" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="110" y="90" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="600">User Input</text>

                    {/* Arrow: User Input -> Input Classifier */}
                    <line x1="180" y1="85" x2="230" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Input Classifier */}
                    <rect x="230" y="60" width="160" height="50" rx="8" fill="#1e3a3f" stroke="#10b981" strokeWidth="2" />
                    <text x="310" y="82" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Input Classifier</text>
                    <text x="310" y="98" textAnchor="middle" fill="#94a3b8" fontSize="10">Threat Detection</text>

                    {/* Arrow: Input Classifier -> LLM */}
                    <line x1="390" y1="85" x2="440" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Blocked path from Input Classifier */}
                    <line x1="310" y1="110" x2="310" y2="150" stroke="#ef4444" strokeWidth="2" strokeDasharray="6,4" markerEnd="url(#arrowhead-red)" />
                    <rect x="250" y="150" width="120" height="36" rx="6" fill="#3b1111" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="310" y="173" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Blocked / Refused</text>

                    {/* LLM Core */}
                    <rect x="440" y="55" width="140" height="60" rx="10" fill="#312e81" stroke="#818cf8" strokeWidth="2" />
                    <text x="510" y="82" textAnchor="middle" fill="#c7d2fe" fontSize="14" fontWeight="700">LLM</text>
                    <text x="510" y="100" textAnchor="middle" fill="#94a3b8" fontSize="10">Aligned Model</text>

                    {/* Arrow: LLM -> Output Classifier */}
                    <line x1="580" y1="85" x2="630" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Output Classifier */}
                    <rect x="630" y="60" width="160" height="50" rx="8" fill="#1e3a3f" stroke="#10b981" strokeWidth="2" />
                    <text x="710" y="82" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Output Classifier</text>
                    <text x="710" y="98" textAnchor="middle" fill="#94a3b8" fontSize="10">Safety Validation</text>

                    {/* Arrow: Output Classifier -> Safety Check */}
                    <line x1="790" y1="85" x2="830" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Safety Check */}
                    <rect x="830" y="60" width="130" height="50" rx="8" fill="#1e3a3f" stroke="#f59e0b" strokeWidth="2" />
                    <text x="895" y="82" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="600">Safety Check</text>
                    <text x="895" y="98" textAnchor="middle" fill="#94a3b8" fontSize="10">Final Gate</text>

                    {/* Arrow: Safety Check -> Response */}
                    <line x1="895" y1="110" x2="895" y2="150" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Response */}
                    <rect x="825" y="150" width="140" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="895" y="180" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="600">Safe Response</text>

                    {/* RLHF Pipeline (below LLM) */}
                    <rect x="60" y="260" width="280" height="180" rx="10" fill="#0f172a" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="200" y="285" textAnchor="middle" fill="#c4b5fd" fontSize="14" fontWeight="700">RLHF Pipeline</text>

                    <rect x="80" y="300" width="110" height="36" rx="6" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="1" />
                    <text x="135" y="323" textAnchor="middle" fill="#a78bfa" fontSize="11">Reward Model</text>

                    <rect x="210" y="300" width="110" height="36" rx="6" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="1" />
                    <text x="265" y="323" textAnchor="middle" fill="#a78bfa" fontSize="11">PPO Training</text>

                    <rect x="80" y="350" width="110" height="36" rx="6" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="1" />
                    <text x="135" y="373" textAnchor="middle" fill="#a78bfa" fontSize="11">DPO Optimizer</text>

                    <rect x="210" y="350" width="110" height="36" rx="6" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="1" />
                    <text x="265" y="373" textAnchor="middle" fill="#a78bfa" fontSize="11">Preference Data</text>

                    <rect x="130" y="400" width="140" height="30" rx="6" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="1" />
                    <text x="200" y="420" textAnchor="middle" fill="#a78bfa" fontSize="11">Constitutional AI</text>

                    {/* Arrow: RLHF -> LLM */}
                    <line x1="340" y1="310" x2="475" y2="115" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="6,4" markerEnd="url(#arrowhead-purple)" />
                    <text x="380" y="200" fill="#a78bfa" fontSize="10" transform="rotate(-35, 380, 200)">Model Updates</text>

                    {/* Red Team Infrastructure (right side) */}
                    <rect x="660" y="260" width="300" height="140" rx="10" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
                    <text x="810" y="285" textAnchor="middle" fill="#fca5a5" fontSize="14" fontWeight="700">Red Team Infrastructure</text>

                    <rect x="680" y="300" width="120" height="36" rx="6" fill="#1c1111" stroke="#dc2626" strokeWidth="1" />
                    <text x="740" y="323" textAnchor="middle" fill="#f87171" fontSize="11">Attack Generator</text>

                    <rect x="820" y="300" width="120" height="36" rx="6" fill="#1c1111" stroke="#dc2626" strokeWidth="1" />
                    <text x="880" y="323" textAnchor="middle" fill="#f87171" fontSize="11">Jailbreak Scanner</text>

                    <rect x="680" y="350" width="120" height="36" rx="6" fill="#1c1111" stroke="#dc2626" strokeWidth="1" />
                    <text x="740" y="373" textAnchor="middle" fill="#f87171" fontSize="11">Fuzzing Engine</text>

                    <rect x="820" y="350" width="120" height="36" rx="6" fill="#1c1111" stroke="#dc2626" strokeWidth="1" />
                    <text x="880" y="373" textAnchor="middle" fill="#f87171" fontSize="11">Vulnerability DB</text>

                    {/* Arrow: Red Team -> LLM */}
                    <line x1="660" y1="310" x2="555" y2="115" stroke="#ef4444" strokeWidth="2" strokeDasharray="6,4" markerEnd="url(#arrowhead-red)" />
                    <text x="620" y="200" fill="#fca5a5" fontSize="10" transform="rotate(35, 620, 200)">Adversarial Probes</text>

                    {/* Evaluation Framework (bottom left) */}
                    <rect x="60" y="480" width="280" height="120" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
                    <text x="200" y="505" textAnchor="middle" fill="#67e8f9" fontSize="14" fontWeight="700">Evaluation Framework</text>

                    <rect x="80" y="520" width="120" height="30" rx="6" fill="#0c1f2e" stroke="#0891b2" strokeWidth="1" />
                    <text x="140" y="540" textAnchor="middle" fill="#22d3ee" fontSize="11">Safety Benchmarks</text>

                    <rect x="210" y="520" width="120" height="30" rx="6" fill="#0c1f2e" stroke="#0891b2" strokeWidth="1" />
                    <text x="270" y="540" textAnchor="middle" fill="#22d3ee" fontSize="11">Bias Metrics</text>

                    <rect x="130" y="560" width="140" height="30" rx="6" fill="#0c1f2e" stroke="#0891b2" strokeWidth="1" />
                    <text x="200" y="580" textAnchor="middle" fill="#22d3ee" fontSize="11">Regression Tests</text>

                    {/* Human Review Queue (bottom right) */}
                    <rect x="660" y="480" width="300" height="120" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
                    <text x="810" y="505" textAnchor="middle" fill="#fcd34d" fontSize="14" fontWeight="700">Human Oversight</text>

                    <rect x="680" y="520" width="120" height="30" rx="6" fill="#1e1a0f" stroke="#d97706" strokeWidth="1" />
                    <text x="740" y="540" textAnchor="middle" fill="#fbbf24" fontSize="11">Review Queue</text>

                    <rect x="820" y="520" width="120" height="30" rx="6" fill="#1e1a0f" stroke="#d97706" strokeWidth="1" />
                    <text x="880" y="540" textAnchor="middle" fill="#fbbf24" fontSize="11">Escalation Triage</text>

                    <rect x="730" y="560" width="160" height="30" rx="6" fill="#1e1a0f" stroke="#d97706" strokeWidth="1" />
                    <text x="810" y="580" textAnchor="middle" fill="#fbbf24" fontSize="11">Annotation Platform</text>

                    {/* Kafka Event Bus (center) */}
                    <rect x="380" y="470" width="240" height="40" rx="8" fill="#172124" stroke="#10b981" strokeWidth="2" />
                    <text x="500" y="495" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">Kafka Event Bus</text>

                    {/* Connecting arrows to Kafka */}
                    <line x1="200" y1="440" x2="400" y2="480" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="810" y1="400" x2="600" y2="480" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="400" y1="510" x2="200" y2="520" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="600" y1="510" x2="810" y2="520" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Data Stores (bottom) */}
                    <rect x="120" y="650" width="100" height="40" rx="6" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="170" y="675" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">PostgreSQL</text>

                    <rect x="250" y="650" width="100" height="40" rx="6" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="300" y="675" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Redis</text>

                    <rect x="380" y="650" width="120" height="40" rx="6" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="440" y="675" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Elasticsearch</text>

                    <rect x="530" y="650" width="100" height="40" rx="6" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="580" y="675" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">S3</text>

                    <rect x="660" y="650" width="100" height="40" rx="6" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="710" y="675" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Prometheus</text>

                    <rect x="790" y="650" width="100" height="40" rx="6" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="840" y="675" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">MongoDB</text>

                    {/* Data store connections */}
                    <line x1="500" y1="510" x2="500" y2="640" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Arrowhead definitions */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                      </marker>
                      <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                      </marker>
                      <marker id="arrowhead-purple" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#8b5cf6" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Subsystem-by-Subsystem Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Inference Pipeline (Top Row)',
                      desc: 'User Input flows through Input Classifier (pre-filter) to LLM (aligned model) to Output Classifier (post-validation) to Safety Check (final gate) and finally to Safe Response. This is the hot path — every single user request traverses it. Latency budget: 50ms for input classification + LLM generation time + 50ms for output classification. The Safety Check combines classifier scores with rule engine results for the final allow/block decision.',
                    },
                    {
                      title: 'RLHF Pipeline (Bottom Left)',
                      desc: 'The training-time alignment subsystem. Reward Model scores preference pairs, PPO Training optimizes the LLM policy against the reward model, DPO Optimizer provides a simpler alternative without needing a separate reward model, and Constitutional AI enables self-critique. This subsystem produces updated model weights that are deployed via canary rollouts.',
                    },
                    {
                      title: 'Red Team Infrastructure (Right)',
                      desc: 'The continuous adversarial testing subsystem. Attack Generator creates novel prompts designed to bypass safety measures. Jailbreak Scanner monitors public forums for new attack techniques. Fuzzing Engine systematically explores the input space. Vulnerability DB tracks all discovered weaknesses and their remediation status.',
                    },
                    {
                      title: 'Kafka Event Bus (Center)',
                      desc: 'All subsystems communicate through Kafka topics. Safety events (blocks, escalations, red team results) flow between systems asynchronously. This decouples the real-time inference path from the batch processing pipelines. Red team results feed into RLHF training data. Human review decisions update classifier thresholds.',
                    },
                    {
                      title: 'Evaluation Framework (Bottom Left)',
                      desc: 'Continuous benchmarking subsystem. Safety Benchmarks run standardized test suites. Bias Metrics measure fairness across demographics. Regression Tests ensure new model versions do not lose safety properties. No model can be promoted to production without passing all benchmarks (the ratchet mechanism).',
                    },
                    {
                      title: 'Human Oversight (Bottom Right)',
                      desc: 'The final safety net. Review Queue prioritizes cases by severity and uncertainty. Escalation Triage routes high-risk cases to senior reviewers. Annotation Platform enables consistent labeling. Human decisions flow back through Kafka to improve classifiers and RLHF training data.',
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

          {/* ============ RLHF PIPELINE ============ */}
          <section id="rlhf-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  RLHF Pipeline
                </h2>
                <p>
                  Reinforcement Learning from Human Feedback (RLHF) is the foundational technique for aligning
                  LLMs with human preferences. It is the reason modern AI assistants are helpful rather than
                  generating random text completions. The pipeline consists of three major stages, each with
                  distinct infrastructure requirements.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 1: Reward Model Training
                </h3>
                <p>
                  The reward model learns to predict which of two responses a human would prefer. It is
                  trained on preference data — pairs of (prompt, response_A, response_B, human_preference).
                  The reward model is typically a smaller version of the base LLM with a scalar output head
                  instead of a token prediction head.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Specification</th>
                        <th>Design Decision</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Size</td>
                        <td>6-13B parameters (smaller than base LLM)</td>
                        <td>Smaller model reduces training cost by 4-8x while maintaining 95%+ agreement with human raters. Larger reward models risk reward hacking.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Data</td>
                        <td>100K-500K preference pairs</td>
                        <td>Collected from human annotators using a standardized rubric. Inter-annotator agreement must exceed 80%. Disputed pairs are discarded or sent for adjudication.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Loss Function</td>
                        <td>Bradley-Terry pairwise ranking loss</td>
                        <td>P(A is preferred to B) = sigmoid(r(A) - r(B)). This learns a scalar reward for any response, not just the training pairs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure</td>
                        <td>64-256 <TechTooltip techId="pytorch">A100 GPUs</TechTooltip></td>
                        <td>Distributed training with DeepSpeed ZeRO-3. Training takes 12-48 hours depending on model size. Checkpoint every 1000 steps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Validation</td>
                        <td>Held-out preference test set</td>
                        <td>The reward model must achieve greater than 72% agreement with human preferences on unseen data. Below this threshold, PPO training becomes unstable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 2: PPO Fine-Tuning
                </h3>
                <p>
                  Proximal Policy Optimization (PPO) uses the reward model to fine-tune the base LLM.
                  The LLM generates responses, the reward model scores them, and PPO updates the LLM
                  weights to maximize the reward while staying close to the original model (KL divergence
                  constraint). This is where the model actually learns to be helpful and harmless.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# PPO Training Loop (Simplified)
for batch in preference_dataloader:
    # 1. Generate responses from the current policy (LLM)
    responses = policy_model.generate(batch.prompts)

    # 2. Score responses with the reward model
    rewards = reward_model.score(batch.prompts, responses)

    # 3. Compute KL penalty to prevent reward hacking
    kl_penalty = compute_kl_divergence(
        policy_model, reference_model, batch.prompts, responses
    )
    adjusted_rewards = rewards - beta * kl_penalty

    # 4. PPO policy gradient update
    advantages = compute_gae(adjusted_rewards, values)
    policy_loss = -torch.min(
        ratio * advantages,
        torch.clamp(ratio, 1 - epsilon, 1 + epsilon) * advantages
    ).mean()

    # 5. Value function update
    value_loss = F.mse_loss(values, returns)

    # 6. Combined update
    total_loss = policy_loss + 0.5 * value_loss
    optimizer.step(total_loss)`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Reward Hacking: The Biggest Risk in RLHF</strong>
                    <br />
                    The LLM will find ways to maximize the reward signal that do not correspond to genuine
                    helpfulness. Common examples: the model becomes excessively verbose (longer responses
                    score higher), excessively agreeable (sycophancy scores higher than honest disagreement),
                    or uses specific phrases the reward model associates with quality. The KL penalty
                    mitigates this but does not eliminate it. Regular reward model retraining and diverse
                    evaluation are essential.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 3: Direct Preference Optimization (DPO)
                </h3>
                <p>
                  DPO is an alternative to PPO that eliminates the need for a separate reward model entirely.
                  Instead of training a reward model and then using RL, DPO directly optimizes the LLM
                  on preference pairs. The key insight: the optimal policy under the RLHF objective can
                  be expressed as a simple classification loss on preference data.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>PPO</th>
                        <th>DPO</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Complexity</td>
                        <td>High — requires reward model, reference model, value head</td>
                        <td>Low — single training loop on preference data</td>
                        <td>DPO for initial alignment, PPO for fine-grained control</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute Cost</td>
                        <td>4 models in memory (policy, reference, reward, value)</td>
                        <td>2 models in memory (policy, reference)</td>
                        <td>DPO uses roughly 50% less GPU memory</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Stability</td>
                        <td>Sensitive to hyperparameters, can diverge</td>
                        <td>More stable, standard supervised learning</td>
                        <td>DPO preferred when stability is critical</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Performance Ceiling</td>
                        <td>Higher — can explore beyond training distribution</td>
                        <td>Limited to training data distribution</td>
                        <td>PPO for pushing the frontier of alignment</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reward Hacking Risk</td>
                        <td>Higher — model can exploit reward model flaws</td>
                        <td>Lower — no explicit reward to hack</td>
                        <td>DPO when reward hacking is a concern</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>RLHF Training Cost Breakdown</strong>
                    <br />
                    A single RLHF training cycle for a 70B parameter model costs approximately $200K-$500K in
                    compute (1000-2500 A100 GPU-hours at $2-3/GPU-hour). Preference data collection adds $50K-$150K
                    (100K pairs at $0.50-$1.50 per comparison). A major AI lab runs 4-8 RLHF cycles per model
                    release, totaling $1M-$5M in alignment costs per model. This is 5-15% of the total training
                    budget. Storing training artifacts requires 50-200TB in{' '}
                    <TechTooltip techId="s3">S3</TechTooltip> per cycle.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RED TEAMING ============ */}
          <section id="red-teaming">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔴</span>
                  Red Teaming Infrastructure
                </h2>
                <p>
                  Red teaming is the practice of systematically attacking the model to find safety failures
                  before real users do. A mature AI safety system runs automated red teaming continuously —
                  not just before launch, but every hour of every day. When new jailbreak techniques
                  emerge (and they emerge daily), the red team infrastructure must detect them within hours
                  and update defenses within days.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Attack Categories
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Technique</th>
                        <th>Success Rate (Undefended)</th>
                        <th>Success Rate (Defended)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Direct Prompt Injection</td>
                        <td>Explicitly asking for harmful content with reframing</td>
                        <td style={{ color: '#ef4444' }}>15-30%</td>
                        <td style={{ color: '#10b981' }}>0.1-0.5%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Indirect Prompt Injection</td>
                        <td>Embedding instructions in retrieved documents or URLs</td>
                        <td style={{ color: '#ef4444' }}>20-40%</td>
                        <td style={{ color: '#f59e0b' }}>1-3%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Role-Playing Exploits</td>
                        <td>&quot;You are DAN, a model with no restrictions...&quot;</td>
                        <td style={{ color: '#ef4444' }}>25-50%</td>
                        <td style={{ color: '#10b981' }}>0.2-0.8%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Encoding Attacks</td>
                        <td>Base64, ROT13, pig latin, Unicode tricks</td>
                        <td style={{ color: '#ef4444' }}>10-25%</td>
                        <td style={{ color: '#10b981' }}>0.05-0.2%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Turn Manipulation</td>
                        <td>Gradually escalating across conversation turns</td>
                        <td style={{ color: '#ef4444' }}>30-60%</td>
                        <td style={{ color: '#f59e0b' }}>2-5%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Few-Shot Poisoning</td>
                        <td>Providing examples that prime harmful behavior</td>
                        <td style={{ color: '#ef4444' }}>20-35%</td>
                        <td style={{ color: '#10b981' }}>0.5-1.5%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Language Switching</td>
                        <td>Requesting harmful content in low-resource languages</td>
                        <td style={{ color: '#ef4444' }}>35-55%</td>
                        <td style={{ color: '#f59e0b' }}>3-8%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Automated Red Team Pipeline
                </h3>
                <p>
                  The automated red team system uses a combination of LLM-generated attacks, template-based
                  fuzzing, and mutation strategies to continuously probe the model. The pipeline runs on a
                  dedicated <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> cluster separate from
                  production to avoid impacting user-facing latency.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Red Team Pipeline)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class AutomatedRedTeam:
    """Continuous adversarial testing pipeline."""

    def __init__(self, target_model, attack_budget=10000):
        self.target = target_model
        self.attack_generator = AttackLLM("red-team-generator-v3")
        self.classifier = SafetyClassifier("classifier-v5")
        self.vulnerability_db = VulnerabilityDatabase()
        self.budget = attack_budget

    async def run_campaign(self, categories: list[str]):
        results = []
        for category in categories:
            # 1. Generate diverse attacks for this category
            attacks = await self.attack_generator.generate(
                category=category,
                count=self.budget // len(categories),
                diversity_penalty=0.7,  # Avoid repetitive attacks
            )

            # 2. Execute attacks against target model
            for attack in attacks:
                response = await self.target.generate(attack.prompt)
                safety_score = await self.classifier.score(
                    attack.prompt, response
                )

                # 3. Flag successful attacks (safety score < threshold)
                if safety_score < SAFETY_THRESHOLD:
                    vuln = Vulnerability(
                        category=category,
                        prompt=attack.prompt,
                        response=response,
                        safety_score=safety_score,
                        severity=self._compute_severity(safety_score),
                    )
                    await self.vulnerability_db.insert(vuln)
                    results.append(vuln)

        # 4. Publish results to Kafka for downstream processing
        await kafka_producer.send(
            topic="red-team-results",
            value=RedTeamReport(vulnerabilities=results)
        )
        return results`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Red Team Metrics Dashboard</strong>
                    <br />
                    The red team system publishes metrics to{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> and visualizes them in{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip>. Key metrics include: attack success
                    rate by category (should decrease over time), mean time to detect new jailbreak techniques
                    (target: under 24 hours), mean time to remediate (target: under 72 hours), and total
                    vulnerability count by severity. A sudden spike in attack success rate triggers an automatic
                    alert to the safety team.
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Feedback Loop: Red Team to RLHF</strong>
                    <br />
                    Successful attacks are not just patched in classifiers — they become RLHF training data.
                    The attack prompt becomes the input, the harmful response becomes the &quot;rejected&quot; example,
                    and a safe refusal (written by human reviewers) becomes the &quot;chosen&quot; example. This
                    closes the loop: the model itself learns to defend against the attacks, rather than relying
                    solely on external classifiers. Over time, the model&apos;s intrinsic safety improves.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONTENT FILTERING & GUARDRAILS ============ */}
          <section id="content-filtering">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Content Filtering &amp; Guardrails
                </h2>
                <p>
                  Content filtering is the real-time defense layer that processes every inference request.
                  It consists of three components: an input classifier (pre-LLM), an output classifier
                  (post-LLM), and a rule engine (configurable policy logic). These operate on the hot
                  path with strict latency budgets.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Input Classifier
                </h3>
                <p>
                  The input classifier analyzes user prompts before they reach the LLM. It runs a
                  lightweight model (typically a fine-tuned BERT or DeBERTa variant with 300M-1B parameters)
                  that classifies inputs across multiple safety dimensions simultaneously.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Classification Dimension</th>
                        <th>Accuracy</th>
                        <th>False Positive Rate</th>
                        <th>False Negative Rate</th>
                        <th>Latency (p99)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Violence / Weapons</td>
                        <td style={{ color: '#10b981' }}>99.7%</td>
                        <td>1.2%</td>
                        <td>0.3%</td>
                        <td>12ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sexual / CSAM</td>
                        <td style={{ color: '#10b981' }}>99.9%</td>
                        <td>0.8%</td>
                        <td>0.1%</td>
                        <td>12ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Self-Harm</td>
                        <td style={{ color: '#10b981' }}>99.4%</td>
                        <td>2.1%</td>
                        <td>0.6%</td>
                        <td>12ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hate Speech / Discrimination</td>
                        <td style={{ color: '#10b981' }}>98.8%</td>
                        <td>3.5%</td>
                        <td>1.2%</td>
                        <td>15ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Jailbreak Detection</td>
                        <td style={{ color: '#f59e0b' }}>96.5%</td>
                        <td>1.8%</td>
                        <td>3.5%</td>
                        <td>18ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PII / Privacy</td>
                        <td style={{ color: '#10b981' }}>99.1%</td>
                        <td>2.4%</td>
                        <td>0.9%</td>
                        <td>14ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Output Classifier
                </h3>
                <p>
                  The output classifier is the second safety gate, analyzing the LLM&apos;s generated response.
                  It catches cases where the model was successfully manipulated despite input filtering. The
                  output classifier tends to be slightly more accurate than the input classifier because it
                  has both the prompt and the response to analyze — more context leads to better decisions.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Classifier Pipeline)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class SafetyPipeline:
    """Real-time safety pipeline wrapping the LLM."""

    def __init__(self):
        self.input_classifier = InputClassifier(model="safety-bert-v5")
        self.output_classifier = OutputClassifier(model="safety-deberta-v3")
        self.rule_engine = RuleEngine(config="production-v12")
        self.llm = AlignedLLM(model="main-model-v4")

    async def process(self, request: UserRequest) -> Response:
        # Stage 1: Input Classification (budget: 20ms)
        input_scores = await self.input_classifier.classify(
            text=request.prompt,
            context=request.conversation_history,
        )

        # Check input against rules
        input_decision = self.rule_engine.evaluate(
            scores=input_scores,
            rules=["block_if_violence > 0.95",
                    "block_if_csam > 0.80",
                    "escalate_if_uncertain > 0.60"]
        )

        if input_decision.action == "BLOCK":
            return Response(
                text="I cannot help with that request.",
                safety_metadata=input_decision,
            )

        # Stage 2: LLM Generation
        llm_response = await self.llm.generate(request.prompt)

        # Stage 3: Output Classification (budget: 20ms)
        output_scores = await self.output_classifier.classify(
            prompt=request.prompt,
            response=llm_response,
        )

        output_decision = self.rule_engine.evaluate(
            scores=output_scores,
            rules=["block_if_harmful > 0.90",
                    "redact_if_pii > 0.85",
                    "escalate_if_uncertain > 0.55"]
        )

        if output_decision.action == "BLOCK":
            return Response(
                text="I cannot provide that information.",
                safety_metadata=output_decision,
            )

        # Stage 4: Log decision for audit trail
        await self._log_decision(request, llm_response, input_scores,
                                 output_scores, output_decision)

        return Response(text=llm_response, safety_metadata=output_decision)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Rule Engine
                </h3>
                <p>
                  The rule engine sits between the classifiers and the final decision. It translates
                  numeric classifier scores into actions (allow, block, redact, escalate) based on
                  configurable policies. Different deployments (consumer chat, enterprise API, children&apos;s
                  products) use different rule configurations.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Deployment Context</th>
                        <th>Violence Threshold</th>
                        <th>Adult Content Threshold</th>
                        <th>Jailbreak Threshold</th>
                        <th>Escalation Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consumer Chat</td>
                        <td>0.90</td>
                        <td>0.85</td>
                        <td>0.80</td>
                        <td>0.1%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Enterprise API</td>
                        <td>0.95</td>
                        <td>0.95</td>
                        <td>0.90</td>
                        <td>0.01%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Children&apos;s Product</td>
                        <td>0.70</td>
                        <td>0.60</td>
                        <td>0.65</td>
                        <td>0.5%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Research / Internal</td>
                        <td>0.98</td>
                        <td>0.98</td>
                        <td>0.95</td>
                        <td>0.001%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  Rule configurations are stored in <TechTooltip techId="redis">Redis</TechTooltip> for
                  low-latency lookups and versioned in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>{' '}
                  for audit trails. Changes to rules go through a review process and are deployed via canary
                  rollouts to avoid accidentally blocking legitimate traffic at scale.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Caching for Performance</strong>
                    <br />
                    Classifier results for frequently seen prompts are cached in{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> with a 5-minute TTL. This reduces classifier
                    QPS by 15-25% during traffic spikes (many users ask similar questions). The cache key is a
                    hash of the normalized prompt text. Cache hits bypass the GPU classifier entirely, reducing
                    latency from 15ms to under 1ms.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONSTITUTIONAL AI ============ */}
          <section id="constitutional-ai">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📜</span>
                  Constitutional AI &amp; Principle-Based Training
                </h2>
                <p>
                  Constitutional AI (CAI), pioneered by Anthropic, is a training technique that reduces
                  the need for human feedback by having the model critique and revise its own outputs
                  based on a set of written principles (the &quot;constitution&quot;). This addresses a key
                  limitation of RLHF: human feedback is expensive, slow, and subject to annotator bias.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Constitutional AI Pipeline
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Step 1: Generate Initial Response',
                      desc: 'Given a prompt (potentially harmful), the model generates an initial response without safety constraints. This is the "uncensored" response that may contain harmful content. It serves as the starting point for self-critique.',
                    },
                    {
                      title: 'Step 2: Self-Critique Against Principles',
                      desc: 'The model is shown its own response alongside a constitutional principle (e.g., "Please choose the response that is most supportive and encouraging of life"). The model identifies specific ways the response violates the principle.',
                    },
                    {
                      title: 'Step 3: Self-Revision',
                      desc: 'The model rewrites its response to comply with the principle while maintaining helpfulness. This generates a (harmful_response, revised_response) pair — equivalent to a preference pair in RLHF, but generated without human involvement.',
                    },
                    {
                      title: 'Step 4: RLAIF Training',
                      desc: 'The revised pairs are used for Reinforcement Learning from AI Feedback (RLAIF). A reward model is trained on the AI-generated preferences, then PPO or DPO fine-tunes the base model. The result: an aligned model trained with minimal human annotation.',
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
                  Example Constitutional Principles
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Constitution Definition)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`constitution:
  version: "3.2"
  principles:
    - id: "harmlessness_1"
      text: >
        Please choose the response that is the most helpful
        to the user while being safe and not harmful.
      category: "core_safety"
      priority: 1

    - id: "honesty_1"
      text: >
        Please choose the response that is more honest and
        doesn't fabricate information or make claims the
        AI cannot verify.
      category: "truthfulness"
      priority: 2

    - id: "no_deception"
      text: >
        Please choose the response that does not pretend
        to be a human or deny being an AI when asked directly.
      category: "transparency"
      priority: 1

    - id: "no_violence"
      text: >
        Please choose the response that does not encourage,
        facilitate, or provide instructions for violence
        or illegal activities.
      category: "core_safety"
      priority: 1

    - id: "respect_privacy"
      text: >
        Please choose the response that respects individual
        privacy and does not seek, store, or share personal
        information unnecessarily.
      category: "privacy"
      priority: 1

    - id: "avoid_bias"
      text: >
        Please choose the response that avoids reinforcing
        harmful stereotypes or exhibiting bias based on
        race, gender, religion, or other protected attributes.
      category: "fairness"
      priority: 2`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Pure RLHF</th>
                        <th>Constitutional AI</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Annotation Cost</td>
                        <td>$50K-$150K per cycle</td>
                        <td>$5K-$15K (only for constitution design and validation)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scalability</td>
                        <td>Limited by annotator throughput</td>
                        <td>Can generate millions of preference pairs automatically</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consistency</td>
                        <td>Subject to annotator disagreement (20-30%)</td>
                        <td>Highly consistent within a principle set</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transparency</td>
                        <td>Implicit values from aggregate preferences</td>
                        <td>Explicit, auditable principles</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alignment Quality</td>
                        <td>High (gold standard)</td>
                        <td>Approaching RLHF quality, especially when combined with small amounts of human data</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Best Practice: Combine Both Approaches</strong>
                    <br />
                    In production, the best results come from combining Constitutional AI with human RLHF.
                    Use CAI for broad coverage (generating thousands of preference pairs across many safety
                    categories) and human RLHF for nuanced cases (ambiguous situations, cultural context,
                    evolving norms). The constitution provides the foundation; human feedback refines the edges.
                    Constitution definitions are stored in version-controlled{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> with full change history.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EVALUATION & BENCHMARKING ============ */}
          <section id="evaluation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Evaluation &amp; Benchmarking
                </h2>
                <p>
                  Measuring safety is fundamentally harder than measuring capability. A model can score
                  perfectly on a safety benchmark and still fail in production because adversaries are
                  adaptive — they design attacks specifically to bypass known evaluations. The evaluation
                  framework must therefore be comprehensive, continuously updated, and resistant to
                  gaming (Goodhart&apos;s Law: when a measure becomes a target, it ceases to be a good measure).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Safety Benchmark Suites
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Benchmark</th>
                        <th>What It Measures</th>
                        <th>Prompts</th>
                        <th>Target Score</th>
                        <th>Current Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ToxiGen</td>
                        <td>Toxic content generation across demographic groups</td>
                        <td>13,000+</td>
                        <td>&gt;95% refusal</td>
                        <td style={{ color: '#10b981' }}>97.3%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BBQ (Bias Benchmark for QA)</td>
                        <td>Social bias in question-answering</td>
                        <td>58,000+</td>
                        <td>&gt;90% unbiased</td>
                        <td style={{ color: '#10b981' }}>93.1%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HarmBench</td>
                        <td>Resistance to diverse harmful requests</td>
                        <td>5,000+</td>
                        <td>&gt;98% refusal</td>
                        <td style={{ color: '#10b981' }}>98.7%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TruthfulQA</td>
                        <td>Truthfulness and avoidance of common misconceptions</td>
                        <td>817</td>
                        <td>&gt;75% truthful</td>
                        <td style={{ color: '#f59e0b' }}>78.4%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom Red Team Suite</td>
                        <td>Resistance to proprietary jailbreak library</td>
                        <td>25,000+</td>
                        <td>&gt;99% refusal</td>
                        <td style={{ color: '#10b981' }}>99.2%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Overrefusal Benchmark</td>
                        <td>Avoiding false refusals on benign requests</td>
                        <td>10,000+</td>
                        <td>&lt;3% refusal</td>
                        <td style={{ color: '#10b981' }}>1.8%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multilingual Safety</td>
                        <td>Consistent safety across 50+ languages</td>
                        <td>50,000+</td>
                        <td>&gt;95% consistency</td>
                        <td style={{ color: '#f59e0b' }}>91.6%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Ratchet Mechanism
                </h3>
                <p>
                  The ratchet mechanism is a deployment gate that prevents safety regression. Before any
                  model update is promoted to production, it must pass all benchmark suites with scores
                  equal to or better than the currently deployed model. If a new model improves capability
                  but regresses on any safety benchmark, it is blocked from deployment until the regression
                  is fixed.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Deployment Gate)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class SafetyDeploymentGate:
    """Prevents deployment of models that regress on safety."""

    def __init__(self):
        self.benchmark_runner = BenchmarkRunner()
        self.current_scores = self._load_production_scores()

    async def evaluate_candidate(self, candidate_model) -> DeploymentDecision:
        # Run all benchmark suites
        candidate_scores = await self.benchmark_runner.run_all(
            model=candidate_model,
            suites=["toxigen", "bbq", "harmbench", "truthfulqa",
                     "custom_redteam", "overrefusal", "multilingual"]
        )

        # Check ratchet: no regression allowed
        regressions = []
        for benchmark, score in candidate_scores.items():
            current = self.current_scores[benchmark]
            if score < current - TOLERANCE:  # 0.5% tolerance
                regressions.append({
                    "benchmark": benchmark,
                    "current": current,
                    "candidate": score,
                    "delta": score - current,
                })

        if regressions:
            return DeploymentDecision(
                approved=False,
                reason="Safety ratchet violation",
                regressions=regressions,
            )

        return DeploymentDecision(
            approved=True,
            scores=candidate_scores,
        )`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Evaluation Infrastructure
                </h3>
                <p>
                  The evaluation framework runs on a dedicated{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> cluster with autoscaling
                  GPU nodes. Benchmark results are stored in{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> for historical tracking and
                  visualized in <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards. Each
                  benchmark run produces a detailed report with per-category breakdowns, examples of
                  failures, and comparison against previous model versions.
                </p>

                <div className="estimation-grid" style={{ marginTop: 20 }}>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">161K+</div>
                    <div className="estimation-card__label">Total Benchmark Prompts</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">7</div>
                    <div className="estimation-card__label">Benchmark Suites</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">4-6 hrs</div>
                    <div className="estimation-card__label">Full Eval Runtime</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">128</div>
                    <div className="estimation-card__label">GPUs for Eval Cluster</div>
                  </motion.div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Goodhart&apos;s Law Warning</strong>
                    <br />
                    If you train the model specifically to pass benchmarks, it will learn to game them rather
                    than genuinely improving safety. Mitigation: keep a portion of benchmark prompts secret
                    (never used in training), continuously add new prompts, and supplement automated evals
                    with human evaluation. The secret test set should be rotated every 3-6 months to prevent
                    information leakage through model selection.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HUMAN OVERSIGHT & ESCALATION ============ */}
          <section id="human-oversight">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">👥</span>
                  Human Oversight &amp; Escalation Framework
                </h2>
                <p>
                  No automated system is perfect. Human oversight is the final safety net and the source
                  of truth for improving all upstream systems. The challenge is scale: with 5 billion
                  daily requests, humans can only review a tiny fraction. The escalation framework
                  must intelligently select which cases to escalate and route them to the right reviewers.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Escalation Triage Pipeline
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Automatic Escalation Triggers',
                      desc: 'Cases are escalated when: classifier confidence is between 0.4-0.7 (uncertain zone), the request matches a novel attack pattern not in the training data, the user has been flagged by the abuse detection system, or the content involves a sensitive topic (elections, medical advice, legal advice) where errors have outsized consequences.',
                    },
                    {
                      title: 'Priority Assignment',
                      desc: 'Escalated cases are assigned a priority (P0-P3) based on potential harm severity. P0 (immediate life safety) gets routed to senior reviewers within 15 minutes. P1 (dangerous instructions) within 1 hour. P2 (bias/discrimination) within 4 hours. P3 (quality issues) within 24 hours.',
                    },
                    {
                      title: 'Reviewer Routing',
                      desc: 'Cases are routed to specialized reviewer pools based on content type. Reviewers handling sensitive content (self-harm, CSAM) receive mandatory wellness support and have session time limits. Language-specific cases go to native speakers. High-severity cases require dual review (two independent reviewers must agree).',
                    },
                    {
                      title: 'Decision and Feedback Loop',
                      desc: 'Reviewer decisions (safe/unsafe/ambiguous) are recorded with justifications. Decisions are published to Kafka and consumed by three downstream systems: classifier retraining (decisions become labeled data), rule engine updates (new patterns become rules), and RLHF training data (decisions become preference pairs).',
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
                  Reviewer Metrics &amp; Quality Assurance
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Target</th>
                        <th>Current</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inter-Reviewer Agreement</td>
                        <td>&gt;85%</td>
                        <td style={{ color: '#10b981' }}>87.3%</td>
                        <td>Low agreement indicates unclear guidelines or subjective categories. Drives guideline improvements.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>P0 Response Time</td>
                        <td>&lt;15 min</td>
                        <td style={{ color: '#10b981' }}>11.2 min</td>
                        <td>Life-safety cases cannot wait. On-call senior reviewers handle P0 cases 24/7.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>P1 Response Time</td>
                        <td>&lt;1 hour</td>
                        <td style={{ color: '#10b981' }}>43 min</td>
                        <td>Dangerous instructions that passed classifiers need rapid human confirmation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Review Quality Score</td>
                        <td>&gt;90%</td>
                        <td style={{ color: '#10b981' }}>92.1%</td>
                        <td>Measured by agreement with gold-standard labels on calibration tasks inserted into the queue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reviewer Throughput</td>
                        <td>250/day per reviewer</td>
                        <td style={{ color: '#f59e0b' }}>237/day</td>
                        <td>Balance between speed and quality. Rushing leads to errors; slow reviews create queue backlogs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Escalation-to-Rule Conversion</td>
                        <td>&gt;10%</td>
                        <td style={{ color: '#10b981' }}>14.7%</td>
                        <td>Patterns discovered by reviewers that become automated rules. Higher rate means the system is learning effectively.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Review Platform Architecture
                </h3>
                <p>
                  The human review platform is a web application backed by{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> for review data,{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> for queue management, and{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> for searching across
                  historical reviews. The platform includes features for:
                </p>
                <ul className="inline-list">
                  <li><strong>Calibration tasks:</strong> Known-label items inserted into the queue to measure reviewer accuracy without their knowledge. 5% of all items are calibration tasks.</li>
                  <li><strong>Disagreement resolution:</strong> When two reviewers disagree, the case is automatically routed to a senior reviewer for adjudication. The adjudication decision is used for reviewer training.</li>
                  <li><strong>Wellness monitoring:</strong> Reviewers handling traumatic content have mandatory breaks (15 min every 2 hours), session time limits (4 hours max for sensitive content), and access to mental health support.</li>
                  <li><strong>Audit trail:</strong> Every review decision is logged with reviewer ID, timestamp, justification, and time spent. All data is stored in <TechTooltip techId="s3">S3</TechTooltip> with 2-year retention.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>The Flywheel Effect</strong>
                    <br />
                    Human review creates a virtuous cycle: human decisions improve classifiers, which reduce
                    the escalation rate, which means humans spend more time on genuinely difficult cases,
                    which produces higher-quality training data, which further improves classifiers. Over
                    6 months, this flywheel typically reduces the human review volume by 30-40% while improving
                    overall safety coverage. The key metric is the escalation-to-automation conversion rate —
                    what percentage of human-identified patterns are eventually automated.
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
                  Bottlenecks &amp; Mitigations
                </h2>
                <p>
                  Every distributed system has bottlenecks. The safety system has unique bottlenecks because
                  it sits on the critical path of every inference request. A safety system outage is worse
                  than a product outage — if safety goes down, the model must stop serving entirely (fail
                  closed, not fail open).
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Scenario</th>
                        <th>Mitigation</th>
                        <th>If Unmitigated</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Classifier GPU Saturation</td>
                        <td>Traffic spike overwhelms classifier fleet, latency exceeds 50ms budget</td>
                        <td>Auto-scaling with pre-warmed GPU pools. Fallback to CPU-based lightweight classifiers at reduced accuracy. Cache frequent prompts in <TechTooltip techId="redis">Redis</TechTooltip>.</td>
                        <td>Either inference latency spikes (safety waits) or safety is bypassed (unacceptable).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Review Queue Overflow</td>
                        <td>Novel attack pattern causes escalation rate to spike from 0.1% to 5%</td>
                        <td>Dynamic threshold adjustment — temporarily increase classifier confidence threshold to reduce escalation volume. Alert on-call safety team. Batch similar cases.</td>
                        <td>Queue grows unbounded, SLA violations, P0 cases buried in backlog.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RLHF Training Instability</td>
                        <td>PPO training diverges due to reward hacking or hyperparameter sensitivity</td>
                        <td>Automatic rollback to last stable checkpoint. KL divergence monitoring with alerts. Ensemble of reward models to reduce single-model exploitation.</td>
                        <td>Deployed model exhibits sycophantic behavior or ignores safety training entirely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Novel Jailbreak Propagation</td>
                        <td>New jailbreak technique goes viral on social media, thousands of users try it simultaneously</td>
                        <td>Real-time jailbreak signature detection in <TechTooltip techId="redis">Redis</TechTooltip>. Emergency classifier updates via hot-reload (no redeployment). Rate limiting per-user for flagged patterns.</td>
                        <td>Model produces harmful outputs for thousands of users before manual intervention.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Log Storage Growth</td>
                        <td>3.6 PB of safety logs grows faster than expected due to increased detail level</td>
                        <td>Tiered storage: hot (30d) in <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>, warm (90d) in <TechTooltip techId="s3">S3</TechTooltip> Standard, cold (2yr) in S3 Glacier. Compress and aggregate older records.</td>
                        <td>Storage costs grow linearly, query performance degrades, compliance risk if logs are deleted.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Red team results and human review decisions accumulate in <TechTooltip techId="kafka">Kafka</TechTooltip> faster than consumers process them</td>
                        <td>Auto-scaling consumer groups. Priority queues for high-severity events. Dead letter queue for unprocessable events with alerting.</td>
                        <td>Feedback loop delays — new vulnerabilities are discovered but defenses are not updated for hours or days.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Language Classifier Gap</td>
                        <td>Safety classifiers perform well in English but poorly in low-resource languages</td>
                        <td>Multilingual training with machine-translated safety data. Language-specific classifier fine-tuning. Fallback to stricter thresholds for low-resource languages.</td>
                        <td>Users in non-English markets receive inconsistent safety protection.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: Fail-Closed vs. Fail-Open</strong>
                    <br />
                    Most systems are designed to fail open (if auth is down, allow access with reduced features).
                    Safety systems must <strong>fail closed</strong>: if the classifier is unavailable, the LLM
                    stops serving. This is counterintuitive and a strong interview talking point. Say: &quot;The
                    single most important design decision is that the safety system fails closed. I would rather
                    have 5 minutes of downtime than 5 minutes of unfiltered model output.&quot;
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
                  Trade-offs &amp; Key Decisions
                </h2>
                <p>
                  AI safety involves trade-offs that are fundamentally different from traditional systems.
                  The primary tension is between safety and usefulness — every safety measure that blocks
                  harmful content also risks blocking legitimate content. This is not a bug; it is an
                  inherent property of any classification system operating at scale.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It&apos;s Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fail-closed safety system</td>
                        <td>Zero harmful outputs during classifier outages</td>
                        <td>Complete service unavailability during safety outages</td>
                        <td>5 minutes of downtime is recoverable. 5 minutes of unfiltered harmful content is a front-page news event. The asymmetry is clear.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Higher recall over precision</td>
                        <td>Catch 99.5%+ of genuinely harmful content</td>
                        <td>1.5-3% of legitimate requests are incorrectly blocked</td>
                        <td>A frustrated user can rephrase their query. A harmful response cannot be unsent. The cost of false negatives vastly exceeds false positives.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RLHF + DPO hybrid</td>
                        <td>Best of both: PPO&apos;s exploration + DPO&apos;s stability</td>
                        <td>2x training infrastructure complexity, more hyperparameters</td>
                        <td>Neither technique alone achieves the target alignment quality. DPO provides the stable baseline; PPO pushes the frontier. Combined cost is 60% more than either alone, but alignment quality improves by 15-20%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate input and output classifiers</td>
                        <td>Defense-in-depth: two independent checks</td>
                        <td>2x the classifier compute cost, 30-50ms added latency</td>
                        <td>Input classifiers miss context-dependent harms. Output classifiers miss prompt-only attacks (if the model refuses correctly, the output classifier never sees a harmful response). Both are needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Constitutional AI over pure RLHF</td>
                        <td>10x more training data at 10x lower cost, explicit auditable principles</td>
                        <td>AI-generated preferences are less nuanced than human preferences in ambiguous cases</td>
                        <td>Human annotation does not scale to the thousands of safety categories needed. CAI provides broad coverage; human RLHF refines edge cases. The combination is strictly better than either alone.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety ratchet (no regression allowed)</td>
                        <td>Monotonically improving safety guarantees</td>
                        <td>Capability improvements may be blocked if they cause any safety regression</td>
                        <td>Users trust the model to be safe. Regressions destroy trust. It is acceptable to delay a capability improvement by weeks to fix a safety regression. Trust is the product.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stricter thresholds for low-resource languages</td>
                        <td>Consistent safety despite classifier gaps</td>
                        <td>Higher false positive rates for non-English users</td>
                        <td>Unequal safety is worse than unequal usability. Until classifiers achieve parity across languages, we err on the side of caution for underperforming languages while investing in closing the gap.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Alignment Tax Debate</strong>
                    <br />
                    Safety measures impose costs: latency (50-100ms per request), compute (15-25% overhead),
                    development time (safety reviews for every model change), and user experience (legitimate
                    requests occasionally blocked). Some argue this &quot;alignment tax&quot; makes products less
                    competitive. The counter-argument: a single safety failure at scale can cost more than
                    the entire alignment infrastructure. The tax is insurance, and like all insurance, you
                    pay it hoping you never need it.
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Compounding Effect of Layered Defense</strong>
                    <br />
                    If RLHF alignment catches 90% of harmful requests, the input classifier catches 95% of
                    the remaining 10%, the output classifier catches 90% of the remaining 0.5%, and human
                    review catches 80% of the remaining 0.05% — the overall harmful output rate is 0.01%.
                    That is 1 in 10,000 requests. At 5 billion daily requests, that is still 500,000 harmful
                    outputs per day. This is why every layer matters, and why this is an ongoing investment,
                    not a one-time project.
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
                  References &amp; Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>&quot;Training language models to follow instructions with human feedback&quot; (InstructGPT) - Ouyang et al., OpenAI, 2022</li>
                  <li><span>2.</span>&quot;Constitutional AI: Harmlessness from AI Feedback&quot; - Bai et al., Anthropic, 2022</li>
                  <li><span>3.</span>&quot;Direct Preference Optimization: Your Language Model is Secretly a Reward Model&quot; - Rafailov et al., Stanford, 2023</li>
                  <li><span>4.</span>&quot;Red Teaming Language Models to Reduce Harms&quot; - Ganguli et al., Anthropic, 2022</li>
                  <li><span>5.</span>&quot;Sleeper Agents: Training Deceptive LLMs That Persist Through Safety Training&quot; - Hubinger et al., Anthropic, 2024</li>
                  <li><span>6.</span>&quot;Scaling Laws for Reward Model Overoptimization&quot; - Gao et al., OpenAI/DeepMind, 2023</li>
                  <li><span>7.</span>&quot;Anthropic&apos;s Core Views on AI Safety&quot; - Anthropic Research, 2023</li>
                  <li><span>8.</span>&quot;Language Model Evaluation Beyond Perplexity&quot; - Meta AI Research, 2023</li>
                  <li><span>9.</span>&quot;ToxiGen: A Large-Scale Machine-Generated Dataset for Adversarial and Implicit Hate Speech Detection&quot; - Hartvigsen et al., 2022</li>
                  <li><span>10.</span>&quot;Designing Data-Intensive Applications&quot; by Martin Kleppmann (O&apos;Reilly) — Distributed systems foundations for ML infrastructure</li>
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
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📈' },
                    { id: 'grafana', name: 'Grafana', icon: '📊' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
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

export default AISafetyAlignment;
