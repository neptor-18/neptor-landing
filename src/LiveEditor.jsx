import React, { useState, useMemo } from 'react';
import {
  Sparkles, FolderTree, Database, Search, Users, Plug, Settings,
  RotateCcw, RotateCw, Monitor, Tablet, Smartphone,
  RefreshCw, ExternalLink, Maximize2, Minimize2, Terminal, Check,
  Globe, Send
} from 'lucide-react';
import './styles/tokens.css';
import { useThemeMode } from './stores/themeStore';
import ThemeToggle from './components/ui/ThemeToggle';

const IDE_THEMES = {
  'Neptor Studio': { bg: '#FFFDF9', sidebar: '#E76F51', editor: '#FFFFFF', panel: '#FFFFFF', border: '#080808', text: '#080808', muted: '#555555', accent: '#FFFFFF' },
  'Midnight Black': { bg: '#080808', sidebar: '#111111', editor: '#141414', panel: '#181818', border: '#292929', text: '#F5F5F5', muted: '#999999', accent: '#FFFFFF' },
  'VS Code Dark+': { bg: '#1E1E1E', sidebar: '#252526', editor: '#1E1E1E', panel: '#2D2D30', border: '#3E3E42', text: '#D4D4D4', muted: '#858585', accent: '#BAE6FD' },
  'Minimal White': { bg: '#FFFFFF', sidebar: '#F5F5F5', editor: '#FFFFFF', panel: '#FAFAFA', border: '#080808', text: '#080808', muted: '#666666', accent: '#FF8552' }
};

const INITIAL_FILES = {
  'index.html': `<!doctype html>
<html>
<head>
  <style id="live-css"></style>
</head>
<body>
  <nav class="nav">
    <b>NEPTOR COFFEE</b>
    <div class="links"><a href="#menu">Menu</a><a href="#story">Story</a><a href="#visit">Visit</a></div>
  </nav>
  <header class="hero">
    <div class="hero-copy">
      <span class="badge">BENGALURU · EST. 2026</span>
      <h1>Slow mornings, freshly brewed.</h1>
      <p>Single-origin Chikmagalur filter coffee &amp; warm sourdough baked every morning.</p>
      <button onclick="alert('Order started on WhatsApp!')">Order Ahead ↗</button>
    </div>
    <img class="hero-img" src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80" alt="Neptor Coffee" />
  </header>
  <section class="menu" id="menu">
    <h2>Today's Menu</h2>
    <div class="grid">
      <div class="item"><b>Filter Kaapi</b><span>₹120</span></div>
      <div class="item"><b>Iced Pour Over</b><span>₹180</span></div>
      <div class="item"><b>Cardamom Bun</b><span>₹140</span></div>
      <div class="item"><b>Sourdough Toast</b><span>₹160</span></div>
    </div>
  </section>
  <footer class="foot" id="visit">HSR Layout, Bengaluru · Open 7 AM – 10 PM</footer>
</body>
</html>`,
  'styles.css': `* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #FAF7F0;
  color: #080808;
}
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 6vw;
  border-bottom: 2px solid #080808;
  background: #FFFFFF;
}
.links { display: flex; gap: 18px; font-size: 13px; font-weight: 600; }
.links a { color: #080808; text-decoration: none; }
.hero {
  padding: 48px 6vw;
  background: #E76F51;
  color: #080808;
  border-bottom: 2px solid #080808;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 28px;
  align-items: center;
}
.hero .badge { color: #080808; background: #FFFFFF; }
.hero p { color: #18181B; }
.hero-img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  border: 2px solid #080808;
  border-radius: 16px;
  box-shadow: 4px 4px 0 #080808;
}
.badge {
  display: inline-block;
  background: #FFFFFF;
  border: 1.5px solid #080808;
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 11px;
  font-weight: 700;
}
h1 { font-size: clamp(32px, 6vw, 56px); line-height: 1; margin: 14px 0 12px; }
p { max-width: 460px; color: #333; line-height: 1.5; margin: 0 0 20px; }
button {
  background: #080808;
  color: #FFFFFF;
  border: 0;
  border-radius: 999px;
  padding: 12px 22px;
  font-weight: 700;
  cursor: pointer;
}
.menu { padding: 42px 6vw; }
.menu h2 { margin: 0 0 18px; font-size: 24px; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; }
.item {
  background: #FFFFFF;
  border: 2px solid #080808;
  border-radius: 14px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  box-shadow: 3px 3px 0 #080808;
}
.foot { padding: 24px 6vw; border-top: 2px solid #080808; font-size: 13px; background: #FFFFFF; }`
};

