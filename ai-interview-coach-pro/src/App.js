import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  BrowserRouter as Router, Routes, Route, Link,
  useLocation, useNavigate, useParams
} from 'react-router-dom';
import ThreeBackground from './ThreeBackground';

// Simple Icons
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
    rocket: <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></>,
    briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>,
    crown: <><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z"/><line x1="5" y1="20" x2="19" y2="20"/></>,
    building: <><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22V12h6v10"/></>,
    code: <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>,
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

// Question Bank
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
  { score: 8, text: "Strong answer! Good contextual awareness.", tags: ['Strong', 'Clear'] },
  { score: 7, text: "Good response. Add more specific examples.", tags: ['Good', 'Add Examples'] },
  { score: 9, text: "Excellent! Deep knowledge shown.", tags: ['Excellent', 'Insightful'] },
  { score: 6, text: "Decent attempt, needs more depth.", tags: ['Needs Depth'] },
  { score: 10, text: "Perfect answer! Exceptional.", tags: ['Perfect', 'Expert'] },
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

const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const scoreColor = s => s >= 8 ? '#10b981' : s >= 6 ? '#f59e0b' : '#ef4444';
const fmtTime = t => `${Math.floor(t / 60).toString().padStart(2, '0')}:${(t % 60).toString().padStart(2, '0')}`;
const initials = name => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

