import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  HashRouter as Router, Routes, Route, Link,
  useLocation, useNavigate, useParams
} from 'react-router-dom';

/* ─────────────────────────────────────────────
   NOTE: Uses HashRouter so no server config needed.
   Install deps: npm install react-router-dom lucide-react
   ───────────────────────────────────────────── */

/* ══════════════════════════════════════════════
   ICONS (inline SVG — no extra import needed)
══════════════════════════════════════════════ */
const Icon = ({ name, size = 18, style = {} }) => {
  const icons = {
    home: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    play: <><polygon points="5 3 19 12 5 21 5 3"/></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    sun: <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
    moon: <><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>,
    mic: <><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></>,
    micOff: <><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></>,
    skip: <><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></>,
    award: <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></>,
    star: <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>,
    zap: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
    target: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
    rocket: <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></>,
    briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>,
    crown: <><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z"/><line x1="5" y1="20" x2="19" y2="20"/></>,
    building: <><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22V12h6v10"/><path d="M8 7h.01"/><path d="M12 7h.01"/><path d="M16 7h.01"/><path d="M8 11h.01"/><path d="M12 11h.01"/><path d="M16 11h.01"/></>,
    code: <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 6 6l1.27-.81a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></>,
    mail: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    map: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
    globe: <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    check: <><polyline points="20 6 9 17 4 12"/></>,
    chevRight: <><polyline points="9 18 15 12 9 6"/></>,
    chart: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
    arrowLeft: <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
    arrowRight: <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    alert: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
    checkCircle: <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
    xCircle: <><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>,
    timer: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    trend: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    folder: <><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 0 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></>,
    user: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    grad: <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
    calc: <><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="12" y2="14"/></>,
    shirt: <><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/></>,
    phone2: <><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}>
      {icons[name] || <circle cx="12" cy="12" r="10" />}
    </svg>
  );
};

/* ══════════════════════════════════════════════
   DATA
══════════════════════════════════════════════ */
const QUESTION_BANK = {
  Banking: {
    easy: [
      "Tell me about yourself and why you want to pursue a career in Pakistan's banking sector?",
      "What do you know about Islamic Banking and its principles?",
      "What is the difference between a current account and savings account?",
      "What is KYC and why is it important in Pakistani banks?",
      "How does the State Bank of Pakistan regulate the banking sector?",
    ],
    medium: [
      "What role does microfinance play in Pakistan's economy?",
      "What are the key challenges facing Pakistan's banking sector today?",
      "How does the Roshan Digital Account work and who can open it?",
      "Why is SME financing important for Pakistan's economic growth?",
      "How does inflation impact the banking sector in Pakistan?",
    ],
    hard: [
      "How would you design a digital banking strategy for rural Pakistan?",
      "How would you handle Non-Performing Loans (NPLs) in a Pakistani bank?",
      "What strategies would you propose to improve financial inclusion for Pakistan's unbanked population?",
      "What has been the impact of CPEC on Pakistan's banking sector?",
      "How would you implement a risk management framework for a commercial bank?",
    ],
  },
  Telecom: {
    easy: [
      "Give an overview of Pakistan's telecom industry.",
      "What services do Jazz, Telenor, and Zong offer?",
      "What is the difference between 4G and 5G technology?",
      "What is the role of PTA in Pakistan's telecom sector?",
      "How has mobile banking impacted Pakistan's economy?",
    ],
    medium: [
      "How can telecom companies expand services to northern areas of Pakistan?",
      "What is the impact of spectrum auctions on Pakistan's telecom sector?",
      "How does the telecom sector contribute to Pakistan's GDP?",
      "What is the role of the Universal Service Fund (USF) in Pakistan?",
      "What are the challenges of providing mobile broadband in rural areas?",
    ],
    hard: [
      "Develop a 5G rollout strategy for Pakistan considering infrastructure challenges.",
      "How does the energy crisis impact telecom operations in Pakistan?",
      "How would you lead a digital transformation initiative for a telecom company?",
      "What steps would you take to bridge the digital divide in Pakistan?",
      "How would you implement a cybersecurity framework for a telecom company?",
    ],
  },
  Textile: {
    easy: [
      "Why is the textile industry important to Pakistan's economy?",
      "What are the major textile manufacturing hubs in Pakistan?",
      "Describe the supply chain from cotton to finished garment.",
      "What is the role of APTMA in Pakistan's textile sector?",
      "How much does textile contribute to Pakistan's exports?",
    ],
    medium: [
      "What challenges does Pakistan's textile industry face in global markets?",
      "How has GSP Plus benefited Pakistan's textile exports?",
      "How has the energy crisis affected the textile sector?",
      "What sustainable practices can Pakistani textile companies adopt?",
      "How does Pakistan compare to Bangladesh in textile exports?",
    ],
    hard: [
      "How would you develop a strategy to achieve Pakistan's textile export target of $50 billion?",
      "How can Industry 4.0 technologies be implemented in Pakistan's textile sector?",
      "What solutions would you propose to address Pakistan's cotton shortage?",
      "How would you set up a vertically integrated textile operation in Pakistan?",
      "How can Pakistan compete with China in the global textile market?",
    ],
  },
  IT: {
    easy: [
      "Describe the growth of Pakistan's IT industry in recent years.",
      "Name some major IT companies operating in Pakistan.",
      "What is the difference between frontend and backend development?",
      "What is PSEB and what role does it play?",
      "How has freelancing impacted Pakistan's IT sector?",
    ],
    medium: [
      "What challenges do Pakistani IT companies face in international markets?",
      "Why is Agile methodology important for software development?",
      "How can Pakistan attract venture capital for its tech startups?",
      "What role do IT parks play in developing Pakistan's tech ecosystem?",
      "How can Pakistan address the talent gap in its IT sector?",
    ],
    hard: [
      "Develop a strategy for Pakistan to become a top IT outsourcing destination.",
      "How would you scale a Pakistani SaaS product to a global market?",
      "How would you improve IT education quality in Pakistan's universities?",
      "What is your plan to create Pakistan's first tech unicorn?",
      "How can blockchain technology be applied in Pakistan's public sector?",
    ],
  },
  Intern: {
    easy: [
      "Tell me about yourself and your academic background.",
      "Why are you interested in this internship opportunity?",
      "What specific skills do you hope to develop during this internship?",
      "How do you manage your time when handling multiple tasks?",
      "What do you know about our company and its work?",
    ],
    medium: [
      "Describe a significant project you completed during your studies.",
      "How do you handle criticism and feedback on your work?",
      "What are your career goals after completing this internship?",
      "Describe a time you successfully worked as part of a team.",
      "What software tools and technical skills do you currently have?",
    ],
    hard: [
      "How do you plan to add measurable value in your first 30 days?",
      "How would you handle a situation where you disagree with your supervisor?",
      "Describe a process improvement idea you would implement here.",
      "How do you stay updated with the latest trends in your field?",
      "Tell me about a complex problem you solved and your approach.",
    ],
  },
  Accountant: {
    easy: [
      "Walk me through your accounting background and qualifications.",
      "What is the difference between Accounts Payable and Accounts Receivable?",
      "Explain the basic accounting equation.",
      "What accounting software are you proficient in?",
      "Describe your experience working in a Pakistani company.",
    ],
    medium: [
      "What is the difference between cash basis and accrual basis accounting?",
      "How do you handle tax filing in Pakistan?",
      "What are the key FBR regulations every accountant must know?",
      "Walk me through the bank reconciliation process.",
      "How do you ensure accuracy and consistency in financial reporting?",
    ],
    hard: [
      "How would you handle an FBR audit for a medium-sized company?",
      "How would you design an internal control system to prevent fraud?",
      "How has the adoption of IFRS impacted Pakistani companies?",
      "How would you approach working capital management for a manufacturing firm?",
      "What legal tax optimization strategies would you recommend?",
    ],
  },
  Manager: {
    easy: [
      "Describe your management experience and leadership style.",
      "How do you motivate your team to achieve targets?",
      "How do you approach project management and planning?",
      "How do you perform under deadlines and high-pressure situations?",
      "What does being a good manager mean in a Pakistani corporate environment?",
    ],
    medium: [
      "How do you resolve conflicts within your team?",
      "How do you handle an underperforming employee?",
      "Describe your approach to resource allocation across multiple projects.",
      "How do you communicate organizational goals to your team?",
      "Tell me about a project you managed from start to successful completion.",
    ],
    hard: [
      "How would you lead your team through major organizational change?",
      "What strategies do you use for talent retention in a competitive market?",
      "How do you balance stakeholder expectations when they conflict?",
      "How would you design a performance management system for 500+ employees?",
      "Describe how you handled a major crisis and what you learned from it.",
    ],
  },
};

const PERSONAS = {
  professional: { name: 'Professional HR', icon: 'briefcase', color: '#6366f1', style: 'Formal', desc: 'Experienced corporate interviewer', rate: 0.9, pitch: 1.0 },
  friendly: { name: 'Friendly HR', icon: 'users', color: '#10b981', style: 'Warm', desc: 'Warm & supportive approach', rate: 1.0, pitch: 1.3 },
  senior: { name: 'Senior Manager', icon: 'award', color: '#f59e0b', style: 'Thorough', desc: 'Industry veteran, very thorough', rate: 0.85, pitch: 0.8 },
  executive: { name: 'CEO / Director', icon: 'crown', color: '#ef4444', style: 'Strategic', desc: 'C-suite executive perspective', rate: 0.95, pitch: 1.1 },
  startup: { name: 'Startup Founder', icon: 'rocket', color: '#8b5cf6', style: 'Energetic', desc: 'Fast-paced, energetic & creative', rate: 1.1, pitch: 1.0 },
};

const CATEGORIES = { Industry: ['Banking', 'Telecom', 'Textile', 'IT'], 'Role-Based': ['Intern', 'Accountant', 'Manager'] };

const CAT_META = {
  Banking: { icon: 'building', color: '#3b82f6', emoji: '🏦' },
  Telecom: { icon: 'phone2', color: '#10b981', emoji: '📡' },
  Textile: { icon: 'shirt', color: '#f59e0b', emoji: '👔' },
  IT: { icon: 'code', color: '#8b5cf6', emoji: '💻' },
  Intern: { icon: 'grad', color: '#ec4899', emoji: '🎓' },
  Accountant: { icon: 'calc', color: '#06b6d4', emoji: '🧮' },
  Manager: { icon: 'crown', color: '#ef4444', emoji: '👑' },
};

const FALLBACK_FB = [
  { score: 8, text: "Strong answer with good contextual awareness of Pakistan's industry landscape. You demonstrated solid knowledge and communicated your points clearly.", tags: ['Strong', 'Clear', 'Contextual'] },
  { score: 7, text: "Good response overall. You covered the main points well. To score higher, try adding specific data points or real-world examples from Pakistan.", tags: ['Good', 'Relevant', 'Add Examples'] },
  { score: 9, text: "Excellent answer! You showed deep knowledge and strong command of the subject. Your Pakistan-specific insights were particularly impressive.", tags: ['Excellent', 'Deep Knowledge', 'Insightful'] },
  { score: 6, text: "Decent attempt, but the answer lacked depth. Consider elaborating on your key points and backing them up with specific examples or data.", tags: ['Decent', 'Needs Depth', 'Improve'] },
  { score: 10, text: "Perfect answer! You demonstrated exceptional expertise and gave a comprehensive, structured response. This is exactly what interviewers want to hear.", tags: ['Perfect', 'Expert', 'Hire Now'] },
  { score: 5, text: "The answer was too brief and missed some key points. Try to structure your response using the STAR method and cover more ground.", tags: ['Brief', 'Structure More', 'Practice'] },
];

