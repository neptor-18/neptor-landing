import React, { useState } from 'react';
import {
  Plus, MessageSquare, Send, Sparkles, Globe, Zap,
  ChevronDown, ArrowUpRight, PanelLeft, Check
} from 'lucide-react';
import './v2.css';

const SUGGESTIONS = [
  'Build a modern café website with WhatsApp ordering',
  'Create a fine-dining tasting menu site with table booking',
  'Design a craft bakery & roastery site with daily batch timings',
  'Generate a cloud kitchen storefront with Table QR & UPI checkout'
];

export default function V2Page({ onBack }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [model, setModel] = useState('Neptor-V2');
  const [deepThink, setDeepThink] = useState(true);
  const [whatsappSync, setWhatsappSync] = useState(true);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSend = (text) => {
    const q = (text || input).trim();
    if (!q) return;
    const reply = {
      thought: deepThink
        ? 'Analyzed business intent → Isolated project context → Selected responsive layout & INR-ready components.'
        : null,
      summary: `I've drafted a clean, mobile-first website for "${q}". It includes a hero section, service cards, WhatsApp enquiry flow, and SEO metadata.`,
      previewUrl: 'preview.neptor.link/v2-draft'
    };
    setMessages((prev) => [...prev, { role: 'user', text: q }, { role: 'assistant', ...reply }]);
    if (!text) setInput('');
  };

  return (
    <div className="v2-shell">
      {/* LEFT SIDEBAR */}
      {sidebarOpen && (
        <aside className="v2-sidebar">
          <div className="v2-side-top">
            <div className="v2-brand">
              <img src="/neptor-mark.webp" alt="Neptor" />
              <span>neptor</span>
              <span className="v2-ver">V2</span>
            </div>
            <button className="v2-new-chat" onClick={() => setMessages([])}>
              <Plus size={15} /> New Website
            </button>
          </div>

          <div className="v2-history">
            <div className="v2-hist-label">Recent Restaurants</div>
            {['Chai & Co. Café', 'Bombay Brasserie', 'Kora Woodfire'].map((item) => (
              <button key={item} className="v2-hist-item" onClick={() => handleSend(`Open and update ${item}`)}>
                <MessageSquare size={14} /> <span>{item}</span>
              </button>
            ))}
          </div>

          <div className="v2-side-foot">
            <button className="v2-back-btn" onClick={onBack}>
              ← Back to Classic (v1)
            </button>
          </div>
        </aside>
      )}

      {/* MAIN AREA */}
      <main className="v2-main">
        <header className="v2-topbar">
          <div className="v2-top-left">
            <button className="v2-icon-btn" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
              <PanelLeft size={18} />
            </button>
            <div className="v2-model-pill">
              <select value={model} onChange={(e) => setModel(e.target.value)} aria-label="Select model">
                <option value="Neptor-V2">Neptor-V2</option>
                <option value="Neptor-R1">Neptor-R1 (DeepThink)</option>
              </select>
              <ChevronDown size={14} />
            </div>
          </div>
          <a className="v2-top-cta" href="mailto:hello@neptor.me">
            Deploy <ArrowUpRight size={14} />
          </a>
        </header>

        <div className="v2-center">
          {messages.length === 0 ? (
            <div className="v2-hero">
              <div className="v2-orb">
                <img src="/neptor-mark.webp" alt="Neptor" />
              </div>
              <h1>Hi, I'm Neptor.</h1>
              <p>Describe your restaurant, café, or cloud kitchen—I'll build your menu site, Table QR flow, and sync it with WhatsApp.</p>
            </div>
          ) : (
            <div className="v2-thread">
              {messages.map((m, i) => (
                <div key={i} className={m.role === 'user' ? 'v2-msg user' : 'v2-msg assistant'}>
                  {m.role === 'user' ? (
                    <div className="v2-user-bubble">{m.text}</div>
                  ) : (
                    <div className="v2-ai-bubble">
                      {m.thought && (
                        <div className="v2-thought">
                          <Sparkles size={13} /> <span>Thought for 1.2s: {m.thought}</span>
                        </div>
                      )}
                      <p>{m.summary}</p>
                      <div className="v2-preview-chip">
                        <Globe size={14} />
                        <span>{m.previewUrl}</span>
                        <span className="v2-ready"><Check size={12} /> Ready</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* COMPOSER */}
          <div className="v2-composer-wrap">
            <div className="v2-composer">
              <textarea
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Message Neptor to build or update your website..."
              />
              <div className="v2-composer-bar">
                <div className="v2-toggles">
                  <button
                    className={deepThink ? 'v2-toggle active' : 'v2-toggle'}
                    onClick={() => setDeepThink(!deepThink)}
                  >
                    <Sparkles size={13} /> DeepThink
                  </button>
                  <button
                    className={whatsappSync ? 'v2-toggle active' : 'v2-toggle'}
                    onClick={() => setWhatsappSync(!whatsappSync)}
                  >
                    <Zap size={13} /> WhatsApp Sync
                  </button>
                </div>
                <button className="v2-send" onClick={() => handleSend()} disabled={!input.trim()}>
                  <Send size={15} />
                </button>
              </div>
            </div>

            {messages.length === 0 && (
              <div className="v2-suggestions">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => handleSend(s)}>{s}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