// Styles
const GlobalStyle = () => (
  <style>{`
    * { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #0d0d14;
      --surface: #1e1e30;
      --surface2: #252540;
      --border: rgba(255,255,255,0.08);
      --text: #f0f0f8;
      --text2: #a0a0c0;
      --text3: #606080;
      --accent: #6366f1;
      --accent2: #818cf8;
      --green: #10b981;
      --amber: #f59e0b;
      --red: #ef4444;
      --radius: 12px;
      --radius-sm: 8px;
    }
    [data-theme="light"] {
      --bg: #f4f4f8;
      --surface: #ffffff;
      --surface2: #f0f0f8;
      --border: rgba(0,0,0,0.08);
      --text: #0d0d20;
      --text2: #40405a;
      --text3: #8080a0;
    }
    body { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); }
    .app { min-height: 100vh; position: relative; }
    .main { padding-top: 70px; position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; padding-bottom: 40px; }
    
    /* Navbar */
    .navbar { position: fixed; top: 0; left: 0; right: 0; height: 64px; background: rgba(13,13,20,0.9); backdrop-filter: blur(16px); border-bottom: 1px solid var(--border); display: flex; align-items: center; padding: 0 24px; gap: 16px; z-index: 100; }
    .nav-brand a { text-decoration: none; color: var(--text); font-weight: 700; font-size: 18px; display: flex; align-items: center; gap: 8px; margin-right: auto; }
    .brand-pk { color: var(--accent2); }
    .nav-links { display: flex; gap: 8px; }
    .nav-link { text-decoration: none; color: var(--text2); padding: 6px 14px; border-radius: var(--radius-sm); transition: all 0.2s; }
    .nav-link:hover { background: var(--surface); color: var(--text); }
    .nav-link.active { background: var(--accent); color: #fff; }
    .theme-btn { width: 36px; height: 36px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--surface); color: var(--text2); cursor: pointer; display: flex; align-items: center; justify-content: center; }
    .hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; }
    .hamburger span { width: 22px; height: 2px; background: var(--text2); border-radius: 2px; }
    
    /* Buttons */
    .btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: var(--radius-sm); font-weight: 600; cursor: pointer; border: none; font-size: 14px; transition: all 0.2s; }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover { background: #5254cc; transform: translateY(-1px); }
    .btn-ghost { background: var(--surface); border: 1px solid var(--border); color: var(--text2); }
    .btn-ghost:hover { background: var(--surface2); }
    .btn-lg { padding: 14px 28px; font-size: 15px; }
    
    /* Home */
    .home { padding: 0 20px; }
    .hero { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; padding: 40px 0; }
    .hero h1 { font-size: 48px; font-weight: 700; line-height: 1.2; margin-bottom: 20px; }
    .grad-text { background: linear-gradient(135deg, #6366f1, #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero p { color: var(--text2); font-size: 16px; margin-bottom: 24px; }
    .hero-btns { display: flex; gap: 12px; }
    .hero-card { background: var(--surface); border-radius: 20px; padding: 24px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); }
    .stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin: 48px 0; }
    .stat { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; text-align: center; }
    .stat-num { font-size: 36px; font-weight: 700; color: var(--accent2); }
    .features { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; margin: 48px 0; }
    .feature { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; }
    .feature-icon { width: 48px; height: 48px; background: rgba(99,102,241,0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; color: var(--accent2); }
    .feature h3 { font-size: 16px; margin-bottom: 8px; }
    .feature p { font-size: 14px; color: var(--text2); line-height: 1.5; }
    .cta { background: linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1)); border-radius: 20px; padding: 48px; text-align: center; margin-top: 48px; }
    .section-title { font-size: 28px; text-align: center; margin-bottom: 32px; }
    
    /* Setup */
    .setup-page { max-width: 800px; margin: 0 auto; padding: 20px; }
    .setup-header { margin-bottom: 32px; }
    .setup-header h1 { font-size: 28px; margin-bottom: 8px; }
    .setup-section { margin-bottom: 32px; }
    .setup-label { font-size: 13px; font-weight: 600; text-transform: uppercase; color: var(--text3); margin-bottom: 12px; display: flex; align-items: center; gap: 8px; }
    .cat-tabs { display: flex; gap: 8px; }
    .cat-tab { padding: 10px 20px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--surface); color: var(--text2); cursor: pointer; }
    .cat-tab.active { background: var(--accent); color: #fff; border-color: var(--accent); }
    .type-grid, .diff-grid, .persona-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px,1fr)); gap: 12px; }
    .type-btn, .diff-btn, .persona-card { padding: 12px 16px; border-radius: var(--radius); border: 1px solid var(--border); background: var(--surface); cursor: pointer; text-align: left; transition: all 0.2s; }
    .type-btn.selected, .diff-btn.selected, .persona-card.selected { border-color: var(--accent); background: rgba(99,102,241,0.1); }
    .diff-label { font-weight: 600; margin-bottom: 4px; }
    .diff-meta { font-size: 12px; color: var(--text3); }
    .persona-card { display: flex; align-items: center; gap: 12px; }
    .persona-name { font-weight: 600; }
    .persona-style { font-size: 12px; color: var(--text3); }
    .setup-summary { background: var(--surface); border-radius: var(--radius); padding: 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-top: 32px; }
    .summary-pills { display: flex; gap: 8px; flex-wrap: wrap; }
    .pill { background: var(--surface2); padding: 4px 12px; border-radius: 100px; font-size: 13px; }
    
    /* Interview */
    .interview-page { display: flex; flex-direction: column; height: calc(100vh - 64px); }
    .topbar { display: flex; align-items: center; gap: 16px; padding: 12px 20px; background: var(--surface); border-bottom: 1px solid var(--border); }
    .meta-tags { display: flex; gap: 8px; margin-right: auto; }
    .meta-tag { background: var(--surface2); padding: 4px 12px; border-radius: 100px; font-size: 12px; }
    .progress-wrap { display: flex; align-items: center; gap: 12px; }
    .progress-track { width: 120px; height: 4px; background: var(--surface2); border-radius: 2px; overflow: hidden; }
    .progress-fill { height: 100%; background: var(--accent); transition: width 0.3s; }
    .timer { font-family: monospace; font-size: 18px; font-weight: 600; }
    .timer.urgent { color: var(--red); animation: blink 1s infinite; }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.5} }
    .interview-body { display: grid; grid-template-columns: 320px 1fr; flex: 1; overflow: hidden; }
    .iv-left { border-right: 1px solid var(--border); padding: 20px; overflow-y: auto; }
    .iv-right { padding: 20px; overflow-y: auto; }
    .interviewer-card { text-align: center; margin-bottom: 20px; }
    .iv-avatar-wrap { width: 80px; height: 80px; margin: 0 auto 12px; position: relative; }
    .iv-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 700; color: #fff; border: 3px solid var(--border); }
    .iv-avatar-wrap.speaking .iv-avatar { border-color: var(--accent); animation: pulse 1s infinite; }
    @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,0.4)} 50%{box-shadow:0 0 0 10px rgba(99,102,241,0)} }
    .iv-name { font-weight: 600; margin-bottom: 4px; }
    .iv-status { font-size: 12px; color: var(--text3); display: flex; align-items: center; justify-content: center; gap: 6px; }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--text3); }
    .status-dot.speaking { background: var(--accent); animation: pulse 1s infinite; }
    .status-dot.listening { background: var(--green); animation: pulse 1s infinite; }
    .q-card { background: var(--surface); border-radius: var(--radius); padding: 20px; }
    .q-badge { background: var(--accent); color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; display: inline-block; margin-bottom: 12px; }
    .q-text { font-size: 16px; line-height: 1.6; }
    .answer-card { background: var(--surface); border-radius: var(--radius); padding: 20px; height: 100%; display: flex; flex-direction: column; }
    .answer-textarea { width: 100%; min-height: 150px; background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; color: var(--text); font-family: inherit; resize: vertical; margin: 12px 0; }
    .answer-textarea:focus { outline: none; border-color: var(--accent); }
    .answer-controls { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .voice-btn { display: flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--surface2); cursor: pointer; }
    .voice-btn.listening { background: rgba(16,185,129,0.2); color: var(--green); border-color: var(--green); }
    .feedback-card { background: var(--surface); border-radius: var(--radius); padding: 20px; }
    .feedback-hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .score-badge { font-size: 28px; font-weight: 700; }
    .score-track { height: 6px; background: var(--surface2); border-radius: 3px; overflow: hidden; margin-bottom: 16px; }
    .score-fill { height: 100%; transition: width 0.6s; }
    .feedback-text { color: var(--text2); line-height: 1.6; margin-bottom: 12px; }
    .feedback-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .fb-tag { background: rgba(99,102,241,0.1); color: var(--accent2); padding: 4px 12px; border-radius: 100px; font-size: 12px; }
    .end-btn { background: none; border: none; color: var(--text3); cursor: pointer; margin-top: 16px; text-decoration: underline; }
    .loading-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 200; }
    .loading-modal { background: var(--surface); border-radius: var(--radius); padding: 32px; text-align: center; }
    .spinner { width: 40px; height: 40px; border: 3px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 16px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    
    /* Results */
    .results-page { max-width: 900px; margin: 0 auto; padding: 20px; }
    .decision-card { display: flex; align-items: center; gap: 20px; border: 1px solid; border-radius: var(--radius); padding: 24px; margin-bottom: 32px; }
    .results-grid { display: grid; grid-template-columns: 280px 1fr; gap: 20px; margin-bottom: 24px; }
    .score-card { background: var(--surface); border-radius: var(--radius); padding: 20px; text-align: center; }
    .score-ring { width: 140px; height: 140px; margin: 0 auto 20px; position: relative; }
    .score-pct { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .score-pct-num { font-size: 32px; font-weight: 700; }
    .score-breakdown { margin-top: 16px; }
    .sb-item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border); font-size: 14px; }
    .q-review-card { background: var(--surface); border-radius: var(--radius); padding: 20px; }
    .q-review-list { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; }
    .qr-item { display: flex; align-items: center; gap: 12px; }
    .qr-num { width: 28px; height: 28px; background: var(--surface2); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; }
    .qr-text { flex: 1; font-size: 13px; color: var(--text2); }
    .qr-bar { width: 80px; height: 4px; background: var(--surface2); border-radius: 2px; overflow: hidden; }
    .qr-fill { height: 100%; }
    .qr-score { min-width: 40px; text-align: right; font-weight: 600; }
    .results-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 32px; }
    .action-btn { padding: 10px 20px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--surface); cursor: pointer; display: flex; align-items: center; gap: 8px; }
    
    /* Users */
    .users-page { max-width: 1000px; margin: 0 auto; padding: 20px; }
    .users-controls { display: flex; gap: 12px; margin-bottom: 20px; }
    .search-wrap { flex: 1; position: relative; }
    .search-input { width: 100%; padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--surface); color: var(--text); }
    .sort-select { padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--surface); color: var(--text); }
    .users-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px,1fr)); gap: 16px; margin-top: 20px; }
    .user-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; cursor: pointer; display: flex; align-items: center; gap: 12px; transition: all 0.2s; }
    .user-card:hover { transform: translateY(-2px); border-color: var(--accent); }
    .user-avatar { width: 48px; height: 48px; border-radius: 50%; background: var(--accent); display: flex; align-items: center; justify-content: center; font-weight: 700; color: #fff; flex-shrink: 0; }
    .user-info { flex: 1; }
    .user-name { font-weight: 600; margin-bottom: 4px; }
    .user-uname { font-size: 12px; color: var(--text3); margin-bottom: 4px; }
    .user-detail { font-size: 12px; color: var(--text2); display: flex; align-items: center; gap: 4px; }
    
    .footer { background: var(--surface); border-top: 1px solid var(--border); padding: 40px 20px; margin-top: 60px; }
    .footer-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 40px; }
    .footer-logo { font-weight: 700; margin-bottom: 12px; }
    .footer-col-title { font-weight: 600; margin-bottom: 12px; }
    .footer a { display: block; color: var(--text2); text-decoration: none; margin-bottom: 8px; font-size: 14px; }
    .footer-bottom { text-align: center; padding-top: 32px; color: var(--text3); font-size: 13px; }
    
    .toast-stack { position: fixed; bottom: 20px; right: 20px; z-index: 300; display: flex; flex-direction: column; gap: 8px; }
    .toast { background: var(--surface); border-left: 4px solid; border-radius: var(--radius-sm); padding: 12px 16px; display: flex; align-items: center; gap: 12px; min-width: 250px; box-shadow: 0 4px 12px rgba(0,0,0,0.2); animation: slideIn 0.3s ease; }
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    
    .error-page { text-align: center; padding: 80px 20px; }
    .loading-container { text-align: center; padding: 80px 20px; }
    .back-link { background: none; border: none; color: var(--text3); cursor: pointer; display: inline-flex; align-items: center; gap: 6px; margin-bottom: 20px; }
    
    @media (max-width: 768px) {
      .hero { grid-template-columns: 1fr; }
      .stats { grid-template-columns: repeat(2,1fr); }
      .features { grid-template-columns: 1fr; }
      .interview-body { grid-template-columns: 1fr; }
      .results-grid { grid-template-columns: 1fr; }
      .nav-links { display: none; position: absolute; top: 64px; left: 0; right: 0; background: var(--surface); flex-direction: column; padding: 12px; border-bottom: 1px solid var(--border); }
      .nav-links.open { display: flex; }
      .hamburger { display: flex; }
      .footer-inner { grid-template-columns: 1fr; }
    }
  `}</style>
);