const TIPS = [
  "Use the STAR method: Situation, Task, Action, Result.",
  "Research the company before your interview.",
  "Prepare 3 questions to ask the interviewer.",
  "Practice out loud — not just in your head.",
  "Arrive 10 minutes early or join 5 minutes early online.",
  "Dress one level above the company dress code.",
  "Make eye contact and maintain open body language.",
  "Pause and think before answering — it's okay to take a moment.",
];

/* ══════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════ */
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const scoreColor = s => s >= 8 ? '#10b981' : s >= 6 ? '#f59e0b' : '#ef4444';
const fmtTime = t => `${Math.floor(t / 60).toString().padStart(2, '0')}:${(t % 60).toString().padStart(2, '0')}`;
const initials = name => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

/* ══════════════════════════════════════════════
   STYLES
══════════════════════════════════════════════ */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0d0d14;
      --bg2: #13131f;
      --bg3: #1a1a2e;
      --surface: #1e1e30;
      --surface2: #252540;
      --border: rgba(255,255,255,0.08);
      --border2: rgba(255,255,255,0.14);
      --text: #f0f0f8;
      --text2: #a0a0c0;
      --text3: #606080;
      --accent: #6366f1;
      --accent2: #818cf8;
      --green: #10b981;
      --amber: #f59e0b;
      --red: #ef4444;
      --pink: #ec4899;
      --purple: #8b5cf6;
      --cyan: #06b6d4;
      --font: 'Sora', sans-serif;
      --mono: 'JetBrains Mono', monospace;
      --radius: 12px;
      --radius-sm: 8px;
      --shadow: 0 4px 24px rgba(0,0,0,0.4);
      --shadow-lg: 0 8px 48px rgba(0,0,0,0.6);
    }

    [data-theme="light"] {
      --bg: #f4f4f8;
      --bg2: #eeeef5;
      --bg3: #e8e8f0;
      --surface: #ffffff;
      --surface2: #f0f0f8;
      --border: rgba(0,0,0,0.08);
      --border2: rgba(0,0,0,0.14);
      --text: #0d0d20;
      --text2: #40405a;
      --text3: #8080a0;
      --shadow: 0 4px 24px rgba(0,0,0,0.1);
      --shadow-lg: 0 8px 48px rgba(0,0,0,0.15);
    }

    html, body, #root { height: 100%; }

    body {
      font-family: var(--font);
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      transition: background 0.3s, color 0.3s;
    }

    /* ── SCROLLBAR ── */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg2); }
    ::-webkit-scrollbar-thumb { background: var(--surface2); border-radius: 3px; }

    /* ── BACKGROUND ── */
    .bg-mesh {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background:
        radial-gradient(ellipse 60% 50% at 20% 20%, rgba(99,102,241,0.12) 0%, transparent 60%),
        radial-gradient(ellipse 50% 40% at 80% 80%, rgba(139,92,246,0.1) 0%, transparent 60%),
        radial-gradient(ellipse 40% 60% at 50% 50%, rgba(6,182,212,0.06) 0%, transparent 70%);
    }

    /* ── LAYOUT ── */
    .app { position: relative; min-height: 100vh; display: flex; flex-direction: column; }
    .main { flex: 1; position: relative; z-index: 1; padding-top: 64px; }

    /* ── NAVBAR ── */
    .navbar {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      height: 64px;
      display: flex; align-items: center; padding: 0 24px; gap: 8px;
      background: rgba(13,13,20,0.85);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border);
    }
    [data-theme="light"] .navbar { background: rgba(244,244,248,0.85); }
    .nav-brand { font-size: 18px; font-weight: 700; letter-spacing: -0.5px; margin-right: auto; }
    .nav-brand a { text-decoration: none; color: var(--text); display: flex; align-items: center; gap: 8px; }
    .brand-pk { color: var(--accent2); }
    .nav-links { display: flex; align-items: center; gap: 4px; }
    .nav-link {
      display: flex; align-items: center; gap: 6px;
      padding: 6px 14px; border-radius: var(--radius-sm);
      text-decoration: none; color: var(--text2); font-size: 14px; font-weight: 500;
      transition: all 0.2s;
    }
    .nav-link:hover { background: var(--surface); color: var(--text); }
    .nav-link.active { background: var(--accent); color: #fff; }
    .theme-btn {
      width: 36px; height: 36px; border-radius: var(--radius-sm);
      border: 1px solid var(--border2); background: var(--surface);
      color: var(--text2); cursor: pointer; display: flex; align-items: center; justify-content: center;
      transition: all 0.2s; margin-left: 8px;
    }
    .theme-btn:hover { background: var(--surface2); color: var(--text); }
    .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
    .hamburger span { display: block; width: 22px; height: 2px; background: var(--text2); border-radius: 2px; transition: all 0.2s; }

    /* ── BUTTONS ── */
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 10px 20px; border-radius: var(--radius-sm); font-size: 14px; font-weight: 600;
      cursor: pointer; border: none; transition: all 0.2s; font-family: var(--font);
      white-space: nowrap;
    }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover { background: #5254cc; transform: translateY(-1px); box-shadow: 0 4px 16px rgba(99,102,241,0.4); }
    .btn-primary:active { transform: translateY(0); }
    .btn-ghost { background: var(--surface); color: var(--text2); border: 1px solid var(--border2); }
    .btn-ghost:hover { background: var(--surface2); color: var(--text); }
    .btn-danger { background: rgba(239,68,68,0.15); color: var(--red); border: 1px solid rgba(239,68,68,0.3); }
    .btn-danger:hover { background: rgba(239,68,68,0.25); }
    .btn-lg { padding: 14px 28px; font-size: 15px; border-radius: var(--radius); }
    .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none !important; }

    /* ── CARDS ── */
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 24px;
    }

    /* ── HOME PAGE ── */
    .home { padding: 0 24px 80px; max-width: 1200px; margin: 0 auto; }
    .hero { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; padding: 80px 0 60px; }
    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(99,102,241,0.15); color: var(--accent2);
      border: 1px solid rgba(99,102,241,0.3); border-radius: 100px;
      padding: 6px 16px; font-size: 13px; font-weight: 600; margin-bottom: 20px;
    }
    .hero h1 { font-size: clamp(32px, 4vw, 52px); font-weight: 700; line-height: 1.15; letter-spacing: -1px; margin-bottom: 20px; }
    .grad-text {
      background: linear-gradient(135deg, #6366f1, #a78bfa, #06b6d4);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .hero p { font-size: 17px; color: var(--text2); line-height: 1.7; margin-bottom: 32px; max-width: 480px; }
    .hero-btns { display: flex; gap: 12px; flex-wrap: wrap; }
    .streak-pill {
      display: inline-flex; align-items: center; gap: 8px; margin-top: 20px;
      background: rgba(245,158,11,0.15); color: var(--amber); border: 1px solid rgba(245,158,11,0.3);
      border-radius: 100px; padding: 6px 16px; font-size: 13px; font-weight: 600;
    }
    .hero-card {
      background: var(--surface); border: 1px solid var(--border2); border-radius: 20px;
      padding: 28px; box-shadow: var(--shadow-lg);
      animation: float 4s ease-in-out infinite;
    }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
    .hc-header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
    .hc-avatar {
      width: 48px; height: 48px; border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--purple));
      display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 16px; color: #fff; flex-shrink: 0;
    }
    .hc-name { font-weight: 600; font-size: 15px; }
    .hc-status { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--green); }
    .live-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green); display: inline-block; animation: pulse 1.5s infinite; }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
    .hc-q { font-size: 14px; color: var(--text2); line-height: 1.6; margin-bottom: 20px; font-style: italic; }
    .hc-waves { display: flex; align-items: center; gap: 3px; height: 32px; margin-bottom: 20px; }
    .hc-wave {
      width: 4px; border-radius: 2px; background: var(--accent);
      animation: wave 1s ease-in-out infinite;
    }
    @keyframes wave { 0%,100%{height:6px;opacity:0.4} 50%{height:28px;opacity:1} }
    .hc-score { display: flex; justify-content: space-between; align-items: center; }
    .hc-score-val { font-size: 20px; font-weight: 700; color: var(--green); }

    /* ── STATS ── */
    .stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin: 48px 0; }
    .stat {
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 24px; text-align: center;
    }
    .stat-num { font-size: 36px; font-weight: 700; color: var(--accent2); letter-spacing: -1px; }
    .stat-lbl { font-size: 13px; color: var(--text3); margin-top: 4px; }

    /* ── TIP BANNER ── */
    .tip-banner {
      background: linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1));
      border: 1px solid rgba(99,102,241,0.2); border-radius: var(--radius);
      padding: 20px 24px; display: flex; align-items: flex-start; gap: 16px; margin: 0 0 48px;
    }
    .tip-label { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; color: var(--accent2); margin-bottom: 4px; }
    .tip-text { font-size: 15px; color: var(--text); }

    /* ── FEATURES ── */
    .section-title { font-size: 28px; font-weight: 700; letter-spacing: -0.5px; text-align: center; margin-bottom: 36px; }
    .features { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; margin-bottom: 60px; }
    .feature {
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 28px 24px; transition: all 0.3s;
    }
    .feature:hover { border-color: var(--border2); transform: translateY(-4px); box-shadow: var(--shadow); }
    .feature-icon { width: 48px; height: 48px; border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
    .feature h3 { font-size: 16px; font-weight: 600; margin-bottom: 8px; }
    .feature p { font-size: 14px; color: var(--text2); line-height: 1.6; }

    /* ── CTA ── */
    .cta {
      background: linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.12));
      border: 1px solid rgba(99,102,241,0.2); border-radius: 20px;
      padding: 60px 40px; text-align: center;
    }
    .cta h2 { font-size: 32px; font-weight: 700; letter-spacing: -0.5px; margin-bottom: 12px; }
    .cta p { color: var(--text2); margin-bottom: 28px; font-size: 16px; }

    /* ── PAGE HEADER ── */
    .page-header { text-align: center; padding: 48px 24px 36px; }
    .page-header h1 { font-size: 32px; font-weight: 700; letter-spacing: -0.5px; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; gap: 10px; }
    .page-header p { color: var(--text2); font-size: 16px; }

    /* ── TIPS PAGE ── */
    .tips-page { max-width: 1100px; margin: 0 auto; padding: 0 24px 80px; }
    .tips-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(240px,1fr)); gap: 20px; margin-bottom: 48px; }
    .tip-card {
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 24px; transition: all 0.2s;
    }
    .tip-card:hover { border-color: var(--border2); transform: translateY(-2px); }
    .tip-card-icon { margin-bottom: 14px; }
    .tip-card h3 { font-size: 15px; font-weight: 600; margin-bottom: 8px; }
    .tip-card p { font-size: 14px; color: var(--text2); line-height: 1.6; }
    .dos-donts { margin-bottom: 48px; }
    .dos-donts h2 { font-size: 24px; font-weight: 700; margin-bottom: 20px; }
    .dos-donts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .dos-col, .donts-col { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; }
    .dos-col h3 { color: var(--green); display: flex; align-items: center; gap: 8px; margin-bottom: 16px; font-size: 15px; }
    .donts-col h3 { color: var(--red); display: flex; align-items: center; gap: 8px; margin-bottom: 16px; font-size: 15px; }
    .do-item, .dont-item { font-size: 14px; padding: 10px 0; border-bottom: 1px solid var(--border); color: var(--text2); }
    .do-item:last-child, .dont-item:last-child { border-bottom: none; }
    .star-section { margin-bottom: 48px; }
    .star-section h2 { font-size: 24px; font-weight: 700; margin-bottom: 20px; display: flex; align-items: center; gap: 8px; }
    .star-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
    .star-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; text-align: center; }
    .star-letter { font-size: 48px; font-weight: 700; line-height: 1; margin-bottom: 8px; }
    .star-word { font-size: 16px; font-weight: 600; margin-bottom: 8px; }
    .star-card p { font-size: 13px; color: var(--text2); line-height: 1.6; }

    /* ── SETUP PAGE ── */
    .setup-page { max-width: 860px; margin: 0 auto; padding: 40px 24px 80px; }
    .setup-header { margin-bottom: 40px; }
    .back-link { display: inline-flex; align-items: center; gap: 6px; color: var(--text3); font-size: 14px; cursor: pointer; background: none; border: none; margin-bottom: 16px; transition: color 0.2s; font-family: var(--font); }
    .back-link:hover { color: var(--text); }
    .setup-header h1 { font-size: 28px; font-weight: 700; margin-bottom: 8px; }
    .setup-header p { color: var(--text2); }
    .setup-section { margin-bottom: 36px; }
    .setup-label { font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; color: var(--text3); margin-bottom: 14px; display: flex; align-items: center; gap: 8px; }
    .cat-tabs { display: flex; gap: 8px; }
    .cat-tab {
      display: flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: var(--radius-sm);
      border: 1px solid var(--border2); background: var(--surface); color: var(--text2);
      font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: var(--font);
    }
    .cat-tab:hover { background: var(--surface2); color: var(--text); }
    .cat-tab.active { background: var(--accent); color: #fff; border-color: var(--accent); }
    .type-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(160px,1fr)); gap: 12px; }
    .type-btn {
      display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-radius: var(--radius);
      border: 1px solid var(--border2); background: var(--surface); color: var(--text2);
      font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: var(--font);
    }
    .type-btn:hover { background: var(--surface2); color: var(--text); border-color: var(--border2); }
    .type-btn.selected { border-color: var(--accent); color: var(--accent2); background: rgba(99,102,241,0.1); }
    .type-emoji { font-size: 24px; flex-shrink: 0; }
    .diff-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
    .diff-btn {
      padding: 18px 20px; border-radius: var(--radius); border: 1px solid var(--border2);
      background: var(--surface); cursor: pointer; transition: all 0.2s; text-align: left; font-family: var(--font);
    }
    .diff-btn:hover { border-color: var(--border2); background: var(--surface2); }
    .diff-btn.selected { border-color: var(--accent); background: rgba(99,102,241,0.1); }
    .diff-label { font-size: 15px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
    .diff-meta { font-size: 12px; color: var(--text3); }
    .diff-btn.easy.selected .diff-label { color: var(--green); }
    .diff-btn.medium.selected .diff-label { color: var(--amber); }
    .diff-btn.hard.selected .diff-label { color: var(--red); }
    .persona-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(240px,1fr)); gap: 12px; }
    .persona-card {
      display: flex; align-items: center; gap: 14px; padding: 16px;
      border: 1px solid var(--border2); border-radius: var(--radius);
      background: var(--surface); cursor: pointer; transition: all 0.2s;
      text-align: left; position: relative; font-family: var(--font);
    }
    .persona-card:hover { background: var(--surface2); }
    .persona-card.selected { border-color: var(--accent); background: rgba(99,102,241,0.08); }
    .persona-avatar {
      width: 44px; height: 44px; border-radius: 50%; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center; font-size: 20px;
    }
    .persona-name { font-size: 14px; font-weight: 600; color: var(--text); margin-bottom: 2px; }
    .persona-style { font-size: 12px; font-weight: 600; margin-bottom: 2px; }
    .persona-desc { font-size: 12px; color: var(--text3); }
    .persona-check {
      position: absolute; top: 12px; right: 12px; width: 20px; height: 20px;
      background: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center;
    }
    .setup-summary {
      background: var(--surface); border: 1px solid var(--border2); border-radius: var(--radius);
      padding: 24px; display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap;
    }
    .summary-pills { display: flex; gap: 8px; flex-wrap: wrap; }
    .pill {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--surface2); border: 1px solid var(--border); border-radius: 100px;
      padding: 6px 12px; font-size: 13px; color: var(--text2);
    }

    /* ── INTERVIEW PAGE ── */
    .interview-page { display: flex; flex-direction: column; height: calc(100vh - 64px); overflow: hidden; }
    .topbar {
      display: flex; align-items: center; gap: 16px; padding: 12px 24px;
      background: var(--surface); border-bottom: 1px solid var(--border); flex-shrink: 0;
    }
    .meta-tags { display: flex; gap: 8px; margin-right: auto; }
    .meta-tag {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--surface2); border: 1px solid var(--border); border-radius: 100px;
      padding: 4px 12px; font-size: 12px; font-weight: 600; color: var(--text2);
    }
    .meta-tag.diff-easy { color: var(--green); background: rgba(16,185,129,0.1); border-color: rgba(16,185,129,0.3); }
    .meta-tag.diff-medium { color: var(--amber); background: rgba(245,158,11,0.1); border-color: rgba(245,158,11,0.3); }
    .meta-tag.diff-hard { color: var(--red); background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.3); }
    .meta-tag.demo-tag { color: var(--purple); background: rgba(139,92,246,0.1); border-color: rgba(139,92,246,0.3); }
    .progress-wrap { display: flex; align-items: center; gap: 12px; }
    .q-counter { font-size: 13px; color: var(--text3); white-space: nowrap; }
    .progress-track { width: 140px; height: 4px; background: var(--surface2); border-radius: 2px; overflow: hidden; }
    .progress-fill { height: 100%; background: var(--accent); border-radius: 2px; transition: width 0.4s; }
    .timer {
      display: flex; align-items: center; gap: 8px; font-family: var(--mono);
      font-size: 14px; font-weight: 500; color: var(--text2);
    }
    .timer.urgent { color: var(--red); animation: blink 1s infinite; }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.5} }

    .interview-body { display: grid; grid-template-columns: 360px 1fr; flex: 1; overflow: hidden; }
    .iv-left { border-right: 1px solid var(--border); overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 20px; }
    .iv-right { overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px; }

    .interviewer-card {
      background: var(--surface2); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 20px; text-align: center;
    }
    .iv-avatar-wrap {
      position: relative; width: 80px; height: 80px; margin: 0 auto 16px;
    }
    .iv-avatar {
      width: 80px; height: 80px; border-radius: 50%; border: 3px solid var(--border2);
      background: linear-gradient(135deg, var(--accent), var(--purple));
      display: flex; align-items: center; justify-content: center;
      font-size: 28px; font-weight: 700; color: #fff; transition: border-color 0.3s;
    }
    .iv-avatar-wrap.speaking .iv-avatar { border-color: var(--accent); }
    .pulse-ring {
      position: absolute; inset: -6px; border-radius: 50%; border: 2px solid var(--accent);
      opacity: 0; animation: pulseRing 1.5s ease-out infinite;
    }
    .iv-avatar-wrap.speaking .pulse-ring { opacity: 1; }
    @keyframes pulseRing { 0%{transform:scale(0.9);opacity:0.8} 100%{transform:scale(1.2);opacity:0} }
    .iv-name { font-size: 15px; font-weight: 600; margin-bottom: 4px; }
    .iv-status { font-size: 12px; display: flex; align-items: center; justify-content: center; gap: 6px; color: var(--text3); }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--text3); flex-shrink: 0; }
    .status-dot.speaking { background: var(--accent); animation: pulse 1s infinite; }
    .status-dot.listening { background: var(--green); animation: pulse 1s infinite; }
    .audio-bars { display: flex; align-items: center; justify-content: center; gap: 3px; margin-top: 12px; height: 24px; }
    .audio-bar { width: 3px; background: var(--accent); border-radius: 2px; animation: audioWave 0.8s ease-in-out infinite; }
    @keyframes audioWave { 0%,100%{height:4px;opacity:0.4} 50%{height:20px;opacity:1} }

    .q-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; }
    .q-badge-row { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
    .q-badge { background: var(--accent); color: #fff; border-radius: 6px; padding: 3px 10px; font-size: 12px; font-weight: 700; }
    .q-diff-badge { font-size: 12px; color: var(--text3); }
    .q-text { font-size: 15px; line-height: 1.65; color: var(--text); }

    .answer-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; flex: 1; display: flex; flex-direction: column; }
    .answer-hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .answer-hdr h3 { font-size: 15px; font-weight: 600; }
    .char-count { font-size: 12px; color: var(--text3); font-family: var(--mono); }
    .answer-textarea {
      flex: 1; min-height: 160px; background: var(--bg2); border: 1px solid var(--border);
      border-radius: var(--radius-sm); padding: 14px; color: var(--text);
      font-family: var(--font); font-size: 14px; line-height: 1.6; resize: none;
      transition: border-color 0.2s; outline: none;
    }
    .answer-textarea:focus { border-color: var(--accent); }
    .answer-textarea::placeholder { color: var(--text3); }
    .answer-controls { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; gap: 12px; flex-wrap: wrap; }
    .voice-btn {
      display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: var(--radius-sm);
      border: 1px solid var(--border2); background: var(--surface2); color: var(--text2);
      font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; font-family: var(--font);
    }
    .voice-btn:hover { background: var(--surface); color: var(--text); }
    .voice-btn.listening { background: rgba(16,185,129,0.15); border-color: rgba(16,185,129,0.4); color: var(--green); animation: voicePulse 1.5s infinite; }
    @keyframes voicePulse { 0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,0.3)} 50%{box-shadow:0 0 0 6px rgba(16,185,129,0)} }
    .voice-btn:disabled { opacity: 0.4; cursor: not-allowed; }
    .answer-actions { display: flex; gap: 10px; }
    .end-wrap { display: flex; justify-content: center; }
    .end-btn { background: none; border: none; color: var(--text3); font-size: 13px; cursor: pointer; font-family: var(--font); text-decoration: underline; }
    .end-btn:hover { color: var(--red); }

    /* ── FEEDBACK ── */
    .feedback-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; }
    .feedback-hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .feedback-hdr h3 { font-size: 15px; font-weight: 600; }
    .score-badge { font-size: 24px; font-weight: 700; font-family: var(--mono); }
    .score-track { height: 6px; background: var(--surface2); border-radius: 3px; overflow: hidden; margin-bottom: 16px; }
    .score-fill { height: 100%; border-radius: 3px; transition: width 0.6s ease; }
    .feedback-text { font-size: 14px; color: var(--text2); line-height: 1.7; margin-bottom: 14px; }
    .feedback-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .fb-tag {
      background: rgba(99,102,241,0.12); color: var(--accent2);
      border: 1px solid rgba(99,102,241,0.25); border-radius: 100px;
      padding: 4px 12px; font-size: 12px; font-weight: 600;
    }
    .analyzing { display: flex; align-items: center; gap: 12px; color: var(--text3); font-size: 14px; }

    /* ── SPINNER ── */
    .spinner {
      width: 20px; height: 20px; border: 2px solid var(--border2);
      border-top-color: var(--accent); border-radius: 50%;
      animation: spin 0.7s linear infinite; flex-shrink: 0;
    }
    .spinner.lg { width: 36px; height: 36px; border-width: 3px; }
    @keyframes spin { to{transform:rotate(360deg)} }
    .loading-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 200; display: flex; align-items: center; justify-content: center; }
    .loading-modal { background: var(--surface); border: 1px solid var(--border2); border-radius: var(--radius); padding: 32px 40px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px; }

    /* ── RESULTS PAGE ── */
    .results-page { max-width: 960px; margin: 0 auto; padding: 40px 24px 80px; }
    .decision-card {
      display: flex; align-items: center; gap: 20px;
      border: 1px solid; border-radius: var(--radius); padding: 24px 28px; margin-bottom: 32px;
    }
    .decision-card h2 { font-size: 22px; font-weight: 700; margin-bottom: 4px; }
    .decision-card p { color: var(--text2); font-size: 15px; }
    .results-grid { display: grid; grid-template-columns: 280px 1fr; gap: 20px; margin-bottom: 28px; }
    .score-card {
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 24px; text-align: center;
    }
    .score-ring { position: relative; width: 140px; height: 140px; margin: 0 auto 20px; }
    .score-pct { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .score-pct-num { font-size: 32px; font-weight: 700; font-family: var(--mono); letter-spacing: -1px; }
    .score-pct-lbl { font-size: 12px; color: var(--text3); }
    .score-breakdown { display: flex; flex-direction: column; gap: 10px; }
    .sb-item { display: flex; justify-content: space-between; font-size: 14px; padding-bottom: 10px; border-bottom: 1px solid var(--border); }
    .sb-item:last-child { border-bottom: none; }
    .sb-item span { color: var(--text3); }
    .sb-item strong { color: var(--text); font-weight: 600; }
    .q-review-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; }
    .q-review-card h3 { font-size: 16px; font-weight: 600; margin-bottom: 16px; }
    .q-review-list { display: flex; flex-direction: column; gap: 12px; }
    .qr-item { display: flex; align-items: center; gap: 12px; }
    .qr-num { width: 28px; height: 28px; background: var(--surface2); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; }
    .qr-text { flex: 1; font-size: 13px; color: var(--text2); }
    .qr-right { display: flex; align-items: center; gap: 10px; }
    .qr-bar { width: 80px; height: 4px; background: var(--surface2); border-radius: 2px; overflow: hidden; }
    .qr-fill { height: 100%; border-radius: 2px; }
    .qr-score { font-size: 13px; font-weight: 600; font-family: var(--mono); min-width: 36px; text-align: right; }
    .results-actions { display: flex; gap: 12px; margin-bottom: 28px; flex-wrap: wrap; }
    .action-btn {
      display: flex; align-items: center; gap: 8px; padding: 12px 20px;
      border-radius: var(--radius-sm); font-size: 14px; font-weight: 600;
      cursor: pointer; border: 1px solid var(--border2); background: var(--surface); color: var(--text2);
      transition: all 0.2s; font-family: var(--font);
    }
    .action-btn:hover { background: var(--surface2); color: var(--text); }
    .action-btn.cert { color: var(--amber); border-color: rgba(245,158,11,0.3); background: rgba(245,158,11,0.08); }
    .action-btn.export { color: var(--cyan); border-color: rgba(6,182,212,0.3); background: rgba(6,182,212,0.08); }
    .action-btn.retry { color: var(--accent2); border-color: rgba(99,102,241,0.3); background: rgba(99,102,241,0.08); }
    .history-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; }
    .history-card h3 { font-size: 16px; font-weight: 600; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
    .hi-item { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--border); font-size: 14px; }
    .hi-item:last-child { border-bottom: none; }
    .hi-type { flex: 1; display: flex; align-items: center; gap: 6px; font-weight: 500; }
    .hi-diff { color: var(--text3); font-size: 13px; width: 70px; }
    .hi-score { font-family: var(--mono); font-weight: 700; width: 50px; text-align: right; }
    .hi-date { color: var(--text3); font-size: 12px; width: 90px; text-align: right; }

    /* ── USERS PAGE ── */
    .users-page { max-width: 1100px; margin: 0 auto; padding: 0 24px 80px; }
    .users-controls { display: flex; gap: 12px; margin-bottom: 16px; }
    .search-wrap { flex: 1; position: relative; }
    .search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text3); }
    .search-input {
      width: 100%; padding: 10px 36px 10px 40px; border-radius: var(--radius-sm);
      border: 1px solid var(--border2); background: var(--surface);
      color: var(--text); font-size: 14px; outline: none; font-family: var(--font);
      transition: border-color 0.2s;
    }
    .search-input:focus { border-color: var(--accent); }
    .search-clear { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; color: var(--text3); cursor: pointer; display: flex; }
    .sort-select {
      padding: 10px 16px; border-radius: var(--radius-sm); border: 1px solid var(--border2);
      background: var(--surface); color: var(--text); font-size: 14px; cursor: pointer; outline: none;
      font-family: var(--font);
    }
    .results-meta { font-size: 13px; color: var(--text3); margin-bottom: 16px; }
    .users-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(280px,1fr)); gap: 16px; }
    .user-card {
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 20px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 14px;
    }
    .user-card:hover { border-color: var(--border2); transform: translateY(-2px); box-shadow: var(--shadow); }
    .user-avatar {
      width: 44px; height: 44px; border-radius: 50%; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      font-size: 14px; font-weight: 700; color: #fff;
    }
    .user-info { flex: 1; min-width: 0; }
    .user-name { font-size: 15px; font-weight: 600; margin-bottom: 2px; }
    .user-uname { font-size: 12px; color: var(--text3); margin-bottom: 6px; }
    .user-detail { font-size: 12px; color: var(--text2); display: flex; align-items: center; gap: 5px; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .empty-state { text-align: center; padding: 80px 24px; color: var(--text3); }
    .empty-state h3 { margin: 16px 0 8px; font-size: 18px; color: var(--text2); }
    .empty-state p { margin-bottom: 20px; }

    /* ── USER DETAIL PAGE ── */
    .user-detail { max-width: 800px; margin: 0 auto; padding: 40px 24px 80px; }
    .user-hero { border-radius: var(--radius); padding: 32px; margin-bottom: 24px; display: flex; align-items: center; gap: 20px; }
    .user-hero-avatar { width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: 700; color: #fff; flex-shrink: 0; }
    .user-hero h1 { font-size: 24px; font-weight: 700; margin-bottom: 4px; }
    .user-hero p { opacity: 0.8; font-size: 14px; }
    .ud-tabs { display: flex; gap: 4px; margin-bottom: 20px; border-bottom: 1px solid var(--border); padding-bottom: 0; }
    .ud-tab {
      display: flex; align-items: center; gap: 8px; padding: 10px 18px;
      border: none; background: none; color: var(--text3); font-size: 14px; font-weight: 500;
      cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; font-family: var(--font);
      transition: all 0.2s;
    }
    .ud-tab:hover { color: var(--text); }
    .ud-tab.active { color: var(--accent2); border-bottom-color: var(--accent); }
    .ud-info-grid { display: flex; flex-direction: column; gap: 0; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
    .ud-info-item { display: flex; align-items: flex-start; gap: 14px; padding: 16px 20px; border-bottom: 1px solid var(--border); }
    .ud-info-item:last-child { border-bottom: none; }
    .udi-label { font-size: 12px; color: var(--text3); margin-bottom: 2px; }
    .udi-value { font-size: 14px; color: var(--text); }
    .posts-grid { display: flex; flex-direction: column; gap: 12px; }
    .post-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; }
    .post-card h4 { font-size: 15px; font-weight: 600; margin-bottom: 8px; text-transform: capitalize; }
    .post-card p { font-size: 14px; color: var(--text2); line-height: 1.6; }

    /* ── CERTIFICATE MODAL ── */
    .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 300; display: flex; align-items: center; justify-content: center; padding: 24px; }
    .cert-modal { background: var(--surface); border: 1px solid var(--border2); border-radius: 20px; padding: 0; max-width: 540px; width: 100%; position: relative; overflow: hidden; }
    .cert-close { position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border2); background: var(--surface2); color: var(--text2); cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 1; }
    .certificate { padding: 40px; }
    .cert-logo { display: flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 700; margin-bottom: 8px; color: var(--accent2); }
    .cert-title { font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--text3); margin-bottom: 32px; }
    .cert-body { text-align: center; margin-bottom: 32px; }
    .cert-presented { font-size: 14px; color: var(--text3); margin-bottom: 10px; }
    .cert-role { font-size: 22px; font-weight: 700; color: var(--text); margin-bottom: 16px; }
    .cert-desc { font-size: 14px; color: var(--text2); line-height: 1.7; }
    .cert-footer { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 24px; }
    .cert-score-num { font-size: 36px; font-weight: 700; font-family: var(--mono); color: var(--accent2); }
    .cert-score-lbl { font-size: 12px; color: var(--text3); }
    .cert-date { font-size: 13px; color: var(--text3); }

    /* ── TOAST ── */
    .toast-stack { position: fixed; bottom: 24px; right: 24px; z-index: 400; display: flex; flex-direction: column; gap: 8px; }
    .toast {
      background: var(--surface); border: 1px solid var(--border2); border-left: 4px solid;
      border-radius: var(--radius-sm); padding: 14px 16px;
      display: flex; align-items: center; gap: 12px; min-width: 280px;
      box-shadow: var(--shadow); animation: slideIn 0.3s ease;
    }
    @keyframes slideIn { from{transform:translateX(100%);opacity:0} to{transform:translateX(0);opacity:1} }
    .toast-msg { flex: 1; font-size: 14px; color: var(--text); }
    .toast-close { background: none; border: none; color: var(--text3); cursor: pointer; display: flex; }

    /* ── ERROR PAGE ── */
    .error-page { text-align: center; padding: 80px 24px; max-width: 400px; margin: 0 auto; }
    .error-page h2 { font-size: 22px; font-weight: 700; margin: 16px 0 8px; }
    .error-page p { color: var(--text2); margin-bottom: 24px; }

    /* ── LOADING ── */
    .loading-container { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 80px; gap: 16px; color: var(--text3); }

    /* ── FOOTER ── */
    .footer { background: var(--surface); border-top: 1px solid var(--border); padding: 48px 24px 24px; position: relative; z-index: 1; }
    .footer-inner { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 40px; max-width: 1200px; margin: 0 auto 32px; }
    .footer-logo { font-size: 18px; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; }
    .footer-brand p { font-size: 14px; color: var(--text3); line-height: 1.6; }
    .footer-col-title { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--text3); margin-bottom: 14px; }
    .footer a { display: block; font-size: 14px; color: var(--text2); text-decoration: none; margin-bottom: 8px; transition: color 0.2s; }
    .footer a:hover { color: var(--text); }
    .footer-bottom { display: flex; justify-content: space-between; max-width: 1200px; margin: 0 auto; padding-top: 20px; border-top: 1px solid var(--border); font-size: 13px; color: var(--text3); }

    /* ── RESPONSIVE ── */
    @media (max-width: 768px) {
      .nav-links { display: none; position: absolute; top: 64px; left: 0; right: 0; background: var(--bg2); border-bottom: 1px solid var(--border); padding: 12px; flex-direction: column; }
      .nav-links.open { display: flex; }
      .hamburger { display: flex; }
      .hero { grid-template-columns: 1fr; gap: 32px; padding: 40px 0 32px; }
      .hero-visual { display: none; }
      .stats { grid-template-columns: repeat(2,1fr); }
      .features { grid-template-columns: 1fr; }
      .interview-body { grid-template-columns: 1fr; }
      .iv-left { border-right: none; border-bottom: 1px solid var(--border); max-height: 240px; }
      .results-grid { grid-template-columns: 1fr; }
      .star-grid { grid-template-columns: repeat(2,1fr); }
      .dos-donts-grid { grid-template-columns: 1fr; }
      .footer-inner { grid-template-columns: 1fr; }
      .footer-bottom { flex-direction: column; gap: 4px; }
    }
  `}</style>
);

/* ══════════════════════════════════════════════
   HOOKS
══════════════════════════════════════════════ */
const useCountUp = (target, duration = 1400, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let st = null;
    const step = ts => {
      if (!st) st = ts;
      const p = Math.min((ts - st) / duration, 1);
      setCount(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
};

/* ══════════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════════ */
const Navbar = ({ theme, toggleTheme }) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const links = [
    { path: '/', label: 'Home', icon: 'home' },
    { path: '/setup', label: 'Practice', icon: 'play' },
    { path: '/tips', label: 'Tips', icon: 'book' },
    { path: '/users', label: 'Community', icon: 'users' },
  ];
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">
          <Icon name="zap" size={22} style={{ color: 'var(--accent2)' }} />
          InterviewAI<span className="brand-pk">PK</span>
        </Link>
      </div>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(l => (
          <Link key={l.path} to={l.path}
            className={`nav-link ${location.pathname === l.path ? 'active' : ''}`}
            onClick={() => setOpen(false)}>
            <Icon name={l.icon} size={16} />{l.label}
          </Link>
        ))}
      </div>
      <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
      </button>
      <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
        <span /><span /><span />
      </button>
    </nav>
  );
};

/* ══════════════════════════════════════════════
   LOADING
══════════════════════════════════════════════ */
const Loading = ({ text = 'Loading...' }) => (
  <div className="loading-container">
    <div className="spinner lg" />
    <p>{text}</p>
  </div>
);

/* ══════════════════════════════════════════════
   TOAST
══════════════════════════════════════════════ */
const Toast = ({ msg, color, onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className="toast" style={{ borderLeftColor: color }}>
      <span className="toast-msg">{msg}</span>
      <button className="toast-close" onClick={onClose}><Icon name="x" size={14} /></button>
    </div>
  );
};

/* ══════════════════════════════════════════════
   HOME PAGE
══════════════════════════════════════════════ */
const HomePage = ({ streak, watchDemo }) => {
  const navigate = useNavigate();
  const [vis, setVis] = useState(false);
  const tipIdx = Math.floor(Date.now() / 86400000) % TIPS.length;
  useEffect(() => { const t = setTimeout(() => setVis(true), 80); return () => clearTimeout(t); }, []);
  const s1 = useCountUp(7, 1200, vis);
  const s2 = useCountUp(150, 1500, vis);
  const s3 = useCountUp(5, 1000, vis);
  const s4 = useCountUp(98, 1800, vis);

  const features = [
    { icon: 'target', title: 'Industry-Specific Questions', desc: 'Questions tailored to Banking, Telecom, Textile, IT and key professional roles in Pakistan.', color: '#6366f1', bg: 'rgba(99,102,241,0.12)' },
    { icon: 'zap', title: 'AI-Powered Feedback', desc: 'Get instant, detailed feedback on every answer with actionable improvement tips.', color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
    { icon: 'mic', title: 'Voice Input', desc: 'Practice speaking your answers out loud with speech recognition technology.', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
    { icon: 'users', title: '5 AI Personas', desc: 'Practice with Professional HR, Senior Manager, CEO, Startup Founder, and Friendly HR.', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)' },
    { icon: 'chart', title: 'Detailed Reports', desc: 'Download comprehensive reports of your interview performance.', color: '#ec4899', bg: 'rgba(236,72,153,0.12)' },
    { icon: 'star', title: 'Streak Tracking', desc: 'Build daily practice habits and track your improvement over time.', color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  ];

  return (
    <div className="home">
      <section className="hero">
        <div>
          <div className="hero-badge"><Icon name="award" size={14} />Pakistan's #1 AI Interview Coach</div>
          <h1>Land Your Dream Job in<br /><span className="grad-text">Pakistan's Top Industries</span></h1>
          <p>Practice with AI-powered mock interviews tailored to Banking, Telecom, Textile, IT & more. Get instant feedback, voice input, and detailed performance reports.</p>
          <div className="hero-btns">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/setup')}>
              <Icon name="rocket" size={16} />Start Free Interview
            </button>
            <button className="btn btn-ghost btn-lg" onClick={watchDemo}>
              <Icon name="play" size={16} />Watch Demo
            </button>
          </div>
          {streak?.count > 0 && (
            <div className="streak-pill"><Icon name="zap" size={14} />{streak.count}-day streak! Keep it up!</div>
          )}
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hc-header">
              <div className="hc-avatar">AI</div>
              <div>
                <div className="hc-name">AI Interviewer</div>
                <div className="hc-status"><span className="live-dot" />Live Session</div>
              </div>
            </div>
            <div className="hc-q">"Tell me about yourself and why you want to work in Pakistan's banking sector?"</div>
            <div className="hc-waves">
              {[...Array(8)].map((_, i) => <div key={i} className="hc-wave" style={{ animationDelay: `${i * 0.12}s` }} />)}
            </div>
            <div className="hc-score"><span style={{ color: 'var(--text3)', fontSize: '13px' }}>AI Score</span><span className="hc-score-val">9.2/10</span></div>
          </div>
        </div>
      </section>

      <div className="stats">
        {[{ n: s1, l: 'Industries & Roles' }, { n: `${s2}+`, l: 'Interview Questions' }, { n: s3, l: 'AI Personas' }, { n: `${s4}%`, l: 'Satisfaction Rate' }].map((s, i) => (
          <div key={i} className="stat"><div className="stat-num">{s.n}</div><div className="stat-lbl">{s.l}</div></div>
        ))}
      </div>

      <div className="tip-banner">
        <Icon name="book" size={22} style={{ color: 'var(--accent2)', flexShrink: 0 }} />
        <div><div className="tip-label">Daily Interview Tip</div><div className="tip-text">{TIPS[tipIdx]}</div></div>
      </div>

      <h2 className="section-title">Everything You Need to Succeed</h2>
      <div className="features">
        {features.map((f, i) => (
          <div key={i} className="feature">
            <div className="feature-icon" style={{ background: f.bg, color: f.color }}><Icon name={f.icon} size={22} /></div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="cta">
        <h2>Ready to Ace Your Next Interview?</h2>
        <p>Join thousands of Pakistani professionals who practice daily with InterviewAI PK.</p>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/setup')}>
          Get Started — It's Free<Icon name="rocket" size={16} />
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════
   TIPS PAGE
══════════════════════════════════════════════ */
const TipsPage = () => {
  const tips = [
    { icon: 'star', title: 'The STAR Method', desc: 'Structure answers using Situation, Task, Action, Result.', color: '#f59e0b' },
    { icon: 'search', title: 'Research the Company', desc: "Know the company's history, values, products, and recent news.", color: '#3b82f6' },
    { icon: 'target', title: 'Eye Contact', desc: 'Maintain natural eye contact — look at the camera if online.', color: '#10b981' },
    { icon: 'user', title: 'Body Language', desc: 'Sit upright, lean slightly forward. Open posture signals confidence.', color: '#8b5cf6' },
    { icon: 'clock', title: 'Timing Your Answers', desc: 'Most answers should be 1–3 minutes. Practice stopping yourself.', color: '#ef4444' },
    { icon: 'award', title: 'Ask Great Questions', desc: 'Prepare 3–5 smart questions for the interviewer.', color: '#f59e0b' },
    { icon: 'briefcase', title: 'Dress the Part', desc: 'Dress one level above the company dress code.', color: '#6366f1' },
    { icon: 'book', title: 'Mental Preparation', desc: 'Visualize success the night before. Good sleep makes a big difference.', color: '#06b6d4' },
  ];
  const dd = [
    { do: 'Arrive 10 minutes early (or log in 5 min early)', dont: 'Arrive late or rush in' },
    { do: 'Use specific examples from your experience', dont: 'Give vague, generic answers' },
    { do: 'Research the role and company thoroughly', dont: "Ask 'What does your company do?'" },
    { do: 'Follow up with a thank-you email', dont: 'Disappear after the interview' },
    { do: 'Show enthusiasm for the role', dont: 'Seem disinterested or distracted' },
  ];
  const star = [
    { l: 'S', w: 'Situation', desc: 'Set the scene. Describe the context of a specific situation.', color: '#3b82f6' },
    { l: 'T', w: 'Task', desc: 'What was your responsibility or the challenge you faced?', color: '#10b981' },
    { l: 'A', w: 'Action', desc: 'What specific actions did YOU take? Focus on your contribution.', color: '#f59e0b' },
    { l: 'R', w: 'Result', desc: 'What was the outcome? Quantify when possible.', color: '#ef4444' },
  ];
  return (
    <div className="tips-page">
      <div className="page-header"><h1><Icon name="book" size={28} />Interview Success Guide</h1><p>Master these proven techniques to perform your best in every interview.</p></div>
      <div className="tips-grid">
        {tips.map((t, i) => (
          <div key={i} className="tip-card">
            <div className="tip-card-icon" style={{ color: t.color }}><Icon name={t.icon} size={28} /></div>
            <h3>{t.title}</h3><p>{t.desc}</p>
          </div>
        ))}
      </div>
      <div className="dos-donts">
        <h2>Do's & Don'ts</h2>
        <div className="dos-donts-grid">
          <div className="dos-col"><h3><Icon name="checkCircle" size={16} />Do</h3>{dd.map((d, i) => <div key={i} className="do-item">{d.do}</div>)}</div>
          <div className="donts-col"><h3><Icon name="xCircle" size={16} />Don't</h3>{dd.map((d, i) => <div key={i} className="dont-item">{d.dont}</div>)}</div>
        </div>
      </div>
      <div className="star-section">
        <h2><Icon name="star" size={22} style={{ color: '#f59e0b' }} />The STAR Method Explained</h2>
        <div className="star-grid">
          {star.map((s, i) => (
            <div key={i} className="star-card">
              <div className="star-letter" style={{ color: s.color }}>{s.l}</div>
              <div className="star-word">{s.w}</div>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════
   SETUP PAGE
══════════════════════════════════════════════ */
const SetupPage = ({ interviewCategory, setInterviewCategory, interviewType, setInterviewType, difficulty, setDifficulty, interviewerPersona, setInterviewerPersona, startInterview }) => {
  const navigate = useNavigate();
  const types = CATEGORIES[interviewCategory];
  useEffect(() => { if (!types.includes(interviewType)) setInterviewType(types[0]); }, [interviewCategory]);
  const diffs = { easy: { label: 'Entry Level', desc: '1–2 yrs exp · 2 min/q' }, medium: { label: 'Mid Level', desc: '3–5 yrs exp · 3 min/q' }, hard: { label: 'Senior Level', desc: '5+ yrs exp · 4 min/q' } };

  return (
    <div className="setup-page">
      <div className="setup-header">
        <button className="back-link" onClick={() => navigate('/')}><Icon name="arrowLeft" size={14} />Back</button>
        <h1>Configure Your Interview</h1>
        <p>Choose your industry, difficulty, and interviewer persona.</p>
      </div>

      <div className="setup-section">
        <div className="setup-label"><Icon name="folder" size={14} />Category</div>
        <div className="cat-tabs">
          {Object.keys(CATEGORIES).map(c => (
            <button key={c} className={`cat-tab ${interviewCategory === c ? 'active' : ''}`} onClick={() => setInterviewCategory(c)}>
              <Icon name={c === 'Industry' ? 'building' : 'user'} size={14} />{c}
            </button>
          ))}
        </div>
      </div>

      <div className="setup-section">
        <div className="setup-label"><Icon name={interviewCategory === 'Industry' ? 'building' : 'user'} size={14} />{interviewCategory === 'Industry' ? 'Industry' : 'Role'}</div>
        <div className="type-grid">
          {types.map(t => (
            <button key={t} className={`type-btn ${interviewType === t ? 'selected' : ''}`} onClick={() => setInterviewType(t)}>
              <span className="type-emoji">{CAT_META[t].emoji}</span><span>{t}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="setup-section">
        <div className="setup-label"><Icon name="trend" size={14} />Difficulty</div>
        <div className="diff-grid">
          {Object.entries(diffs).map(([d, cfg]) => (
            <button key={d} className={`diff-btn ${d} ${difficulty === d ? 'selected' : ''}`} onClick={() => setDifficulty(d)}>
              <div className="diff-label">{cfg.label}</div>
              <div className="diff-meta">{cfg.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="setup-section">
        <div className="setup-label"><Icon name="users" size={14} />Choose Your Interviewer</div>
        <div className="persona-grid">
          {Object.entries(PERSONAS).map(([k, p]) => (
            <button key={k} className={`persona-card ${interviewerPersona === k ? 'selected' : ''}`} onClick={() => setInterviewerPersona(k)}>
              <div className="persona-avatar" style={{ background: `${p.color}22` }}>
                <Icon name={p.icon} size={22} style={{ color: p.color }} />
              </div>
              <div>
                <div className="persona-name">{p.name}</div>
                <div className="persona-style" style={{ color: p.color }}>{p.style}</div>
                <div className="persona-desc">{p.desc}</div>
              </div>
              {interviewerPersona === k && <div className="persona-check"><Icon name="check" size={12} style={{ color: '#fff' }} /></div>}
            </button>
          ))}
        </div>
      </div>

      <div className="setup-summary">
        <div className="summary-pills">
          <span className="pill"><span>{CAT_META[interviewType].emoji}</span>{interviewType}</span>
          <span className="pill"><Icon name="trend" size={12} />{cap(difficulty)}</span>
          <span className="pill"><Icon name={PERSONAS[interviewerPersona].icon} size={12} />{PERSONAS[interviewerPersona].name}</span>
          <span className="pill"><Icon name="file" size={12} />5 Questions</span>
        </div>
        <button className="btn btn-primary btn-lg" onClick={startInterview}>
          Start {interviewType} Interview<Icon name="arrowRight" size={16} />
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════
   INTERVIEW PAGE
══════════════════════════════════════════════ */
const InterviewPage = ({ currentPersona, personaKey, interviewType, difficulty, currentQ, questions, totalQ, timeLeft, avatarSpeaking, avatarStatus, statusDotType, isDemo, isListening, answer, setAnswer, showFeedback, feedback, loading, stopVoice, startVoice, skipQ, submitAnswer, nextQ, endInterview }) => {
  const diffSeconds = { easy: 120, medium: 180, hard: 240 };
  const maxTime = diffSeconds[difficulty] || 120;
  const progress = questions.length > 0 ? (currentQ / questions.length) * 100 : 0;
  const timePercent = Math.max(0, (timeLeft / maxTime) * 100);

  return (
    <div className="interview-page">
      <div className="topbar">
        <div className="meta-tags">
          <span className="meta-tag">{CAT_META[interviewType]?.emoji} {interviewType}</span>
          <span className={`meta-tag diff-${difficulty}`}>{cap(difficulty)}</span>
          {isDemo && <span className="meta-tag demo-tag"><Icon name="play" size={10} />Demo</span>}
        </div>
        <div className="progress-wrap">
          <span className="q-counter">Q{currentQ + 1} of {questions.length || totalQ}</span>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
        </div>
        <div className={`timer ${timeLeft <= 30 ? 'urgent' : ''}`}>
          <Icon name="timer" size={14} />{fmtTime(timeLeft)}
        </div>
      </div>

      <div className="interview-body">
        <div className="iv-left">
          <div className="interviewer-card">
            <div className={`iv-avatar-wrap ${avatarSpeaking ? 'speaking' : ''}`}>
              <div className="pulse-ring" />
              <div className="iv-avatar">
                <Icon name={currentPersona.icon} size={28} style={{ color: '#fff' }} />
              </div>
            </div>
            <div className="iv-name" style={{ marginTop: 12 }}>{currentPersona.name}</div>
            <div className="iv-status">
              <span className={`status-dot ${statusDotType}`} />{avatarStatus}
            </div>
            {avatarSpeaking && (
              <div className="audio-bars">
                {[...Array(6)].map((_, i) => <div key={i} className="audio-bar" style={{ animationDelay: `${i * 0.12}s` }} />)}
              </div>
            )}
          </div>

          <div className="q-card">
            <div className="q-badge-row">
              <span className="q-badge">Q{currentQ + 1}</span>
              <span className="q-diff-badge">{cap(difficulty)}</span>
            </div>
            <div className="q-text">{questions[currentQ] || 'Preparing question...'}</div>
          </div>
        </div>

        <div className="iv-right">
          {!showFeedback ? (
            <div className="answer-card">
              <div className="answer-hdr">
                <h3>Your Answer</h3>
                <span className="char-count">{answer.length} chars</span>
              </div>
              <textarea
                className="answer-textarea"
                placeholder={isDemo ? 'Demo mode — watching automated interview...' : 'Type your answer here, or use the microphone...'}
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                readOnly={isDemo}
              />
              <div className="answer-controls">
                <button className={`voice-btn ${isListening ? 'listening' : ''}`} onClick={isListening ? stopVoice : startVoice} disabled={isDemo}>
                  <Icon name={isListening ? 'micOff' : 'mic'} size={14} />
                  {isListening ? 'Stop Recording' : 'Speak Answer'}
                </button>
                <div className="answer-actions">
                  <button className="btn btn-ghost" onClick={skipQ} disabled={isDemo}><Icon name="skip" size={14} />Skip</button>
                  <button className="btn btn-primary" onClick={submitAnswer} disabled={isDemo || answer.trim().length < 3}>
                    Submit<Icon name="arrowRight" size={14} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="feedback-card">
              <div className="feedback-hdr">
                <h3>AI Feedback</h3>
                <span className="score-badge" style={{ color: scoreColor(feedback?.score || 0) }}>{feedback?.score || 0}/10</span>
              </div>
              <div className="score-track">
                <div className="score-fill" style={{ width: `${(feedback?.score || 0) * 10}%`, background: scoreColor(feedback?.score || 0) }} />
              </div>
              {loading ? (
                <div className="analyzing"><div className="spinner" /><span>AI is analyzing your answer...</span></div>
              ) : (
                <>
                  <div className="feedback-text">{feedback?.text}</div>
                  <div className="feedback-tags">{feedback?.tags?.map((t, i) => <span key={i} className="fb-tag">{t}</span>)}</div>
                </>
              )}
              <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={nextQ} disabled={loading}>
                {currentQ >= (questions.length || totalQ) - 1 ? <><Icon name="chart" size={14} />View Results</> : <>Next Question<Icon name="arrowRight" size={14} /></>}
              </button>
            </div>
          )}
          <div className="end-wrap">
            <button className="end-btn" onClick={endInterview}>End Interview Early</button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="loading-modal">
            <div className="spinner lg" />
            <div>Evaluating your answer...</div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════
   RESULTS PAGE
══════════════════════════════════════════════ */
const ResultsPage = ({ decision, interviewType, difficulty, questions, scores, avg, history, exportReport, setCertOpen, resetAll, interviewerPersona }) => {
  const persona = PERSONAS[interviewerPersona];
  const dc = {
    hired: { icon: 'award', title: "Congratulations! You're Hired!", sub: 'Outstanding performance! You aced the interview.', color: '#10b981', bg: 'rgba(16,185,129,0.08)' },
    next: { icon: 'calendar', title: 'Moving to Next Round!', sub: "Strong performance! You've made it to the next stage.", color: '#f59e0b', bg: 'rgba(245,158,11,0.08)' },
    retry: { icon: 'trend', title: 'Keep Practicing!', sub: "Don't give up. Practice makes perfect!", color: '#ef4444', bg: 'rgba(239,68,68,0.08)' },
  }[decision];

  return (
    <div className="results-page">
      <div className="decision-card" style={{ borderColor: dc.color, background: dc.bg }}>
        <Icon name={dc.icon} size={48} style={{ color: dc.color, flexShrink: 0 }} />
        <div><h2 style={{ color: dc.color }}>{dc.title}</h2><p>{dc.sub}</p></div>
      </div>

      <div className="results-grid">
        <div className="score-card">
          <div className="score-ring">
            <svg viewBox="0 0 120 120" style={{ width: '140px', height: '140px' }}>
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--surface2)" strokeWidth="10" />
              <circle cx="60" cy="60" r="50" fill="none" stroke={dc.color} strokeWidth="10"
                strokeDasharray={`${avg * 3.14} 314`} strokeLinecap="round"
                transform="rotate(-90 60 60)" style={{ transition: 'stroke-dasharray 1.5s ease' }} />
            </svg>
            <div className="score-pct"><div className="score-pct-num">{avg}%</div><div className="score-pct-lbl">Overall</div></div>
          </div>
          <div className="score-breakdown">
            <div className="sb-item"><span>Category</span><strong>{interviewType}</strong></div>
            <div className="sb-item"><span>Difficulty</span><strong>{cap(difficulty)}</strong></div>
            <div className="sb-item"><span>Interviewer</span><strong>{persona?.name}</strong></div>
            <div className="sb-item"><span>Questions</span><strong>{questions.length}</strong></div>
          </div>
        </div>

        <div className="q-review-card">
          <h3>Question-by-Question Review</h3>
          <div className="q-review-list">
            {questions.map((q, i) => (
              <div key={i} className="qr-item">
                <div className="qr-num">Q{i + 1}</div>
                <div className="qr-text">{q.slice(0, 60)}{q.length > 60 ? '…' : ''}</div>
                <div className="qr-right">
                  <div className="qr-bar"><div className="qr-fill" style={{ width: `${(scores[i] || 0) * 10}%`, background: scoreColor(scores[i] || 0) }} /></div>
                  <div className="qr-score" style={{ color: scoreColor(scores[i] || 0) }}>{scores[i] || 0}/10</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="results-actions">
        <button className="action-btn cert" onClick={() => setCertOpen(true)}><Icon name="award" size={16} />View Certificate</button>
        <button className="action-btn export" onClick={exportReport}><Icon name="download" size={16} />Download Report</button>
        <button className="action-btn retry" onClick={resetAll}><Icon name="rocket" size={16} />New Interview</button>
      </div>

      {history.length > 0 && (
        <div className="history-card">
          <h3><Icon name="calendar" size={16} />Recent Sessions</h3>
          {[...history].reverse().slice(0, 5).map((h, i) => (
            <div key={i} className="hi-item">
              <div className="hi-type"><span>{CAT_META[h.type]?.emoji}</span>{h.type}</div>
              <div className="hi-diff">{cap(h.difficulty)}</div>
              <div className="hi-score" style={{ color: scoreColor(h.score / 10) }}>{h.score}%</div>
              <div className="hi-date">{new Date(h.date).toLocaleDateString('en-PK')}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════
   USERS PAGE
══════════════════════════════════════════════ */
const UsersPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('name');

  const fetchUsers = async () => {
    setLoading(true); setError(null);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error('Failed to fetch users.');
      setUsers(await res.json());
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { fetchUsers(); }, []);

  const filtered = users
    .filter(u => [u.name, u.username, u.email, u.company?.name].join(' ').toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'username') return a.username.localeCompare(b.username);
      return (a.company?.name || '').localeCompare(b.company?.name || '');
    });

  if (loading) return <Loading text="Loading community members..." />;
  if (error) return (
    <div className="error-page">
      <Icon name="alert" size={48} style={{ color: 'var(--red)' }} />
      <h2>Something went wrong</h2><p>{error}</p>
      <button className="btn btn-primary" onClick={fetchUsers}>Try Again</button>
    </div>
  );

  return (
    <div className="users-page">
      <div className="page-header"><h1><Icon name="users" size={28} />Community Members</h1><p>Explore profiles. Click any member to view details.</p></div>
      <div className="users-controls">
        <div className="search-wrap">
          <span className="search-icon"><Icon name="search" size={14} /></span>
          <input className="search-input" type="text" placeholder="Search by name, email, company..." value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button className="search-clear" onClick={() => setSearch('')}><Icon name="x" size={12} /></button>}
        </div>
        <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="name">Sort: Name</option>
          <option value="username">Sort: Username</option>
          <option value="company">Sort: Company</option>
        </select>
      </div>
      <div className="results-meta">Showing <strong>{filtered.length}</strong> of <strong>{users.length}</strong> members{search && ` matching "${search}"`}</div>
      {filtered.length === 0 ? (
        <div className="empty-state">
          <Icon name="search" size={48} style={{ color: 'var(--text3)' }} />
          <h3>No results found</h3><p>Try a different search term.</p>
          <button className="btn btn-ghost" onClick={() => setSearch('')}>Clear Search</button>
        </div>
      ) : (
        <div className="users-grid">
          {filtered.map(u => (
            <div key={u.id} className="user-card" onClick={() => navigate(`/users/${u.id}`)}>
              <div className="user-avatar" style={{ background: `hsl(${u.id * 37}, 60%, 45%)` }}>{initials(u.name)}</div>
              <div className="user-info">
                <div className="user-name">{u.name}</div>
                <div className="user-uname">@{u.username}</div>
                <div className="user-detail"><Icon name="mail" size={11} />{u.email}</div>
                <div className="user-detail"><Icon name="building" size={11} />{u.company?.name}</div>
              </div>
              <Icon name="chevRight" size={16} style={{ color: 'var(--text3)', flexShrink: 0 }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════
   USER DETAIL PAGE
══════════════════════════════════════════════ */
const UserDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('info');

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [uR, pR] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/users/${id}`),
          fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`),
        ]);
        if (!uR.ok) throw new Error('User not found');
        setUser(await uR.json()); setPosts(await pR.json());
      } catch (e) { setError(e.message); }
      finally { setLoading(false); }
    })();
  }, [id]);

  if (loading) return <Loading text="Loading profile..." />;
  if (error) return (
    <div className="error-page">
      <Icon name="alert" size={48} style={{ color: 'var(--red)' }} />
      <h2>{error}</h2>
      <button className="btn btn-primary" onClick={() => navigate('/users')}><Icon name="arrowLeft" size={14} />Back to Community</button>
    </div>
  );

  const fields = [
    { icon: 'mail', label: 'Email', value: user.email },
    { icon: 'phone', label: 'Phone', value: user.phone },
    { icon: 'globe', label: 'Website', value: user.website },
    { icon: 'building', label: 'Company', value: user.company?.name },
    { icon: 'briefcase', label: 'Catchphrase', value: `"${user.company?.catchPhrase}"` },
    { icon: 'target', label: 'Business', value: user.company?.bs },
    { icon: 'map', label: 'Address', value: `${user.address?.street}, ${user.address?.city}` },
  ];

  return (
    <div className="user-detail">
      <button className="back-link" onClick={() => navigate('/users')}><Icon name="arrowLeft" size={14} />Back to Community</button>
      <div className="user-hero" style={{ background: `hsl(${user.id * 37}, 50%, 25%)` }}>
        <div className="user-hero-avatar" style={{ background: `hsl(${user.id * 37}, 60%, 45%)` }}>{initials(user.name)}</div>
        <div style={{ color: '#fff' }}><h1>{user.name}</h1><p>@{user.username} · {user.company?.name}</p></div>
      </div>
      <div className="ud-tabs">
        <button className={`ud-tab ${tab === 'info' ? 'active' : ''}`} onClick={() => setTab('info')}><Icon name="user" size={14} />Profile Info</button>
        <button className={`ud-tab ${tab === 'posts' ? 'active' : ''}`} onClick={() => setTab('posts')}><Icon name="file" size={14} />Posts ({posts.length})</button>
      </div>
      {tab === 'info' && (
        <div className="ud-info-grid">
          {fields.map((f, i) => (
            <div key={i} className="ud-info-item">
              <Icon name={f.icon} size={18} style={{ color: 'var(--accent2)', flexShrink: 0 }} />
              <div><div className="udi-label">{f.label}</div><div className="udi-value">{f.value}</div></div>
            </div>
          ))}
        </div>
      )}
      {tab === 'posts' && (
        <div className="posts-grid">
          {posts.map(p => (
            <div key={p.id} className="post-card"><h4>{p.title}</h4><p>{p.body}</p></div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════
   CERTIFICATE MODAL
══════════════════════════════════════════════ */
const CertModal = ({ onClose, interviewType, difficulty, avg, persona }) => {
  const today = new Date().toLocaleDateString('en-PK', { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cert-modal" onClick={e => e.stopPropagation()}>
        <button className="cert-close" onClick={onClose}><Icon name="x" size={14} /></button>
        <div className="certificate">
          <div className="cert-logo"><Icon name="award" size={20} style={{ color: 'var(--amber)' }} />InterviewAI PK</div>
          <div className="cert-title">Certificate of Achievement</div>
          <div className="cert-body">
            <p className="cert-presented">This certifies that the candidate successfully completed</p>
            <div className="cert-role">{interviewType} — {cap(difficulty)} Level</div>
            <p className="cert-desc">with an overall score of <strong>{avg}%</strong>, demonstrating excellent knowledge and communication skills in a simulated interview conducted by <strong>{persona?.name}</strong>.</p>
          </div>
          <div className="cert-footer">
            <div><div className="cert-score-num">{avg}%</div><div className="cert-score-lbl">Final Score</div></div>
            <div className="cert-date">{today}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════ */
const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div className="footer-brand">
        <div className="footer-logo"><Icon name="zap" size={18} style={{ color: 'var(--accent2)' }} />InterviewAI PK</div>
        <p>Pakistan's leading AI-powered interview preparation platform. Practice smarter, succeed faster.</p>
      </div>
      <div>
        <div className="footer-col-title">Practice</div>
        <Link to="/setup">Start Interview</Link>
        <Link to="/tips">Interview Tips</Link>
        <Link to="/users">Community</Link>
      </div>
      <div>
        <div className="footer-col-title">Industries</div>
        <Link to="/setup">Banking</Link>
        <Link to="/setup">Telecom</Link>
        <Link to="/setup">Textile & IT</Link>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} InterviewAI PK. All rights reserved.</p>
      <p>Built for Pakistan 🇵🇰</p>
    </div>
  </footer>
);

/* ══════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════ */
const AppInner = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ── State ──
  const [interviewCategory, setInterviewCategory] = useState('Industry');
  const [interviewType, setInterviewType] = useState('Banking');
  const [difficulty, setDifficulty] = useState('easy');
  const [interviewerPersona, setInterviewerPersona] = useState('professional');
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('ipk-theme') || 'dark'; } catch { return 'dark'; } });

  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [scores, setScores] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [timeLeft, setTimeLeft] = useState(120);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [avatarStatus, setAvatarStatus] = useState('Ready');
  const [statusDotType, setStatusDotType] = useState('ready');
  const [avatarSpeaking, setAvatarSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [certOpen, setCertOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [history, setHistory] = useState(() => { try { return JSON.parse(localStorage.getItem('ipk-history')) || []; } catch { return []; } });
  const [streak, setStreak] = useState(() => { try { return JSON.parse(localStorage.getItem('ipk-streak')) || { count: 0, lastDate: null }; } catch { return { count: 0, lastDate: null }; } });

  const timerRef = useRef(null);
  const speechRef = useRef(null);
  const demoRef = useRef(null);
  const totalQ = 5;

  // ── Theme ──
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('ipk-theme', theme);
  }, [theme]);
  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  // ── Toast ──
  const addToast = useCallback((msg, color = '#6366f1') => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, color }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4500);
  }, []);

  // ── Speak ──
  const currentPersona = PERSONAS[interviewerPersona];
  const speak = useCallback((text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = currentPersona.rate;
    u.pitch = currentPersona.pitch;
    u.onstart = () => { setAvatarSpeaking(true); setAvatarStatus('Speaking...'); setStatusDotType('speaking'); };
    u.onend = () => { setAvatarSpeaking(false); setAvatarStatus('Listening...'); setStatusDotType('listening'); };
    window.speechSynthesis.speak(u);
  }, [currentPersona]);

  // ── Timer ──
  const stopTimer = useCallback(() => { if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; } }, []);
  const startTimer = useCallback(() => {
    stopTimer();
    const t = { easy: 120, medium: 180, hard: 240 }[difficulty] || 120;
    setTimeLeft(t);
    timerRef.current = setInterval(() => setTimeLeft(p => { if (p <= 1) { clearInterval(timerRef.current); return 0; } return p - 1; }), 1000);
  }, [difficulty, stopTimer]);

  // ── Demo ──
  const stopDemo = useCallback(() => { if (demoRef.current) { clearTimeout(demoRef.current); demoRef.current = null; } setIsDemo(false); }, []);

  // ── Voice ──
  const stopVoice = useCallback(() => {
    if (speechRef.current) { speechRef.current.stop(); speechRef.current = null; }
    setIsListening(false); setAvatarStatus('Ready'); setStatusDotType('ready');
  }, []);
  const startVoice = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { addToast('Voice input not supported. Try Chrome.', '#ef4444'); return; }
    stopVoice();
    const rec = new SR();
    rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = true;
    let finalText = '';
    rec.onresult = e => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript + ' ';
        else interim = e.results[i][0].transcript;
      }
      setAnswer(finalText + interim);
    };
    rec.onerror = () => stopVoice();
    rec.onend = () => setIsListening(false);
    speechRef.current = rec;
    rec.start();
    setIsListening(true); setAvatarStatus('Listening...'); setStatusDotType('listening');
    addToast('Microphone active — speak your answer', '#10b981');
  }, [stopVoice, addToast]);

  // ── Avg Score ──
  const getAvg = useCallback((s = scores) => {
    if (!s.length) return 0;
    return Math.round((s.reduce((a, b) => a + b, 0) / s.length) * 10);
  }, [scores]);

  // ── Start Interview ──
  const startInterview = useCallback(() => {
    stopTimer(); stopDemo();
    const pool = QUESTION_BANK[interviewType]?.[difficulty] || QUESTION_BANK.Banking.easy;
    const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, totalQ);
    setQuestions(selected); setCurrentQ(0); setAnswers([]); setScores([]); setFeedbacks([]);
    setFeedback(null); setShowFeedback(false); setAnswer(''); setIsDemo(false);
    const today = new Date().toDateString();
    const yest = new Date(Date.now() - 86400000).toDateString();
    setStreak(prev => {
      const s = prev.lastDate === today ? prev : prev.lastDate === yest ? { count: prev.count + 1, lastDate: today } : { count: 1, lastDate: today };
      localStorage.setItem('ipk-streak', JSON.stringify(s)); return s;
    });
    navigate('/interview');
    setTimeout(() => {
      startTimer();
      speak(`Welcome. I'm ${currentPersona.name}. Let's begin your ${interviewType} interview.`);
      setTimeout(() => speak(selected[0]), 3500);
    }, 600);
  }, [interviewType, difficulty, startTimer, speak, stopDemo, stopTimer, navigate, currentPersona]);

  // ── Submit ──
  const submitAnswer = useCallback(async () => {
    if (isListening) stopVoice();
    stopTimer();
    setShowFeedback(true); setLoading(true);
    setAvatarStatus('Evaluating...'); setStatusDotType('thinking');
    await new Promise(r => setTimeout(r, 1200));
    const ans = answer.trim() || '[No answer provided]';
    const raw = FALLBACK_FB[Math.floor(Math.random() * FALLBACK_FB.length)];
    const bonus = ans.length > 200 ? 1 : ans.length > 80 ? 0 : -1;
    const fb = { ...raw, score: Math.max(1, Math.min(10, raw.score + bonus)) };
    setFeedback(fb);
    setAnswers(p => [...p, ans]); setScores(p => [...p, fb.score]); setFeedbacks(p => [...p, fb]);
    setLoading(false); setAvatarStatus('Reviewed'); setStatusDotType('ready');
    speak(fb.text);
  }, [isListening, stopVoice, stopTimer, answer, speak]);

  // ── Next Q ──
  const nextQ = useCallback(() => {
    stopTimer();
    const newScores = [...scores];
    if (currentQ >= questions.length - 1) {
      const avgScore = getAvg(newScores);
      const entry = { date: new Date().toISOString(), type: interviewType, difficulty, score: avgScore, persona: interviewerPersona };
      const upd = [...history, entry].slice(-20);
      setHistory(upd); localStorage.setItem('ipk-history', JSON.stringify(upd));
      navigate('/results');
    } else {
      const n = currentQ + 1;
      setCurrentQ(n); setAnswer(''); setFeedback(null); setShowFeedback(false);
      setTimeout(() => { startTimer(); speak(questions[n]); }, 400);
    }
  }, [currentQ, questions, scores, stopTimer, startTimer, speak, getAvg, history, interviewType, difficulty, interviewerPersona, navigate]);

  // ── Skip Q ──
  const skipQ = useCallback(() => {
    setAnswers(p => [...p, '[Skipped]']); setScores(p => [...p, 0]); setFeedbacks(p => [...p, { score: 0, text: 'Skipped.', tags: ['Skipped'] }]);
    const n = currentQ + 1;
    if (n >= questions.length) { navigate('/results'); return; }
    stopTimer(); setCurrentQ(n); setAnswer(''); setFeedback(null); setShowFeedback(false);
    setTimeout(() => { startTimer(); speak(questions[n]); }, 300);
  }, [currentQ, questions, stopTimer, startTimer, speak, navigate]);

  // ── End ──
  const endInterview = useCallback(() => {
    stopTimer(); stopDemo();
    if (isListening) stopVoice();
    window.speechSynthesis?.cancel();
    navigate('/results');
  }, [stopTimer, stopDemo, isListening, stopVoice, navigate]);

  // ── Watch Demo ──
  const watchDemo = useCallback(() => {
    stopDemo();
    const pool = QUESTION_BANK.Banking.easy;
    const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
    setIsDemo(true); setQuestions(selected); setCurrentQ(0); setAnswers([]); setScores([]); setFeedbacks([]);
    setFeedback(null); setShowFeedback(false); setAnswer('');
    setInterviewType('Banking'); setDifficulty('easy');
    navigate('/interview');
    let step = 0;
    const run = () => {
      if (step >= selected.length) {
        setIsDemo(false);
        const ds = [8, 7, 9, 6, 8];
        setAnswers(selected.map(() => '[Demo Answer]'));
        setScores(ds);
        setFeedbacks(ds.map(s => ({ ...(FALLBACK_FB.find(f => f.score === s) || FALLBACK_FB[0]), score: s })));
        navigate('/results'); return;
      }
      setCurrentQ(step++);
      demoRef.current = setTimeout(run, 2000);
    };
    demoRef.current = setTimeout(run, 800);
  }, [stopDemo, navigate]);

  // ── Export ──
  const exportReport = useCallback(() => {
    const avg = getAvg();
    const lines = [
      '══════════════════════════════',
      '  AI INTERVIEW REPORT — InterviewAI PK',
      '══════════════════════════════',
      `Date:        ${new Date().toLocaleDateString('en-PK')}`,
      `Category:    ${interviewType}`,
      `Difficulty:  ${cap(difficulty)}`,
      `Interviewer: ${currentPersona.name}`,
      `Score:       ${avg}%`, '',
      '── Questions ──',
      ...questions.map((q, i) => `Q${i + 1} [${scores[i] || 0}/10]: ${q}`),
      '', '── Feedback ──',
      ...feedbacks.map((fb, i) => `Q${i + 1}: ${fb?.text || 'N/A'}`),
      '', '══════════════════════════════',
      '  Generated by InterviewAI PK',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `interview-report-${interviewType}-${Date.now()}.txt`; a.click();
    URL.revokeObjectURL(url);
    addToast('Report downloaded!', '#10b981');
  }, [getAvg, interviewType, difficulty, currentPersona, scores, questions, feedbacks, addToast]);

  // ── Reset ──
  const resetAll = useCallback(() => {
    stopTimer(); stopDemo();
    if (isListening) stopVoice();
    window.speechSynthesis?.cancel();
    setCurrentQ(0); setQuestions([]); setAnswers([]); setScores([]); setFeedbacks([]);
    setFeedback(null); setShowFeedback(false); setAnswer('');
    navigate('/');
  }, [stopTimer, stopDemo, isListening, stopVoice, navigate]);

  const avg = getAvg();
  const decision = avg >= 75 ? 'hired' : avg >= 50 ? 'next' : 'retry';
  const hideFooter = location.pathname === '/interview';

  return (
    <div className="app" data-theme={theme}>
      <GlobalStyle />
      <div className="bg-mesh" />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage streak={streak} watchDemo={watchDemo} />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/setup" element={
            <SetupPage
              interviewCategory={interviewCategory} setInterviewCategory={setInterviewCategory}
              interviewType={interviewType} setInterviewType={setInterviewType}
              difficulty={difficulty} setDifficulty={setDifficulty}
              interviewerPersona={interviewerPersona} setInterviewerPersona={setInterviewerPersona}
              startInterview={startInterview}
            />
          } />
          <Route path="/interview" element={
            <InterviewPage
              currentPersona={currentPersona} personaKey={interviewerPersona}
              interviewType={interviewType} difficulty={difficulty}
              currentQ={currentQ} questions={questions} totalQ={totalQ}
              timeLeft={timeLeft} avatarSpeaking={avatarSpeaking}
              avatarStatus={avatarStatus} statusDotType={statusDotType}
              isDemo={isDemo} isListening={isListening}
              answer={answer} setAnswer={setAnswer}
              showFeedback={showFeedback} feedback={feedback} loading={loading}
              stopVoice={stopVoice} startVoice={startVoice}
              skipQ={skipQ} submitAnswer={submitAnswer}
              nextQ={nextQ} endInterview={endInterview}
            />
          } />
          <Route path="/results" element={
            <ResultsPage
              decision={decision} interviewType={interviewType} difficulty={difficulty}
              questions={questions} scores={scores} avg={avg} history={history}
              exportReport={exportReport} setCertOpen={setCertOpen}
              resetAll={resetAll} interviewerPersona={interviewerPersona}
            />
          } />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
        </Routes>
      </main>
      {!hideFooter && <Footer />}
      {certOpen && (
        <CertModal onClose={() => setCertOpen(false)} interviewType={interviewType}
          difficulty={difficulty} avg={avg} persona={currentPersona} />
      )}
      <div className="toast-stack">
        {toasts.map(t => (
          <Toast key={t.id} msg={t.msg} color={t.color} onClose={() => setToasts(p => p.filter(x => x.id !== t.id))} />
        ))}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════
   ROOT — Single Router wrapping everything
══════════════════════════════════════════════ */
const App = () => (
  <Router>
    <AppInner />
  </Router>
);

export default App;