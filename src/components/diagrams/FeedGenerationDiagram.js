import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function FeedGenerationDiagram() {
  const [mode, setMode] = useState('push'); // 'push' or 'pull'
  const [animStep, setAnimStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimStep((prev) => (prev + 1) % 5);
    }, 2000);
    return () => clearInterval(timer);
  }, [mode]);

  const pushSteps = [
    'User A creates a new post',
    'Post published to Kafka event bus',
    'Feed Service reads event',
    'Writes to each follower\'s feed cache (fan-out)',
    'Followers see update instantly in their feed',
  ];

  const pullSteps = [
    'User B opens their feed',
    'Feed Service receives request',
    'Queries followee list from DB',
    'Fetches latest posts from each followee',
    'Merges, ranks, and returns feed',
  ];

  const steps = mode === 'push' ? pushSteps : pullSteps;

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Feed Generation Strategy</div>

      {/* Mode Toggle */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
        <button
          onClick={() => { setMode('push'); setAnimStep(0); }}
          style={{
            padding: '8px 20px',
            fontSize: '0.82rem',
            fontWeight: 600,
            fontFamily: 'inherit',
            borderRadius: 8,
            border: `1px solid ${mode === 'push' ? '#3b82f6' : '#334155'}`,
            background: mode === 'push' ? 'rgba(59,130,246,0.15)' : '#1e293b',
            color: mode === 'push' ? '#60a5fa' : '#94a3b8',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          Fan-out on Write (Push)
        </button>
        <button
          onClick={() => { setMode('pull'); setAnimStep(0); }}
          style={{
            padding: '8px 20px',
            fontSize: '0.82rem',
            fontWeight: 600,
            fontFamily: 'inherit',
            borderRadius: 8,
            border: `1px solid ${mode === 'pull' ? '#8b5cf6' : '#334155'}`,
            background: mode === 'pull' ? 'rgba(139,92,246,0.15)' : '#1e293b',
            color: mode === 'pull' ? '#a78bfa' : '#94a3b8',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          Fan-out on Read (Pull)
        </button>
      </div>

      {/* Animated Steps */}
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        {steps.map((step, i) => (
          <motion.div
            key={`${mode}-${i}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '12px 16px',
              marginBottom: 8,
              borderRadius: 10,
              background: i <= animStep
                ? mode === 'push'
                  ? 'rgba(59,130,246,0.08)'
                  : 'rgba(139,92,246,0.08)'
                : 'transparent',
              border: `1px solid ${
                i <= animStep
                  ? mode === 'push'
                    ? 'rgba(59,130,246,0.2)'
                    : 'rgba(139,92,246,0.2)'
                  : 'transparent'
              }`,
              transition: 'all 0.4s ease',
            }}
          >
            <motion.div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.8rem',
                fontWeight: 700,
                flexShrink: 0,
                background:
                  i <= animStep
                    ? mode === 'push'
                      ? '#3b82f6'
                      : '#8b5cf6'
                    : '#334155',
                color: i <= animStep ? 'white' : '#64748b',
                transition: 'all 0.4s ease',
              }}
              animate={i === animStep ? { scale: [1, 1.15, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              {i + 1}
            </motion.div>
            <span
              style={{
                fontSize: '0.88rem',
                color: i <= animStep ? '#f1f5f9' : '#64748b',
                fontWeight: i === animStep ? 600 : 400,
                transition: 'all 0.4s ease',
              }}
            >
              {step}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Comparison Table */}
      <div style={{ marginTop: 28 }}>
        <table className="table" style={{ fontSize: '0.82rem' }}>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Push (Fan-out on Write)</th>
              <th>Pull (Fan-out on Read)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Speed</td>
              <td>Slower (writes to all followers)</td>
              <td>Fast (single write)</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read Speed</td>
              <td>Very fast (pre-computed)</td>
              <td>Slower (computed on demand)</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
              <td>Users with fewer followers</td>
              <td>Celebrity accounts (millions of followers)</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage</td>
              <td>More (duplicate data)</td>
              <td>Less (compute on read)</td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Freshness</td>
              <td>Eventual (async fan-out)</td>
              <td>Real-time (on request)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FeedGenerationDiagram;
