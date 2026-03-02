import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { technologies } from '../data/technologies';

function TechTooltip({ techId, children }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const tech = technologies[techId];

  if (!tech) {
    return <span>{children}</span>;
  }

  return (
    <span
      className="tech-link"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      style={{ position: 'relative', display: 'inline' }}
    >
      {children}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            className="tech-tooltip"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="tech-tooltip__title">{tech.name}</div>
            <div className="tech-tooltip__desc">{tech.brief}</div>
            <Link
              to={`/tech/${techId}`}
              className="tech-tooltip__link"
              onClick={(e) => e.stopPropagation()}
            >
              Learn more →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

export default TechTooltip;
