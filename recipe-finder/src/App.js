import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Routes, Route, Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Environment, Text } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import axios from 'axios';

// ============================================
// 🌟 DARK/LIGHT THEME + ALL STYLES
// ============================================
const getStyles = (darkMode) => `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Poppins', 'Segoe UI', sans-serif;
    overflow-x: hidden;
    background: ${darkMode 
      ? 'linear-gradient(135deg, #0F0C29 0%, #302B63 50%, #24243E 100%)'
      : 'linear-gradient(135deg, #f5f0ff 0%, #e8e0f0 50%, #faf5ff 100%)'};
    min-height: 100vh;
    transition: background 0.5s ease;
  }

  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { background: ${darkMode ? '#1a1a2e' : '#e0d0f0'}; }
  ::-webkit-scrollbar-thumb { 
    background: linear-gradient(180deg, #8A2BE2, #9400D3); 
    border-radius: 10px; 
  }

  .glass-nav {
    background: ${darkMode ? 'rgba(15, 12, 41, 0.85)' : 'rgba(255, 255, 255, 0.85)'};
    backdrop-filter: blur(30px);
    border-bottom: 1px solid ${darkMode ? 'rgba(138, 43, 226, 0.25)' : 'rgba(138, 43, 226, 0.15)'};
    padding: 16px 30px;
    position: sticky;
    top: 0;
    z-index: 1000;
    transition: all 0.3s ease;
  }

  .nav-container {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
  }

  .nav-brand {
    font-size: 26px;
    font-weight: 800;
    color: ${darkMode ? '#D4B8FF' : '#6B3FA0'};
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .nav-links { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }

  .nav-link {
    color: ${darkMode ? '#E0E0FF' : '#4A2080'};
    text-decoration: none;
    padding: 10px 20px;
    border-radius: 25px;
    transition: all 0.3s ease;
    font-weight: 500;
    font-size: 14px;
    border: 2px solid transparent;
    cursor: pointer;
    background: transparent;
  }

  .nav-link:hover {
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(138, 43, 226, 0.4);
    border-color: rgba(186, 85, 211, 0.5);
  }

  .nav-link.active {
    background: linear-gradient(135deg, #8A2BE2, #9400D3);
    color: white;
    font-weight: 600;
    border-color: #BA55D3;
    box-shadow: 0 10px 35px rgba(138, 43, 226, 0.5);
  }

  .favorite-badge {
    background: #FF6B6B;
    color: white;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 11px;
    margin-left: 6px;
    font-weight: 700;
  }

  .theme-btn {
    padding: 10px 20px;
    border-radius: 25px;
    background: ${darkMode ? 'rgba(138,43,226,0.2)' : 'rgba(138,43,226,0.1)'};
    border: 1px solid rgba(186,85,211,0.3);
    color: ${darkMode ? '#D4B8FF' : '#6B3FA0'};
    cursor: pointer;
    font-weight: 600;
    font-size: 14px;
    transition: all 0.3s ease;
    font-family: 'Poppins', sans-serif;
  }

  .theme-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(138, 43, 226, 0.3);
  }

  .search-container { max-width: 650px; margin: 0 auto 20px; position: relative; }

  .search-input {
    width: 100%;
    padding: 18px 130px 18px 28px;
    border-radius: 60px;
    border: 2px solid rgba(138, 43, 226, 0.4);
    background: ${darkMode ? 'rgba(15, 12, 41, 0.6)' : 'rgba(255, 255, 255, 0.6)'};
    backdrop-filter: blur(20px);
    font-size: 17px;
    outline: none;
    transition: all 0.4s ease;
    color: ${darkMode ? '#E0E0FF' : '#2D1B4E'};
    font-family: 'Poppins', sans-serif;
  }

  .search-input::placeholder { color: ${darkMode ? 'rgba(224, 224, 255, 0.4)' : 'rgba(80, 60, 120, 0.5)'}; }

  .search-input:focus {
    border-color: #BA55D3;
    box-shadow: 0 0 50px rgba(138, 43, 226, 0.5);
    background: ${darkMode ? 'rgba(15, 12, 41, 0.8)' : 'rgba(255, 255, 255, 0.9)'};
  }

  .search-btn {
    position: absolute;
    right: 6px;
    top: 50%;
    transform: translateY(-50%);
    padding: 14px 30px;
    border-radius: 50px;
    border: none;
    background: linear-gradient(135deg, #8A2BE2, #9400D3);
    color: white;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    font-family: 'Poppins', sans-serif;
  }

  .search-btn:hover {
    transform: translateY(-50%) scale(1.05);
    box-shadow: 0 12px 40px rgba(148, 0, 211, 0.6);
  }

  .recipe-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 30px;
    padding: 20px 0;
  }

  .recipe-card {
    background: ${darkMode ? 'rgba(15, 12, 41, 0.6)' : 'rgba(255, 255, 255, 0.6)'};
    backdrop-filter: blur(25px);
    border: 1px solid rgba(138, 43, 226, 0.2);
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.4s ease;
    position: relative;
  }

  .recipe-card:hover {
    transform: translateY(-12px);
    border-color: rgba(186, 85, 211, 0.5);
    box-shadow: 0 25px 60px rgba(138, 43, 226, 0.35);
  }

  .recipe-image {
    width: 100%;
    height: 220px;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  .recipe-card:hover .recipe-image { transform: scale(1.1); }

  .recipe-content { padding: 20px; }

  .recipe-category-badge {
    display: inline-block;
    padding: 5px 14px;
    background: rgba(138, 43, 226, 0.3);
    border: 1px solid rgba(186, 85, 211, 0.3);
    border-radius: 15px;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-bottom: 12px;
    color: ${darkMode ? '#D4B8FF' : '#6B3FA0'};
    font-weight: 600;
  }

  .recipe-title {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 8px;
    background: linear-gradient(135deg, ${darkMode ? '#FFFFFF, #D4B8FF' : '#4A2080, #8A2BE2'});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .favorite-btn {
    position: absolute;
    top: 15px;
    right: 15px;
    background: rgba(15, 12, 41, 0.7);
    border: 1px solid rgba(138, 43, 226, 0.4);
    border-radius: 50%;
    width: 42px;
    height: 42px;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: white;
  }

  .favorite-btn:hover { transform: scale(1.2); }
  
  .favorite-btn.active {
    background: linear-gradient(135deg, #8A2BE2, #9400D3);
    box-shadow: 0 0 30px rgba(138, 43, 226, 0.6);
  }

  .hero-section { text-align: center; padding: 80px 20px 50px; }

  .hero-title {
    font-size: 58px;
    font-weight: 800;
    margin-bottom: 20px;
    background: linear-gradient(135deg, #BA55D3, #D4B8FF, #8A2BE2, #D4B8FF, #BA55D3);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: gradientShift 3s ease infinite;
  }

  @keyframes gradientShift {
    0% { background-position: 0% center; }
    50% { background-position: 100% center; }
    100% { background-position: 0% center; }
  }

  .hero-subtitle {
    font-size: 20px;
    max-width: 600px;
    margin: 0 auto 40px;
    color: ${darkMode ? '#B8B8FF' : '#5B3A8C'};
    font-weight: 300;
  }

  .post-detail-container {
    max-width: 900px;
    margin: 0 auto;
    background: ${darkMode ? 'rgba(15, 12, 41, 0.7)' : 'rgba(255, 255, 255, 0.7)'};
    backdrop-filter: blur(30px);
    border-radius: 24px;
    overflow: hidden;
    border: 1px solid rgba(138, 43, 226, 0.2);
  }

  .post-detail-image { width: 100%; height: 400px; object-fit: cover; }

  .post-detail-content { padding: 40px; }

  .post-detail-title {
    font-size: 42px;
    font-weight: 800;
    margin-bottom: 20px;
    background: linear-gradient(135deg, #BA55D3, #D4B8FF);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .post-meta { display: flex; gap: 15px; flex-wrap: wrap; margin-bottom: 30px; }

  .post-meta-tag {
    padding: 8px 18px;
    background: rgba(138, 43, 226, 0.15);
    border: 1px solid rgba(186, 85, 211, 0.3);
    border-radius: 20px;
    font-size: 14px;
    color: ${darkMode ? '#D4B8FF' : '#6B3FA0'};
  }

  .ingredients-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 12px;
    margin: 25px 0;
  }

  .ingredient-item {
    padding: 12px 18px;
    background: rgba(138, 43, 226, 0.08);
    border: 1px solid rgba(186, 85, 211, 0.2);
    border-radius: 12px;
    border-left: 4px solid #BA55D3;
    color: ${darkMode ? '#D4B8FF' : '#6B3FA0'};
  }

  .instructions-text {
    line-height: 2;
    font-size: 16px;
    color: ${darkMode ? '#C8C8FF' : '#4A2080'};
    background: rgba(138, 43, 226, 0.05);
    padding: 25px;
    border-radius: 16px;
    border: 1px solid rgba(186, 85, 211, 0.15);
  }

  .btn-primary {
    padding: 12px 28px;
    border-radius: 30px;
    border: none;
    background: linear-gradient(135deg, #8A2BE2, #9400D3);
    color: white;
    font-weight: 600;
    cursor: pointer;
    font-family: 'Poppins', sans-serif;
    transition: all 0.3s ease;
    font-size: 15px;
  }

  .btn-primary:hover {
    box-shadow: 0 10px 35px rgba(138, 43, 226, 0.5);
    transform: translateY(-2px);
  }

  .btn-secondary {
    padding: 12px 28px;
    border-radius: 30px;
    border: 2px solid rgba(138, 43, 226, 0.3);
    background: rgba(138, 43, 226, 0.1);
    color: ${darkMode ? '#D4B8FF' : '#6B3FA0'};
    font-weight: 600;
    cursor: pointer;
    font-family: 'Poppins', sans-serif;
    transition: all 0.3s ease;
    font-size: 15px;
  }

  .btn-secondary:hover {
    background: rgba(138, 43, 226, 0.2);
    border-color: #BA55D3;
  }

  .timer-box {
    background: ${darkMode ? 'rgba(15,12,41,0.6)' : 'rgba(255,255,255,0.6)'};
    padding: 25px;
    border-radius: 16px;
    border: 1px solid rgba(138,43,226,0.2);
    margin: 20px 0;
  }

  .rating-stars {
    font-size: 30px;
    cursor: pointer;
    transition: all 0.2s;
    margin-right: 5px;
  }

  .random-btn {
    padding: 15px 30px;
    background: linear-gradient(135deg, #FF6B6B, #ee5a24);
    color: white;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    font-weight: 700;
    font-size: 18px;
    box-shadow: 0 10px 30px rgba(255,107,107,0.3);
    margin: 20px;
    font-family: 'Poppins', sans-serif;
    transition: all 0.3s ease;
  }

  .random-btn:hover {
    transform: scale(1.05);
    box-shadow: 0 15px 40px rgba(255,107,107,0.5);
  }

  .footer {
    text-align: center;
    padding: 30px;
    color: ${darkMode ? '#B8B8FF' : '#6B3FA0'};
    background: ${darkMode ? 'rgba(15, 12, 41, 0.8)' : 'rgba(255, 255, 255, 0.8)'};
    backdrop-filter: blur(20px);
    margin-top: 60px;
    border-top: 1px solid rgba(138, 43, 226, 0.2);
  }

  .loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 50vh;
    gap: 20px;
  }

  .loading-spinner {
    width: 60px;
    height: 60px;
    border: 3px solid rgba(138, 43, 226, 0.2);
    border-top-color: #BA55D3;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .not-found-container { text-align: center; padding: 100px 20px; }

  .not-found-code {
    font-size: 120px;
    font-weight: 800;
    background: linear-gradient(135deg, #BA55D3, #D4B8FF);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  @media (max-width: 768px) {
    .hero-title { font-size: 36px; }
    .post-detail-title { font-size: 28px; }
    .recipe-grid { grid-template-columns: 1fr; }
  }
`;