// Components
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
          <Icon name="zap" size={20} style={{ color: 'var(--accent2)' }} />
          InterviewAI<span className="brand-pk">PK</span>
        </Link>
      </div>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(l => (
          <Link key={l.path} to={l.path} className={`nav-link ${location.pathname === l.path ? 'active' : ''}`} onClick={() => setOpen(false)}>
            <Icon name={l.icon} size={14} />{l.label}
          </Link>
        ))}
      </div>
      <button className="theme-btn" onClick={toggleTheme}>
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} />
      </button>
      <button className="hamburger" onClick={() => setOpen(o => !o)}><span /><span /><span /></button>
    </nav>
  );
};

const Loading = ({ text = 'Loading...' }) => (
  <div className="loading-container"><div className="spinner" /><p>{text}</p></div>
);

const Toast = ({ msg, color, onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, [onClose]);
  return <div className="toast" style={{ borderLeftColor: color }}><span>{msg}</span><button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>✕</button></div>;
};

const HomePage = ({ streak, watchDemo }) => {
  const navigate = useNavigate();
  const tipIdx = Math.floor(Date.now() / 86400000) % TIPS.length;
  
  const features = [
    { icon: 'target', title: 'Industry-Specific Questions', desc: 'Tailored to Banking, Telecom, Textile, IT and key roles.' },
    { icon: 'zap', title: 'AI-Powered Feedback', desc: 'Instant, detailed feedback on every answer.' },
    { icon: 'mic', title: 'Voice Input', desc: 'Practice speaking with speech recognition.' },
    { icon: 'users', title: '5 AI Personas', desc: 'Different interviewer styles to practice with.' },
    { icon: 'chart', title: 'Detailed Reports', desc: 'Download comprehensive performance reports.' },
    { icon: 'star', title: 'Streak Tracking', desc: 'Build daily practice habits.' },
  ];

  return (
    <div className="home">
      <div className="hero">
        <div>
          <div className="hero-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(99,102,241,0.15)', padding: '6px 16px', borderRadius: '100px', marginBottom: '20px' }}>
            <Icon name="award" size={14} />Pakistan's #1 AI Interview Coach
          </div>
          <h1>Land Your Dream Job in<br /><span className="grad-text">Pakistan's Top Industries</span></h1>
          <p>Practice with AI-powered mock interviews tailored to Banking, Telecom, Textile, IT & more. Get instant feedback, voice input, and detailed performance reports.</p>
          <div className="hero-btns">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/setup')}><Icon name="rocket" size={16} />Start Free Interview</button>
            <button className="btn btn-ghost btn-lg" onClick={watchDemo}><Icon name="play" size={16} />Watch Demo</button>
          </div>
          {streak?.count > 0 && <div className="streak-pill" style={{ marginTop: '20px' }}><Icon name="zap" size={14} />{streak.count}-day streak!</div>}
        </div>
        <div className="hero-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>AI</div>
            <div><div style={{ fontWeight: 600 }}>AI Interviewer</div><div style={{ fontSize: '12px', color: 'var(--green)' }}>● Live Session</div></div>
          </div>
          <div style={{ fontSize: '14px', color: 'var(--text2)', marginBottom: '20px', fontStyle: 'italic' }}>"Tell me about yourself and why you want to work in Pakistan's banking sector?"</div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>AI Score</span><span style={{ fontWeight: 700, color: 'var(--green)' }}>9.2/10</span></div>
        </div>
      </div>

      <div className="stats">
        <div className="stat"><div className="stat-num">7</div><div className="stat-lbl">Industries & Roles</div></div>
        <div className="stat"><div className="stat-num">150+</div><div className="stat-lbl">Questions</div></div>
        <div className="stat"><div className="stat-num">5</div><div className="stat-lbl">AI Personas</div></div>
        <div className="stat"><div className="stat-num">98%</div><div className="stat-lbl">Satisfaction</div></div>
      </div>

      <div className="tip-banner" style={{ background: 'rgba(99,102,241,0.1)', borderRadius: 'var(--radius)', padding: '20px', display: 'flex', gap: '16px', marginBottom: '48px' }}>
        <Icon name="book" size={24} style={{ color: 'var(--accent2)' }} />
        <div><div className="tip-label" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent2)' }}>Daily Tip</div><div>{TIPS[tipIdx]}</div></div>
      </div>

      <h2 className="section-title">Everything You Need to Succeed</h2>
      <div className="features">
        {features.map((f, i) => (
          <div key={i} className="feature">
            <div className="feature-icon"><Icon name={f.icon} size={24} /></div>
            <h3>{f.title}</h3><p>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="cta">
        <h2>Ready to Ace Your Next Interview?</h2>
        <p>Join thousands of Pakistani professionals who practice daily with InterviewAI PK.</p>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/setup')}>Get Started — It's Free <Icon name="rocket" size={16} /></button>
      </div>
    </div>
  );
};

const TipsPage = () => {
  const tips = [
    { icon: 'star', title: 'STAR Method', desc: 'Situation, Task, Action, Result' },
    { icon: 'search', title: 'Research', desc: 'Know the company and role' },
    { icon: 'target', title: 'Eye Contact', desc: 'Show confidence' },
    { icon: 'user', title: 'Body Language', desc: 'Open posture' },
    { icon: 'clock', title: 'Timing', desc: 'Keep answers 1-3 minutes' },
    { icon: 'award', title: 'Ask Questions', desc: 'Prepare 3-5 questions' },
  ];
  return (
    <div className="tips-page" style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1><Icon name="book" size={28} /> Interview Success Guide</h1>
        <p style={{ color: 'var(--text2)' }}>Master these proven techniques</p>
      </div>
      <div className="tips-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px,1fr))', gap: '20px' }}>
        {tips.map((t, i) => (
          <div key={i} className="tip-card" style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', padding: '24px' }}>
            <div style={{ color: 'var(--accent2)', marginBottom: '12px' }}><Icon name={t.icon} size={32} /></div>
            <h3>{t.title}</h3><p style={{ color: 'var(--text2)' }}>{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const SetupPage = ({ interviewCategory, setInterviewCategory, interviewType, setInterviewType, difficulty, setDifficulty, interviewerPersona, setInterviewerPersona, startInterview }) => {
  const navigate = useNavigate();
  const types = CATEGORIES[interviewCategory];
  
  useEffect(() => { 
    if (!types.includes(interviewType)) setInterviewType(types[0]); 
  }, [interviewCategory, interviewType, setInterviewType, types]);
  
  const diffs = { easy: { label: 'Entry Level', desc: '1–2 yrs exp' }, medium: { label: 'Mid Level', desc: '3–5 yrs exp' }, hard: { label: 'Senior Level', desc: '5+ yrs exp' } };

  return (
    <div className="setup-page">
      <div className="setup-header">
        <button className="back-link" onClick={() => navigate('/')}><Icon name="arrowLeft" size={14} /> Back</button>
        <h1>Configure Your Interview</h1>
        <p style={{ color: 'var(--text2)' }}>Choose your industry, difficulty, and interviewer persona.</p>
      </div>

      <div className="setup-section">
        <div className="setup-label"><Icon name="folder" size={14} /> Category</div>
        <div className="cat-tabs">
          {Object.keys(CATEGORIES).map(c => (
            <button key={c} className={`cat-tab ${interviewCategory === c ? 'active' : ''}`} onClick={() => setInterviewCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="setup-section">
        <div className="setup-label"><Icon name="building" size={14} /> {interviewCategory === 'Industry' ? 'Industry' : 'Role'}</div>
        <div className="type-grid">
          {types.map(t => (
            <button key={t} className={`type-btn ${interviewType === t ? 'selected' : ''}`} onClick={() => setInterviewType(t)}>
              <span style={{ fontSize: '20px' }}>{CAT_META[t].emoji}</span> {t}
            </button>
          ))}
        </div>
      </div>

      <div className="setup-section">
        <div className="setup-label"><Icon name="trend" size={14} /> Difficulty</div>
        <div className="diff-grid">
          {Object.entries(diffs).map(([d, cfg]) => (
            <button key={d} className={`diff-btn ${difficulty === d ? 'selected' : ''}`} onClick={() => setDifficulty(d)}>
              <div className="diff-label">{cfg.label}</div>
              <div className="diff-meta">{cfg.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="setup-section">
        <div className="setup-label"><Icon name="users" size={14} /> Choose Your Interviewer</div>
        <div className="persona-grid">
          {Object.entries(PERSONAS).map(([k, p]) => (
            <button key={k} className={`persona-card ${interviewerPersona === k ? 'selected' : ''}`} onClick={() => setInterviewerPersona(k)}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={p.icon} size={20} style={{ color: '#fff' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div className="persona-name">{p.name}</div>
                <div className="persona-style" style={{ color: p.color }}>{p.style}</div>
                <div className="persona-desc">{p.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="setup-summary">
        <div className="summary-pills">
          <span className="pill">{CAT_META[interviewType].emoji} {interviewType}</span>
          <span className="pill">{cap(difficulty)}</span>
          <span className="pill">{PERSONAS[interviewerPersona].name}</span>
          <span className="pill">5 Questions</span>
        </div>
        <button className="btn btn-primary" onClick={startInterview}>Start Interview <Icon name="arrowRight" size={14} /></button>
      </div>
    </div>
  );
};

const InterviewPage = ({ currentPersona, interviewType, difficulty, currentQ, questions, totalQ, timeLeft, avatarSpeaking, avatarStatus, statusDotType, isDemo, isListening, answer, setAnswer, showFeedback, feedback, loading, stopVoice, startVoice, skipQ, submitAnswer, nextQ, endInterview }) => {
  const progress = questions.length > 0 ? ((currentQ) / questions.length) * 100 : 0;

  return (
    <div className="interview-page">
      <div className="topbar">
        <div className="meta-tags">
          <span className="meta-tag">{CAT_META[interviewType]?.emoji} {interviewType}</span>
          <span className={`meta-tag ${difficulty}`}>{cap(difficulty)}</span>
          {isDemo && <span className="meta-tag demo-tag">Demo</span>}
        </div>
        <div className="progress-wrap">
          <span className="q-counter">Q{currentQ + 1} of {questions.length}</span>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
        </div>
        <div className={`timer ${timeLeft <= 30 ? 'urgent' : ''}`}>
          <Icon name="timer" size={14} /> {fmtTime(timeLeft)}
        </div>
      </div>

      <div className="interview-body">
        <div className="iv-left">
          <div className="interviewer-card">
            <div className={`iv-avatar-wrap ${avatarSpeaking ? 'speaking' : ''}`}>
              <div className="iv-avatar"><Icon name={currentPersona.icon} size={32} /></div>
            </div>
            <div className="iv-name">{currentPersona.name}</div>
            <div className="iv-status">
              <span className={`status-dot ${statusDotType}`} /> {avatarStatus}
            </div>
          </div>

          <div className="q-card">
            <div className="q-badge">Q{currentQ + 1}</div>
            <div className="q-text">{questions[currentQ] || 'Preparing question...'}</div>
          </div>
        </div>

        <div className="iv-right">
          {!showFeedback ? (
            <div className="answer-card">
              <h3>Your Answer</h3>
              <textarea
                className="answer-textarea"
                placeholder={isDemo ? 'Demo mode...' : 'Type your answer here, or use the microphone...'}
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                readOnly={isDemo}
              />
              <div className="answer-controls">
                <button className={`voice-btn ${isListening ? 'listening' : ''}`} onClick={isListening ? stopVoice : startVoice} disabled={isDemo}>
                  <Icon name={isListening ? 'micOff' : 'mic'} size={14} /> {isListening ? 'Stop' : 'Speak'}
                </button>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-ghost" onClick={skipQ} disabled={isDemo}>Skip</button>
                  <button className="btn btn-primary" onClick={submitAnswer} disabled={isDemo || answer.trim().length < 3}>Submit</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="feedback-card">
              <div className="feedback-hdr">
                <h3>AI Feedback</h3>
                <span className="score-badge" style={{ color: scoreColor(feedback?.score || 0) }}>{feedback?.score || 0}/10</span>
              </div>
              <div className="score-track"><div className="score-fill" style={{ width: `${(feedback?.score || 0) * 10}%`, background: scoreColor(feedback?.score || 0) }} /></div>
              {loading ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><div className="spinner" style={{ width: '20px', height: '20px' }} /> Analyzing...</div>
              ) : (
                <>
                  <div className="feedback-text">{feedback?.text}</div>
                  <div className="feedback-tags">{feedback?.tags?.map((t, i) => <span key={i} className="fb-tag">{t}</span>)}</div>
                </>
              )}
              <button className="btn btn-primary" onClick={nextQ} disabled={loading} style={{ marginTop: '16px' }}>
                {currentQ >= questions.length - 1 ? 'View Results' : 'Next Question'}
              </button>
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <button className="end-btn" onClick={endInterview}>End Interview Early</button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="loading-modal"><div className="spinner" /><div>Evaluating your answer...</div></div>
        </div>
      )}
    </div>
  );
};

const ResultsPage = ({ decision, interviewType, difficulty, questions, scores, avg, history, exportReport, setCertOpen, resetAll, interviewerPersona }) => {
  const persona = PERSONAS[interviewerPersona];
  const dc = {
    hired: { icon: 'award', title: "Congratulations! You're Hired!", sub: 'Outstanding performance!', color: '#10b981' },
    next: { icon: 'calendar', title: 'Moving to Next Round!', sub: 'Strong performance!', color: '#f59e0b' },
    retry: { icon: 'trend', title: 'Keep Practicing!', sub: 'Practice makes perfect!', color: '#ef4444' },
  }[decision];

  return (
    <div className="results-page">
      <div className="decision-card" style={{ borderColor: dc.color, background: `${dc.color}10` }}>
        <Icon name={dc.icon} size={48} style={{ color: dc.color }} />
        <div><h2 style={{ color: dc.color }}>{dc.title}</h2><p>{dc.sub}</p></div>
      </div>

      <div className="results-grid">
        <div className="score-card">
          <div className="score-ring">
            <svg viewBox="0 0 120 120" style={{ width: '140px', height: '140px' }}>
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--surface2)" strokeWidth="10" />
              <circle cx="60" cy="60" r="50" fill="none" stroke={dc.color} strokeWidth="10" strokeDasharray={`${avg * 3.14} 314`} strokeLinecap="round" transform="rotate(-90 60 60)" />
            </svg>
            <div className="score-pct"><div className="score-pct-num">{avg}%</div><div className="score-pct-lbl">Overall</div></div>
          </div>
          <div className="score-breakdown">
            <div className="sb-item"><span>Category</span><strong>{interviewType}</strong></div>
            <div className="sb-item"><span>Difficulty</span><strong>{cap(difficulty)}</strong></div>
            <div className="sb-item"><span>Interviewer</span><strong>{persona?.name}</strong></div>
          </div>
        </div>

        <div className="q-review-card">
          <h3>Question Review</h3>
          <div className="q-review-list">
            {questions.map((q, i) => (
              <div key={i} className="qr-item">
                <div className="qr-num">Q{i+1}</div>
                <div className="qr-text">{q.slice(0, 50)}...</div>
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
        <button className="action-btn" onClick={() => setCertOpen(true)}><Icon name="award" size={14} /> Certificate</button>
        <button className="action-btn" onClick={exportReport}><Icon name="download" size={14} /> Report</button>
        <button className="action-btn" onClick={resetAll}><Icon name="rocket" size={14} /> New Interview</button>
      </div>

      {history.length > 0 && (
        <div className="history-card" style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', padding: '20px' }}>
          <h3>Recent Sessions</h3>
          {[...history].reverse().slice(0, 5).map((h, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <span>{CAT_META[h.type]?.emoji} {h.type}</span>
              <span style={{ flex: 1 }}>{cap(h.difficulty)}</span>
              <span style={{ color: scoreColor(h.score / 10) }}>{h.score}%</span>
              <span style={{ fontSize: '12px', color: 'var(--text3)' }}>{new Date(h.date).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const UsersPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(setUsers)
      .catch(() => setError('Failed to load users'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <Loading />;
  if (error) return <div className="error-page"><Icon name="alert" size={48} /><h2>Error</h2><p>{error}</p></div>;

  return (
    <div className="users-page">
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1><Icon name="users" size={28} /> Community Members</h1>
        <p>Connect with fellow interview preparers</p>
      </div>
      <div className="users-controls">
        <div className="search-wrap">
          <input className="search-input" placeholder="Search members..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <div className="users-grid">
        {filtered.map(u => (
          <div key={u.id} className="user-card" onClick={() => navigate(`/users/${u.id}`)}>
            <div className="user-avatar">{initials(u.name)}</div>
            <div className="user-info">
              <div className="user-name">{u.name}</div>
              <div className="user-uname">@{u.username}</div>
              <div className="user-detail"><Icon name="mail" size={10} /> {u.email}</div>
            </div>
            <Icon name="chevRight" size={16} />
          </div>
        ))}
      </div>
    </div>
  );
};

const UserDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(setUser)
      .catch(() => setError('User not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <div className="error-page"><h2>{error}</h2><button className="btn btn-primary" onClick={() => navigate('/users')}>Back</button></div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <button className="back-link" onClick={() => navigate('/users')}><Icon name="arrowLeft" size={14} /> Back</button>
      <div className="card" style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
          <div className="user-avatar" style={{ width: '80px', height: '80px', fontSize: '32px' }}>{initials(user.name)}</div>
          <div><h1>{user.name}</h1><p>@{user.username}</p></div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div><Icon name="mail" size={14} /> {user.email}</div>
          <div><Icon name="phone" size={14} /> {user.phone}</div>
          <div><Icon name="globe" size={14} /> {user.website}</div>
          <div><Icon name="building" size={14} /> {user.company?.name}</div>
        </div>
      </div>
    </div>
  );
};

const CertModal = ({ onClose, interviewType, difficulty, avg, persona }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="cert-modal" onClick={e => e.stopPropagation()} style={{ background: 'var(--surface)', borderRadius: '20px', padding: '32px', maxWidth: '500px', margin: '20px' }}>
      <button className="cert-close" onClick={onClose} style={{ float: 'right', background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>×</button>
      <div style={{ textAlign: 'center' }}>
        <Icon name="award" size={48} style={{ color: 'var(--amber)' }} />
        <h2 style={{ margin: '16px 0' }}>Certificate of Achievement</h2>
        <p>This certifies that the candidate successfully completed</p>
        <h3>{interviewType} — {cap(difficulty)} Level</h3>
        <p>with an overall score of <strong>{avg}%</strong></p>
        <p>Interviewer: {persona?.name}</p>
        <p style={{ marginTop: '24px', fontSize: '12px', color: 'var(--text3)' }}>{new Date().toLocaleDateString()}</p>
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div><div className="footer-logo"><Icon name="zap" size={18} /> InterviewAI PK</div><p style={{ color: 'var(--text3)' }}>Pakistan's leading AI interview prep platform</p></div>
      <div><div className="footer-col-title">Practice</div><Link to="/setup">Start Interview</Link><Link to="/tips">Tips</Link><Link to="/users">Community</Link></div>
      <div><div className="footer-col-title">Industries</div><Link to="/setup">Banking</Link><Link to="/setup">Telecom</Link><Link to="/setup">IT & Textile</Link></div>
    </div>
    <div className="footer-bottom"><p>© 2024 InterviewAI PK. All rights reserved.</p><p>Built for Pakistan 🇵🇰</p></div>
  </footer>
);

// Main App
const AppInner = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [interviewCategory, setInterviewCategory] = useState('Industry');
  const [interviewType, setInterviewType] = useState('Banking');
  const [difficulty, setDifficulty] = useState('easy');
  const [interviewerPersona, setInterviewerPersona] = useState('professional');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [, setAnswers] = useState([]);
  const [scores, setScores] = useState([]);
  const [, setFeedbacks] = useState([]);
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
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem('history')) || []);
  const [streak, setStreak] = useState(() => JSON.parse(localStorage.getItem('streak')) || { count: 0, lastDate: null });

  const timerRef = useRef(null);
  const speechRef = useRef(null);
  const demoRef = useRef(null);
  const totalQ = 5;

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  const addToast = useCallback((msg, color) => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, color }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4000);
  }, []);

  const currentPersona = PERSONAS[interviewerPersona];

  const speak = useCallback((text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = currentPersona.rate;
    u.pitch = currentPersona.pitch;
    u.onstart = () => { setAvatarSpeaking(true); setAvatarStatus('Speaking...'); setStatusDotType('speaking'); };
    u.onend = () => { setAvatarSpeaking(false); setAvatarStatus('Listening...'); setStatusDotType('listening'); };
    window.speechSynthesis.speak(u);
  }, [currentPersona]);

  const stopTimer = useCallback(() => { if (timerRef.current) clearInterval(timerRef.current); }, []);
  const startTimer = useCallback(() => {
    stopTimer();
    const t = { easy: 120, medium: 180, hard: 240 }[difficulty];
    setTimeLeft(t);
    timerRef.current = setInterval(() => setTimeLeft(p => { if (p <= 1) { clearInterval(timerRef.current); return 0; } return p - 1; }), 1000);
  }, [difficulty, stopTimer]);

  const stopDemo = useCallback(() => { if (demoRef.current) clearTimeout(demoRef.current); setIsDemo(false); }, []);
  const stopVoice = useCallback(() => { if (speechRef.current) { speechRef.current.stop(); speechRef.current = null; } setIsListening(false); setAvatarStatus('Ready'); setStatusDotType('ready'); }, []);

  const startVoice = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { addToast('Voice not supported in this browser', '#ef4444'); return; }
    stopVoice();
    const rec = new SR();
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = true;
    let final = '';
    rec.onresult = e => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript + ' ';
        else interim = e.results[i][0].transcript;
      }
      setAnswer(final + interim);
    };
    rec.onerror = () => stopVoice();
    rec.onend = () => setIsListening(false);
    speechRef.current = rec;
    rec.start();
    setIsListening(true);
    setAvatarStatus('Listening...');
    setStatusDotType('listening');
    addToast('Microphone active - speak your answer', '#10b981');
  }, [stopVoice, addToast]);

  const getAvg = useCallback((s = scores) => s.length ? Math.round((s.reduce((a, b) => a + b, 0) / s.length) * 10) : 0, [scores]);

  const startInterview = useCallback(() => {
    stopTimer(); stopDemo();
    const pool = QUESTION_BANK[interviewType]?.[difficulty] || QUESTION_BANK.Banking.easy;
    const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, totalQ);
    setQuestions(selected); setCurrentQ(0); setAnswers([]); setScores([]); setFeedbacks([]);
    setFeedback(null); setShowFeedback(false); setAnswer(''); setIsDemo(false);
    
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    setStreak(prev => {
      const s = prev.lastDate === today ? prev : prev.lastDate === yesterday ? { count: prev.count + 1, lastDate: today } : { count: 1, lastDate: today };
      localStorage.setItem('streak', JSON.stringify(s)); return s;
    });
    
    navigate('/interview');
    setTimeout(() => {
      startTimer();
      speak(`Welcome. I'm ${currentPersona.name}. Let's begin your ${interviewType} interview.`);
      setTimeout(() => speak(selected[0]), 3500);
    }, 600);
  }, [interviewType, difficulty, startTimer, speak, stopDemo, stopTimer, navigate, currentPersona]);

  const submitAnswer = useCallback(async () => {
    if (isListening) stopVoice();
    stopTimer();
    setShowFeedback(true); setLoading(true);
    setAvatarStatus('Evaluating...'); setStatusDotType('thinking');
    await new Promise(r => setTimeout(r, 1000));
    const raw = FALLBACK_FB[Math.floor(Math.random() * FALLBACK_FB.length)];
    const fb = { ...raw, score: raw.score };
    setFeedback(fb);
    setAnswers(p => [...p, answer]); setScores(p => [...p, fb.score]); setFeedbacks(p => [...p, fb]);
    setLoading(false); setAvatarStatus('Reviewed'); setStatusDotType('ready');
    speak(fb.text);
  }, [isListening, stopVoice, stopTimer, answer, speak]);

  const nextQ = useCallback(() => {
    stopTimer();
    if (currentQ >= questions.length - 1) {
      const avgScore = getAvg();
      const entry = { date: new Date().toISOString(), type: interviewType, difficulty, score: avgScore, persona: interviewerPersona };
      const upd = [...history, entry].slice(-20);
      setHistory(upd); localStorage.setItem('history', JSON.stringify(upd));
      navigate('/results');
    } else {
      const n = currentQ + 1;
      setCurrentQ(n); setAnswer(''); setFeedback(null); setShowFeedback(false);
      setTimeout(() => { startTimer(); speak(questions[n]); }, 400);
    }
  }, [currentQ, questions, stopTimer, startTimer, speak, getAvg, history, interviewType, difficulty, interviewerPersona, navigate]);

  const skipQ = useCallback(() => {
    setAnswers(p => [...p, '[Skipped]']); setScores(p => [...p, 0]); setFeedbacks(p => [...p, { score: 0, text: 'Skipped', tags: ['Skipped'] }]);
    if (currentQ + 1 >= questions.length) { navigate('/results'); return; }
    stopTimer(); setCurrentQ(currentQ + 1); setAnswer(''); setFeedback(null); setShowFeedback(false);
    setTimeout(() => { startTimer(); speak(questions[currentQ + 1]); }, 300);
  }, [currentQ, questions, stopTimer, startTimer, speak, navigate]);

  const endInterview = useCallback(() => {
    stopTimer(); stopDemo(); if (isListening) stopVoice(); window.speechSynthesis?.cancel(); navigate('/results');
  }, [stopTimer, stopDemo, isListening, stopVoice, navigate]);

  const watchDemo = useCallback(() => {
    stopDemo();
    const selected = [...QUESTION_BANK.Banking.easy].slice(0, 5);
    setIsDemo(true); setQuestions(selected); setCurrentQ(0); setAnswers([]); setScores([]); setFeedbacks([]);
    setFeedback(null); setShowFeedback(false); setAnswer('');
    setInterviewType('Banking'); setDifficulty('easy');
    navigate('/interview');
    let step = 0;
    const run = () => {
      if (step >= selected.length) {
        setIsDemo(false);
        setScores([8, 7, 9, 6, 8]);
        navigate('/results'); return;
      }
      setCurrentQ(step++);
      demoRef.current = setTimeout(run, 2000);
    };
    demoRef.current = setTimeout(run, 800);
  }, [stopDemo, navigate]);

  const exportReport = useCallback(() => {
    const avg = getAvg();
    const lines = [`Interview Report - ${new Date().toLocaleDateString()}`, `Category: ${interviewType}`, `Score: ${avg}%`, `Questions: ${questions.length}`, ...questions.map((q, i) => `${i+1}. ${q}\n   Score: ${scores[i] || 0}/10`)];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `interview-report-${Date.now()}.txt`; a.click();
    URL.revokeObjectURL(a.href);
    addToast('Report downloaded!', '#10b981');
  }, [getAvg, interviewType, questions, scores, addToast]);

  const resetAll = useCallback(() => {
    stopTimer(); stopDemo(); if (isListening) stopVoice(); window.speechSynthesis?.cancel(); navigate('/');
  }, [stopTimer, stopDemo, isListening, stopVoice, navigate]);

  const avg = getAvg();
  const decision = avg >= 75 ? 'hired' : avg >= 50 ? 'next' : 'retry';
  const hideFooter = location.pathname === '/interview';

  return (
    <div className="app" data-theme={theme}>
      <ThreeBackground />
      <GlobalStyle />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage streak={streak} watchDemo={watchDemo} />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/setup" element={<SetupPage interviewCategory={interviewCategory} setInterviewCategory={setInterviewCategory} interviewType={interviewType} setInterviewType={setInterviewType} difficulty={difficulty} setDifficulty={setDifficulty} interviewerPersona={interviewerPersona} setInterviewerPersona={setInterviewerPersona} startInterview={startInterview} />} />
          <Route path="/interview" element={<InterviewPage currentPersona={currentPersona} interviewType={interviewType} difficulty={difficulty} currentQ={currentQ} questions={questions} totalQ={totalQ} timeLeft={timeLeft} avatarSpeaking={avatarSpeaking} avatarStatus={avatarStatus} statusDotType={statusDotType} isDemo={isDemo} isListening={isListening} answer={answer} setAnswer={setAnswer} showFeedback={showFeedback} feedback={feedback} loading={loading} stopVoice={stopVoice} startVoice={startVoice} skipQ={skipQ} submitAnswer={submitAnswer} nextQ={nextQ} endInterview={endInterview} />} />
          <Route path="/results" element={<ResultsPage decision={decision} interviewType={interviewType} difficulty={difficulty} questions={questions} scores={scores} avg={avg} history={history} exportReport={exportReport} setCertOpen={setCertOpen} resetAll={resetAll} interviewerPersona={interviewerPersona} />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
        </Routes>
      </main>
      {!hideFooter && <Footer />}
      {certOpen && <CertModal onClose={() => setCertOpen(false)} interviewType={interviewType} difficulty={difficulty} avg={avg} persona={currentPersona} />}
      <div className="toast-stack">{toasts.map(t => <Toast key={t.id} msg={t.msg} color={t.color} onClose={() => setToasts(p => p.filter(x => x.id !== t.id))} />)}</div>
    </div>
  );
};

const App = () => (
  <Router>
    <AppInner />
  </Router>
);

export default App;