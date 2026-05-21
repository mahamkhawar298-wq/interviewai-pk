import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import './App.css';
import ThreeBackground from './ThreeBackground';

// Custom SVG icons to replace lucide-react (no external dependency needed)
const Icons = {
  Search: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  ),
  Calendar: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
    </svg>
  ),
  TrendingUp: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
    </svg>
  ),
  User: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  Building2: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 22V2h12v20M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>
    </svg>
  ),
  Folder: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>
    </svg>
  ),
  Timer: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>
    </svg>
  ),
  CheckCircle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  XCircle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="15" x2="9" y1="9" y2="15"/><line x1="9" x2="15" y1="9" y2="15"/>
    </svg>
  ),
  AlertCircle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>
    </svg>
  ),
  Download: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>
    </svg>
  ),
  ArrowLeft: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
    </svg>
  ),
  Menu: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
    </svg>
  ),
  X: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  ),
  Sun: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
    </svg>
  ),
  Moon: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
    </svg>
  ),
  Mic: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>
    </svg>
  ),
  MicOff: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="2" x2="22" y1="2" y2="22"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><line x1="12" x2="12" y1="19" y2="22"/>
    </svg>
  ),
  Play: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  ),
  SkipForward: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>
    </svg>
  ),
  Award: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
    </svg>
  ),
  Star: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  Zap: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  BookOpen: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  ),
  Users: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Target: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  Rocket: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4l.5 4.5"/>
    </svg>
  ),
  Briefcase: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  ),
  GraduationCap: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
    </svg>
  ),
  Calculator: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="8" x2="16" y1="10" y2="10"/><line x1="8" x2="12" y1="14" y2="14"/>
    </svg>
  ),
  Crown: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M3 20h18"/>
    </svg>
  ),
  Code: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  Smartphone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>
    </svg>
  ),
  Shirt: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>
    </svg>
  ),
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  Mail: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  ),
  MapPin: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Globe: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  ),
  BarChart3: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>
    </svg>
  ),
  FileText: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/>
    </svg>
  ),
  Clock: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
};

/* ═══════════════════════════════════════════
   CONSTANTS
═══════════════════════════════════════════ */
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
      "How can telecom companies expand their services to northern areas of Pakistan?",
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
      "How much does the textile industry contribute to Pakistan's exports?",
    ],
    medium: [
      "What challenges does Pakistan's textile industry face in global markets?",
      "How has GSP Plus benefited Pakistan's textile exports?",
      "How has the energy crisis affected the textile sector?",
      "What sustainable practices can Pakistani textile companies adopt?",
      "How does Pakistan compare to Bangladesh and India in textile exports?",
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

const INTERVIEWER_PERSONAS = {
  professional: {
    name: 'Professional HR',
    icon: 'Briefcase',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=250&fit=crop',
    description: 'Experienced corporate interviewer',
    voice: { rate: 0.9, pitch: 1.0 },
    style: 'Formal',
    color: '#6366f1',
  },
  friendly: {
    name: 'Friendly HR',
    icon: 'Users',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=250&fit=crop',
    description: 'Warm & supportive approach',
    voice: { rate: 1.0, pitch: 1.3 },
    style: 'Warm',
    color: '#10b981',
  },
  senior: {
    name: 'Senior Manager',
    icon: 'Award',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=250&fit=crop',
    description: 'Industry veteran, very thorough',
    voice: { rate: 0.85, pitch: 0.8 },
    style: 'Thorough',
    color: '#f59e0b',
  },
  executive: {
    name: 'CEO / Director',
    icon: 'Crown',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=250&fit=crop',
    description: 'C-suite executive perspective',
    voice: { rate: 0.95, pitch: 1.1 },
    style: 'Strategic',
    color: '#ef4444',
  },
  startup: {
    name: 'Startup Founder',
    icon: 'Rocket',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=250&fit=crop',
    description: 'Fast-paced, energetic & creative',
    voice: { rate: 1.1, pitch: 1.0 },
    style: 'Energetic',
    color: '#8b5cf6',
  },
};

const INTERVIEW_CATEGORIES = {
  Industry: ['Banking', 'Telecom', 'Textile', 'IT'],
  'Role-Based': ['Intern', 'Accountant', 'Manager'],
};

const CATEGORY_ICONS = {
  Banking: { icon: 'Building2', color: '#3b82f6', image: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=60&h=60&fit=crop' },
  Telecom: { icon: 'Smartphone', color: '#10b981', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=60&h=60&fit=crop' },
  Textile: { icon: 'Shirt', color: '#f59e0b', image: 'https://images.unsplash.com/photo-1558304970-abd589baebe5?w=60&h=60&fit=crop' },
  IT: { icon: 'Code', color: '#8b5cf6', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=60&h=60&fit=crop' },
  Intern: { icon: 'GraduationCap', color: '#ec4899', image: 'https://images.unsplash.com/photo-1523050854058-8df90910b683?w=60&h=60&fit=crop' },
  Accountant: { icon: 'Calculator', color: '#06b6d4', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=60&h=60&fit=crop' },
  Manager: { icon: 'Crown', color: '#ef4444', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=60&h=60&fit=crop' },
};

const FALLBACK_FEEDBACK = [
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

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const scoreColor = (s) => (s >= 8 ? '#10b981' : s >= 6 ? '#f59e0b' : '#ef4444');
const formatTime = (t) => `${Math.floor(t / 60).toString().padStart(2, '0')}:${(t % 60).toString().padStart(2, '0')}`;
const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

// Helper function to render icons
const Icon = ({ name, size = 16, color, style }) => {
  const IconComponent = Icons[name];
  if (!IconComponent) return null;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size, color, ...style }}>
      <IconComponent />
    </span>
  );
};

/* ═══════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════ */
const Navbar = ({ theme, toggleTheme }) => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { path: '/', label: 'Home', icon: 'Target' },
    { path: '/setup', label: 'Practice', icon: 'Play' },
    { path: '/tips', label: 'Tips', icon: 'BookOpen' },
    { path: '/users', label: 'Community', icon: 'Users' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=40&h=40&fit=crop" 
            alt="InterviewAI PK" 
            style={{ width: '32px', height: '32px', borderRadius: '8px', marginRight: '8px' }}
          />
          <span className="brand-text">InterviewAI<span className="brand-pk">PK</span></span>
        </Link>
      </div>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            <Icon name={link.icon} size={18} style={{ marginRight: '6px' }} />
            {link.label}
          </Link>
        ))}
      </div>
      <div className="nav-right">
        <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Icon name="Sun" size={18} /> : <Icon name="Moon" size={18} />}
        </button>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
};