// ============================================
// API SERVICE
// ============================================
const API = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1',
  timeout: 10000,
});

const ApiService = {
  searchMeals: (q) => API.get(`/search.php?s=${q}`).then(r => r.data),
  getMealById: (id) => API.get(`/lookup.php?i=${id}`).then(r => r.data),
  getRandomMeal: () => API.get('/random.php').then(r => r.data),
  getCategories: () => API.get('/categories.php').then(r => r.data),
  getByCategory: (c) => API.get(`/filter.php?c=${c}`).then(r => r.data),
};

// ============================================
// 3D COMPONENTS
// ============================================
function SaladBowl3D({ position = [0, 0, 0], scale = 1, speed = 1 }) {
  const bowlRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed;
    if (bowlRef.current) {
      bowlRef.current.position.y = Math.sin(t * 2) * 0.4;
      bowlRef.current.rotation.z = Math.sin(t * 1.5) * 0.15;
      bowlRef.current.rotation.y += 0.005;
    }
  });
  return (
    <group ref={bowlRef} position={position} scale={scale}>
      <mesh><sphereGeometry args={[1.3, 32, 32]} /><meshStandardMaterial color="#BA55D3" transparent opacity={0.1} emissive="#D4B8FF" emissiveIntensity={0.8} /></mesh>
      <mesh position={[0, -0.3, 0]}><sphereGeometry args={[1, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#4A2B6E" roughness={0.2} metalness={0.3} /></mesh>
      <mesh position={[0, 0.2, 0]}><torusGeometry args={[0.88, 0.08, 16, 32]} /><meshStandardMaterial color="#D4B8FF" roughness={0.1} metalness={0.7} emissive="#BA55D3" emissiveIntensity={1} /></mesh>
    </group>
  );
}

function ParticleField() {
  const particlesRef = useRef();
  const count = 250;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 15;
      pos[i + 1] = (Math.random() - 0.5) * 10;
      pos[i + 2] = (Math.random() - 0.5) * 10;
      col[i] = 0.6; col[i + 1] = 0.2; col[i + 2] = 0.9;
    }
    return [pos, col];
  }, []);
  useFrame(() => { if (particlesRef.current) particlesRef.current.rotation.y += 0.0003; });
  return (
    <points ref={particlesRef}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} /><bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.07} vertexColors transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function ThreeBackground() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas camera={{ position: [0, 1, 8], fov: 55 }}>
        <ambientLight intensity={0.8} color="#4B0082" />
        <pointLight position={[10, 10, 10]} intensity={2.5} color="#D4B8FF" />
        <pointLight position={[-5, 3, -3]} intensity={1.5} color="#BA55D3" />
        <spotLight position={[0, 5, 0]} angle={0.3} penumbra={0.5} intensity={1.5} color="#FFFFFF" />
        <SaladBowl3D position={[0, -0.5, 0]} scale={1.3} speed={1} />
        <SaladBowl3D position={[-5, -2, -4]} scale={0.5} speed={0.7} />
        <ParticleField />
        <Float speed={3} rotationIntensity={0.1} floatIntensity={0.3}>
          <Text position={[0, 3, -2]} fontSize={1.5} color="#FFFFFF" anchorX="center" anchorY="middle" outlineWidth={0.05} outlineColor="#BA55D3">RecipeFinder</Text>
        </Float>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} maxPolarAngle={Math.PI / 2.5} />
        <Environment preset="night" />
      </Canvas>
    </div>
  );
}

