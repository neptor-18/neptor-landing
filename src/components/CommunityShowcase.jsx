import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Monitor, Tablet, Smartphone, ExternalLink, Maximize2,
  Sparkles, Layers, X, ChevronLeft, ChevronRight, Code2, Eye, Shuffle,
  Minus, Square, Palette
} from 'lucide-react';
import { COMMUNITY_CATEGORIES, COMMUNITY_DESIGNS } from '../data/communityDesigns';

const LAYOUT_LABELS = {
  'editorial-split': 'Editorial Split',
  'bento-dashboard': 'Bento Grid',
  'swiss-index': 'Swiss Index',
  'magazine-lookbook': 'Magazine',
  'studio-showcase': 'Studio Deck'
};

function formatLayout(style) {
  return LAYOUT_LABELS[style] || style || 'Custom';
}

function Win11Controls({ onMinimize, onMaximize, onClose, compact = false }) {
  return (
    <div className={compact ? 'comm-win11-controls compact' : 'comm-win11-controls'} role="group" aria-label="Window controls">
      <button
        type="button"
        className="win11-btn"
        onClick={(e) => { e.stopPropagation(); onMinimize?.(); }}
        aria-label="Minimise"
        title="Minimise"
      >
        <Minus size={compact ? 10 : 12} strokeWidth={2} />
      </button>
      <button
        type="button"
        className="win11-btn"
        onClick={(e) => { e.stopPropagation(); onMaximize?.(); }}
        aria-label="Maximise"
        title="Maximise"
      >
        <Square size={compact ? 9 : 10} strokeWidth={2} />
      </button>
      <button
        type="button"
        className="win11-btn win11-close"
        onClick={(e) => { e.stopPropagation(); onClose?.(); }}
        aria-label="Close"
        title="Close"
      >
        <X size={compact ? 11 : 13} strokeWidth={2} />
      </button>
    </div>
  );
}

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
      <div className="comm-swatches" aria-label="Theme colour palette">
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
  const [showAllInAll, setShowAllInAll] = useState(false);
  const [spotlightId, setSpotlightId] = useState(COMMUNITY_DESIGNS[0].id);
  const [spotlightScreenIdx, setSpotlightScreenIdx] = useState(0);
  const [spotlightDevice, setSpotlightDevice] = useState('auto'); // 'auto' | 'desktop' | 'mobile'
  const [spotlightPaletteIdx, setSpotlightPaletteIdx] = useState(0);
  const [spotlightLoaded, setSpotlightLoaded] = useState(false);
  const [spotlightCollapsed, setSpotlightCollapsed] = useState(false);

  const [modalDesign, setModalDesign] = useState(null);
  const [modalScreenIdx, setModalScreenIdx] = useState(0);
  const [modalDevice, setModalDevice] = useState('auto');
  const [modalPaletteIdx, setModalPaletteIdx] = useState(0);
  const [modalLoaded, setModalLoaded] = useState(false);
  const [remixLoadingId, setRemixLoadingId] = useState(null);

  const spotlightIframeRef = useRef(null);
  const modalIframeRef = useRef(null);

  const spotlightDesign = useMemo(
    () => COMMUNITY_DESIGNS.find((d) => d.id === spotlightId) || COMMUNITY_DESIGNS[0],
    [spotlightId]
  );

  const spotlightScreen = spotlightDesign.screens[spotlightScreenIdx] || spotlightDesign.screens[0];
  const resolvedSpotlightDevice =
    spotlightDevice === 'auto'
      ? (spotlightScreen.kind === 'mobile' ? 'mobile' : 'desktop')
      : spotlightDevice;

  const spotlightPalettes =
    spotlightDesign.palettes || [{ name: 'Signature', bg: spotlightDesign.bg, fg: spotlightDesign.fg, accent: spotlightDesign.accent }];
  const activeSpotlightPalette = spotlightPalettes[spotlightPaletteIdx] || spotlightPalettes[0];

  const applySpotlightPalette = (idx) => {
    setSpotlightPaletteIdx(idx);
    try {
      spotlightIframeRef.current?.contentWindow?.postMessage(
        { type: 'NEPTOR_SET_PALETTE', index: idx },
        '*'
      );
    } catch {
      // Ignore cross-origin postMessage errors
    }
  };

  const applyModalPalette = (idx) => {
    setModalPaletteIdx(idx);
    try {
      modalIframeRef.current?.contentWindow?.postMessage(
        { type: 'NEPTOR_SET_PALETTE', index: idx },
        '*'
      );
    } catch {
      // Ignore cross-origin postMessage errors
    }
  };

  const selectSpotlight = (design, screenIdx = 0, scrollToStage = false, paletteIdx = 0) => {
    setSpotlightId(design.id);
    setSpotlightScreenIdx(screenIdx);
    setSpotlightDevice('auto');
    setSpotlightPaletteIdx(paletteIdx);
    setSpotlightCollapsed(false);
    setSpotlightLoaded(false);
    if (scrollToStage) {
      const stageEl = document.getElementById('community-stage');
      if (stageEl) stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const cycleSpotlight = (step) => {
    const idx = COMMUNITY_DESIGNS.findIndex((d) => d.id === spotlightDesign.id);
    const nextIdx = (idx + step + COMMUNITY_DESIGNS.length) % COMMUNITY_DESIGNS.length;
    selectSpotlight(COMMUNITY_DESIGNS[nextIdx], 0);
  };

  const shuffleSpotlight = () => {
    if (COMMUNITY_DESIGNS.length <= 1) return;
    let next = spotlightDesign;
    while (next.id === spotlightDesign.id) {
      next = COMMUNITY_DESIGNS[Math.floor(Math.random() * COMMUNITY_DESIGNS.length)];
    }
    selectSpotlight(next, 0);
  };

  const openModal = (design, screenIdx = 0, paletteIdx = 0) => {
    setModalDesign(design);
    setModalScreenIdx(screenIdx);
    setModalDevice('auto');
    setModalPaletteIdx(paletteIdx);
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
    const scr = design.screens[screenIdx] || design.screens[0];
    setRemixLoadingId(design.id);
    try {
      const res = await fetch(scr.path);
      const html = await res.text();
      onRemixDesign({
        slug: `${design.slug}-${scr.id}`,
        title: `${design.name} — ${scr.label}`,
        html
      });
    } catch {
      onRemixDesign({
        slug: design.slug,
        title: design.name,
        html: `<!doctype html><html><body style="font-family:sans-serif;padding:40px;background:${design.bg};color:${design.fg}"><h1>${design.name}</h1><p>${design.description}</p></body></html>`
      });
    } finally {
      setRemixLoadingId(null);
    }
  };

  const filteredDesigns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMUNITY_DESIGNS.filter((d) => {
      const matchCat = category === 'All' || d.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        formatLayout(d.layoutStyle).toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.screens.some((s) => s.label.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const isLimitedAll = category === 'All' && !query.trim() && !showAllInAll && filteredDesigns.length > 5;
  const displayedDesigns = useMemo(() => {
    if (!isLimitedAll) return filteredDesigns;
    const picked = filteredDesigns.filter((_, idx) => idx % 5 === 0).slice(0, 5);
    return picked.length === 5 ? picked : filteredDesigns.slice(0, 5);
  }, [filteredDesigns, isLimitedAll]);

  const modalScreen = modalDesign ? modalDesign.screens[modalScreenIdx] || modalDesign.screens[0] : null;
  const resolvedModalDevice = !modalScreen
    ? 'desktop'
    : modalDevice === 'auto'
      ? (modalScreen.kind === 'mobile' ? 'mobile' : 'desktop')
      : modalDevice;
  const modalPalettes = modalDesign?.palettes || (modalDesign ? [{ name: 'Signature', bg: modalDesign.bg, fg: modalDesign.fg, accent: modalDesign.accent }] : []);

  return (
    <section className="community-section" id="community">
      <div className="container">
        {/* Section Heading */}
        <div className="section-center-head comm-head">
          <div className="showcase-eyebrow">
            <span>COMMUNITY SHOWCASE · 7 CATEGORIES · 35 UNIQUE DESIGNS · 140 SCREENS</span>
          </div>
          <h2>
            {ScrollWrite ? (
              <ScrollWrite text="Seven industries, 35 unique designs." />
            ) : (
              'Seven industries, 35 unique designs.'
            )}
          </h2>
          <p>
            {ScrollWrite ? (
              <ScrollWrite
                text="Explore 5 structurally distinct themes per category across Restaurants, Cafés, Gyms, Hospitals, Brand Launches, Schools, and Portfolios—complete with rich sections, Indian delicacies, and live colour options."
                startOffset="start 92%"
                endOffset="start 50%"
              />
            ) : (
              'Explore 5 structurally distinct themes per category across Restaurants, Cafés, Gyms, Hospitals, Brand Launches, Schools, and Portfolios—complete with rich sections, Indian delicacies, and live colour options.'
            )}
          </p>
        </div>

        {/* LIVE INTERACTIVE SPOTLIGHT STAGE */}
        <div className="comm-stage-card" id="community-stage">
          {/* Windows 11 Top Title Bar */}
          <div className="comm-frame-bar win11 comm-window-top">
            <div className="comm-url-pill left">
              https://{spotlightDesign.slug}.neptor.link/{spotlightScreen.id === 'website' ? '' : spotlightScreen.id}
            </div>
            <div className="comm-bar-right">
              <a
                href={`${spotlightScreen.path}?palette=${spotlightPaletteIdx}`}
                target="_blank"
                rel="noopener noreferrer"
                className="comm-ext-link"
                title="Open standalone page in new tab"
              >
                Open <ExternalLink size={12} />
              </a>
              <Win11Controls
                onMinimize={() => setSpotlightCollapsed((prev) => !prev)}
                onMaximize={() => {
                  if (spotlightCollapsed) setSpotlightCollapsed(false);
                  else openModal(spotlightDesign, spotlightScreenIdx, spotlightPaletteIdx);
                }}
                onClose={() => cycleSpotlight(1)}
              />
            </div>
          </div>

          <div className="comm-stage-top">
            <div className="comm-stage-meta">
              <div className="comm-stage-nav">
                <button
                  type="button"
                  className="comm-icon-btn"
                  onClick={() => cycleSpotlight(-1)}
                  aria-label="Previous community design"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="comm-icon-btn"
                  onClick={() => cycleSpotlight(1)}
                  aria-label="Next community design"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="comm-icon-btn"
                  onClick={shuffleSpotlight}
                  aria-label="Random community design"
                  title="Shuffle random community design"
                >
                  <Shuffle size={14} />
                </button>
              </div>
              <div>
                <div className="comm-stage-kicker">
                  <span className="live-dot" aria-hidden="true" /> LIVE PREVIEW · {spotlightDesign.category} · {formatLayout(spotlightDesign.layoutStyle)}
                </div>
                <h3>{spotlightDesign.name}</h3>
              </div>
            </div>

            <div className="comm-stage-controls">
              {/* Live Colour Options Switcher */}
              <div className="comm-palette-switch" role="group" aria-label="Colour options">
                <span className="comm-palette-lbl"><Palette size={12} /> Colours</span>
                {spotlightPalettes.map((pal, idx) => (
                  <button
                    key={pal.name}
                    type="button"
                    className={spotlightPaletteIdx === idx ? 'comm-pal-btn active' : 'comm-pal-btn'}
                    onClick={() => applySpotlightPalette(idx)}
                    title={pal.name}
                    aria-label={`Colour option: ${pal.name}`}
                    style={{ background: `linear-gradient(135deg, ${pal.bg} 50%, ${pal.accent} 50%)` }}
                  />
                ))}
              </div>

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
                onClick={() => openModal(spotlightDesign, spotlightScreenIdx, spotlightPaletteIdx)}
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

          {/* Screen Switcher Bar */}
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
                  setSpotlightCollapsed(false);
                  setSpotlightLoaded(false);
                }}
              >
                {scr.kind === 'desktop' ? <Monitor size={12} /> : <Smartphone size={12} />}
                <span>{scr.label}</span>
              </button>
            ))}
          </div>

          {/* Preview Viewport */}
          {!spotlightCollapsed && (
            <div className="comm-stage-viewport">
              <div className={`comm-frame-shell ${resolvedSpotlightDevice}`}>
                <div className="comm-iframe-box">
                  {!spotlightLoaded && (
                    <div className="comm-iframe-loader" style={{ background: activeSpotlightPalette.bg, color: activeSpotlightPalette.fg }}>
                      <span>Rendering {spotlightDesign.name} · {spotlightScreen.label}...</span>
                    </div>
                  )}
                  <iframe
                    ref={spotlightIframeRef}
                    key={`${spotlightDesign.id}-${spotlightScreen.id}`}
                    src={`${spotlightScreen.path}?palette=${spotlightPaletteIdx}`}
                    title={`${spotlightDesign.name} — ${spotlightScreen.label}`}
                    onLoad={() => {
                      setSpotlightLoaded(true);
                      applySpotlightPalette(spotlightPaletteIdx);
                    }}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          )}
          {spotlightCollapsed && (
            <div className="comm-collapsed-bar">
              <span>Preview window minimised — {spotlightDesign.name}</span>
              <button type="button" className="comm-action-btn" onClick={() => setSpotlightCollapsed(false)}>
                Restore Window
              </button>
            </div>
          )}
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
                  onClick={() => {
                    setCategory(cat);
                    if (cat === 'All') {
                      setShowAllInAll(false);
                    } else {
                      const first = COMMUNITY_DESIGNS.find((d) => d.category === cat);
                      if (first && spotlightDesign.category !== cat) selectSpotlight(first, 0);
                    }
                  }}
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
              placeholder="Search 35 themes (Restaurant, Café, Gym, Hospital, Brand Launch, School, Portfolio)..."
              aria-label="Search community designs"
            />
          </label>
        </div>

        {/* COMMUNITY DESIGN CARDS GRID */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${category}-${query}-${showAllInAll ? 'all' : '5'}`}
            className="comm-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
          >
            {displayedDesigns.length === 0 ? (
              <div className="comm-empty">
                <p>No community designs match “{query}”.</p>
                <button type="button" className="cat-pill" onClick={() => { setCategory('All'); setQuery(''); setShowAllInAll(false); }}>
                  Show all 35 designs
                </button>
              </div>
            ) : (
              displayedDesigns.map((design) => {
                const isActive = design.id === spotlightDesign.id;
                return (
                  <article
                    key={design.id}
                    className={isActive ? 'comm-card active' : 'comm-card'}
                  >
                    <div className="comm-card-chrome">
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
                        <span className="showcase-tag">{design.category} · {formatLayout(design.layoutStyle)}</span>
                        {isActive && <span className="comm-live-badge">In Stage</span>}
                      </div>
                      <h3>{design.name}</h3>
                      <p>{design.description}</p>

                      {design.palettes && (
                        <div className="comm-card-palettes" aria-label="Colour options">
                          <span>Colours:</span>
                          {design.palettes.map((pal, pIdx) => (
                            <button
                              key={pal.name}
                              type="button"
                              className={isActive && spotlightPaletteIdx === pIdx ? 'comm-pal-btn small active' : 'comm-pal-btn small'}
                              title={`Preview ${design.name} in ${pal.name}`}
                              aria-label={`${pal.name} colour option`}
                              onClick={() => selectSpotlight(design, 0, true, pIdx)}
                              style={{ background: `linear-gradient(135deg, ${pal.bg} 50%, ${pal.accent} 50%)` }}
                            />
                          ))}
                        </div>
                      )}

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

        {category === 'All' && !query.trim() && filteredDesigns.length > 5 && (
          <div className="comm-more-wrap">
            <button
              type="button"
              className="comm-view-more-tab"
              onClick={() => setShowAllInAll((prev) => !prev)}
            >
              {showAllInAll
                ? 'Show Fewer (5)'
                : `View More (${filteredDesigns.length - displayedDesigns.length} more)`}
            </button>
          </div>
        )}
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
              <div className="comm-frame-bar win11 comm-window-top">
                <div className="comm-url-pill left">
                  https://{modalDesign.slug}.neptor.link/{modalScreen.id === 'website' ? '' : modalScreen.id}
                </div>
                <div className="comm-bar-right">
                  <Win11Controls
                    onMinimize={() => setModalDesign(null)}
                    onMaximize={() => setModalDevice(resolvedModalDevice === 'desktop' ? 'tablet' : 'desktop')}
                    onClose={() => setModalDesign(null)}
                  />
                </div>
              </div>

              <div className="comm-modal-head">
                <div className="comm-modal-title">
                  <div className="comm-modal-swatches">
                    <span style={{ background: modalDesign.bg }} />
                    <span style={{ background: modalDesign.accent }} />
                    <span style={{ background: modalDesign.fg }} />
                  </div>
                  <div>
                    <span className="showcase-tag">{modalDesign.category} · {formatLayout(modalDesign.layoutStyle)} · {modalDesign.screens.length} Pages</span>
                    <h3>{modalDesign.name}</h3>
                  </div>
                </div>

                <div className="comm-modal-actions">
                  <div className="comm-palette-switch" role="group" aria-label="Colour options">
                    <span className="comm-palette-lbl"><Palette size={12} /> Colours</span>
                    {modalPalettes.map((pal, idx) => (
                      <button
                        key={pal.name}
                        type="button"
                        className={modalPaletteIdx === idx ? 'comm-pal-btn active' : 'comm-pal-btn'}
                        onClick={() => applyModalPalette(idx)}
                        title={pal.name}
                        aria-label={`Colour option: ${pal.name}`}
                        style={{ background: `linear-gradient(135deg, ${pal.bg} 50%, ${pal.accent} 50%)` }}
                      />
                    ))}
                  </div>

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
                        const promptText = `Create a ${modalDesign.name} (${modalDesign.category}) website using the ${modalDesign.layoutStyle} layout with palette ${modalDesign.bg} / ${modalDesign.accent} and interactive mobile flows.`;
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
                    href={`${modalScreen.path}?palette=${modalPaletteIdx}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comm-action-btn"
                  >
                    <ExternalLink size={14} /> <span>New Tab</span>
                  </a>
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
                    <div className="comm-iframe-box">
                      {!modalLoaded && (
                        <div className="comm-iframe-loader" style={{ background: modalDesign.bg, color: modalDesign.fg }}>
                          <span>Loading {modalScreen.label}...</span>
                        </div>
                      )}
                      <iframe
                        ref={modalIframeRef}
                        key={`modal-${modalDesign.id}-${modalScreen.id}`}
                        src={`${modalScreen.path}?palette=${modalPaletteIdx}`}
                        title={`${modalDesign.name} — ${modalScreen.label}`}
                        onLoad={() => {
                          setModalLoaded(true);
                          applyModalPalette(modalPaletteIdx);
                        }}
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
