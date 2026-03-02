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
  { id: 'sensor-fusion', label: 'Sensor Fusion Architecture' },
  { id: 'object-detection', label: 'Object Detection & Classification' },
  { id: 'tracking-prediction', label: 'Tracking & Prediction Pipeline' },
  { id: 'hd-map', label: 'HD Map Integration & Localization' },
  { id: 'safety-redundancy', label: 'Safety & Redundancy Systems' },
  { id: 'training-pipeline', label: 'Training Data Pipeline & Simulation' },
  { id: 'api-design', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AutonomousVehiclePerception() {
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
            <h1 className="problem-detail__title">Design an Autonomous Vehicle Perception Pipeline</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 60 min read</span>
              <span className="problem-detail__meta-item">🏢 Waymo, Tesla, Cruise, Aurora, NVIDIA</span>
              <span className="problem-detail__meta-item">🏗️ AI System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">Distributed Systems</span>
              <span className="tag tag--scalability">AI Architecture</span>
              <span className="tag tag--api">Real-Time Systems</span>
              <span className="tag tag--database">GPU Computing</span>
              <span className="tag tag--caching">Safety-Critical</span>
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
                    <span className="summary-box__item-value">Design a perception pipeline that fuses multi-sensor data to detect, classify, and predict the behavior of all objects around an autonomous vehicle in real-time</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">6 cameras + 5 LiDAR + 6 radar sensors, ~4 GB/s raw data, &lt;100ms end-to-end latency, 10 Hz perception cycle</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Multi-sensor fusion under strict latency budgets, object tracking at 150+ objects simultaneously, safety-critical redundancy, edge GPU inference</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">NVIDIA Orin/Thor, PointPillars, BEVFormer, Kalman Filters, TensorRT, ROS2, CUDA, HD Maps, Simulation (CARLA)</span>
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
                  The perception pipeline is the sensory cortex of an autonomous vehicle. It transforms raw electromagnetic
                  signals from cameras, LiDAR scanners, and radar units into a structured understanding of the world:
                  every pedestrian, every vehicle, every lane marking, every traffic sign. This understanding must be
                  delivered within 100 milliseconds, because at highway speeds of 120 km/h, a vehicle travels 3.3 meters
                  in that time. A late perception result is a missed obstacle.
                </p>
                <p>
                  The scale of the engineering challenge is immense. <strong>Waymo processes approximately 4 GB of
                  sensor data per second</strong> from its suite of 29 cameras, 5 LiDAR units, and 6 radar sensors.
                  <strong> Tesla's fleet of over 4 million vehicles generates petabytes of driving data daily</strong>,
                  which feeds back into training loops that improve perception models continuously.
                  <strong> Cruise's Origin vehicle runs over 40 neural networks simultaneously</strong> on its
                  perception compute platform, each specialized for different tasks: detecting pedestrians, reading
                  traffic lights, estimating road surface conditions.
                </p>
                <p>
                  What makes this system design problem uniquely challenging is the intersection of
                  <strong> hard real-time constraints</strong>, <strong>safety-critical reliability</strong>,{' '}
                  <strong>multi-modal sensor fusion</strong>, and <strong>edge computing limitations</strong>. Unlike
                  cloud-based ML systems where you can add more servers, an autonomous vehicle carries a fixed compute
                  budget. You cannot scale horizontally — you must fit your entire perception stack within the 200-275W
                  power envelope of an NVIDIA Orin or the next-generation Thor SoC. Every architectural decision is a
                  trade-off between accuracy, latency, and power consumption.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This question tests whether you understand real-time ML systems at the edge. Interviewers want to
                    see that you grasp the fundamental difference between cloud inference (scale out, add GPUs) and
                    edge inference (fixed hardware, power-constrained, must meet hard deadlines). Start by clarifying:
                    What level of autonomy (L2 vs L4)? Highway or urban? What sensor suite is available? These
                    constraints shape the entire pipeline.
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
                  Designing an autonomous vehicle perception pipeline is not about memorizing sensor specs or model
                  architectures. It is about <strong>deriving the architecture from physical constraints and safety
                  requirements</strong>. Here is the step-by-step reasoning a senior AV perception engineer follows.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose Perception into Core Functions
                </h3>
                <p>
                  Before thinking about any specific sensor or model, ask: <strong>what does perception actually need
                  to deliver to the planning module?</strong> The answer is a structured scene representation:
                </p>
                <ul className="inline-list">
                  <li><strong>Detection:</strong> Where are all the objects in 3D space? Bounding boxes with position, dimensions, and orientation for every vehicle, pedestrian, cyclist, and obstacle.</li>
                  <li><strong>Classification:</strong> What is each object? A sedan vs a truck vs a motorcycle matters for predicting behavior. A traffic cone vs a pedestrian requires fundamentally different responses.</li>
                  <li><strong>Tracking:</strong> Which detections across frames correspond to the same physical object? Without temporal association, every frame is a disconnected snapshot with no notion of velocity or intent.</li>
                  <li><strong>Prediction:</strong> Where will each tracked object be in 1, 3, and 5 seconds? The planner needs future trajectories, not just current positions, to make safe driving decisions.</li>
                  <li><strong>Scene understanding:</strong> What are the drivable surfaces, lane boundaries, traffic light states, and road rules? The vehicle needs semantic context, not just object lists.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: <strong>perception is a pipeline, not a single model</strong>.
                  Each function has different latency, accuracy, and update-rate requirements. Detection must run at 10 Hz
                  minimum. Prediction can tolerate 5 Hz because trajectories change smoothly. Lane detection can run at 2 Hz
                  because lanes rarely change. This insight drives the multi-rate pipeline architecture.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you decompose perception into detection, tracking, prediction, and scene
                    understanding — each with different update rates — they know you understand the domain. Most
                    candidates describe a single monolithic model that "does perception." In reality, no production
                    AV system uses a single model for everything. The decomposition reveals computational constraints
                    that force a multi-stage architecture.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all perception sub-problems are equally difficult. We rank them by complexity
                  to allocate design effort appropriately:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Sensor Fusion</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Sensors have different coordinate systems, update rates (LiDAR at 10 Hz, cameras at 30 Hz, radar at 20 Hz), failure modes, and noise characteristics. Fusing them requires precise time synchronization (sub-millisecond) and spatial calibration. A 1-degree rotation error in extrinsic calibration translates to a 1.7-meter position error at 100 meters range.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Long-Range Detection</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>At 200+ meters, a pedestrian occupies fewer than 20 pixels in a camera image and fewer than 5 LiDAR points. Signal-to-noise ratio drops drastically. Yet highway driving at 120 km/h requires 200m detection range for safe stopping distance (braking distance alone is approximately 100m).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trajectory Prediction</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Predicting where a pedestrian will be in 5 seconds requires understanding intent, which is inherently ambiguous. A person standing at a crosswalk might cross or might not. The system must reason about multi-modal futures and assign probabilities to each.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Budget Management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>The total 100ms budget must be divided among preprocessing (5ms), fusion (10ms), detection (25ms), tracking (5ms), prediction (15ms), and planning interface (5ms). Each component is tightly constrained. Exceeding a single component budget cascades through the pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sensor Preprocessing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood signal processing: image debayering, LiDAR point cloud assembly, radar FFT. Performance-critical but algorithmically straightforward. Most of this runs on dedicated hardware (ISP for cameras, FPGA for LiDAR).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Sensor fusion and long-range detection are the hardest problems. This is
                  where 60% of the design effort and interview discussion should focus. Preprocessing is a solved
                  problem and should be addressed briefly.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Physics and Safety
                </h3>
                <p>
                  Unlike cloud systems where constraints come from business requirements, AV perception constraints
                  come from physics and safety regulations. The numbers are non-negotiable:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>100ms end-to-end latency</strong> — At 120 km/h (33.3 m/s), every 100ms of perception
                    delay means the vehicle is 3.3 meters closer to an obstacle before it even begins to react.
                    Adding 100ms of planning and 200ms of actuation, total reaction distance is already 13.3 meters.
                    Any additional perception latency directly reduces the safety margin.
                  </li>
                  <li>
                    <strong>10 Hz minimum update rate</strong> — The planning module needs fresh perception data at
                    least every 100ms to make smooth, safe decisions. Lower rates cause jerky behavior and
                    delayed reactions. This means the entire perception pipeline must complete a full cycle
                    10 times per second.
                  </li>
                  <li>
                    <strong>~4 GB/s raw sensor data</strong> — 6 cameras at 8MP, 30 FPS produce ~1.4 GB/s.
                    5 LiDAR sensors at 300K points/scan, 10 Hz produce ~180 MB/s. 6 radar sensors at 20 Hz produce
                    ~12 MB/s. Plus IMU and GPS at negligible bandwidth. All of this data must be ingested,
                    synchronized, and processed within the latency budget.
                  </li>
                  <li>
                    <strong>200-275W compute power envelope</strong> — An NVIDIA Orin delivers 275 TOPS within a 275W
                    TDP. The next-generation Thor provides 2000 TOPS at similar power. Every model, every preprocessing
                    step, every fusion algorithm must fit within this power budget. You cannot add more GPUs — heat
                    dissipation in a vehicle is a hard physical constraint.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use BEV (Bird's Eye
                    View) representations instead of per-camera 2D detections not because BEV is "newer," but because
                    fusing six camera frustums into a unified 3D space eliminates the need for complex post-hoc
                    geometric projection. The physics of the problem forced the representation choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Between Early vs Late Fusion
                </h3>
                <p>
                  The most consequential architectural decision in AV perception is when to fuse sensor data:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Fusion Strategy</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Early Fusion (Raw Data)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Concatenate raw camera pixels and LiDAR points into a single tensor, then run one giant model. Maximizes information available to the model but requires enormous compute. A single model processing 6 cameras + 5 LiDAR streams would need approximately 8x the FLOPS of processing them independently. Does not fit within the power envelope.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Late Fusion (Decision-Level)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Run independent detection models per sensor, then merge detections with rules or learned matching. Simple and modular but loses cross-modal information. A camera can see a traffic light color that LiDAR cannot; LiDAR measures precise depth that cameras estimate poorly. Late fusion discards these complementary signals before they can help each other.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mid-Level Fusion (Feature-Level)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Extract features independently per sensor modality (efficient per-modal backbones), then fuse feature maps in a shared BEV representation before detection heads. Best of both worlds: modular preprocessing with cross-modal reasoning. Each sensor backbone is optimized for its modality. The fusion layer learns which modality to trust in which situation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> Mid-level feature fusion is chosen because it enables cross-modal
                  reasoning (camera color + LiDAR depth) while keeping compute tractable. Each sensor backbone
                  runs in parallel on dedicated compute, and only the compact feature representations are fused.
                  This is the approach used by Waymo (MultiModal Fusion), Tesla (BEV-based Occupancy Networks),
                  and Aurora (Virtual Sensor Fusion).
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
                      desc: 'Draw the data flow from raw sensors to the planning interface. Identify the preprocessing, fusion, detection, tracking, and prediction stages. This gives the interviewer a mental map of the entire pipeline.',
                    },
                    {
                      title: 'Deep-Dive Sensor Fusion',
                      desc: 'Design the BEV fusion architecture: how camera features are lifted to 3D, how LiDAR voxels are encoded, and how radar velocity is integrated. This is where you prove depth in the hardest sub-problem.',
                    },
                    {
                      title: 'Detection & Tracking Pipeline',
                      desc: 'Define the detection heads (3D bounding box regression, semantic segmentation), the multi-object tracker (Kalman filter + Hungarian matching), and the prediction module (trajectory forecasting).',
                    },
                    {
                      title: 'Safety & Redundancy',
                      desc: 'Design the fault-tolerance layer: sensor health monitoring, degraded-mode operation, fallback perception paths, and watchdog systems. In a safety-critical system, this is not optional — it is the difference between a product and a prototype.',
                    },
                    {
                      title: 'Validate with Latency Budget',
                      desc: 'Walk through the pipeline with concrete timing numbers. Does each stage fit within its allocated milliseconds? Does the total add up to under 100ms? Numbers catch architectural wishful thinking.',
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
                    Many candidates treat AV perception as "just object detection on a car." They describe a YOLO model
                    reading camera images and call it done. In reality, camera-only detection lacks depth information
                    (a billboard of a truck looks like a real truck), LiDAR-only detection cannot read traffic lights,
                    and radar-only detection cannot distinguish a pedestrian from a sign post. The multi-sensor fusion
                    architecture is not a nice-to-have — it is the fundamental reason autonomous vehicles need
                    multiple sensor modalities.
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
                  Before diving into the design, we define functional and non-functional requirements.
                  In an interview, discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Ingest and synchronize data from 6 cameras, 5 LiDAR, 6 radar, IMU, and GPS sensors</li>
                      <li>Produce 3D bounding boxes with position, dimensions, orientation, and velocity for all dynamic objects</li>
                      <li>Classify objects into 20+ categories (car, truck, pedestrian, cyclist, motorcycle, traffic cone, etc.)</li>
                      <li>Track up to 150 objects simultaneously across frames with unique persistent IDs</li>
                      <li>Predict future trajectories (1s, 3s, 5s horizons) with multi-modal probability distributions</li>
                      <li>Detect and classify lane markings, road boundaries, crosswalks, and drivable surfaces</li>
                      <li>Recognize traffic light states (red, yellow, green, arrow) and traffic sign content</li>
                      <li>Integrate with HD maps for localization and prior knowledge of static road geometry</li>
                      <li>Provide occupancy grid representation for free-space estimation around the vehicle</li>
                      <li>Support over-the-air (OTA) model updates without vehicle downtime</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>End-to-end perception latency &lt;100ms (sensor capture to output)</li>
                      <li>Minimum 10 Hz output rate to the planning module</li>
                      <li>Detection range: 200m+ for vehicles, 100m+ for pedestrians</li>
                      <li>Position accuracy: &lt;10cm at 50m range, &lt;50cm at 150m range</li>
                      <li>False negative rate &lt;0.01% for safety-critical objects (pedestrians, vehicles)</li>
                      <li>Operate within 200-275W compute power envelope per vehicle</li>
                      <li>Graceful degradation when individual sensors fail</li>
                      <li>99.999% uptime for the perception compute stack (5.26 min downtime/year)</li>
                      <li>Function in all weather: rain, fog, snow, direct sunlight, nighttime</li>
                      <li>Operating temperature range: -40 C to +85 C for automotive grade</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"End-to-end latency &lt;100ms"</strong> — This constraint eliminates any architecture that
                    processes sensors sequentially. If camera processing takes 30ms and LiDAR processing takes 25ms,
                    running them serially already consumes 55ms before fusion even begins. This forces parallel
                    processing with pipelined execution across sensor modalities.
                    <br /><br />
                    <strong>"False negative rate &lt;0.01%"</strong> — At 10 Hz perception with a 1-hour drive, the
                    system makes 36,000 detection decisions per hour per object class. A 0.01% false negative rate
                    means at most 3-4 missed detections per hour. For a pedestrian in the road, even one miss could
                    be catastrophic. This requirement drives the redundant multi-sensor fusion approach — if camera
                    misses a pedestrian, LiDAR and radar must catch it independently.
                    <br /><br />
                    <strong>"200-275W power envelope"</strong> — This eliminates data-center-class GPUs (A100 draws 300W
                    alone). The entire perception stack must run on automotive-grade SoCs like NVIDIA Orin (275 TOPS,
                    275W) or dual Orin configurations. Every model must be quantized to INT8 or FP16 and optimized
                    with TensorRT to fit within this compute budget.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the L4 urban driving perception pipeline — the most challenging scenario
                    with dense pedestrian traffic, complex intersections, and diverse road users. We cover the pipeline
                    from raw sensor data to the perception output consumed by the planning module. We do not deep-dive
                    into planning, control, or actuation, although we define the interface between perception and planning.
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
                  Back-of-the-envelope calculations for an AV perception system are not about throughput in
                  requests/sec — they are about <strong>data rates, compute budgets, and latency allocations</strong>.
                  Each number directly constrains hardware selection and model architecture.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~4 GB/s</div>
                    <div className="estimation-card__label">Raw Sensor Data Rate</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;100ms</div>
                    <div className="estimation-card__label">End-to-End Latency</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">275 TOPS</div>
                    <div className="estimation-card__label">Compute Budget (Orin)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">150+</div>
                    <div className="estimation-card__label">Simultaneous Tracked Objects</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Camera Data Rate</td>
                        <td>6 cameras x 8MP x 3 bytes/pixel x 30 FPS</td>
                        <td><code>~1.44 GB/s</code></td>
                        <td>Requires hardware ISP for debayering. Raw data cannot traverse a bus — cameras output compressed GMSL2 at ~500 MB/s, decompressed on-SoC.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LiDAR Data Rate</td>
                        <td>5 LiDAR x 300K points/scan x 20 bytes/point x 10 Hz</td>
                        <td><code>~300 MB/s</code></td>
                        <td>Each LiDAR point contains x, y, z, intensity, and ring ID. Point clouds must be accumulated over a full 360-degree rotation (100ms) before processing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Radar Data Rate</td>
                        <td>6 radar x 128 detections/frame x 32 bytes/detection x 20 Hz</td>
                        <td><code>~0.5 MB/s</code></td>
                        <td>Radar data is sparse but provides direct velocity measurements via Doppler. Low bandwidth means radar processing is computationally cheap.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute per Frame</td>
                        <td>Camera backbone: 120 GFLOPS x 6 + LiDAR backbone: 80 GFLOPS + Fusion: 40 GFLOPS + Heads: 30 GFLOPS</td>
                        <td><code>~870 GFLOPS</code></td>
                        <td>At 10 Hz, this requires 8.7 TFLOPS sustained. NVIDIA Orin delivers 275 INT8 TOPS, so models must be quantized to INT8 to fit. FP32 would require 4x more compute — impossible within the power envelope.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Budget</td>
                        <td>Sensor capture: 5ms + Preprocess: 5ms + Backbone: 25ms + Fusion: 10ms + Detection: 15ms + Tracking: 10ms + Prediction: 15ms + Output: 5ms</td>
                        <td><code>~90ms</code></td>
                        <td>Only 10ms slack. Pipeline must be optimized so that backbone inference overlaps with next frame preprocessing. Any single stage exceeding its budget pushes total latency past 100ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Memory</td>
                        <td>Camera backbone: ~200MB + LiDAR backbone: ~80MB + Fusion: ~50MB + Detection heads: ~40MB + Tracking: ~20MB + Prediction: ~60MB</td>
                        <td><code>~450MB</code></td>
                        <td>Orin has 32GB unified memory shared between CPU and GPU. 450MB for models leaves ample room for intermediate activations (~4GB), point cloud buffers (~1GB), and OS overhead. Memory is not the bottleneck; compute is.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Quantization Is Non-Negotiable</strong>
                    <br />
                    The compute math above shows 870 GFLOPS per frame at 10 Hz = 8.7 TFLOPS sustained throughput
                    required. NVIDIA Orin provides 275 TOPS at INT8 but only ~68 TFLOPS at FP32. Running FP32 models
                    would require 4 Orin chips (4 x 68 = 272 TFLOPS), consuming over 1000W and costing $10,000+
                    more per vehicle. INT8 quantization with TensorRT typically loses less than 1% mAP accuracy
                    while providing a 4x compute speedup. This is why every production AV system uses quantized models.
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
                  <span className="content-section__title-icon">🔍</span>
                  Why This Architecture
                </h2>
                <p>
                  Every component in this design exists because a specific constraint forced it. We do not add
                  complexity for elegance — we add it because the physics, safety requirements, or compute budgets
                  demand it. Here is the justification chain:
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Why Multiple Sensor Modalities?
                </h3>
                <p>
                  Each sensor has fundamental physical limitations that no amount of software can overcome:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sensor</th>
                        <th>Strengths</th>
                        <th>Fundamental Weakness</th>
                        <th>Failure Scenario</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Camera</td>
                        <td>Rich texture, color, semantics (traffic lights, signs), high resolution, cheap</td>
                        <td>No direct depth measurement, degrades in darkness and glare</td>
                        <td>Cannot distinguish a real truck from a billboard of a truck at distance. Fails when driving into low sun.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LiDAR</td>
                        <td>Precise 3D geometry, works in darkness, direct range measurement</td>
                        <td>No color/texture information, sparse at long range, expensive</td>
                        <td>Cannot read traffic lights or signs. A black car at 200m may have only 3-5 points — not enough to classify.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Radar</td>
                        <td>Direct velocity via Doppler, works in rain/fog/snow, long range (300m+), cheap</td>
                        <td>Low angular resolution, noisy reflections, cannot classify objects well</td>
                        <td>Sees a large radar return from a metal guardrail and a small return from a pedestrian — but the guardrail is safe to ignore while the pedestrian is critical. Radar alone cannot make this distinction.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>The fusion argument:</strong> No single sensor modality achieves the required &lt;0.01% false
                  negative rate across all conditions. Camera achieves ~99.5% recall in daylight but drops to ~95% at night.
                  LiDAR achieves ~99% recall for nearby objects but drops to ~90% at 200m. Radar achieves ~85% recall but
                  with ~15% false positives from clutter. By fusing all three, the system exploits complementary strengths:
                  camera provides classification, LiDAR provides precise geometry, and radar provides velocity and
                  all-weather operation. The fused system achieves 99.99%+ recall — an order of magnitude better than
                  any single sensor.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Why BEV (Bird's Eye View) Representation?
                </h3>
                <p>
                  The choice of spatial representation is the second most important architectural decision. We fuse
                  all sensor data into a unified Bird's Eye View (BEV) feature grid for several reasons:
                </p>
                <ul className="inline-list">
                  <li><strong>Unified coordinate system:</strong> Cameras see the world in perspective (2D image planes), LiDAR sees it in 3D point clouds, and radar sees it in range-azimuth-doppler space. BEV provides a single top-down grid where all sensor data can be projected and compared directly.</li>
                  <li><strong>Planning compatibility:</strong> The planning module reasons in BEV because driving decisions happen in the ground plane. Providing perception output in the same coordinate system eliminates a costly coordinate transformation at the planning boundary.</li>
                  <li><strong>Scalable fusion:</strong> Adding a new sensor modality (e.g., thermal camera, ultrasonic) only requires a new feature extractor that projects into the existing BEV grid. The downstream detection and tracking stages remain unchanged.</li>
                  <li><strong>Occlusion reasoning:</strong> In BEV space, the system can explicitly reason about occluded regions behind vehicles. A car behind a truck is invisible to the camera but its existence can be inferred from the BEV occupancy pattern.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>BEV in Production</strong>
                    <br />
                    Tesla's Occupancy Networks use a BEV-based representation to create a voxel grid of the world
                    around the vehicle. Waymo's MultiModal Fusion paper describes projecting all sensor features
                    into a shared BEV space. Li Auto's BEVFormer implementation demonstrates real-time BEV fusion
                    on automotive-grade hardware. This is not a theoretical approach — it is the industry standard.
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
                  The architecture follows a pipelined dataflow model where each stage processes data concurrently
                  with the previous stage's next frame. The system is split into a <strong>sensing plane</strong> (hardware
                  interfaces and preprocessing), a <strong>perception plane</strong> (fusion, detection, tracking, prediction),
                  and an <strong>operations plane</strong> (model management, simulation, training data).
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 960 720" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 960, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    <defs>
                      <marker id="av-arrow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="av-arrow-green" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="av-arrow-amber" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <marker id="av-arrow-red" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                      </marker>
                      <marker id="av-arrow-purple" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#a855f7" />
                      </marker>
                      <linearGradient id="av-bg-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(15, 23, 42, 0.0)" />
                        <stop offset="100%" stopColor="rgba(15, 23, 42, 0.3)" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="480" y="28" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">Autonomous Vehicle Perception Pipeline — High-Level Architecture</text>

                    {/* ===== SENSOR LAYER (Top) ===== */}
                    <rect x="20" y="45" width="920" height="62" rx="10" fill="rgba(99, 102, 241, 0.08)" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" />
                    <text x="40" y="63" fill="#818cf8" fontSize="10" fontWeight="600">SENSOR LAYER</text>

                    {/* Camera sensors */}
                    <rect x="40" y="72" width="140" height="28" rx="6" fill="rgba(99, 102, 241, 0.18)" stroke="#6366f1" strokeWidth="1.2" />
                    <text x="110" y="90" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">6x Cameras (8MP)</text>

                    {/* LiDAR sensors */}
                    <rect x="200" y="72" width="160" height="28" rx="6" fill="rgba(16, 185, 129, 0.18)" stroke="#10b981" strokeWidth="1.2" />
                    <text x="280" y="90" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">5x LiDAR (128-beam)</text>

                    {/* Radar sensors */}
                    <rect x="380" y="72" width="140" height="28" rx="6" fill="rgba(245, 158, 11, 0.18)" stroke="#f59e0b" strokeWidth="1.2" />
                    <text x="450" y="90" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">6x Radar (4D)</text>

                    {/* IMU / GPS */}
                    <rect x="540" y="72" width="120" height="28" rx="6" fill="rgba(168, 85, 247, 0.18)" stroke="#a855f7" strokeWidth="1.2" />
                    <text x="600" y="90" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">IMU + GNSS</text>

                    {/* Time Sync */}
                    <rect x="700" y="72" width="220" height="28" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.2" />
                    <text x="810" y="90" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">PTP Time Sync (&lt;1us accuracy)</text>

                    {/* Arrows from sensors to preprocessing */}
                    <line x1="110" y1="100" x2="110" y2="130" stroke="#6366f1" strokeWidth="1.2" markerEnd="url(#av-arrow)" />
                    <line x1="280" y1="100" x2="280" y2="130" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#av-arrow-green)" />
                    <line x1="450" y1="100" x2="450" y2="130" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#av-arrow-amber)" />
                    <line x1="600" y1="100" x2="600" y2="130" stroke="#a855f7" strokeWidth="1.2" markerEnd="url(#av-arrow-purple)" />

                    {/* ===== PREPROCESSING LAYER ===== */}
                    <rect x="20" y="130" width="700" height="62" rx="10" fill="rgba(16, 185, 129, 0.06)" stroke="#10b981" strokeWidth="1" strokeDasharray="4" />
                    <text x="40" y="148" fill="#34d399" fontSize="10" fontWeight="600">PREPROCESSING (5ms budget)</text>

                    <rect x="40" y="157" width="140" height="28" rx="6" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1" />
                    <text x="110" y="175" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Image ISP + Undistort</text>

                    <rect x="200" y="157" width="160" height="28" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1" />
                    <text x="280" y="175" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Point Cloud Assembly</text>

                    <rect x="380" y="157" width="140" height="28" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="450" y="175" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Radar CFAR Detection</text>

                    <rect x="540" y="157" width="160" height="28" rx="6" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1" />
                    <text x="620" y="175" textAnchor="middle" fill="#d8b4fe" fontSize="10" fontWeight="600">Ego-Motion Estimation</text>

                    {/* Arrows from preprocessing to backbones */}
                    <line x1="110" y1="185" x2="110" y2="215" stroke="#6366f1" strokeWidth="1.2" markerEnd="url(#av-arrow)" />
                    <line x1="280" y1="185" x2="280" y2="215" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#av-arrow-green)" />
                    <line x1="450" y1="185" x2="450" y2="215" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#av-arrow-amber)" />

                    {/* ===== FEATURE EXTRACTION LAYER ===== */}
                    <rect x="20" y="215" width="700" height="62" rx="10" fill="rgba(239, 68, 68, 0.06)" stroke="#ef4444" strokeWidth="1" strokeDasharray="4" />
                    <text x="40" y="233" fill="#fca5a5" fontSize="10" fontWeight="600">FEATURE EXTRACTION — GPU (25ms budget)</text>

                    <rect x="40" y="240" width="160" height="30" rx="6" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.2" />
                    <text x="120" y="253" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Camera Backbone</text>
                    <text x="120" y="264" textAnchor="middle" fill="#818cf8" fontSize="8">(ResNet-50 / EfficientNet)</text>

                    <rect x="220" y="240" width="160" height="30" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.2" />
                    <text x="300" y="253" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">LiDAR Backbone</text>
                    <text x="300" y="264" textAnchor="middle" fill="#34d399" fontSize="8">(PointPillars / VoxelNet)</text>

                    <rect x="400" y="240" width="140" height="30" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1.2" />
                    <text x="470" y="253" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Radar Encoder</text>
                    <text x="470" y="264" textAnchor="middle" fill="#fbbf24" fontSize="8">(PointNet-based)</text>

                    <rect x="560" y="240" width="140" height="30" rx="6" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1.2" />
                    <text x="630" y="253" textAnchor="middle" fill="#d8b4fe" fontSize="10" fontWeight="600">BEV Projection</text>
                    <text x="630" y="264" textAnchor="middle" fill="#c084fc" fontSize="8">(Lift-Splat-Shoot)</text>

                    {/* Arrows from backbones to BEV Fusion */}
                    <line x1="120" y1="270" x2="350" y2="305" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />
                    <line x1="300" y1="270" x2="350" y2="305" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />
                    <line x1="470" y1="270" x2="420" y2="305" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />
                    <line x1="630" y1="270" x2="480" y2="305" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />

                    {/* ===== FUSION LAYER ===== */}
                    <rect x="200" y="300" width="360" height="45" rx="8" fill="rgba(99, 102, 241, 0.2)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="380" y="320" textAnchor="middle" fill="#a5b4fc" fontSize="13" fontWeight="700">BEV Feature Fusion</text>
                    <text x="380" y="336" textAnchor="middle" fill="#818cf8" fontSize="10">(Cross-Attention Transformer — 10ms budget)</text>

                    {/* Arrows from Fusion to Detection Heads */}
                    <line x1="300" y1="345" x2="160" y2="380" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />
                    <line x1="380" y1="345" x2="380" y2="380" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />
                    <line x1="460" y1="345" x2="600" y2="380" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />

                    {/* ===== DETECTION HEADS ===== */}
                    <rect x="20" y="380" width="920" height="62" rx="10" fill="rgba(245, 158, 11, 0.06)" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4" />
                    <text x="40" y="398" fill="#fbbf24" fontSize="10" fontWeight="600">DETECTION HEADS (15ms budget)</text>

                    <rect x="60" y="405" width="200" height="30" rx="6" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1.2" />
                    <text x="160" y="418" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">3D Object Detection</text>
                    <text x="160" y="429" textAnchor="middle" fill="#f87171" fontSize="8">(CenterPoint / DETR3D)</text>

                    <rect x="280" y="405" width="200" height="30" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.2" />
                    <text x="380" y="418" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Semantic Segmentation</text>
                    <text x="380" y="429" textAnchor="middle" fill="#34d399" fontSize="8">(Lanes, Drivable Surface)</text>

                    <rect x="500" y="405" width="200" height="30" rx="6" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1.2" />
                    <text x="600" y="418" textAnchor="middle" fill="#d8b4fe" fontSize="10" fontWeight="600">Occupancy Grid</text>
                    <text x="600" y="429" textAnchor="middle" fill="#c084fc" fontSize="8">(Free Space Estimation)</text>

                    <rect x="720" y="405" width="200" height="30" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1.2" />
                    <text x="820" y="418" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Traffic Light / Sign</text>
                    <text x="820" y="429" textAnchor="middle" fill="#fbbf24" fontSize="8">(Classification Head)</text>

                    {/* Arrows from Detection to Tracking */}
                    <line x1="160" y1="435" x2="300" y2="470" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />
                    <line x1="380" y1="435" x2="380" y2="470" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />
                    <line x1="600" y1="435" x2="470" y2="470" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />

                    {/* ===== TRACKING & PREDICTION ===== */}
                    <rect x="200" y="470" width="360" height="45" rx="8" fill="rgba(16, 185, 129, 0.18)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="380" y="490" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Multi-Object Tracking</text>
                    <text x="380" y="505" textAnchor="middle" fill="#34d399" fontSize="10">(Kalman Filter + Hungarian Matching — 10ms)</text>

                    <line x1="380" y1="515" x2="380" y2="540" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />

                    <rect x="200" y="540" width="360" height="45" rx="8" fill="rgba(245, 158, 11, 0.18)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="380" y="560" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">Trajectory Prediction</text>
                    <text x="380" y="575" textAnchor="middle" fill="#fbbf24" fontSize="10">(Multipath++ / GoalNet — 15ms)</text>

                    <line x1="380" y1="585" x2="380" y2="615" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#av-arrow)" />

                    {/* ===== PLANNING INTERFACE ===== */}
                    <rect x="250" y="615" width="260" height="40" rx="8" fill="rgba(99, 102, 241, 0.25)" stroke="#6366f1" strokeWidth="2" />
                    <text x="380" y="635" textAnchor="middle" fill="#c7d2fe" fontSize="13" fontWeight="700">Planning Module Interface</text>
                    <text x="380" y="648" textAnchor="middle" fill="#a5b4fc" fontSize="9">(Perception Output @ 10 Hz)</text>

                    {/* ===== SIDE COMPONENTS ===== */}

                    {/* GPU Cluster / Compute */}
                    <rect x="750" y="215" width="190" height="55" rx="8" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.2" />
                    <text x="845" y="237" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">On-Vehicle Compute</text>
                    <text x="845" y="252" textAnchor="middle" fill="#f87171" fontSize="9">NVIDIA Orin (275 TOPS)</text>
                    <text x="845" y="264" textAnchor="middle" fill="#f87171" fontSize="9">TensorRT INT8 Runtime</text>

                    {/* HD Map */}
                    <rect x="750" y="305" width="190" height="40" rx="8" fill="rgba(168, 85, 247, 0.12)" stroke="#a855f7" strokeWidth="1.2" />
                    <text x="845" y="323" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">HD Map Cache</text>
                    <text x="845" y="338" textAnchor="middle" fill="#c084fc" fontSize="9">(Pre-loaded tile, 10cm accuracy)</text>

                    {/* Arrow from HD Map to Fusion */}
                    <line x1="750" y1="325" x2="560" y2="325" stroke="#a855f7" strokeWidth="1" strokeDasharray="4" markerEnd="url(#av-arrow-purple)" />

                    {/* Model Registry (Cloud) */}
                    <rect x="750" y="470" width="190" height="55" rx="8" fill="rgba(99, 102, 241, 0.12)" stroke="#6366f1" strokeWidth="1.2" />
                    <text x="845" y="490" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Cloud Model Registry</text>
                    <text x="845" y="505" textAnchor="middle" fill="#818cf8" fontSize="9">OTA Model Updates</text>
                    <text x="845" y="518" textAnchor="middle" fill="#818cf8" fontSize="9">A/B Version Management</text>

                    {/* Simulation Environment */}
                    <rect x="750" y="540" width="190" height="55" rx="8" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" strokeWidth="1.2" />
                    <text x="845" y="560" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Simulation Environment</text>
                    <text x="845" y="575" textAnchor="middle" fill="#34d399" fontSize="9">CARLA / Internal Sim</text>
                    <text x="845" y="588" textAnchor="middle" fill="#34d399" fontSize="9">Scenario Replay + Testing</text>

                    {/* Training Data Pipeline */}
                    <rect x="750" y="615" width="190" height="40" rx="8" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" strokeWidth="1.2" />
                    <text x="845" y="633" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Training Data Pipeline</text>
                    <text x="845" y="648" textAnchor="middle" fill="#fbbf24" fontSize="9">(Auto-labeling + Human QA)</text>

                    {/* Safety Monitor */}
                    <rect x="600" y="470" width="130" height="55" rx="8" fill="rgba(239, 68, 68, 0.18)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="665" y="490" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Safety Monitor</text>
                    <text x="665" y="504" textAnchor="middle" fill="#f87171" fontSize="8">Watchdog Timer</text>
                    <text x="665" y="516" textAnchor="middle" fill="#f87171" fontSize="8">Plausibility Check</text>

                    {/* Arrow from Safety to Tracking */}
                    <line x1="600" y1="492" x2="560" y2="492" stroke="#ef4444" strokeWidth="1" strokeDasharray="3" markerEnd="url(#av-arrow-red)" />

                    {/* Dashed arrows for cloud components */}
                    <line x1="750" y1="497" x2="710" y2="420" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" />
                    <line x1="750" y1="567" x2="710" y2="500" stroke="#10b981" strokeWidth="1" strokeDasharray="4" />

                    {/* Latency annotations */}
                    <rect x="20" y="670" width="920" height="38" rx="6" fill="rgba(15, 23, 42, 0.5)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
                    <text x="480" y="686" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">LATENCY BUDGET: Sensor 5ms | Preprocess 5ms | Backbone 25ms | Fusion 10ms | Detection 15ms | Tracking 10ms | Prediction 15ms | Output 5ms = 90ms total (&lt;100ms target)</text>
                    <text x="480" y="700" textAnchor="middle" fill="#64748b" fontSize="9">Pipeline is double-buffered: frame N+1 preprocessing overlaps with frame N inference, achieving effective 10 Hz output rate</text>
                  </svg>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Reading the Architecture Diagram</strong>
                    <br />
                    Data flows top-to-bottom through the main pipeline. Sensor data enters at the top, passes through
                    preprocessing, parallel feature extraction backbones, BEV fusion, detection heads, tracking, and
                    prediction, ultimately producing a perception output consumed by the planning module at 10 Hz.
                    The right side shows supporting systems: on-vehicle compute, HD map cache, cloud-based model
                    registry, simulation environment, and training data pipeline. The safety monitor runs as an
                    independent watchdog that validates perception outputs before they reach planning.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SENSOR FUSION ARCHITECTURE ============ */}
          <section id="sensor-fusion">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Sensor Fusion Architecture
                </h2>
                <p>
                  Sensor fusion is the core of the perception pipeline — it is the stage where disparate sensor
                  modalities are combined into a unified world representation. The design of this stage determines
                  the upper bound of perception accuracy. No downstream model can recover information lost during fusion.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Time Synchronization
                </h3>
                <p>
                  Before any fusion can occur, sensor data must be temporally aligned. At 120 km/h, a 10ms time
                  offset between camera and LiDAR causes a 33cm spatial misalignment — enough to place a
                  pedestrian detection on the wrong side of a lane boundary.
                </p>
                <ul className="inline-list">
                  <li><strong>Hardware PTP (Precision Time Protocol):</strong> All sensors share a common clock via IEEE 1588 PTP, achieving sub-microsecond synchronization. The compute platform acts as the PTP grandmaster.</li>
                  <li><strong>Trigger synchronization:</strong> Camera exposures are triggered at the midpoint of each LiDAR rotation, ensuring the camera image corresponds to the center of the LiDAR sweep. This is critical because LiDAR takes 100ms for a full 360-degree scan — during which the vehicle moves 3.3 meters.</li>
                  <li><strong>Motion compensation:</strong> LiDAR points accumulated over 100ms are corrected for ego-motion using IMU data at 200 Hz. Each point is projected to a common reference timestamp using the vehicle's pose at the instant it was captured.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Spatial Calibration
                </h3>
                <p>
                  Each sensor exists in its own coordinate frame. Fusion requires precise extrinsic calibration
                  (6-DOF: 3 rotation + 3 translation) between every sensor pair.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Calibration Type</th>
                        <th>Method</th>
                        <th>Required Accuracy</th>
                        <th>Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Camera-LiDAR Extrinsics</td>
                        <td>Factory calibration + online refinement via cross-modal feature matching</td>
                        <td>&lt;0.1 degree rotation, &lt;2cm translation</td>
                        <td>Continuous online refinement</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Camera Intrinsics</td>
                        <td>Factory calibration + online recalibration using lane line vanishing points</td>
                        <td>&lt;0.5 pixel reprojection error</td>
                        <td>Online, every 10 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LiDAR-to-Vehicle</td>
                        <td>Factory calibration with target-based alignment</td>
                        <td>&lt;0.05 degree, &lt;1cm</td>
                        <td>Factory + periodic service checks</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Radar-to-Vehicle</td>
                        <td>Factory calibration + online refinement via static object matching with LiDAR</td>
                        <td>&lt;0.5 degree azimuth</td>
                        <td>Continuous online refinement</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  BEV Feature Fusion Pipeline
                </h3>
                <p>
                  The fusion pipeline transforms per-sensor features into a unified BEV representation:
                </p>
                <ul className="inline-list">
                  <li><strong>Camera to BEV (Lift-Splat-Shoot):</strong> For each camera pixel, predict a depth distribution (where along the camera ray does this pixel's content exist in 3D). Scatter the camera feature along the predicted depth to create a frustum of 3D features. Flatten the frustum onto the BEV grid by summing features that fall into the same BEV cell. This produces a 200x200 BEV feature grid with 256 channels covering 100m x 100m around the vehicle.</li>
                  <li><strong>LiDAR to BEV (PointPillars):</strong> Divide the 3D space into vertical pillars (columns) on the BEV grid. For each pillar, apply a PointNet to encode the contained LiDAR points into a feature vector. This produces a 200x200 BEV feature grid matching the camera BEV grid dimensions.</li>
                  <li><strong>Radar to BEV:</strong> Radar detections are sparse (128 points per frame vs 300K for LiDAR) but carry velocity information. Each radar detection is encoded with a small MLP and placed at its BEV grid location. The velocity channel provides motion cues that neither camera nor LiDAR can directly measure.</li>
                  <li><strong>Cross-modal fusion:</strong> The three BEV feature grids are fused using a cross-attention transformer. Camera features query LiDAR features for depth refinement. LiDAR features query camera features for semantic enrichment. Radar velocity features attend to both camera and LiDAR to associate motion with detected objects. The transformer learns which modality to trust: cameras in well-lit conditions, LiDAR in close range, radar in adverse weather.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Cross-Attention and Not Simple Concatenation?</strong>
                    <br />
                    Concatenating the three BEV grids and running a CNN would be simpler and faster. However,
                    concatenation treats all modalities equally at all locations. In reality, the optimal weighting
                    changes spatially: at 10 meters, LiDAR has dense points and should dominate; at 200 meters,
                    camera has better resolution and should dominate. Cross-attention learns these spatial
                    trust weights automatically. Waymo's published results show cross-attention fusion improves
                    mAP by 4.2% over concatenation fusion at only a 3ms latency cost — well worth the budget.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ OBJECT DETECTION & CLASSIFICATION ============ */}
          <section id="object-detection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎯</span>
                  Object Detection & Classification
                </h2>
                <p>
                  The detection stage takes the fused BEV features and produces structured outputs: 3D bounding boxes,
                  class labels, confidence scores, and attribute predictions (parked vs. moving, turn signal state).
                  This stage must be both accurate and fast — the 15ms budget allows no room for expensive
                  post-processing.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Detection Architecture: CenterPoint
                </h3>
                <p>
                  We use a CenterPoint-style anchor-free detector on the BEV feature map. The choice of anchor-free
                  over anchor-based detection is driven by compute efficiency:
                </p>
                <ul className="inline-list">
                  <li><strong>Center heatmap head:</strong> A 2D convolutional head predicts a Gaussian heatmap on the BEV grid where peaks correspond to object centers. This replaces the traditional anchor-box approach (which generates 100K+ candidate boxes) with a sparse set of 200-500 candidate peaks. Reducing candidates from 100K to 500 saves approximately 8ms in NMS post-processing.</li>
                  <li><strong>Regression heads:</strong> For each detected center, parallel regression heads predict: 3D bounding box dimensions (length, width, height), orientation (heading angle as sin/cos), z-offset (height above ground), and velocity (vx, vy from temporal BEV features).</li>
                  <li><strong>Classification head:</strong> Multi-class softmax over 23 categories. The categories are hierarchical: Vehicle (car, truck, bus, motorcycle, bicycle), Vulnerable Road User (pedestrian, wheelchair, stroller), Static Object (traffic cone, barrier, construction zone), and Infrastructure (traffic light, stop sign, speed limit sign).</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Model Architecture Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Input</th>
                        <th>mAP (nuScenes)</th>
                        <th>Latency (Orin INT8)</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PointPillars</td>
                        <td>LiDAR only</td>
                        <td>~45%</td>
                        <td>~8ms</td>
                        <td>Fast but camera-blind. Good baseline for LiDAR-only path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CenterPoint</td>
                        <td>LiDAR BEV</td>
                        <td>~60%</td>
                        <td>~12ms</td>
                        <td>Anchor-free, efficient. Our primary detector on fused BEV.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BEVFormer</td>
                        <td>Camera + LiDAR</td>
                        <td>~69%</td>
                        <td>~30ms</td>
                        <td>Highest accuracy but pushes latency budget. Used for slower (5 Hz) high-accuracy pass.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DETR3D</td>
                        <td>Camera only</td>
                        <td>~42%</td>
                        <td>~18ms</td>
                        <td>Transformer-based, no LiDAR needed. Fallback when LiDAR fails.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>StreamPETR</td>
                        <td>Camera temporal</td>
                        <td>~55%</td>
                        <td>~22ms</td>
                        <td>Uses temporal context for pseudo-depth. Strong camera-only option.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Our approach:</strong> Run CenterPoint on the fused BEV at 10 Hz (primary detection path).
                  Run BEVFormer at 5 Hz as a secondary "confirmation" pass for high-accuracy verification.
                  Keep DETR3D warm as a camera-only fallback for LiDAR failure scenarios. This multi-model
                  strategy provides both speed and accuracy within the compute budget.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Long-Range Detection Challenge
                </h3>
                <p>
                  At 200 meters, a standard sedan occupies roughly 15x8 pixels in a 1920x1080 camera image and
                  yields only 5-10 LiDAR points from a 128-beam LiDAR. Standard detection models struggle at
                  this range. Our approach:
                </p>
                <ul className="inline-list">
                  <li><strong>Multi-scale BEV grids:</strong> Instead of a single 200x200 grid covering 100m x 100m (50cm resolution), we use two grids: a fine grid (50cm resolution, 100m range) for nearby objects and a coarse grid (2m resolution, 300m range) for distant objects. Detection heads operate on both grids independently.</li>
                  <li><strong>Camera crop-and-zoom:</strong> When the forward camera detects potential objects at long range (small clusters of LiDAR points or high-frequency edges), a secondary inference pass crops and upscales the relevant camera region to 4x resolution. This provides the pixel density needed for classification at 200m+.</li>
                  <li><strong>Temporal accumulation:</strong> Over 3 consecutive frames (300ms), the vehicle moves approximately 10m forward, providing parallax that improves depth estimation for distant objects. We fuse 3-frame BEV features with ego-motion compensation to effectively "densify" sparse long-range observations.</li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>False Positive Management</strong>
                    <br />
                    At 10 Hz processing and 200+ detections per frame, even a 1% false positive rate generates
                    20 phantom objects per second. These phantom objects cause the planner to brake unnecessarily
                    (a "phantom braking" event). Tesla has been publicly criticized for phantom braking caused by
                    false positive detections on overhead signs and bridges. Our mitigation: require temporal
                    consistency — an object must be detected in at least 3 of the last 5 frames before being
                    promoted to a confirmed detection. This adds 200-400ms latency for new object appearance
                    but eliminates 95%+ of transient false positives.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRACKING & PREDICTION PIPELINE ============ */}
          <section id="tracking-prediction">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Tracking & Prediction Pipeline
                </h2>
                <p>
                  Detection gives us per-frame snapshots. Tracking gives us object identities and motion history.
                  Prediction gives us future trajectories. Together, they transform a series of disconnected
                  detections into actionable intelligence for the planning module.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Multi-Object Tracking (MOT)
                </h3>
                <p>
                  The tracker maintains a set of "track" objects, each with a unique ID, a Kalman filter state
                  (position, velocity, acceleration, dimensions), and a confidence score. Every frame, the tracker
                  performs three operations:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Prediction Step (Kalman Filter)',
                      desc: 'For each existing track, the Kalman filter predicts where the object should be in the current frame based on its motion model. For vehicles, we use a bicycle kinematic model (accounts for turning radius). For pedestrians, we use a constant-velocity model. This prediction step takes less than 1ms for 150 tracks.',
                    },
                    {
                      title: 'Association Step (Hungarian Algorithm)',
                      desc: 'Match new detections to predicted track positions using a cost matrix. The cost function combines 3D Euclidean distance (weighted 0.5), IoU overlap (weighted 0.3), and appearance similarity from a re-identification embedding (weighted 0.2). The Hungarian algorithm finds the minimum-cost matching in O(N^3) time — for 150 tracks and 200 detections, this completes in under 2ms.',
                    },
                    {
                      title: 'Update Step',
                      desc: 'Matched tracks update their Kalman filter state with the new detection measurement. Unmatched detections initialize new tracks (tentative for 3 frames, then confirmed). Unmatched tracks increment a "miss counter" — after 5 consecutive misses (500ms), the track is terminated. This handles temporary occlusions where an object disappears behind another vehicle for a few frames.',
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Trajectory Prediction
                </h3>
                <p>
                  The prediction module takes each tracked object's motion history (last 2 seconds of positions
                  and velocities) and outputs multi-modal future trajectories. "Multi-modal" means multiple possible
                  futures with associated probabilities:
                </p>
                <ul className="inline-list">
                  <li><strong>A car approaching an intersection might:</strong> Go straight (60% probability), turn left (25%), turn right (10%), or stop (5%). The planner needs all four trajectories and their probabilities to make a safe decision.</li>
                  <li><strong>Architecture (MultiPath++):</strong> A graph neural network encodes the scene context (nearby vehicles, lane geometry from HD map). For each agent, a mixture-of-experts decoder produces K=6 trajectory hypotheses, each as a sequence of 2D positions at 0.5s intervals out to 5 seconds (10 waypoints per trajectory). Each hypothesis has an associated probability and uncertainty ellipse at each timestep.</li>
                  <li><strong>Map-conditioned prediction:</strong> The HD map provides lane centerlines and connectivity. Trajectories are conditioned on reachable lanes: a vehicle in the left turn lane has zero probability of going straight. This prior reduces the prediction space dramatically and improves accuracy by 15-20% compared to map-free prediction.</li>
                  <li><strong>Interaction modeling:</strong> Vehicles do not move independently — they react to each other. A yielding vehicle will slow down if the ego vehicle accelerates. The prediction module uses a joint prediction formulation where all agents' futures are predicted simultaneously, capturing these interactions.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Multi-Modal Prediction Matters</strong>
                    <br />
                    A single "most likely" trajectory is dangerous for planning. Consider a pedestrian standing at
                    a crosswalk: the most likely trajectory is "stays put" (70% probability). But the 30% chance
                    of "steps into the road" is safety-critical. If the planner only sees the most likely trajectory,
                    it drives through the crosswalk at full speed. With multi-modal predictions, the planner sees
                    the crossing trajectory and preemptively slows down. This is why Waymo uses 6 trajectory modes
                    and Cruise uses 8 — the tail probabilities save lives.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HD MAP INTEGRATION & LOCALIZATION ============ */}
          <section id="hd-map">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗺️</span>
                  HD Map Integration & Localization
                </h2>
                <p>
                  HD (High-Definition) maps provide prior knowledge of the static road environment: lane geometry,
                  traffic sign locations, speed limits, intersection topology. This prior knowledge dramatically
                  reduces the perception problem from "understand everything from scratch every frame" to "verify
                  and augment what we already know."
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Map Content and Representation
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Map Layer</th>
                        <th>Content</th>
                        <th>Resolution</th>
                        <th>Update Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geometry Layer</td>
                        <td>Lane centerlines, road boundaries, curbs, medians as polylines with 3D coordinates</td>
                        <td>10cm lateral, 5cm longitudinal</td>
                        <td>Weekly (road construction updates)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Topology Layer</td>
                        <td>Lane connectivity graph: which lanes connect to which at intersections, merge/split points</td>
                        <td>Lane-level accuracy</td>
                        <td>Monthly</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Regulatory Layer</td>
                        <td>Speed limits, traffic light positions and phases, stop sign locations, yield zones</td>
                        <td>Object-level (per sign/light)</td>
                        <td>On change events</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Localization Layer</td>
                        <td>Pre-built LiDAR intensity map for scan-matching localization</td>
                        <td>5cm grid resolution</td>
                        <td>Quarterly</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Localization Pipeline
                </h3>
                <p>
                  The vehicle must know its position within the HD map to within 10cm accuracy. GPS alone provides
                  only 2-5 meter accuracy (and fails entirely in urban canyons and tunnels). Our multi-source
                  localization approach:
                </p>
                <ul className="inline-list">
                  <li><strong>LiDAR scan matching:</strong> The current LiDAR sweep is compared against the pre-built localization map using an ICP (Iterative Closest Point) variant. This provides 5cm accuracy in areas with sufficient geometric features (buildings, poles, curbs). Runs at 10 Hz, consuming approximately 3ms per frame.</li>
                  <li><strong>Visual localization:</strong> Camera features are matched against a pre-built visual database of lane markings, traffic signs, and building facades. Provides 10-20cm accuracy and serves as a backup when LiDAR scan matching is ambiguous (e.g., on featureless highways).</li>
                  <li><strong>IMU dead-reckoning:</strong> Between localization updates, the IMU at 200 Hz propagates the vehicle pose using angular velocity and acceleration measurements. IMU drift accumulates at approximately 1cm/s, so it bridges the gaps between LiDAR and visual localization updates without significant degradation over 100ms intervals.</li>
                  <li><strong>Fusion via Extended Kalman Filter:</strong> All localization sources feed into an EKF that maintains a probabilistic estimate of the vehicle pose (x, y, z, roll, pitch, yaw) and velocity. The EKF weights each source by its expected accuracy, automatically downweighting GPS when satellite geometry is poor or LiDAR when the environment is geometrically sparse.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Map-Perception Integration
                </h3>
                <p>
                  The HD map assists perception in three critical ways:
                </p>
                <ul className="inline-list">
                  <li><strong>Attention priors:</strong> The map tells perception where to look. Traffic lights exist at known positions — instead of scanning the entire image, the detection model can focus attention on the specific image region where the map says a traffic light should appear. This reduces false positives by 60% and improves detection speed for small objects.</li>
                  <li><strong>Lane association:</strong> Each detected vehicle is associated with a map lane. This enables lane-relative positioning (which lane is the car in, how far along), which is more useful for planning than raw coordinates. A vehicle at absolute position (x=100, y=50) means nothing; a vehicle in "the adjacent left lane, 30 meters ahead" is immediately actionable.</li>
                  <li><strong>Change detection:</strong> When perception sees something that contradicts the map (a new construction zone, a changed lane marking), this triggers a map update request sent to the cloud mapping service. This crowd-sourced update mechanism keeps the HD map current.</li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Map Dependency Risk</strong>
                    <br />
                    Heavy reliance on HD maps creates a single point of failure: if the map is wrong (outdated
                    construction zone, re-routed lanes), perception can be misled. Tesla explicitly avoids HD maps
                    for this reason, relying entirely on real-time perception. Waymo and Cruise use maps but include
                    a "map-free fallback" mode where perception operates without map priors, albeit with reduced
                    accuracy. Our design follows the pragmatic middle ground: use the map as a strong prior but
                    never trust it absolutely. If online perception contradicts the map, perception wins.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SAFETY & REDUNDANCY SYSTEMS ============ */}
          <section id="safety-redundancy">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Safety & Redundancy Systems
                </h2>
                <p>
                  In a safety-critical system, the question is not "will components fail?" but "when a component
                  fails, does the vehicle remain safe?" The perception pipeline must be designed so that no
                  single sensor failure, model error, or compute fault causes an unsafe driving action.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Sensor Redundancy Matrix
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Failure Mode</th>
                        <th>Detection Method</th>
                        <th>Fallback Strategy</th>
                        <th>Capability Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Camera Loss</td>
                        <td>Missing frames, frozen image, exposure anomaly</td>
                        <td>Adjacent cameras cover overlapping FOV (30-degree overlap). Reduce BEV resolution in the gap.</td>
                        <td>Minimal — 5 remaining cameras maintain 340-degree coverage</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>All Cameras Lost</td>
                        <td>Global image quality score drops below threshold</td>
                        <td>Switch to LiDAR + Radar only pipeline (DETR3D fallback disabled). No traffic light reading.</td>
                        <td>Significant — no color/texture info, no sign reading. Trigger safe stop within 30s.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single LiDAR Loss</td>
                        <td>Missing point cloud, point count below threshold</td>
                        <td>Remaining 4 LiDARs cover 360 degrees with reduced density. Increase camera weight in fusion.</td>
                        <td>Moderate — detection range reduced 10-15% in the affected sector</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>All LiDAR Lost</td>
                        <td>No point clouds from any LiDAR unit for 3+ frames</td>
                        <td>Camera-only perception (DETR3D/StreamPETR) + radar for depth. Vision-only mode.</td>
                        <td>Significant — depth accuracy degrades. Reduce speed to 30 km/h, find safe stop.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute GPU Failure</td>
                        <td>Watchdog timer timeout, CUDA error detection</td>
                        <td>Fail over to redundant compute unit (dual Orin architecture). Hot standby takes over in &lt;50ms.</td>
                        <td>Brief glitch (1-5 frames) during failover, then full capability restored</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Inference Crash</td>
                        <td>Output tensor validation fails (NaN values, impossible bounding boxes)</td>
                        <td>Restart model process, serve from lightweight CPU fallback model during restart (~2s).</td>
                        <td>Reduced accuracy for 2s, then full capability restored</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Safety Monitor Architecture
                </h3>
                <p>
                  The safety monitor is an independent process running on a dedicated CPU core (not on the GPU)
                  that validates every perception output before it reaches the planning module:
                </p>
                <ul className="inline-list">
                  <li><strong>Plausibility checks:</strong> No vehicle detection should exceed 30 meters in length or travel faster than 250 km/h. No pedestrian should be 3 meters tall or move at 50 km/h. Violations trigger the detection to be flagged as a potential false positive and held for temporal confirmation.</li>
                  <li><strong>Temporal consistency:</strong> An object that jumps 20 meters between consecutive frames (100ms apart) is physically impossible at any plausible speed. The monitor flags teleporting objects and sends the previous frame's position to planning instead.</li>
                  <li><strong>Watchdog timer:</strong> If the perception pipeline does not produce a valid output within 150ms (1.5x the latency budget), the watchdog triggers an emergency protocol: the vehicle uses the last known perception state, reduces speed, and activates emergency braking standby.</li>
                  <li><strong>Cross-pipeline validation:</strong> A secondary lightweight perception path (radar-only detection + simple clustering) runs in parallel at minimal compute cost. If the primary pipeline misses an object that the radar path detects, the monitor raises an alert and injects the radar detection into the output. This catches catastrophic model failures.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Operational Design Domain (ODD) Monitoring
                </h3>
                <p>
                  The system continuously evaluates whether current conditions are within its designed operational
                  envelope:
                </p>
                <ul className="inline-list">
                  <li><strong>Visibility assessment:</strong> Camera contrast and LiDAR return intensity are used to estimate visibility distance. If visibility drops below 50m (heavy fog), the system reduces maximum speed proportionally to maintain a safe stopping distance margin.</li>
                  <li><strong>Sensor health scoring:</strong> Each sensor receives a real-time health score (0-100) based on data quality metrics. The overall perception confidence is the weighted sum of sensor health scores. If confidence drops below 70%, the system initiates a safe stop maneuver.</li>
                  <li><strong>Out-of-distribution detection:</strong> A separate neural network monitors the input data distribution. If the sensor data looks significantly different from the training distribution (novel weather condition, unusual road surface), the system alerts the remote operator and drives more conservatively.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Dual Compute Architecture</strong>
                    <br />
                    Production L4 vehicles (Waymo, Cruise) use dual compute platforms with hardware-level redundancy.
                    Each Orin SoC runs an independent perception stack. Under normal operation, both produce outputs
                    and a voter/arbitrator selects the consensus result. If one fails, the other takes full control
                    with zero switchover latency. This dual-redundant architecture meets ASIL-D (Automotive Safety
                    Integrity Level D), the highest safety classification in ISO 26262, which requires a dangerous
                    failure rate below 10^-8 per hour.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRAINING DATA PIPELINE & SIMULATION ============ */}
          <section id="training-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Training Data Pipeline & Simulation
                </h2>
                <p>
                  The perception models are only as good as the data they are trained on. An AV fleet generates
                  petabytes of raw sensor data daily, but raw data is useless without labels. The training data
                  pipeline transforms raw drives into curated, labeled datasets that improve model performance.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Data Collection and Curation
                </h3>
                <ul className="inline-list">
                  <li><strong>Fleet data ingestion:</strong> Each vehicle records all sensor data continuously during operation. A 1-hour drive produces approximately 14 TB of raw data (4 GB/s x 3600s). Data is compressed on-vehicle (H.265 for cameras, custom compression for LiDAR) to approximately 1.5 TB and uploaded to cloud storage (<TechTooltip techId="s3">S3</TechTooltip>) via LTE/5G during overnight charging.</li>
                  <li><strong>Interesting scenario mining:</strong> Less than 1% of driving data is useful for model improvement (most driving is boring highway cruising). An automated mining pipeline identifies interesting scenarios: near-misses, unusual objects, adverse weather, disengagements, and novel road configurations. This pipeline uses lightweight classification models running on <TechTooltip techId="spark">Spark</TechTooltip> clusters to process the full fleet data volume.</li>
                  <li><strong>Diversity sampling:</strong> The training set must be balanced across geographies, weather conditions, times of day, and object classes. A sampling algorithm ensures the dataset contains proportional representation of rare but critical scenarios (school zones, emergency vehicles, construction workers) even though they represent less than 0.1% of driving time.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Auto-Labeling Pipeline
                </h3>
                <p>
                  Manual labeling at 14 TB/hour of driving data is economically infeasible. The auto-labeling
                  pipeline uses offline models (which can be much larger and slower than real-time models) to
                  generate labels automatically:
                </p>
                <ul className="inline-list">
                  <li><strong>Offline detection models:</strong> A large, high-accuracy model (10x compute of real-time model) processes sensor data offline. With access to future frames (the model can "look ahead" in time), it achieves 95%+ labeling accuracy. This model runs on cloud <TechTooltip techId="pytorch">PyTorch</TechTooltip> clusters with A100 GPUs.</li>
                  <li><strong>Multi-trip aggregation:</strong> The same location is observed from multiple trips by different vehicles. By aggregating observations across trips, the system can reconstruct complete 3D annotations for static objects (parked cars, poles, signs) with centimeter accuracy, even when individual observations are partially occluded.</li>
                  <li><strong>Human QA (Quality Assurance):</strong> Auto-labels undergo stratified human review. A random 5% sample is verified by human annotators. Additionally, 100% of safety-critical labels (pedestrians near road, emergency vehicles) are human-verified. Disagreements between auto-labels and human labels trigger model retraining for that scenario type.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Simulation Environment
                </h3>
                <p>
                  Real-world testing is necessary but insufficient. Rare critical scenarios (a child chasing a ball
                  into the road) cannot be encountered reliably through road testing. Simulation fills this gap:
                </p>
                <ul className="inline-list">
                  <li><strong>Sensor simulation:</strong> A physics-based renderer generates synthetic camera images, LiDAR point clouds, and radar returns. The simulator models sensor noise, weather effects (rain droplets on lens, fog attenuation), and failure modes (sensor blockage from mud). Synthetic data augments real data at approximately 1000x the rate of real-world collection.</li>
                  <li><strong>Scenario replay:</strong> Real sensor data from past drives is replayed through the perception pipeline with modified parameters: change lighting, add pedestrians, alter vehicle trajectories. This "what if" testing validates perception behavior under counterfactual conditions without requiring new drives.</li>
                  <li><strong>Adversarial scenario generation:</strong> A learned adversary generates maximally challenging scenarios: placing pedestrians at the edge of detection range, creating ambiguous occlusion patterns, engineering lighting conditions that confuse cameras. These adversarial scenarios expose perception weaknesses that normal testing might take millions of miles to discover.</li>
                  <li><strong>Continuous integration:</strong> Every model update is validated against a benchmark suite of 50,000+ simulated scenarios and 10,000+ real-world replay scenarios. The model must pass all safety-critical scenarios (zero regression on pedestrian detection) before OTA deployment. A <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>-based CI/CD pipeline orchestrates this validation, running on a 500-GPU cloud cluster that completes the full benchmark in approximately 2 hours.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>The Data Flywheel</strong>
                    <br />
                    The most powerful competitive advantage in AV perception is the data flywheel: more vehicles on
                    the road generate more data, which trains better models, which enable safer driving, which
                    builds consumer trust, which puts more vehicles on the road. Tesla's 4+ million vehicle fleet
                    generates orders of magnitude more data than Waymo's fleet of ~700 vehicles. However, Waymo's
                    data is higher quality (L4 sensor suite with LiDAR) while Tesla's is higher volume (cameras
                    only, but millions of cars). The optimal strategy depends on whether quality or quantity
                    dominates — and the answer depends on the current model's failure modes.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ API DESIGN ============ */}
          <section id="api-design">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  API Design
                </h2>
                <p>
                  The perception pipeline exposes its output via an internal API consumed by the planning module
                  and other downstream systems. In an AV, this is not a REST API but a shared-memory or
                  publish-subscribe interface optimized for minimal latency and zero-copy data transfer.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Perception Output Message (Protobuf-style)
                </h3>
                <pre style={{ background: 'rgba(15, 23, 42, 0.6)', padding: 20, borderRadius: 8, overflowX: 'auto', fontSize: 13, lineHeight: 1.6, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
{`// PerceptionOutput — published at 10 Hz to /perception/output topic
message PerceptionOutput {
  Timestamp timestamp = 1;             // Nanosecond-precision capture time
  Pose ego_pose = 2;                   // Vehicle pose in map frame (6-DOF)
  float ego_speed_mps = 3;            // Current vehicle speed in m/s

  repeated TrackedObject objects = 4;  // All tracked dynamic objects
  LaneGraph lane_graph = 5;           // Current lane structure
  OccupancyGrid occupancy = 6;        // Free space / obstacle grid
  repeated TrafficLight traffic_lights = 7;
  PerceptionHealth health = 8;        // Sensor status + confidence

  // Timing metadata for latency monitoring
  float pipeline_latency_ms = 9;      // Total perception latency
  map<string, float> stage_latencies = 10;  // Per-stage breakdown
}

message TrackedObject {
  uint64 track_id = 1;                // Persistent unique ID
  ObjectClass classification = 2;     // VEHICLE, PEDESTRIAN, CYCLIST, etc.
  float confidence = 3;               // Detection confidence [0, 1]

  // 3D Bounding Box in map frame
  Vector3 position = 4;               // Center (x, y, z) in meters
  Vector3 dimensions = 5;             // (length, width, height) in meters
  float heading_rad = 6;              // Yaw angle in radians

  // Kinematics
  Vector2 velocity_mps = 7;           // (vx, vy) in m/s
  Vector2 acceleration_mpss = 8;      // (ax, ay) in m/s^2

  // Predicted future trajectories (multi-modal)
  repeated PredictedTrajectory trajectories = 9;

  // Attributes
  bool is_stationary = 10;
  TurnSignalState turn_signal = 11;   // OFF, LEFT, RIGHT, HAZARD
  BrakeLightState brake_lights = 12;  // OFF, ON
}

message PredictedTrajectory {
  float probability = 1;              // Probability of this mode [0, 1]
  repeated TrajectoryPoint points = 2; // Waypoints at 0.5s intervals
}

message TrajectoryPoint {
  float time_offset_s = 1;            // Seconds from now (0.5, 1.0, ... 5.0)
  Vector2 position = 2;               // Predicted (x, y) in map frame
  float heading_rad = 3;              // Predicted heading
  float speed_mps = 4;                // Predicted speed
  EllipseUncertainty uncertainty = 5; // 2D uncertainty ellipse (sigma_x, sigma_y, rho)
}`}
                </pre>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Internal Communication Architecture
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Interface</th>
                        <th>Protocol</th>
                        <th>Latency</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Perception to Planning</td>
                        <td>Shared memory (ROS2 zero-copy)</td>
                        <td>&lt;0.1ms</td>
                        <td>Planning must read perception output with absolute minimum latency. Shared memory avoids serialization and copy overhead entirely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sensor Drivers to Preprocessing</td>
                        <td>DMA (Direct Memory Access)</td>
                        <td>&lt;0.01ms</td>
                        <td>Camera ISP and LiDAR FPGA write directly to GPU-accessible memory. No CPU involvement in the data path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vehicle to Cloud (Logging)</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> over LTE/5G</td>
                        <td>Best-effort (seconds)</td>
                        <td>Non-critical path. Perception logs, sensor data, and metrics are streamed to cloud for analysis and training. Tolerates intermittent connectivity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cloud to Vehicle (OTA)</td>
                        <td><TechTooltip techId="grpc">gRPC</TechTooltip> with mutual TLS</td>
                        <td>Minutes (model download)</td>
                        <td>Model updates are downloaded as signed artifacts. Integrity is verified before loading. Updates happen only when vehicle is parked.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring to Dashboard</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip></td>
                        <td>Seconds</td>
                        <td>Fleet-wide metrics: perception latency distributions, sensor health, model accuracy, detection counts per vehicle per hour.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why ROS2 and Not Custom Middleware?</strong>
                    <br />
                    ROS2 (Robot Operating System 2) provides DDS-based publish-subscribe with QoS policies, zero-copy
                    shared memory transport, and a mature ecosystem of sensor drivers and visualization tools.
                    Building custom middleware would take years and offer no architectural advantage. Waymo and Cruise
                    both use custom middleware, but they started before ROS2 was production-ready. New AV companies
                    (Aurora, Motional) use ROS2 with performance-critical paths bypassing ROS2 via direct shared memory.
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
                  Scaling an AV perception system is fundamentally different from scaling a web application. The
                  on-vehicle compute is fixed — you cannot add more GPUs to a moving car. Scaling happens across
                  two dimensions: <strong>per-vehicle compute efficiency</strong> and <strong>fleet-wide infrastructure</strong>.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Per-Vehicle Compute Scaling
                </h3>
                <ul className="inline-list">
                  <li><strong>Model quantization (INT8/FP16):</strong> All models are quantized from FP32 training precision to INT8 inference using TensorRT. This provides a 4x throughput increase with less than 1% accuracy loss for detection models. Quantization-aware training (QAT) is used to minimize accuracy degradation by simulating quantization noise during training.</li>
                  <li><strong>Model pruning:</strong> Structured pruning removes entire convolutional filters that contribute least to model accuracy. A well-pruned model achieves 1.5-2x speedup with less than 0.5% accuracy loss. We prune the camera backbone from ResNet-50 (25M parameters) to a pruned variant with 15M parameters.</li>
                  <li><strong>Dynamic compute allocation:</strong> Not all frames are equally complex. Highway driving with no nearby objects requires less compute than a busy intersection. A lightweight "scene complexity estimator" (running in 1ms) predicts scene difficulty and adjusts the pipeline: simple scenes skip the secondary BEVFormer pass, saving 30ms of GPU time for complex scenarios.</li>
                  <li><strong>Pipeline parallelism:</strong> While frame N's detection heads run on the GPU, frame N+1's preprocessing runs on the DLA (Deep Learning Accelerator) and frame N+1's camera backbone begins on a second GPU partition. The Orin SoC supports up to 3 concurrent DNN contexts, enabling true pipeline parallelism.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Fleet-Wide Infrastructure Scaling
                </h3>
                <ul className="inline-list">
                  <li><strong>Training compute:</strong> Model training scales horizontally on cloud GPU clusters. Distributed training on 64-256 A100 GPUs using <TechTooltip techId="pytorch">PyTorch</TechTooltip> DDP (Distributed Data Parallel) reduces training time from weeks to hours. A single training run for the primary detection model costs approximately $50,000-100,000 in cloud compute.</li>
                  <li><strong>Data pipeline scaling:</strong> The auto-labeling pipeline processes 500+ TB of new data weekly using <TechTooltip techId="spark">Apache Spark</TechTooltip> for distributed preprocessing and custom GPU workers for model inference. The pipeline is elastic, scaling up on weekends when more driving data arrives.</li>
                  <li><strong>Simulation scaling:</strong> Scenario testing scales to 10,000+ parallel simulation instances on <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>. Each model update must pass 50,000+ scenarios before deployment. Running these sequentially would take 4,000+ hours; parallelized, it completes in 2 hours on a 500-GPU cluster.</li>
                  <li><strong>OTA deployment scaling:</strong> Model updates are deployed fleet-wide in staged rollouts. 1% of vehicles receive the update first (canary fleet). Metrics are monitored for 48 hours. If no regressions are detected, the update rolls out to 10%, then 50%, then 100% over the following week. This staged approach limits the blast radius of any model regression.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Hardware Generation Scaling</strong>
                    <br />
                    The most impactful "scaling" comes from hardware generation upgrades. NVIDIA Orin (275 TOPS, 2022)
                    to Thor (2000 TOPS, 2025) represents a 7x compute increase at similar power. This enables either
                    running the same models 7x faster (reducing latency from 90ms to ~15ms) or running much larger,
                    more accurate models within the same latency budget. The architecture must be designed to
                    exploit hardware improvements without redesigning the pipeline — which is why the modular,
                    pipelined architecture with swappable backbones is essential.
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
                  Every system has bottlenecks. The difference between a prototype and a production AV is whether
                  you identify bottlenecks proactively and build mitigations into the architecture from the start.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Impact</th>
                        <th>Root Cause</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Camera Backbone Latency</td>
                        <td style={{ color: '#ef4444' }}>25ms per frame (largest single stage)</td>
                        <td>6 cameras x ResNet-50 backbone, even with INT8 quantization, dominate the compute budget</td>
                        <td>Use shared backbone trunk with lightweight per-camera heads. Process 6 cameras as a batched inference (NVIDIA TensorRT batching optimizes shared weights). Reduce backbone to EfficientNet-B3 for 40% speedup with 2% accuracy trade-off.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LiDAR Point Cloud Size</td>
                        <td style={{ color: '#f59e0b' }}>1.5M points per frame across 5 LiDARs</td>
                        <td>128-beam LiDAR generates 300K points per scan. Processing all points is O(N) for voxelization.</td>
                        <td>Voxelize before neural network: collapse nearby points into voxels (10cm resolution), reducing 1.5M points to ~40K voxels. PointPillars processes voxels, not raw points, achieving 8ms latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Bandwidth</td>
                        <td style={{ color: '#ef4444' }}>BEV feature maps consume 200MB+ of GPU memory bandwidth per frame</td>
                        <td>A 200x200 BEV grid with 256 channels at FP16 = 20MB. Multiple stages read/write this grid, totaling 200MB+ of memory traffic.</td>
                        <td>Use on-chip SRAM tiling: process BEV grid in tiles that fit in GPU L2 cache (6MB on Orin). Reduces DRAM traffic by 5x. Use FP16 instead of FP32 for all intermediate activations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sensor Data Bus Bandwidth</td>
                        <td style={{ color: '#f59e0b' }}>4+ GB/s of sensor data must reach the compute SoC</td>
                        <td>6 GMSL2 camera links at ~4 Gbps each + LiDAR Ethernet = 30+ Gbps total</td>
                        <td>NVIDIA Orin has 16 GMSL2 camera inputs and 10GbE for LiDAR, designed for this exact use case. Data flows directly to GPU memory via DMA, bypassing CPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thermal Throttling</td>
                        <td style={{ color: '#ef4444' }}>GPU clock speed reduces under sustained load in hot environments</td>
                        <td>At 85C ambient (parked in sun), the Orin junction temperature can exceed 105C, triggering thermal throttling that reduces performance by 20-30%.</td>
                        <td>Liquid cooling loop maintains SoC temperature below 80C. Dynamic compute allocation reduces workload in extreme heat. Thermal margin is designed into the latency budget (90ms target vs 100ms requirement = 10ms thermal margin).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Long-Tail Rare Objects</td>
                        <td style={{ color: '#f59e0b' }}>Model fails on objects never seen during training</td>
                        <td>A wheelchair, a horse, a overturned shopping cart — long-tail objects appear rarely in training data</td>
                        <td>General "obstacle" detection class that catches any non-ground 3D object, regardless of classification. Synthetic data generation for rare object classes. Active learning: uncertain detections are flagged for human labeling and added to the training set.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Graceful Degradation Strategy
                </h3>
                <p>
                  When the perception system is degraded (sensor failure, compute overload, adverse weather),
                  the system does not fail catastrophically. Instead, it transitions through operating modes:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Full Capability: All sensors, all models, 10 Hz (Normal)',
                      desc: 'Complete multi-sensor fusion with all 17 sensors operational. Full detection range (200m+), all object classes, multi-modal trajectory prediction. This is the nominal operating mode for 99.5% of driving time.',
                    },
                    {
                      title: 'Reduced Capability: Partial sensor loss, 10 Hz',
                      desc: 'One or more sensors failed but sufficient redundancy exists. Detection range reduced 10-20%, classification accuracy slightly degraded. Speed limit automatically reduced to 80% of posted limit. Driver (or remote operator) notified of degraded mode.',
                    },
                    {
                      title: 'Minimal Capability: Major sensor loss, 5 Hz',
                      desc: 'Multiple sensors failed. Camera-only or LiDAR-only operation. Perception update rate may drop to 5 Hz. Speed reduced to 30 km/h maximum. Vehicle actively seeks a safe stopping location (pull-over zone, parking lot). Duration: minutes.',
                    },
                    {
                      title: 'Emergency Stop: Perception failure',
                      desc: 'Perception pipeline has not produced valid output for 200ms (two consecutive missed frames). Vehicle activates hazard lights, applies graduated braking to a safe stop in the current lane. Duration: 5-15 seconds. No perception intelligence used — purely kinematic deceleration.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: i === 0 ? 'linear-gradient(135deg, #10b981, #059669)' :
                            i === 3 ? 'linear-gradient(135deg, #ef4444, #dc2626)' :
                            'linear-gradient(135deg, #f59e0b, #d97706)',
                        }}>
                          {i + 1}
                        </div>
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
                    <strong>Why Graduated Degradation Instead of Binary Fail/Safe</strong>
                    <br />
                    A binary system that either works perfectly or stops completely is not safe on a highway. At
                    120 km/h, an emergency stop generates 10+ m/s^2 of deceleration — dangerous for following
                    vehicles and passengers. Graduated degradation keeps the vehicle moving safely at reduced
                    capability, giving it time to reach a proper stopping location. Waymo's vehicles can drive
                    for minutes in degraded mode to reach a safe pullover spot, which is far safer than slamming
                    the brakes on a highway.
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
                  Trade-offs & Decisions
                </h2>
                <p>
                  System design is fundamentally about trade-offs. In AV perception, the trade-offs are often
                  between safety, performance, cost, and development velocity. Here are the key
                  decisions in this design and the reasoning behind each.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Option A</th>
                        <th>Option B</th>
                        <th>Our Choice & Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LiDAR vs Camera-Only</td>
                        <td>Camera-only (Tesla approach): cheaper per vehicle, unlimited scale via vision fleet</td>
                        <td>Multi-sensor with LiDAR (Waymo approach): 3D ground truth, better in darkness/adverse weather</td>
                        <td style={{ color: '#10b981' }}><strong>Multi-sensor with LiDAR.</strong> For L4 autonomy where the vehicle has no human backup, the additional safety margin from LiDAR's precise 3D measurements justifies the $5-10K per-vehicle cost premium. Camera-only may work for L2 (driver-assisted) where a human provides redundancy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BEV Fusion vs Per-Sensor Detection</td>
                        <td>Per-sensor detection then late fusion: simpler, modular, each detector is independently testable</td>
                        <td>BEV fusion with shared representation: cross-modal reasoning, higher accuracy, more complex</td>
                        <td style={{ color: '#10b981' }}><strong>BEV fusion.</strong> The 4-5% mAP improvement from cross-modal feature sharing translates directly to fewer missed detections. At 0.01% false negative requirement, every fraction of a percent matters. The compute cost is acceptable within the Orin power budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>End-to-End Learning vs Modular Pipeline</td>
                        <td>End-to-end: single model from sensors to driving commands. Simpler training, no error accumulation between stages.</td>
                        <td>Modular pipeline: separate detection, tracking, prediction modules. Interpretable, debuggable, independently improvable.</td>
                        <td style={{ color: '#10b981' }}><strong>Modular pipeline.</strong> Safety certification requires interpretable intermediate representations. Regulators need to audit perception outputs, not just driving commands. A modular pipeline allows pinpointing failures to specific stages. End-to-end is promising for research but not yet certifiable for L4 deployment.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HD Maps vs Map-Free</td>
                        <td>Map-free: works anywhere without pre-mapping, no map maintenance burden, scales to new cities instantly</td>
                        <td>HD maps: strong prior knowledge, better localization, enables predictive perception (know where to look)</td>
                        <td style={{ color: '#10b981' }}><strong>HD maps with map-free fallback.</strong> HD maps improve perception accuracy by 10-15% through attention priors and lane association. The maintenance cost (mapping trucks + cloud processing) is justified for the safety improvement. But the system must function without maps for robustness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single High-Accuracy Model vs Multi-Model</td>
                        <td>One large model at 10 Hz: simpler pipeline, no model orchestration complexity</td>
                        <td>Multiple specialized models at different rates: CenterPoint at 10 Hz + BEVFormer at 5 Hz + DETR3D as fallback</td>
                        <td style={{ color: '#10b981' }}><strong>Multi-model.</strong> The single model approach cannot fit both speed and accuracy within the compute budget. CenterPoint at 10 Hz handles the latency requirement; BEVFormer at 5 Hz provides accuracy for planning; DETR3D provides sensor-failure resilience. Orchestration complexity is manageable with proper scheduling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT8 vs FP16 Quantization</td>
                        <td>FP16: minimal accuracy loss (&lt;0.1%), 2x speedup over FP32</td>
                        <td>INT8: slightly more accuracy loss (&lt;1%), 4x speedup over FP32</td>
                        <td style={{ color: '#10b981' }}><strong>INT8 with QAT.</strong> The 4x speedup is necessary to fit all models within the compute budget. Quantization-aware training recovers most of the accuracy loss. The residual &lt;1% mAP loss is acceptable given the safety margins from multi-sensor fusion and temporal confirmation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Wisdom</strong>
                    <br />
                    When discussing trade-offs in an interview, always state the trade-off clearly, acknowledge
                    the merit of the option you did not choose, and explain why your specific constraints
                    (L4 autonomy, safety-critical, edge compute) tipped the decision. There is no universally
                    correct answer — Tesla's camera-only approach is right for their L2 product at millions of
                    vehicles; Waymo's LiDAR approach is right for their L4 product at hundreds of vehicles. The
                    key is matching the architecture to the constraints.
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
                <p>
                  These references provide deeper dives into specific aspects of autonomous vehicle perception.
                  Each represents foundational work or production-proven approaches in the field.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Resource</th>
                        <th>Organization</th>
                        <th>Key Takeaway</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PointPillars: Fast Encoders for Object Detection from Point Clouds</td>
                        <td>nuTonomy (CVPR 2019)</td>
                        <td>Established the pillar-based LiDAR encoding that enables real-time 3D detection. Converts unstructured point clouds into a structured pseudo-image for efficient CNN processing. Foundational for all modern LiDAR detectors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Center-based 3D Object Detection and Tracking (CenterPoint)</td>
                        <td>UT Austin / Waymo (CVPR 2021)</td>
                        <td>Anchor-free 3D detection that predicts object centers on a BEV heatmap. Simpler and faster than anchor-based methods with equal or better accuracy. Integrated tracking via velocity prediction. The go-to detector for AV perception pipelines.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BEVFormer: Learning Bird's Eye View Representation from Multi-Camera Images</td>
                        <td>Shanghai AI Lab (ECCV 2022)</td>
                        <td>Demonstrated that transformers can learn to project camera features into BEV space using spatial cross-attention. Enabled camera-based perception to approach LiDAR accuracy for the first time. Core architecture behind camera BEV fusion.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lift, Splat, Shoot: Encoding Images from Arbitrary Camera Rigs</td>
                        <td>NVIDIA (ECCV 2020)</td>
                        <td>The foundational camera-to-BEV projection method. Predicts depth distribution per pixel and "lifts" 2D features into 3D, then "splats" them onto a BEV grid. Computationally efficient and geometrically principled.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MultiPath++: Efficient Information Fusion for Behavior Prediction</td>
                        <td>Waymo Research (2022)</td>
                        <td>State-of-the-art trajectory prediction model that uses scene context encoding and mixture-of-Gaussians output. Produces multi-modal trajectory forecasts with calibrated probabilities. Deployed in Waymo's production fleet.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Waymo Open Dataset and Challenges</td>
                        <td>Waymo</td>
                        <td>The largest publicly available AV dataset with 3D LiDAR labels, camera images, and trajectory annotations. The benchmark against which all AV perception models are evaluated. Essential for comparing detection accuracy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tesla AI Day 2022: Occupancy Networks</td>
                        <td>Tesla</td>
                        <td>Demonstrated camera-only volumetric occupancy prediction — representing the world as a 3D voxel grid of occupied vs. free space. Eliminates the need for explicit object detection for free-space reasoning. Influential for camera-only AV architectures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NVIDIA DRIVE Orin Technical Reference Manual</td>
                        <td>NVIDIA</td>
                        <td>Hardware reference for the dominant AV compute platform. Covers GPU architecture, DLA capabilities, memory hierarchy, and TensorRT optimization strategies. Essential for understanding edge compute constraints in AV perception.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Preparation</strong>
                    <br />
                    If you are preparing for a system design interview on AV perception, prioritize reading the
                    CenterPoint paper (detection architecture), BEVFormer paper (camera BEV fusion), and the
                    MultiPath++ paper (trajectory prediction). Together, they cover the three core stages of the
                    perception pipeline. Supplement with the NVIDIA DRIVE Orin documentation to understand edge
                    compute constraints. The key themes interviewers expect: multi-sensor fusion is necessary for
                    safety, BEV is the standard representation, modular pipelines enable certification, and latency
                    budgets dictate every architectural choice.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

        </main>
      </div>
    </div>
  );
}

export default AutonomousVehiclePerception;
