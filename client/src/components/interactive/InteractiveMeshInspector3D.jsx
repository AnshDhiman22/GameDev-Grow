import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, Layers, RotateCw, Sparkles, Box, Sun, Shield } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function InteractiveMeshInspector3D({
  className = '',
  initialGeometry = 'core',
  accentColor = 0xB7FF3C,
}) {
  const mountRef = useRef(null);
  const { isDark } = useTheme();
  const [wireframeOnly, setWireframeOnly] = useState(false);
  const [geoMode, setGeoMode] = useState(initialGeometry); // 'core', 'knot', 'crystal', 'cube'
  const [autoRotate, setAutoRotate] = useState(true);
  const [lightPreset, setLightPreset] = useState('neon'); // 'neon', 'studio', 'cyber'
  const [telemetry, setTelemetry] = useState({
    vertices: 2420,
    triangles: 4800,
    fps: 60,
  });

  // Three.js internal references
  const sceneRef = useRef(null);
  const meshGroupRef = useRef(null);
  const rendererRef = useRef(null);
  const frameIdRef = useRef(null);
  const lightsRef = useRef({});

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Check WebGL availability
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight || 340;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;
    mount.appendChild(renderer.domElement);

    // 3. Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xB7FF3C, 2.5);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8B5CF6, 3.5, 20);
    rimLight.position.set(-5, -3, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x38BDF8, 1.8, 15);
    fillLight.position.set(0, 4, -4);
    scene.add(fillLight);

    lightsRef.current = { ambientLight, keyLight, rimLight, fillLight };

    // 4. Main Mesh Group
    const meshGroup = new THREE.Group();
    meshGroupRef.current = meshGroup;
    scene.add(meshGroup);

    // Grid Floor
    const gridHelper = new THREE.GridHelper(
      10,
      20,
      isDark ? 0xB7FF3C : 0x16A34A,
      isDark ? 0x232936 : 0xCBD5E1
    );
    gridHelper.position.y = -2.5;
    scene.add(gridHelper);

    // 5. Build Initial Geometry
    updateGeometry(geoMode, wireframeOnly, meshGroup);

    // 6. Interactive Drag Controls
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isDragging = true;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging || !meshGroupRef.current) return;
      const deltaX = e.clientX - prevMousePos.x;
      const deltaY = e.clientY - prevMousePos.y;

      meshGroupRef.current.rotation.y += deltaX * 0.008;
      meshGroupRef.current.rotation.x += deltaY * 0.008;

      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    // Touch support
    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e) => {
      if (!isDragging || !meshGroupRef.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMousePos.x;
      const deltaY = e.touches[0].clientY - prevMousePos.y;

      meshGroupRef.current.rotation.y += deltaX * 0.008;
      meshGroupRef.current.rotation.x += deltaY * 0.008;

      prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    dom.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // 7. Resize handler
    const handleResize = () => {
      if (!mount || !renderer || !camera) return;
      const newWidth = mount.clientWidth;
      const newHeight = mount.clientHeight || 340;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // 8. Animation Loop
    let lastTime = performance.now();
    let frames = 0;

    const animate = (time) => {
      frameIdRef.current = requestAnimationFrame(animate);

      // FPS Calculation
      frames++;
      if (time > lastTime + 1000) {
        setTelemetry((prev) => ({
          ...prev,
          fps: Math.round((frames * 1000) / (time - lastTime)),
        }));
        lastTime = time;
        frames = 0;
      }

      if (autoRotate && meshGroupRef.current && !isDragging) {
        meshGroupRef.current.rotation.y += 0.008;
        meshGroupRef.current.rotation.x += 0.003;
      }

      renderer.render(scene, camera);
    };

    frameIdRef.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current);
      window.removeEventListener('resize', handleResize);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      dom.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isDark]);

  // Update geometry helper
  const updateGeometry = (type, wireframe, group) => {
    if (!group) return;

    // Clear existing meshes
    while (group.children.length > 0) {
      const obj = group.children[0];
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
      group.remove(obj);
    }

    let geom;
    let tris = 0;
    let verts = 0;

    if (type === 'core') {
      geom = new THREE.IcosahedronGeometry(2.2, 1);
      verts = 42;
      tris = 80;
    } else if (type === 'knot') {
      geom = new THREE.TorusKnotGeometry(1.4, 0.45, 64, 16);
      verts = 1088;
      tris = 2048;
    } else if (type === 'crystal') {
      geom = new THREE.OctahedronGeometry(2.3, 0);
      verts = 6;
      tris = 8;
    } else {
      geom = new THREE.BoxGeometry(2.4, 2.4, 2.4, 4, 4, 4);
      verts = 150;
      tris = 192;
    }

    setTelemetry((prev) => ({
      ...prev,
      vertices: verts,
      triangles: tris,
    }));

    // Solid PBR Material
    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x181C26,
      metalness: 0.85,
      roughness: 0.25,
      wireframe: false,
    });

    const mesh = new THREE.Mesh(geom, solidMat);
    group.add(mesh);

    // Glowing Wireframe Overlay
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xB7FF3C,
      wireframe: true,
      transparent: true,
      opacity: wireframe ? 0.95 : 0.45,
    });
    const wireMesh = new THREE.Mesh(geom, wireMat);
    group.add(wireMesh);

    // Vertex points if wireframe only
    if (wireframe) {
      const pointsMat = new THREE.PointsMaterial({
        color: 0x8B5CF6,
        size: 0.12,
        transparent: true,
        opacity: 0.9,
      });
      const points = new THREE.Points(geom, pointsMat);
      group.add(points);
    }
  };

  // Re-run geometry change when user toggles
  const handleGeoSwitch = (newGeo) => {
    setGeoMode(newGeo);
    updateGeometry(newGeo, wireframeOnly, meshGroupRef.current);
  };

  const handleWireframeToggle = () => {
    const nextState = !wireframeOnly;
    setWireframeOnly(nextState);
    updateGeometry(geoMode, nextState, meshGroupRef.current);
  };

  const handleLightPreset = (preset) => {
    setLightPreset(preset);
    const { keyLight, rimLight } = lightsRef.current;
    if (!keyLight || !rimLight) return;

    if (preset === 'neon') {
      keyLight.color.setHex(0xB7FF3C);
      rimLight.color.setHex(0x8B5CF6);
    } else if (preset === 'studio') {
      keyLight.color.setHex(0xFFFFFF);
      rimLight.color.setHex(0xF59E0B);
    } else {
      keyLight.color.setHex(0x06B6D4);
      rimLight.color.setHex(0xEC4899);
    }
  };

  return (
    <div className={`relative bg-[#171B24] border border-[#232936] rounded-3xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden ${className}`}>
      
      {/* Top HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#232936] relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#B7FF3C] animate-pulse" />
          <span className="font-heading font-extrabold text-xs uppercase tracking-wider text-white">
            3D Mesh Inspector // Real-Time
          </span>
        </div>

        {/* Geometry switcher pills */}
        <div className="inline-flex items-center gap-1 bg-[#11141B] p-1 rounded-xl border border-[#232936] font-mono text-[10px]">
          <button
            type="button"
            onClick={() => handleGeoSwitch('core')}
            className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
              geoMode === 'core' ? 'bg-[#B7FF3C] text-[#090A0F] font-bold' : 'text-[#A1A8B5] hover:text-white'
            }`}
          >
            Core
          </button>
          <button
            type="button"
            onClick={() => handleGeoSwitch('knot')}
            className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
              geoMode === 'knot' ? 'bg-[#B7FF3C] text-[#090A0F] font-bold' : 'text-[#A1A8B5] hover:text-white'
            }`}
          >
            Torus
          </button>
          <button
            type="button"
            onClick={() => handleGeoSwitch('crystal')}
            className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
              geoMode === 'crystal' ? 'bg-[#B7FF3C] text-[#090A0F] font-bold' : 'text-[#A1A8B5] hover:text-white'
            }`}
          >
            Crystal
          </button>
          <button
            type="button"
            onClick={() => handleGeoSwitch('cube')}
            className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
              geoMode === 'cube' ? 'bg-[#B7FF3C] text-[#090A0F] font-bold' : 'text-[#A1A8B5] hover:text-white'
            }`}
          >
            Cube
          </button>
        </div>
      </div>

      {/* 3D Viewport Canvas Container */}
      <div className="relative w-full h-[280px] sm:h-[320px] cursor-grab active:cursor-grabbing my-2 select-none">
        <div ref={mountRef} className="w-full h-full" />

        {/* Floating Telemetry Stamp in Viewport */}
        <div className="absolute top-3 left-3 bg-[#090A0F]/80 backdrop-blur-md border border-[#232936] rounded-xl p-2.5 font-mono text-[11px] text-[#A1A8B5] space-y-1 pointer-events-none">
          <div className="flex justify-between gap-4">
            <span>VERTS:</span>
            <span className="text-white font-bold">{telemetry.vertices.toLocaleString()}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>TRIS:</span>
            <span className="text-[#B7FF3C] font-bold">{telemetry.triangles.toLocaleString()}</span>
          </div>
          <div className="flex justify-between gap-4 border-t border-[#232936] pt-1">
            <span>FPS:</span>
            <span className="text-[#8B5CF6] font-bold">{telemetry.fps} FPS</span>
          </div>
        </div>

        {/* Drag Helper Notice */}
        <div className="absolute bottom-3 right-3 bg-[#090A0F]/70 backdrop-blur-xs border border-[#232936] rounded-lg px-2.5 py-1 font-mono text-[10px] text-[#A1A8B5] pointer-events-none flex items-center gap-1.5">
          <RotateCw className="w-3 h-3 text-[#B7FF3C] animate-spin" style={{ animationDuration: '6s' }} />
          <span>Click & Drag to Inspect 3D</span>
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#232936] text-xs font-mono">
        
        {/* Toggle Wireframe & AutoRotate */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleWireframeToggle}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border cursor-pointer transition-all ${
              wireframeOnly
                ? 'bg-[#B7FF3C]/15 border-[#B7FF3C] text-[#B7FF3C]'
                : 'bg-[#11141B] border-[#232936] text-[#A1A8B5] hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Wireframe</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border cursor-pointer transition-all ${
              autoRotate
                ? 'bg-[#8B5CF6]/15 border-[#8B5CF6] text-[#C4B5FD]'
                : 'bg-[#11141B] border-[#232936] text-[#A1A8B5] hover:text-white'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Auto Spin: {autoRotate ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Lighting preset */}
        <div className="flex items-center gap-1.5 text-[11px] text-[#A1A8B5]">
          <Sun className="w-3.5 h-3.5 text-[#B7FF3C]" />
          <span>Light:</span>
          {['neon', 'studio', 'cyber'].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => handleLightPreset(p)}
              className={`px-2 py-0.5 rounded cursor-pointer uppercase ${
                lightPreset === p ? 'bg-[#232936] text-white font-bold' : 'text-[#A1A8B5] hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
