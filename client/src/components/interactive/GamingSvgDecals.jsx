import React, { useState, useRef, useEffect } from 'react';

/**
 * Interactive 3D Isometric Game Controller SVG
 * Responds to mouse movement, button clicks, and hover with real-time 3D tilt & neon feedback
 */
export function Interactive3DControllerSVG({
  className = '',
  accentColor = '#B7FF3C',
  glowColor = '#8B5CF6',
  onButtonPress = () => {},
}) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activeBtn, setActiveBtn] = useState(null);
  const [stickPos, setStickPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: -y * 22, // rotateX
      y: x * 26,  // rotateY
    });

    setStickPos({
      x: x * 10,
      y: y * 10,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setStickPos({ x: 0, y: 0 });
    setActiveBtn(null);
  };

  const pressBtn = (btnName) => {
    setActiveBtn(btnName);
    onButtonPress(btnName);
    setTimeout(() => {
      setActiveBtn(null);
    }, 350);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative select-none transition-transform duration-200 ease-out cursor-pointer ${className}`}
      style={{
        perspective: '1000px',
      }}
    >
      <div
        className="w-full h-full transition-transform duration-150 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02, 1.02, 1.02)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <svg
          viewBox="0 0 460 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)]"
        >
          <defs>
            {/* Gradients for 3D Chiseled Controller Body */}
            <linearGradient id="bodyTopGrad" x1="230" y1="30" x2="230" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E232E" />
              <stop offset="50%" stopColor="#151820" />
              <stop offset="100%" stopColor="#0B0D12" />
            </linearGradient>

            <linearGradient id="bodyBevelGrad" x1="50" y1="30" x2="410" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2A303F" />
              <stop offset="50%" stopColor="#171A22" />
              <stop offset="100%" stopColor="#0E1015" />
            </linearGradient>

            <linearGradient id="gripLeftGrad" x1="40" y1="120" x2="130" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#232936" />
              <stop offset="70%" stopColor="#11141B" />
              <stop offset="100%" stopColor="#090A0F" />
            </linearGradient>

            <linearGradient id="gripRightGrad" x1="420" y1="120" x2="330" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#232936" />
              <stop offset="70%" stopColor="#11141B" />
              <stop offset="100%" stopColor="#090A0F" />
            </linearGradient>

            <linearGradient id="neonLimeHolo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B7FF3C" />
              <stop offset="100%" stopColor="#55D111" />
            </linearGradient>

            <linearGradient id="neonPurpleHolo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>

            <filter id="neonGlowLime" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="neonGlowPurple" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 3D Depth Extrusion Shadow Silhouette */}
          <path
            d="M 120 40 L 340 40 Q 380 40 405 75 L 435 180 Q 455 240 420 280 Q 385 305 345 270 L 305 230 Q 285 215 230 215 Q 175 215 155 230 L 115 270 Q 75 305 40 280 Q 5 240 25 180 L 55 75 Q 80 40 120 40 Z"
            fill="#050608"
            transform="translate(0, 14)"
          />

          {/* 3D Outer Bevel Rim */}
          <path
            d="M 120 38 L 340 38 Q 380 38 405 73 L 435 178 Q 455 238 420 278 Q 385 303 345 268 L 305 228 Q 285 213 230 213 Q 175 213 155 228 L 115 268 Q 75 303 40 278 Q 5 238 25 178 L 55 73 Q 80 38 120 38 Z"
            fill="url(#bodyBevelGrad)"
            stroke="#2E3545"
            strokeWidth="1.5"
          />

          {/* Main Top Faceplate with Cyber Cutouts */}
          <path
            d="M 124 44 L 336 44 Q 372 44 395 76 L 424 176 Q 442 232 410 270 Q 378 294 342 262 L 302 222 Q 280 206 230 206 Q 180 206 158 222 L 118 262 Q 82 294 50 270 Q 18 232 36 176 L 65 76 Q 88 44 124 44 Z"
            fill="url(#bodyTopGrad)"
            stroke="#3B4459"
            strokeWidth="1.2"
          />

          {/* Ergonomic Rubber Grips with Micro Textures */}
          <path
            d="M 45 140 Q 28 190 42 245 Q 60 275 88 265 L 105 235 L 75 145 Z"
            fill="url(#gripLeftGrad)"
            stroke="#232936"
            strokeWidth="1"
          />
          <path
            d="M 415 140 Q 432 190 418 245 Q 400 275 372 265 L 355 235 L 385 145 Z"
            fill="url(#gripRightGrad)"
            stroke="#232936"
            strokeWidth="1"
          />

          {/* Grip Tread lines */}
          <line x1="50" y1="180" x2="70" y2="190" stroke="#1F2430" strokeWidth="2" />
          <line x1="53" y1="200" x2="75" y2="210" stroke="#1F2430" strokeWidth="2" />
          <line x1="58" y1="220" x2="80" y2="230" stroke="#1F2430" strokeWidth="2" />

          <line x1="410" y1="180" x2="390" y2="190" stroke="#1F2430" strokeWidth="2" />
          <line x1="407" y1="200" x2="385" y2="210" stroke="#1F2430" strokeWidth="2" />
          <line x1="402" y1="220" x2="380" y2="230" stroke="#1F2430" strokeWidth="2" />

          {/* L1 & R1 Top Bumpers / Shoulder Triggers */}
          <path
            d="M 110 32 Q 130 20 180 20 L 195 38 L 115 38 Z"
            fill="#171A22"
            stroke={activeBtn === 'L1' ? '#B7FF3C' : '#323A4D'}
            strokeWidth="1.5"
            className="transition-colors hover:fill-[#2A3040]"
            onClick={() => pressBtn('L1')}
          />
          <text x="145" y="32" fill="#A1A8B5" fontSize="8" fontFamily="monospace" fontWeight="bold">L1</text>

          <path
            d="M 350 32 Q 330 20 280 20 L 265 38 L 345 38 Z"
            fill="#171A22"
            stroke={activeBtn === 'R1' ? '#B7FF3C' : '#323A4D'}
            strokeWidth="1.5"
            className="transition-colors hover:fill-[#2A3040]"
            onClick={() => pressBtn('R1')}
          />
          <text x="305" y="32" fill="#A1A8B5" fontSize="8" fontFamily="monospace" fontWeight="bold">R1</text>

          {/* CENTRAL OLED DISPLAY PANEL */}
          <rect
            x="175"
            y="70"
            width="110"
            height="55"
            rx="8"
            fill="#090B10"
            stroke="#2B3242"
            strokeWidth="1.5"
          />
          {/* OLED Screen Border Glow */}
          <rect
            x="178"
            y="73"
            width="104"
            height="49"
            rx="6"
            fill="#0D1017"
            stroke="#8B5CF6"
            strokeOpacity="0.4"
          />

          {/* OLED Screen Content */}
          <g transform="translate(182, 78)">
            {/* Studio Tag & FPS readout */}
            <text x="4" y="10" fill="#B7FF3C" fontSize="7.5" fontFamily="monospace" fontWeight="bold" letterSpacing="0.5">
              GAMEDEV::GROW
            </text>
            <circle cx="86" cy="7" r="2.5" fill="#B7FF3C" className="animate-ping" opacity="0.8" />
            <circle cx="86" cy="7" r="2" fill="#B7FF3C" />

            <text x="4" y="22" fill="#A1A8B5" fontSize="7" fontFamily="monospace">
              ENGINE::60_FPS
            </text>
            <text x="65" y="22" fill="#8B5CF6" fontSize="7" fontFamily="monospace" fontWeight="bold">
              [LOW_LAT]
            </text>

            {/* Live Audio / Frequency visualizer bar */}
            <rect x="4" y="28" width="4" height="10" rx="1" fill="#B7FF3C" />
            <rect x="10" y="32" width="4" height="6" rx="1" fill="#B7FF3C" />
            <rect x="16" y="27" width="4" height="11" rx="1" fill="#8B5CF6" />
            <rect x="22" y="30" width="4" height="8" rx="1" fill="#8B5CF6" />
            <rect x="28" y="26" width="4" height="12" rx="1" fill="#B7FF3C" />
            <rect x="34" y="31" width="4" height="7" rx="1" fill="#B7FF3C" />
            <rect x="40" y="29" width="4" height="9" rx="1" fill="#8B5CF6" />
            
            {/* Status indicator */}
            <text x="50" y="38" fill={activeBtn ? '#B7FF3C' : '#C4B5FD'} fontSize="7" fontFamily="monospace" fontWeight="bold">
              {activeBtn ? `KEY:${activeBtn}` : 'READY::OK'}
            </text>
          </g>

          {/* D-PAD (Directional Pad) with 3D Depth */}
          <g transform="translate(105, 115)">
            {/* D-Pad Base Well */}
            <circle cx="35" cy="35" r="42" fill="#0C0E14" stroke="#232936" strokeWidth="1" />
            
            {/* D-Pad Cross Body */}
            <path
              d="M 23 4 L 47 4 L 47 23 L 66 23 L 66 47 L 47 47 L 47 66 L 23 66 L 23 47 L 4 47 L 4 23 L 23 23 Z"
              fill="#181C26"
              stroke="#2E374A"
              strokeWidth="1.5"
            />
            {/* D-Pad Bevel Highlights */}
            <polygon points="23,4 47,4 43,10 27,10" fill="#2E374A" />
            <polygon points="4,23 23,23 23,27 10,27" fill="#242B3A" />
            
            {/* UP Button */}
            <g onClick={() => pressBtn('UP')} className="cursor-pointer">
              <path
                d="M 31 16 L 35 10 L 39 16 Z"
                fill={activeBtn === 'UP' ? '#B7FF3C' : '#717C94'}
                filter={activeBtn === 'UP' ? 'url(#neonGlowLime)' : 'none'}
              />
            </g>

            {/* DOWN Button */}
            <g onClick={() => pressBtn('DOWN')} className="cursor-pointer">
              <path
                d="M 31 54 L 35 60 L 39 54 Z"
                fill={activeBtn === 'DOWN' ? '#B7FF3C' : '#717C94'}
                filter={activeBtn === 'DOWN' ? 'url(#neonGlowLime)' : 'none'}
              />
            </g>

            {/* LEFT Button */}
            <g onClick={() => pressBtn('LEFT')} className="cursor-pointer">
              <path
                d="M 16 31 L 10 35 L 16 39 Z"
                fill={activeBtn === 'LEFT' ? '#B7FF3C' : '#717C94'}
                filter={activeBtn === 'LEFT' ? 'url(#neonGlowLime)' : 'none'}
              />
            </g>

            {/* RIGHT Button */}
            <g onClick={() => pressBtn('RIGHT')} className="cursor-pointer">
              <path
                d="M 54 31 L 60 35 L 54 39 Z"
                fill={activeBtn === 'RIGHT' ? '#B7FF3C' : '#717C94'}
                filter={activeBtn === 'RIGHT' ? 'url(#neonGlowLime)' : 'none'}
              />
            </g>

            {/* D-Pad Center Indent */}
            <circle cx="35" cy="35" r="5" fill="#11141B" />
          </g>

          {/* ACTION BUTTONS (X, Y, A, B / Gaming Layout) */}
          <g transform="translate(290, 115)">
            {/* Action Buttons Well */}
            <circle cx="45" cy="35" r="42" fill="#0C0E14" stroke="#232936" strokeWidth="1" />

            {/* TOP BUTTON (Y / Triangle) */}
            <g onClick={() => pressBtn('Y')} className="cursor-pointer">
              <circle cx="45" cy="14" r="11" fill="#181C26" stroke="#2D3546" strokeWidth="1.5" />
              <circle
                cx="45"
                cy="14"
                r="9.5"
                fill={activeBtn === 'Y' ? '#8B5CF6' : '#141720'}
                filter={activeBtn === 'Y' ? 'url(#neonGlowPurple)' : 'none'}
              />
              <text x="45" y="17.5" fill={activeBtn === 'Y' ? '#FFFFFF' : '#A78BFA'} fontSize="10" fontFamily="sans-serif" fontWeight="900" textAnchor="middle">
                Y
              </text>
            </g>

            {/* RIGHT BUTTON (B / Circle) */}
            <g onClick={() => pressBtn('B')} className="cursor-pointer">
              <circle cx="68" cy="35" r="11" fill="#181C26" stroke="#2D3546" strokeWidth="1.5" />
              <circle
                cx="68"
                cy="35"
                r="9.5"
                fill={activeBtn === 'B' ? '#FF4444' : '#141720'}
                filter={activeBtn === 'B' ? 'url(#neonGlowPurple)' : 'none'}
              />
              <text x="68" y="38.5" fill={activeBtn === 'B' ? '#FFFFFF' : '#F87171'} fontSize="10" fontFamily="sans-serif" fontWeight="900" textAnchor="middle">
                B
              </text>
            </g>

            {/* BOTTOM BUTTON (A / Cross) */}
            <g onClick={() => pressBtn('A')} className="cursor-pointer">
              <circle cx="45" cy="56" r="11" fill="#181C26" stroke="#2D3546" strokeWidth="1.5" />
              <circle
                cx="45"
                cy="56"
                r="9.5"
                fill={activeBtn === 'A' ? '#B7FF3C' : '#141720'}
                filter={activeBtn === 'A' ? 'url(#neonGlowLime)' : 'none'}
              />
              <text x="45" y="59.5" fill={activeBtn === 'A' ? '#090A0F' : '#B7FF3C'} fontSize="10" fontFamily="sans-serif" fontWeight="900" textAnchor="middle">
                A
              </text>
            </g>

            {/* LEFT BUTTON (X / Square) */}
            <g onClick={() => pressBtn('X')} className="cursor-pointer">
              <circle cx="22" cy="35" r="11" fill="#181C26" stroke="#2D3546" strokeWidth="1.5" />
              <circle
                cx="22"
                cy="35"
                r="9.5"
                fill={activeBtn === 'X' ? '#38BDF8' : '#141720'}
                filter={activeBtn === 'X' ? 'url(#neonGlowLime)' : 'none'}
              />
              <text x="22" y="38.5" fill={activeBtn === 'X' ? '#FFFFFF' : '#38BDF8'} fontSize="10" fontFamily="sans-serif" fontWeight="900" textAnchor="middle">
                X
              </text>
            </g>
          </g>

          {/* DUAL 3D ANALOG STICKS WITH DYNAMIC DISPLACEMENT */}
          
          {/* Left Stick (Positioned bottom left) */}
          <g transform={`translate(${165 + stickPos.x}, ${195 + stickPos.y})`} className="cursor-pointer" onClick={() => pressBtn('L3')}>
            {/* Stick Base Socket with Depth Rim */}
            <circle cx="0" cy="0" r="32" fill="#0C0E14" stroke="#232936" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="26" fill="#141722" stroke="#2E374A" strokeWidth="1" />
            
            {/* Movable Thumbstick Cap */}
            <circle cx="0" cy="0" r="20" fill="url(#bodyTopGrad)" stroke="#3E4960" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="15" fill="#11131A" stroke="#B7FF3C" strokeWidth="1" strokeDasharray="3 2" />
            <circle cx="0" cy="0" r="6" fill="#1F2430" />
            {/* Grip Ribs */}
            <line x1="-12" y1="0" x2="-8" y2="0" stroke="#B7FF3C" strokeWidth="1.5" />
            <line x1="8" y1="0" x2="12" y2="0" stroke="#B7FF3C" strokeWidth="1.5" />
            <line x1="0" y1="-12" x2="0" y2="-8" stroke="#B7FF3C" strokeWidth="1.5" />
            <line x1="0" y1="8" x2="0" y2="12" stroke="#B7FF3C" strokeWidth="1.5" />
          </g>

          {/* Right Stick (Positioned bottom right) */}
          <g transform={`translate(${295 + stickPos.x * 0.8}, ${195 + stickPos.y * 0.8})`} className="cursor-pointer" onClick={() => pressBtn('R3')}>
            {/* Stick Base Socket with Depth Rim */}
            <circle cx="0" cy="0" r="32" fill="#0C0E14" stroke="#232936" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="26" fill="#141722" stroke="#2E374A" strokeWidth="1" />
            
            {/* Movable Thumbstick Cap */}
            <circle cx="0" cy="0" r="20" fill="url(#bodyTopGrad)" stroke="#3E4960" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="15" fill="#11131A" stroke="#8B5CF6" strokeWidth="1" strokeDasharray="3 2" />
            <circle cx="0" cy="0" r="6" fill="#1F2430" />
            {/* Grip Ribs */}
            <line x1="-12" y1="0" x2="-8" y2="0" stroke="#8B5CF6" strokeWidth="1.5" />
            <line x1="8" y1="0" x2="12" y2="0" stroke="#8B5CF6" strokeWidth="1.5" />
            <line x1="0" y1="-12" x2="0" y2="-8" stroke="#8B5CF6" strokeWidth="1.5" />
            <line x1="0" y1="8" x2="0" y2="12" stroke="#8B5CF6" strokeWidth="1.5" />
          </g>

          {/* Center Navigation Buttons: Share & Options */}
          <g transform="translate(155, 90)" className="cursor-pointer" onClick={() => pressBtn('SELECT')}>
            <rect x="0" y="0" width="10" height="4" rx="2" fill="#2E3648" stroke="#3F4A61" strokeWidth="0.8" />
          </g>
          <g transform="translate(295, 90)" className="cursor-pointer" onClick={() => pressBtn('START')}>
            <rect x="0" y="0" width="10" height="4" rx="2" fill="#2E3648" stroke="#3F4A61" strokeWidth="0.8" />
          </g>

          {/* Interactive Neon Light Bar Stripe */}
          <path
            d="M 195 50 Q 230 46 265 50"
            stroke={activeBtn ? '#B7FF3C' : '#8B5CF6'}
            strokeWidth="3.5"
            strokeLinecap="round"
            filter={activeBtn ? 'url(#neonGlowLime)' : 'url(#neonGlowPurple)'}
            className="transition-colors duration-200"
          />

          {/* Headphone Audio Jack & Expansion Port at Base */}
          <circle cx="230" cy="225" r="3.5" fill="#07090C" stroke="#232936" />
          <rect x="220" y="235" width="20" height="3" rx="1.5" fill="#07090C" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Interactive 3D Cyber Transform Gizmo SVG
 * Shows 3D X (Red), Y (Green), Z (Blue) vectors and gimbal rings that tilt with mouse coordinates
 */
export function Interactive3DGizmoSVG({ className = '', onAxisSelect = () => {} }) {
  const [rotation, setRotation] = useState({ pitch: -18, yaw: 32 });
  const [selectedAxis, setSelectedAxis] = useState(null);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setRotation({
      pitch: Math.round(-y * 60),
      yaw: Math.round(x * 60),
    });
  };

  const handleMouseLeave = () => {
    setRotation({ pitch: -18, yaw: 32 });
    setSelectedAxis(null);
  };

  const selectAxis = (axis) => {
    setSelectedAxis(axis);
    onAxisSelect(axis);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative select-none p-4 rounded-2xl bg-[#11141B]/80 border border-[#232936] backdrop-blur-md cursor-grab active:cursor-grabbing ${className}`}
      style={{ perspective: '800px' }}
    >
      {/* Telemetry Header */}
      <div className="flex items-center justify-between text-[10px] font-mono border-b border-[#232936] pb-2 mb-2">
        <span className="text-[#A1A8B5] flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B7FF3C] animate-pulse" />
          3D_GIZMO::PERSPECTIVE
        </span>
        <span className="text-[#B7FF3C] font-bold">
          PITCH:{rotation.pitch}° | YAW:{rotation.yaw}°
        </span>
      </div>

      {/* 3D Rendered Gimbal SVG */}
      <div
        className="transition-transform duration-100 ease-out flex items-center justify-center py-2"
        style={{
          transform: `rotateX(${rotation.pitch * 0.4}deg) rotateY(${rotation.yaw * 0.4}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-48 h-48">
          <defs>
            <filter id="gizmoGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Central Ground Grid Disc */}
          <ellipse cx="100" cy="140" rx="70" ry="25" stroke="#232936" strokeWidth="1" strokeDasharray="3 3" />
          <ellipse cx="100" cy="140" rx="40" ry="14" stroke="#2A3244" strokeWidth="1" />

          {/* Torus Gimbal Ring: Yaw (Green / Lime) */}
          <ellipse
            cx="100"
            cy="100"
            rx="60"
            ry="20"
            stroke="#B7FF3C"
            strokeWidth={selectedAxis === 'Y' ? 3 : 1.5}
            strokeDasharray="6 2"
            opacity="0.85"
            className="cursor-pointer hover:stroke-width-3 transition-all"
            onClick={() => selectAxis('Y')}
          />

          {/* Torus Gimbal Ring: Pitch (Purple) */}
          <ellipse
            cx="100"
            cy="100"
            rx="20"
            ry="60"
            stroke="#8B5CF6"
            strokeWidth={selectedAxis === 'X' ? 3 : 1.5}
            strokeDasharray="6 2"
            opacity="0.85"
            className="cursor-pointer hover:stroke-width-3 transition-all"
            onClick={() => selectAxis('X')}
          />

          {/* Torus Gimbal Ring: Roll (Cyan) */}
          <circle
            cx="100"
            cy="100"
            r="60"
            stroke="#06B6D4"
            strokeWidth={selectedAxis === 'Z' ? 3 : 1}
            strokeDasharray="4 4"
            opacity="0.6"
            className="cursor-pointer hover:stroke-width-3 transition-all"
            onClick={() => selectAxis('Z')}
          />

          {/* Central Origin Node */}
          <circle cx="100" cy="100" r="5" fill="#F5F7FA" stroke="#11141B" strokeWidth="1.5" />

          {/* Y AXIS (UP - LIME GREEN) */}
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="30"
            stroke="#B7FF3C"
            strokeWidth={selectedAxis === 'Y' ? 4 : 2.5}
            strokeLinecap="round"
            filter={selectedAxis === 'Y' ? 'url(#gizmoGlow)' : 'none'}
            className="cursor-pointer"
            onClick={() => selectAxis('Y')}
          />
          <polygon points="100,20 95,34 105,34" fill="#B7FF3C" />
          <text x="110" y="28" fill="#B7FF3C" fontSize="11" fontFamily="monospace" fontWeight="bold">+Y UP</text>

          {/* X AXIS (RIGHT - RED/ROSE) */}
          <line
            x1="100"
            y1="100"
            x2="165"
            y2="120"
            stroke="#FF4444"
            strokeWidth={selectedAxis === 'X' ? 4 : 2.5}
            strokeLinecap="round"
            filter={selectedAxis === 'X' ? 'url(#gizmoGlow)' : 'none'}
            className="cursor-pointer"
            onClick={() => selectAxis('X')}
          />
          <polygon points="175,123 162,116 160,126" fill="#FF4444" />
          <text x="168" y="140" fill="#FF4444" fontSize="11" fontFamily="monospace" fontWeight="bold">+X</text>

          {/* Z AXIS (FORWARD/LEFT - CYAN/PURPLE) */}
          <line
            x1="100"
            y1="100"
            x2="45"
            y2="135"
            stroke="#06B6D4"
            strokeWidth={selectedAxis === 'Z' ? 4 : 2.5}
            strokeLinecap="round"
            filter={selectedAxis === 'Z' ? 'url(#gizmoGlow)' : 'none'}
            className="cursor-pointer"
            onClick={() => selectAxis('Z')}
          />
          <polygon points="35,140 45,130 50,138" fill="#06B6D4" />
          <text x="25" y="152" fill="#06B6D4" fontSize="11" fontFamily="monospace" fontWeight="bold">+Z</text>
        </svg>
      </div>

      {/* Bottom Axis Coordinates Pill */}
      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono mt-1">
        <div className={`p-1 rounded bg-[#171B24] border ${selectedAxis === 'X' ? 'border-red-500 text-red-400' : 'border-[#232936] text-[#A1A8B5]'}`}>
          X: 1.000
        </div>
        <div className={`p-1 rounded bg-[#171B24] border ${selectedAxis === 'Y' ? 'border-[#B7FF3C] text-[#B7FF3C]' : 'border-[#232936] text-[#A1A8B5]'}`}>
          Y: 0.000
        </div>
        <div className={`p-1 rounded bg-[#171B24] border ${selectedAxis === 'Z' ? 'border-cyan-400 text-cyan-300' : 'border-[#232936] text-[#A1A8B5]'}`}>
          Z: 0.000
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive 3D Isometric Voxel Game Island SVG
 * An isometric gaming landscape with floating gems, level nodes, and interactive layer highlight
 */
export function Interactive3DVoxelIslandSVG({ className = '', onLayerClick = () => {} }) {
  const [activeLayer, setActiveLayer] = useState('ALL');
  const [gemHover, setGemHover] = useState(false);

  return (
    <div className={`relative p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-[#11141B]/90 border border-[#232936] shadow-2xl backdrop-blur-md ${className}`}>
      
      {/* Header with layer selector pills */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-[#232936]">
        <span className="text-xs font-mono font-bold text-[#B7FF3C] uppercase tracking-wider flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B7FF3C] animate-pulse" />
          ISOMETRIC_WORLD::DEV_TILES
        </span>

        <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
          {['ALL', 'COLLISION', 'NAVMESH', 'LIGHTING'].map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => {
                setActiveLayer(layer);
                onLayerClick(layer);
              }}
              className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                activeLayer === layer
                  ? 'bg-[#B7FF3C] text-[#090A0F] font-bold'
                  : 'bg-[#171B24] text-[#A1A8B5] hover:text-white'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>

      {/* Isometric SVG World Scene */}
      <div className="relative flex items-center justify-center py-2">
        <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[340px] h-auto">
          <defs>
            <linearGradient id="isoTopGrad" x1="170" y1="90" x2="170" y2="180">
              <stop offset="0%" stopColor="#1E2433" />
              <stop offset="100%" stopColor="#141822" />
            </linearGradient>

            <linearGradient id="isoLeftGrad" x1="60" y1="160" x2="170" y2="230">
              <stop offset="0%" stopColor="#11141C" />
              <stop offset="100%" stopColor="#0B0D12" />
            </linearGradient>

            <linearGradient id="isoRightGrad" x1="170" y1="180" x2="280" y2="230">
              <stop offset="0%" stopColor="#171C26" />
              <stop offset="100%" stopColor="#0E1118" />
            </linearGradient>

            <filter id="crystalGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subsurface Grid Base Shadows */}
          <polygon points="170,245 285,185 170,125 55,185" fill="#06070A" />

          {/* Isometric Chunk: Left Face */}
          <polygon points="60,165 170,225 170,250 60,190" fill="url(#isoLeftGrad)" stroke="#232936" strokeWidth="1" />

          {/* Isometric Chunk: Right Face */}
          <polygon points="170,225 280,165 280,190 170,250" fill="url(#isoRightGrad)" stroke="#232936" strokeWidth="1" />

          {/* Isometric Top Surface Tile Grid */}
          <polygon
            points="170,105 280,165 170,225 60,165"
            fill="url(#isoTopGrad)"
            stroke={activeLayer === 'NAVMESH' ? '#06B6D4' : '#2F384C'}
            strokeWidth="1.5"
          />

          {/* Navmesh Grid Lines (Active when ALL or NAVMESH) */}
          {(activeLayer === 'ALL' || activeLayer === 'NAVMESH') && (
            <g stroke="#06B6D4" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 2">
              <line x1="115" y1="135" x2="225" y2="195" />
              <line x1="87" y1="150" x2="197" y2="210" />
              <line x1="142" y1="120" x2="252" y2="180" />
              <line x1="225" y1="135" x2="115" y2="195" />
              <line x1="197" y1="120" x2="87" y2="180" />
              <line x1="252" y1="150" x2="142" y2="210" />
            </g>
          )}

          {/* Collision Bounding Wire Box (Active when ALL or COLLISION) */}
          {(activeLayer === 'ALL' || activeLayer === 'COLLISION') && (
            <g stroke="#B7FF3C" strokeWidth="1.2" strokeDasharray="3 3">
              <polygon points="170,80 280,140 170,200 60,140" fill="none" opacity="0.75" />
              <line x1="60" y1="140" x2="60" y2="165" />
              <line x1="280" y1="140" x2="280" y2="165" />
              <line x1="170" y1="200" x2="170" y2="225" />
              <line x1="170" y1="80" x2="170" y2="105" />
            </g>
          )}

          {/* Floating Power Crystal (Gem) in 3D Space above chunk */}
          <g
            transform={`translate(170, ${gemHover ? 60 : 70})`}
            className="cursor-pointer transition-transform duration-300"
            onMouseEnter={() => setGemHover(true)}
            onMouseLeave={() => setGemHover(false)}
          >
            {/* Ambient Crystal Light Aura */}
            <circle cx="0" cy="0" r="28" fill="#8B5CF6" opacity="0.25" filter="url(#crystalGlow)" />
            
            {/* Crystal Upper Pyramid */}
            <polygon points="0,-28 -14,0 0,6" fill="#C4B5FD" />
            <polygon points="0,-28 14,0 0,6" fill="#8B5CF6" />
            <polygon points="0,-28 0,6 0,0" fill="#A78BFA" />

            {/* Crystal Lower Inverted Pyramid */}
            <polygon points="0,28 -14,0 0,6" fill="#7C3AED" />
            <polygon points="0,28 14,0 0,6" fill="#6D28D9" />

            {/* Orbiting Tech Particles */}
            <circle cx="-18" cy="-8" r="2" fill="#B7FF3C" className="animate-ping" />
            <circle cx="20" cy="12" r="2" fill="#B7FF3C" />
            <circle cx="0" cy="-34" r="1.5" fill="#F5F7FA" />
          </g>

          {/* Stepped Architectural Blocks on the Island */}
          <polygon points="110,140 140,123 160,135 130,152" fill="#2A3245" stroke="#3D4862" strokeWidth="1" />
          <polygon points="110,140 130,152 130,165 110,153" fill="#1C212E" stroke="#3D4862" strokeWidth="1" />
          <polygon points="130,152 160,135 160,148 130,165" fill="#161B25" stroke="#3D4862" strokeWidth="1" />

          {/* Spawn Point Waypoint Marker */}
          <circle cx="215" cy="175" r="7" fill="#B7FF3C" fillOpacity="0.2" stroke="#B7FF3C" strokeWidth="1.5" />
          <circle cx="215" cy="175" r="2.5" fill="#B7FF3C" />
        </svg>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A8B5] pt-3 border-t border-[#232936]">
        <span>Layer Mode: <span className="text-[#B7FF3C] font-bold">{activeLayer}</span></span>
        <span className="text-xs text-[#C4B5FD]">1-Unit Metric Grid</span>
      </div>
    </div>
  );
}