// ============================================
// THEME CONTEXT
// ============================================
const ThemeContext = React.createContext();

function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') !== 'false';
  });

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    const styleSheet = document.getElementById('dynamic-styles');
    if (styleSheet) {
      styleSheet.textContent = getStyles(darkMode);
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  return React.useContext(ThemeContext);
}

// ============================================
// LOADING
// ============================================
function LoadingSpinner() {
  const { darkMode } = useTheme();
  return (
    <div className="loading-container">
      <div className="loading-spinner" />
      <p style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0' }}>✨ Loading...</p>
    </div>
  );
}

// ============================================
// FEATURE 1: RECIPE RATING
// ============================================
function RecipeRating({ recipeId }) {
  const { darkMode } = useTheme();
  const [rating, setRating] = useState(() => {
    return parseInt(localStorage.getItem(`rating_${recipeId}`)) || 0;
  });
  const [hovered, setHovered] = useState(0);

  const handleRating = (star) => {
    setRating(star);
    localStorage.setItem(`rating_${recipeId}`, star);
  };

  return (
    <div style={{ margin: '20px 0' }}>
      <h3 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', marginBottom: '10px' }}>⭐ Rate this Recipe</h3>
      <div>
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            className="rating-stars"
            onClick={() => handleRating(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            style={{
              color: star <= (hovered || rating) ? '#FFD700' : '#555',
            }}
          >
            ★
          </span>
        ))}
        {rating > 0 && (
          <span style={{ marginLeft: '10px', color: darkMode ? '#D4B8FF' : '#6B3FA0', fontSize: '16px' }}>
            {rating}/5
          </span>
        )}
      </div>
    </div>
  );
}

