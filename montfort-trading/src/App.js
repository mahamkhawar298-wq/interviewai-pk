import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';

// ============================================================
// GLOBAL STYLES — injected once
// ============================================================
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:wght@200;300;400;500&family=Bebas+Neue&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --gold: #c9a84c;
    --gold2: #e8c76a;
    --gold-dim: rgba(201,168,76,0.15);
    --dark0: #050507;
    --dark1: #0a0a0f;
    --dark2: #0f0f18;
    --dark3: #141420;
    --dark4: #1a1a28;
    --text: rgba(255,255,255,0.85);
    --text-dim: rgba(255,255,255,0.45);
    --text-hint: rgba(255,255,255,0.2);
    --border: rgba(255,255,255,0.06);
    --border-gold: rgba(201,168,76,0.3);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--dark0);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-weight: 300;
    overflow-x: hidden;
    cursor: none;
  }

  /* ── CUSTOM CURSOR ── */
  .cursor-dot {
    position: fixed; top: 0; left: 0; width: 8px; height: 8px;
    background: var(--gold); border-radius: 50%;
    pointer-events: none; z-index: 9999;
    transform: translate(-50%, -50%);
    transition: width 0.2s, height 0.2s, background 0.2s;
    mix-blend-mode: difference;
  }
  .cursor-ring {
    position: fixed; top: 0; left: 0; width: 38px; height: 38px;
    border: 1px solid rgba(201,168,76,0.6); border-radius: 50%;
    pointer-events: none; z-index: 9998;
    transform: translate(-50%, -50%);
    transition: width 0.3s cubic-bezier(.23,1,.32,1), height 0.3s cubic-bezier(.23,1,.32,1), border-color 0.3s;
  }
  .cursor-dot.hover { width: 16px; height: 16px; background: var(--gold2); }
  .cursor-ring.hover { width: 56px; height: 56px; border-color: var(--gold); }

  /* ── LOADER ── */
  .loader {
    position: fixed; inset: 0; background: var(--dark0);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    z-index: 10000; overflow: hidden;
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .loader.out { opacity: 0; transform: scale(1.05); pointer-events: none; }
  .loader-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(48px, 8vw, 96px);
    font-weight: 300; letter-spacing: 0.3em; color: white;
    animation: fadeInUp 0.8s ease both;
  }
  .loader-logo span { color: var(--gold); font-style: italic; }
  .loader-line {
    width: 0; height: 1px; background: var(--gold);
    margin-top: 24px;
    animation: expandLine 1.2s 0.4s cubic-bezier(.23,1,.32,1) both;
  }
  .loader-sub {
    font-size: 11px; letter-spacing: 0.4em; color: var(--text-dim);
    margin-top: 16px; text-transform: uppercase;
    animation: fadeInUp 0.8s 0.6s ease both;
  }
  @keyframes expandLine { to { width: 200px; } }
  @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }

  /* ── PARTICLES ── */
  .particles-canvas {
    position: absolute; inset: 0; width: 100%; height: 100%;
    pointer-events: none;
  }

  /* ── NAVBAR ── */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    display: flex; align-items: center; justify-content: space-between;
    padding: 28px 60px;
    transition: all 0.5s cubic-bezier(.23,1,.32,1);
  }
  .navbar.scrolled {
    padding: 16px 60px;
    background: rgba(5,5,7,0.92);
    backdrop-filter: blur(24px);
    border-bottom: 1px solid var(--border-gold);
  }
  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px; font-weight: 300; letter-spacing: 0.2em;
    color: white; text-decoration: none;
    text-transform: uppercase;
  }
  .nav-logo span { color: var(--gold); font-style: italic; }
  .nav-links { display: flex; gap: 40px; list-style: none; }
  .nav-links a {
    font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase;
    color: var(--text-dim); text-decoration: none;
    position: relative; transition: color 0.3s;
  }
  .nav-links a::after {
    content: ''; position: absolute; bottom: -4px; left: 0;
    width: 0; height: 1px; background: var(--gold);
    transition: width 0.4s cubic-bezier(.23,1,.32,1);
  }
  .nav-links a:hover, .nav-links a.active { color: var(--gold); }
  .nav-links a:hover::after, .nav-links a.active::after { width: 100%; }
  .nav-cta {
    border: 1px solid var(--border-gold) !important;
    padding: 8px 20px !important; color: var(--gold) !important;
    transition: background 0.3s, color 0.3s !important;
  }
  .nav-cta:hover { background: var(--gold) !important; color: #000 !important; }
  .nav-cta::after { display: none !important; }
  .hamburger {
    display: none; flex-direction: column; gap: 5px; background: none;
    border: none; cursor: none; padding: 8px;
  }
  .hamburger span { display: block; width: 24px; height: 1px; background: var(--text); }

  /* ── HERO ── */
  .hero {
    position: relative; min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    overflow: hidden;
  }
  .hero-3d-scene {
    position: absolute; inset: 0; perspective: 1000px;
    pointer-events: none;
  }
  .hero-3d-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    transform: rotateX(60deg) translateZ(-200px) scale(2.5) translateY(20%);
    transform-origin: center bottom;
    animation: gridDrift 20s linear infinite;
  }
  @keyframes gridDrift {
    from { background-position: 0 0; }
    to { background-position: 0 60px; }
  }
  .hero-orb {
    position: absolute; border-radius: 50%; filter: blur(80px);
    pointer-events: none; animation: orbFloat 8s ease-in-out infinite;
  }
  .hero-orb-1 {
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(201,168,76,0.12), transparent 70%);
    top: -20%; right: -10%;
    animation-delay: 0s;
  }
  .hero-orb-2 {
    width: 400px; height: 400px;
    background: radial-gradient(circle, rgba(100,80,200,0.08), transparent 70%);
    bottom: -10%; left: -5%;
    animation-delay: -3s;
  }
  @keyframes orbFloat {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(30px, -20px) scale(1.05); }
    66% { transform: translate(-20px, 15px) scale(0.95); }
  }
  .hero-content {
    position: relative; z-index: 2; text-align: center;
    max-width: 1100px; padding: 0 40px;
  }
  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 16px;
    margin-bottom: 32px;
    animation: fadeInUp 1s 0.3s ease both;
  }
  .hero-eyebrow-line { width: 40px; height: 1px; background: var(--gold); }
  .hero-eyebrow-text {
    font-size: 11px; letter-spacing: 0.35em; text-transform: uppercase;
    color: var(--gold);
  }
  .hero-h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(72px, 10vw, 160px);
    font-weight: 300; line-height: 0.9;
    letter-spacing: -0.02em;
    animation: heroReveal 1.2s 0.5s cubic-bezier(.23,1,.32,1) both;
  }
  .hero-h1 .italic { font-style: italic; color: var(--gold); }
  @keyframes heroReveal {
    from { opacity: 0; transform: translateY(60px) skewY(3deg); clip-path: inset(100% 0 0 0); }
    to { opacity: 1; transform: none; clip-path: inset(0% 0 0 0); }
  }
  .hero-sub {
    font-size: 16px; line-height: 1.8; color: var(--text-dim);
    max-width: 600px; margin: 32px auto 48px;
    animation: fadeInUp 1s 0.8s ease both;
  }
  .hero-btns {
    display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;
    animation: fadeInUp 1s 1s ease both;
  }
  .btn-primary {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 16px 40px;
    background: var(--gold); color: #000;
    font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase;
    font-weight: 500; text-decoration: none;
    transition: all 0.4s cubic-bezier(.23,1,.32,1);
    position: relative; overflow: hidden;
  }
  .btn-primary::before {
    content: ''; position: absolute; inset: 0;
    background: var(--gold2);
    transform: translateX(-100%);
    transition: transform 0.4s cubic-bezier(.23,1,.32,1);
  }
  .btn-primary:hover::before { transform: translateX(0); }
  .btn-primary span { position: relative; }
  .btn-secondary {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 15px 40px;
    border: 1px solid var(--border-gold); color: var(--gold);
    font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase;
    font-weight: 500; text-decoration: none;
    transition: all 0.4s cubic-bezier(.23,1,.32,1);
  }
  .btn-secondary:hover { background: var(--gold-dim); }

  .hero-scroll {
    position: absolute; bottom: 40px; left: 50%;
    transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    animation: fadeInUp 1s 1.4s ease both;
  }
  .hero-scroll span { font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--text-hint); }
  .hero-scroll-line {
    width: 1px; height: 60px; background: linear-gradient(to bottom, var(--gold), transparent);
    animation: scrollPulse 2s ease-in-out infinite;
  }
  @keyframes scrollPulse {
    0%, 100% { opacity: 0.3; transform: scaleY(0.8); }
    50% { opacity: 1; transform: scaleY(1); }
  }

  /* ── TICKER ── */
  .ticker { overflow: hidden; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); background: var(--dark2); padding: 14px 0; }
  .ticker-track { display: flex; gap: 0; animation: tickerScroll 30s linear infinite; white-space: nowrap; }
  .ticker-item { font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; color: var(--text-dim); padding: 0 32px; }
  .ticker-dot { color: var(--gold); margin-left: 32px; }
  @keyframes tickerScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }

  /* ── SECTIONS ── */
  .section { padding: 140px 0; }
  .section-inner { max-width: 1280px; margin: 0 auto; padding: 0 60px; }
  .section-label { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
  .section-label-line { width: 32px; height: 1px; background: var(--gold); }
  .section-label-text { font-size: 10px; letter-spacing: 0.35em; text-transform: uppercase; color: var(--gold); }
  .section-h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(40px, 5vw, 80px);
    font-weight: 300; line-height: 1.05; letter-spacing: -0.01em;
    margin-bottom: 24px;
  }
  .section-h2 .italic { font-style: italic; color: var(--gold); }
  .section-body { font-size: 16px; line-height: 1.9; color: var(--text-dim); max-width: 640px; }
  .gold-bar { width: 48px; height: 1px; background: var(--gold); margin: 24px 0; }

  /* ── REVEAL ANIMATIONS ── */
  .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.9s cubic-bezier(.23,1,.32,1), transform 0.9s cubic-bezier(.23,1,.32,1); }
  .reveal.in { opacity: 1; transform: none; }
  .reveal-l { opacity: 0; transform: translateX(-50px); transition: opacity 0.9s cubic-bezier(.23,1,.32,1), transform 0.9s cubic-bezier(.23,1,.32,1); }
  .reveal-l.in { opacity: 1; transform: none; }
  .reveal-r { opacity: 0; transform: translateX(50px); transition: opacity 0.9s cubic-bezier(.23,1,.32,1), transform 0.9s cubic-bezier(.23,1,.32,1); }
  .reveal-r.in { opacity: 1; transform: none; }
  .d1 { transition-delay: 0.1s !important; }
  .d2 { transition-delay: 0.2s !important; }
  .d3 { transition-delay: 0.3s !important; }
  .d4 { transition-delay: 0.4s !important; }
  .d5 { transition-delay: 0.5s !important; }

  /* ── ABOUT ── */
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 100px; align-items: center; }
  .about-img-wrap { position: relative; }
  .about-img-frame {
    position: relative; aspect-ratio: 4/5; overflow: hidden;
    transform-style: preserve-3d;
  }
  .about-img-frame img { width: 100%; height: 100%; object-fit: cover; }
  .about-img-frame::before {
    content: ''; position: absolute; inset: -1px;
    border: 1px solid var(--border-gold);
    transform: translate(16px, 16px); z-index: -1;
    transition: transform 0.5s cubic-bezier(.23,1,.32,1);
  }
  .about-img-frame:hover::before { transform: translate(8px, 8px); }
  .about-img-badge {
    position: absolute; bottom: -20px; right: -20px;
    background: var(--gold); color: #000;
    padding: 20px 24px; max-width: 200px;
    font-size: 12px; font-weight: 500; line-height: 1.5;
    letter-spacing: 0.05em;
  }
  .about-stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 32px; margin-top: 60px; }
  .stat-num { font-family: 'Cormorant Garamond', serif; font-size: 48px; font-weight: 300; color: var(--gold); line-height: 1; }
  .stat-label { font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--text-dim); margin-top: 8px; }

  /* ── DIVISIONS ── */
  .divisions-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 2px; margin-top: 80px; }
  .division-card {
    position: relative; padding: 48px 36px; overflow: hidden;
    background: var(--dark2); text-decoration: none; color: inherit;
    transition: all 0.5s cubic-bezier(.23,1,.32,1);
    display: flex; flex-direction: column; min-height: 420px;
    border: 1px solid var(--border);
  }
  .division-card::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(201,168,76,0.08), transparent);
    opacity: 0; transition: opacity 0.5s;
  }
  .division-card:hover::before { opacity: 1; }
  .division-card:hover { border-color: var(--border-gold); transform: translateY(-8px); }
  .division-card:hover .division-img { opacity: 0.15; }
  .division-img {
    position: absolute; inset: 0; opacity: 0.04;
    transition: opacity 0.5s; z-index: 0;
  }
  .division-img img { width: 100%; height: 100%; object-fit: cover; }
  .division-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 120px; color: rgba(255,255,255,0.03);
    position: absolute; top: 0; right: 16px;
    line-height: 1; z-index: 0;
    transition: color 0.5s;
  }
  .division-card:hover .division-num { color: rgba(201,168,76,0.06); }
  .division-icon { margin-bottom: 32px; color: var(--gold); position: relative; z-index: 1; }
  .division-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px; font-weight: 400; margin-bottom: 8px;
    position: relative; z-index: 1;
  }
  .division-tagline { font-size: 11px; letter-spacing: 0.1em; color: var(--gold); margin-bottom: 20px; position: relative; z-index: 1; }
  .division-desc { font-size: 14px; line-height: 1.8; color: var(--text-dim); flex: 1; position: relative; z-index: 1; }
  .division-arrow {
    margin-top: 32px; font-size: 11px; letter-spacing: 0.2em;
    text-transform: uppercase; color: var(--gold);
    display: flex; align-items: center; gap: 8px;
    position: relative; z-index: 1;
    transition: gap 0.3s;
  }
  .division-card:hover .division-arrow { gap: 16px; }

  /* ── MAP ── */
  .map-section { background: var(--dark2); }
  .map-container {
    position: relative; height: 420px; margin: 60px 0;
    border: 1px solid var(--border-gold); overflow: hidden;
  }
  .map-container img { width: 100%; height: 100%; object-fit: cover; opacity: 0.25; }
  .map-overlay-text {
    position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(60px, 10vw, 140px);
    color: rgba(201,168,76,0.04); letter-spacing: 0.2em; pointer-events: none;
  }
  .map-dots { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; margin-top: 40px; }
  .map-dot {
    display: flex; align-items: center; gap: 10px;
    font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--text-dim);
  }
  .map-dot-pulse {
    width: 6px; height: 6px; border-radius: 50%; background: var(--gold);
    animation: pulseDot 2s ease-in-out infinite;
    box-shadow: 0 0 0 0 rgba(201,168,76,0.5);
  }
  @keyframes pulseDot {
    0% { box-shadow: 0 0 0 0 rgba(201,168,76,0.5); }
    70% { box-shadow: 0 0 0 8px rgba(201,168,76,0); }
    100% { box-shadow: 0 0 0 0 rgba(201,168,76,0); }
  }

  /* ── ESG ── */
  .esg-tabs { display: flex; gap: 0; margin-bottom: 60px; border-bottom: 1px solid var(--border); }
  .esg-tab {
    padding: 16px 40px; font-size: 11px; letter-spacing: 0.2em;
    text-transform: uppercase; background: none; border: none;
    color: var(--text-dim); cursor: none; position: relative;
    transition: color 0.3s;
  }
  .esg-tab::after {
    content: ''; position: absolute; bottom: -1px; left: 0;
    width: 0; height: 2px; background: var(--gold);
    transition: width 0.4s cubic-bezier(.23,1,.32,1);
  }
  .esg-tab.active { color: var(--gold); }
  .esg-tab.active::after { width: 100%; }
  .esg-panel { display: none; grid-template-columns: 1fr 1fr; gap: 80px; }
  .esg-panel.active { display: grid; }
  .esg-items { display: flex; flex-direction: column; gap: 24px; }
  .esg-item {
    display: flex; gap: 24px; align-items: flex-start;
    padding: 28px; background: var(--dark3);
    border: 1px solid var(--border);
    transition: border-color 0.3s, transform 0.3s;
  }
  .esg-item:hover { border-color: var(--border-gold); transform: translateX(8px); }
  .esg-item-icon { color: var(--gold); flex-shrink: 0; margin-top: 2px; }
  .esg-item h4 { font-size: 14px; font-weight: 500; margin-bottom: 6px; }
  .esg-item p { font-size: 13px; color: var(--text-dim); line-height: 1.7; }
  .esg-stat-box { position: sticky; top: 120px; }
  .esg-stat-img { width: 100%; height: 220px; object-fit: cover; opacity: 0.6; margin-bottom: 32px; }
  .esg-big-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 96px; font-weight: 300; color: var(--gold); line-height: 1;
  }
  .esg-big-label { font-size: 14px; color: var(--text-dim); line-height: 1.7; margin: 16px 0; }

  /* ── CSR ── */
  .csr-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; margin-top: 60px; }
  .csr-card {
    padding: 48px 36px; background: var(--dark2);
    border: 1px solid var(--border); position: relative; overflow: hidden;
    transition: border-color 0.3s;
  }
  .csr-card:hover { border-color: var(--border-gold); }
  .csr-ghost { position: absolute; bottom: -20px; right: 16px; font-family: 'Bebas Neue', sans-serif; font-size: 140px; color: rgba(255,255,255,0.02); line-height: 1; pointer-events: none; }
  .csr-num { font-family: 'Cormorant Garamond', serif; font-size: 14px; color: var(--gold); letter-spacing: 0.2em; margin-bottom: 20px; }
  .csr-title { font-family: 'Cormorant Garamond', serif; font-size: 28px; font-weight: 400; margin-bottom: 20px; }
  .csr-text { font-size: 14px; line-height: 1.8; color: var(--text-dim); }
  .csr-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
  .csr-tag { font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase; padding: 5px 12px; border: 1px solid var(--border-gold); color: var(--gold); }

  /* ── PAGE HERO ── */
  .page-hero {
    position: relative; min-height: 60vh;
    display: flex; align-items: flex-end;
    overflow: hidden;
  }
  .page-hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .page-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, var(--dark0) 30%, rgba(5,5,7,0.7) 70%, rgba(5,5,7,0.4)); }
  .page-hero-grid-bg {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .page-hero-content { position: relative; z-index: 2; padding: 80px 60px 80px; max-width: 1280px; width: 100%; margin: 0 auto; }
  .page-hero-eyebrow { font-size: 10px; letter-spacing: 0.35em; text-transform: uppercase; color: var(--gold); margin-bottom: 16px; }
  .page-hero-h1 { font-family: 'Cormorant Garamond', serif; font-size: clamp(48px, 7vw, 100px); font-weight: 300; line-height: 1; letter-spacing: -0.01em; }
  .page-hero-h1 em { color: var(--gold); font-style: italic; }
  .page-hero-sub { font-size: 16px; line-height: 1.8; color: var(--text-dim); max-width: 560px; margin-top: 24px; }

  /* ── TEAM ── */
  .team-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; margin-top: 60px; }
  .team-card { background: var(--dark2); border: 1px solid var(--border); overflow: hidden; transition: border-color 0.3s; }
  .team-card:hover { border-color: var(--border-gold); }
  .team-img-wrap { position: relative; aspect-ratio: 3/2; overflow: hidden; }
  .team-img-wrap img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(40%); transition: filter 0.5s, transform 0.5s; }
  .team-card:hover .team-img-wrap img { filter: grayscale(0%); transform: scale(1.05); }
  .team-card-body { padding: 28px; }
  .team-name { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 400; margin-bottom: 6px; }
  .team-role { font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); margin-bottom: 16px; }
  .team-bio { font-size: 13px; line-height: 1.8; color: var(--text-dim); }

  /* ── PRODUCT TABS ── */
  .product-tabs { display: flex; gap: 0; margin-bottom: 8px; }
  .product-tab {
    padding: 14px 32px; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase;
    background: var(--dark3); border: 1px solid var(--border);
    color: var(--text-dim); cursor: none; transition: all 0.3s;
  }
  .product-tab.active { background: var(--gold); color: #000; border-color: var(--gold); }
  .product-sub-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 60px; }
  .product-sub { padding: 8px 20px; font-size: 11px; letter-spacing: 0.1em; border: 1px solid var(--border); color: var(--text-dim); background: none; cursor: none; transition: all 0.3s; }
  .product-sub.active, .product-sub:hover { border-color: var(--gold); color: var(--gold); background: var(--gold-dim); }
  .product-display { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
  .product-img { position: relative; aspect-ratio: 4/3; overflow: hidden; border: 1px solid var(--border-gold); }
  .product-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s cubic-bezier(.23,1,.32,1); }
  .product-img:hover img { transform: scale(1.05); }
  .product-title { font-family: 'Cormorant Garamond', serif; font-size: 56px; font-weight: 300; margin-bottom: 24px; }
  .product-text { font-size: 15px; line-height: 1.9; color: var(--text-dim); }

  /* ── VALUES ── */
  .values-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; margin-top: 60px; }
  .value-card { padding: 48px 36px; background: var(--dark2); border: 1px solid var(--border); transition: all 0.4s; }
  .value-card:hover { border-color: var(--border-gold); background: var(--dark3); }
  .value-icon { color: var(--gold); margin-bottom: 24px; }
  .value-name { font-family: 'Cormorant Garamond', serif; font-size: 28px; margin-bottom: 16px; }
  .value-text { font-size: 14px; line-height: 1.8; color: var(--text-dim); }

  /* ── 3-COL GRID ── */
  .three-col { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; margin-top: 60px; }
  .grid-card { padding: 48px 36px; background: var(--dark2); border: 1px solid var(--border); transition: border-color 0.3s; }
  .grid-card:hover { border-color: var(--border-gold); }
  .grid-num { font-family: 'Bebas Neue', sans-serif; font-size: 64px; color: rgba(201,168,76,0.1); margin-bottom: 16px; line-height: 1; }
  .grid-icon { color: var(--gold); margin-bottom: 20px; }
  .grid-title { font-family: 'Cormorant Garamond', serif; font-size: 24px; margin-bottom: 16px; }
  .grid-text { font-size: 14px; line-height: 1.8; color: var(--text-dim); }

  /* ── 2-COL GRID ── */
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-top: 60px; }
  .two-card { padding: 40px 36px; background: var(--dark2); border: 1px solid var(--border); display: flex; flex-direction: column; gap: 16px; transition: all 0.3s; }
  .two-card:hover { border-color: var(--border-gold); background: var(--dark3); }
  .two-bar { width: 32px; height: 2px; background: var(--gold); }
  .two-icon { color: var(--gold); }
  .two-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; }
  .two-text { font-size: 14px; line-height: 1.8; color: var(--text-dim); }

  /* ── NEWS ── */
  .news-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 2px; margin-top: 60px; }
  .news-col2 { display: flex; flex-direction: column; gap: 2px; }
  .news-card { background: var(--dark2); border: 1px solid var(--border); overflow: hidden; text-decoration: none; color: inherit; transition: border-color 0.3s; cursor: none; display: block; }
  .news-card:hover { border-color: var(--border-gold); }
  .news-card-img { position: relative; overflow: hidden; }
  .news-card-img img { width: 100%; height: 100%; object-fit: cover; opacity: 0.5; transition: opacity 0.4s, transform 0.6s cubic-bezier(.23,1,.32,1); }
  .news-card:hover .news-card-img img { opacity: 0.7; transform: scale(1.05); }
  .news-body { padding: 28px; }
  .news-date { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 12px; }
  .news-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 400; line-height: 1.3; }
  .news-title-sm { font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 400; line-height: 1.3; }
  .news-arrow { font-size: 20px; color: var(--gold); margin-top: 16px; transition: transform 0.3s; }
  .news-card:hover .news-arrow { transform: translateX(8px); }

  /* ── CONTACT ── */
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 100px; }
  .office-card { padding: 0 0 40px; border-bottom: 1px solid var(--border); margin-bottom: 40px; }
  .office-img { width: 100%; height: 180px; object-fit: cover; opacity: 0.6; margin-bottom: 24px; transition: opacity 0.4s; }
  .office-card:hover .office-img { opacity: 0.9; }
  .office-city { font-family: 'Cormorant Garamond', serif; font-size: 32px; margin-bottom: 4px; }
  .office-country { font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 16px; }
  .office-addr { font-size: 14px; line-height: 1.9; color: var(--text-dim); }
  .office-addr a { color: var(--gold); text-decoration: none; }
  .form-wrap { position: sticky; top: 120px; }
  .form-wrap h3 { font-family: 'Cormorant Garamond', serif; font-size: 36px; margin-bottom: 40px; }
  .form-field-wrap { margin-bottom: 24px; }
  .form-label { display: block; font-size: 10px; letter-spacing: 0.25em; text-transform: uppercase; color: var(--text-dim); margin-bottom: 10px; }
  .form-input {
    width: 100%; background: var(--dark3); border: 1px solid var(--border);
    color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 14px;
    padding: 14px 18px; outline: none; transition: border-color 0.3s;
    appearance: none;
  }
  .form-input:focus { border-color: var(--border-gold); }
  .form-submit {
    width: 100%; padding: 18px; background: var(--gold); color: #000;
    border: none; font-family: 'DM Sans', sans-serif;
    font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase;
    font-weight: 500; cursor: none;
    transition: background 0.3s;
  }
  .form-submit:hover { background: var(--gold2); }
  .form-success-box { text-align: center; padding: 60px 0; }
  .form-success-box h3 { font-family: 'Cormorant Garamond', serif; font-size: 36px; margin: 24px 0 16px; }
  .form-success-box p { color: var(--text-dim); }

  /* ── FOOTER ── */
  .footer { background: var(--dark2); border-top: 1px solid var(--border-gold); padding: 80px 0 40px; }
  .footer-inner { max-width: 1280px; margin: 0 auto; padding: 0 60px; }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 60px; margin-bottom: 60px; }
  .footer-logo { font-family: 'Cormorant Garamond', serif; font-size: 32px; font-weight: 300; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 20px; }
  .footer-logo span { color: var(--gold); font-style: italic; }
  .footer-tagline { font-size: 14px; line-height: 1.8; color: var(--text-dim); max-width: 280px; }
  .footer-col h4 { font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); margin-bottom: 24px; }
  .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 12px; }
  .footer-col ul a { font-size: 14px; color: var(--text-dim); text-decoration: none; transition: color 0.3s; }
  .footer-col ul a:hover { color: var(--gold); }
  .footer-bottom { display: flex; justify-content: space-between; align-items: center; padding-top: 40px; border-top: 1px solid var(--border); }
  .footer-copy { font-size: 12px; color: var(--text-hint); }
  .footer-legal { display: flex; gap: 32px; }
  .footer-legal a { font-size: 12px; color: var(--text-hint); text-decoration: none; transition: color 0.3s; }
  .footer-legal a:hover { color: var(--gold); }

  /* ── LEGAL ── */
  .legal-wrap h2 { font-family: 'Cormorant Garamond', serif; font-size: 32px; margin: 40px 0 16px; }
  .legal-wrap p, .legal-wrap li { font-size: 15px; line-height: 1.9; color: var(--text-dim); }
  .legal-wrap ul { padding-left: 24px; margin-top: 12px; }

  /* ── BACK TO TOP ── */
  .btt {
    position: fixed; bottom: 40px; right: 40px; z-index: 100;
    width: 48px; height: 48px; background: var(--dark3);
    border: 1px solid var(--border-gold); color: var(--gold);
    display: flex; align-items: center; justify-content: center;
    cursor: none; transition: all 0.3s;
    opacity: 0; pointer-events: none; transform: translateY(20px);
  }
  .btt.show { opacity: 1; pointer-events: auto; transform: none; }
  .btt:hover { background: var(--gold); color: #000; }

  /* ── MOBILE MENU ── */
  .mobile-overlay {
    position: fixed; inset: 0; background: var(--dark0); z-index: 2000;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 32px; opacity: 0; pointer-events: none;
    transition: opacity 0.4s;
  }
  .mobile-overlay.open { opacity: 1; pointer-events: auto; }
  .mobile-overlay a { font-family: 'Cormorant Garamond', serif; font-size: 40px; font-weight: 300; color: var(--text); text-decoration: none; }
  .mobile-overlay a:hover { color: var(--gold); }
  .mobile-close { position: absolute; top: 32px; right: 32px; background: none; border: none; color: var(--text); font-size: 24px; cursor: none; }

  /* ── PAGE ENTER ── */
  .page-enter { animation: pageIn 0.6s ease both; }
  @keyframes pageIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

  /* ── 3D TILT ── */
  .tilt3d { transform-style: preserve-3d; transition: transform 0.1s; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .about-grid { grid-template-columns: 1fr; }
    .divisions-grid { grid-template-columns: repeat(2,1fr); }
    .team-grid { grid-template-columns: repeat(2,1fr); }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .contact-grid { grid-template-columns: 1fr; }
    .news-grid { grid-template-columns: 1fr; }
    .news-col2 { display: grid; grid-template-columns: 1fr 1fr; }
    .product-display { grid-template-columns: 1fr; }
  }
  @media (max-width: 768px) {
    .navbar { padding: 20px 24px; }
    .navbar.scrolled { padding: 14px 24px; }
    .nav-links { display: none; }
    .hamburger { display: flex; }
    .section-inner { padding: 0 24px; }
    .section { padding: 80px 0; }
    .divisions-grid { grid-template-columns: 1fr; }
    .three-col { grid-template-columns: 1fr; }
    .two-col { grid-template-columns: 1fr; }
    .csr-grid { grid-template-columns: 1fr; }
    .values-grid { grid-template-columns: 1fr; }
    .team-grid { grid-template-columns: 1fr; }
    .about-stats { grid-template-columns: repeat(2,1fr); }
    .esg-panel { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr; }
    .page-hero-content { padding: 60px 24px; }
    .hero-3d-grid { display: none; }
    .footer-inner { padding: 0 24px; }
    .news-col2 { grid-template-columns: 1fr; }
  }
`;

// ============================================================
// INJECT CSS
// ============================================================
if (!document.getElementById('montfort-styles')) {
  const style = document.createElement('style');
  style.id = 'montfort-styles';
  style.textContent = GLOBAL_CSS;
  document.head.appendChild(style);
}

// ============================================================
// IMAGES
// ============================================================
const IMG = {
  about: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=900&q=85',
  worldMap: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1400&q=85',
  trading: 'https://images.unsplash.com/photo-1639764905313-2f5fdad26db0?w=900&q=85',
  capital: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=85',
  maritime: 'https://images.unsplash.com/photo-1577079664178-0abf6c00d3df?w=900&q=85',
  energy: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900&q=85',
  esgEnv: 'https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?w=900&q=85',
  esgSoc: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=85',
  esgGov: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=85',
  heroWho: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1800&q=85',
  heroTrade: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1800&q=85',
  heroCap: 'https://images.unsplash.com/photo-1569025690938-a00729c9e1f9?w=1800&q=85',
  heroMari: 'https://images.unsplash.com/photo-1569288052389-dac9b0ac9efd?w=1800&q=85',
  heroFort: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1800&q=85',
  heroContact: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1800&q=85',
  heroLegal: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1800&q=85',
  newsA: 'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=900&q=85',
  newsB: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=900&q=85',
  newsC: 'https://images.unsplash.com/photo-1566564104526-74ed8d9e3cd4?w=900&q=85',
  t1: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=85',
  t2: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85',
  t3: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=85',
  t4: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=85',
  t5: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=85',
  t6: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=600&q=85',
  pOil: 'https://images.unsplash.com/photo-1620288627119-29ba17071064?w=900&q=85',
  pFuel: 'https://images.unsplash.com/photo-1559510330-9c15eaa6b38e?w=900&q=85',
  pGas: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=900&q=85',
  pLPG: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=900&q=85',
  pPower: 'https://images.unsplash.com/photo-1451847251646-8a6c0dd1510c?w=900&q=85',
  pFO: 'https://images.unsplash.com/photo-1583905089871-4335db82e01b?w=900&q=85',
  pDist: 'https://images.unsplash.com/photo-1565028082462-d59fec21ec52?w=900&q=85',
  pNap: 'https://images.unsplash.com/photo-1581093458791-9f3c3900b0d1?w=900&q=85',
  pLC: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=900&q=85',
  pFerro: 'https://images.unsplash.com/photo-1558312488-2e33d097f3c1?w=900&q=85',
  pBulk: 'https://images.unsplash.com/photo-1579353977828-2a4eab540b9a?w=900&q=85',
  pBase: 'https://images.unsplash.com/photo-1578319439584-104c94d37305?w=900&q=85',
  maritime: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=85',
  solar: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&q=85',
  geneva: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=700&q=85',
  dubai: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700&q=85',
  singapore: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=700&q=85',
};

// ============================================================
// HOOKS
// ============================================================
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

function useScrolled(t = 60) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const fn = () => setS(window.scrollY > t);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, [t]);
  return s;
}

function useBackToTop() {
  const [s, setS] = useState(false);
  useEffect(() => {
    const fn = () => setS(window.scrollY > 400);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return s;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// ============================================================
// PARTICLE CANVAS
// ============================================================
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = canvas.offsetWidth, h = canvas.offsetHeight;
    canvas.width = w; canvas.height = h;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
    }));

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${p.alpha})`;
        ctx.fill();
      });
      // Draw lines
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(201,168,76,${0.05 * (1 - d / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onResize = () => {
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w; canvas.height = h;
    };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={canvasRef} className="particles-canvas" />;
}

// ============================================================
// CUSTOM CURSOR
// ============================================================
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const onMove = e => { mx = e.clientX; my = e.clientY; dot.current.style.left = mx + 'px'; dot.current.style.top = my + 'px'; };
    document.addEventListener('mousemove', onMove);
    const addHover = () => {
      document.querySelectorAll('a,button,[data-hover]').forEach(el => {
        el.addEventListener('mouseenter', () => { dot.current?.classList.add('hover'); ring.current?.classList.add('hover'); });
        el.addEventListener('mouseleave', () => { dot.current?.classList.remove('hover'); ring.current?.classList.remove('hover'); });
      });
    };
    addHover();
    let raf;
    const animate = () => {
      rx += (mx - rx) * 0.1; ry += (my - ry) * 0.1;
      if (ring.current) { ring.current.style.left = rx + 'px'; ring.current.style.top = ry + 'px'; }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => { document.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div className="cursor-dot" ref={dot} />
      <div className="cursor-ring" ref={ring} />
    </>
  );
}

// ============================================================
// ANIMATED COUNTER
// ============================================================
function Counter({ end, suffix = '', duration = 2200 }) {
  const [v, setV] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        const s = Date.now();
        const tick = () => {
          const prog = Math.min((Date.now() - s) / duration, 1);
          const ease = 1 - Math.pow(1 - prog, 4);
          setV(Math.round(ease * end));
          if (prog < 1) requestAnimationFrame(tick);
        };
        tick();
      }
    }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{v}{suffix}</span>;
}

