import React, { useRef, useEffect } from 'react';

const CinemaBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let time = 0;
    let mouseX = 0.5;
    // mouseY is kept for future use but currently unused
    // eslint-disable-next-line no-unused-vars
    let mouseY = 0.5;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    const handleMouseMove = (e) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();

    // Star/light particles
    const particles = [];

    for (let i = 0; i < 300; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.002,
        speedY: (Math.random() - 0.5) * 0.001,
        alpha: Math.random() * 0.5 + 0.2,
        color: `hsl(${Math.random() * 20 + 40}, 80%, ${Math.random() * 30 + 50}%)`,
      });
    }

    // Floating dust motes
    const dustMotes = [];

    for (let i = 0; i < 150; i++) {
      dustMotes.push({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 1.5 + 0.3,
        speed: Math.random() * 0.003 + 0.001,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const drawSpotlight = (ctx, x, y, angle, width, length, intensity, hue) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      
      const gradient = ctx.createLinearGradient(0, 0, length, 0);
      gradient.addColorStop(0, `hsla(${hue}, 90%, 65%, ${intensity * 0.9})`);
      gradient.addColorStop(0.2, `hsla(${hue}, 85%, 60%, ${intensity * 0.6})`);
      gradient.addColorStop(0.5, `hsla(${hue}, 80%, 55%, ${intensity * 0.3})`);
      gradient.addColorStop(0.8, `hsla(${hue}, 75%, 50%, ${intensity * 0.1})`);
      gradient.addColorStop(1, `hsla(${hue}, 70%, 45%, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(-width / 2, 0);
      ctx.lineTo(width / 2, 0);
      ctx.lineTo(width / 2.5, length);
      ctx.lineTo(-width / 2.5, length);
      ctx.fill();
      
      // Inner bright core
      const coreGradient = ctx.createLinearGradient(0, 0, length * 0.4, 0);
      coreGradient.addColorStop(0, `hsla(${hue}, 100%, 75%, ${intensity * 0.5})`);
      coreGradient.addColorStop(1, `hsla(${hue}, 95%, 65%, 0)`);
      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.moveTo(-width / 5, 0);
      ctx.lineTo(width / 5, 0);
      ctx.lineTo(width / 6, length * 0.4);
      ctx.lineTo(-width / 6, length * 0.4);
      ctx.fill();
      
      ctx.restore();
    };

    const drawLensFlare = (ctx, x, y, size, intensity) => {
      for (let i = 0; i < 5; i++) {
        const offset = i * 15;
        const flareSize = size * (1 - i * 0.15);
        const grad = ctx.createRadialGradient(x + offset, y - offset, 0, x + offset, y - offset, flareSize);
        grad.addColorStop(0, `rgba(255, 220, 150, ${intensity * (1 - i * 0.2)})`);
        grad.addColorStop(0.5, `rgba(255, 180, 80, ${intensity * 0.3 * (1 - i * 0.2)})`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x + offset, y - offset, flareSize, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawCurtainFolds = (ctx, x, width, height, isLeft) => {
      const folds = 8;
      for (let i = 0; i < folds; i++) {
        const t = i / folds;
        const foldX = isLeft ? x + t * width : x - t * width;
        const foldWidth = width / folds * 0.6;
        
        const grad = ctx.createLinearGradient(
          isLeft ? foldX : foldX - foldWidth, 0,
          isLeft ? foldX + foldWidth : foldX, 0
        );
        
        if (isLeft) {
          grad.addColorStop(0, 'rgba(80, 25, 35, 0.4)');
          grad.addColorStop(0.5, 'rgba(140, 50, 65, 0.25)');
          grad.addColorStop(1, 'rgba(60, 18, 25, 0.15)');
        } else {
          grad.addColorStop(0, 'rgba(60, 18, 25, 0.15)');
          grad.addColorStop(0.5, 'rgba(140, 50, 65, 0.25)');
          grad.addColorStop(1, 'rgba(80, 25, 35, 0.4)');
        }
        
        ctx.fillStyle = grad;
        ctx.fillRect(isLeft ? foldX : foldX - foldWidth, 0, foldWidth, height);
      }
    };

    const draw = () => {
      time += 0.012;
      const { width, height } = canvas;
      
      // Dramatic dark gradient with slight purple/blue tint
      const bgGrad = ctx.createLinearGradient(0, 0, width * 0.6, height);
      bgGrad.addColorStop(0, '#050508');
      bgGrad.addColorStop(0.3, '#0a0a18');
      bgGrad.addColorStop(0.6, '#0c0c1a');
      bgGrad.addColorStop(1, '#080812');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);
      
      // Subtle radial glow behind screen area
      const screenGlow = ctx.createRadialGradient(width * 0.5, height * 0.45, 0, width * 0.5, height * 0.45, height * 0.5);
      screenGlow.addColorStop(0, 'rgba(80, 60, 140, 0.08)');
      screenGlow.addColorStop(0.5, 'rgba(40, 30, 80, 0.04)');
      screenGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = screenGlow;
      ctx.fillRect(0, 0, width, height);
      
      // === CURTAINS ===
      const curtainWidth = width * 0.14;
      
      // Left curtain
      const leftGrad = ctx.createLinearGradient(0, 0, curtainWidth, 0);
      leftGrad.addColorStop(0, 'rgba(70, 22, 30, 0.95)');
      leftGrad.addColorStop(0.4, 'rgba(55, 17, 24, 0.85)');
      leftGrad.addColorStop(0.7, 'rgba(45, 14, 20, 0.6)');
      leftGrad.addColorStop(1, 'rgba(35, 10, 15, 0.2)');
      ctx.fillStyle = leftGrad;
      ctx.fillRect(0, 0, curtainWidth, height);
      drawCurtainFolds(ctx, 0, curtainWidth, height, true);
      
      // Add golden trim to left curtain
      const trimGradLeft = ctx.createLinearGradient(0, 0, 6, 0);
      trimGradLeft.addColorStop(0, 'rgba(200, 160, 80, 0.5)');
      trimGradLeft.addColorStop(1, 'rgba(150, 110, 50, 0.2)');
      ctx.fillStyle = trimGradLeft;
      ctx.fillRect(curtainWidth - 6, 0, 6, height);
      
      // Right curtain
      const rightGrad = ctx.createLinearGradient(width - curtainWidth, 0, width, 0);
      rightGrad.addColorStop(0, 'rgba(35, 10, 15, 0.2)');
      rightGrad.addColorStop(0.3, 'rgba(45, 14, 20, 0.6)');
      rightGrad.addColorStop(0.6, 'rgba(55, 17, 24, 0.85)');
      rightGrad.addColorStop(1, 'rgba(70, 22, 30, 0.95)');
      ctx.fillStyle = rightGrad;
      ctx.fillRect(width - curtainWidth, 0, curtainWidth, height);
      drawCurtainFolds(ctx, width, curtainWidth, height, false);
      
      // Add golden trim to right curtain
      ctx.fillStyle = trimGradLeft;
      ctx.fillRect(width - curtainWidth, 0, 6, height);
      
      // Top valance curtain
      const valanceHeight = height * 0.12;
      const valanceGrad = ctx.createLinearGradient(0, 0, 0, valanceHeight);
      valanceGrad.addColorStop(0, 'rgba(80, 28, 38, 0.9)');
      valanceGrad.addColorStop(1, 'rgba(50, 16, 22, 0.5)');
      ctx.fillStyle = valanceGrad;
      ctx.fillRect(0, 0, width, valanceHeight);
      
      // Scalloped valance edge
      ctx.beginPath();
      for (let i = 0; i < width; i += 35) {
        ctx.moveTo(i, valanceHeight);
        ctx.quadraticCurveTo(i + 17, valanceHeight + 12, i + 35, valanceHeight);
      }
      ctx.fillStyle = 'rgba(70, 25, 33, 0.7)';
      ctx.fill();
      
      // === MAIN PROJECTOR BEAM (warm) ===
      const beamX = width * 0.1;
      const beamY = height * 0.4 + Math.sin(time * 0.8) * 6;
      const beamAngle = -0.32 + Math.sin(time * 0.5) * 0.06 + (mouseX - 0.5) * 0.1;
      drawSpotlight(ctx, beamX, beamY, beamAngle, width * 0.1, width * 0.95, 0.8, 48);
      
      // Secondary cool beam
      const beam2X = width * 0.88;
      const beam2Y = height * 0.35 + Math.cos(time * 0.6) * 8;
      const beam2Angle = 2.85 + Math.cos(time * 0.4) * 0.08 + (mouseX - 0.5) * 0.08;
      drawSpotlight(ctx, beam2X, beam2Y, beam2Angle, width * 0.08, width * 0.85, 0.55, 200);
      
      // === LENS FLARE ===
      const lensX = width * 0.12;
      const lensY = height * 0.38 + Math.sin(time * 0.8) * 6;
      drawLensFlare(ctx, lensX, lensY, 35, 0.6);
      
      // === SCREEN REFLECTION ===
      const screenRect = {
        x: curtainWidth,
        y: valanceHeight,
        w: width - curtainWidth * 2,
        h: height - valanceHeight,
      };
      
      const reflectionGrad = ctx.createLinearGradient(
        screenRect.x, screenRect.y,
        screenRect.x + screenRect.w * 0.3, screenRect.y + screenRect.h * 0.5
      );
      reflectionGrad.addColorStop(0, 'rgba(255, 220, 180, 0.06)');
      reflectionGrad.addColorStop(0.3, 'rgba(200, 160, 120, 0.03)');
      reflectionGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = reflectionGrad;
      ctx.fillRect(screenRect.x, screenRect.y, screenRect.w, screenRect.h);
      
      // === FLOATING DUST PARTICLES (more dramatic) ===
      dustMotes.forEach(mote => {
        const x = mote.x * width;
        const y = (mote.y + time * mote.speed) % 1 * height;
        const pulse = Math.sin(time * 3 + mote.phase) * 0.3 + 0.7;
        
        // Check if in main beam
        const inMainBeam = (x > beamX - 50 && x < beamX + 200) && (y > beamY - 50 && y < beamY + 300);
        const opacity = inMainBeam ? 0.9 : 0.2;
        
        const grad = ctx.createRadialGradient(x, y, 0, x, y, mote.size * 4);
        grad.addColorStop(0, `rgba(255, 210, 140, ${opacity * pulse})`);
        grad.addColorStop(1, `rgba(200, 140, 80, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, mote.size * 2, 0, Math.PI * 2);
        ctx.fill();
      });
      
      // === TWINKLING STARS/PARTICLES ===
      particles.forEach(p => {
        let x = (p.x + p.speedX * time * 30) % 1;
        let y = (p.y + p.speedY * time * 20) % 1;
        if (x < 0) x += 1;
        if (y < 0) y += 1;
        
        const screenX = x * width;
        const screenY = y * height;
        const twinkle = Math.sin(time * 2 + p.size * 10) * 0.4 + 0.6;
        
        ctx.beginPath();
        ctx.arc(screenX, screenY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        
        // Glow for larger particles
        if (p.size > 1.5) {
          ctx.beginPath();
          ctx.arc(screenX, screenY, p.size * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 200, 100, ${p.alpha * twinkle * 0.3})`;
          ctx.fill();
        }
      });
      
      // === FILM STRIP MARKS (top and bottom) ===
      const markSpacing = 25;
      for (let x = curtainWidth + 30; x < width - curtainWidth - 30; x += markSpacing) {
        // Top sprocket holes
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(x, valanceHeight + 8, 4, 6);
        ctx.fillRect(x + 8, valanceHeight + 8, 4, 6);
        
        // Bottom sprocket holes
        ctx.fillRect(x, height - 20, 4, 6);
        ctx.fillRect(x + 8, height - 20, 4, 6);
      }
      
      // === VIGNETTE ===
      const vignette = ctx.createRadialGradient(width / 2, height / 2, height * 0.2, width / 2, height / 2, height * 0.8);
      vignette.addColorStop(0, 'transparent');
      vignette.addColorStop(0.5, 'rgba(0, 0, 0, 0.2)');
      vignette.addColorStop(1, 'rgba(0, 0, 0, 0.75)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
      
      // === WARM GLOW AT BOTTOM (stage lights) ===
      const stageGlow = ctx.createLinearGradient(0, height * 0.7, 0, height);
      stageGlow.addColorStop(0, 'rgba(200, 100, 50, 0)');
      stageGlow.addColorStop(0.7, 'rgba(180, 80, 40, 0.08)');
      stageGlow.addColorStop(1, 'rgba(150, 60, 30, 0.15)');
      ctx.fillStyle = stageGlow;
      ctx.fillRect(0, 0, width, height);
      
      // === FILM GRAIN ===
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 25;
        data[i] = Math.min(255, Math.max(0, data[i] + noise));
        data[i+1] = Math.min(255, Math.max(0, data[i+1] + noise));
        data[i+2] = Math.min(255, Math.max(0, data[i+2] + noise));
      }
      ctx.putImageData(imageData, 0, 0);
      
      animationId = requestAnimationFrame(draw);
    };
    
    draw();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []); // Empty dependency array - canvasRef doesn't need to be in deps

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  );
};

export default CinemaBackground;