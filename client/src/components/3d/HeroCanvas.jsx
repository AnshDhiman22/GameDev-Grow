import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

export default function HeroCanvas() {
  const mountRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Check WebGL availability
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return; // Silent fallback to CSS grid

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      currentMount.clientWidth / currentMount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    currentMount.appendChild(renderer.domElement);

    // Group for mouse tilt interaction
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Hero Geometric Core (Icosahedron Wireframe with Inner Glow)
    const geometry = new THREE.IcosahedronGeometry(7, 1);
    
    // Wireframe material with Lime accent
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: isDark ? 0xB7FF3C : 0x16A34A,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.35 : 0.6,
    });
    const wireframeMesh = new THREE.Mesh(geometry, wireframeMaterial);
    mainGroup.add(wireframeMesh);

    // Inner core with purple translucent facets
    const innerGeometry = new THREE.IcosahedronGeometry(5.2, 0);
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: isDark ? 0x8B5CF6 : 0x7C3AED,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.45 : 0.65,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    mainGroup.add(innerMesh);

    // Glowing vertex points
    const pointsMaterial = new THREE.PointsMaterial({
      color: isDark ? 0xB7FF3C : 0x15803D,
      size: 0.35,
      transparent: true,
      opacity: 0.85,
    });
    const pointsMesh = new THREE.Points(geometry, pointsMaterial);
    mainGroup.add(pointsMesh);

    // 2. Ambient Floating Cyber Particles
    const particleCount = 220;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 50;
      positions[i + 1] = (Math.random() - 0.5) * 50;
      positions[i + 2] = (Math.random() - 0.5) * 40;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: isDark ? 0x8B5CF6 : 0x6D28D9,
      size: 0.22,
      transparent: true,
      opacity: isDark ? 0.5 : 0.65,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Mouse movement interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      const windowHalfX = window.innerWidth / 2;
      const windowHalfY = window.innerHeight / 2;
      mouseX = (event.clientX - windowHalfX) * 0.0006;
      mouseY = (event.clientY - windowHalfY) * 0.0006;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize handler
    const handleResize = () => {
      if (!currentMount) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let isVisible = true;

    // Pause rendering if scrolled past hero
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(currentMount);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      // Smooth camera tilt towards mouse
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      mainGroup.rotation.y += 0.004;
      mainGroup.rotation.x += 0.002;
      mainGroup.rotation.z = targetX * 1.5;

      innerMesh.rotation.y -= 0.006;
      innerMesh.rotation.x -= 0.003;

      particles.rotation.y += 0.0008;

      camera.position.x += (targetX * 8 - camera.position.x) * 0.05;
      camera.position.y += (-targetY * 8 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      wireframeMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      pointsMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, [isDark]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-70 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
