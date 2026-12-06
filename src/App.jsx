import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Menu, X, Check, Sparkles, Database,
  Lock, Plug, Globe, Search, Layers, Terminal, Smartphone, Gamepad2, MessageCircle, Plus, Minus
} from 'lucide-react';
import LiveEditor from './LiveEditor';
import V2Page from './V2Page';
import ProjectDashboard from './features/dashboard/ProjectDashboard';
import CommunityShowcase from './components/CommunityShowcase';

function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <motion.svg
        className="hero-art-left"
        viewBox="0 0 220 220"
        fill="none"
        animate={{ y: [0, -14, 0], x: [0, 6, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="24" y="24" width="128" height="128" rx="28" fill="#FFF6E3" stroke="#080808" strokeWidth="2.5" />
        <motion.circle
          cx="88"
          cy="88"
          r="42"
          fill="#FFFFFF"
          stroke="#080808"
          strokeWidth="2.5"
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '88px 88px' }}
        />
        <motion.circle
          cx="88"
          cy="88"
          r="64"
          stroke="#080808"
          strokeWidth="1.8"
          strokeDasharray="6 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '88px 88px' }}
        />
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '88px 88px' }}
        >
          <circle cx="88" cy="24" r="7" fill="#E76F51" stroke="#080808" strokeWidth="2" />
        </motion.g>
        <motion.path
          d="M168 36 L174 52 L190 58 L174 64 L168 80 L162 64 L146 58 L162 52 Z"
          fill="#FFF6E3"
          stroke="#080808"
          strokeWidth="2"
          animate={{ scale: [1, 1.24, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '168px 58px' }}
        />
      </motion.svg>

      <motion.svg
        className="hero-art-right"
        viewBox="0 0 240 240"
        fill="none"
        animate={{ y: [0, 14, 0], x: [0, -6, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M40 164 A80 80 0 0 1 200 164 Z" fill="#FFFFFF" stroke="#080808" strokeWidth="2.5" />
        <motion.path
          d="M68 164 A52 52 0 0 1 172 164 Z"
          fill="#FFF6E3"
          stroke="#080808"
          strokeWidth="2.5"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '120px 164px' }}
        />
        <motion.g
          animate={{ rotate: [15, 40, 15], y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '148px 60px' }}
        >
          <rect x="116" y="28" width="64" height="64" rx="14" fill="#FFF6E3" stroke="#080808" strokeWidth="2.5" />
        </motion.g>
        <motion.circle
          cx="62"
          cy="64"
          r="16"
          fill="#FFFFFF"
          stroke="#080808"
          strokeWidth="2.5"
          animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          stroke="#080808"
          strokeWidth="2.5"
          strokeLinecap="round"
          animate={{
            d: [
              'M38 192 Q78 176 118 192 T198 192',
              'M38 192 Q78 208 118 192 T198 192',
              'M38 192 Q78 176 118 192 T198 192'
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>

      <motion.svg
        className="hero-art-orb"
        viewBox="0 0 80 80"
        fill="none"
        animate={{ y: [0, -12, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="40" cy="40" r="24" fill="#FFFFFF" stroke="#080808" strokeWidth="2.2" />
        <circle cx="40" cy="40" r="10" fill="#FFF6E3" stroke="#080808" strokeWidth="2" />
        <circle cx="40" cy="10" r="5" fill="#080808" />
      </motion.svg>

      <motion.svg
        className="hero-art-spark"
        viewBox="0 0 80 80"
        fill="none"
        animate={{ y: [0, 10, 0], scale: [1, 1.16, 1], rotate: [0, -45, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M40 8 L48 32 L72 40 L48 48 L40 72 L32 48 L8 40 L32 32 Z" fill="#FFF6E3" stroke="#080808" strokeWidth="2.2" />
      </motion.svg>
    </div>
  );
}

function CtaArt() {
  return (
    <div className="cta-art-float" aria-hidden="true">
      <motion.svg
        className="cta-art-left"
        viewBox="0 0 140 140"
        fill="none"
        animate={{ y: [0, -12, 0], rotate: [-6, 6, -6] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="24" y="24" width="92" height="92" rx="26" fill="#FFF6E3" stroke="#080808" strokeWidth="2.4" />
        <motion.circle
          cx="70"
          cy="70"
          r="26"
          fill="#FFFFFF"
          stroke="#080808"
          strokeWidth="2.2"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '70px 70px' }}
        />
      </motion.svg>
      <motion.svg
        className="cta-art-right"
        viewBox="0 0 140 140"
        fill="none"
        animate={{ y: [0, 12, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M22 96 A48 48 0 0 1 118 96 Z" fill="#FFFFFF" stroke="#080808" strokeWidth="2.4" />
        <motion.path
          d="M70 14 L76 32 L94 38 L76 44 L70 62 L64 44 L46 38 L64 32 Z"
          fill="#FFF6E3"
          stroke="#080808"
          strokeWidth="2"
          animate={{ rotate: [0, 180, 360], scale: [1, 1.18, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '70px 38px' }}
        />
      </motion.svg>
    </div>
  );
}

const MARQUEE_ITEMS = [
  'WHATSAPP MENU SYNC',
  'TABLE QR ORDERING',
  'INSTANT PREVIEWS',
  'MENU ROLLBACK',
  'INR & UPI BILLING',
  'ZERO COMMISSIONS'
];

function EditorialMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="art-marquee" aria-hidden="true">
      <div className="art-marquee-track">
        {repeated.map((label, idx) => (
          <span className="art-marquee-item" key={`${label}-${idx}`}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M8 0 L10 6 L16 8 L10 10 L8 16 L6 10 L0 8 L6 6 Z" fill="#E76F51" stroke="#080808" strokeWidth="1.2" />
            </svg>
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function StudioSeal() {
  return (
    <div className="studio-seal" aria-hidden="true">
      <motion.svg
        viewBox="0 0 140 140"
        width="96"
        height="96"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id="sealCircle" d="M 70,70 m -48,0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0" />
        </defs>
        <circle cx="70" cy="70" r="64" fill="#FFF6E3" stroke="#080808" strokeWidth="2" />
        <circle cx="70" cy="70" r="34" fill="#FFFFFF" stroke="#080808" strokeWidth="1.8" />
        <text fill="#080808" fontSize="10.2" fontWeight="800" fontFamily="DM Mono, monospace" letterSpacing="2.4">
          <textPath href="#sealCircle">BUILT ON WHATSAPP · FOR RESTAURANTS · </textPath>
        </text>
      </motion.svg>
      <svg className="studio-seal-core" viewBox="0 0 28 28" width="24" height="24" fill="none">
        <path d="M14 2 L17.5 10.5 L26 14 L17.5 17.5 L14 26 L10.5 17.5 L2 14 L10.5 10.5 Z" fill="#E76F51" stroke="#080808" strokeWidth="1.8" />
      </svg>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } }
};

function TypingText({ word, className, caretClassName = 'prompt-caret', ariaLabel, ariaHidden = false }) {
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let delay = deleting ? 70 : 140;
    if (!deleting && count === word.length) delay = 1100;
    else if (deleting && count === 0) delay = 280;

    const timer = setTimeout(() => {
      if (!deleting && count === word.length) setDeleting(true);
      else if (deleting && count === 0) setDeleting(false);
      else setCount((c) => c + (deleting ? -1 : 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [count, deleting, word.length]);

  return (
    <div className={className} aria-label={ariaLabel} aria-hidden={ariaHidden || undefined}>
      <span aria-hidden="true">{word.slice(0, count)}</span>
      <span className={caretClassName} aria-hidden="true" />
    </div>
  );
}

function ScrollWrite({ text, startOffset = 'start 94%', endOffset = 'start 55%' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [startOffset, endOffset]
  });
  const [count, setCount] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    setCount(Math.round(clamped * text.length));
  });

  useEffect(() => {
    const clamped = Math.max(0, Math.min(1, scrollYProgress.get()));
    setCount(Math.round(clamped * text.length));
  }, [scrollYProgress, text.length]);

  const active = count > 0 && count < text.length;

  return (
    <span ref={ref} aria-label={text}>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {active && <span className="scroll-write-caret" />}
        <span className="scroll-write-ghost">{text.slice(count)}</span>
      </span>
    </span>
  );
}

function Nav({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSec, setActiveSec] = useState('product');

  useEffect(() => {
    const ids = ['product', 'solutions', 'community', 'pricing'];
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = 'product';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = id;
      }
      setActiveSec(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goHome = () => { setPage('home'); setOpen(false); };

  return (
    <header className={scrolled && page !== 'editor' ? 'nav-wrap scrolled' : 'nav-wrap'}>
      <a className="brand" href="#top" onClick={goHome}><img src="/neptor-mark.webp" alt="Neptor" /><span>neptor</span></a>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
      <nav className={open ? 'nav-links show' : 'nav-links'}>
        <a href="#product" className={scrolled && activeSec === 'product' ? 'sec-active' : ''} onClick={goHome}>Product</a>
        <a href="#solutions" className={scrolled && activeSec === 'solutions' ? 'sec-active' : ''} onClick={goHome}>Solutions</a>
        <a href="#community" className={scrolled && activeSec === 'community' ? 'sec-active' : ''} onClick={goHome}>Community</a>
        <a href="#pricing" className={scrolled && activeSec === 'pricing' ? 'sec-active' : ''} onClick={goHome}>Pricing</a>
        <a href="#live-editor" className={page === 'editor' ? 'sec-active' : ''} onClick={(e) => { e.preventDefault(); setPage('editor'); setOpen(false); window.scrollTo({ top: 0 }); }}>Live Editor</a>
      </nav>
      <div className="nav-actions">
        <a className="nav-signin" href="#pricing" onClick={goHome}>Sign in</a>
        <a className="nav-cta" href="/app" onClick={(e) => { e.preventDefault(); setPage('app'); setOpen(false); }}>Get Started</a>
      </div>
    </header>
  );
}

const SHOWCASE_DATA = {
  'Fine Dining & Bistros': [
    { title: 'Bombay Brasserie', tag: 'Fine Dining', desc: 'Tasting progression, sommelier notes & table reservations.', color: '#FFFFFF', img: '/images/rest-fine-dining.jpg' },
    { title: 'Tide & Oyster', tag: 'Coastal Seafood', desc: 'Daily catch specials updated directly from the kitchen.', color: '#E76F51', img: '/images/rest-coastal-seafood.jpg' },
    { title: 'Saffron & Ember', tag: 'Modern Indian', desc: 'Hearth-fired plates with private dining & wine pairings.', color: '#FFF6E3', img: '/images/rest-modern-grill.jpg' }
  ],
  'Cafés & Bakeries': [
    { title: 'Chai & Co. Café', tag: 'Specialty Café', desc: 'Neighborhood café with daily brew & pastry updates via WhatsApp.', color: '#FFFFFF', img: '/images/rest-cafe-bakery.jpg' },
    { title: 'Crust & Crumb', tag: 'Craft Bakery', desc: 'Live oven batch timings, pre-orders & sourdough drops.', color: '#E76F51', img: 'https://lh3.googleusercontent.com/aida/ALJJyrB1NdP8VtHFQJcyyX1iYphrEQIAr-DVD83Hiig8oD1VwSFxYARxOaKUUo25OwfXr8grzciEWkyQzkLTNOWD7XyY9Q84g-A2acakSvK9jY8C8PWKxD8Gkj_LxoB7wE1w1nMjTTp9GUoXK8VUSaU3htQilGlSTFH1nfeyzPmRkXrwN15_Zam21KXmWsbq_CncdPskuEjl3thzQiKVs5lBFaxzFhrKLu3DRJrsbiVJv2JzK6VMW_o' },
    { title: 'Kora Roastery', tag: 'Farm-to-Table', desc: 'Seasonal brunch menu with harvest story & table booking.', color: '#FFF6E3', img: 'https://lh3.googleusercontent.com/aida/ALJJyrA97serlL7S7RIeMmqRKN7dEGQcvxN0k0rQrrA13t0cmSX-dAAbZa_DZx-3ujpEFKDLfoZsTNX6yIuycFh_h8oWkjimoxlG50_ya-yvvQDI6SLMsChHAYd-agULA_xukbiGWOGP-imrosiF59EbkpGPEW52rdkVnBjBzx2y9-0xJMWXa4kRw28vCNgn27CIju4WLO1Ve-paC7ealImnerrCbI-9BEqtz1xwLP0UfLkL6xB_5myR4SlL' }
  ],
  'Cloud Kitchens & QSR': [
    { title: 'Slice & Ember', tag: 'Woodfire Street Food', desc: 'High-contrast quick menu with instant WhatsApp bag checkout.', color: '#E76F51', img: '/images/rest-street-food.jpg' },
    { title: 'BowlCraft Express', tag: 'Cloud Kitchen', desc: 'Zero-commission direct delivery with live kitchen tracker.', color: '#FFFFFF', img: 'https://lh3.googleusercontent.com/aida/ALJJyrA5P1YIO0tfPZWsWxJjZU8eR1PNA6WkwJQu9Ve-ycvBN9exl5dODyiYoLZRRefH9BMRxsLsnSRQLovWo1U_pUpRgl_M1uxGQY0kGRzFGO6IgkTutETiMjxjvkcjuQisfo8PYMu_PHvXr1stDHFWvm6jHU4Kd6jFR1IdWFFxYyRFJpqu6ty1LZ1qh3wCjNjaVJa_dsHGmnyCHf72tnG5dOjgyXWMJmiWacPnJEw14DWU3FhpMi_eeNI' },
    { title: 'Seoul Street Grill', tag: 'Modern K-BBQ', desc: 'Tabletop grill combos, spice levels & Table QR ordering.', color: '#FFF6E3', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAVEHUdYTwLfPudElXTFkMV_ouwd2k87sHcKbh3B7xE5J_xAK2xkeLpq58EdYFCAj7flD1D0G_-z4meYZtOy52ce2WbXOwtre8pPgBnwEjzfo3JnzV5dRBwITZLPGF5DNtzQ-9s5dc9gh3MyvvpeJmugw9QLuniYsRPHiH5z0JB40nBSYTHoMesJhrZvhZDUm8DQ5h-eX9DQjuCmZ5MTn3e9wgGwyGA-Jzlfad8ONLxOFHSUlChgQ' }
  ],
  'Bars & Lounges': [
    { title: 'Vinyl & Velvet', tag: 'Listening Bar', desc: 'Analog cocktail list, vinyl schedule & booth reservations.', color: '#FFFFFF', img: '/images/rest-cocktail-lounge.jpg' },
    { title: 'Cantina Sol', tag: 'Tapas & Mezcal', desc: 'Late-night small plates, agave flights & live music nights.', color: '#E76F51', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDQW6iNeoOTtswmwU7L2f99KHF97ob58dGM-hCMSFa6zGLz7IbmwzBMhd2ODt2t0gkXk4GuAnYDnva7Q2pslyicveIna2Z8M4dXjrGk3qBSnPJYplhTOsA0R7YYC_vg42iY6pKBWn6uVYCHwaHMiHd1ATSZDFOZf_Om8c0pebY_7K6A00MHh2IWVybz6mGMUTkraGe6UrJMQLXSJnSIkOv-gSkdJLzdTMHrv679aJiohSR3' },
    { title: 'Amalfi Courtyard', tag: 'Aperitivo Terrace', desc: 'Sunlit patio dining with spritz pairings & QR table tabs.', color: '#FFF6E3', img: 'https://lh3.googleusercontent.com/aida/ALJJyrC5DDSi9dyEr0lcHPLPoxueWpbp99IX02hXRUKQ_R5GTyCH7F59cxenLryqV0ge_mut0A3a0h1GySqCKRzf5Ao6rOMLAsybyT0Oo8u0n2hEYpLqt3qqsFdbp0-DHOp8LDM1CfiN3KGPufFa4rhSn72BJOoDtet2IkUYFizHNJhNYseFevfDTJOm0Ux40oPoLGGNRXm5wyKbQbTzSf1MchA4IU3_juUo7Dbs5vKvD0swoc5SpuRS' }
  ]
};

const FEATURES = [
  { title: 'Run multiple outlets without mixing menus.', desc: 'Neptor isolates every restaurant outlet, digital menu, Table QR flow, and photo gallery in its own workspace.', cta: 'Launch a restaurant', icon: Sparkles, mockupTitle: 'Outlet & Menu Isolation', mockupBadge: 'Zero Mix-ups', items: ['CREATE_RESTAURANT_SITE resolved', 'Scoped to Chai & Co. — Indiranagar', 'Separate Dine-in & Delivery menus'] },
  { title: 'WhatsApp-first, synced with your kitchen & web.', desc: 'Send a photo of today’s specials, mark dishes sold out, or update prices on WhatsApp—synced instantly to your site.', cta: 'See menu sync', icon: Database, mockupTitle: 'Live Menu & Kitchen Sync', mockupBadge: 'WhatsApp + Web', items: ['PDF or photo menu imported', '86’d dishes hidden in seconds', 'Table QR & website stay in sync'] },
  { title: 'Private preview before guests see it.', desc: 'Every menu edit, seasonal dish, or price update arrives as a private preview link for owner approval before going live.', cta: 'Preview flow', icon: Lock, mockupTitle: 'Chef & Owner Approval', mockupBadge: 'Preview Ready', items: ['Menu prices & allergens verified', 'Mobile Table QR layout OK', 'Awaiting owner approval'] },
  { title: 'Version history for seasonal & festive menus.', desc: 'Switch effortlessly between Weekend Brunch, Festive Tasting, and Regular Menus with instant 1-click rollback.', cta: 'Explore versions', icon: Plug, mockupTitle: 'Menu Version History', mockupBadge: 'Safe Releases', items: ['v3 — Monsoon Tasting Menu', 'v2 — Currently Live Dinner', '1-click menu rollback ready'] },
  { title: 'Zero aggregator commissions & INR billing.', desc: 'Keep 100% of direct orders and table bookings. Accept UPI and Razorpay directly with transparent INR plans.', cta: 'View pricing', icon: Globe, mockupTitle: 'Direct Order Ledger', mockupBadge: '0% Commission', items: ['Direct UPI & card checkout', 'No 30% delivery app cut', 'Automated GST invoices'] },
  { title: 'Built-in local SEO & restaurant domains.', desc: 'Rank for local dining searches with structured menu schema, Google Maps embeds, hours, and automatic SSL.', cta: 'Check SEO', icon: Search, mockupTitle: 'Restaurant SEO & Domain', mockupBadge: '100/100 Score', items: ['Custom .in / .com + SSL active', 'Menu & openingHours schema valid', 'Google Reserve & Maps linked'] }
];

export default function App() {
  const [page, setPage] = useState(() => {
    if (window.location.pathname === '/v2') return 'v2';
    if (window.location.pathname === '/app') return 'app';
    return 'home';
  });
  const [prompt, setPrompt] = useState('');
  const [submittedPrompt, setSubmittedPrompt] = useState('');
  const [category, setCategory] = useState('Fine Dining & Bistros');
  const [annual, setAnnual] = useState(false);
  const [faq, setFaq] = useState(0);
  const [editorProject, setEditorProject] = useState(null);

  const faqs = [
    ['How do WhatsApp menu updates work?', 'Simply text changes or send a photo of your printed menu or specials board on WhatsApp. Neptor updates your website and Table QR menu, then sends a private preview link for your approval.'],
    ['Do you charge commission on food orders or bookings?', 'Never. Direct takeaway, delivery orders, and table reservations carry 0% aggregator commission—only your flat monthly INR plan.'],
    ['Can we connect our restaurant’s custom domain?', 'Yes. Starter and Pro plans include custom domain mapping (.in, .com, etc.) with automatic SSL and local restaurant SEO metadata.']
  ];

  if (page === 'v2') {
    return <V2Page onBack={() => { window.history.pushState({}, '', '/'); setPage('home'); }} />;
  }

  if (page === 'app') {
    return (
      <ProjectDashboard
        onHome={() => { window.history.pushState({}, '', '/'); setPage('home'); }}
        onOpenProject={() => setPage('editor')}
      />
    );
  }

  return (
    <div className="app" id="top">
      {page !== 'editor' && <Nav page={page} setPage={setPage} />}
      <main>
        {page === 'editor' ? (
          <LiveEditor
            key={editorProject?.slug || 'default'}
            initialProject={editorProject}
            onHome={() => { setEditorProject(null); setPage('home'); }}
          />
        ) : (
          <>
            <section className="hero">
              <HeroArt />
              <div className="container hero-inner">
                <div className="hero-badge">AI-powered restaurant website &amp; menu builder</div>
                <h1>Build your restaurant.<br />Update on WhatsApp.</h1>
                <p className="hero-sub">Create, manage, and publish restaurant websites, digital Table QR menus, reservations, and direct ordering—built for Indian restaurants, cafés, bakeries, and cloud kitchens.</p>
                <div className="prompt-stage" id="hero-prompt">
                  <TypingText word="Neptor....!" className="prompt-brand" ariaLabel="Neptor" />
                  <form className="prompt-box" onSubmit={(e) => { e.preventDefault(); if (prompt.trim()) setSubmittedPrompt(prompt.trim()); }}>
                    <textarea
                      rows={3}
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          if (prompt.trim()) setSubmittedPrompt(prompt.trim());
                        }
                      }}
                      placeholder="Describe your restaurant, cuisine, or menu style..."
                    />
                    <div className="prompt-box-footer">
                      <button type="submit" className="prompt-btn">Start building <ArrowRight size={16} /></button>
                    </div>
                  </form>
                  {submittedPrompt && <div className="prompt-feedback"><Sparkles size={14} /> Generating restaurant preview for: <b>“{submittedPrompt}”</b></div>}
                </div>
                <div className="hero-integrations">
                  <span><Layers size={13} /> WhatsApp Menu Sync</span>
                  <span><Terminal size={13} /> Table QR &amp; Ordering</span>
                  <span><Smartphone size={13} /> 0% Commission INR</span>
                  <span><Gamepad2 size={13} /> Custom Domains</span>
                </div>
              </div>
              <div className="hero-wave" aria-hidden="true">
                <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
                  <motion.path fill="#FFFDF9" animate={{ d: ['M0,40 C320,95 620,0 960,52 C1180,84 1340,24 1440,38 L1440,90 L0,90 Z', 'M0,55 C360,10 680,88 1020,30 C1220,5 1360,65 1440,48 L1440,90 L0,90 Z', 'M0,40 C320,95 620,0 960,52 C1180,84 1340,24 1440,38 L1440,90 L0,90 Z'] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} />
                </svg>
              </div>
            </section>

            <EditorialMarquee />

            <section className="showcase-section" id="product">
              <div className="container">
                <div className="showcase-eyebrow"><span>RESTAURANT TEMPLATES · LIVE WHATSAPP MENU SYNC</span></div>
                <div className="category-pills">
                  {Object.keys(SHOWCASE_DATA).map((cat) => (
                    <button key={cat} className={category === cat ? 'cat-pill active' : 'cat-pill'} onClick={() => setCategory(cat)}>{cat}</button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={category} className="showcase-grid" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                    {SHOWCASE_DATA[category].map((item, idx) => (
                      <div className="showcase-card" key={item.title}>
                        <span className="card-proof-index" aria-hidden="true">0{idx + 1}</span>
                        <div className="showcase-thumb" style={{ background: item.color }}>
                          <img src={item.img} alt={item.title} loading="lazy" />
                        </div>
                        <div className="showcase-body"><span className="showcase-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.desc}</p></div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>

            <section className="features-wrap" id="solutions">
              <div className="container">
                {FEATURES.map((feat, i) => {
                  const Icon = feat.icon;
                  return (
                    <motion.div key={feat.title} className={i % 2 === 1 ? 'feature-row reverse' : 'feature-row'} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                      <div className="feature-text">
                        <div className="feature-meta-row">
                          <div className="feature-icon-badge"><Icon size={18} /></div>
                          <span className="feature-step-num">0{i + 1}</span>
                        </div>
                        <h2><ScrollWrite text={feat.title} /></h2>
                        <p><ScrollWrite text={feat.desc} startOffset="start 92%" endOffset="start 50%" /></p>
                        <a href="#hero-prompt" className="feature-cta">{feat.cta} <ArrowUpRight size={15} /></a>
                      </div>
                      <div className="feature-visual">
                        <div className="mockup-stage">
                          <div className="mockup-backdrop" aria-hidden="true" />
                          <div className="mockup-card">
                            <div className="mockup-head"><span>{feat.mockupTitle}</span><span className="mockup-pill">{feat.mockupBadge}</span></div>
                            <div className="mockup-list">{feat.items.map((line) => <div className="mockup-item" key={line}><Check size={14} /> <span>{line}</span></div>)}</div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            <section className="customers-section" id="customers">
              <div className="container">
                <div className="customers-head-wrap">
                  <div className="section-center-head">
                    <h2><ScrollWrite text="Kitchens & cafés built with Neptor." /></h2>
                    <p><ScrollWrite text="Explore live restaurant websites, Table QR menus, and reservations updated through WhatsApp." startOffset="start 92%" endOffset="start 50%" /></p>
                  </div>
                  <StudioSeal />
                </div>
                <div className="customers-grid">
                  {[
                    { name: 'Chai & Co. Café', city: 'Bengaluru', type: 'Café & Bakery', img: '/images/rest-cafe-bakery.jpg', url: 'https://chaiandco.neptor.link' },
                    { name: 'Bombay Brasserie', city: 'Mumbai', type: 'Fine Dining', img: '/images/rest-fine-dining.jpg', url: 'https://bombaybrasserie.neptor.link' },
                    { name: 'Kora Woodfire', city: 'Delhi', type: 'Sourdough & Pizza', img: '/images/rest-street-food.jpg', url: 'https://korawoodfire.neptor.link' },
                    { name: 'Tide & Oyster', city: 'Goa', type: 'Coastal Seafood', img: '/images/rest-coastal-seafood.jpg', url: 'https://tideoyster.neptor.link' }
                  ].map((c) => (
                    <div className="customer-card" key={c.name}>
                      <div className="customer-left">
                        <img className="customer-avatar" src={c.img} alt={c.name} loading="lazy" />
                        <div className="customer-meta">
                          <span className="customer-tag"><span className="live-dot" aria-hidden="true" /> {c.type} · {c.city}</span>
                          <h3>{c.name}</h3>
                        </div>
                      </div>
                      <a className="customer-link" href={c.url} target="_blank" rel="noopener noreferrer">
                        Visit Demo <ArrowUpRight size={14} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <CommunityShowcase
              ScrollWrite={ScrollWrite}
              onRemixDesign={(proj) => {
                setEditorProject(proj);
                setPage('editor');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onUsePrompt={(text) => {
                setPrompt(text);
                setSubmittedPrompt(text);
                const el = document.getElementById('hero-prompt');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
            />

            <section className="pricing-section" id="pricing">
              <div className="container">
                <div className="section-center-head">
                  <h2><ScrollWrite text="Simple, transparent pricing." /></h2>
                  <div className="billing-toggle">
                    <button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button>
                    <button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>Annual <span className="free-tag">2 months free</span></button>
                  </div>
                </div>
                <div className="pricing-grid">
                  <div className="price-card"><h3>Free</h3><div className="price-val">₹0<span>/month</span></div><p>For single cafés &amp; pop-ups.</p><ul><li><Check size={14} /> 1 restaurant website</li><li><Check size={14} /> AI menu &amp; prompt builder</li><li><Check size={14} /> Neptor subdomain</li><li><Check size={14} /> WhatsApp menu updates</li><li><Check size={14} /> Basic restaurant SEO</li></ul><a href="#hero-prompt" className="price-btn">Get Started</a></div>
                  <div className="price-card featured"><div className="popular-tag">Most Popular</div><h3>Starter</h3><div className="price-val">₹{annual ? '165' : '199'}<span>/month</span></div><p>For growing restaurants &amp; bakeries.</p><ul><li><Check size={14} /> Up to 5 outlets or menus</li><li><Check size={14} /> Custom domains &amp; SSL</li><li><Check size={14} /> Table QR &amp; reservation flow</li><li><Check size={14} /> Immutable menu history</li><li><Check size={14} /> 0% commission direct orders</li></ul><a href="#hero-prompt" className="price-btn">Start Starter</a></div>
                  <div className="price-card"><h3>Pro</h3><div className="price-val">₹{annual ? '415' : '499'}<span>/month</span></div><p>For hospitality groups &amp; cloud kitchens.</p><ul><li><Check size={14} /> Multi-brand kitchen workspaces</li><li><Check size={14} /> Outlet manager permissions</li><li><Check size={14} /> Priority AI menu updates</li><li><Check size={14} /> POS &amp; WhatsApp order sync</li><li><Check size={14} /> GST invoicing &amp; support</li></ul><a href="#hero-prompt" className="price-btn">Go Pro</a></div>
                </div>
                <p className="trust-line">UPI, cards and net banking accepted. Billed in INR.</p>
                <div className="faq-wrap">
                  {faqs.map((f, i) => (
                    <div className="faq-item" key={f[0]}>
                      <button onClick={() => setFaq(faq === i ? -1 : i)}><span>{f[0]}</span>{faq === i ? <Minus size={16} /> : <Plus size={16} />}</button>
                      {faq === i && <p>{f[1]}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="final-cta" id="get-started">
              <CtaArt />
              <motion.svg
                className="cta-art-rings"
                viewBox="0 0 600 600"
                fill="none"
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              >
                <circle cx="300" cy="300" r="260" stroke="#080808" strokeWidth="1.5" strokeDasharray="10 12" />
                <circle cx="300" cy="300" r="200" stroke="#080808" strokeWidth="1.5" strokeDasharray="4 10" />
                <circle cx="300" cy="300" r="140" stroke="#080808" strokeWidth="1.2" />
              </motion.svg>
              <div className="container final-cta-inner">
                <h2>
                  <ScrollWrite text="So, what do you" startOffset="start 96%" endOffset="end 92%" />
                  <br />
                  <span className="cta-highlight">
                    <ScrollWrite text="want to build?" startOffset="start 96%" endOffset="end 96%" />
                  </span>
                </h2>
                <a href="#hero-prompt" className="final-cta-btn">Start building <ArrowRight size={18} /></a>
              </div>
            </section>
          </>
        )}
      </main>
      {page !== 'editor' && (
        <footer className="footer" id="resources">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-col"><h4>Product</h4><a href="#solutions">Features</a><a href="#pricing">Pricing</a><a href="#solutions">How It Works</a><a href="#hero-prompt">WhatsApp Menu Builder</a><a href="#product">Restaurant Templates</a></div>
              <div className="footer-col"><h4>Restaurant Types</h4><a href="#product">Fine Dining &amp; Bistros</a><a href="#product">Cafés &amp; Bakeries</a><a href="#product">Cloud Kitchens &amp; QSR</a><a href="#community">Bars &amp; Lounges</a><a href="#solutions">PDF Menu → Website</a></div>
              <div className="footer-col"><h4>Resources</h4><a href="#community">Community Designs</a><a href="#resources">Help Center</a><a href="#community">Table QR Flows</a><a href="https://status.neptor.me" target="_blank" rel="noopener noreferrer">Service Status</a><a href="#product">Changelog</a></div>
              <div className="footer-col"><h4>Company</h4><a href="#top">About Neptor</a><a href="#customers">Restaurant Stories</a><a href="mailto:hello@neptor.me">hello@neptor.me</a><a href="#product">Hospitality Groups</a></div>
              <div className="footer-col"><h4>Legal &amp; Trust</h4><a href="#resources">Privacy Policy</a><a href="#resources">Terms of Service</a><a href="#resources">DPDP Compliance</a><a href="#resources">Refund Policy</a><a href="#hero-prompt">Launch Your Restaurant</a></div>
            </div>
            <div className="footer-bottom">
              <span>EN / India</span>
              <span>© 2026 Neptor. All rights reserved.</span>
            </div>
          </div>
          <TypingText word="neptor....." className="footer-giant" caretClassName="footer-caret" ariaHidden />
        </footer>
      )}
      <a className="wa-float" href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M16.01 3C8.83 3 3 8.83 3 16.01c0 2.53.73 4.9 1.98 6.91L3.36 29l6.26-1.64A12.94 12.94 0 0 0 16.01 29C23.18 29 29 23.18 29 16.01 29 8.83 23.18 3 16.01 3zm0 23.62c-2.06 0-4.08-.56-5.84-1.61l-.42-.25-3.71.97.99-3.62-.27-.44A10.56 10.56 0 0 1 5.4 16c0-5.85 4.76-10.61 10.61-10.61 5.85 0 10.61 4.76 10.61 10.61 0 5.85-4.76 10.62-10.61 10.62zm5.82-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </a>
    </div>
  );
}
