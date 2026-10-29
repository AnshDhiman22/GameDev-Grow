import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import {
  unlockAudio,
  playRifleShot,
  playTargetImpact,
  playCasingPing,
} from '../../utils/audio';

export default function GamingIntroLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [recoil, setRecoil] = useState(false);
  const [muzzleFlash, setMuzzleFlash] = useState(false);
  const [bullets, setBullets] = useState([]);
  const [casings, setCasings] = useState([]);
  const [impacts, setImpacts] = useState([]);
  const [screenShake, setScreenShake] = useState(false);
  
  // Default sound to true, remembering user preference if saved
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('gamedev_intro_sound');
      return saved !== 'false';
    } catch {
      return true;
    }
  });
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  const requestRef = useRef(null);
  const lastShotTimeRef = useRef(0);
  const bulletIdRef = useRef(0);
  const casingIdRef = useRef(0);
  const impactIdRef = useRef(0);
  const soundEnabledRef = useRef(true);

  // Sync ref for animation loop
  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  // Automatically unlock audio immediately on mount & listen for any first gesture
  useEffect(() => {
    // Attempt instant unlock on page load/reload
    unlockAudio().then((unlocked) => {
      if (unlocked) setAudioUnlocked(true);
    });

    const handleFirstGesture = () => {
      unlockAudio().then((unlocked) => {
        if (unlocked) setAudioUnlocked(true);
      });
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true });
    window.addEventListener('touchstart', handleFirstGesture, { once: true });
    window.addEventListener('mousedown', handleFirstGesture, { once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('mousedown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const toggleSound = (e) => {
    e.stopPropagation();

    // If audio was not yet unlocked, clicking directly unlocks and activates it
    if (!audioUnlocked) {
      setSoundEnabled(true);
      try {
        localStorage.setItem('gamedev_intro_sound', 'true');
      } catch {}
      unlockAudio().then((unlocked) => {
        if (unlocked) setAudioUnlocked(true);
      });
      return;
    }

    // If already active, toggle mute/unmute normally
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    try {
      localStorage.setItem('gamedev_intro_sound', String(nextState));
    } catch {}
    if (nextState) {
      unlockAudio().then((unlocked) => {
        if (unlocked) setAudioUnlocked(true);
      });
    }
  };

  const handleScreenClick = () => {
    setSoundEnabled(true);
    unlockAudio().then((unlocked) => {
      if (unlocked) setAudioUnlocked(true);
    });
  };

  // Trigger Exit
  const triggerExit = () => {
    setIsExiting(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 350);
  };

  // Keyboard shortcut (Space, Esc, Enter) to skip
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === ' ' || e.key === 'Escape' || e.key === 'Enter') {
        triggerExit();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Main Assault Rifle Firing & Progress Loop
  useEffect(() => {
    const startTime = Date.now();
    const duration = 1600; // ~1.6s satisfying automatic fire sequence
    const shotInterval = 90; // High rate-of-fire assault burst (~660 RPM)

    let lastTime = performance.now();

    const loop = (currentTime) => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // 1. Fire next assault rifle round
      if (currentTime - lastShotTimeRef.current >= shotInterval && pct < 100) {
        lastShotTimeRef.current = currentTime;

        // Play gunfire sound effect
        if (soundEnabledRef.current) {
          playRifleShot();
          if (Math.random() > 0.45) {
            setTimeout(() => playCasingPing(), 40);
          }
        }

        // Recoil kickback & muzzle flash
        setRecoil(true);
        setMuzzleFlash(true);
        setScreenShake(true);

        setTimeout(() => setMuzzleFlash(false), 40);
        setTimeout(() => setRecoil(false), 70);
        setTimeout(() => setScreenShake(false), 45);

        // Spawn high-velocity assault rifle bullet
        const bId = ++bulletIdRef.current;
        setBullets((prev) => [
          ...prev,
          {
            id: bId,
            x: 450, // Assault rifle muzzle brake tip
            y: 171,
            speed: 2100, // High-speed rifle tracer velocity
            length: 55,
          },
        ]);

        // Eject brass rifle casing
        const cId = ++casingIdRef.current;
        setCasings((prev) => [
          ...prev,
          {
            id: cId,
            x: 230, // Upper ejection port
            y: 155,
            vx: -95 - Math.random() * 60,
            vy: -190 - Math.random() * 70,
            rotation: Math.random() * 360,
            vRot: (Math.random() - 0.5) * 850,
            life: 1.0,
          },
        ]);
      }

      // 2. Advance active bullets
      setBullets((prevBullets) => {
        const nextBullets = [];
        for (const b of prevBullets) {
          const nextX = b.x + b.speed * delta;

          // Target is located at x=720
          if (nextX >= 720) {
            if (soundEnabledRef.current) {
              playTargetImpact();
            }
            const impId = ++impactIdRef.current;
            setImpacts((prevImp) => [
              ...prevImp,
              {
                id: impId,
                x: 720,
                y: 171 + (Math.random() - 0.5) * 14,
                scale: 1.0,
                sparks: Array.from({ length: 7 }).map((_, i) => ({
                  angle: (i / 7) * Math.PI * 2 + (Math.random() - 0.5),
                  dist: 20 + Math.random() * 25,
                })),
              },
            ]);

            setTimeout(() => {
              setImpacts((prev) => prev.filter((item) => item.id !== impId));
            }, 180);
          } else {
            nextBullets.push({ ...b, x: nextX });
          }
        }
        return nextBullets;
      });

      // 3. Update ejected casings
      setCasings((prevCasings) => {
        return prevCasings
          .map((c) => ({
            ...c,
            x: c.x + c.vx * delta,
            y: c.y + c.vy * delta,
            vy: c.vy + 550 * delta,
            rotation: c.rotation + c.vRot * delta,
            life: c.life - delta * 1.5,
          }))
          .filter((c) => c.life > 0);
      });

      if (pct >= 100) {
        setTimeout(() => triggerExit(), 120);
      } else {
        requestRef.current = requestAnimationFrame(loop);
      }
    };

    requestRef.current = requestAnimationFrame(loop);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div
      onClick={handleScreenClick}
      className={`gaming-intro-loader fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090A0F] select-none overflow-hidden transition-all duration-500 ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Ambient Glows & Tech Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[700px] h-[500px] bg-[#B7FF3C]/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[450px] h-[450px] bg-[#8B5CF6]/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Top Left Audio Toggle */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-30">
        <button
          type="button"
          onClick={toggleSound}
          className="group inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#11141B]/85 border border-[#232936] text-[#A1A8B5] hover:text-[#B7FF3C] hover:border-[#B7FF3C]/50 backdrop-blur-md transition-all cursor-pointer font-mono font-bold tracking-wider uppercase text-xs shadow-lg"
          title={soundEnabled ? 'Mute Gunfire Audio' : 'Unmute Gunfire Audio'}
          aria-label={soundEnabled ? 'Mute Gunfire Audio' : 'Unmute Gunfire Audio'}
        >
          {soundEnabled ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#B7FF3C] animate-pulse" />
              <span className="text-[#F5F7FA]">AUDIO: ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-red-400" />
              <span>AUDIO: MUTED</span>
            </>
          )}
        </button>
      </div>

      {/* Top Right Skip Button */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerExit();
          }}
          className="group inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#11141B]/85 border border-[#232936] text-[#A1A8B5] hover:text-[#B7FF3C] hover:border-[#B7FF3C]/50 backdrop-blur-md transition-all cursor-pointer font-mono font-bold tracking-wider uppercase text-xs shadow-lg"
        >
          <span>Skip</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Center Firing Stage Container */}
      <div
        className={`relative z-20 w-full max-w-5xl px-4 flex flex-col items-center transition-transform duration-75 ${
          screenShake ? 'translate-x-[2.5px] -translate-y-[1.5px]' : 'translate-x-0 translate-y-0'
        }`}
      >
        
        {/* Main Assault Rifle Firing Stage SVG */}
        <div className="w-full max-w-4xl aspect-[840/340] relative flex items-center justify-center">
          <svg
            viewBox="0 0 840 340"
            className="w-full h-full drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="lime-glow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="bullet-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="muzzle-flare" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Bullet Gradient */}
              <linearGradient id="bulletGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
                <stop offset="65%" stopColor="#B7FF3C" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
              </linearGradient>

              {/* Laser Sight Gradient */}
              <linearGradient id="laserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B7FF3C" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#B7FF3C" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Tactical Laser Sight Beam from muzzle to target */}
            <line
              x1="450"
              y1="171"
              x2="720"
              y2="171"
              stroke="url(#laserGrad)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              className="opacity-70 animate-pulse"
            />

            {/* Target Holographic Bullseye at x=720, y=171 */}
            <g transform="translate(720, 171)">
              {/* Outer Dashed Rotating Target Ring */}
              <circle
                r="42"
                stroke="#8B5CF6"
                strokeWidth="1.6"
                strokeDasharray="6 6"
                className="opacity-60 animate-spin-reverse"
              />
              {/* Inner Hexagonal Target Shield */}
              <polygon
                points="0,-26 23,-13 23,13 0,26 -23,13 -23,-13"
                stroke="#B7FF3C"
                strokeWidth="2"
                fill="#11141B"
                fillOpacity="0.5"
                className="opacity-80"
              />
              {/* Crosshairs */}
              <line x1="-34" y1="0" x2="-10" y2="0" stroke="#B7FF3C" strokeWidth="2" />
              <line x1="10" y1="0" x2="34" y2="0" stroke="#B7FF3C" strokeWidth="2" />
              <line x1="0" y1="-34" x2="0" y2="-10" stroke="#B7FF3C" strokeWidth="2" />
              <line x1="0" y1="10" x2="0" y2="34" stroke="#B7FF3C" strokeWidth="2" />
              {/* Center Bullseye Node */}
              <circle r="4.5" fill="#B7FF3C" filter="url(#lime-glow)" />
              {/* Target Label */}
              <text
                x="0"
                y="56"
                textAnchor="middle"
                fill="#A1A8B5"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="bold"
                letterSpacing="2"
              >
                TARGET LOCK
              </text>
            </g>

            {/* Bullet Impact Sparks */}
            {impacts.map((imp) => (
              <g key={imp.id} transform={`translate(${imp.x}, ${imp.y})`}>
                <circle r="9" fill="#FFFFFF" filter="url(#lime-glow)" className="animate-ping" />
                <circle r="18" fill="#B7FF3C" fillOpacity="0.45" filter="url(#lime-glow)" />
                {imp.sparks.map((spark, idx) => (
                  <line
                    key={idx}
                    x1="0"
                    y1="0"
                    x2={Math.cos(spark.angle) * spark.dist}
                    y2={Math.sin(spark.angle) * spark.dist}
                    stroke="#B7FF3C"
                    strokeWidth="2"
                    strokeLinecap="round"
                    filter="url(#lime-glow)"
                  />
                ))}
              </g>
            ))}

            {/* Flying High-Velocity Bullets */}
            {bullets.map((b) => (
              <g key={b.id}>
                <line
                  x1={Math.max(450, b.x - b.length)}
                  y1={b.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="url(#bulletGrad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  filter="url(#bullet-glow)"
                />
                <ellipse
                  cx={b.x}
                  cy={b.y}
                  rx="6.5"
                  ry="2.6"
                  fill="#FFFFFF"
                  filter="url(#bullet-glow)"
                />
              </g>
            ))}

            {/* Ejected Brass Rifle Casings */}
            {casings.map((c) => (
              <g
                key={c.id}
                transform={`translate(${c.x}, ${c.y}) rotate(${c.rotation})`}
                opacity={c.life}
              >
                <rect
                  x="-3"
                  y="-8"
                  width="6"
                  height="16"
                  rx="1.5"
                  fill="#EAB308"
                  stroke="#CA8A04"
                  strokeWidth="1"
                />
                <circle cx="0" cy="6" r="1.5" fill="#FEF08A" />
              </g>
            ))}

            {/* THE TACTICAL ASSAULT RIFLE (Animated Recoil Kickback) */}
            <g
              transform={`translate(${recoil ? '-14, -2.5' : '0, 0'}) rotate(${recoil ? '-2.0' : '0'}, 180, 240)`}
              className="transition-transform duration-75"
            >
              {/* 1. Tactical Telescopic Buttstock & Buffer Tube */}
              {/* Buffer tube */}
              <rect x="80" y="162" width="70" height="12" rx="2" fill="#11141B" stroke="#232936" strokeWidth="2" />
              {/* Adjustable polymer stock with cheek rest */}
              <path
                d="M48 144H110V176L125 186V210L105 210L80 186H48C42 186 38 180 38 174V156C38 150 42 144 48 144Z"
                fill="#171B24"
                stroke="#232936"
                strokeWidth="2.5"
              />
              {/* Ribbed rubber buttpad */}
              <path d="M38 148V182" stroke="#B7FF3C" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
              {/* Stock adjustment lever */}
              <rect x="70" y="186" width="22" height="7" rx="2" fill="#11141B" stroke="#232936" strokeWidth="1" />

              {/* 2. Lower & Upper Receiver */}
              <path
                d="M148 152H250L265 160V182L235 186L225 204H190L175 186H148V152Z"
                fill="#171B24"
                stroke="#232936"
                strokeWidth="2.5"
              />

              {/* Charging handle at top rear */}
              <rect x="140" y="146" width="16" height="7" rx="2" fill="#11141B" stroke="#232936" strokeWidth="1.5" />

              {/* Shell Ejection Port & Bolt Carrier */}
              <rect x="210" y="156" width="32" height="13" rx="2" fill="#090A0F" stroke="#B7FF3C" strokeWidth="1.5" />
              <rect x="220" y="159" width="14" height="7" rx="1" fill="#232936" />

              {/* Fire Selector Switch (Full-Auto Indicator) */}
              <circle cx="185" cy="172" r="5" fill="#11141B" stroke="#8B5CF6" strokeWidth="1.5" />
              <line x1="185" y1="172" x2="188" y2="169" stroke="#B7FF3C" strokeWidth="2" strokeLinecap="round" />

              {/* 3. Ergonomic Tactical Pistol Grip */}
              <path
                d="M165 186L142 265C140 271 144 277 150 277H186C192 277 196 272 198 266L210 186H165Z"
                fill="#11141B"
                stroke="#232936"
                strokeWidth="2.5"
              />
              {/* Grip stippling texture lines */}
              {Array.from({ length: 5 }).map((_, i) => (
                <line
                  key={i}
                  x1={155 - i * 3}
                  y1={205 + i * 13}
                  x2={195 - i * 2}
                  y2={205 + i * 13}
                  stroke="#232936"
                  strokeWidth="2"
                />
              ))}

              {/* Trigger Guard & Match-Grade Flat Trigger */}
              <path
                d="M210 186H242C242 208 232 216 205 216"
                fill="none"
                stroke="#232936"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M228 190L222 210"
                stroke="#B7FF3C"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* 4. Curved 30-Round Banana Magazine (PMAG Style) */}
              <path
                d="M225 186L238 275C239 281 245 286 251 285L276 280C282 279 285 273 284 267L265 186H225Z"
                fill="#171B24"
                stroke="#8B5CF6"
                strokeWidth="2"
              />
              {/* Mag grip ribs */}
              <line x1="235" y1="210" x2="265" y2="206" stroke="#232936" strokeWidth="2" />
              <line x1="239" y1="230" x2="270" y2="225" stroke="#232936" strokeWidth="2" />
              <line x1="243" y1="250" x2="275" y2="245" stroke="#232936" strokeWidth="2" />
              {/* Transparent Neon Ammo Window */}
              <rect
                x="245"
                y="200"
                width="14"
                height="50"
                rx="3"
                fill="#11141B"
                stroke="#B7FF3C"
                strokeWidth="1.2"
              />
              <circle cx="252" cy="212" r="2.5" fill="#B7FF3C" />
              <circle cx="252" cy="225" r="2.5" fill="#B7FF3C" />
              <circle cx="252" cy="238" r="2.5" fill="#B7FF3C" />

              {/* 5. Extended Tactical Quad-Rail Handguard */}
              <path
                d="M250 154H395V188H250V154Z"
                fill="#171B24"
                stroke="#232936"
                strokeWidth="2.5"
              />
              {/* Top Picatinny Rail across handguard */}
              <rect x="156" y="148" width="240" height="7" rx="1.5" fill="#11141B" stroke="#232936" strokeWidth="1" />
              {Array.from({ length: 18 }).map((_, i) => (
                <line
                  key={i}
                  x1={164 + i * 13}
                  y1="148"
                  x2={164 + i * 13}
                  y2="155"
                  stroke="#232936"
                  strokeWidth="1.5"
                />
              ))}

              {/* M-LOK Handguard Cooling Vents */}
              {Array.from({ length: 4 }).map((_, i) => (
                <rect
                  key={i}
                  x={270 + i * 28}
                  y="166"
                  width="18"
                  height="9"
                  rx="2"
                  fill="#090A0F"
                  stroke="#232936"
                  strokeWidth="1.5"
                />
              ))}

              {/* Angled Tactical Foregrip under Handguard */}
              <path
                d="M295 188L282 225C280 230 284 235 290 235H320C326 235 330 230 330 225L325 188H295Z"
                fill="#11141B"
                stroke="#232936"
                strokeWidth="2"
              />
              <line x1="290" y1="205" x2="320" y2="205" stroke="#232936" strokeWidth="1.5" />
              <line x1="288" y1="218" x2="316" y2="218" stroke="#232936" strokeWidth="1.5" />

              {/* Tactical Holographic Sight / Optic Scope */}
              <g transform="translate(205, 120)">
                <path
                  d="M0 28L8 8H58L68 28H0Z"
                  fill="#11141B"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                />
                <rect x="12" y="12" width="42" height="15" rx="2" fill="#8B5CF6" fillOpacity="0.25" />
                {/* Glowing Holographic Dot */}
                <circle cx="33" cy="20" r="3" fill="#B7FF3C" filter="url(#lime-glow)" />
                {/* Optic adjustment turrets */}
                <rect x="28" y="4" width="10" height="4" rx="1" fill="#232936" />
                <rect x="58" y="16" width="4" height="8" rx="1" fill="#232936" />
              </g>

              {/* 6. Fluted Rifle Barrel */}
              <rect x="395" y="166" width="38" height="10" rx="1.5" fill="#11141B" stroke="#232936" strokeWidth="1.5" />
              {/* Gas Block & Top Gas Tube */}
              <rect x="375" y="158" width="16" height="8" rx="1" fill="#171B24" stroke="#232936" strokeWidth="1" />
              <line x1="391" y1="162" x2="415" y2="162" stroke="#232936" strokeWidth="1.5" />

              {/* 7. Assault Rifle 3-Prong Muzzle Brake */}
              <path
                d="M433 164H450V178H433V164Z"
                fill="#11141B"
                stroke="#B7FF3C"
                strokeWidth="1.8"
              />
              <line x1="439" y1="162" x2="439" y2="180" stroke="#232936" strokeWidth="2" />
              <line x1="445" y1="162" x2="445" y2="180" stroke="#232936" strokeWidth="2" />

              {/* Neon Cyber Trim Line along Receiver */}
              <path
                d="M175 168H395"
                stroke="#B7FF3C"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#lime-glow)"
              />

              {/* 8. MUZZLE FLASH BURST (Rifle Flash) */}
              {muzzleFlash && (
                <g transform="translate(450, 171)" filter="url(#muzzle-flare)">
                  {/* Central Bright White Flash */}
                  <polygon
                    points="0,0 24,-16 75,-6 32,0 85,6 28,14 0,0"
                    fill="#FFFFFF"
                  />
                  {/* Outer Explosive Lime/Yellow Flame Spikes */}
                  <polygon
                    points="0,0 40,-30 110,-10 50,-2 140,0 50,2 110,10 40,30 0,0"
                    fill="#B7FF3C"
                    fillOpacity="0.85"
                  />
                  <circle cx="40" cy="0" r="42" fill="#B7FF3C" fillOpacity="0.3" />
                  <circle cx="18" cy="0" r="22" fill="#FEF08A" fillOpacity="0.75" />
                  {/* Stray Plasma Sparks */}
                  <circle cx="100" cy="-26" r="3" fill="#FFFFFF" />
                  <circle cx="120" cy="20" r="2.5" fill="#B7FF3C" />
                  <circle cx="80" cy="35" r="3" fill="#B7FF3C" />
                </g>
              )}
            </g>
          </svg>
        </div>

        {/* LOADING UI (LITTLE BIGGER, NOT LONG) */}
        <div className="w-full flex flex-col items-center space-y-4 text-center mt-1">
          
          {/* Big Bold Studio Branding */}
          <div className="space-y-0.5">
            <h1 className="font-heading text-2xl min-[360px]:text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.95)]">
              GAMEDEV <span className="text-[#B7FF3C] drop-shadow-[0_0_25px_rgba(183,255,60,0.65)]">GROW</span>
            </h1>
            <p className="text-[10px] sm:text-xs font-mono tracking-widest text-[#A1A8B5] uppercase">
              TACTICAL ASSAULT PIPELINE // 60 FPS
            </p>
          </div>

          {/* Compact Width, Chunky/Bigger Height Loading Bar ("little bigger not long") */}
          <div className="w-full max-w-[240px] min-[360px]:max-w-xs sm:max-w-[280px] space-y-2">
            
            {/* Header: Title + Big Percentage */}
            <div className="flex items-center justify-between font-mono px-1">
              <span className="text-[#A1A8B5] text-xs font-bold tracking-widest uppercase flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B7FF3C] animate-ping" />
                <span>LOADING</span>
              </span>
              <span className="text-[#B7FF3C] font-heading font-black text-xl tracking-tight">
                {progress}%
              </span>
            </div>

            {/* Chunky, Thicker Progress Track */}
            <div className="w-full h-3.5 bg-[#11141B] rounded-full overflow-hidden border border-[#232936] p-0.5 shadow-inner">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#B7FF3C] to-[#C6FF59] rounded-full transition-all duration-75 ease-out shadow-[0_0_15px_rgba(183,255,60,0.7)]"
              />
            </div>

            {/* Audio Unlock Helper Prompt if browser has autoplay restrictions */}
            {!audioUnlocked && soundEnabled && (
              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  onClick={handleScreenClick}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#11141B] border border-[#B7FF3C]/50 text-[#B7FF3C] font-mono text-[10px] tracking-wider uppercase animate-pulse hover:bg-[#B7FF3C]/10 transition-colors cursor-pointer shadow-[0_0_15px_rgba(183,255,60,0.2)]"
                >
                  <Volume2 className="w-3 h-3 text-[#B7FF3C]" />
                  <span>Tap to enable gunfire audio</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
