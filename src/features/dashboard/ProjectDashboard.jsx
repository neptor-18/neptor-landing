import React, { useState } from 'react';
import {
  Plus, Search, Star, LayoutGrid, List, ArrowRight,
  Folder, Trash2, Sparkles, ExternalLink
} from 'lucide-react';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { useThemeMode } from '../../stores/themeStore';
import { useProjectStore } from '../../stores/projectStore';

const CHIPS = ['Fine Dining', 'Café & Bakery', 'Cloud Kitchen', 'Table QR Menu', 'Cocktail Bar', 'Seafood Bistro'];

export default function ProjectDashboard({ onOpenProject, onHome }) {
  const { mode, cycleMode } = useThemeMode();
  const { projects, createProject, toggleStar, deleteProject } = useProjectStore();

  const [navTab, setNavTab] = useState('all'); // all | starred | templates | trash
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All'); // All | Live | Draft
  const [view, setView] = useState('grid'); // grid | list
  const [prompt, setPrompt] = useState('');

  const filtered = projects.filter((p) => {
    if (navTab === 'starred' && !p.starred) return false;
    if (filter !== 'All' && p.status !== filter) return false;
    if (query.trim() && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    const proj = createProject(prompt.trim());
    onOpenProject(proj, prompt.trim());
  };

  return (
    <div className="neptor-ide-shell" style={{ display: 'flex', minHeight: '100vh' }}>
      {/* SLIM SIDEBAR */}
      <aside style={{ width: 240, background: 'var(--bg-panel)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: 16, gap: 16, flexShrink: 0 }}>
        <button onClick={onHome} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: 0, color: 'var(--text)', fontWeight: 800, fontSize: 18, cursor: 'pointer', padding: 0 }}>
          <img src="/neptor-mark.webp" alt="Neptor" style={{ width: 24, height: 24 }} />
          <span>neptor</span>
        </button>

        <button className="neptor-btn-primary" onClick={() => onOpenProject(createProject('New Project'))} style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 13 }}>
          <Plus size={15} /> New project
        </button>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
          {[
            ['all', 'All projects', Folder],
            ['starred', 'Starred', Star],
            ['templates', 'Templates', Sparkles],
            ['trash', 'Trash', Trash2]
          ].map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setNavTab(id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 8, border: 0,
                background: navTab === id ? 'var(--bg-hover)' : 'transparent',
                color: navTab === id ? 'var(--text)' : 'var(--text-muted)',
                fontWeight: navTab === id ? 700 : 500, fontSize: 13, cursor: 'pointer', textAlign: 'left'
              }}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </nav>

        <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-elevated)', border: '1px solid var(--border)', fontSize: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span>142 / 200 credits</span>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: 'var(--border)', overflow: 'hidden' }}>
            <div style={{ width: '71%', height: '100%', background: 'var(--action)' }} />
          </div>
        </div>

        <ThemeToggle mode={mode} onCycle={cycleMode} />
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: '32px 40px', maxWidth: 1120, margin: '0 auto', width: '100%' }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 16px' }}>What restaurant are we launching today?</h1>

        <form onSubmit={handleCreate} style={{ display: 'flex', gap: 10, background: 'var(--bg-panel)', border: '2px solid var(--border-strong)', borderRadius: 12, padding: 8, boxShadow: 'var(--shadow-offset)', marginBottom: 14 }}>
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your restaurant, café, or cloud kitchen..."
            style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', color: 'var(--text)', fontSize: 15, padding: '6px 10px' }}
          />
          <button type="submit" className="neptor-btn-primary" style={{ padding: '10px 18px', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
            Start building <ArrowRight size={15} />
          </button>
        </form>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
          {CHIPS.map((c) => (
            <button
              key={c}
              onClick={() => setPrompt(`Create a ${c.toLowerCase()} restaurant website with digital menu & Table QR`)}
              style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid var(--border)', background: 'var(--bg-elevated)', color: 'var(--text)', fontSize: 12, cursor: 'pointer' }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* TOOLBAR */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-panel)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 10px', width: 260 }}>
            <Search size={14} color="var(--text-muted)" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects..." style={{ border: 0, outline: 'none', background: 'transparent', color: 'var(--text)', fontSize: 13, width: '100%' }} />
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {['All', 'Live', 'Draft'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid var(--border)', background: filter === f ? 'var(--accent)' : 'var(--bg-panel)', color: filter === f ? 'var(--accent-ink)' : 'var(--text)', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                {f}
              </button>
            ))}
            <button onClick={() => setView(view === 'grid' ? 'list' : 'grid')} style={{ padding: 7, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-panel)', color: 'var(--text)', cursor: 'pointer' }} aria-label="Toggle view">
              {view === 'grid' ? <List size={15} /> : <LayoutGrid size={15} />}
            </button>
          </div>
        </div>

        {/* PROJECTS GRID / LIST */}
        <div style={{ display: 'grid', gridTemplateColumns: view === 'grid' ? 'repeat(auto-fill, minmax(280px, 1fr))' : '1fr', gap: 16 }}>
          {filtered.map((p) => (
            <div
              key={p.id}
              onClick={() => onOpenProject(p)}
              style={{
                background: 'var(--bg-panel)', border: '2px solid var(--border-strong)', borderRadius: 12,
                overflow: 'hidden', boxShadow: 'var(--shadow-offset)', cursor: 'pointer',
                display: view === 'list' ? 'flex' : 'block', alignItems: 'center', justifyContent: 'space-between'
              }}
            >
              {view === 'grid' && (
                <img src={p.thumb} alt={p.name} loading="lazy" style={{ width: '100%', height: 140, objectFit: 'cover', display: 'block', borderBottom: '2px solid var(--border-strong)' }} />
              )}
              <div style={{ padding: 14, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <b style={{ fontSize: 15 }}>{p.name}</b>
                  <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 999, background: p.status === 'Live' ? 'var(--info)' : 'var(--bg-elevated)', color: p.status === 'Live' ? '#080808' : 'var(--text)', border: '1px solid var(--border)' }}>{p.status}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{p.lastEdited}</span>
                  <div style={{ display: 'flex', gap: 8 }} onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => toggleStar(p.id)} style={{ background: 'none', border: 0, color: p.starred ? 'var(--accent)' : 'var(--text-muted)', cursor: 'pointer' }} aria-label="Star"><Star size={14} fill={p.starred ? 'currentColor' : 'none'} /></button>
                    <button onClick={() => deleteProject(p.id)} style={{ background: 'none', border: 0, color: 'var(--text-muted)', cursor: 'pointer' }} aria-label="Delete"><Trash2 size={14} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
