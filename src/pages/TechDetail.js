import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import { technologies } from '../data/technologies';

function TechDetail() {
  const { techId } = useParams();
  const tech = technologies[techId];

  if (!tech) {
    return (
      <div className="page">
        <div className="container" style={{ textAlign: 'center', paddingTop: 80 }}>
          <h1 style={{ fontSize: '2rem', marginBottom: 16 }}>Technology Not Found</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
            The technology page you're looking for doesn't exist.
          </p>
          <Link to="/problems" className="btn btn--primary">Back to Problems</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="tech-detail">
          {/* Breadcrumb */}
          <motion.div
            className="tech-detail__breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/problems">Problems</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>{tech.name}</span>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: 40 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
              <span style={{ fontSize: '2.5rem' }}>{tech.icon}</span>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 4 }}>
                  {tech.category}
                </div>
                <h1 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-1px' }}>
                  {tech.name}
                </h1>
              </div>
            </div>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 700 }}>
              {tech.brief}
            </p>
          </motion.div>

          {/* Description */}
          <AnimatedSection>
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">📖</span>
                What is {tech.name.split('(')[0].trim()}?
              </h2>
              {tech.description.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </AnimatedSection>

          {/* Key Features */}
          <AnimatedSection>
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">✨</span>
                Key Features
              </h2>
              <div className="grid grid--2">
                {tech.keyFeatures.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      padding: '12px 16px',
                      background: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <span style={{ color: 'var(--accent-success)', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0, marginTop: 1 }}>
                      ✓
                    </span>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* How It Works */}
          <AnimatedSection>
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">⚙️</span>
                How It Works
              </h2>
              {tech.howItWorks.split('\n\n').map((para, i) => (
                <p key={i} style={{ whiteSpace: 'pre-line' }}>{para}</p>
              ))}
            </div>
          </AnimatedSection>

          {/* Storage Classes (for S3) */}
          {tech.storageClasses && (
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Storage Classes
                </h2>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Class</th>
                        <th>Description</th>
                        <th>Durability</th>
                        <th>Availability</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tech.storageClasses.map((sc, i) => (
                        <tr key={i}>
                          <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{sc.name}</td>
                          <td>{sc.description}</td>
                          <td><code>{sc.durability}</code></td>
                          <td><code>{sc.availability}</code></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Providers (for CDN) */}
          {tech.popularProviders && (
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏢</span>
                  Popular Providers
                </h2>
                <div className="grid grid--2">
                  {tech.popularProviders.map((provider, i) => (
                    <div key={i} className="card" style={{ padding: 20 }}>
                      <h3 className="card__title" style={{ fontSize: '1rem' }}>{provider.name}</h3>
                      <p className="card__desc">{provider.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Algorithms (for Load Balancer) */}
          {tech.algorithms && (
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧮</span>
                  Algorithms
                </h2>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tech.algorithms.map((alg, i) => (
                        <tr key={i}>
                          <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{alg.name}</td>
                          <td>{alg.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Strategies (for Sharding) */}
          {tech.strategies && (
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗺️</span>
                  Strategies
                </h2>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tech.strategies.map((s, i) => (
                        <tr key={i}>
                          <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{s.name}</td>
                          <td style={{ color: 'var(--accent-success)' }}>{s.pros}</td>
                          <td style={{ color: 'var(--accent-warning)' }}>{s.cons}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Use Cases */}
          <AnimatedSection>
            <div className="content-section">
              <h2 className="content-section__title">
                <span className="content-section__title-icon">🎯</span>
                Common Use Cases
              </h2>
              <ul className="inline-list">
                {tech.useCases.map((useCase, i) => (
                  <li key={i}>{useCase}</li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Pricing */}
          {tech.pricing && (
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Pricing
                </h2>
                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">{tech.pricing}</div>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Competitors / Alternatives */}
          {tech.competitors && (
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Alternatives & Competitors
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {tech.competitors.map((comp, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '8px 16px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.85rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Back to Problem */}
          <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
            <Link to="/problems/instagram-system-design" className="btn btn--secondary">
              ← Back to Instagram System Design
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TechDetail;
