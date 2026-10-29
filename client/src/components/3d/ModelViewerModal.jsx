import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, RotateCw, Box, Layers, Zap, X, ArrowUpRight, Cpu, ExternalLink, ShoppingCart, Briefcase } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { useTheme } from '../../context/ThemeContext';

export default function ModelViewerModal({ asset, isOpen, onClose }) {
  const mountRef = useRef(null);
  const { isDark } = useTheme();
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [shadingMode, setShadingMode] = useState('pbr'); // 'pbr', 'normals', 'wireframe'

  const sceneRef = useRef(null);
  const meshRef = useRef(null);
  const wireframeMeshRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isOpen || !mountRef.current || !asset) return;

    const mount = mountRef.current;
    const width = mount.clientWidth;
    const height = mount.clientHeight || 400;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const isLightMode = !isDark;
    scene.background = new THREE.Color(isLightMode ? 0xF8FAFC : 0x090A0F);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2, 7);
    cameraRef.current = camera;

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, isLightMode ? 1.0 : 0.7);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(isLightMode ? 0x16A34A : 0xB7FF3C, 2.0);
    mainLight.position.set(5, 10, 7);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0x8B5CF6, 2.5);
    rimLight.position.set(-5, -5, -5);
    scene.add(rimLight);

    // 3. Grid Floor helper
    const gridHelper = new THREE.GridHelper(
      10,
      20,
      isLightMode ? 0x16A34A : 0xB7FF3C,
      isLightMode ? 0xCBD5E1 : 0x232936
    );
    gridHelper.position.y = -2;
    scene.add(gridHelper);

    // 4. Create Geometry based on asset type
    let geometry;
    switch (asset.viewerGeometry) {
      case 'weapon':
        geometry = new THREE.BoxGeometry(3.5, 0.8, 0.4);
        break;
      case 'robot':
        geometry = new THREE.CylinderGeometry(1.2, 1.6, 3, 16);
        break;
      case 'blade':
        geometry = new THREE.ConeGeometry(0.8, 4, 8);
        break;
      case 'torus':
        geometry = new THREE.TorusKnotGeometry(1.4, 0.45, 100, 16);
        break;
      case 'cylinder':
        geometry = new THREE.CylinderGeometry(1.2, 1.2, 3.2, 12);
        break;
      case 'sphere':
        geometry = new THREE.DodecahedronGeometry(1.8, 1);
        break;
      default:
        geometry = new THREE.BoxGeometry(2.2, 2.2, 2.2);
    }

    // Material
    const material = new THREE.MeshStandardMaterial({
      color: 0x1E2532,
      metalness: 0.85,
      roughness: 0.25,
      wireframe: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    meshRef.current = mesh;
    scene.add(mesh);

    // Wireframe Overlay
    const wireMat = new THREE.MeshBasicMaterial({
      color: isLightMode ? 0x16A34A : 0xB7FF3C,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const wireMesh = new THREE.Mesh(geometry, wireMat);
    wireframeMeshRef.current = wireMesh;
    mesh.add(wireMesh);

    // 5. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    rendererRef.current = renderer;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Mouse Drag Rotation Controls
    const onMouseDown = (e) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDraggingRef.current || !meshRef.current) return;
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      meshRef.current.rotation.y += deltaX * 0.01;
      meshRef.current.rotation.x += deltaY * 0.01;

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    // Zoom with scroll wheel
    const onWheel = (e) => {
      e.preventDefault();
      camera.position.z = Math.max(3, Math.min(14, camera.position.z + e.deltaY * 0.005));
    };

    // Touch support for mobile
    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e) => {
      if (!isDraggingRef.current || !meshRef.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePositionRef.current.x;
      const deltaY = e.touches[0].clientY - previousMousePositionRef.current.y;

      meshRef.current.rotation.y += deltaX * 0.01;
      meshRef.current.rotation.x += deltaY * 0.01;

      previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => {
      isDraggingRef.current = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    dom.addEventListener('wheel', onWheel, { passive: false });
    dom.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Animation loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (autoRotate && meshRef.current && !isDraggingRef.current) {
        meshRef.current.rotation.y += 0.008;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      dom.removeEventListener('wheel', onWheel);
      dom.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      wireMat.dispose();
      renderer.dispose();
    };
  }, [isOpen, asset, isDark]);

  // Update wireframe / shading mode
  useEffect(() => {
    if (!meshRef.current || !wireframeMeshRef.current) return;

    if (shadingMode === 'wireframe') {
      meshRef.current.material.wireframe = true;
      meshRef.current.material.color.setHex(0xB7FF3C);
      wireframeMeshRef.current.visible = false;
    } else if (shadingMode === 'normals') {
      meshRef.current.material.wireframe = false;
      meshRef.current.material.color.setHex(0x8B5CF6);
      wireframeMeshRef.current.visible = true;
      wireframeMeshRef.current.material.color.setHex(0xB7FF3C);
    } else {
      // PBR Shading
      meshRef.current.material.wireframe = false;
      meshRef.current.material.color.setHex(0x1E2532);
      wireframeMeshRef.current.visible = wireframe;
      wireframeMeshRef.current.material.color.setHex(0xB7FF3C);
    }
  }, [shadingMode, wireframe]);

  if (!asset) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={asset.title} maxWidth="max-w-5xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 3D Viewport */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden border border-[#232936] bg-[#090A0F]">
            {/* Three.js canvas mount */}
            <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

            {/* Viewport UI Overlays */}
            <div className="absolute top-3 left-3 flex flex-wrap gap-2 pointer-events-none">
              <Badge variant="lime" dot size="xs">
                Interactive 3D Preview
              </Badge>
              <Badge variant="default" size="xs">
                Drag to Orbit / Scroll to Zoom
              </Badge>
            </div>

            {/* Control Bar */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-[#11141B]/90 backdrop-blur-md px-3 py-2 rounded-lg border border-[#232936]">
              {/* Shading mode selectors */}
              <div className="flex items-center gap-1.5 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setShadingMode('pbr')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    shadingMode === 'pbr'
                      ? 'bg-[#B7FF3C] text-[#090A0F] font-bold'
                      : 'text-[#A1A8B5] hover:text-white bg-[#171B24]'
                  }`}
                >
                  PBR Shaded
                </button>
                <button
                  type="button"
                  onClick={() => setShadingMode('normals')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    shadingMode === 'normals'
                      ? 'bg-[#8B5CF6] text-white font-bold'
                      : 'text-[#A1A8B5] hover:text-white bg-[#171B24]'
                  }`}
                >
                  Material Core
                </button>
                <button
                  type="button"
                  onClick={() => setShadingMode('wireframe')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    shadingMode === 'wireframe'
                      ? 'bg-[#B7FF3C] text-[#090A0F] font-bold'
                      : 'text-[#A1A8B5] hover:text-white bg-[#171B24]'
                  }`}
                >
                  Wireframe
                </button>
              </div>

              {/* Auto rotate toggle */}
              <button
                type="button"
                onClick={() => setAutoRotate(!autoRotate)}
                className={`p-1.5 rounded transition-colors ${
                  autoRotate ? 'text-[#B7FF3C] bg-[#B7FF3C]/10' : 'text-[#A1A8B5] bg-[#171B24]'
                }`}
                title="Toggle Auto Rotation"
              >
                <RotateCw className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Technical Specs & Inquiry */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="purple" size="xs">
                {asset.category}
              </Badge>
              <span className="text-xs font-mono text-[#A1A8B5]">Style: {asset.artStyle}</span>
            </div>

            <p className="text-sm text-[#A1A8B5] leading-relaxed mb-6">
              {asset.description}
            </p>

            {/* Technical Parameters Table */}
            <div className="bg-[#171B24] rounded-xl p-4 border border-[#232936] space-y-3 font-mono text-xs mb-6">
              <div className="flex justify-between pb-2 border-b border-[#232936]">
                <span className="text-[#A1A8B5]">Polygon Budget:</span>
                <span className="text-[#B7FF3C] font-semibold">{asset.polyCount}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-[#232936]">
                <span className="text-[#A1A8B5]">Texture Maps:</span>
                <span className="text-[#F5F7FA]">{asset.textureResolution}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-[#232936]">
                <span className="text-[#A1A8B5]">Engine Support:</span>
                <span className="text-[#F5F7FA]">{asset.engineCompatibility}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A8B5]">File Formats:</span>
                <span className="text-[#B7FF3C]">{asset.formats.join('  ')}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {asset.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#11141B] border border-[#232936] text-[#A1A8B5]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-[#232936] flex flex-col gap-2.5">
            {/* Store Purchase Redirect for Our Assets */}
            {!asset.isClientAsset && asset.storeUrl && (
              <a
                href={asset.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#B7FF3C] text-[#090A0F] font-heading font-extrabold text-xs uppercase tracking-wider hover:bg-[#a6ec31] shadow-[0_0_20px_rgba(183,255,60,0.35)] transition-all cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{asset.isFree ? 'Download Free on Asset Store' : `Buy on ${asset.storeName || 'Asset Store'} (${asset.price})`}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {/* Custom Commission Button for Client Work or Customization */}
            <Button
              to="/contact"
              state={{
                preselectedService: '3D Modeling',
                inquirySubject: asset.isClientAsset
                  ? `Client Commission Inquiry: Similar to ${asset.title}`
                  : `Customization Inquiry: ${asset.title}`,
              }}
              variant={asset.isClientAsset ? 'primary' : 'outline'}
              size="md"
              icon={asset.isClientAsset ? Briefcase : ArrowUpRight}
              className="w-full"
            >
              {asset.isClientAsset ? 'Commission Similar 3D Assets' : 'Inquire About Customization'}
            </Button>
            <p className="text-[11px] text-center font-mono text-[#A1A8B5]">
              {asset.isClientAsset
                ? `Delivered for ${asset.clientName} under exclusive project contract.`
                : 'Need this adapted, re-textured, or rigged for your game engine? Let’s talk.'}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
}