/* ═══════════════════════════════════════════
   LOADING COMPONENT
═══════════════════════════════════════════ */
const Loading = ({ text = 'Loading...' }) => (
  <div className="loading-container">
    <div className="spinner-ring"></div>
    <p>{text}</p>
  </div>
);

/* ═══════════════════════════════════════════
   STAT COUNTER ANIMATION HOOK
═══════════════════════════════════════════ */
const useCountUp = (target, duration = 1500, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
};

/* ═══════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════ */
const HomePage = ({ streak, watchDemo }) => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const tipIdx = Math.floor(Date.now() / 86400000) % TIPS.length;

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const stat1 = useCountUp(7, 1200, visible);
  const stat2 = useCountUp(150, 1500, visible);
  const stat3 = useCountUp(5, 1000, visible);
  const stat4 = useCountUp(98, 1800, visible);

  return (
    <div className={`home-page ${visible ? 'visible' : ''}`}>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <Icon name="Award" size={16} color="#f59e0b" />
            <span>Pakistan's #1 AI Interview Coach</span>
          </div>
          <h1 className="hero-title">
            Land Your Dream Job in<br />
            <span className="gradient-text">Pakistan's Top Industries</span>
          </h1>
          <p className="hero-subtitle">
            Practice with AI-powered mock interviews tailored to Banking, Telecom, Textile, IT & more.
            Get instant feedback, voice input, and detailed performance reports.
          </p>
          <div className="hero-actions">
            <button className="btn-primary btn-lg" onClick={() => navigate('/setup')}>
              <Icon name="Rocket" size={18} style={{ marginRight: '8px' }} />
              Start Free Interview
            </button>
            <button className="btn-ghost btn-lg" onClick={watchDemo}>
              <Icon name="Play" size={18} style={{ marginRight: '8px' }} />
              Watch Demo
            </button>
          </div>
          {streak?.count > 0 && (
            <div className="streak-pill">
              <Icon name="Zap" size={16} style={{ marginRight: '6px' }} />
              {streak.count}-day streak! Keep it up!
            </div>
          )}
        </div>
        <div className="hero-visual">
          <div className="hero-card floating">
            <div className="hc-header">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop" alt="AI Interviewer" />
              <div>
                <div className="hc-name">AI Interviewer</div>
                <div className="hc-status"><span className="live-dot"></span>Live Session</div>
              </div>
            </div>
            <div className="hc-question">
              "Tell me about yourself and why you want to work in Pakistan's banking sector?"
            </div>
            <div className="hc-waves">
              {[...Array(8)].map((_, i) => <div key={i} className="hc-wave" style={{ animationDelay: `${i * 0.12}s` }}></div>)}
            </div>
            <div className="hc-score">
              <span>AI Score</span>
              <span className="hc-score-val">9.2/10</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item"><div className="stat-num">{stat1}</div><div className="stat-label">Industries & Roles</div></div>
          <div className="stat-item"><div className="stat-num">{stat2}+</div><div className="stat-label">Interview Questions</div></div>
          <div className="stat-item"><div className="stat-num">{stat3}</div><div className="stat-label">AI Personas</div></div>
          <div className="stat-item"><div className="stat-num">{stat4}%</div><div className="stat-label">Satisfaction Rate</div></div>
        </div>
      </section>

      {/* Daily Tip */}
      <section className="tip-banner">
        <Icon name="BookOpen" size={24} color="#6366f1" />
        <div>
          <div className="tip-label">Daily Interview Tip</div>
          <div className="tip-text">{TIPS[tipIdx]}</div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2 className="section-title">Everything You Need to Succeed</h2>
        <div className="features-grid">
          {[
            { icon: 'Target', title: 'Industry-Specific Questions', desc: 'Questions tailored to Banking, Telecom, Textile, IT and key professional roles in Pakistan.', color: '#6366f1' },
            { icon: 'Zap', title: 'AI-Powered Feedback', desc: 'Get instant, detailed feedback on every answer with actionable improvement tips.', color: '#10b981' },
            { icon: 'Mic', title: 'Voice Input', desc: 'Practice speaking your answers out loud with speech recognition technology.', color: '#f59e0b' },
            { icon: 'Users', title: '5 AI Personas', desc: 'Practice with Professional HR, Senior Manager, CEO, Startup Founder, and Friendly HR.', color: '#8b5cf6' },
            { icon: 'BarChart3', title: 'Detailed Reports', desc: 'Download comprehensive PDF-style reports of your interview performance.', color: '#ec4899' },
            { icon: 'Star', title: 'Streak Tracking', desc: 'Build daily practice habits and track your improvement over time.', color: '#ef4444' },
          ].map((f, i) => (
            <div className="feature-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature-icon" style={{ color: f.color }}>
                <Icon name={f.icon} size={32} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready to Ace Your Next Interview?</h2>
        <p>Join thousands of Pakistani professionals who practice daily with InterviewAI PK.</p>
        <button className="btn-primary btn-lg" onClick={() => navigate('/setup')}>
          Get Started — It's Free
          <Icon name="Rocket" size={18} style={{ marginLeft: '8px' }} />
        </button>
      </section>
    </div>
  );
};

/* ═══════════════════════════════════════════
   TIPS PAGE
═══════════════════════════════════════════ */
const TipsPage = () => {
  const tips = [
    { icon: 'Star', title: 'The STAR Method', desc: 'Structure answers using Situation, Task, Action, Result. This gives clear, compelling, organized responses.', color: '#f59e0b' },
    { icon: 'Search', title: 'Research the Company', desc: "Know the company's history, values, products, and recent news. Reference them naturally in your answers.", color: '#3b82f6' },
    { icon: 'Target', title: 'Eye Contact', desc: 'Maintain natural eye contact — look at the camera if online. It shows confidence and engagement.', color: '#10b981' },
    { icon: 'User', title: 'Body Language', desc: 'Sit upright, lean slightly forward. Avoid crossed arms. Open posture signals confidence and interest.', color: '#8b5cf6' },
    { icon: 'Clock', title: 'Timing Your Answers', desc: 'Most answers should be 1–3 minutes. Practice stopping yourself from rambling.', color: '#ef4444' },
    { icon: 'Award', title: 'Ask Great Questions', desc: 'Prepare 3–5 smart questions for the interviewer. It shows initiative and genuine interest.', color: '#f59e0b' },
    { icon: 'Briefcase', title: 'Dress the Part', desc: 'Dress one level above the company dress code. When in doubt, overdress slightly.', color: '#6366f1' },
    { icon: 'BookOpen', title: 'Mental Preparation', desc: 'Visualize success the night before. Good sleep and a calm morning routine make a huge difference.', color: '#06b6d4' },
  ];

  const dosAndDonts = [
    { do: "Arrive 10 minutes early (or log in 5 min early)", dont: "Arrive late or rush in" },
    { do: "Use specific examples from your experience", dont: "Give vague, generic answers" },
    { do: "Research the role and company thoroughly", dont: "Ask 'What does your company do?'" },
    { do: "Follow up with a thank-you email", dont: "Disappear after the interview" },
    { do: "Show enthusiasm for the role", dont: "Seem disinterested or distracted" },
  ];

  return (
    <div className="tips-page">
      <div className="page-header">
        <h1><Icon name="BookOpen" size={28} style={{ marginRight: '10px' }} /> Interview Success Guide</h1>
        <p>Master these proven techniques to perform your best in every interview.</p>
      </div>

      <div className="tips-grid">
        {tips.map((tip, i) => (
          <div className="tip-card" key={i}>
            <div className="tip-card-icon" style={{ color: tip.color }}>
              <Icon name={tip.icon} size={32} />
            </div>
            <h3>{tip.title}</h3>
            <p>{tip.desc}</p>
          </div>
        ))}
      </div>

      <div className="dos-donts">
        <h2>Do's & Don'ts</h2>
        <div className="dos-donts-grid">
          <div className="dos-col">
            <h3><Icon name="CheckCircle" size={18} style={{ marginRight: '6px', color: '#10b981' }} /> Do</h3>
            {dosAndDonts.map((item, i) => <div className="do-item" key={i}>{item.do}</div>)}
          </div>
          <div className="donts-col">
            <h3><Icon name="XCircle" size={18} style={{ marginRight: '6px', color: '#ef4444' }} /> Don't</h3>
            {dosAndDonts.map((item, i) => <div className="dont-item" key={i}>{item.dont}</div>)}
          </div>
        </div>
      </div>

      <div className="star-method-section">
        <h2><Icon name="Star" size={24} style={{ marginRight: '8px', color: '#f59e0b' }} /> The STAR Method Explained</h2>
        <div className="star-grid">
          {[
            { letter: 'S', word: 'Situation', desc: 'Set the scene. Describe the context and background of a specific situation you were in.', color: '#3b82f6' },
            { letter: 'T', word: 'Task', desc: 'What was your responsibility? What were you asked to do or what challenge did you face?', color: '#10b981' },
            { letter: 'A', word: 'Action', desc: 'What specific actions did YOU take? Focus on your contribution, not the team\'s.', color: '#f59e0b' },
            { letter: 'R', word: 'Result', desc: 'What was the outcome? Quantify when possible. "Sales increased by 20%", etc.', color: '#ef4444' },
          ].map((item, i) => (
            <div className="star-card" key={i}>
              <div className="star-letter" style={{ color: item.color }}>{item.letter}</div>
              <div className="star-word">{item.word}</div>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   SETUP PAGE
═══════════════════════════════════════════ */
const SetupPage = ({
  interviewCategory, setInterviewCategory,
  interviewType, setInterviewType,
  difficulty, setDifficulty,
  interviewerPersona, setInterviewerPersona,
  startInterview
}) => {
  const navigate = useNavigate();
  const currentTypes = INTERVIEW_CATEGORIES[interviewCategory];

  useEffect(() => {
    if (!currentTypes.includes(interviewType)) {
      setInterviewType(currentTypes[0]);
    }
  }, [currentTypes, interviewCategory, interviewType, setInterviewType]);

  const diffConfig = {
    easy: { label: 'Entry Level', desc: '1–2 yrs exp', time: '2 min', color: '#10b981' },
    medium: { label: 'Mid Level', desc: '3–5 yrs exp', time: '3 min', color: '#f59e0b' },
    hard: { label: 'Senior Level', desc: '5+ yrs exp', time: '4 min', color: '#ef4444' },
  };

  return (
    <div className="setup-page">
      <div className="setup-container">
        <div className="setup-header">
          <button className="back-link" onClick={() => navigate('/')}>
            <Icon name="ArrowLeft" size={16} style={{ marginRight: '4px' }} /> Back
          </button>
          <h1>Configure Your Interview</h1>
          <p>Choose your industry, difficulty, and interviewer persona.</p>
        </div>

        <div className="setup-section">
          <div className="setup-label">
            <Icon name="Folder" size={18} style={{ marginRight: '6px' }} />
            Category
          </div>
          <div className="category-tabs">
            {Object.keys(INTERVIEW_CATEGORIES).map(cat => (
              <button
                key={cat}
                className={`cat-tab ${interviewCategory === cat ? 'active' : ''}`}
                onClick={() => setInterviewCategory(cat)}
              >
                <Icon name={cat === 'Industry' ? 'Building2' : 'User'} size={16} style={{ marginRight: '6px' }} />
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="setup-section">
          <div className="setup-label">
            <Icon name={interviewCategory === 'Industry' ? 'Building2' : 'User'} size={18} style={{ marginRight: '6px' }} />
            {interviewCategory === 'Industry' ? 'Industry' : 'Role'}
          </div>
          <div className="type-grid">
            {currentTypes.map(type => {
              const catIcon = CATEGORY_ICONS[type];
              return (
                <button
                  key={type}
                  className={`type-btn ${interviewType === type ? 'selected' : ''}`}
                  onClick={() => setInterviewType(type)}
                >
                  <img 
                    src={catIcon.image} 
                    alt={type}
                    style={{ width: '32px', height: '32px', borderRadius: '8px', marginRight: '8px' }} 
                  />
                  <span className="type-name">{type}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="setup-section">
          <div className="setup-label">
            <Icon name="TrendingUp" size={18} style={{ marginRight: '6px' }} />
            Difficulty
          </div>
          <div className="diff-grid">
            {Object.entries(diffConfig).map(([d, cfg]) => (
              <button
                key={d}
                className={`diff-btn ${d} ${difficulty === d ? 'selected' : ''}`}
                onClick={() => setDifficulty(d)}
                style={{ '--diff-color': cfg.color }}
              >
                <div className="diff-label">{cfg.label}</div>
                <div className="diff-meta">{cfg.desc} · {cfg.time}/question</div>
              </button>
            ))}
          </div>
        </div>

        <div className="setup-section">
          <div className="setup-label">
            <Icon name="Users" size={18} style={{ marginRight: '6px' }} />
            Choose Your Interviewer
          </div>
          <div className="persona-grid">
            {Object.entries(INTERVIEWER_PERSONAS).map(([k, p]) => {
              return (
                <button
                  key={k}
                  className={`persona-card ${interviewerPersona === k ? 'selected' : ''}`}
                  onClick={() => setInterviewerPersona(k)}
                  style={{ '--persona-color': p.color }}
                >
                  <img src={p.avatar} alt={p.name} className="persona-img" />
                  <div className="persona-details">
                    <div className="persona-name">
                      <Icon name={p.icon} size={16} style={{ marginRight: '6px' }} />
                      {p.name}
                    </div>
                    <div className="persona-style">{p.style}</div>
                    <div className="persona-desc">{p.description}</div>
                  </div>
                  {interviewerPersona === k && <div className="persona-check"><Icon name="Check" size={16} /></div>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="setup-summary">
          <div className="summary-pills">
            <span className="pill">
              <img src={CATEGORY_ICONS[interviewType].image} alt="" style={{ width: '16px', height: '16px', borderRadius: '4px', marginRight: '4px' }} />
              {interviewType}
            </span>
            <span className="pill">
              <Icon name="TrendingUp" size={14} style={{ marginRight: '4px' }} />
              {capitalize(difficulty)}
            </span>
            <span className="pill">
              <Icon name={INTERVIEWER_PERSONAS[interviewerPersona].icon} size={14} style={{ marginRight: '4px' }} />
              {INTERVIEWER_PERSONAS[interviewerPersona].name}
            </span>
            <span className="pill">
              <Icon name="FileText" size={14} style={{ marginRight: '4px' }} />
              5 Questions
            </span>
          </div>
          <button className="btn-primary btn-lg start-btn" onClick={startInterview}>
            Start {interviewType} Interview
            <Icon name="ArrowRight" size={18} style={{ marginLeft: '8px' }} />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   INTERVIEW PAGE
═══════════════════════════════════════════ */
const InterviewPage = ({
  currentPersona, interviewType, difficulty, currentQ, questions, totalQuestions,
  timeLeft, avatarSpeaking, avatarStatus, statusDotType, isDemo, isListening,
  answer, setAnswer, showFeedback, feedback, loading,
  stopVoiceInput, startVoiceInput, skipQuestion, submitAnswer, nextQuestion, endInterview
}) => {
  const progress = questions.length > 0 ? ((currentQ) / questions.length) * 100 : 0;
  const timePercent = Math.max(0, (timeLeft / ({ easy: 120, medium: 180, hard: 240 }[difficulty] || 120)) * 100);
  const personaIcon = INTERVIEWER_PERSONAS[Object.keys(INTERVIEWER_PERSONAS).find(
    key => INTERVIEWER_PERSONAS[key].name === currentPersona?.name
  ) || 'professional']?.icon || 'User';

  return (
    <div className="interview-page">
      <div className="interview-topbar">
        <div className="interview-meta">
          <span className="meta-tag">
            <img src={CATEGORY_ICONS[interviewType]?.image} alt="" style={{ width: '16px', height: '16px', borderRadius: '4px', marginRight: '4px' }} />
            {interviewType}
          </span>
          <span className="meta-tag diff-tag">{capitalize(difficulty)}</span>
          {isDemo && <span className="meta-tag demo-tag"><Icon name="Play" size={12} /> Demo</span>}
        </div>
        <div className="progress-section">
          <span className="q-counter">Question {currentQ + 1} of {questions.length || totalQuestions}</span>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        <div className={`timer-display ${timeLeft <= 30 ? 'urgent' : ''}`}>
          <div className="timer-ring">
            <svg viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--border)" strokeWidth="2" />
              <circle cx="18" cy="18" r="15.9" fill="none"
                stroke={timeLeft <= 30 ? '#ef4444' : '#6366f1'}
                strokeWidth="2"
                strokeDasharray={`${timePercent} 100`}
                strokeLinecap="round"
                transform="rotate(-90 18 18)"
              />
            </svg>
            <span><Icon name="Timer" size={14} style={{ marginRight: '4px' }} />{formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>

      <div className="interview-body">
        <div className="interviewer-panel">
          <div className="interviewer-card">
            <div className={`interviewer-avatar-wrap ${avatarSpeaking ? 'speaking' : ''}`}>
              <div className="avatar-pulse-ring"></div>
              <img src={currentPersona?.avatar} alt={currentPersona?.name} className="interviewer-img" />
            </div>
            <div className="interviewer-info">
              <div className="interviewer-name">
                <Icon name={personaIcon} size={16} style={{ marginRight: '6px' }} />
                {currentPersona?.name}
              </div>
              <div className={`interviewer-status ${statusDotType}`}>
                <span className="status-indicator"></span>
                {avatarStatus}
              </div>
            </div>
            {avatarSpeaking && (
              <div className="audio-bars">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="audio-bar" style={{ animationDelay: `${i * 0.1}s` }}></div>
                ))}
              </div>
            )}
          </div>

          <div className="question-panel">
            <div className="q-label-row">
              <span className="q-badge">Q{currentQ + 1}</span>
              <span className="q-diff">{capitalize(difficulty)}</span>
            </div>
            <div className="q-text">{questions[currentQ] || 'Preparing question...'}</div>
          </div>
        </div>

        <div className="answer-panel">
          {!showFeedback ? (
            <>
              <div className="answer-header">
                <h3>Your Answer</h3>
                <span className="char-count">{answer.length} characters</span>
              </div>
              <textarea
                className="answer-textarea"
                placeholder={isDemo ? 'Demo mode — watching automated interview...' : 'Type your answer here, or click the microphone to speak...'}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                readOnly={isDemo}
              />
              <div className="answer-controls">
                <button
                  className={`voice-btn ${isListening ? 'listening' : ''}`}
                  onClick={isListening ? stopVoiceInput : startVoiceInput}
                  disabled={isDemo}
                  title={isListening ? 'Stop recording' : 'Start voice input'}
                >
                  <Icon name={isListening ? 'MicOff' : 'Mic'} size={16} style={{ marginRight: '6px' }} />
                  {isListening ? 'Stop Recording' : 'Speak Answer'}
                </button>
                <div className="answer-actions">
                  <button className="btn-ghost" onClick={skipQuestion} disabled={isDemo}>
                    <Icon name="SkipForward" size={14} style={{ marginRight: '4px' }} /> Skip
                  </button>
                  <button
                    className="btn-primary"
                    onClick={submitAnswer}
                    disabled={isDemo || answer.trim().length < 3}
                  >
                    Submit Answer <Icon name="ArrowRight" size={16} style={{ marginLeft: '4px' }} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="feedback-panel">
              <div className="feedback-header">
                <h3>AI Feedback</h3>
                <div className="score-display" style={{ '--score-color': scoreColor(feedback?.score || 0) }}>
                  <div className="score-number">{feedback?.score || 0}</div>
                  <div className="score-denom">/10</div>
                </div>
              </div>
              <div className="score-bar-wrap">
                <div className="score-bar" style={{ width: `${(feedback?.score || 0) * 10}%`, background: scoreColor(feedback?.score || 0) }}></div>
              </div>
              <div className="feedback-text">
                {loading ? (
                  <div className="analyzing">
                    <div className="spinner-ring small"></div>
                    <span>AI is analyzing your answer...</span>
                  </div>
                ) : feedback?.text}
              </div>
              <div className="feedback-tags">
                {feedback?.tags?.map((tag, i) => (
                  <span key={i} className="feedback-tag">{tag}</span>
                ))}
              </div>
              <button className="btn-primary next-btn" onClick={nextQuestion} disabled={loading}>
                {currentQ >= (questions.length || totalQuestions) - 1 ? (
                  <><Icon name="BarChart3" size={16} style={{ marginRight: '6px' }} /> View Results</>
                ) : (
                  <>Next Question <Icon name="ArrowRight" size={16} style={{ marginLeft: '4px' }} /></>
                )}
              </button>
            </div>
          )}

          <div className="end-section">
            <button className="end-btn" onClick={endInterview}>End Interview Early</button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="loading-modal">
            <div className="spinner-ring"></div>
            <div>Evaluating your answer...</div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════
   RESULTS PAGE
═══════════════════════════════════════════ */
const ResultsPage = ({
  decision, interviewType, difficulty, questions, scores, avg,
  history, exportReport, setCertOpen, resetAll, interviewerPersona
}) => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const persona = INTERVIEWER_PERSONAS[interviewerPersona];
  const decisionConfig = {
    hired: { icon: 'Award', title: "Congratulations! You're Hired!", subtitle: "Outstanding performance! You aced the interview.", color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    next: { icon: 'Calendar', title: 'Moving to Next Round!', subtitle: "Strong performance! You've made it to the next stage.", color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    retry: { icon: 'TrendingUp', title: 'Keep Practicing!', subtitle: "Don't give up. Practice makes perfect!", color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  };
  const dc = decisionConfig[decision];

  const questionData = questions.map((q, i) => ({
    q, score: scores[i] || 0
  }));

  return (
    <div className={`results-page ${visible ? 'visible' : ''}`}>
      <div className="results-container">

        <div className="decision-card" style={{ borderColor: dc.color, background: dc.bg }}>
          <Icon name={dc.icon} size={48} color={dc.color} />
          <div>
            <h2 style={{ color: dc.color }}>{dc.title}</h2>
            <p>{dc.subtitle}</p>
          </div>
        </div>

        <div className="results-overview">
          <div className="overall-score-card">
            <div className="score-ring-wrap">
              <svg viewBox="0 0 120 120" className="score-svg">
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="10" />
                <circle cx="60" cy="60" r="50" fill="none"
                  stroke={dc.color} strokeWidth="10"
                  strokeDasharray={`${avg * 3.14} 314`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                  style={{ transition: 'stroke-dasharray 1.5s ease' }}
                />
              </svg>
              <div className="score-center">
                <div className="score-pct">{avg}%</div>
                <div className="score-lbl">Overall</div>
              </div>
            </div>
            <div className="score-breakdown">
              <div className="sb-item"><span>Category</span><strong>{interviewType}</strong></div>
              <div className="sb-item"><span>Difficulty</span><strong>{capitalize(difficulty)}</strong></div>
              <div className="sb-item"><span>Interviewer</span><strong>{persona?.name}</strong></div>
              <div className="sb-item"><span>Questions</span><strong>{questions.length}</strong></div>
            </div>
          </div>

          <div className="q-review-card">
            <h3>Question-by-Question Review</h3>
            <div className="q-review-list">
              {questionData.map((item, i) => (
                <div className="q-review-item" key={i}>
                  <div className="qr-left">
                    <div className="qr-num">Q{i + 1}</div>
                    <div className="qr-text">{item.q.slice(0, 55)}{item.q.length > 55 ? '...' : ''}</div>
                  </div>
                  <div className="qr-score-wrap">
                    <div className="qr-bar">
                      <div className="qr-fill" style={{ width: `${item.score * 10}%`, background: scoreColor(item.score) }}></div>
                    </div>
                    <div className="qr-score" style={{ color: scoreColor(item.score) }}>{item.score}/10</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="results-actions">
          <button className="action-btn cert-btn" onClick={() => setCertOpen(true)}>
            <Icon name="Award" size={18} style={{ marginRight: '6px' }} /> View Certificate
          </button>
          <button className="action-btn export-btn" onClick={exportReport}>
            <Icon name="Download" size={18} style={{ marginRight: '6px' }} /> Download Report
          </button>
          <button className="action-btn retry-btn" onClick={resetAll}>
            <Icon name="Rocket" size={18} style={{ marginRight: '6px' }} /> New Interview
          </button>
        </div>

        {history.length > 0 && (
          <div className="history-section">
            <h3><Icon name="Calendar" size={18} style={{ marginRight: '6px' }} /> Recent Sessions</h3>
            <div className="history-list">
              {[...history].reverse().slice(0, 5).map((h, i) => (
                <div className="history-item" key={i}>
                  <div className="hi-type">
                    <img src={CATEGORY_ICONS[h.type]?.image} alt="" style={{ width: '16px', height: '16px', borderRadius: '4px', marginRight: '4px' }} />
                    {h.type}
                  </div>
                  <div className="hi-diff">{capitalize(h.difficulty)}</div>
                  <div className="hi-score" style={{ color: scoreColor(h.score / 10) }}>{h.score}%</div>
                  <div className="hi-date">{new Date(h.date).toLocaleDateString('en-PK')}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   USER LIST PAGE
═══════════════════════════════════════════ */
const UserListPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error('Failed to fetch users. Please try again.');
      setUsers(await res.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filtered = users
    .filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.company?.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'username') return a.username.localeCompare(b.username);
      if (sortBy === 'company') return (a.company?.name || '').localeCompare(b.company?.name || '');
      return 0;
    });

  if (loading) return <Loading text="Loading community members..." />;

  if (error) return (
    <div className="error-page">
      <Icon name="AlertCircle" size={48} color="#ef4444" />
      <h2>Something went wrong</h2>
      <p>{error}</p>
      <button className="btn-primary" onClick={fetchUsers}>Try Again</button>
    </div>
  );

  return (
    <div className="users-page">
      <div className="page-header">
        <h1><Icon name="Users" size={28} style={{ marginRight: '10px' }} /> Community Members</h1>
        <p>Explore profiles from our global community. Click any member to view details.</p>
      </div>

      <div className="users-controls">
        <div className="search-wrap">
          <Icon name="Search" size={16} />
          <input
            type="text"
            placeholder="Search by name, username, email, or company..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}><Icon name="X" size={14} /></button>
          )}
        </div>
        <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="name">Sort: Name</option>
          <option value="username">Sort: Username</option>
          <option value="company">Sort: Company</option>
        </select>
      </div>

      <div className="results-meta">
        Showing <strong>{filtered.length}</strong> of <strong>{users.length}</strong> members
        {search && ` matching "${search}"`}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Icon name="Search" size={48} color="#94a3b8" />
          <h3>No results found</h3>
          <p>No members match "{search}". Try a different search term.</p>
          <button className="btn-ghost" onClick={() => setSearch('')}>Clear Search</button>
        </div>
      ) : (
        <div className="users-grid">
          {filtered.map(user => (
            <div className="user-card" key={user.id} onClick={() => navigate(`/users/${user.id}`)}>
              <div className="user-card-avatar" style={{ background: `hsl(${user.id * 37}, 70%, 45%)` }}>
                {getInitials(user.name)}
              </div>
              <div className="user-card-info">
                <div className="user-card-name">{user.name}</div>
                <div className="user-card-username">@{user.username}</div>
                <div className="user-card-detail"><Icon name="Mail" size={12} /> {user.email}</div>
                <div className="user-card-detail"><Icon name="Building2" size={12} /> {user.company?.name}</div>
                <div className="user-card-detail"><Icon name="Globe" size={12} /> {user.website}</div>
              </div>
              <Icon name="ChevronRight" size={20} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════
   USER DETAILS PAGE
═══════════════════════════════════════════ */
const UserDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('info');

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [uRes, pRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/users/${id}`),
          fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`),
        ]);
        if (!uRes.ok) throw new Error('User not found');
        setUser(await uRes.json());
        setPosts(await pRes.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [id]);

  if (loading) return <Loading text="Loading profile..." />;

  if (error) return (
    <div className="error-page">
      <Icon name="AlertCircle" size={48} color="#ef4444" />
      <h2>{error}</h2>
      <button className="btn-primary" onClick={() => navigate('/users')}>
        <Icon name="ArrowLeft" size={16} style={{ marginRight: '6px' }} /> Back to Community
      </button>
    </div>
  );

  return (
    <div className="user-detail-page">
      <button className="back-link" onClick={() => navigate('/users')}>
        <Icon name="ArrowLeft" size={16} style={{ marginRight: '6px' }} /> Back to Community
      </button>

      <div className="user-detail-hero" style={{ background: `hsl(${user.id * 37}, 70%, 35%)` }}>
        <div className="udh-avatar">{getInitials(user.name)}</div>
        <div className="udh-info">
          <h1>{user.name}</h1>
          <p>@{user.username} · {user.company?.name}</p>
        </div>
      </div>

      <div className="ud-tabs">
        <button className={`ud-tab ${tab === 'info' ? 'active' : ''}`} onClick={() => setTab('info')}>
          <Icon name="User" size={16} style={{ marginRight: '6px' }} /> Profile Info
        </button>
        <button className={`ud-tab ${tab === 'posts' ? 'active' : ''}`} onClick={() => setTab('posts')}>
          <Icon name="FileText" size={16} style={{ marginRight: '6px' }} /> Posts ({posts.length})
        </button>
      </div>

      {tab === 'info' && (
        <div className="ud-info-grid">
          {[
            { icon: 'Mail', label: 'Email', value: user.email },
            { icon: 'Phone', label: 'Phone', value: user.phone },
            { icon: 'Globe', label: 'Website', value: user.website },
            { icon: 'Building2', label: 'Company', value: user.company?.name },
            { icon: 'Briefcase', label: 'Catchphrase', value: `"${user.company?.catchPhrase}"` },
            { icon: 'Target', label: 'Business', value: user.company?.bs },
            { icon: 'MapPin', label: 'Address', value: `${user.address?.street}, ${user.address?.suite}, ${user.address?.city} ${user.address?.zipcode}` },
          ].map((item, i) => (
            <div className="ud-info-item" key={i}>
              <Icon name={item.icon} size={20} color="#6366f1" />
              <div>
                <div className="udi-label">{item.label}</div>
                <div className="udi-value">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'posts' && (
        <div className="posts-grid">
          {posts.map(post => (
            <div className="post-card" key={post.id}>
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════
   CERTIFICATE MODAL
═══════════════════════════════════════════ */
const CertificateModal = ({ onClose, interviewType, difficulty, avg, persona }) => {
  const today = new Date().toLocaleDateString('en-PK', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cert-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}><Icon name="X" size={18} /></button>
        <div className="certificate">
          <div className="cert-border"></div>
          <div className="cert-header">
            <div className="cert-logo">
              <Icon name="Award" size={24} style={{ marginRight: '8px' }} />
              InterviewAI PK
            </div>
            <div className="cert-title">Certificate of Achievement</div>
          </div>
          <div className="cert-body">
            <p className="cert-presented">This certifies that the candidate successfully completed</p>
            <div className="cert-role">{interviewType} — {capitalize(difficulty)} Level</div>
            <p className="cert-description">
              with an overall score of <strong>{avg}%</strong>, demonstrating excellent knowledge
              and communication skills in a simulated interview conducted by <strong>{persona?.name}</strong>.
            </p>
          </div>
          <div className="cert-footer">
            <div className="cert-score">
              <div className="cs-num">{avg}%</div>
              <div className="cs-lbl">Final Score</div>
            </div>
            <div className="cert-date">{today}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   TOAST
═══════════════════════════════════════════ */
const Toast = ({ msg, color, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="toast" style={{ borderLeftColor: color }}>
      <span>{msg}</span>
      <button onClick={onClose}><Icon name="X" size={14} /></button>
    </div>
  );
};

/* ═══════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════ */
const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div className="footer-brand">
        <div className="footer-logo">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=30&h=30&fit=crop" 
            alt="InterviewAI PK" 
            style={{ width: '24px', height: '24px', borderRadius: '6px', marginRight: '8px' }}
          />
          InterviewAI PK
        </div>
        <p>Pakistan's leading AI-powered interview preparation platform. Practice smarter, succeed faster.</p>
      </div>
      <div className="footer-links-col">
        <div className="footer-col-title">Practice</div>
        <Link to="/setup">Start Interview</Link>
        <Link to="/tips">Interview Tips</Link>
        <Link to="/users">Community</Link>
      </div>
      <div className="footer-links-col">
        <div className="footer-col-title">Industries</div>
        <Link to="/setup">Banking</Link>
        <Link to="/setup">Telecom</Link>
        <Link to="/setup">Textile & IT</Link>
      </div>
    </div>
    <div className="footer-bottom">
      <p>&copy; {new Date().getFullYear()} InterviewAI PK. All rights reserved.</p>
      <p>Built for Pakistan</p>
    </div>
  </footer>
);

/* ═══════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════ */
const App = () => {
  const [interviewCategory, setInterviewCategory] = useState('Industry');
  const [interviewType, setInterviewType] = useState('Banking');
  const [difficulty, setDifficulty] = useState('easy');
  const [interviewerPersona, setInterviewerPersona] = useState('professional');

  const [currentQ, setCurrentQ] = useState(0);
  const [questions, setQuestions] = useState([]);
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
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('ai-coach-theme') || 'dark'; } catch { return 'dark'; }
  });
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('interview-history')) || []; } catch { return []; }
  });
  const [streak, setStreak] = useState(() => {
    try { return JSON.parse(localStorage.getItem('interview-streak')) || { count: 0, lastDate: null }; } catch { return { count: 0, lastDate: null }; }
  });

  const timerRef = useRef(null);
  const speechRef = useRef(null);
  const demoRef = useRef(null);
  const totalQuestions = 5;
  const currentPersona = INTERVIEWER_PERSONAS[interviewerPersona];
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('ai-coach-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  const addToast = (msg, color = '#6366f1') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, color }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4500);
  };

  const updateAvatar = (status, dotType = 'ready') => {
    setAvatarStatus(status);
    setStatusDotType(dotType);
  };

  const speak = useCallback((text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = currentPersona.voice.rate;
    u.pitch = currentPersona.voice.pitch;
    u.onstart = () => { setAvatarSpeaking(true); updateAvatar('Speaking...', 'speaking'); };
    u.onend = () => { setAvatarSpeaking(false); updateAvatar('Listening...', 'listening'); };
    window.speechSynthesis.speak(u);
  }, [currentPersona]);

  const stopTimer = useCallback(() => clearInterval(timerRef.current), []);

  const startTimer = useCallback(() => {
    stopTimer();
    const t = { easy: 120, medium: 180, hard: 240 }[difficulty] || 120;
    setTimeLeft(t);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timerRef.current); return 0; }
        return prev - 1;
      });
    }, 1000);
  }, [difficulty, stopTimer]);

  const stopDemo = useCallback(() => {
    if (demoRef.current) { clearTimeout(demoRef.current); demoRef.current = null; }
    setIsDemo(false);
  }, []);

  const stopVoiceInput = useCallback(() => {
    if (speechRef.current) { speechRef.current.stop(); speechRef.current = null; }
    setIsListening(false);
    updateAvatar('Ready');
  }, []);

  const startVoiceInput = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { addToast('Voice input not supported in this browser. Try Chrome.', '#ef4444'); return; }
    stopVoiceInput();
    const rec = new SR();
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = true;
    let finalText = '';
    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript + ' ';
        else interim = e.results[i][0].transcript;
      }
      setAnswer(finalText + interim);
    };
    rec.onerror = () => stopVoiceInput();
    rec.onend = () => setIsListening(false);
    speechRef.current = rec;
    rec.start();
    setIsListening(true);
    updateAvatar('Listening...', 'listening');
    addToast('Microphone active — speak your answer', '#10b981');
  }, [stopVoiceInput]);

  const getAvgScore = useCallback(() => {
    if (!scores.length) return 0;
    return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10);
  }, [scores]);

  const startInterview = useCallback(() => {
    stopTimer(); stopDemo();
    const pool = QUESTION_BANK[interviewType]?.[difficulty] || QUESTION_BANK.Banking.easy;
    const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, totalQuestions);
    setQuestions(selected);
    setCurrentQ(0); setAnswers([]); setScores([]); setFeedbacks([]);
    setFeedback(null); setShowFeedback(false); setAnswer(''); setIsDemo(false);

    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    setStreak(prev => {
      const s = prev.lastDate === today ? prev
        : prev.lastDate === yesterday ? { count: prev.count + 1, lastDate: today }
        : { count: 1, lastDate: today };
      localStorage.setItem('interview-streak', JSON.stringify(s));
      return s;
    });

    navigate('/interview');
    setTimeout(() => {
      startTimer();
      speak(`Welcome. I'm ${currentPersona.name}. Let's begin your ${interviewType} interview.`);
      setTimeout(() => speak(selected[0]), 3500);
    }, 600);
  }, [interviewType, difficulty, startTimer, speak, stopDemo, navigate, currentPersona, totalQuestions]);

  const submitAnswer = useCallback(async () => {
    if (isListening) stopVoiceInput();
    stopTimer();
    setShowFeedback(true);
    setLoading(true);
    updateAvatar('Evaluating...', 'thinking');

    await new Promise(r => setTimeout(r, 1200));

    const ans = answer.trim() || '[No answer provided]';
    const rawFb = FALLBACK_FEEDBACK[Math.floor(Math.random() * FALLBACK_FEEDBACK.length)];
    const lengthBonus = ans.length > 200 ? 1 : ans.length > 80 ? 0 : -1;
    const adjustedScore = Math.max(1, Math.min(10, rawFb.score + lengthBonus));
    const fb = { ...rawFb, score: adjustedScore };

    setFeedback(fb);
    setAnswers(prev => [...prev, ans]);
    setScores(prev => [...prev, fb.score]);
    setFeedbacks(prev => [...prev, fb]);
    setLoading(false);
    updateAvatar('Reviewed');
    speak(fb.text);
  }, [isListening, stopVoiceInput, stopTimer, answer, speak]);

  const nextQuestion = useCallback(() => {
    stopTimer();
    if (currentQ >= questions.length - 1) {
      const avgScore = Math.round((scores.reduce((a, b) => a + b, 0) / Math.max(scores.length, 1)) * 10);
      const entry = {
        date: new Date().toISOString(),
        type: interviewType,
        difficulty,
        score: avgScore,
        questions: scores.length,
        persona: interviewerPersona,
      };
      const updated = [...history, entry].slice(-20);
      setHistory(updated);
      localStorage.setItem('interview-history', JSON.stringify(updated));
      navigate('/results');
    } else {
      const nxt = currentQ + 1;
      setCurrentQ(nxt);
      setAnswer(''); setFeedback(null); setShowFeedback(false);
      setTimeout(() => { startTimer(); speak(questions[nxt]); }, 400);
    }
  }, [currentQ, questions, stopTimer, startTimer, speak, scores, history, interviewType, difficulty, interviewerPersona, navigate]);

  const skipQuestion = useCallback(() => {
    setAnswers(prev => [...prev, '[Skipped]']);
    setScores(prev => [...prev, 0]);
    setFeedbacks(prev => [...prev, { score: 0, text: 'Question skipped.', tags: ['Skipped'] }]);
    const nxt = currentQ + 1;
    if (nxt >= questions.length) {
      navigate('/results');
    } else {
      stopTimer();
      setCurrentQ(nxt); setAnswer(''); setFeedback(null); setShowFeedback(false);
      setTimeout(() => { startTimer(); speak(questions[nxt]); }, 300);
    }
  }, [currentQ, questions, stopTimer, startTimer, speak, navigate]);

  const endInterview = useCallback(() => {
    stopTimer(); stopDemo();
    if (isListening) stopVoiceInput();
    window.speechSynthesis?.cancel();
    navigate('/results');
  }, [stopTimer, stopDemo, isListening, stopVoiceInput, navigate]);

  const watchDemo = useCallback(() => {
    stopDemo();
    setIsDemo(true);
    const pool = QUESTION_BANK.Banking.easy;
    const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
    setQuestions(selected);
    setCurrentQ(0);
    setAnswers([]);
    setScores([]);
    setFeedbacks([]);
    setFeedback(null);
    setShowFeedback(false);
    setAnswer('');
    setInterviewType('Banking');
    setDifficulty('easy');

    navigate('/interview');

    let step = 0;
    const run = () => {
      if (step >= selected.length) {
        setIsDemo(false);
        const demoScores = [8, 7, 9, 6, 8];
        const demoAnswers = selected.map(() => '[Demo Answer]');
        const demoFeedbacks = demoScores.map(s => ({
          ...FALLBACK_FEEDBACK.find(f => f.score === s) || FALLBACK_FEEDBACK[0],
          score: s
        }));
        setAnswers(demoAnswers);
        setScores(demoScores);
        setFeedbacks(demoFeedbacks);
        navigate('/results');
        return;
      }
      setCurrentQ(step);
      step++;
      demoRef.current = setTimeout(run, 2000);
    };
    demoRef.current = setTimeout(run, 800);
  }, [stopDemo, navigate]);

  const exportReport = useCallback(() => {
    const avg = getAvgScore();
    const lines = [
      '══════════════════════════════════════',
      '   AI INTERVIEW REPORT — InterviewAI PK',
      '══════════════════════════════════════',
      `Date:         ${new Date().toLocaleDateString('en-PK')}`,
      `Category:     ${interviewType}`,
      `Difficulty:   ${capitalize(difficulty)}`,
      `Interviewer:  ${currentPersona.name}`,
      `Overall Score: ${avg}%`,
      '',
      '── Question Results ──',
      ...questions.map((q, i) => `Q${i+1} [${scores[i]||0}/10]: ${q.slice(0, 70)}...`),
      '',
      '── Feedback Summary ──',
      ...feedbacks.map((fb, i) => `Q${i+1}: ${fb?.text || 'N/A'}`),
      '',
      '══════════════════════════════════════',
      '  Generated by InterviewAI PK',
      '══════════════════════════════════════',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interview-report-${interviewType}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Report downloaded!', '#10b981');
  }, [getAvgScore, interviewType, difficulty, currentPersona, scores, questions, feedbacks]);

  const resetAll = useCallback(() => {
    stopTimer(); stopDemo();
    if (isListening) stopVoiceInput();
    window.speechSynthesis?.cancel();
    setCurrentQ(0); setQuestions([]); setAnswers([]); setScores([]); setFeedbacks([]);
    setFeedback(null); setShowFeedback(false); setAnswer('');
    navigate('/');
  }, [stopTimer, stopDemo, isListening, stopVoiceInput, navigate]);

  const avg = getAvgScore();
  const decision = avg >= 75 ? 'hired' : avg >= 50 ? 'next' : 'retry';

  const hideFooter = location.pathname === '/interview';

  return (
    <div className="app" data-theme={theme}>
      <ThreeBackground />

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="main-content">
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
              currentPersona={currentPersona} interviewType={interviewType} difficulty={difficulty}
              currentQ={currentQ} questions={questions} totalQuestions={totalQuestions}
              timeLeft={timeLeft} avatarSpeaking={avatarSpeaking} avatarStatus={avatarStatus}
              statusDotType={statusDotType} isDemo={isDemo}
              isListening={isListening} answer={answer} setAnswer={setAnswer}
              showFeedback={showFeedback} feedback={feedback} loading={loading}
              stopVoiceInput={stopVoiceInput} startVoiceInput={startVoiceInput}
              skipQuestion={skipQuestion} submitAnswer={submitAnswer}
              nextQuestion={nextQuestion} endInterview={endInterview}
            />
          } />
          <Route path="/results" element={
            <ResultsPage
              decision={decision} interviewType={interviewType} difficulty={difficulty}
              questions={questions} scores={scores} avg={avg} history={history}
              exportReport={exportReport} setCertOpen={setCertOpen} resetAll={resetAll}
              interviewerPersona={interviewerPersona}
            />
          } />
          <Route path="/users" element={<UserListPage />} />
          <Route path="/users/:id" element={<UserDetailsPage />} />
        </Routes>
      </main>

      {!hideFooter && <Footer />}

      {certOpen && (
        <CertificateModal
          onClose={() => setCertOpen(false)}
          interviewType={interviewType}
          difficulty={difficulty}
          avg={avg}
          persona={currentPersona}
        />
      )}

      <div className="toast-stack">
        {toasts.map(t => (
          <Toast key={t.id} msg={t.msg} color={t.color} onClose={() => setToasts(prev => prev.filter(x => x.id !== t.id))} />
        ))}
      </div>
    </div>
  );
};

export default App;