export default function LiveEditor({ onHome, initialProject }) {
  const { mode, cycleMode } = useThemeMode();

  const startFiles = useMemo(() => {
    if (!initialProject?.html) return INITIAL_FILES;
    const htmlWithSlot = initialProject.html.includes('<style id="live-css">')
      ? initialProject.html
      : initialProject.html.replace('</head>', '  <style id="live-css"></style>\n</head>');
    return {
      'index.html': htmlWithSlot,
      'styles.css': `/* Custom overrides for ${initialProject.title || 'Community Design'} */\n`
    };
  }, [initialProject]);

  const [sideTab, setSideTab] = useState('ai'); // ai | files | db | seo | team | integrations | settings
  const [files, setFiles] = useState(startFiles);
  const [activeFile, setActiveFile] = useState('index.html');
  const [history, setHistory] = useState([startFiles]);
  const [histIdx, setHistIdx] = useState(0);

  // AI Prompt state
  const [prompt, setPrompt] = useState('');
  const [promptLog, setPromptLog] = useState([
    {
      role: 'assistant',
      text: initialProject?.title
        ? `Loaded "${initialProject.title}" from Community Designs. Ask me to change colors, add sections, or update copy.`
        : 'Workspace ready. Ask me to change colors, add sections, or update copy.'
    }
  ]);

  // Preview state
  const [viewMode, setViewMode] = useState('preview'); // 'preview' | 'code'
  const [viewport, setViewport] = useState('100%');
  const [fullscreen, setFullscreen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [publishedUrl, setPublishedUrl] = useState('');
  const [publishing, setPublishing] = useState(false);

  // Terminal state
  const [termInput, setTermInput] = useState('');
  const [termLogs, setTermLogs] = useState([
    'neptor-ide v2.0.0 ready',
    'watching index.html, styles.css for hot reload...'
  ]);

  // SEO state
  const [seoTitle, setSeoTitle] = useState(initialProject?.title || 'Chai & Co. Café — Bengaluru');
  const [seoDesc, setSeoDesc] = useState('Freshly brewed filter coffee and artisan sourdough.');

  const updateFiles = (nextFiles) => {
    const sliced = history.slice(0, histIdx + 1);
    setHistory([...sliced, nextFiles]);
    setHistIdx(sliced.length);
    setFiles(nextFiles);
  };

  const handleUndo = () => {
    if (histIdx <= 0) return;
    setHistIdx(histIdx - 1);
    setFiles(history[histIdx - 1]);
  };

  const handleRedo = () => {
    if (histIdx >= history.length - 1) return;
    setHistIdx(histIdx + 1);
    setFiles(history[histIdx + 1]);
  };

  const applyPrompt = (text) => {
    const p = (text || prompt).trim();
    if (!p) return;
    const lower = p.toLowerCase();
    let nextCss = files['styles.css'];
    let nextHtml = files['index.html'];
    let summary = 'Updated styles and layout.';

    if (lower.includes('dark')) {
      nextCss = nextCss.replace(/background:\s*#[0-9a-fA-F]+;/, 'background: #080808;')
        .replace(/color:\s*#080808;/, 'color: #F5F5F5;');
      summary = 'Switched preview theme to Dark Mode.';
    } else if (lower.includes('pink')) {
      nextCss = nextCss.replace(/background:\s*#[0-9a-fA-F]+;/, 'background: #FFD6E8;');
      summary = 'Updated preview background to Pastel Pink (#FFD6E8).';
    } else if (lower.includes('pricing')) {
      nextHtml = nextHtml.replace('</div>', '<p style="margin-top:14px;font-weight:700">Plans: ₹0 · ₹199 · ₹499/mo</p></div>');
      summary = 'Added pricing summary to index.html.';
    } else {
      nextHtml = nextHtml.replace(/<h1>.*?<\/h1>/, `<h1>${p.slice(0, 36)}</h1>`);
      summary = `Updated hero headline to "${p.slice(0, 36)}".`;
    }

    updateFiles({ ...files, 'index.html': nextHtml, 'styles.css': nextCss });
    setPromptLog((prev) => [...prev, { role: 'user', text: p }, { role: 'assistant', text: summary }]);
    setTermLogs((prev) => [...prev, `[AI] ${summary}`]);
    if (!text) setPrompt('');
  };

  const srcDoc = useMemo(() => {
    return files['index.html'].replace(
      '<style id="live-css"></style>',
      `<style id="live-css">${files['styles.css']}</style>`
    );
  }, [files]);

  const openInNewTab = () => {
    const blob = new Blob([srcDoc], { type: 'text/html' });
    window.open(URL.createObjectURL(blob), '_blank', 'noopener,noreferrer');
  };

  const handlePublish = () => {
    setPublishing(true);
    setTermLogs((prev) => [...prev, '$ neptor deploy --prod', 'Building immutable artifact...']);
    setTimeout(() => {
      setPublishing(false);
      setPublishedUrl('https://chai-co.neptor.link');
      setTermLogs((prev) => [...prev, '✓ Deployed to https://chai-co.neptor.link']);
    }, 800);
  };

  const runTerminal = (e) => {
    e.preventDefault();
    if (!termInput.trim()) return;
    const cmd = termInput.trim();
    const out = cmd === 'clear' ? [] : [...termLogs, `$ ${cmd}`, cmd === 'help' ? 'Commands: help, status, clear' : `Executed: ${cmd}`];
    setTermLogs(out);
    setTermInput('');
  };

  const cssVars = {
    '--ide-bg': 'var(--bg-app)',
    '--ide-sidebar': 'var(--bg-panel)',
    '--ide-editor': 'var(--bg-elevated)',
    '--ide-panel': 'var(--bg-panel)',
    '--ide-border': 'var(--border)',
    '--ide-text': 'var(--text)',
    '--ide-muted': 'var(--text-muted)',
    '--ide-accent': 'var(--info)'
  };

  return (
    <div className="ide-root neptor-ide-shell" style={cssVars}>
      {/* TOP IDE BAR (Bolt-style: only neptor brand) */}
      <div className="ide-topbar">
        <div className="ide-top-left">
          <button className="ide-brand-btn" onClick={onHome} title="Back to Home">
            <img src="/neptor-mark.webp" alt="Neptor" />
            <span>neptor</span>
          </button>
          <span className="ide-save-pill"><Check size={12} /> Saved</span>
          <button className="ide-icon-btn" onClick={handleUndo} disabled={histIdx <= 0} title="Undo"><RotateCcw size={14} /></button>
          <button className="ide-icon-btn" onClick={handleRedo} disabled={histIdx >= history.length - 1} title="Redo"><RotateCw size={14} /></button>
        </div>
        <div className="ide-top-center">
          <div className="ide-view-switch">
            <button className={viewMode === 'preview' ? 'active' : ''} onClick={() => setViewMode('preview')}>Preview</button>
            <button className={viewMode === 'code' ? 'active' : ''} onClick={() => setViewMode('code')}>Code</button>
          </div>
        </div>
        <div className="ide-top-right">
          <ThemeToggle mode={mode} onCycle={cycleMode} />
          <button
            className="ide-icon-btn"
            onClick={() => setSideTab('settings')}
            title="Project & Account Settings"
            aria-label="Settings"
          >
            <Settings size={14} />
          </button>
          <button className="ide-publish-btn" onClick={handlePublish} disabled={publishing}>
            <Globe size={13} /> {publishing ? 'Publishing...' : publishedUrl ? 'Published ✓' : 'Publish'}
          </button>
        </div>
      </div>

      {/* 3-PART WORKSPACE: ACTIVITY BAR LEFT, PREVIEW/CODE CENTER, COPILOT RIGHT */}
      <div className="ide-workspace">
        <div className="ide-activity">
          {[
            ['ai', Sparkles, 'AI Prompt'],
            ['files', FolderTree, 'Explorer'],
            ['db', Database, 'Database'],
            ['seo', Search, 'SEO'],
            ['team', Users, 'Team'],
            ['integrations', Plug, 'Integrations'],
            ['settings', Settings, 'Settings']
          ].map(([id, Icon, label]) => (
            <button
              key={id}
              className={sideTab === id ? 'ide-act-btn active' : 'ide-act-btn'}
              onClick={() => setSideTab(id)}
              title={label}
            >
              <Icon size={17} />
            </button>
          ))}
        </div>

        {/* CENTER: EITHER CODE OR PREVIEW */}
        {viewMode === 'code' ? (
          <section className="ide-center">
            <div className="ide-tabs">
              {Object.keys(files).map((fname) => (
                <button
                  key={fname}
                  className={activeFile === fname ? 'ide-tab active' : 'ide-tab'}
                  onClick={() => setActiveFile(fname)}
                >
                  {fname}
                </button>
              ))}
            </div>
            <div className="ide-editor-wrap">
              <div className="ide-gutter" aria-hidden="true">
                {files[activeFile].split('\n').map((_, i) => <div key={i}>{i + 1}</div>)}
              </div>
              <textarea
                className="ide-code-editor"
                value={files[activeFile]}
                onChange={(e) => updateFiles({ ...files, [activeFile]: e.target.value })}
                spellCheck={false}
              />
            </div>
            <div className="ide-terminal">
              <div className="ide-term-head"><Terminal size={12} /> TERMINAL</div>
              <div className="ide-term-logs">
                {termLogs.map((line, i) => <div key={i}>{line}</div>)}
              </div>
              <form onSubmit={runTerminal} className="ide-term-form">
                <span>$</span>
                <input
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder="Type help, status, or clear..."
                />
              </form>
            </div>
          </section>
        ) : (
        <section className={fullscreen ? 'ide-right full' : 'ide-right'}>
          <div className="ide-preview-bar">
            <div className="ide-devices">
              <button className={viewport === '100%' ? 'active' : ''} onClick={() => setViewport('100%')} title="Desktop"><Monitor size={14} /></button>
              <button className={viewport === '768px' ? 'active' : ''} onClick={() => setViewport('768px')} title="Tablet"><Tablet size={14} /></button>
              <button className={viewport === '390px' ? 'active' : ''} onClick={() => setViewport('390px')} title="Mobile"><Smartphone size={14} /></button>
            </div>
            <span className="ide-url">{publishedUrl || 'preview.neptor.local'}</span>
            <div className="ide-preview-actions">
              <button onClick={() => setRefreshKey((k) => k + 1)} title="Refresh"><RefreshCw size={13} /></button>
              <button onClick={openInNewTab} title="Open in new tab"><ExternalLink size={13} /></button>
              <button onClick={() => setFullscreen(!fullscreen)} title="Toggle fullscreen">
                {fullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
              </button>
            </div>
          </div>
          <div className="ide-iframe-wrap">
            <iframe
              key={refreshKey}
              title="Live Website Preview"
              srcDoc={srcDoc}
              sandbox="allow-scripts"
              style={{ width: viewport }}
              className="ide-iframe"
            />
          </div>
        </section>
        )}

        {/* RIGHT SIDEBAR: AI ASSISTANT + ACTIVITY BAR */}
        <aside className="ide-left">
          <div className="ide-side-content">
            {sideTab === 'ai' && (
              <div className="ide-ai-pane">
                <div className="copilot-head">
                  <span><Sparkles size={13} /> NEPTOR COPILOT</span>
                  <button
                    className="copilot-new"
                    onClick={() => setPromptLog([{ role: 'assistant', text: 'Workspace ready. Ask me to change colors, add sections, or update copy.' }])}
                    title="New Chat"
                  >
                    New
                  </button>
                </div>
                <div className="ide-chat-log">
                  {promptLog.map((m, i) => (
                    <div key={i} className={m.role === 'user' ? 'copilot-msg user' : 'copilot-msg'}>
                      <div className="copilot-avatar">
                        {m.role === 'user' ? 'You' : <><Sparkles size={12} /> Copilot</>}
                      </div>
                      <div className="copilot-body">{m.text}</div>
                    </div>
                  ))}
                </div>
                <div className="copilot-composer">
                  <textarea
                    rows={3}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        applyPrompt();
                      }
                    }}
                    placeholder="Ask Copilot to edit code or design..."
                  />
                  <div className="copilot-bar">
                    <span className="copilot-ctx">@workspace · {activeFile}</span>
                    <button className="copilot-send" onClick={() => applyPrompt()} disabled={!prompt.trim()} title="Send (Enter)">
                      <Send size={13} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {sideTab === 'files' && (
              <div className="ide-list-pane">
                <div className="ide-pane-title">EXPLORER</div>
                {Object.keys(files).map((fname) => (
                  <button
                    key={fname}
                    className={activeFile === fname ? 'ide-file-item active' : 'ide-file-item'}
                    onClick={() => setActiveFile(fname)}
                  >
                    {fname}
                  </button>
                ))}
              </div>
            )}

            {sideTab === 'db' && (
              <div className="ide-list-pane">
                <div className="ide-pane-title">DATABASE (SUPABASE)</div>
                <div className="ide-info-card"><b>users</b><span>1,240 rows · Connected</span></div>
                <div className="ide-info-card"><b>orders</b><span>384 rows · Active</span></div>
                <div className="ide-info-card"><b>products</b><span>48 rows · Active</span></div>
              </div>
            )}

            {sideTab === 'seo' && (
              <div className="ide-list-pane">
                <div className="ide-pane-title">SEO SETTINGS</div>
                <label className="ide-label">Title</label>
                <input className="ide-input" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} />
                <label className="ide-label">Description</label>
                <textarea className="ide-input" rows={3} value={seoDesc} onChange={(e) => setSeoDesc(e.target.value)} />
                <div className="ide-seo-preview">
                  <small>neptor.link/chai-co</small>
                  <b>{seoTitle}</b>
                  <p>{seoDesc}</p>
                </div>
              </div>
            )}

            {sideTab === 'team' && (
              <div className="ide-list-pane">
                <div className="ide-pane-title">TEAM</div>
                <div className="ide-info-card"><b>You</b><span>OWNER</span></div>
                <div className="ide-info-card"><b>Aarav M.</b><span>EDITOR</span></div>
              </div>
            )}

            {sideTab === 'integrations' && (
              <div className="ide-list-pane">
                <div className="ide-pane-title">INTEGRATIONS</div>
                <div className="ide-info-card"><b>WhatsApp Cloud</b><span>Connected</span></div>
                <div className="ide-info-card"><b>Razorpay</b><span>Ready</span></div>
                <div className="ide-info-card"><b>Vercel</b><span>Connected</span></div>
              </div>
            )}

            {sideTab === 'settings' && (
              <div className="ide-list-pane">
                <div className="ide-pane-title">PROJECT SETTINGS</div>
                <div className="ide-info-card"><b>Framework</b><span>React + Vite</span></div>
                <div className="ide-info-card"><b>Theme</b><span>{mode}</span></div>
              </div>
            )}
          </div>
        </aside>
      </div>
      <footer className="ide-mini-footer">
        <span>main* · neptor-cafe</span>
        <span>Ln 1, Col 1 · UTF-8 · {activeFile.endsWith('.css') ? 'CSS' : 'HTML'}</span>
      </footer>
    </div>
  );
}