// ============================================================
// LOADER
// ============================================================
function Loader({ onDone }) {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => { setOut(true); setTimeout(onDone, 800); }, 1800);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className={`loader${out ? ' out' : ''}`}>
      <div className="loader-logo">MONT<span>FORT</span></div>
      <div className="loader-line" />
      <div className="loader-sub">Global Commodity Trading & Asset Investment</div>
    </div>
  );
}

// ============================================================
// TICKER
// ============================================================
function Ticker() {
  const items = ['Montfort Trading', 'Montfort Capital', 'Montfort Maritime', 'Fort Energy', 'Geneva', 'Dubai', 'Singapore', 'Commodity Trading', 'Energy Solutions', 'Sustainable Future'];
  const rep = [...items, ...items];
  return (
    <div className="ticker">
      <div className="ticker-track">
        {rep.map((item, i) => (
          <span className="ticker-item" key={i}>{item}<span className="ticker-dot">◆</span></span>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <Link to="/" className="nav-logo">MONT<span>FORT</span></Link>
        <ul className="nav-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/who-we-are">Who We Are</NavLink></li>
          <li><NavLink to="/trading">Trading</NavLink></li>
          <li><NavLink to="/capital">Capital</NavLink></li>
          <li><NavLink to="/maritime">Maritime</NavLink></li>
          <li><NavLink to="/fort-energy">Fort Energy</NavLink></li>
          <li><NavLink to="/contact" className="nav-cta">Contact</NavLink></li>
        </ul>
        <button className="hamburger" onClick={() => setOpen(true)}>
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-overlay${open ? ' open' : ''}`}>
        <button className="mobile-close" onClick={() => setOpen(false)}>✕</button>
        {['/', '/who-we-are', '/trading', '/capital', '/maritime', '/fort-energy', '/contact'].map((href, i) => (
          <Link key={i} to={href} onClick={() => setOpen(false)}>
            {['Home', 'Who We Are', 'Trading', 'Capital', 'Maritime', 'Fort Energy', 'Contact'][i]}
          </Link>
        ))}
      </div>
    </>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">MONT<span>FORT</span></div>
            <p className="footer-tagline">A global commodity trading and asset investment company. We trade, refine, store, and transport energy and commodities.</p>
          </div>
          <div className="footer-col">
            <h4>Divisions</h4>
            <ul>
              <li><Link to="/trading">Montfort Trading</Link></li>
              <li><Link to="/capital">Montfort Capital</Link></li>
              <li><Link to="/maritime">Montfort Maritime</Link></li>
              <li><Link to="/fort-energy">Fort Energy</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/who-we-are">Who We Are</Link></li>
              <li><Link to="/">ESG</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-of-use">Terms of Use</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2021 Montfort Group — All rights reserved</span>
          <div className="footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-use">Terms of Use</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// SVG ICONS
// ============================================================
const I = {
  Energy: () => <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Brief: () => <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  Ship: () => <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.5 18V7a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2v11"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
  Battery: () => <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="10" x2="23" y2="14"/><line x1="7" y1="10" x2="7" y2="14"/><line x1="11" y1="10" x2="11" y2="14"/></svg>,
  Globe: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Leaf: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
  Shield: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Users: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Chart: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  Target: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  Sun: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  Recycle: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>,
  Wind: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2"/><path d="M10.59 13.59A2 2 0 1 1 12 17H2"/><path d="M14.59 8.59A2 2 0 1 1 16 12H2"/></svg>,
  Eye: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Lock: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Alert: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  Book: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  Scale: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H7"/></svg>,
  Trophy: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2"/><path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2"/><path d="M6 3h12v6a6 6 0 0 1-12 0V3z"/><path d="M8 21h8"/><path d="M12 15v6"/></svg>,
  Growth: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  Anchor: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>,
  Infra: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M17 2H7a2 2 0 0 0-2 2v3h14V4a2 2 0 0 0-2-2z"/><line x1="8" y1="12" x2="16" y2="12"/></svg>,
  Star: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Connect: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  Commit: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  Clip: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><line x1="9" y1="14" x2="15" y2="14"/><line x1="9" y1="10" x2="15" y2="10"/></svg>,
  Monitor: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  Health: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  Chain: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12h4l3-8 8 16 3-8h4"/></svg>,
  GlobeAlt: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Search: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Wave: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12c1.5-2 4-4 7-4s5.5 4 8.5 4 5.5-2 5.5-2"/><path d="M2 16c1.5-2 4-4 7-4s5.5 4 8.5 4 5.5-2 5.5-2"/></svg>,
  Flask: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6v4l4 8H5l4-8V3z"/><path d="M5 19h14"/></svg>,
  Agile: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Expertise: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  ArrowUp: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>,
  Check: () => <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
};

// ============================================================
// HOME
// ============================================================
function Home() {
  useScrollReveal();
  const [esgTab, setEsgTab] = useState('environmental');

  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="hero">
        <ParticleCanvas />
        <div className="hero-3d-scene">
          <div className="hero-3d-grid" />
        </div>
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-content">
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">Global Commodity Trading & Asset Investment</span>
          </div>
          <h1 className="hero-h1">
            Mont<span className="italic">fort</span><br />
            <span className="italic" style={{ fontSize: '0.85em' }}>Group</span>
          </h1>
          <p className="hero-sub">
            We trade, refine, store, and transport energy and commodities across every major market — with integrity, innovation, and global reach.
          </p>
          <div className="hero-btns">
            <Link to="/who-we-are" className="btn-primary"><span>Who We Are</span> →</Link>
            <Link to="/trading" className="btn-secondary">Explore Divisions →</Link>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      <Ticker />

      {/* ABOUT */}
      <section className="section">
        <div className="section-inner">
          <div className="about-grid">
            <div>
              <div className="section-label reveal">
                <div className="section-label-line" /><span className="section-label-text">About Montfort</span>
              </div>
              <h2 className="section-h2 reveal d1">
                A global commodity trading and <em className="italic">asset investment</em> company.
              </h2>
              <div className="gold-bar reveal d2" />
              <p className="section-body reveal d2">
                We trade, refine, store, and transport energy and commodities. We also invest in related assets and provide innovative services with integrity and efficiency to create long-term value for our clients.
              </p>
              <div className="reveal d3" style={{ marginTop: 40 }}>
                <Link to="/who-we-are" className="btn-primary"><span>Who We Are</span> →</Link>
              </div>
              <div className="about-stats reveal d4">
                {[
                  { end: 15, suffix: '+', label: 'Global Offices' },
                  { end: 38, suffix: '', label: 'Nationalities' },
                  { end: 36, suffix: '%', label: 'Female Team' },
                  { end: 4, suffix: '', label: 'Divisions' },
                ].map((s, i) => (
                  <div key={i}>
                    <div className="stat-num"><Counter end={s.end} suffix={s.suffix} /></div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal-r">
              <div className="about-img-wrap">
                <div className="about-img-frame">
                  <img src={IMG.about} alt="Montfort operations" />
                </div>
                <div className="about-img-badge">Powering a brighter future through innovation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section className="section" style={{ background: 'var(--dark2)', paddingTop: 80, paddingBottom: 80 }}>
        <div className="section-inner">
          <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto 80px' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center' }}>
              <div className="section-label-line" /><span className="section-label-text">Our Divisions</span><div className="section-label-line" />
            </div>
            <h2 className="section-h2 reveal d1">Energy solutions with <em className="italic">integrity</em> & efficiency</h2>
            <p className="section-body reveal d2" style={{ margin: '0 auto', textAlign: 'center' }}>
              Montfort's interlinked divisions complement each other, providing integrated services that leverage combined expertise.
            </p>
          </div>
          <div className="divisions-grid">
            {[
              { num: '01', Icon: I.Energy, name: 'Montfort Trading', tagline: 'Leading with Innovation.', desc: 'Managing a diverse portfolio of products and services, safely and responsibly, all over the world.', href: '/trading', img: IMG.trading },
              { num: '02', Icon: I.Brief, name: 'Montfort Capital', tagline: 'Maximise Value.', desc: 'A fund management company built on the expertise of a global leader in commodity trading.', href: '/capital', img: IMG.capital },
              { num: '03', Icon: I.Ship, name: 'Montfort Maritime', tagline: 'Delivering Energy.', desc: 'Diversifying investments across the maritime sector, from dry to wet shipping.', href: '/maritime', img: IMG.maritime },
              { num: '04', Icon: I.Battery, name: 'Fort Energy', tagline: 'Energy Investments.', desc: "Supporting Montfort's oil trading success through strategic midstream and downstream expansions.", href: '/fort-energy', img: IMG.energy },
            ].map((d, i) => (
              <Link to={d.href} className="division-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="division-num">{d.num}</div>
                <div className="division-img"><img src={d.img} alt={d.name} /></div>
                <div className="division-icon"><d.Icon /></div>
                <div className="division-name">{d.name}</div>
                <div className="division-tagline">{d.tagline}</div>
                <div className="division-desc">{d.desc}</div>
                <div className="division-arrow">Learn more <span>→</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="section map-section">
        <div className="section-inner">
          <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center' }}>
              <div className="section-label-line" /><span className="section-label-text">Global Presence</span><div className="section-label-line" />
            </div>
            <h2 className="section-h2 reveal d1">Established in the world's major <em className="italic">trade hubs</em></h2>
          </div>
          <div className="map-container reveal d2">
            <img src={IMG.worldMap} alt="World map" />
            <div className="map-overlay-text">MONTFORT</div>
          </div>
          <div className="map-dots reveal d3">
            {['Switzerland', 'Istanbul', 'UAE', 'Nairobi', 'Dar es Salam', 'Cape Town', 'Mumbai', 'Karachi', 'Maputo', 'Luxembourg', 'Xiamen', 'Singapore'].map((c, i) => (
              <div className="map-dot" key={i}>
                <div className="map-dot-pulse" style={{ animationDelay: `${i * 0.15}s` }} />
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESG */}
      <section className="section">
        <div className="section-inner">
          <div className="section-label reveal">
            <div className="section-label-line" /><span className="section-label-text">Sustainability</span>
          </div>
          <h2 className="section-h2 reveal d1">Committed to our <em className="italic">sustainability</em> strategy</h2>
          <p className="section-body reveal d2" style={{ marginBottom: 48 }}>
            Powering lives and respecting nature. We recognize the profound and lasting impact our decisions have on people, communities, and the environment.
          </p>

          <div className="esg-tabs reveal d2">
            {['environmental', 'social', 'governance'].map(t => (
              <button key={t} className={`esg-tab${esgTab === t ? ' active' : ''}`} onClick={() => setEsgTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {/* Environmental */}
          <div className={`esg-panel${esgTab === 'environmental' ? ' active' : ''}`}>
            <div className="esg-items">
              {[
                { Icon: I.Sun, title: 'Clean Energy', desc: 'Developing strategic relationships within the renewable and low-carbon energy space.' },
                { Icon: I.Recycle, title: 'Reduced Resource Usage', desc: 'Implementing processes to minimize resource consumption across all operations.' },
                { Icon: I.Wind, title: 'Carbon Emissions', desc: 'Monitoring and managing carbon emissions across our global supply chain.' },
                { Icon: I.Leaf, title: 'Carbon Reduction', desc: 'Investing in carbon reduction projects and offsets to achieve net-zero goals.' },
                { Icon: I.Globe, title: 'Climate Change', desc: 'Actively working to address climate change through responsible trading practices.' },
              ].map((item, i) => (
                <div className="esg-item reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="esg-item-icon"><item.Icon /></div>
                  <div className="esg-item">
                    <h4>{item.title}</h4><p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="esg-stat-box reveal-r">
              <img src={IMG.esgEnv} alt="Environmental" className="esg-stat-img" />
              <div className="esg-big-num">3%</div>
              <p className="esg-big-label">Shipping accounts for 3% of global carbon emissions — we're committed to reducing our footprint.</p>
              <div className="gold-bar" />
              <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--text-dim)' }}>
                Our environmental policies focus on clean energy, reduced resource usage, and addressing climate change through disciplined, sustainable operations.
              </p>
            </div>
          </div>

          {/* Social */}
          <div className={`esg-panel${esgTab === 'social' ? ' active' : ''}`}>
            <div className="esg-items">
              {[
                { Icon: I.GlobeAlt, title: 'Diversified Workforce', desc: 'Our staff come from almost 27 nationalities across five continents.' },
                { Icon: I.Health, title: 'Health, Safety & Security', desc: 'Prioritizing safety across all operations with the highest standards.' },
                { Icon: I.Scale, title: 'Human Rights', desc: 'Strict adherence to international human rights and labor standards.' },
                { Icon: I.Users, title: 'Community Impact', desc: 'Supporting communities through NGOs, education, and poverty alleviation.' },
                { Icon: I.Chain, title: 'Supply Chain Standards', desc: 'Ensuring ethical practices throughout our entire supply chain.' },
              ].map((item, i) => (
                <div className="esg-item reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="esg-item-icon"><item.Icon /></div>
                  <div><h4>{item.title}</h4><p>{item.desc}</p></div>
                </div>
              ))}
            </div>
            <div className="esg-stat-box reveal-r">
              <img src={IMG.esgSoc} alt="Social" className="esg-stat-img" />
              <div className="esg-big-num">36%</div>
              <p className="esg-big-label">Over 36% of our global team are female, with 22%+ in management roles.</p>
              <div className="gold-bar" />
              <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--text-dim)' }}>
                Our commitment to equality ensures an inclusive environment where everyone can thrive and contribute to our collective success.
              </p>
            </div>
          </div>

          {/* Governance */}
          <div className={`esg-panel${esgTab === 'governance' ? ' active' : ''}`}>
            <div className="esg-items">
              {[
                { Icon: I.Clip, title: 'Corporate Governance', desc: 'Supported by a centralized policy hub and strict procedures.' },
                { Icon: I.Lock, title: 'Code of Ethics', desc: 'Comprehensive code ensuring ethical conduct at all levels.' },
                { Icon: I.Eye, title: 'Compliance Oversight', desc: 'Dedicated compliance teams with ongoing monitoring.' },
                { Icon: I.Alert, title: 'Risk Management', desc: 'Robust framework to identify, assess and mitigate risks.' },
                { Icon: I.Monitor, title: 'Digitized Onboarding', desc: 'Using our internally developed platform for thorough counterparty onboarding.' },
              ].map((item, i) => (
                <div className="esg-item reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="esg-item-icon"><item.Icon /></div>
                  <div><h4>{item.title}</h4><p>{item.desc}</p></div>
                </div>
              ))}
            </div>
            <div className="esg-stat-box reveal-r">
              <img src={IMG.esgGov} alt="Governance" className="esg-stat-img" />
              <div className="esg-big-num">100%</div>
              <p className="esg-big-label">Full compliance with UN, EU, Switzerland, UK, US, Singapore, and UAE regulations.</p>
              <div className="gold-bar" />
              <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--text-dim)' }}>
                Good governance is good business. We set the highest compliance standards, maintaining strict policies and procedures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CSR */}
      <section className="section" style={{ background: 'var(--dark2)' }}>
        <div className="section-inner">
          <div className="section-label reveal">
            <div className="section-label-line" /><span className="section-label-text">Corporate Social Responsibility</span>
          </div>
          <h2 className="section-h2 reveal d1">Our pledge to <em className="italic">give back</em></h2>
          <p className="section-body reveal d2">Giving back to our communities is an imperative part of the work we do.</p>
          <div className="csr-grid">
            {[
              { num: '01', title: 'Alleviating Poverty', ghost: '01', text: 'With the help of local NGOs, we support the communities where we invest. Montfort has successfully financed clean water projects, initiatives for orphaned children, earthquake relief, food distribution, and medical support.', tags: ['Mercy Ships', 'Mercy Corps', 'Kenya Red Cross'] },
              { num: '02', title: 'Empowering Women', ghost: '02', text: "We are 'Creating Experts Through Education' in collaboration with The Doyenne Initiative, a non-profit that drives female experts to take on industry, education, and government leadership roles.", tags: ['Doyenne Initiative'] },
              { num: '03', title: 'Supporting Education', ghost: '03', text: 'We aim to help children secure a future for themselves through the support of education, by building schools, funding scholarship programs, and supplying drinking water for schools.', tags: ['Alsama', 'Hope for Cancer Kids'] },
            ].map((c, i) => (
              <div className="csr-card reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                <div className="csr-ghost">{c.ghost}</div>
                <div className="csr-num">{c.num}</div>
                <div className="csr-title">{c.title}</div>
                <p className="csr-text">{c.text}</p>
                <div className="csr-tags">
                  {c.tags.map((t, j) => <span className="csr-tag" key={j}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// PAGE HERO COMPONENT
// ============================================================
function PageHero({ img, eyebrow, h1, sub }) {
  return (
    <section className="page-hero">
      <img className="page-hero-img" src={img} alt={eyebrow} />
      <div className="page-hero-overlay" />
      <div className="page-hero-grid-bg" />
      <div className="page-hero-content">
        <div className="page-hero-eyebrow">{eyebrow}</div>
        <h1 className="page-hero-h1" dangerouslySetInnerHTML={{ __html: h1 }} />
        {sub && <p className="page-hero-sub">{sub}</p>}
      </div>
    </section>
  );
}

// ============================================================
// WHO WE ARE
// ============================================================
function WhoWeAre() {
  useScrollReveal();
  const team = [
    { name: 'Rashad Kussad', role: 'Chief Executive Officer', bio: 'Rashad started his commodity trading career in Houston at Total Gas & Power in 2004. He joined Shell Trading in Dubai in 2009, then Trafigura as a Trading Manager in Singapore. In 2020, he launched Montfort, now CEO leading a dynamic team of traders and sector professionals.', img: IMG.t1 },
    { name: 'Yannick Luce', role: 'Chief Financial Officer', bio: 'Yannick started at Société Générale and ABN AMRO as a trade finance banker. He served as CFO at Mocoh, AOT Energy, and BGN, with an MBA from HEC Paris. Two decades of experience in commodities trading and banking.', img: IMG.t2 },
    { name: 'Kedar Ramnath', role: 'Chief Risk Officer', bio: 'Kedar started at Trafigura London and has 15+ years across risk management, finance, and operations. Previously Global Head of Risk at OQ Trading, now driving business architecture and operational excellence at Montfort.', img: IMG.t3 },
    { name: 'Ziad Zarka', role: 'General Counsel', bio: 'Ziad has 25+ years legal experience including 18 in executive roles, specializing in corporate governance, M&A, and compliance. Previously at Shell and Qatar\'s Tasweeq. Licensed attorney in Texas.', img: IMG.t4 },
    { name: 'Martin Marcus Hansen', role: 'Head of Montfort Maritime', bio: 'Martin started his shipping career in 2006 with TORM A/S, focused on derivatives trading. He joined Shell Trading in 2012 heading the Middle East Products Freight desk. Established Montfort Maritime in 2022.', img: IMG.t5 },
    { name: 'Robert Jones', role: 'Head of Fort Energy', bio: 'Robert has 25+ years industry experience, 17 with Trafigura where he helped establish Puma Energy. He holds a Cambridge degree and is a Fellow of the Institute of Chartered Accountants of England and Wales.', img: IMG.t6 },
  ];

  return (
    <div className="page-enter">
      <PageHero img={IMG.heroWho} eyebrow="Who We Are" h1="Driven by Innovation,<br/>Connectivity &amp; <em>Commitment</em>" sub="Managed by a diverse team of highly skilled experts with decades of experience, from 38 countries across six continents." />
      <Ticker />

      {/* Values */}
      <section className="section">
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">Core Values</span></div>
          <h2 className="section-h2 reveal d1">Driven by <em className="italic">innovation</em>, connectivity, and commitment</h2>
          <div className="gold-bar reveal d2" />
          <div className="values-grid">
            {[
              { Icon: I.Star, name: 'Innovation', text: 'Our innovative approach keeps us at the forefront of industry advancements, tapping into global and emerging markets to deliver greater value while prioritizing sustainable practices.' },
              { Icon: I.Connect, name: 'Connectivity', text: 'Connectivity enables us to seamlessly link resources and markets worldwide, allowing us to foster strong relationships through our interlinked business divisions.' },
              { Icon: I.Commit, name: 'Commitment', text: 'Our commitment to ethical conduct and compliance with laws and regulations, and our commitment to continuous improvement and responsible growth, underpins everything we do.' },
            ].map((v, i) => (
              <div className="value-card reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                <div className="value-icon"><v.Icon /></div>
                <div className="value-name" style={{ fontFamily: 'Cormorant Garamond', fontSize: 28 }}>{v.name}</div>
                <div className="value-text">{v.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: 'var(--dark2)' }}>
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">Leadership</span></div>
          <h2 className="section-h2 reveal d1">The <em className="italic">people</em> behind our success</h2>
          <div className="team-grid">
            {team.map((m, i) => (
              <div className="team-card reveal" key={i} style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
                <div className="team-img-wrap">
                  <img src={m.img} alt={m.name} />
                </div>
                <div className="team-card-body">
                  <div className="team-name">{m.name}</div>
                  <div className="team-role">{m.role}</div>
                  <div className="team-bio">{m.bio}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Driving Forces */}
      <section className="section">
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">What Drives Us</span></div>
          <h2 className="section-h2 reveal d1">Our driving <em className="italic">forces</em></h2>
          <div className="three-col">
            {[
              { num: '01', Icon: I.Book, title: 'Knowledge as a Driver', text: 'We embrace innovation in trade and supply chain optimization amidst global volatility. We foster a culture of learning and deeper understanding of specific products.' },
              { num: '02', Icon: I.Scale, title: 'Risk Management', text: 'We understand and anticipate risks by communicating with all stakeholders and building trust both internally and externally, ensuring sustainable growth.' },
              { num: '03', Icon: I.Trophy, title: 'Operational Excellence', text: 'We streamline processes for efficiency, focus on risk management, and embrace sustainability in all aspects of our operations, setting the highest industry standards.' },
            ].map((f, i) => (
              <div className="grid-card reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                <div className="grid-num">{f.num}</div>
                <div className="grid-icon"><f.Icon /></div>
                <div className="grid-title">{f.title}</div>
                <div className="grid-text">{f.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="section" style={{ background: 'var(--dark2)' }}>
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">Latest News</span></div>
          <h2 className="section-h2 reveal d1">Recent <em className="italic">updates</em></h2>
          <div className="news-grid reveal d2">
            <div>
              <div className="news-card">
                <div className="news-card-img" style={{ height: 280 }}>
                  <img src={IMG.newsA} alt="News" style={{ width: '100%', height: '100%' }} />
                </div>
                <div className="news-body">
                  <div className="news-date">May 7, 2026</div>
                  <div className="news-title">Montfort Maritime Appoints George Bolton as Head of Maritime Investments</div>
                  <div className="news-arrow">→</div>
                </div>
              </div>
            </div>
            <div className="news-col2">
              {[
                { date: 'April 12, 2026', title: 'Montfort Maritime appoints Jonas V. B. Nissen as Global Head of Freight Operations', img: IMG.newsB },
                { date: 'November 28, 2025', title: 'Montfort Maritime expands fleet with two Japanese-built tankers from Maersk', img: IMG.newsC },
              ].map((n, i) => (
                <div className="news-card" key={i}>
                  <div className="news-card-img" style={{ height: 140 }}>
                    <img src={n.img} alt="" style={{ width: '100%', height: '100%' }} />
                  </div>
                  <div className="news-body">
                    <div className="news-date">{n.date}</div>
                    <div className="news-title-sm">{n.title}</div>
                    <div className="news-arrow" style={{ fontSize: 16 }}>→</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// TRADING
// ============================================================
function Trading() {
  useScrollReveal();
  const [tab, setTab] = useState('oil');
  const [active, setActive] = useState(0);

  const oil = [
    { name: 'Crude Oil', text: 'Montfort is committed to ensuring the seamless and efficient movement of crude oil from producing countries to various international markets.', img: IMG.pOil },
    { name: 'Marine Fuels', text: "Montfort's bunkering operations ensure reliable and efficient marine fuel supply in Fujairah, UAE, the third largest bunkering market in the world.", img: IMG.pFuel },
    { name: 'Gasoline', text: 'Montfort trades a comprehensive range of gasoline and associated components, supported by our substantial storage facilities and strong presence in Fujairah.', img: IMG.pGas },
    { name: 'LPG', text: 'We play a key role in global LPG trade, transporting large volumes via Very Large Gas Carriers from the US and Arabian Gulf to Far East Asia.', img: IMG.pLPG },
    { name: 'Gas & Power', text: "We maintain power and gas trading licenses in Turkey, enabling us to actively participate in the country's dynamic energy markets.", img: IMG.pPower },
    { name: 'Fuel Oil', text: 'We specialize in blending fuel oil to cater to a wide range of market requirements.', img: IMG.pFO },
    { name: 'Distillates', text: 'With extensive storage facilities in Fujairah and growing downstream infrastructure, we deliver a highly efficient value chain.', img: IMG.pDist },
    { name: 'Naphtha', text: 'We specialize in trading various naphtha grades for both petrochemical and gasoline blending applications.', img: IMG.pNap },
    { name: 'Low Carbon', text: 'We are developing strategic relationships within the renewable and low-carbon energy space.', img: IMG.pLC },
  ];
  const metals = [
    { name: 'Ferro Alloys', text: 'Ferroalloys are vital in steelmaking, enhancing properties like strength and corrosion resistance.', img: IMG.pFerro },
    { name: 'Dry Bulk', text: 'Dry bulk commodities, including materials such as pet coke and bauxite, form the backbone of global trade.', img: IMG.pBulk },
    { name: 'Base Metals', text: 'Base metals such as copper, aluminum, zinc, and nickel are essential for a wide range of industries.', img: IMG.pBase },
  ];

  const prods = tab === 'oil' ? oil : metals;

  return (
    <div className="page-enter">
      <PageHero img={IMG.heroTrade} eyebrow="Montfort Trading" h1="Operating Efficiently,<br/>Leading with <em>Innovation</em>" sub="Managing a diverse portfolio of products and services, safely and responsibly, all over the world." />
      <Ticker />

      <section className="section">
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">Our Products</span></div>
          <h2 className="section-h2 reveal d1">Explore our <em className="italic">product portfolio</em></h2>

          <div className="product-tabs reveal d2">
            <button className={`product-tab${tab === 'oil' ? ' active' : ''}`} onClick={() => { setTab('oil'); setActive(0); }}>Energy & Oil</button>
            <button className={`product-tab${tab === 'metals' ? ' active' : ''}`} onClick={() => { setTab('metals'); setActive(0); }}>Metals & Dry Bulk</button>
          </div>

          <div className="product-sub-tabs reveal d3">
            {prods.map((p, i) => (
              <button key={i} className={`product-sub${active === i ? ' active' : ''}`} onClick={() => setActive(i)}>{p.name}</button>
            ))}
          </div>

          <div className="product-display reveal d3">
            <div>
              <div className="product-title">{prods[active].name}</div>
              <div className="gold-bar" />
              <p className="product-text">{prods[active].text}</p>
            </div>
            <div className="product-img">
              <img src={prods[active].img} alt={prods[active].name} key={prods[active].name} />
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark2)' }}>
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">Our Approach</span></div>
          <h2 className="section-h2 reveal d1">Why <em className="italic">Montfort Trading</em></h2>
          <div className="three-col">
            {[
              { num: '01', Icon: I.Globe, title: 'Global Reach', text: 'Our extensive network spans all major trading hubs, enabling efficient movement of commodities from source to destination across every continent.' },
              { num: '02', Icon: I.Agile, title: 'Agile Decision-Making', text: 'Our responsive decision-making approach, combined with understanding of the connection between risk, reward, and sustainable growth, drives our success.' },
              { num: '03', Icon: I.Expertise, title: 'Market Expertise', text: 'Deep product knowledge and market intelligence allow us to identify opportunities and optimize value across complex, multi-market environments.' },
            ].map((f, i) => (
              <div className="grid-card reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                <div className="grid-num">{f.num}</div>
                <div className="grid-icon"><f.Icon /></div>
                <div className="grid-title">{f.title}</div>
                <div className="grid-text">{f.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// CAPITAL
// ============================================================
function Capital() {
  useScrollReveal();
  return (
    <div className="page-enter">
      <PageHero img={IMG.heroCap} eyebrow="Montfort Capital" h1="Identify and seize opportunities<br/>that maximise <em>Value</em>" sub="A fund management company built on the expertise of a global leader in commodity trading." />
      <Ticker />

      <section className="section">
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">About Montfort Capital</span></div>
          <h2 className="section-h2 reveal d1">A trader's <em className="italic">perspective</em> on investments</h2>
          <div className="gold-bar reveal d2" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }} className="reveal d2">
            <p style={{ fontSize: 16, lineHeight: 1.9, color: 'var(--text-dim)' }}>With strong foundations in the trading world, we offer a distinct approach to investments in the energy and shipping sectors.</p>
            <p style={{ fontSize: 16, lineHeight: 1.9, color: 'var(--text-dim)' }}>We combine the sharp insights of seasoned traders with disciplined investment strategies to maximize returns.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark2)' }}>
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">The Capital Advantage</span></div>
          <h2 className="section-h2 reveal d1">Why choose <em className="italic">Montfort Capital</em></h2>
          <div className="two-col">
            {[
              { Icon: I.Target, title: 'Distinct Trading Edge', text: 'Our trading background gives us a distinct edge in identifying opportunities and managing risks in volatile markets.' },
              { Icon: I.Chart, title: 'Real-Time Market Intelligence', text: 'Access to cutting-edge trading data and market analysis informs our investment decisions.' },
              { Icon: I.Leaf, title: 'ESG-Aligned Investing', text: 'Committed to responsible investing, we align with global ESG goals.' },
              { Icon: I.Users, title: 'Strategic Partnerships', text: 'We collaborate with industry leaders and financial institutions to seize new opportunities.' },
            ].map((c, i) => (
              <div className="two-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="two-bar" />
                <div className="two-icon"><c.Icon /></div>
                <div className="two-title">{c.title}</div>
                <div className="two-text">{c.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">Investment Focus</span></div>
          <h2 className="section-h2 reveal d1">Energy &amp; <em className="italic">Shipping Sectors</em></h2>
          <div className="three-col">
            {[
              { num: '01', Icon: I.Energy, title: 'Energy Investments', text: 'Focusing on the energy industry, we utilize our trading heritage to gain unparalleled market intelligence.' },
              { num: '02', Icon: I.Ship, title: 'Maritime Capital Fund', text: 'The Montfort Maritime Capital Fund (MFMC) provides access to high-yielding maritime asset investment opportunities.' },
              { num: '03', Icon: I.Chart, title: 'Freight Trading', text: 'We offer investors the opportunity to gain managed exposure to global freight markets.' },
            ].map((f, i) => (
              <div className="grid-card reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                <div className="grid-num">{f.num}</div>
                <div className="grid-icon"><f.Icon /></div>
                <div className="grid-title">{f.title}</div>
                <div className="grid-text">{f.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// MARITIME
// ============================================================
function Maritime() {
  useScrollReveal();
  return (
    <div className="page-enter">
      <PageHero img={IMG.heroMari} eyebrow="Montfort Maritime" h1="Powering Progress,<br/><em>Delivering Energy</em>" sub="A wholly owned subsidiary of Montfort Group, diversifying investments across the maritime sector from dry to wet shipping." />
      <Ticker />

      <section className="section">
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">About Maritime</span></div>
          <h2 className="section-h2 reveal d1">Unique <em className="italic">competitive insights</em> from commodity fundamentals</h2>
          <div className="gold-bar reveal d2" />
          <p className="section-body reveal d2">With access to commodity trader fundamentals and a world-class freight trading team, Montfort Maritime gains unique competitive insights.</p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark2)' }}>
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">Our Services</span></div>
          <h2 className="section-h2 reveal d1">Three pillars of <em className="italic">maritime excellence</em></h2>
          <div className="three-col">
            {[
              { num: '01', Icon: I.Infra, title: 'Infrastructure Investments', text: 'Montfort Maritime strategically invests in a diverse range of maritime assets.' },
              { num: '02', Icon: I.Anchor, title: 'Shipping Services', text: 'Our commercial management arm manages vessels ensuring world-class service.' },
              { num: '03', Icon: I.Growth, title: 'Investment Opportunities', text: 'We offer investors managed exposure to global freight markets.' },
            ].map((f, i) => (
              <div className="grid-card reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                <div className="grid-num">{f.num}</div>
                <div className="grid-icon"><f.Icon /></div>
                <div className="grid-title">{f.title}</div>
                <div className="grid-text">{f.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">Sustainability</span></div>
          <h2 className="section-h2 reveal d1">Shipping sustainability &amp; <em className="italic">decarbonization</em></h2>
          <div style={{ height: 300, overflow: 'hidden', marginBottom: 60, border: '1px solid var(--border-gold)' }} className="reveal d2">
            <img src={IMG.maritime} alt="Maritime sustainability" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }} />
          </div>
          <div className="two-col">
            {[
              { Icon: I.Wave, title: 'CO₂ Monitoring', text: "Montfort Maritime's commitment to a sustainable future is reflected in its ongoing monitoring of CO₂ emissions." },
              { Icon: I.Shield, title: 'HSSE Vetting', text: 'Montfort prioritizes safety, consistently liaising with technical management partners.' },
              { Icon: I.Search, title: 'RIGHTSHIP Screening', text: 'Vessels are screened via RIGHTSHIP, ensuring we are up to date on vessel performance.' },
              { Icon: I.Flask, title: 'Green Innovation', text: 'Montfort Maritime pioneers new innovations to enhance efficiency and promote sustainable futures.' },
            ].map((c, i) => (
              <div className="two-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="two-bar" />
                <div className="two-icon"><c.Icon /></div>
                <div className="two-title">{c.title}</div>
                <div className="two-text">{c.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// FORT ENERGY
// ============================================================
function FortEnergy() {
  useScrollReveal();
  return (
    <div className="page-enter">
      <PageHero img={IMG.heroFort} eyebrow="Fort Energy" h1="Advancing Innovation<br/>in <em>Energy Investments</em>" sub="The dedicated investment division of the Montfort Group, supporting oil trading success through strategic expansions." />
      <Ticker />

      <section className="section">
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">About Fort Energy</span></div>
          <h2 className="section-h2 reveal d1">Functioning as both an <em className="italic">investor</em> and an operator</h2>
          <div className="gold-bar reveal d2" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }} className="reveal d2">
            <p style={{ fontSize: 16, lineHeight: 1.9, color: 'var(--text-dim)' }}>As the dedicated investment division of the Montfort Group, Fort Energy supports Montfort's oil trading success through strategic expansions in the midstream and downstream sectors.</p>
            <p style={{ fontSize: 16, lineHeight: 1.9, color: 'var(--text-dim)' }}>Functioning as both an investor and an operator, Fort Energy invests in supply chain infrastructure and oil marketing businesses.</p>
          </div>
          <div style={{ marginTop: 60, padding: '40px 48px', background: 'var(--dark3)', border: '1px solid var(--border-gold)', display: 'flex', gap: 60, alignItems: 'center', flexWrap: 'wrap' }} className="reveal d3">
            <div>
              <div style={{ fontFamily: 'Cormorant Garamond', fontSize: 96, color: 'var(--gold)', lineHeight: 1 }}>6</div>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-dim)' }}>Portfolio Companies</div>
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <p style={{ fontSize: 16, lineHeight: 1.9, color: 'var(--text-dim)' }}>Fort Energy's portfolio consists of six companies in the refining, storage, and distribution sectors, creating a vertically integrated energy value chain.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--dark2)' }}>
        <div className="section-inner">
          <div className="section-label reveal"><div className="section-label-line" /><span className="section-label-text">The Advantage</span></div>
          <h2 className="section-h2 reveal d1">Strategic advantages <em className="italic">driving growth</em></h2>
          <div className="two-col">
            {[
              { Icon: I.Users, title: 'Leadership Driving Growth', text: "Fort Energy's greatest strength lies in the synergy between its talented team and robust operating platform." },
              { Icon: I.Connect, title: 'Strategic Relationships', text: 'Fort Energy prioritizes relationship building within the downstream and other relevant sectors.' },
              { Icon: I.Users, title: 'Empowering Communities', text: 'Fort Energy is committed to empowering communities through initiatives with local NGOs.' },
              { Icon: I.Target, title: 'Preferential Market Access', text: "Courtesy of Montfort's wide net cast across geographies, Fort Energy capitalizes on exclusive opportunities." },
              { Icon: I.Shield, title: 'Corporate Governance', text: 'Fort Energy operates under an integrated ESG management framework.' },
              { Icon: I.Growth, title: 'High Growth Markets', text: 'Fort Energy invests in markets and businesses with high growth potential.' },
            ].map((c, i) => (
              <div className="two-card reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="two-bar" />
                <div className="two-icon"><c.Icon /></div>
                <div className="two-title">{c.title}</div>
                <div className="two-text">{c.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center' }}>
        <div className="section-inner">
          <div style={{ height: 260, overflow: 'hidden', border: '1px solid var(--border-gold)', marginBottom: 60 }} className="reveal">
            <img src={IMG.solar} alt="Fort Energy solar" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.75 }} />
          </div>
          <h2 className="section-h2 reveal">Visit <em className="italic">FortEnergy.com</em></h2>
          <div className="reveal d2" style={{ marginTop: 32 }}>
            <a href="https://www.fortenergy.com" target="_blank" rel="noopener noreferrer" className="btn-primary"><span>Visit fortenergy.com</span> ↗</a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// CONTACT
// ============================================================
function Contact() {
  useScrollReveal();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const f = k => e => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="page-enter">
      <PageHero img={IMG.heroContact} eyebrow="Contact Us" h1="Get in <em>Touch</em>" sub="Reach out to our global offices or send us a message directly." />
      <section className="section">
        <div className="section-inner">
          <div className="contact-grid">
            <div>
              {[
                { city: 'Geneva', country: 'Switzerland', img: IMG.geneva, addr: ['3rd & 4th floor', 'Rue du Mont-Blanc 14', '1201 Geneva, Switzerland'], phone: '+41 227415900', email: 'info@mont-fort.com' },
                { city: 'Dubai', country: 'United Arab Emirates', img: IMG.dubai, addr: ['1104 ICD Brookfield Place', 'Dubai International Financial Centre', 'Dubai, UAE'], phone: '+971 45914032', email: 'info@mont-fort.com' },
                { city: 'Singapore', country: 'Singapore', img: IMG.singapore, addr: ['0804 Marina One East Tower', '7 Straits View', '018936 Singapore'], phone: '+65 3105 1583', email: 'info@mont-fort.com' },
              ].map((o, i) => (
                <div className="office-card reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                  <img src={o.img} alt={o.city} className="office-img" />
                  <div className="office-city">{o.city}</div>
                  <div className="office-country">{o.country}</div>
                  <div className="office-addr">
                    {o.addr.map((l, j) => <div key={j}>{l}</div>)}
                    <div style={{ marginTop: 12 }}>
                      <div>T: <a href={`tel:${o.phone}`}>{o.phone}</a></div>
                      <div>E: <a href={`mailto:${o.email}`}>{o.email}</a></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="form-wrap reveal-r">
              <h3>Send us a message</h3>
              {!sent ? (
                <div>
                  {[
                    { label: 'Full Name *', key: 'name', type: 'text', placeholder: 'Your full name' },
                    { label: 'Email Address *', key: 'email', type: 'email', placeholder: 'your@email.com' },
                    { label: 'Company', key: 'company', type: 'text', placeholder: 'Your company name' },
                  ].map(({ label, key, type, placeholder }) => (
                    <div className="form-field-wrap" key={key}>
                      <label className="form-label">{label}</label>
                      <input className="form-input" type={type} placeholder={placeholder} value={form[key]} onChange={f(key)} />
                    </div>
                  ))}
                  <div className="form-field-wrap">
                    <label className="form-label">Message *</label>
                    <textarea className="form-input" placeholder="How can we help you?" rows={6} value={form.message} onChange={f('message')} style={{ resize: 'vertical' }} />
                  </div>
                  <button className="form-submit" onClick={() => form.name && form.email && form.message && setSent(true)}>
                    Send Message →
                  </button>
                  <div style={{ marginTop: 32, padding: '20px 24px', background: 'rgba(201,168,76,0.05)', borderLeft: '2px solid var(--gold)' }}>
                    <p style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.7 }}>
                      Media enquiries: <a href="mailto:media@mont-fort.com" style={{ color: 'var(--gold)', textDecoration: 'none' }}>media@mont-fort.com</a><br />
                      Compliance concerns: <a href="mailto:helpline@mont-fort.com" style={{ color: 'var(--gold)', textDecoration: 'none' }}>helpline@mont-fort.com</a>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="form-success-box">
                  <I.Check />
                  <h3>Message Sent</h3>
                  <p>Thank you for reaching out. Our team will get back to you shortly.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// LEGAL
// ============================================================
function PrivacyPolicy() {
  useScrollReveal();
  return (
    <div className="page-enter">
      <PageHero img={IMG.heroLegal} eyebrow="Legal" h1="Privacy <em>Policy</em>" />
      <section className="section">
        <div className="section-inner">
          <div className="legal-wrap reveal">
            <h2>1. Introduction</h2>
            <p>Montfort Group ("Montfort", "we", "us", or "our") is committed to protecting your privacy.</p>
            <h2>2. Information We Collect</h2>
            <p>We may collect personal data such as your name, email address, company, and any other information you voluntarily provide to us.</p>
            <ul>
              <li>Personal identification information (name, email, phone number)</li>
              <li>Company information</li>
              <li>Technical data (IP address, browser type, device information)</li>
              <li>Usage data (pages visited, time spent on site)</li>
            </ul>
            <h2>3. How We Use Your Information</h2>
            <p>We use the information we collect to respond to your inquiries, send communications, improve our website, and comply with legal obligations.</p>
            <h2>4. Disclosure of Your Information</h2>
            <p>We will not sell, trade, or otherwise transfer your personally identifiable information to outside parties.</p>
            <h2>5. Security of Your Information</h2>
            <p>We use administrative, technical, and physical security measures to help protect your personal information.</p>
            <h2>6. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at: <a href="mailto:info@mont-fort.com" style={{ color: 'var(--gold)' }}>info@mont-fort.com</a></p>
          </div>
        </div>
      </section>
    </div>
  );
}

function TermsOfUse() {
  useScrollReveal();
  return (
    <div className="page-enter">
      <PageHero img={IMG.heroLegal} eyebrow="Legal" h1="Terms of <em>Use</em>" />
      <section className="section">
        <div className="section-inner">
          <div className="legal-wrap reveal">
            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using the Montfort Group website, you accept and agree to be bound by the terms and provision of this agreement.</p>
            <h2>2. Use License</h2>
            <p>Permission is granted to temporarily download one copy of the materials for personal, non-commercial transitory viewing only.</p>
            <ul>
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or public display</li>
              <li>Attempt to decompile or reverse engineer any software on the website</li>
            </ul>
            <h2>3. Disclaimer</h2>
            <p>The materials on Montfort's website are provided on an 'as is' basis.</p>
            <h2>4. Governing Law</h2>
            <p>These terms and conditions are governed by and construed in accordance with the laws of Switzerland.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// BACK TO TOP
// ============================================================
function BackToTop() {
  const show = useBackToTop();
  return (
    <button className={`btt${show ? ' show' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <I.ArrowUp />
    </button>
  );
}

// ============================================================
// APP
// ============================================================
function AppInner() {
  const [loaded, setLoaded] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const handleDone = useCallback(() => {
    setLoaded(true);
    setTimeout(() => setLoaderVisible(false), 800);
  }, []);

  return (
    <>
      {loaderVisible && <Loader onDone={handleDone} />}
      <Cursor />
      <Navbar />
      <main style={{ minHeight: '100vh' }}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          <Route path="/trading" element={<Trading />} />
          <Route path="/capital" element={<Capital />} />
          <Route path="/maritime" element={<Maritime />} />
          <Route path="/fort-energy" element={<FortEnergy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppInner />
    </Router>
  );
}