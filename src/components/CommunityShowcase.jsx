import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Monitor, Tablet, Smartphone, ExternalLink, Maximize2,
  Sparkles, Layers, X, ChevronLeft, ChevronRight, Code2, Eye, Shuffle
} from 'lucide-react';
import { COMMUNITY_CATEGORIES, COMMUNITY_DESIGNS } from '../data/communityDesigns';

function DesignThumb({ design }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="comm-card-thumb"
      style={{ background: design.bg, color: design.fg }}
    >
      {design.image && !imgFailed ? (
        <img
          src={design.image}
          alt={design.name}
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="comm-thumb-fallback" style={{ background: design.bg, color: design.fg }}>
          <span className="comm-fallback-pill" style={{ background: design.accent, color: '#080808' }}>
            {design.category}
          </span>
          <strong>{design.name}</strong>
        </div>
      )}
      <div className="comm-swatches" aria-label="Theme color palette">
        <span title={`Background ${design.bg}`} style={{ background: design.bg }} />
        <span title={`Accent ${design.accent}`} style={{ background: design.accent }} />
        <span title={`Text ${design.fg}`} style={{ background: design.fg }} />
      </div>
      <span className="comm-page-count">
        <Layers size={11} /> {design.screens.length} {design.screens.length === 1 ? 'page' : 'pages'}
      </span>
    </div>
  );
}

