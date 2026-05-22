import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050b1a);
    scene.fog = new THREE.FogExp2(0x050b1a, 0.003);

    // Camera with cinematic perspective
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 1, 12);
    camera.lookAt(0, 0, 0);

    // Renderer with high quality
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x050b1a, 1);
    container.appendChild(renderer.domElement);

    // ============================================
    // ADVANCED LIGHTING SYSTEM
    // ============================================
    
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x1a1a3e, 0.4);
    scene.add(ambientLight);
    
    // Main directional light
    const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
    mainLight.position.set(2, 3, 2);
    scene.add(mainLight);
    
    // Warm fill light
    const warmFill = new THREE.PointLight(0xffaa66, 0.5);
    warmFill.position.set(1, 2, 3);
    scene.add(warmFill);
    
    // Cool rim light
    const coolRim = new THREE.PointLight(0x4488ff, 0.4);
    coolRim.position.set(-2, 1, -3);
    scene.add(coolRim);
    
    // Purple accent light
    const purpleLight = new THREE.PointLight(0xaa66ff, 0.35);
    purpleLight.position.set(1.5, -1, 2);
    scene.add(purpleLight);
    
    // Pulsing center light
    const centerLight = new THREE.PointLight(0x6655ff, 0.6);
    centerLight.position.set(0, 0, 0);
    scene.add(centerLight);

    // ============================================
    // MAIN PARTICLE FIELD - Deep Space Stars
    // ============================================
    const starCount = 3500;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    
    for (let i = 0; i < starCount; i++) {
      // Spread in a large sphere
      const radius = 25 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      starPositions[i * 3 + 2] = radius * Math.cos(phi) - 8;
      
      // Star colors - warm and cool mix
      const colorType = Math.random();
      if (colorType < 0.5) {
        starColors[i * 3] = 0.9 + Math.random() * 0.1;
        starColors[i * 3 + 1] = 0.7 + Math.random() * 0.3;
        starColors[i * 3 + 2] = 0.5 + Math.random() * 0.4;
      } else if (colorType < 0.8) {
        starColors[i * 3] = 0.6 + Math.random() * 0.3;
        starColors[i * 3 + 1] = 0.6 + Math.random() * 0.3;
        starColors[i * 3 + 2] = 0.9 + Math.random() * 0.1;
      } else {
        starColors[i * 3] = 0.8 + Math.random() * 0.2;
        starColors[i * 3 + 1] = 0.4 + Math.random() * 0.3;
        starColors[i * 3 + 2] = 0.6 + Math.random() * 0.3;
      }
    }
    
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    
    const starMaterial = new THREE.PointsMaterial({ 
      size: 0.08, 
      vertexColors: true, 
      transparent: true, 
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });
    
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // ============================================
    // TWINKLING STARS - Brighter, animated
    // ============================================
    const twinkleCount = 800;
    const twinkleGeometry = new THREE.BufferGeometry();
    const twinklePositions = new Float32Array(twinkleCount * 3);
    const twinkleSizes = new Float32Array(twinkleCount);
    
    for (let i = 0; i < twinkleCount; i++) {
      const radius = 18 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      twinklePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      twinklePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.5;
      twinklePositions[i * 3 + 2] = radius * Math.cos(phi) - 6;
      
      twinkleSizes[i] = 0.05 + Math.random() * 0.1;
    }
    
    twinkleGeometry.setAttribute('position', new THREE.BufferAttribute(twinklePositions, 3));
    twinkleGeometry.setAttribute('size', new THREE.BufferAttribute(twinkleSizes, 1));
    
    const twinkleMaterial = new THREE.PointsMaterial({ 
      color: 0xffdd99, 
      size: 0.06, 
      transparent: true, 
      blending: THREE.AdditiveBlending
    });
    
    const twinklingStars = new THREE.Points(twinkleGeometry, twinkleMaterial);
    scene.add(twinklingStars);

    // ============================================
    // FLOATING DUST PARTICLES
    // ============================================
    const dustCount = 2000;
    const dustGeometry = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 30;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 10;
    }
    
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({ 
      color: 0x88aaff, 
      size: 0.02, 
      transparent: true, 
      opacity: 0.3,
      blending: THREE.AdditiveBlending
    });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dust);

    // ============================================
    // NEBULA CLOUDS - Volumetric effect
    // ============================================
    const cloudCount = 1500;
    const cloudGeometry = new THREE.BufferGeometry();
    const cloudPositions = new Float32Array(cloudCount * 3);
    const cloudColors = new Float32Array(cloudCount * 3);
    
    for (let i = 0; i < cloudCount; i++) {
      const radius = 12 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      cloudPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      cloudPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.4;
      cloudPositions[i * 3 + 2] = radius * Math.cos(phi) - 5;
      
      // Nebula colors - purples, blues, pinks
      const nebulaType = Math.random();
      if (nebulaType < 0.4) {
        cloudColors[i * 3] = 0.5 + Math.random() * 0.3;
        cloudColors[i * 3 + 1] = 0.3 + Math.random() * 0.3;
        cloudColors[i * 3 + 2] = 0.8 + Math.random() * 0.2;
      } else if (nebulaType < 0.7) {
        cloudColors[i * 3] = 0.7 + Math.random() * 0.3;
        cloudColors[i * 3 + 1] = 0.4 + Math.random() * 0.3;
        cloudColors[i * 3 + 2] = 0.6 + Math.random() * 0.3;
      } else {
        cloudColors[i * 3] = 0.8 + Math.random() * 0.2;
        cloudColors[i * 3 + 1] = 0.5 + Math.random() * 0.3;
        cloudColors[i * 3 + 2] = 0.7 + Math.random() * 0.3;
      }
    }
    
    cloudGeometry.setAttribute('position', new THREE.BufferAttribute(cloudPositions, 3));
    cloudGeometry.setAttribute('color', new THREE.BufferAttribute(cloudColors, 3));
    
    const cloudMaterial = new THREE.PointsMaterial({ 
      size: 0.15, 
      vertexColors: true, 
      transparent: true, 
      opacity: 0.2,
      blending: THREE.AdditiveBlending
    });
    const clouds = new THREE.Points(cloudGeometry, cloudMaterial);
    scene.add(clouds);

    // ============================================
    // FLOATING GEOMETRY - Abstract shapes
    // ============================================
    const shapes = [];
    const shapeGeometries = [
      new THREE.IcosahedronGeometry(0.3, 0),
      new THREE.DodecahedronGeometry(0.28, 0),
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.TorusKnotGeometry(0.25, 0.08, 80, 10, 2, 3),
      new THREE.TorusGeometry(0.3, 0.06, 48, 96)
    ];
    
    const shapeColors = [0x6366f1, 0x8b5cf6, 0x06b6d4, 0x10b981, 0xf59e0b, 0xec4899];
    
    for (let i = 0; i < 35; i++) {
      const geo = shapeGeometries[Math.floor(Math.random() * shapeGeometries.length)];
      const material = new THREE.MeshStandardMaterial({
        color: shapeColors[Math.floor(Math.random() * shapeColors.length)],
        emissive: 0x1a0a3a,
        emissiveIntensity: 0.15,
        metalness: 0.6,
        roughness: 0.3,
        transparent: true,
        opacity: 0.7
      });
      
      const mesh = new THREE.Mesh(geo, material);
      
      const orbitRadius = 4.5 + Math.random() * 3;
      const orbitAngle = Math.random() * Math.PI * 2;
      
      mesh.position.x = Math.cos(orbitAngle) * orbitRadius;
      mesh.position.y = (Math.random() - 0.5) * 3;
      mesh.position.z = Math.sin(orbitAngle) * orbitRadius - 4;
      
      mesh.userData = {
        orbitSpeed: 0.001 + Math.random() * 0.004,
        rotSpeedX: 0.003 + Math.random() * 0.008,
        rotSpeedY: 0.004 + Math.random() * 0.01,
        rotSpeedZ: 0.002 + Math.random() * 0.007,
        orbitRadius: orbitRadius,
        orbitAngle: orbitAngle,
        floatSpeed: 0.5 + Math.random() * 1,
        floatPhase: Math.random() * Math.PI * 2
      };
      
      scene.add(mesh);
      shapes.push(mesh);
    }

    // ============================================
    // CENTER ENERGY CORE
    // ============================================
    const coreMaterial1 = new THREE.MeshStandardMaterial({
      color: 0x5e3bff,
      emissive: 0x3b1aff,
      emissiveIntensity: 0.5,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true
    });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.85, 64, 64), coreMaterial1);
    scene.add(core);
    
    // Inner core
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x6366f1,
      emissiveIntensity: 0.7,
      metalness: 0.9,
      roughness: 0.1
    });
    const innerCore = new THREE.Mesh(new THREE.SphereGeometry(0.55, 48, 48), innerCoreMat);
    scene.add(innerCore);
    
    // Glow aura
    const auraMat = new THREE.MeshPhongMaterial({
      color: 0x7c3aed,
      emissive: 0x5b21b6,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.3
    });
    const aura = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), auraMat);
    scene.add(aura);

    // ============================================
    // ORBITING PARTICLES AROUND CORE
    // ============================================
    const orbitParticles = [];
    for (let i = 0; i < 180; i++) {
      const particleMat = new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        emissive: 0x8b5cf6,
        emissiveIntensity: 0.4
      });
      const particle = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), particleMat);
      
      const radius = 1.3;
      const angle = (i / 180) * Math.PI * 2;
      const yOffset = Math.sin(angle * 2) * 0.3;
      
      particle.position.x = Math.cos(angle) * radius;
      particle.position.y = yOffset;
      particle.position.z = Math.sin(angle) * radius;
      
      particle.userData = {
        radius: radius,
        angle: angle,
        speed: 0.01,
        yAmp: 0.3,
        yFreq: 2
      };
      
      scene.add(particle);
      orbitParticles.push(particle);
    }

    // ============================================
    // RINGS SYSTEM
    // ============================================
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.3,
      metalness: 0.7,
      transparent: true,
      opacity: 0.6
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.05, 128, 400), ring1Mat);
    ring1.rotation.x = Math.PI / 2 + 0.1;
    scene.add(ring1);
    
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.25,
      metalness: 0.6,
      transparent: true,
      opacity: 0.5
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.04, 128, 400), ring2Mat);
    ring2.rotation.x = Math.PI / 2 + 0.25;
    ring2.rotation.z = 0.2;
    scene.add(ring2);
    
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0xec4899,
      emissive: 0xdb2777,
      emissiveIntensity: 0.2,
      metalness: 0.5,
      transparent: true,
      opacity: 0.4
    });
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.03, 128, 400), ring3Mat);
    ring3.rotation.x = Math.PI / 2 + 0.4;
    ring3.rotation.z = -0.15;
    scene.add(ring3);

    // ============================================
    // SPARKLE PARTICLES (Animated brightness)
    // ============================================
    const sparkleCount = 400;
    const sparkleGeometry = new THREE.BufferGeometry();
    const sparklePositions = new Float32Array(sparkleCount * 3);
    
    for (let i = 0; i < sparkleCount; i++) {
      const radius = 6 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      sparklePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      sparklePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.5;
      sparklePositions[i * 3 + 2] = radius * Math.cos(phi) - 4;
    }
    
    sparkleGeometry.setAttribute('position', new THREE.BufferAttribute(sparklePositions, 3));
    const sparkleMaterial = new THREE.PointsMaterial({
      color: 0xffdd88,
      size: 0.035,
      transparent: true,
      blending: THREE.AdditiveBlending
    });
    const sparkles = new THREE.Points(sparkleGeometry, sparkleMaterial);
    scene.add(sparkles);

    // ============================================
    // MOUSE INTERACTION
    // ============================================
    let mouseX = 0;
    let targetX = 0;
    
    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetX = mouseX * 0.3;
    };
    
    window.addEventListener('mousemove', handleMouseMove);

    // ============================================
    // ANIMATION LOOP
    // ============================================
    let time = 0;
    
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.016;
      
      // Rotate star field
      stars.rotation.y += 0.0002;
      stars.rotation.x = Math.sin(time * 0.05) * 0.03;
      twinklingStars.rotation.y -= 0.00015;
      clouds.rotation.y += 0.0001;
      dust.rotation.y += 0.00005;
      sparkles.rotation.y += 0.0003;
      
      // Animate floating shapes
      shapes.forEach(shape => {
        shape.userData.orbitAngle += shape.userData.orbitSpeed;
        const rad = shape.userData.orbitRadius;
        shape.position.x = Math.cos(shape.userData.orbitAngle) * rad;
        shape.position.z = Math.sin(shape.userData.orbitAngle) * rad - 4;
        shape.position.y = Math.sin(time * shape.userData.floatSpeed + shape.userData.floatPhase) * 0.5;
        
        shape.rotation.x += shape.userData.rotSpeedX;
        shape.rotation.y += shape.userData.rotSpeedY;
        shape.rotation.z += shape.userData.rotSpeedZ;
      });
      
      // Animate orbiting particles
      orbitParticles.forEach(p => {
        p.userData.angle += p.userData.speed;
        const rad = p.userData.radius;
        p.position.x = Math.cos(p.userData.angle) * rad;
        p.position.z = Math.sin(p.userData.angle) * rad;
        p.position.y = Math.sin(p.userData.angle * 2) * 0.3;
      });
      
      // Animate rings
      ring1.rotation.z += 0.0015;
      ring2.rotation.z -= 0.001;
      ring3.rotation.z += 0.0008;
      ring1.rotation.x = Math.PI / 2 + 0.1 + Math.sin(time * 0.2) * 0.03;
      ring2.rotation.x = Math.PI / 2 + 0.25 + Math.cos(time * 0.17) * 0.02;
      ring3.rotation.x = Math.PI / 2 + 0.4 + Math.sin(time * 0.14) * 0.02;
      
      // Pulsing effects
      const pulse = 0.4 + Math.sin(time * 2) * 0.15;
      centerLight.intensity = pulse;
      coreMaterial1.emissiveIntensity = 0.5 + Math.sin(time * 2.5) * 0.15;
      innerCoreMat.emissiveIntensity = 0.7 + Math.sin(time * 3) * 0.2;
      aura.scale.setScalar(1 + Math.sin(time * 2.2) * 0.05);
      
      // Warm fill light pulsing
      warmFill.intensity = 0.5 + Math.sin(time * 0.8) * 0.1;
      purpleLight.intensity = 0.35 + Math.sin(time * 1.2) * 0.1;
      
      // Camera movement
      camera.position.x += (targetX - camera.position.x) * 0.03;
      camera.lookAt(0, 0, -1);
      
      renderer.render(scene, camera);
    };
    
    animate();
    
    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container) {
        while (container.firstChild) {
          container.removeChild(container.firstChild);
        }
      }
    };
  }, []);
  
  return React.createElement('div', {
    ref: containerRef,
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    }
  });
};

export default ThreeBackground;