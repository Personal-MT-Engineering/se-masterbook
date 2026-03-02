import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const features = [
  {
    icon: '🏗️',
    title: 'System Design',
    description: 'Master large-scale distributed system design with real-world examples from top tech companies.',
  },
  {
    icon: '🧮',
    title: 'Data Structures & Algorithms',
    description: 'Deep dive into fundamental DSA concepts with step-by-step solutions and complexity analysis.',
  },
  {
    icon: '🧠',
    title: 'Behavioral',
    description: 'Prepare for behavioral interviews with structured frameworks like STAR and real scenario examples.',
  },
  {
    icon: '☁️',
    title: 'Cloud & Infrastructure',
    description: 'Understand cloud services, infrastructure design, and DevOps principles for modern engineering.',
  },
  {
    icon: '🗄️',
    title: 'Database Design',
    description: 'Learn SQL vs NoSQL, schema design, indexing strategies, and database scaling techniques.',
  },
  {
    icon: '🔌',
    title: 'API Design',
    description: 'RESTful APIs, GraphQL, gRPC, and API design best practices for scalable services.',
  },
];

const stats = [
  { number: '50+', label: 'Problems' },
  { number: '200+', label: 'Concepts' },
  { number: '15+', label: 'Categories' },
  { number: '100%', label: 'Free' },
];

function Home() {
  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero__badge">Software Engineering Interview Prep</div>
        </motion.div>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          The Ultimate<br /><span>SE Masterbook</span>
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          A comprehensive, interactive guide to mastering software engineering interviews.
          From system design to algorithms, everything you need in one place.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link to="/problems" className="btn btn--primary">
            Explore Problems
          </Link>
          <Link to="/problems/instagram-system-design" className="btn btn--secondary">
            Start with Instagram Design
          </Link>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="container">
        <motion.div
          className="stats-row"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {stats.map((stat, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-card__number">{stat.number}</div>
              <div className="stat-card__label">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features / Activities */}
      <section className="section container">
        <AnimatedSection>
          <div className="section__header">
            <div className="section__label">What You'll Master</div>
            <h2 className="section__title">Comprehensive Interview Preparation</h2>
            <p className="section__subtitle">
              Each topic includes detailed explanations, diagrams, code examples, and real interview scenarios.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid--3">
          {features.map((feature, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="card">
                <div className="card__icon">{feature.icon}</div>
                <h3 className="card__title">{feature.title}</h3>
                <p className="card__desc">{feature.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="section container">
        <AnimatedSection>
          <div className="section__header">
            <div className="section__label">How It Works</div>
            <h2 className="section__title">Learn, Practice, Master</h2>
            <p className="section__subtitle">
              Follow our structured approach to ace your software engineering interviews.
            </p>
          </div>
        </AnimatedSection>

        <div className="container--narrow" style={{ margin: '0 auto' }}>
          <div className="step-flow">
            {[
              {
                title: 'Browse Problems by Topic',
                desc: 'Find problems organized by category and difficulty. Use tags to filter exactly what you need to study.',
              },
              {
                title: 'Study the Deep Dive',
                desc: 'Each problem includes a complete walkthrough with requirements, architecture diagrams, database schemas, API designs, and scaling strategies.',
              },
              {
                title: 'Explore Referenced Technologies',
                desc: 'Every technology mentioned (like AWS S3, Kafka, Redis) includes inline explanations and detailed reference pages.',
              },
              {
                title: 'Master the Patterns',
                desc: 'Recognize recurring patterns across problems. The same concepts (caching, sharding, load balancing) appear in many system design questions.',
              },
            ].map((step, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="step-flow__item">
                  <div className="step-flow__marker">
                    <div className="step-flow__number">{i + 1}</div>
                    <div className="step-flow__line" />
                  </div>
                  <div className="step-flow__content">
                    <div className="step-flow__title">{step.title}</div>
                    <div className="step-flow__desc">{step.desc}</div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section container" style={{ textAlign: 'center' }}>
        <AnimatedSection>
          <h2 className="section__title" style={{ marginBottom: 16 }}>Ready to Start?</h2>
          <p className="section__subtitle" style={{ marginBottom: 32 }}>
            Jump into your first problem and begin mastering system design.
          </p>
          <Link to="/problems" className="btn btn--primary">
            View All Problems
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}

export default Home;
