import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { problems, tagInfo } from '../data/problems';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  // Keyboard shortcut: Ctrl+K or Cmd+K to open search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSearchOpen(false);
        setQuery('');
      }
    };
    if (searchOpen) {
      document.addEventListener('mousedown', handleClick);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [searchOpen]);

  // Search results
  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return problems
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.companies || []).some((c) => c.toLowerCase().includes(q)) ||
          p.tags.some((t) => (tagInfo[t]?.label || t).toLowerCase().includes(q))
      )
      .slice(0, 8);
  }, [query]);

  const handleSelect = (route) => {
    setSearchOpen(false);
    setQuery('');
    navigate(route);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchOpen(false);
      navigate(`/problems?q=${encodeURIComponent(query.trim())}`);
      setQuery('');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          <div className="navbar__logo-icon">M</div>
          SE Masterbook
        </Link>

        <div className="navbar__center">
          {/* Global Search */}
          <div className="navbar-search" ref={dropdownRef}>
            <button
              className="navbar-search__trigger"
              onClick={() => {
                setSearchOpen(true);
                setTimeout(() => inputRef.current?.focus(), 50);
              }}
            >
              <span className="navbar-search__trigger-icon">🔍</span>
              <span className="navbar-search__trigger-text">Search problems...</span>
              <kbd className="navbar-search__kbd">Ctrl+K</kbd>
            </button>

            {searchOpen && (
              <div className="navbar-search__dropdown">
                <form onSubmit={handleSearchSubmit}>
                  <div className="navbar-search__input-wrap">
                    <span className="navbar-search__input-icon">🔍</span>
                    <input
                      ref={inputRef}
                      type="text"
                      className="navbar-search__input"
                      placeholder="Search by title, category, company, or tag..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      autoFocus
                    />
                    {query && (
                      <button
                        type="button"
                        className="navbar-search__clear"
                        onClick={() => {
                          setQuery('');
                          inputRef.current?.focus();
                        }}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </form>

                {query.trim() && (
                  <div className="navbar-search__results">
                    {results.length > 0 ? (
                      <>
                        {results.map((p) => (
                          <button
                            key={p.id}
                            className="navbar-search__result"
                            onClick={() => handleSelect(p.route)}
                          >
                            <span className="navbar-search__result-number">
                              #{String(p.number).padStart(3, '0')}
                            </span>
                            <div className="navbar-search__result-info">
                              <span className="navbar-search__result-title">{p.title}</span>
                              <span className="navbar-search__result-category">{p.category}</span>
                            </div>
                            <span
                              className={`navbar-search__result-difficulty navbar-search__result-difficulty--${p.difficulty}`}
                            >
                              {p.difficulty}
                            </span>
                          </button>
                        ))}
                        {query.trim() && (
                          <button
                            className="navbar-search__view-all"
                            onClick={() => handleSelect(`/problems?q=${encodeURIComponent(query.trim())}`)}
                          >
                            View all results for "{query.trim()}" →
                          </button>
                        )}
                      </>
                    ) : (
                      <div className="navbar-search__empty">
                        No problems found for "{query}"
                      </div>
                    )}
                  </div>
                )}

                {!query.trim() && (
                  <div className="navbar-search__hints">
                    <div className="navbar-search__hint">Try: "system design", "Netflix", "database", "AI"</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <ul className="navbar__links">
          <li>
            <Link
              to="/"
              className={`navbar__link ${isActive('/') ? 'navbar__link--active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/problems"
              className={`navbar__link ${isActive('/problems') ? 'navbar__link--active' : ''}`}
            >
              Problems
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
