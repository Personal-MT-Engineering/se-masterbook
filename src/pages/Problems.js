import React, { useState, useMemo, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import { problems, tagInfo } from '../data/problems';

// ─── Extract unique values for filters ───
const allCategories = [...new Set(problems.map((p) => p.category))].sort();
const allDifficulties = ['easy', 'medium', 'hard'];
const allCompanies = [...new Set(problems.flatMap((p) => p.companies || []))].sort();

const sortOptions = [
  { value: 'number-asc', label: '# Ascending' },
  { value: 'number-desc', label: '# Descending' },
  { value: 'title-asc', label: 'Title A→Z' },
  { value: 'title-desc', label: 'Title Z→A' },
  { value: 'difficulty-asc', label: 'Easy → Hard' },
  { value: 'difficulty-desc', label: 'Hard → Easy' },
  { value: 'readtime-asc', label: 'Shortest Read' },
  { value: 'readtime-desc', label: 'Longest Read' },
];

const difficultyOrder = { easy: 1, medium: 2, hard: 3 };

function parseReadTime(rt) {
  if (!rt) return 0;
  const match = rt.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

// ─── Dropdown Filter Component ───
function FilterDropdown({ label, icon, options, selected, onToggle, renderOption, multiple = true }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="filter-dropdown" style={{ position: 'relative' }}>
      <button
        className={`filter-dropdown__trigger ${selected.length > 0 ? 'filter-dropdown__trigger--active' : ''}`}
        onClick={() => setOpen(!open)}
      >
        <span className="filter-dropdown__icon">{icon}</span>
        <span>{label}</span>
        {selected.length > 0 && (
          <span className="filter-dropdown__badge">{selected.length}</span>
        )}
        <span className="filter-dropdown__chevron">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <>
          <div className="filter-dropdown__backdrop" onClick={() => setOpen(false)} />
          <div className="filter-dropdown__menu">
            {selected.length > 0 && (
              <button
                className="filter-dropdown__clear"
                onClick={() => {
                  selected.forEach((s) => onToggle(s));
                }}
              >
                Clear all
              </button>
            )}
            {options.map((opt) => {
              const value = typeof opt === 'string' ? opt : opt.value;
              const isSelected = selected.includes(value);
              return (
                <button
                  key={value}
                  className={`filter-dropdown__item ${isSelected ? 'filter-dropdown__item--active' : ''}`}
                  onClick={() => {
                    onToggle(value);
                    if (!multiple) setOpen(false);
                  }}
                >
                  {multiple && (
                    <span className="filter-dropdown__check">{isSelected ? '✓' : ''}</span>
                  )}
                  {renderOption ? renderOption(opt, isSelected) : (typeof opt === 'string' ? opt : opt.label)}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function Problems() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial state from URL params for deep linking
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [activeTags, setActiveTags] = useState(() => {
    const tags = searchParams.get('tags');
    return tags ? tags.split(',') : [];
  });
  const [activeCategories, setActiveCategories] = useState(() => {
    const cats = searchParams.get('category');
    return cats ? cats.split(',') : [];
  });
  const [activeDifficulties, setActiveDifficulties] = useState(() => {
    const diffs = searchParams.get('difficulty');
    return diffs ? diffs.split(',') : [];
  });
  const [activeCompanies, setActiveCompanies] = useState(() => {
    const comps = searchParams.get('company');
    return comps ? comps.split(',') : [];
  });
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'number-asc');
  const [showFilters, setShowFilters] = useState(false);

  const allTags = useMemo(() => {
    const tagSet = new Set();
    problems.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet);
  }, []);

  const toggleTag = useCallback((tag) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  const toggleCategory = useCallback((cat) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }, []);

  const toggleDifficulty = useCallback((diff) => {
    setActiveDifficulties((prev) =>
      prev.includes(diff) ? prev.filter((d) => d !== diff) : [...prev, diff]
    );
  }, []);

  const toggleCompany = useCallback((comp) => {
    setActiveCompanies((prev) =>
      prev.includes(comp) ? prev.filter((c) => c !== comp) : [...prev, comp]
    );
  }, []);

  const clearAllFilters = useCallback(() => {
    setSearchQuery('');
    setActiveTags([]);
    setActiveCategories([]);
    setActiveDifficulties([]);
    setActiveCompanies([]);
    setSortBy('number-asc');
  }, []);

  const activeFilterCount = activeTags.length + activeCategories.length + activeDifficulties.length + activeCompanies.length;

  const filteredProblems = useMemo(() => {
    let results = problems.filter((problem) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        searchQuery === '' ||
        problem.title.toLowerCase().includes(q) ||
        problem.description.toLowerCase().includes(q) ||
        (problem.companies || []).some((c) => c.toLowerCase().includes(q)) ||
        problem.category.toLowerCase().includes(q);

      const matchesTags =
        activeTags.length === 0 ||
        activeTags.every((tag) => problem.tags.includes(tag));

      const matchesCategory =
        activeCategories.length === 0 ||
        activeCategories.includes(problem.category);

      const matchesDifficulty =
        activeDifficulties.length === 0 ||
        activeDifficulties.includes(problem.difficulty);

      const matchesCompany =
        activeCompanies.length === 0 ||
        (problem.companies || []).some((c) => activeCompanies.includes(c));

      return matchesSearch && matchesTags && matchesCategory && matchesDifficulty && matchesCompany;
    });

    // Sort
    const [field, direction] = sortBy.split('-');
    results.sort((a, b) => {
      let cmp = 0;
      switch (field) {
        case 'number':
          cmp = a.number - b.number;
          break;
        case 'title':
          cmp = a.title.localeCompare(b.title);
          break;
        case 'difficulty':
          cmp = (difficultyOrder[a.difficulty] || 0) - (difficultyOrder[b.difficulty] || 0);
          break;
        case 'readtime':
          cmp = parseReadTime(a.readTime) - parseReadTime(b.readTime);
          break;
        default:
          cmp = a.number - b.number;
      }
      return direction === 'desc' ? -cmp : cmp;
    });

    return results;
  }, [searchQuery, activeTags, activeCategories, activeDifficulties, activeCompanies, sortBy]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = {};
    problems.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <AnimatedSection>
          <div className="section__header" style={{ marginBottom: 32 }}>
            <div className="section__label">Problem Library</div>
            <h1 className="section__title">Problems</h1>
            <p className="section__subtitle">
              Browse system design problems with complete solutions, diagrams, and explanations.
            </p>
          </div>
        </AnimatedSection>

        {/* Search */}
        <AnimatedSection delay={0.1}>
          <div className="search-bar" style={{ maxWidth: 600 }}>
            <span className="search-bar__icon">🔍</span>
            <input
              type="text"
              className="search-bar__input"
              placeholder="Search problems by name, keyword, category, or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                className="search-bar__clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </AnimatedSection>

        {/* Filter Bar */}
        <AnimatedSection delay={0.15}>
          <div className="filter-bar">
            <div className="filter-bar__left">
              {/* Category Filter */}
              <FilterDropdown
                label="Category"
                icon="📂"
                options={allCategories}
                selected={activeCategories}
                onToggle={toggleCategory}
                renderOption={(cat) => (
                  <span style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <span>{cat}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{categoryCounts[cat] || 0}</span>
                  </span>
                )}
              />

              {/* Difficulty Filter */}
              <FilterDropdown
                label="Difficulty"
                icon="📊"
                options={allDifficulties}
                selected={activeDifficulties}
                onToggle={toggleDifficulty}
                renderOption={(diff) => (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      className={`filter-difficulty-dot filter-difficulty-dot--${diff}`}
                    />
                    <span style={{ textTransform: 'capitalize' }}>{diff}</span>
                  </span>
                )}
              />

              {/* Company Filter */}
              <FilterDropdown
                label="Company"
                icon="🏢"
                options={allCompanies}
                selected={activeCompanies}
                onToggle={toggleCompany}
              />

              {/* Toggle Tag Filters */}
              <button
                className={`filter-dropdown__trigger ${activeTags.length > 0 ? 'filter-dropdown__trigger--active' : ''}`}
                onClick={() => setShowFilters(!showFilters)}
              >
                <span className="filter-dropdown__icon">🏷️</span>
                <span>Tags</span>
                {activeTags.length > 0 && (
                  <span className="filter-dropdown__badge">{activeTags.length}</span>
                )}
                <span className="filter-dropdown__chevron">{showFilters ? '▲' : '▼'}</span>
              </button>
            </div>

            <div className="filter-bar__right">
              {/* Sort */}
              <div className="sort-select">
                <span className="sort-select__icon">↕️</span>
                <select
                  className="sort-select__input"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Clear All */}
              {activeFilterCount > 0 && (
                <button className="filter-clear-all" onClick={clearAllFilters}>
                  Clear all ({activeFilterCount})
                </button>
              )}
            </div>
          </div>
        </AnimatedSection>

        {/* Tags Filter (collapsible) */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: 'hidden' }}
            >
              <AnimatedSection delay={0}>
                <div style={{ textAlign: 'center', marginBottom: 24, paddingTop: 8 }}>
                  <div className="tags-container" style={{ justifyContent: 'center' }}>
                    {allTags.map((tag) => {
                      const info = tagInfo[tag];
                      return (
                        <button
                          key={tag}
                          className={`tag tag--${tag} ${activeTags.includes(tag) ? 'tag--active' : ''}`}
                          onClick={() => toggleTag(tag)}
                          style={{
                            background: activeTags.includes(tag)
                              ? `${info?.color || '#3b82f6'}22`
                              : undefined,
                          }}
                        >
                          {info?.label || tag}
                        </button>
                      );
                    })}
                    {activeTags.length > 0 && (
                      <button
                        className="tag"
                        style={{
                          color: 'var(--text-muted)',
                          borderColor: 'var(--border-color)',
                          background: 'transparent',
                        }}
                        onClick={() => setActiveTags([])}
                      >
                        Clear tags
                      </button>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Filter Pills */}
        {activeFilterCount > 0 && (
          <div className="active-filters">
            {activeCategories.map((cat) => (
              <span key={`cat-${cat}`} className="active-filter-pill">
                📂 {cat}
                <button onClick={() => toggleCategory(cat)}>✕</button>
              </span>
            ))}
            {activeDifficulties.map((diff) => (
              <span key={`diff-${diff}`} className="active-filter-pill">
                📊 <span style={{ textTransform: 'capitalize' }}>{diff}</span>
                <button onClick={() => toggleDifficulty(diff)}>✕</button>
              </span>
            ))}
            {activeCompanies.map((comp) => (
              <span key={`comp-${comp}`} className="active-filter-pill">
                🏢 {comp}
                <button onClick={() => toggleCompany(comp)}>✕</button>
              </span>
            ))}
            {activeTags.map((tag) => (
              <span key={`tag-${tag}`} className="active-filter-pill">
                🏷️ {tagInfo[tag]?.label || tag}
                <button onClick={() => toggleTag(tag)}>✕</button>
              </span>
            ))}
          </div>
        )}

        {/* Results Count */}
        <div
          style={{
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            marginBottom: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>
            {filteredProblems.length} problem{filteredProblems.length !== 1 ? 's' : ''} found
            {activeFilterCount > 0 && ` (filtered from ${problems.length})`}
          </span>
        </div>

        {/* Problem Cards */}
        <AnimatePresence mode="popLayout">
          {filteredProblems.map((problem) => (
            <motion.div
              key={problem.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              style={{ marginBottom: 16 }}
            >
              <Link to={problem.route} className="problem-card">
                <div className="problem-card__header">
                  <span className="problem-card__number">#{String(problem.number).padStart(3, '0')}</span>
                  <span className="problem-card__category">{problem.category}</span>
                  <span
                    className={`problem-detail__difficulty problem-detail__difficulty--${problem.difficulty}`}
                  >
                    {problem.difficulty}
                  </span>
                </div>
                <h3 className="problem-card__title">{problem.title}</h3>
                <p className="problem-card__desc">{problem.description}</p>
                <div className="problem-card__footer">
                  <div className="problem-card__tags">
                    {problem.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className={`tag tag--${tag}`}>
                        {tagInfo[tag]?.label || tag}
                      </span>
                    ))}
                    {problem.tags.length > 4 && (
                      <span
                        className="tag"
                        style={{ color: 'var(--text-muted)', borderColor: 'var(--border-color)' }}
                      >
                        +{problem.tags.length - 4} more
                      </span>
                    )}
                  </div>
                  <div className="problem-card__meta-right">
                    {problem.readTime && (
                      <span className="problem-card__readtime">📖 {problem.readTime}</span>
                    )}
                    <div className="problem-card__arrow">→</div>
                  </div>
                </div>
                {problem.companies && problem.companies.length > 0 && (
                  <div className="problem-card__companies">
                    {problem.companies.slice(0, 5).map((comp) => (
                      <span key={comp} className="problem-card__company">{comp}</span>
                    ))}
                  </div>
                )}
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredProblems.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2rem', marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 8 }}>No problems found</div>
            <div style={{ fontSize: '0.9rem', marginBottom: 16 }}>Try adjusting your search or filter criteria.</div>
            <button className="filter-clear-all" onClick={clearAllFilters}>
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Problems;