// ============================================
// FEATURE 2: COOKING TIMER
// ============================================
function CookingTimer() {
  const { darkMode } = useTheme();
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3').play().catch(() => {});
            alert('⏰ Timer Done! Your food is ready! 🍳');
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, isPaused, timeLeft]);

  const startTimer = () => {
    const totalSeconds = minutes * 60 + seconds;
    if (totalSeconds > 0) {
      setTimeLeft(totalSeconds);
      setIsRunning(true);
      setIsPaused(false);
    }
  };

  const pauseTimer = () => setIsPaused(!isPaused);
  
  const stopTimer = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(0);
    setMinutes(0);
    setSeconds(0);
  };

  const formatTime = (time) => {
    const mins = Math.floor(time / 60);
    const secs = time % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="timer-box">
      <h3 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', marginBottom: '15px' }}>⏲️ Cooking Timer</h3>
      
      {timeLeft > 0 && (
        <div style={{
          color: isPaused ? '#FFC107' : '#FFD700',
          fontSize: '48px',
          textAlign: 'center',
          margin: '20px 0',
          fontWeight: 'bold',
          fontFamily: 'monospace'
        }}>
          {formatTime(timeLeft)}
        </div>
      )}

      {!isRunning && (
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', justifyContent: 'center' }}>
          <input
            type="number"
            placeholder="Min"
            value={minutes || ''}
            onChange={(e) => setMinutes(Math.min(99, Math.max(0, parseInt(e.target.value) || 0)))}
            style={{
              padding: '10px',
              borderRadius: '10px',
              border: `1px solid rgba(138,43,226,0.3)`,
              background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
              color: darkMode ? 'white' : '#2D1B4E',
              width: '80px',
              textAlign: 'center',
              fontFamily: 'Poppins, sans-serif'
            }}
          />
          <span style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', fontSize: '20px', lineHeight: '40px' }}>:</span>
          <input
            type="number"
            placeholder="Sec"
            value={seconds || ''}
            onChange={(e) => setSeconds(Math.min(59, Math.max(0, parseInt(e.target.value) || 0)))}
            style={{
              padding: '10px',
              borderRadius: '10px',
              border: `1px solid rgba(138,43,226,0.3)`,
              background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
              color: darkMode ? 'white' : '#2D1B4E',
              width: '80px',
              textAlign: 'center',
              fontFamily: 'Poppins, sans-serif'
            }}
          />
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {!isRunning ? (
          <button onClick={startTimer} className="btn-primary" style={{ background: '#28a745' }}>
            ▶ Start
          </button>
        ) : (
          <>
            <button onClick={pauseTimer} className="btn-primary" style={{ background: '#ffc107', color: '#000' }}>
              {isPaused ? '▶ Resume' : '⏸ Pause'}
            </button>
            <button onClick={stopTimer} className="btn-primary" style={{ background: '#dc3545' }}>
              ⏹ Stop
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ============================================
// FEATURE 3: RANDOM RECIPE
// ============================================
function RandomRecipeButton() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const getRandomRecipe = async () => {
    setLoading(true);
    try {
      const data = await ApiService.getRandomMeal();
      if (data.meals?.[0]) {
        navigate(`/recipe/${data.meals[0].idMeal}`);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      className="random-btn"
      onClick={getRandomRecipe}
      disabled={loading}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {loading ? '🎲 Loading...' : '🎲 Surprise Me! Random Recipe'}
    </motion.button>
  );
}

// ============================================
// FEATURE 4: PRINT RECIPE
// ============================================
function PrintButton({ recipe }) {
  const printRecipe = () => {
    const printWindow = window.open('', '_blank');
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ing = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ing && ing.trim()) ingredients.push(`${measure} ${ing}`);
    }

    printWindow.document.write(`
      <html>
        <head>
          <title>${recipe.strMeal} - Recipe</title>
          <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
            h1 { color: #8A2BE2; }
            .ingredients { background: #f5f0ff; padding: 15px; border-radius: 10px; }
            .instructions { line-height: 2; }
            @media print { button { display: none; } }
          </style>
        </head>
        <body>
          <h1>🍳 ${recipe.strMeal}</h1>
          <p><strong>Category:</strong> ${recipe.strCategory} | <strong>Area:</strong> ${recipe.strArea}</p>
          <h2>Ingredients</h2>
          <div class="ingredients">
            ${ingredients.map(ing => `<p>✅ ${ing}</p>`).join('')}
          </div>
          <h2>Instructions</h2>
          <div class="instructions">
            <p>${recipe.strInstructions}</p>
          </div>
          <button onclick="window.print()">Print Recipe</button>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <button onClick={printRecipe} className="btn-secondary" style={{ marginRight: '10px' }}>
      🖨️ Print Recipe
    </button>
  );
}

// ============================================
// FEATURE 5: SHARE BUTTONS
// ============================================
function ShareButtons({ recipe }) {
  const [copied, setCopied] = useState(false);
  const url = window.location.href;
  const text = `Check out this amazing ${recipe.strMeal} recipe! 🍳`;

  const shareFB = () => window.open(`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  const shareTW = () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  const shareWA = () => window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
  const shareEmail = () => window.open(`mailto:?subject=${encodeURIComponent(recipe.strMeal + ' Recipe')}&body=${encodeURIComponent(text + '\n\n' + url)}`);
  
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: recipe.strMeal, text: text, url: url });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      copyLink();
    }
  };

  return (
    <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexWrap: 'wrap' }}>
      <button onClick={shareFB} style={{ padding: '10px 18px', borderRadius: '20px', border: 'none', background: '#1877F2', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', fontFamily: 'Poppins, sans-serif', transition: 'all 0.3s' }}>
        📘 Facebook
      </button>
      <button onClick={shareTW} style={{ padding: '10px 18px', borderRadius: '20px', border: 'none', background: '#1DA1F2', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', fontFamily: 'Poppins, sans-serif', transition: 'all 0.3s' }}>
        🐦 Twitter
      </button>
      <button onClick={shareWA} style={{ padding: '10px 18px', borderRadius: '20px', border: 'none', background: '#25D366', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', fontFamily: 'Poppins, sans-serif', transition: 'all 0.3s' }}>
        💬 WhatsApp
      </button>
      <button onClick={shareEmail} style={{ padding: '10px 18px', borderRadius: '20px', border: 'none', background: '#EA4335', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', fontFamily: 'Poppins, sans-serif', transition: 'all 0.3s' }}>
        📧 Email
      </button>
      <button onClick={copyLink} style={{ padding: '10px 18px', borderRadius: '20px', border: 'none', background: copied ? '#28a745' : '#6C757D', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', fontFamily: 'Poppins, sans-serif', transition: 'all 0.3s' }}>
        {copied ? '✅ Copied!' : '📋 Copy Link'}
      </button>
      {navigator.share && (
        <button onClick={shareNative} style={{ padding: '10px 18px', borderRadius: '20px', border: 'none', background: '#8A2BE2', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '13px', fontFamily: 'Poppins, sans-serif', transition: 'all 0.3s' }}>
          📤 Share
        </button>
      )}
    </div>
  );
}

// ============================================
// RECIPE CARD
// ============================================
function RecipeCard({ recipe, onFavorite, isFavorite }) {
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  
  return (
    <motion.div
      className="recipe-card"
      onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -12 }}
      transition={{ duration: 0.3 }}
    >
      <img src={recipe.strMealThumb} alt={recipe.strMeal} className="recipe-image" loading="lazy" />
      <button
        onClick={(e) => { e.stopPropagation(); onFavorite(recipe); }}
        className={`favorite-btn ${isFavorite ? 'active' : ''}`}
      >
        {isFavorite ? '💜' : '🤍'}
      </button>
      <div className="recipe-content">
        <span className="recipe-category-badge">{recipe.strCategory || 'General'}</span>
        <h3 className="recipe-title">{recipe.strMeal}</h3>
        {recipe.strArea && <p style={{ color: darkMode ? '#B8B8FF' : '#5B3A8C', fontSize: '14px' }}>📍 {recipe.strArea}</p>}
      </div>
    </motion.div>
  );
}

// ============================================
// HOME PAGE
// ============================================
function HomePage() {
  const { darkMode } = useTheme();
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites') || '[]'));
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const navigate = useNavigate();

  useEffect(() => { loadInitialData(); }, []);

  const loadInitialData = async () => {
    try {
      const [catsData, ...mealsData] = await Promise.all([
        ApiService.getCategories(),
        ...Array(8).fill().map(() => ApiService.getRandomMeal())
      ]);
      setCategories(catsData.categories?.slice(0, 12) || []);
      setRecipes(mealsData.map(m => m.meals?.[0]).filter(Boolean));
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) navigate(`/search/${encodeURIComponent(searchTerm)}`);
  };

  const handleCategory = async (category) => {
    setActiveCategory(category);
    setLoading(true);
    try {
      if (category === 'all') { await loadInitialData(); return; }
      const data = await ApiService.getByCategory(category);
      if (data.meals) {
        const detailed = await Promise.all(data.meals.slice(0, 8).map(m => ApiService.getMealById(m.idMeal)));
        setRecipes(detailed.map(m => m.meals?.[0]).filter(Boolean));
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (recipe) => {
    const newFavorites = favorites.some(f => f.idMeal === recipe.idMeal)
      ? favorites.filter(f => f.idMeal !== recipe.idMeal)
      : [...favorites, recipe];
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const categoriesList = [
    { name: 'Beef', icon: '🥩' }, { name: 'Chicken', icon: '🍗' },
    { name: 'Dessert', icon: '🍰' }, { name: 'Lamb', icon: '🐑' },
    { name: 'Pasta', icon: '🍝' }, { name: 'Pork', icon: '🥓' },
    { name: 'Seafood', icon: '🦐' }, { name: 'Side', icon: '🥗' },
    { name: 'Starter', icon: '🍤' }, { name: 'Vegan', icon: '🥬' },
    { name: 'Vegetarian', icon: '🥦' }, { name: 'Breakfast', icon: '🍳' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="hero-section">
        <motion.h1 className="hero-title" initial={{ y: -50 }} animate={{ y: 0 }} transition={{ delay: 0.2 }}>
          🥗 Discover Delicious Recipes
        </motion.h1>
        <motion.p className="hero-subtitle" initial={{ y: 50 }} animate={{ y: 0 }} transition={{ delay: 0.3 }}>
          Explore thousands of recipes from around the world ✨
        </motion.p>
        
        {/* Random Recipe Button */}
        <RandomRecipeButton />
      </div>

      <motion.form onSubmit={handleSearch} className="search-container" initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="🔍 Search recipes by name..."
          className="search-input"
        />
        <button type="submit" className="search-btn">Search</button>
      </motion.form>

      <motion.div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '30px' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        <button
          onClick={() => handleCategory('all')}
          style={{
            padding: '10px 24px',
            borderRadius: '50px',
            border: `2px solid ${activeCategory === 'all' ? '#BA55D3' : 'rgba(138,43,226,0.3)'}`,
            background: activeCategory === 'all' ? 'linear-gradient(135deg, #8A2BE2, #9400D3)' : 'rgba(138,43,226,0.08)',
            color: activeCategory === 'all' ? 'white' : darkMode ? '#E0E0FF' : '#4A2080',
            cursor: 'pointer',
            fontWeight: '600',
            fontFamily: 'Poppins, sans-serif',
            transition: 'all 0.3s ease'
          }}
        >
          🍽️ All
        </button>
        {categories.map(cat => (
          <button
            key={cat.idCategory}
            onClick={() => handleCategory(cat.strCategory)}
            style={{
              padding: '10px 24px',
              borderRadius: '50px',
              border: `2px solid ${activeCategory === cat.strCategory ? '#BA55D3' : 'rgba(138,43,226,0.3)'}`,
              background: activeCategory === cat.strCategory ? 'linear-gradient(135deg, #8A2BE2, #9400D3)' : 'rgba(138,43,226,0.08)',
              color: activeCategory === cat.strCategory ? 'white' : darkMode ? '#E0E0FF' : '#4A2080',
              cursor: 'pointer',
              fontWeight: '500',
              fontSize: '14px',
              fontFamily: 'Poppins, sans-serif',
              transition: 'all 0.3s ease'
            }}
          >
            {cat.strCategory}
          </button>
        ))}
      </motion.div>

      {loading ? <LoadingSpinner /> : (
        <div className="recipe-grid">
          {recipes.map((recipe, index) => (
            <RecipeCard
              key={recipe?.idMeal || index}
              recipe={recipe}
              onFavorite={toggleFavorite}
              isFavorite={favorites.some(f => f.idMeal === recipe?.idMeal)}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

// ============================================
// RECIPE DETAIL PAGE
// ============================================
function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites') || '[]'));

  useEffect(() => { window.scrollTo(0, 0); loadRecipe(); }, [id]);

  const loadRecipe = async () => {
    try {
      const data = await ApiService.getMealById(id);
      if (data.meals?.[0]) setRecipe(data.meals[0]);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = () => {
    if (!recipe) return;
    const newFavorites = favorites.some(f => f.idMeal === recipe.idMeal)
      ? favorites.filter(f => f.idMeal !== recipe.idMeal)
      : [...favorites, recipe];
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  if (loading) return <LoadingSpinner />;
  if (!recipe) return (
    <div className="not-found-container">
      <h2 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0' }}>Recipe not found</h2>
      <button onClick={() => navigate('/')} className="btn-primary">← Back to Home</button>
    </div>
  );

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push(`${measure} ${ing}`);
  }

  const isFav = favorites.some(f => f.idMeal === recipe.idMeal);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="post-detail-container">
        <div style={{ position: 'relative' }}>
          <img src={recipe.strMealThumb} alt={recipe.strMeal} className="post-detail-image" />
          <button
            onClick={toggleFavorite}
            className={`favorite-btn ${isFav ? 'active' : ''}`}
            style={{ position: 'absolute', top: '20px', right: '20px', width: '50px', height: '50px', fontSize: '22px' }}
          >
            {isFav ? '💜' : '🤍'}
          </button>
        </div>

        <div className="post-detail-content">
          <h1 className="post-detail-title">{recipe.strMeal}</h1>

          <div className="post-meta">
            <span className="post-meta-tag">📋 {recipe.strCategory}</span>
            <span className="post-meta-tag">🌍 {recipe.strArea}</span>
            {recipe.strTags && <span className="post-meta-tag">🏷️ {recipe.strTags}</span>}
          </div>

          {/* Feature: Rating */}
          <RecipeRating recipeId={id} />

          {/* Feature: Print + Share */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '25px' }}>
            <PrintButton recipe={recipe} />
          </div>

          {/* Feature: Share Buttons */}
          <ShareButtons recipe={recipe} />

          <h2 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', margin: '30px 0 15px', fontSize: '24px' }}>🥘 Ingredients</h2>
          <div className="ingredients-grid">
            {ingredients.map((ing, i) => (
              <div key={i} className="ingredient-item">✅ {ing}</div>
            ))}
          </div>

          <h2 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', margin: '30px 0 15px', fontSize: '24px' }}>📝 Instructions</h2>
          <p className="instructions-text">{recipe.strInstructions}</p>

          {/* Feature: Cooking Timer */}
          <CookingTimer />

          {recipe.strYoutube && (
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 28px',
                background: 'linear-gradient(135deg, #FF0000, #CC0000)',
                color: 'white',
                borderRadius: '50px',
                textDecoration: 'none',
                fontWeight: '600',
                marginTop: '25px',
                transition: 'all 0.3s ease',
              }}
            >
              ▶️ Watch on YouTube
            </a>
          )}

          <button onClick={() => navigate(-1)} className="btn-secondary" style={{ marginTop: '20px', display: 'block' }}>
            ← Go Back
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// ABOUT PAGE
// ============================================
function AboutPage() {
  const { darkMode } = useTheme();
  const features = [
    { icon: '🔍', title: 'Smart Search', description: 'Search recipes by name, ingredient, or browse categories' },
    { icon: '💜', title: 'Save Favorites', description: 'Bookmark recipes you love and access them anytime' },
    { icon: '⭐', title: 'Rate Recipes', description: 'Rate your favorite recipes and share feedback' },
    { icon: '⏲️', title: 'Cooking Timer', description: 'Built-in timer for perfect cooking every time' },
    { icon: '🖨️', title: 'Print Recipes', description: 'Print beautiful recipe cards for your collection' },
    { icon: '📤', title: 'Social Share', description: 'Share recipes with friends on social media' },
    { icon: '🌓', title: 'Dark/Light Mode', description: 'Switch between dark and light themes easily' },
    { icon: '🎲', title: 'Random Recipe', description: 'Discover new recipes with our random picker' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="hero-section" style={{ padding: '60px 20px 40px' }}>
        <motion.h1 className="hero-title" style={{ fontSize: '48px' }} initial={{ y: -30 }} animate={{ y: 0 }}>
          📖 About RecipeFinder
        </motion.h1>
        <motion.p className="hero-subtitle" initial={{ y: 30 }} animate={{ y: 0 }}>
          Your ultimate destination for discovering amazing recipes
        </motion.p>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto 50px', textAlign: 'center' }}>
        <motion.div
          style={{
            background: darkMode ? 'rgba(15,12,41,0.6)' : 'rgba(255,255,255,0.6)',
            backdropFilter: 'blur(25px)',
            border: '1px solid rgba(138,43,226,0.2)',
            borderRadius: '20px',
            padding: '40px',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', fontSize: '30px', marginBottom: '20px' }}>🎯 Our Mission</h2>
          <p style={{ color: darkMode ? '#B8B8FF' : '#5B3A8C', fontSize: '17px', lineHeight: '1.8' }}>
            RecipeFinder combines powerful recipe search with amazing features like cooking timer,
            recipe ratings, dark/light mode, social sharing, and beautiful 3D animations to create
            the ultimate cooking companion.
          </p>
        </motion.div>
      </div>

      <h2 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', textAlign: 'center', fontSize: '32px', marginBottom: '30px' }}>✨ Features</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', margin: '40px 0' }}>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            style={{
              background: darkMode ? 'rgba(15,12,41,0.6)' : 'rgba(255,255,255,0.6)',
              backdropFilter: 'blur(25px)',
              border: '1px solid rgba(138,43,226,0.2)',
              borderRadius: '20px',
              padding: '35px 30px',
              textAlign: 'center',
              transition: 'all 0.4s ease',
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <div style={{ fontSize: '50px', marginBottom: '20px' }}>{feature.icon}</div>
            <h3 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', fontSize: '22px', marginBottom: '15px' }}>{feature.title}</h3>
            <p style={{ color: darkMode ? '#B8B8FF' : '#5B3A8C', fontSize: '15px', lineHeight: '1.7' }}>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ============================================
// FAVORITES PAGE
// ============================================
function FavoritesPage() {
  const { darkMode } = useTheme();
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites') || '[]'));
  const navigate = useNavigate();

  const removeFavorite = (recipe) => {
    const newFavs = favorites.filter(f => f.idMeal !== recipe.idMeal);
    setFavorites(newFavs);
    localStorage.setItem('favorites', JSON.stringify(newFavs));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', marginBottom: '30px', fontSize: '36px' }}>💜 My Favorites</h1>
      {favorites.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <h2 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', marginBottom: '10px' }}>No favorites yet</h2>
          <p style={{ color: darkMode ? '#B8B8FF' : '#5B3A8C', marginBottom: '20px' }}>Start exploring and save your favorite recipes!</p>
          <button onClick={() => navigate('/')} className="btn-primary">🍽️ Discover Recipes</button>
        </div>
      ) : (
        <div className="recipe-grid">
          {favorites.map(recipe => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} onFavorite={removeFavorite} isFavorite={true} />
          ))}
        </div>
      )}
    </motion.div>
  );
}

// ============================================
// SEARCH RESULTS PAGE
// ============================================
function SearchResultsPage() {
  const { query } = useParams();
  const { darkMode } = useTheme();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites') || '[]'));
  const navigate = useNavigate();

  useEffect(() => { searchRecipes(); }, [query]);

  const searchRecipes = async () => {
    try {
      const data = await ApiService.searchMeals(query);
      setResults(data.meals || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (recipe) => {
    const newFavs = favorites.some(f => f.idMeal === recipe.idMeal)
      ? favorites.filter(f => f.idMeal !== recipe.idMeal)
      : [...favorites, recipe];
    setFavorites(newFavs);
    localStorage.setItem('favorites', JSON.stringify(newFavs));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0', marginBottom: '10px' }}>Search Results</h1>
      <p style={{ color: darkMode ? '#B8B8FF' : '#5B3A8C', marginBottom: '30px', fontSize: '18px' }}>
        Showing results for: <strong>"{query}"</strong>
      </p>
      {loading ? <LoadingSpinner /> : results.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <h2 style={{ color: darkMode ? '#D4B8FF' : '#6B3FA0' }}>No recipes found</h2>
          <button onClick={() => navigate('/')} className="btn-primary" style={{ marginTop: '20px' }}>← Back to Home</button>
        </div>
      ) : (
        <div className="recipe-grid">
          {results.map(recipe => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} onFavorite={toggleFavorite} isFavorite={favorites.some(f => f.idMeal === recipe.idMeal)} />
          ))}
        </div>
      )}
    </motion.div>
  );
}

// ============================================
// 404 PAGE
// ============================================
function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <motion.div className="not-found-container" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
      <div className="not-found-code">404</div>
      <h2 style={{ color: '#D4B8FF', fontSize: '28px' }}>🍳 Page Not Found</h2>
      <p style={{ color: '#B8B8FF', margin: '20px 0 30px' }}>Oops! This page doesn't exist in our cookbook.</p>
      <button onClick={() => navigate('/')} className="btn-primary">← Back to Home</button>
    </motion.div>
  );
}

// ============================================
// NAVIGATION
// ============================================
function Navbar() {
  const location = useLocation();
  const { darkMode, toggleTheme } = useTheme();
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites') || '[]'));

  useEffect(() => {
    const interval = setInterval(() => {
      setFavorites(JSON.parse(localStorage.getItem('favorites') || '[]'));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="glass-nav">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          🥗 RecipeFinder
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/')}`}>🏠 Home</Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`}>📖 About</Link>
          <Link to="/favorites" className={`nav-link ${isActive('/favorites')}`}>
            💜 Favorites
            {favorites.length > 0 && <span className="favorite-badge">{favorites.length}</span>}
          </Link>
          <button onClick={toggleTheme} className="theme-btn">
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </nav>
  );
}

// ============================================
// FOOTER
// ============================================
function Footer() {
  const { darkMode } = useTheme();
  return (
    <footer className="footer">
      <p>🍳 RecipeFinder 3D &copy; {new Date().getFullYear()} | Made with 💜 & Three.js</p>
    </footer>
  );
}

// ============================================
// MAIN APP
// ============================================
function App() {
  const location = useLocation();

  useEffect(() => {
    const styleEl = document.createElement('style');
    styleEl.id = 'dynamic-styles';
    styleEl.textContent = getStyles(true);
    document.head.appendChild(styleEl);
    return () => {
      const el = document.getElementById('dynamic-styles');
      if (el) el.remove();
    };
  }, []);

  return (
    <ThemeProvider>
      <div style={{ minHeight: '100vh', position: 'relative' }}>
        <ThreeBackground />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Navbar />
          <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '30px 20px', minHeight: 'calc(100vh - 160px)' }}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/recipe/:id" element={<PostDetailPage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/search/:query" element={<SearchResultsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App; 