export default function CommunityShowcase({ onRemixDesign, onUsePrompt, ScrollWrite }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [spotlightId, setSpotlightId] = useState(COMMUNITY_DESIGNS[0].id);
  const [spotlightScreenIdx, setSpotlightScreenIdx] = useState(0);
  const [spotlightDevice, setSpotlightDevice] = useState('auto'); // 'auto' | 'desktop' | 'mobile'
  const [spotlightLoaded, setSpotlightLoaded] = useState(false);

  // Modal explorer state
  const [modalDesign, setModalDesign] = useState(null);
  const [modalScreenIdx, setModalScreenIdx] = useState(0);
  const [modalDevice, setModalDevice] = useState('auto'); // 'auto' | 'desktop' | 'tablet' | 'mobile'
  const [modalLoaded, setModalLoaded] = useState(false);
  const [remixLoadingId, setRemixLoadingId] = useState(null);

  const spotlightDesign = useMemo(
    () => COMMUNITY_DESIGNS.find((d) => d.id === spotlightId) || COMMUNITY_DESIGNS[0],
    [spotlightId]
  );

  const spotlightScreen = spotlightDesign.screens[spotlightScreenIdx] || spotlightDesign.screens[0];
  const resolvedSpotlightDevice =
    spotlightDevice === 'auto'
      ? (spotlightScreen.kind === 'mobile' ? 'mobile' : 'desktop')
      : spotlightDevice;

  const filteredDesigns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMUNITY_DESIGNS.filter((d) => {
      if (category !== 'All' && d.category !== category) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.slug.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const selectSpotlight = (design, screenIdx = 0, scrollToStage = false) => {
    setSpotlightId(design.id);
    setSpotlightScreenIdx(screenIdx);
    setSpotlightDevice('auto');
    setSpotlightLoaded(false);
    if (scrollToStage) {
      const el = document.getElementById('community-stage');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const shuffleSpotlight = () => {
    const others = COMMUNITY_DESIGNS.filter((d) => d.id !== spotlightDesign.id);
    const pick = others[Math.floor(Math.random() * others.length)] || COMMUNITY_DESIGNS[0];
    selectSpotlight(pick, 0);
  };

  const openModal = (design, screenIdx = 0) => {
    setModalDesign(design);
    setModalScreenIdx(screenIdx);
    setModalDevice('auto');
    setModalLoaded(false);
  };

  useEffect(() => {
    if (!modalDesign) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalDesign(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalDesign]);

  const handleRemix = async (design, screenIdx = 0) => {
    if (!onRemixDesign) return;
    const targetScreen = design.screens[screenIdx] || design.screens[0];
    setRemixLoadingId(design.id);
    try {
      const res = await fetch(targetScreen.path);
      const html = await res.text();
      onRemixDesign({
        title: `${design.name} — ${targetScreen.label}`,
        html,
        slug: design.slug
      });
    } catch {
      onRemixDesign({
        title: design.name,
        html: '',
        slug: design.slug
      });
    } finally {
      setRemixLoadingId(null);
    }
  };

  const cycleSpotlight = (dir) => {
    const idx = COMMUNITY_DESIGNS.findIndex((d) => d.id === spotlightDesign.id);
    const nextIdx = (idx + dir + COMMUNITY_DESIGNS.length) % COMMUNITY_DESIGNS.length;
    selectSpotlight(COMMUNITY_DESIGNS[nextIdx], 0);
  };

  const modalScreen = modalDesign ? (modalDesign.screens[modalScreenIdx] || modalDesign.screens[0]) : null;
  const resolvedModalDevice =
    modalScreen && modalDevice === 'auto'
      ? (modalScreen.kind === 'mobile' ? 'mobile' : 'desktop')
      : modalDevice;

  return (
    <section className="community-section" id="community">
      <div className="container">
        {/* Section Heading */}
        <div className="section-center-head comm-head">
          <div className="showcase-eyebrow">
            <span>RESTAURANT COMMUNITY PAGES · 20 DESIGN SYSTEMS · 171 LIVE SCREENS</span>
          </div>
          <h2>
            {ScrollWrite ? (
              <ScrollWrite text="See how your restaurant & pages look." />
            ) : (
              'See how your restaurant & pages look.'
            )}
          </h2>
          <p>
            {ScrollWrite ? (
              <ScrollWrite
                text="Explore 20 complete restaurant design systems—each with a desktop storefront and 8 mobile dining pages for menus, Table QR ordering, table reservations, and live kitchen tracking."
                startOffset="start 92%"
                endOffset="start 50%"
              />
            ) : (
              'Explore 20 complete restaurant design systems—each with a desktop storefront and 8 mobile dining pages for menus, Table QR ordering, table reservations, and live kitchen tracking.'
            )}
          </p>
        </div>

        {/* LIVE INTERACTIVE SPOTLIGHT STAGE */}
        <div className="comm-stage-card" id="community-stage">
          <div className="comm-stage-top">
            <div className="comm-stage-meta">
              <div className="comm-stage-nav">
                <button
                  type="button"
                  className="comm-icon-btn"
                  onClick={() => cycleSpotlight(-1)}
                  aria-label="Previous restaurant design"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="comm-icon-btn"
                  onClick={() => cycleSpotlight(1)}
                  aria-label="Next restaurant design"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="comm-icon-btn"
                  onClick={shuffleSpotlight}
                  aria-label="Random restaurant design"
                  title="Shuffle random restaurant design"
                >
                  <Shuffle size={14} />
                </button>
              </div>
              <div>
                <div className="comm-stage-kicker">
                  <span className="live-dot" aria-hidden="true" /> LIVE INTERACTIVE PREVIEW · {spotlightDesign.category}
                </div>
                <h3>{spotlightDesign.name}</h3>
              </div>
            </div>

            <div className="comm-stage-controls">
              <div className="comm-device-switch" role="group" aria-label="Preview viewport">
                <button
                  type="button"
                  className={resolvedSpotlightDevice === 'desktop' ? 'active' : ''}
                  onClick={() => setSpotlightDevice('desktop')}
                  title="Desktop view"
                >
                  <Monitor size={14} /> <span>Desktop</span>
                </button>
                <button
                  type="button"
                  className={resolvedSpotlightDevice === 'mobile' ? 'active' : ''}
                  onClick={() => setSpotlightDevice('mobile')}
                  title="Mobile view"
                >
                  <Smartphone size={14} /> <span>Mobile</span>
                </button>
              </div>

              <button
                type="button"
                className="comm-action-btn"
                onClick={() => openModal(spotlightDesign, spotlightScreenIdx)}
              >
                <Maximize2 size={14} /> <span>Expand</span>
              </button>

              <button
                type="button"
                className="comm-action-btn primary"
                onClick={() => handleRemix(spotlightDesign, spotlightScreenIdx)}
                disabled={remixLoadingId === spotlightDesign.id}
              >
                <Code2 size={14} />
                <span>{remixLoadingId === spotlightDesign.id ? 'Loading...' : 'Remix in Editor'}</span>
              </button>
            </div>
          </div>

          {/* Screen Switcher Bar (Website + 8 companion pages) */}
          <div className="comm-screen-tabs" role="tablist" aria-label="Design screens">
            {spotlightDesign.screens.map((scr, idx) => (
              <button
                key={scr.id}
                type="button"
                role="tab"
                aria-selected={spotlightScreenIdx === idx}
                className={spotlightScreenIdx === idx ? 'comm-screen-tab active' : 'comm-screen-tab'}
                onClick={() => {
                  setSpotlightScreenIdx(idx);
                  setSpotlightDevice('auto');
                  setSpotlightLoaded(false);
                }}
              >
                {scr.kind === 'desktop' ? <Monitor size={12} /> : <Smartphone size={12} />}
                <span>{scr.label}</span>
              </button>
            ))}
          </div>

          {/* Browser / Phone Live Frame */}
          <div className="comm-stage-viewport">
            <div className={`comm-frame-shell ${resolvedSpotlightDevice}`}>
              <div className="comm-frame-bar">
                <div className="comm-dots" aria-hidden="true">
                  <span /><span /><span />
                </div>
                <div className="comm-url-pill">
                  https://{spotlightDesign.slug}.neptor.link/{spotlightScreen.id === 'website' ? '' : spotlightScreen.id}
                </div>
                <a
                  href={spotlightScreen.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comm-ext-link"
                  title="Open standalone page in new tab"
                >
                  Open <ExternalLink size={12} />
                </a>
              </div>
              <div className="comm-iframe-box">
                {!spotlightLoaded && (
                  <div className="comm-iframe-loader" style={{ background: spotlightDesign.bg, color: spotlightDesign.fg }}>
                    <span>Rendering {spotlightDesign.name} · {spotlightScreen.label}...</span>
                  </div>
                )}
                <iframe
                  key={`${spotlightDesign.id}-${spotlightScreen.id}`}
                  src={spotlightScreen.path}
                  title={`${spotlightDesign.name} — ${spotlightScreen.label}`}
                  onLoad={() => setSpotlightLoaded(true)}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* FILTER & SEARCH TOOLBAR */}
        <div className="comm-toolbar">
          <div className="comm-filter-pills">
            {COMMUNITY_CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? COMMUNITY_DESIGNS.length
                  : COMMUNITY_DESIGNS.filter((d) => d.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  className={category === cat ? 'cat-pill active' : 'cat-pill'}
                  onClick={() => setCategory(cat)}
                >
                  {cat} <span className="comm-pill-count">{count}</span>
                </button>
              );
            })}
          </div>

          <label className="comm-search-box">
            <Search size={15} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 20 restaurant themes (e.g. Japandi, Brasserie, Patisserie, K-BBQ)..."
              aria-label="Search restaurant community designs"
            />
          </label>
        </div>

        {/* COMMUNITY DESIGN CARDS GRID */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${category}-${query}`}
            className="comm-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
          >
            {filteredDesigns.length === 0 ? (
              <div className="comm-empty">
                <p>No community designs match “{query}”.</p>
                <button type="button" className="cat-pill" onClick={() => { setCategory('All'); setQuery(''); }}>
                  Show all 20 designs
                </button>
              </div>
            ) : (
              filteredDesigns.map((design) => {
                const isActive = design.id === spotlightDesign.id;
                return (
                  <article
                    key={design.id}
                    className={isActive ? 'comm-card active' : 'comm-card'}
                  >
                    <div className="comm-card-chrome">
                      <div className="comm-dots" aria-hidden="true">
                        <span /><span /><span />
                      </div>
                      <span className="comm-card-url">{design.slug}.neptor.link</span>
                    </div>

                    <button
                      type="button"
                      className="comm-thumb-btn"
                      onClick={() => openModal(design, 0)}
                      aria-label={`Preview ${design.name} pages`}
                    >
                      <DesignThumb design={design} />
                      <span className="comm-thumb-hover">
                        <Eye size={14} /> Preview {design.screens.length} Screens
                      </span>
                    </button>

                    <div className="comm-card-body">
                      <div className="comm-card-tags">
                        <span className="showcase-tag">{design.category}</span>
                        {isActive && <span className="comm-live-badge">In Stage</span>}
                      </div>
                      <h3>{design.name}</h3>
                      <p>{design.description}</p>

                      <div className="comm-chip-row" aria-label="Included screens">
                        {design.screens.slice(0, 5).map((scr, idx) => (
                          <button
                            key={scr.id}
                            type="button"
                            className="comm-mini-chip"
                            onClick={() => openModal(design, idx)}
                            title={`Preview ${scr.label}`}
                          >
                            {scr.label}
                          </button>
                        ))}
                        {design.screens.length > 5 && (
                          <button
                            type="button"
                            className="comm-mini-chip more"
                            onClick={() => openModal(design, 5)}
                          >
                            +{design.screens.length - 5} more
                          </button>
                        )}
                      </div>

                      <div className="comm-card-actions">
                        <button
                          type="button"
                          className="comm-btn-secondary"
                          onClick={() => selectSpotlight(design, 0, true)}
                        >
                          <Monitor size={13} /> Load Stage
                        </button>
                        <button
                          type="button"
                          className="comm-btn-primary"
                          onClick={() => openModal(design, 0)}
                        >
                          <Maximize2 size={13} /> Inspect All
                        </button>
                        <button
                          type="button"
                          className="comm-btn-ghost"
                          onClick={() => handleRemix(design, 0)}
                          title="Open this design in Neptor Live Editor"
                        >
                          <Sparkles size={13} /> Remix
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FULLSCREEN MULTI-SCREEN EXPLORER MODAL */}
      <AnimatePresence>
        {modalDesign && modalScreen && (
          <motion.div
            className="comm-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalDesign(null)}
          >
            <motion.div
              className="comm-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`${modalDesign.name} Explorer`}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="comm-modal-head">
                <div className="comm-modal-title">
                  <div className="comm-modal-swatches">
                    <span style={{ background: modalDesign.bg }} />
                    <span style={{ background: modalDesign.accent }} />
                    <span style={{ background: modalDesign.fg }} />
                  </div>
                  <div>
                    <span className="showcase-tag">{modalDesign.category} · {modalDesign.screens.length} Pages</span>
                    <h3>{modalDesign.name}</h3>
                  </div>
                </div>

                <div className="comm-modal-actions">
                  <div className="comm-device-switch">
                    <button
                      type="button"
                      className={resolvedModalDevice === 'desktop' ? 'active' : ''}
                      onClick={() => setModalDevice('desktop')}
                    >
                      <Monitor size={14} /> <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      className={resolvedModalDevice === 'tablet' ? 'active' : ''}
                      onClick={() => setModalDevice('tablet')}
                    >
                      <Tablet size={14} /> <span>Tablet</span>
                    </button>
                    <button
                      type="button"
                      className={resolvedModalDevice === 'mobile' ? 'active' : ''}
                      onClick={() => setModalDevice('mobile')}
                    >
                      <Smartphone size={14} /> <span>Mobile</span>
                    </button>
                  </div>

                  {onUsePrompt && (
                    <button
                      type="button"
                      className="comm-action-btn"
                      onClick={() => {
                        const promptText = `Create a ${modalDesign.name} restaurant website (${modalDesign.category}) with palette ${modalDesign.bg} / ${modalDesign.accent} and companion Menu, Reserve, Table QR & Order Tracker pages.`;
                        setModalDesign(null);
                        onUsePrompt(promptText);
                      }}
                    >
                      <Sparkles size={14} /> <span>Use Prompt</span>
                    </button>
                  )}

                  <button
                    type="button"
                    className="comm-action-btn primary"
                    onClick={() => {
                      const d = modalDesign;
                      const idx = modalScreenIdx;
                      setModalDesign(null);
                      handleRemix(d, idx);
                    }}
                  >
                    <Code2 size={14} /> <span>Remix in Live Editor</span>
                  </button>

                  <a
                    href={modalScreen.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comm-action-btn"
                  >
                    <ExternalLink size={14} /> <span>New Tab</span>
                  </a>

                  <button
                    type="button"
                    className="comm-modal-close"
                    onClick={() => setModalDesign(null)}
                    aria-label="Close preview modal"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="comm-modal-body">
                <aside className="comm-modal-sidebar" aria-label="Pages in this design">
                  <div className="comm-sidebar-label">INCLUDED PAGES</div>
                  {modalDesign.screens.map((scr, idx) => (
                    <button
                      key={scr.id}
                      type="button"
                      className={modalScreenIdx === idx ? 'comm-sidebar-item active' : 'comm-sidebar-item'}
                      onClick={() => {
                        setModalScreenIdx(idx);
                        setModalDevice('auto');
                        setModalLoaded(false);
                      }}
                    >
                      {scr.kind === 'desktop' ? <Monitor size={14} /> : <Smartphone size={14} />}
                      <div className="comm-sidebar-item-text">
                        <strong>{scr.label}</strong>
                        <span>{scr.kind === 'desktop' ? 'Landing Page' : 'Mobile Flow'}</span>
                      </div>
                    </button>
                  ))}
                </aside>

                <div className="comm-modal-stage">
                  <div className={`comm-frame-shell modal ${resolvedModalDevice}`}>
                    <div className="comm-frame-bar">
                      <div className="comm-dots" aria-hidden="true">
                        <span /><span /><span />
                      </div>
                      <div className="comm-url-pill">
                        https://{modalDesign.slug}.neptor.link/{modalScreen.id === 'website' ? '' : modalScreen.id}
                      </div>
                    </div>
                    <div className="comm-iframe-box">
                      {!modalLoaded && (
                        <div className="comm-iframe-loader" style={{ background: modalDesign.bg, color: modalDesign.fg }}>
                          <span>Loading {modalScreen.label}...</span>
                        </div>
                      )}
                      <iframe
                        key={`modal-${modalDesign.id}-${modalScreen.id}`}
                        src={modalScreen.path}
                        title={`${modalDesign.name} — ${modalScreen.label}`}
                        onLoad={() => setModalLoaded(true)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
