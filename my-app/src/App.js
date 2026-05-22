/* eslint-disable */
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { 
  Search, Calendar, TrendingUp, User, Building2, Folder, 
  Timer, CheckCircle, XCircle, AlertCircle, Download,
  ArrowLeft, ArrowRight, X, Sun, Moon, Mic, MicOff,
  Play, SkipForward, Award, Star, Zap, BookOpen, Users as UsersIcon,
  Target, Rocket, Briefcase, GraduationCap, Calculator, Crown,
  Code, Smartphone, Shirt, Building, Phone, Mail, MapPin,
  Globe, Clock, Check, ChevronRight, BarChart3, FileText, Heart, MessageCircle, Share2
} from 'lucide-react';
import './App.css';
import ThreeBackground from './ThreeBackground';

// ============================================
// CONSTANTS & DATA
// ============================================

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
      "How does the Roshan Digital Account work?",
      "Why is SME financing important for Pakistan's economic growth?",
      "How does inflation impact the banking sector in Pakistan?",
    ],
    hard: [
      "How would you design a digital banking strategy for rural Pakistan?",
      "How would you handle Non-Performing Loans in a Pakistani bank?",
      "What strategies would you propose to improve financial inclusion?",
      "What has been the impact of CPEC on Pakistan's banking sector?",
      "How would you implement a risk management framework?",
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
      "How can telecom companies expand services to northern areas?",
      "What is the impact of spectrum auctions on Pakistan's telecom sector?",
      "How does the telecom sector contribute to Pakistan's GDP?",
      "What is the role of the Universal Service Fund?",
      "What are challenges of providing mobile broadband in rural areas?",
    ],
    hard: [
      "Develop a 5G rollout strategy for Pakistan considering infrastructure challenges.",
      "How does the energy crisis impact telecom operations in Pakistan?",
      "How would you lead a digital transformation initiative?",
      "What steps would you take to bridge the digital divide in Pakistan?",
      "How would you implement a cybersecurity framework?",
    ],
  },
  Textile: {
    easy: [
      "Why is the textile industry important to Pakistan's economy?",
      "What are the major textile manufacturing hubs in Pakistan?",
      "Describe the supply chain from cotton to finished garment.",
      "What is the role of APTMA in Pakistan's textile sector?",
      "How much does the textile industry contribute to exports?",
    ],
    medium: [
      "What challenges does Pakistan's textile industry face in global markets?",
      "How has GSP Plus benefited Pakistan's textile exports?",
      "How has the energy crisis affected the textile sector?",
      "What sustainable practices can Pakistani textile companies adopt?",
      "How does Pakistan compare to Bangladesh and India in textile exports?",
    ],
    hard: [
      "How would you develop a strategy to achieve textile export target of $50 billion?",
      "How can Industry 4.0 be implemented in Pakistan's textile sector?",
      "What solutions would you propose to address Pakistan's cotton shortage?",
      "How would you set up a vertically integrated textile operation?",
      "How can Pakistan compete with China in the global textile market?",
    ],
  },
  IT: {
    easy: [
      "Describe the growth of Pakistan's IT industry in recent years.",
      "Name major IT companies operating in Pakistan.",
      "Difference between frontend and backend development?",
      "What is PSEB and what role does it play?",
      "How has freelancing impacted Pakistan's IT sector?",
    ],
    medium: [
      "What challenges do Pakistani IT companies face in international markets?",
      "Why is Agile methodology important for software development?",
      "How can Pakistan attract venture capital for tech startups?",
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
};

const INTERVIEWER_PERSONAS = {
  professional: {
    name: 'Professional HR',
    icon: Briefcase,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    description: 'Experienced corporate interviewer',
    voice: { rate: 0.9, pitch: 1.0 },
    style: 'Formal',
    color: '#6366f1',
  },
  friendly: {
    name: 'Friendly HR',
    icon: UsersIcon,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
    description: 'Warm and supportive approach',
    voice: { rate: 1.0, pitch: 1.3 },
    style: 'Warm',
    color: '#10b981',
  },
  senior: {
    name: 'Senior Manager',
    icon: Award,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    description: 'Industry veteran, very thorough',
    voice: { rate: 0.85, pitch: 0.8 },
    style: 'Thorough',
    color: '#f59e0b',
  },
  executive: {
    name: 'CEO Director',
    icon: Crown,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
    description: 'C-suite executive perspective',
    voice: { rate: 0.95, pitch: 1.1 },
    style: 'Strategic',
    color: '#ef4444',
  },
  startup: {
    name: 'Startup Founder',
    icon: Rocket,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop',
    description: 'Fast-paced, energetic and creative',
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
  Banking: { icon: Building, color: '#3b82f6', image: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=60&h=60&fit=crop' },
  Telecom: { icon: Smartphone, color: '#10b981', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=60&h=60&fit=crop' },
  Textile: { icon: Shirt, color: '#f59e0b', image: 'https://images.unsplash.com/photo-1558304970-abd589baebe5?w=60&h=60&fit=crop' },
  IT: { icon: Code, color: '#8b5cf6', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=60&h=60&fit=crop' },
  Intern: { icon: GraduationCap, color: '#ec4899', image: 'https://images.unsplash.com/photo-1523050854058-8df90910b683?w=60&h=60&fit=crop' },
  Accountant: { icon: Calculator, color: '#06b6d4', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=60&h=60&fit=crop' },
  Manager: { icon: Crown, color: '#ef4444', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=60&h=60&fit=crop' },
};

const FALLBACK_FEEDBACK = [
  { score: 8, text: "Strong answer with good contextual awareness. You demonstrated solid knowledge and communicated your points clearly.", tags: ['Strong', 'Clear', 'Contextual'] },
  { score: 7, text: "Good response overall. You covered the main points well. To score higher, try adding specific data points or real-world examples.", tags: ['Good', 'Relevant', 'Add Examples'] },
  { score: 9, text: "Excellent answer! You showed deep knowledge and strong command of the subject. Your insights were particularly impressive.", tags: ['Excellent', 'Deep Knowledge', 'Insightful'] },
  { score: 6, text: "Decent attempt, but the answer lacked depth. Consider elaborating on your key points and backing them up with specific examples.", tags: ['Decent', 'Needs Depth', 'Improve'] },
  { score: 10, text: "Perfect answer! You demonstrated exceptional expertise and gave a comprehensive, structured response. This is exactly what interviewers want to hear.", tags: ['Perfect', 'Expert', 'Hire Now'] },
  { score: 5, text: "The answer was too brief and missed some key points. Try to structure your response using the STAR method and cover more ground.", tags: ['Brief', 'Structure More', 'Practice'] },
];

const TIPS = [
  "Use the STAR method: Situation, Task, Action, Result.",
  "Research the company before your interview.",
  "Prepare 3 questions to ask the interviewer.",
  "Practice out loud - not just in your head.",
  "Arrive 10 minutes early or join 5 minutes early online.",
  "Dress one level above the company dress code.",
  "Make eye contact and maintain open body language.",
  "Pause and think before answering - it's okay to take a moment.",
];

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const scoreColor = (s) => (s >= 8 ? '#10b981' : s >= 6 ? '#f59e0b' : '#ef4444');
const formatTime = (t) => `${Math.floor(t / 60).toString().padStart(2, '0')}:${(t % 60).toString().padStart(2, '0')}`;
const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

// ============================================
// HELPER FUNCTIONS FOR REAL IMAGES
// ============================================
const getRealUserImage = (userId, name) => {
  const images = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
  ];
  return images[(userId * 7) % images.length];
};

const getPostImage = (postId) => {
  return `https://picsum.photos/id/${(postId * 13) % 100 + 1}/800/500`;
};

const getRandomReplies = (commentId) => {
  const replies = [
    { name: 'Ahmed Raza', text: 'Great point! I completely agree with this perspective.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=50&h=50&fit=crop' },
    { name: 'Sana Khan', text: 'This is very helpful information. Thanks for sharing!', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop' },
    { name: 'Bilal Ahmed', text: 'I have a similar experience. Would love to discuss more.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop' },
    { name: 'Fatima Ali', text: 'Well explained! This cleared many of my doubts.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop' },
  ];
  return replies.slice(0, (commentId * 2) % 3 + 1);
};

// ============================================
// COMPLETE INTERVIEW REPORT COMPONENT
// ============================================

const CompleteReportModal = ({ 
  interviewData, onClose, questions, answers, scores, feedbacks, 
  timeSpent, interviewType, difficulty, interviewerPersona 
}) => {
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(0);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const avgScore = scores.length ? Math.round(scores.reduce((a,b) => a + b, 0) / scores.length * 10) : 0;
  const totalTimeSpent = timeSpent || (120 * questions.length);

  const generateFullReport = () => {
    let content = 'INTERVIEWAI PK - COMPLETE INTERVIEW REPORT\n';
    content += '='.repeat(50) + '\n\n';
    content += `Date: ${new Date().toLocaleString('en-PK')}\n`;
    content += `Interview Type: ${interviewType}\n`;
    content += `Difficulty: ${capitalize(difficulty)}\n`;
    content += `Interviewer: ${INTERVIEWER_PERSONAS[interviewerPersona]?.name}\n`;
    content += `Time Spent: ${formatTime(totalTimeSpent)}\n`;
    content += `Overall Score: ${avgScore}%\n`;
    content += `Questions Attempted: ${answers.filter(a => a !== '[Skipped]').length}/${questions.length}\n`;
    content += '\n' + '='.repeat(50) + '\n';
    content += 'DETAILED QUESTION & ANSWER BREAKDOWN\n';
    content += '='.repeat(50) + '\n\n';
    
    questions.forEach((q, i) => {
      content += `QUESTION ${i+1}: ${q}\n`;
      content += `Score: ${scores[i] || 0}/10\n`;
      content += `Your Answer: ${answers[i] || 'No answer provided'}\n`;
      if (feedbacks[i]) {
        content += `AI Feedback: ${feedbacks[i].text}\n`;
        content += `Improvement Tags: ${feedbacks[i].tags?.join(', ') || 'N/A'}\n`;
      }
      content += '\n' + '-'.repeat(40) + '\n\n';
    });
    
    content += '='.repeat(50) + '\n';
    content += 'Generated by InterviewAI PK - Pakistan\'s Leading AI Interview Platform\n';
    return content;
  };

  const downloadFullReport = () => {
    const blob = new Blob([generateFullReport()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interviewai-report-${interviewType}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="report-modal-overlay" onClick={onClose}>
      <div className="report-modal" onClick={e => e.stopPropagation()}>
        <button className="report-close-btn" onClick={onClose}>✕</button>
        
        <div className="report-header">
          <Award size={32} color="#6366f1" />
          <h1>Complete Interview Report</h1>
          <p>Generated on {new Date().toLocaleString('en-PK')}</p>
        </div>

        <div className="report-summary-grid">
          <div className="report-summary-card"><span>Interview Type</span><strong>{interviewType}</strong></div>
          <div className="report-summary-card"><span>Difficulty</span><strong>{capitalize(difficulty)}</strong></div>
          <div className="report-summary-card"><span>Interviewer</span><strong>{INTERVIEWER_PERSONAS[interviewerPersona]?.name}</strong></div>
          <div className="report-summary-card"><span>Time Spent</span><strong>{formatTime(totalTimeSpent)}</strong></div>
          <div className="report-summary-card"><span>Overall Score</span><strong style={{color: scoreColor(avgScore/10)}}>{avgScore}%</strong></div>
          <div className="report-summary-card"><span>Questions</span><strong>{answers.filter(a => a !== '[Skipped]').length}/{questions.length}</strong></div>
        </div>

        <div className="report-questions-section">
          <h2>Question & Answer Breakdown</h2>
          {questions.map((q, idx) => (
            <div className="report-question-block" key={idx}>
              <div className="report-q-header">
                <span className="report-q-num">Question {idx + 1}</span>
                <span className="report-q-score" style={{color: scoreColor(scores[idx] || 0)}}>
                  Score: {scores[idx] || 0}/10
                </span>
              </div>
              <div className="report-q-text">{q}</div>
              <div className="report-answer-box">
                <div className="report-label">Your Answer:</div>
                <div className="report-answer-content">{answers[idx] || 'No answer provided'}</div>
              </div>
              {feedbacks[idx] && (
                <div className="report-feedback-box">
                  <div className="report-label">AI Feedback:</div>
                  <div className="report-feedback-content">{feedbacks[idx].text}</div>
                  <div className="report-tags">
                    {feedbacks[idx].tags?.map((tag, i) => <span key={i} className="report-tag">{tag}</span>)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="report-review-section">
          <h2>Share Your Experience</h2>
          {!reviewSubmitted ? (
            <>
              <div className="review-rating">
                <span>Rate this interview:</span>
                <div className="rating-stars">
                  {[1,2,3,4,5].map(star => (
                    <button key={star} className={`star-btn ${rating >= star ? 'active' : ''}`} onClick={() => setRating(star)}>★</button>
                  ))}
                </div>
              </div>
              <textarea className="review-textarea-report" placeholder="Write your review..." value={reviewText} onChange={e => setReviewText(e.target.value)} rows="3"/>
              <button className="submit-review-btn" onClick={() => { if(reviewText.trim() && rating > 0) setReviewSubmitted(true); }}>
                Submit Review
              </button>
            </>
          ) : (
            <div className="review-thankyou">
              <div className="thankyou-icon">✓</div>
              <h3>Thank You for Your Feedback</h3>
              <p>Your review helps us improve InterviewAI PK</p>
            </div>
          )}
        </div>

        <div className="report-actions">
          <button className="download-full-btn" onClick={downloadFullReport}><Download size={16}/> Download Full Report</button>
          <button className="close-report-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// ENHANCED USER DETAILS PAGE WITH POSTS & COMMENTS
// ============================================

const EnhancedUserDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('posts');
  const [newComment, setNewComment] = useState('');
  const [commentingPost, setCommentingPost] = useState(null);
  const [likedPosts, setLikedPosts] = useState({});
  const [showReplies, setShowReplies] = useState({});

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        const userRes = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!userRes.ok) throw new Error('User not found');
        const userData = await userRes.json();
        setUser(userData);
        
        const postsRes = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);
        const postsData = await postsRes.json();
        setPosts(postsData);
        
        const commentsData = {};
        for (const post of postsData) {
          const commentsRes = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`);
          commentsData[post.id] = await commentsRes.json();
        }
        setComments(commentsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [id]);

  const addComment = (postId) => {
    if (!newComment.trim()) return;
    const newCommentObj = {
      id: Date.now(),
      postId: postId,
      name: 'You',
      email: 'user@interviewai.pk',
      body: newComment,
      isLocal: true
    };
    setComments(prev => ({
      ...prev,
      [postId]: [newCommentObj, ...(prev[postId] || [])]
    }));
    setNewComment('');
    setCommentingPost(null);
  };

  const toggleLike = (postId) => {
    setLikedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  if (loading) return <Loading text="Loading profile..." />;
  if (error) return <div className="error-page"><h2>{error}</h2><button className="btn-primary" onClick={() => navigate('/users')}>Back</button></div>;

  return (
    <div className="enhanced-user-page">
      <button className="back-link" onClick={() => navigate('/users')}>
        <ArrowLeft size={16} /> Back to Community
      </button>

      <div className="enhanced-user-hero" style={{background: 'linear-gradient(135deg, #6366f1, #8b5cf6)'}}>
        <img src={getRealUserImage(user.id, user.name)} alt={user.name} className="enhanced-user-avatar" />
        <div className="enhanced-user-info">
          <h1>{user.name}</h1>
          <p>@{user.username} • {user.company?.name}</p>
          <div className="enhanced-user-stats">
            <span><FileText size={14} /> {posts.length} Posts</span>
            <span><MessageCircle size={14} /> {Object.values(comments).flat().length} Comments</span>
            <span><Heart size={14} /> {Math.floor(Math.random() * 500) + 100} Likes</span>
          </div>
        </div>
      </div>

      <div className="enhanced-user-tabs">
        <button className={`enhanced-tab ${tab === 'posts' ? 'active' : ''}`} onClick={() => setTab('posts')}>
          <FileText size={16} /> Posts
        </button>
        <button className={`enhanced-tab ${tab === 'info' ? 'active' : ''}`} onClick={() => setTab('info')}>
          <User size={16} /> Profile Info
        </button>
      </div>

      {tab === 'info' && (
        <div className="enhanced-info-grid">
          <div className="info-card"><Mail size={18} /><div><label>Email</label><p>{user.email}</p></div></div>
          <div className="info-card"><Phone size={18} /><div><label>Phone</label><p>{user.phone}</p></div></div>
          <div className="info-card"><Globe size={18} /><div><label>Website</label><p>{user.website}</p></div></div>
          <div className="info-card"><Building2 size={18} /><div><label>Company</label><p>{user.company?.name}</p></div></div>
          <div className="info-card"><Briefcase size={18} /><div><label>Catchphrase</label><p>{user.company?.catchPhrase}</p></div></div>
          <div className="info-card"><Target size={18} /><div><label>Business</label><p>{user.company?.bs}</p></div></div>
          <div className="info-card"><MapPin size={18} /><div><label>Address</label><p>{user.address?.street}, {user.address?.suite}, {user.address?.city}</p></div></div>
        </div>
      )}

      {tab === 'posts' && (
        <div className="enhanced-posts-grid">
          {posts.map(post => (
            <div className="enhanced-post-card" key={post.id}>
              <img src={getPostImage(post.id)} alt="Post cover" className="post-cover-image" />
              <div className="post-content">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <div className="post-actions">
                  <button className={`post-like-btn ${likedPosts[post.id] ? 'liked' : ''}`} onClick={() => toggleLike(post.id)}>
                    <Heart size={18} /> {likedPosts[post.id] ? (Math.floor(Math.random() * 50) + 50) : (Math.floor(Math.random() * 50) + 20)} Likes
                  </button>
                  <button className="post-comment-btn" onClick={() => setCommentingPost(commentingPost === post.id ? null : post.id)}>
                    <MessageCircle size={18} /> {comments[post.id]?.length || 0} Comments
                  </button>
                  <button className="post-share-btn"><Share2 size={18} /> Share</button>
                </div>
                
                {commentingPost === post.id && (
                  <div className="comment-input-area">
                    <textarea placeholder="Write a comment..." value={newComment} onChange={e => setNewComment(e.target.value)} rows="2"/>
                    <button onClick={() => addComment(post.id)}>Post Comment</button>
                  </div>
                )}
                
                <div className="comments-section">
                  {comments[post.id]?.slice(0, showReplies[post.id] ? undefined : 2).map(comment => (
                    <div className="comment-item" key={comment.id}>
                      <img src={getRealUserImage(comment.id, comment.name)} alt="" className="comment-avatar" />
                      <div className="comment-details">
                        <div className="comment-name">{comment.name}</div>
                        <div className="comment-text">{comment.body}</div>
                        <button className="reply-btn" onClick={() => alert('Reply feature coming soon')}>Reply</button>
                        {getRandomReplies(comment.id).map((reply, idx) => (
                          <div className="reply-item" key={idx}>
                            <img src={reply.avatar} alt="" className="reply-avatar" />
                            <div><strong>{reply.name}</strong><p>{reply.text}</p></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  {comments[post.id]?.length > 2 && (
                    <button className="load-more-comments" onClick={() => setShowReplies(prev => ({...prev, [post.id]: !prev[post.id]}))}>
                      {showReplies[post.id] ? 'Show less' : `View all ${comments[post.id].length} comments`}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================
// NAVBAR COMPONENT (unchanged)
// ============================================

const Navbar = ({ theme, toggleTheme }) => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { path: '/', label: 'Home', Icon: Target },
    { path: '/setup', label: 'Practice', Icon: Play },
    { path: '/tips', label: 'Tips', Icon: BookOpen },
    { path: '/users', label: 'Community', Icon: UsersIcon },
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">
          <div className="brand-logo">
            <Award size={28} color="#6366f1" />
            <span className="brand-text">InterviewAI<span className="brand-pk">PK</span></span>
          </div>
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
            <link.Icon size={18} />
            <span>{link.label}</span>
          </Link>
        ))}
      </div>
      <div className="nav-right">
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
};

// ============================================
// LOADING COMPONENT
// ============================================

const Loading = ({ text = 'Loading...' }) => (
  <div className="loading-container">
    <div className="spinner-ring"></div>
    <p>{text}</p>
  </div>
);

// ============================================
// HOME PAGE (unchanged)
// ============================================

const HomePage = ({ streak, watchDemo }) => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const tipIdx = Math.floor(Date.now() / 86400000) % TIPS.length;

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    { Icon: Target, title: 'Industry Specific Questions', desc: 'Questions tailored to Banking, Telecom, Textile, IT and key professional roles in Pakistan.', color: '#6366f1' },
    { Icon: Zap, title: 'AI Powered Feedback', desc: 'Get instant, detailed feedback on every answer with actionable improvement tips.', color: '#10b981' },
    { Icon: Mic, title: 'Voice Input', desc: 'Practice speaking your answers out loud with speech recognition technology.', color: '#f59e0b' },
    { Icon: UsersIcon, title: 'Multiple AI Personas', desc: 'Practice with Professional HR, Senior Manager, CEO, Startup Founder, and Friendly HR.', color: '#8b5cf6' },
    { Icon: BarChart3, title: 'Detailed Reports', desc: 'Download comprehensive PDF-style reports of your interview performance.', color: '#ec4899' },
    { Icon: Star, title: 'Streak Tracking', desc: 'Build daily practice habits and track your improvement over time.', color: '#ef4444' },
  ];

  return (
    <div className={`home-page ${visible ? 'visible' : ''}`}>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <Award size={16} color="#f59e0b" />
            <span>Pakistan's No 1 AI Interview Coach</span>
          </div>
          <h1 className="hero-title">
            Land Your Dream Job in<br />
            <span className="gradient-text">Pakistan's Top Industries</span>
          </h1>
          <p className="hero-subtitle">
            Practice with AI-powered mock interviews tailored to Banking, Telecom, Textile, IT and more.
            Get instant feedback, voice input, and detailed performance reports.
          </p>
          <div className="hero-actions">
            <button className="btn-primary btn-lg" onClick={() => navigate('/setup')}>
              <Rocket size={18} />
              Start Free Interview
            </button>
            <button className="btn-ghost btn-lg" onClick={watchDemo}>
              <Play size={18} />
              Watch Demo
            </button>
          </div>
          {streak?.count > 0 && (
            <div className="streak-pill">
              <Zap size={16} />
              <span>{streak.count} day streak! Keep it up!</span>
            </div>
          )}
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item"><div className="stat-num">7</div><div className="stat-label">Industries and Roles</div></div>
          <div className="stat-item"><div className="stat-num">150+</div><div className="stat-label">Interview Questions</div></div>
          <div className="stat-item"><div className="stat-num">5</div><div className="stat-label">AI Personas</div></div>
          <div className="stat-item"><div className="stat-num">98%</div><div className="stat-label">Satisfaction Rate</div></div>
        </div>
      </section>

      <section className="tip-banner">
        <BookOpen size={24} color="#6366f1" />
        <div><div className="tip-label">Daily Interview Tip</div><div className="tip-text">{TIPS[tipIdx]}</div></div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Everything You Need to Succeed</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon" style={{ color: f.color }}><f.Icon size={32} /></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Ace Your Next Interview?</h2>
        <p>Join thousands of Pakistani professionals who practice daily with InterviewAI PK.</p>
        <button className="btn-primary btn-lg" onClick={() => navigate('/setup')}>Get Started - It's Free <Rocket size={18} /></button>
      </section>
    </div>
  );
};

// ============================================
// TIPS PAGE (unchanged)
// ============================================

const TipsPage = () => {
  const tips = [
    { Icon: Star, title: 'The STAR Method', desc: 'Structure answers using Situation, Task, Action, Result.', color: '#f59e0b' },
    { Icon: Search, title: 'Research the Company', desc: "Know the company's history, values, products, and recent news.", color: '#3b82f6' },
    { Icon: Target, title: 'Eye Contact', desc: 'Maintain natural eye contact. It shows confidence and engagement.', color: '#10b981' },
    { Icon: User, title: 'Body Language', desc: 'Sit upright, lean slightly forward. Avoid crossed arms.', color: '#8b5cf6' },
    { Icon: Clock, title: 'Timing Your Answers', desc: 'Most answers should be 1 to 3 minutes.', color: '#ef4444' },
    { Icon: Award, title: 'Ask Great Questions', desc: 'Prepare 3 to 5 smart questions for the interviewer.', color: '#f59e0b' },
    { Icon: Briefcase, title: 'Dress the Part', desc: 'Dress one level above the company dress code.', color: '#6366f1' },
    { Icon: BookOpen, title: 'Mental Preparation', desc: 'Visualize success the night before.', color: '#06b6d4' },
  ];

  const dosAndDonts = [
    { do: "Arrive 10 minutes early or log in 5 minutes early", dont: "Arrive late or rush in" },
    { do: "Use specific examples from your experience", dont: "Give vague, generic answers" },
    { do: "Research the role and company thoroughly", dont: "Ask what does your company do" },
    { do: "Follow up with a thank you email", dont: "Disappear after the interview" },
    { do: "Show enthusiasm for the role", dont: "Seem disinterested or distracted" },
  ];

  return (
    <div className="tips-page">
      <div className="page-header"><h1><BookOpen size={28} /> Interview Success Guide</h1><p>Master these proven techniques to perform your best in every interview.</p></div>
      <div className="tips-grid">{tips.map((tip, i) => (<div className="tip-card" key={i}><div className="tip-card-icon" style={{ color: tip.color }}><tip.Icon size={32} /></div><h3>{tip.title}</h3><p>{tip.desc}</p></div>))}</div>
      <div className="dos-donts"><h2>Do's and Don'ts</h2><div className="dos-donts-grid"><div className="dos-col"><h3><CheckCircle size={18} color="#10b981" /> Do</h3>{dosAndDonts.map((item, i) => <div className="do-item" key={i}>{item.do}</div>)}</div><div className="donts-col"><h3><XCircle size={18} color="#ef4444" /> Don't</h3>{dosAndDonts.map((item, i) => <div className="dont-item" key={i}>{item.dont}</div>)}</div></div></div>
      <div className="star-method-section"><h2><Star size={24} color="#f59e0b" /> The STAR Method Explained</h2><div className="star-grid">{['S','T','A','R'].map((letter, i) => (<div className="star-card" key={i}><div className="star-letter">{letter}</div><div className="star-word">{letter === 'S' ? 'Situation' : letter === 'T' ? 'Task' : letter === 'A' ? 'Action' : 'Result'}</div><p>{letter === 'S' ? 'Set the scene and context' : letter === 'T' ? 'Describe your responsibility' : letter === 'A' ? 'Explain specific actions taken' : 'Share quantifiable outcomes'}</p></div>))}</div></div>
    </div>
  );
};

// ============================================
// SETUP PAGE (unchanged)
// ============================================

const SetupPage = ({ interviewCategory, setInterviewCategory, interviewType, setInterviewType, difficulty, setDifficulty, interviewerPersona, setInterviewerPersona, startInterview }) => {
  const navigate = useNavigate();
  const currentTypes = INTERVIEW_CATEGORIES[interviewCategory];

  useEffect(() => { if (!currentTypes.includes(interviewType)) setInterviewType(currentTypes[0]); }, [interviewCategory, interviewType, currentTypes, setInterviewType]);

  const diffConfig = { easy: { label: 'Entry Level', desc: '1-2 years experience', time: '2 min' }, medium: { label: 'Mid Level', desc: '3-5 years experience', time: '3 min' }, hard: { label: 'Senior Level', desc: '5+ years experience', time: '4 min' } };

  return (
    <div className="setup-page"><div className="setup-container"><div className="setup-header"><button className="back-link" onClick={() => navigate('/')}><ArrowLeft size={16} /> Back</button><h1>Configure Your Interview</h1><p>Choose your industry, difficulty, and interviewer persona.</p></div>
    <div className="setup-section"><div className="setup-label"><Folder size={18} /> Category</div><div className="category-tabs">{Object.keys(INTERVIEW_CATEGORIES).map(cat => (<button key={cat} className={`cat-tab ${interviewCategory === cat ? 'active' : ''}`} onClick={() => setInterviewCategory(cat)}>{cat === 'Industry' ? <Building2 size={16} /> : <User size={16} />}{cat}</button>))}</div></div>
    <div className="setup-section"><div className="setup-label">{interviewCategory === 'Industry' ? <Building2 size={18} /> : <User size={18} />}{interviewCategory === 'Industry' ? 'Industry' : 'Role'}</div><div className="type-grid">{currentTypes.map(type => { const catIcon = CATEGORY_ICONS[type]; return (<button key={type} className={`type-btn ${interviewType === type ? 'selected' : ''}`} onClick={() => setInterviewType(type)}><img src={catIcon.image} alt={type} className="type-icon" /><span className="type-name">{type}</span></button>);})}</div></div>
    <div className="setup-section"><div className="setup-label"><TrendingUp size={18} /> Difficulty</div><div className="diff-grid">{Object.entries(diffConfig).map(([d, cfg]) => (<button key={d} className={`diff-btn ${d} ${difficulty === d ? 'selected' : ''}`} onClick={() => setDifficulty(d)}><div className="diff-label">{cfg.label}</div><div className="diff-meta">{cfg.desc} - {cfg.time} per question</div></button>))}</div></div>
    <div className="setup-section"><div className="setup-label"><UsersIcon size={18} /> Choose Your Interviewer</div><div className="persona-grid">{Object.entries(INTERVIEWER_PERSONAS).map(([k, p]) => { const IconComponent = p.icon; return (<button key={k} className={`persona-card ${interviewerPersona === k ? 'selected' : ''}`} onClick={() => setInterviewerPersona(k)}><img src={p.avatar} alt={p.name} className="persona-img" /><div className="persona-details"><div className="persona-name"><IconComponent size={16} />{p.name}</div><div className="persona-style">{p.style}</div><div className="persona-desc">{p.description}</div></div>{interviewerPersona === k && <div className="persona-check"><Check size={16} /></div>}</button>);})}</div></div>
    <div className="setup-summary"><div className="summary-pills"><span className="pill"><img src={CATEGORY_ICONS[interviewType].image} alt="" />{interviewType}</span><span className="pill"><TrendingUp size={14} />{capitalize(difficulty)}</span><span className="pill">{React.createElement(INTERVIEWER_PERSONAS[interviewerPersona].icon, { size: 14 })}{INTERVIEWER_PERSONAS[interviewerPersona].name}</span><span className="pill"><FileText size={14} />5 Questions</span></div><button className="btn-primary btn-lg start-btn" onClick={startInterview}>Start {interviewType} Interview <ArrowRight size={18} /></button></div></div></div>
  );
};

// ============================================
// INTERVIEW PAGE (unchanged)
// ============================================

const InterviewPage = ({ currentPersona, interviewType, difficulty, currentQ, questions, totalQuestions, timeLeft, avatarSpeaking, avatarStatus, statusDotType, isDemo, isListening, answer, setAnswer, showFeedback, feedback, loading, stopVoiceInput, startVoiceInput, skipQuestion, submitAnswer, nextQuestion, endInterview }) => {
  const progress = questions.length > 0 ? ((currentQ) / questions.length) * 100 : 0;
  const timePercent = Math.max(0, (timeLeft / ({ easy: 120, medium: 180, hard: 240 }[difficulty] || 120)) * 100);
  const PersonaIcon = INTERVIEWER_PERSONAS[currentPersona?.name?.toLowerCase()]?.icon || User;

  return (
    <div className="interview-page"><div className="interview-topbar"><div className="interview-meta"><span className="meta-tag"><img src={CATEGORY_ICONS[interviewType]?.image} alt="" />{interviewType}</span><span className="meta-tag diff-tag">{capitalize(difficulty)}</span>{isDemo && <span className="meta-tag demo-tag"><Play size={12} /> Demo</span>}</div><div className="progress-section"><span className="q-counter">Question {currentQ + 1} of {questions.length || totalQuestions}</span><div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }}></div></div></div><div className={`timer-display ${timeLeft <= 30 ? 'urgent' : ''}`}><div className="timer-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--border)" strokeWidth="2" /><circle cx="18" cy="18" r="15.9" fill="none" stroke={timeLeft <= 30 ? '#ef4444' : '#6366f1'} strokeWidth="2" strokeDasharray={`${timePercent} 100`} strokeLinecap="round" transform="rotate(-90 18 18)" /></svg><span><Timer size={14} />{formatTime(timeLeft)}</span></div></div></div>
      <div className="interview-body"><div className="interviewer-panel"><div className="interviewer-card"><div className={`interviewer-avatar-wrap ${avatarSpeaking ? 'speaking' : ''}`}><div className="avatar-pulse-ring"></div><img src={currentPersona.avatar} alt={currentPersona.name} className="interviewer-img" /></div><div className="interviewer-info"><div className="interviewer-name"><PersonaIcon size={16} />{currentPersona.name}</div><div className={`interviewer-status ${statusDotType}`}><span className="status-indicator"></span>{avatarStatus}</div></div>{avatarSpeaking && (<div className="audio-bars">{[...Array(7)].map((_, i) => (<div key={i} className="audio-bar" style={{ animationDelay: `${i * 0.1}s` }}></div>))}</div>)}</div><div className="question-panel"><div className="q-label-row"><span className="q-badge">Q{currentQ + 1}</span><span className="q-diff">{capitalize(difficulty)}</span></div><div className="q-text">{questions[currentQ] || 'Preparing question...'}</div></div></div>
        <div className="answer-panel">{!showFeedback ? (<><div className="answer-header"><h3>Your Answer</h3><span className="char-count">{answer.length} characters</span></div><textarea className="answer-textarea" placeholder={isDemo ? 'Demo mode - watching automated interview...' : 'Type your answer here, or click the microphone to speak...'} value={answer} onChange={(e) => setAnswer(e.target.value)} readOnly={isDemo} /><div className="answer-controls"><button className={`voice-btn ${isListening ? 'listening' : ''}`} onClick={isListening ? stopVoiceInput : startVoiceInput} disabled={isDemo}>{isListening ? <MicOff size={16} /> : <Mic size={16} />}{isListening ? 'Stop Recording' : 'Speak Answer'}</button><div className="answer-actions"><button className="btn-ghost" onClick={skipQuestion} disabled={isDemo}><SkipForward size={14} /> Skip</button><button className="btn-primary" onClick={submitAnswer} disabled={isDemo || answer.trim().length < 3}>Submit Answer <ArrowRight size={16} /></button></div></div></>) : (<div className="feedback-panel"><div className="feedback-header"><h3>AI Feedback</h3><div className="score-display"><div className="score-number">{feedback?.score || 0}</div><div className="score-denom">/10</div></div></div><div className="score-bar-wrap"><div className="score-bar" style={{ width: `${(feedback?.score || 0) * 10}%`, background: scoreColor(feedback?.score || 0) }}></div></div><div className="feedback-text">{loading ? (<div className="analyzing"><div className="spinner-ring small"></div><span>AI is analyzing your answer...</span></div>) : feedback?.text}</div><div className="feedback-tags">{feedback?.tags?.map((tag, i) => (<span key={i} className="feedback-tag">{tag}</span>))}</div><button className="btn-primary next-btn" onClick={nextQuestion} disabled={loading}>{currentQ >= (questions.length || totalQuestions) - 1 ? (<><BarChart3 size={16} /> View Results</>) : (<>Next Question <ArrowRight size={16} /></>)}</button></div>)}<div className="end-section"><button className="end-btn" onClick={endInterview}>End Interview Early</button></div></div></div>
      {loading && (<div className="loading-overlay"><div className="loading-modal"><div className="spinner-ring"></div><div>Evaluating your answer...</div></div></div>)}
    </div>
  );
};

// ============================================
// RESULTS PAGE (modified to show report modal)
// ============================================

const ResultsPage = ({ decision, interviewType, difficulty, questions, scores, avg, exportReport, setCertOpen, resetAll, interviewerPersona, answers, feedbacks, timeSpent }) => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const persona = INTERVIEWER_PERSONAS[interviewerPersona];
  const decisionConfig = { hired: { icon: Award, title: "Congratulations You're Hired", subtitle: "Outstanding performance! You aced the interview.", color: '#10b981' }, next: { icon: Calendar, title: 'Moving to Next Round', subtitle: "Strong performance! You've made it to the next stage.", color: '#f59e0b' }, retry: { icon: TrendingUp, title: 'Keep Practicing', subtitle: "Don't give up. Practice makes perfect!", color: '#ef4444' } };
  const dc = decisionConfig[decision];
  const DecisionIcon = dc.icon;

  return (
    <div className={`results-page ${visible ? 'visible' : ''}`}>
      <div className="results-container"><div className="decision-card" style={{ borderColor: dc.color, background: `${dc.color}10` }}><DecisionIcon size={48} color={dc.color} /><div><h2 style={{ color: dc.color }}>{dc.title}</h2><p>{dc.subtitle}</p></div></div>
      <div className="results-overview"><div className="overall-score-card"><div className="score-ring-wrap"><svg viewBox="0 0 120 120" className="score-svg"><circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="10" /><circle cx="60" cy="60" r="50" fill="none" stroke={dc.color} strokeWidth="10" strokeDasharray={`${avg * 3.14} 314`} strokeLinecap="round" transform="rotate(-90 60 60)" /></svg><div className="score-center"><div className="score-pct">{avg}%</div><div className="score-lbl">Overall</div></div></div><div className="score-breakdown"><div className="sb-item"><span>Category</span><strong>{interviewType}</strong></div><div className="sb-item"><span>Difficulty</span><strong>{capitalize(difficulty)}</strong></div><div className="sb-item"><span>Interviewer</span><strong>{persona?.name}</strong></div><div className="sb-item"><span>Questions</span><strong>{questions.length}</strong></div></div></div></div>
      <div className="results-actions"><button className="action-btn cert-btn" onClick={() => setCertOpen(true)}><Award size={18} /> View Certificate</button><button className="action-btn export-btn" onClick={exportReport}><Download size={18} /> Download Report</button><button className="action-btn retry-btn" onClick={resetAll}><Rocket size={18} /> New Interview</button><button className="action-btn report-btn" onClick={() => setShowReportModal(true)}><FileText size={18} /> Complete Report</button></div></div>
      {showReportModal && <CompleteReportModal onClose={() => setShowReportModal(false)} questions={questions} answers={answers} scores={scores} feedbacks={feedbacks} timeSpent={timeSpent} interviewType={interviewType} difficulty={difficulty} interviewerPersona={interviewerPersona} />}
    </div>
  );
};

// ============================================
// USER LIST PAGE (unchanged)
// ============================================

const UserListPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => { setLoading(true); try { const res = await fetch('https://jsonplaceholder.typicode.com/users'); if (!res.ok) throw new Error('Failed to fetch users'); setUsers(await res.json()); } catch (err) { setError(err.message); } finally { setLoading(false); } };

  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()) || u.company?.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <Loading text="Loading community members..." />;
  if (error) return <div className="error-page"><AlertCircle size={48} color="#ef4444" /><h2>{error}</h2><button className="btn-primary" onClick={fetchUsers}>Try Again</button></div>;

  return (<div className="users-page"><div className="page-header"><h1><UsersIcon size={28} /> Community Members</h1><p>Explore profiles from our global community.</p></div><div className="users-controls"><div className="search-wrap"><Search size={16} /><input type="text" placeholder="Search members..." value={search} onChange={e => setSearch(e.target.value)} className="search-input" /></div></div><div className="users-grid">{filtered.map(user => (<div className="user-card" key={user.id} onClick={() => navigate(`/users/${user.id}`)}><img src={getRealUserImage(user.id, user.name)} alt="" className="user-card-real-avatar" /><div className="user-card-info"><div className="user-card-name">{user.name}</div><div className="user-card-username">@{user.username}</div><div className="user-card-detail"><Mail size={12} /> {user.email}</div></div><ChevronRight size={20} /></div>))}</div></div>);
};

// ============================================
// CERTIFICATE MODAL (unchanged)
// ============================================

const CertificateModal = ({ onClose, interviewType, difficulty, avg, persona }) => {
  const today = new Date().toLocaleDateString('en-PK');
  return (<div className="modal-overlay" onClick={onClose}><div className="cert-modal" onClick={e => e.stopPropagation()}><button className="modal-close-btn" onClick={onClose}><X size={18} /></button><div className="certificate"><h2>Certificate of Achievement</h2><p>{interviewType} - {capitalize(difficulty)} Level</p><p>Score: {avg}%</p><p>Date: {today}</p></div></div></div>);
};

// ============================================
// TOAST (unchanged)
// ============================================

const Toast = ({ msg, color, onClose }) => { useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, [onClose]); return (<div className="toast" style={{ borderLeftColor: color }}><span>{msg}</span><button onClick={onClose}><X size={14} /></button></div>); };

// ============================================
// FOOTER (unchanged)
// ============================================

const Footer = () => (<footer className="footer"><div className="footer-inner"><div className="footer-brand"><div className="footer-logo"><Award size={24} color="#6366f1" /> InterviewAI PK</div><p>Pakistan's leading AI-powered interview preparation platform.</p></div><div className="footer-links-col"><div className="footer-col-title">Practice</div><Link to="/setup">Start Interview</Link><Link to="/tips">Interview Tips</Link><Link to="/users">Community</Link></div></div><div className="footer-bottom"><p>2024 InterviewAI PK. All rights reserved. Built for Pakistan</p></div></footer>);

// ============================================
// MAIN APP
// ============================================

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
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('ai-coach-theme') || 'dark'; } catch { return 'dark'; } });
  const [streak, setStreak] = useState(() => { try { return JSON.parse(localStorage.getItem('interview-streak')) || { count: 0, lastDate: null }; } catch { return { count: 0, lastDate: null }; } });
  const [totalTimeSpent, setTotalTimeSpent] = useState(0);
  const [interviewStartTime, setInterviewStartTime] = useState(null);

  const timerRef = useRef(null);
  const speechRef = useRef(null);
  const demoRef = useRef(null);
  const totalQuestions = 5;
  const currentPersona = INTERVIEWER_PERSONAS[interviewerPersona];
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { document.body.setAttribute('data-theme', theme); localStorage.setItem('ai-coach-theme', theme); }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  const addToast = (msg, color = '#6366f1') => { const id = Date.now(); setToasts(prev => [...prev, { id, msg, color }]); setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4500); };
  const updateAvatar = (status, dotType = 'ready') => { setAvatarStatus(status); setStatusDotType(dotType); };

  const speak = useCallback((text) => { if (!('speechSynthesis' in window)) return; window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = currentPersona.voice.rate; u.pitch = currentPersona.voice.pitch; u.onstart = () => { setAvatarSpeaking(true); updateAvatar('Speaking...', 'speaking'); }; u.onend = () => { setAvatarSpeaking(false); updateAvatar('Listening...', 'listening'); }; window.speechSynthesis.speak(u); }, [currentPersona]);

  const stopTimer = useCallback(() => clearInterval(timerRef.current), []);
  const stopDemo = useCallback(() => { if (demoRef.current) { clearTimeout(demoRef.current); demoRef.current = null; } setIsDemo(false); }, []);

  const startTimer = useCallback(() => { stopTimer(); const t = { easy: 120, medium: 180, hard: 240 }[difficulty] || 120; setTimeLeft(t); timerRef.current = setInterval(() => { setTimeLeft(prev => { if (prev <= 1) { clearInterval(timerRef.current); return 0; } return prev - 1; }); }, 1000); }, [difficulty, stopTimer]);

  const stopVoiceInput = useCallback(() => { if (speechRef.current) { speechRef.current.stop(); speechRef.current = null; } setIsListening(false); updateAvatar('Ready'); }, []);
  const startVoiceInput = useCallback(() => { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { addToast('Voice input not supported in this browser. Try Chrome.', '#ef4444'); return; } stopVoiceInput(); const rec = new SR(); rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = true; let finalText = ''; rec.onresult = (e) => { let interim = ''; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) finalText += e.results[i][0].transcript + ' '; else interim = e.results[i][0].transcript; } setAnswer(finalText + interim); }; rec.onerror = () => stopVoiceInput(); rec.onend = () => setIsListening(false); speechRef.current = rec; rec.start(); setIsListening(true); updateAvatar('Listening...', 'listening'); addToast('Microphone active - speak your answer', '#10b981'); }, [stopVoiceInput]);

  const getAvgScore = useCallback(() => { if (!scores.length) return 0; return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10); }, [scores]);

  const startInterview = useCallback(() => { stopTimer(); stopDemo(); const pool = QUESTION_BANK[interviewType]?.[difficulty] || QUESTION_BANK.Banking.easy; const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, totalQuestions); setQuestions(selected); setCurrentQ(0); setAnswers([]); setScores([]); setFeedbacks([]); setFeedback(null); setShowFeedback(false); setAnswer(''); setIsDemo(false); setTotalTimeSpent(0); setInterviewStartTime(Date.now()); const today = new Date().toDateString(); const yesterday = new Date(Date.now() - 86400000).toDateString(); setStreak(prev => { const s = prev.lastDate === today ? prev : prev.lastDate === yesterday ? { count: prev.count + 1, lastDate: today } : { count: 1, lastDate: today }; localStorage.setItem('interview-streak', JSON.stringify(s)); return s; }); navigate('/interview'); setTimeout(() => { startTimer(); speak(`Welcome. I'm ${currentPersona.name}. Let's begin your ${interviewType} interview.`); setTimeout(() => speak(selected[0]), 3500); }, 600); }, [interviewType, difficulty, startTimer, speak, stopDemo, navigate, currentPersona]);

  const submitAnswer = useCallback(async () => { if (isListening) stopVoiceInput(); stopTimer(); setShowFeedback(true); setLoading(true); updateAvatar('Evaluating...', 'thinking'); await new Promise(r => setTimeout(r, 1200)); const ans = answer.trim() || '[No answer provided]'; const rawFb = FALLBACK_FEEDBACK[Math.floor(Math.random() * FALLBACK_FEEDBACK.length)]; const lengthBonus = ans.length > 200 ? 1 : ans.length > 80 ? 0 : -1; const adjustedScore = Math.max(1, Math.min(10, rawFb.score + lengthBonus)); const fb = { ...rawFb, score: adjustedScore }; setFeedback(fb); setAnswers(prev => [...prev, ans]); setScores(prev => [...prev, fb.score]); setFeedbacks(prev => [...prev, fb]); setLoading(false); updateAvatar('Reviewed'); speak(fb.text); }, [isListening, stopVoiceInput, stopTimer, answer, speak]);

  const nextQuestion = useCallback(() => { stopTimer(); if (currentQ >= questions.length - 1) { if (interviewStartTime) setTotalTimeSpent(Math.floor((Date.now() - interviewStartTime) / 1000)); navigate('/results'); } else { const nxt = currentQ + 1; setCurrentQ(nxt); setAnswer(''); setFeedback(null); setShowFeedback(false); setTimeout(() => { startTimer(); speak(questions[nxt]); }, 400); } }, [currentQ, questions, stopTimer, startTimer, speak, navigate, interviewStartTime]);

  const skipQuestion = useCallback(() => { setAnswers(prev => [...prev, '[Skipped]']); setScores(prev => [...prev, 0]); const nxt = currentQ + 1; if (nxt >= questions.length) { if (interviewStartTime) setTotalTimeSpent(Math.floor((Date.now() - interviewStartTime) / 1000)); navigate('/results'); } else { stopTimer(); setCurrentQ(nxt); setAnswer(''); setFeedback(null); setShowFeedback(false); setTimeout(() => { startTimer(); speak(questions[nxt]); }, 300); } }, [currentQ, questions, stopTimer, startTimer, speak, navigate, interviewStartTime]);

  const endInterview = useCallback(() => { stopTimer(); stopDemo(); if (isListening) stopVoiceInput(); window.speechSynthesis?.cancel(); if (interviewStartTime) setTotalTimeSpent(Math.floor((Date.now() - interviewStartTime) / 1000)); navigate('/results'); }, [stopTimer, stopDemo, isListening, stopVoiceInput, navigate, interviewStartTime]);

  const watchDemo = useCallback(() => { stopDemo(); setIsDemo(true); const pool = QUESTION_BANK.Banking.easy; const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, 5); setQuestions(selected); setCurrentQ(0); setAnswers([]); setScores([]); setFeedbacks([]); setFeedback(null); setShowFeedback(false); setAnswer(''); setInterviewType('Banking'); setDifficulty('easy'); navigate('/interview'); let step = 0; const run = () => { if (step >= selected.length) { setIsDemo(false); const demoScores = [8, 7, 9, 6, 8]; setScores(demoScores); navigate('/results'); return; } setCurrentQ(step); step++; demoRef.current = setTimeout(run, 2000); }; demoRef.current = setTimeout(run, 800); }, [stopDemo, navigate]);

  const exportReport = useCallback(() => { const avg = getAvgScore(); const lines = ['AI INTERVIEW REPORT - InterviewAI PK', `Date: ${new Date().toLocaleDateString('en-PK')}`, `Category: ${interviewType}`, `Difficulty: ${capitalize(difficulty)}`, `Overall Score: ${avg}%`]; const blob = new Blob([lines.join('\n')], { type: 'text/plain' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `interview-report-${interviewType}-${Date.now()}.txt`; a.click(); URL.revokeObjectURL(url); addToast('Report downloaded!', '#10b981'); }, [getAvgScore, interviewType, difficulty]);

  const resetAll = useCallback(() => { stopTimer(); stopDemo(); if (isListening) stopVoiceInput(); window.speechSynthesis?.cancel(); navigate('/'); }, [stopTimer, stopDemo, isListening, stopVoiceInput, navigate]);

  const avg = getAvgScore();
  const decision = avg >= 75 ? 'hired' : avg >= 50 ? 'next' : 'retry';
  const hideFooter = location.pathname === '/interview';

  return (<div className="app" data-theme={theme}><ThreeBackground /><Navbar theme={theme} toggleTheme={toggleTheme} /><main className="main-content"><Routes><Route path="/" element={<HomePage streak={streak} watchDemo={watchDemo} />} /><Route path="/tips" element={<TipsPage />} /><Route path="/setup" element={<SetupPage interviewCategory={interviewCategory} setInterviewCategory={setInterviewCategory} interviewType={interviewType} setInterviewType={setInterviewType} difficulty={difficulty} setDifficulty={setDifficulty} interviewerPersona={interviewerPersona} setInterviewerPersona={setInterviewerPersona} startInterview={startInterview} />} /><Route path="/interview" element={<InterviewPage currentPersona={currentPersona} interviewType={interviewType} difficulty={difficulty} currentQ={currentQ} questions={questions} totalQuestions={totalQuestions} timeLeft={timeLeft} avatarSpeaking={avatarSpeaking} avatarStatus={avatarStatus} statusDotType={statusDotType} isDemo={isDemo} isListening={isListening} answer={answer} setAnswer={setAnswer} showFeedback={showFeedback} feedback={feedback} loading={loading} stopVoiceInput={stopVoiceInput} startVoiceInput={startVoiceInput} skipQuestion={skipQuestion} submitAnswer={submitAnswer} nextQuestion={nextQuestion} endInterview={endInterview} />} /><Route path="/results" element={<ResultsPage decision={decision} interviewType={interviewType} difficulty={difficulty} questions={questions} scores={scores} avg={avg} exportReport={exportReport} setCertOpen={setCertOpen} resetAll={resetAll} interviewerPersona={interviewerPersona} answers={answers} feedbacks={feedbacks} timeSpent={totalTimeSpent} />} /><Route path="/users" element={<UserListPage />} /><Route path="/users/:id" element={<EnhancedUserDetailsPage />} /></Routes></main>{!hideFooter && <Footer />}{certOpen && <CertificateModal onClose={() => setCertOpen(false)} interviewType={interviewType} difficulty={difficulty} avg={avg} persona={currentPersona} />}<div className="toast-stack">{toasts.map(t => (<Toast key={t.id} msg={t.msg} color={t.color} onClose={() => setToasts(prev => prev.filter(x => x.id !== t.id))} />))}</div></div>);
};

export default App;