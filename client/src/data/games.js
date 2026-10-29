/**
 * Games portfolio showcase data for GameDev Grow.
 * Featured Studio Original Release: Darkest Ritual for Android.
 */

export const games = [
  {
    id: 'darkest-ritual',
    title: 'Darkest Ritual',
    genre: 'Horror Escape Game',
    status: 'In Development',
    isStudioOriginal: true,
    engine: 'Unity (Mobile Optimized)',
    platforms: ['Android (Google Play)'],
    releaseTarget: 'Coming Soon to Android',
    coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    screenshots: [
      {
        url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
        title: 'The Cursed Ritual Chamber',
        caption: 'Flickering candlelight illuminates forbidden occult runes and dark summoning circles.',
      },
      {
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
        title: 'Corridors of the Damned',
        caption: 'Narrow stone hallways where every dropped object alerts the lurking entity.',
      },
      {
        url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=80',
        title: 'The Stalking Entity',
        caption: 'A relentless supernatural terror that responds to player noise and movement.',
      },
      {
        url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
        title: 'Occult Puzzle Mechanisms',
        caption: 'Decipher ancient stone locks and assemble sacred talismans to unlock exit routes.',
      },
    ],
    shortDesc: 'A chilling first-person horror escape game for Android. Trapped inside a cursed labyrinth, solve occult puzzles, evade a relentless entity, and escape the nightmare before the ritual concludes.',
    synopsis: 'Darkest Ritual is GameDev Grow’s upcoming flagship mobile horror escape game, currently in active development for Android devices. Players awaken in an oppressive, dimly lit ritual sanctuary where ancient occult horrors have broken free. Armed with only a flickering light source and your wits, you must navigate labyrinthine corridors, decipher occult glyphs, gather ritual talismans, and unlock the heavy iron gates before the demonic entity hunts you down. Every sound you make reverberates—step carefully, or become the final sacrifice.',
    features: [
      {
        title: 'First-Person Mobile Escape',
        desc: 'Room-escape survival mechanics designed exclusively for responsive Android touchscreen navigation.',
      },
      {
        title: 'Sound-Reactive Entity AI',
        desc: 'The entity hunts by sound: footsteps, creaking doors, and dropped items instantly draw it to your position.',
      },
      {
        title: 'Occult Room-Escape Puzzles',
        desc: 'Multi-stage puzzles requiring rune deciphering, lock-picking, and elemental talisman placements.',
      },
      {
        title: 'Binaural 3D Spatial Audio',
        desc: 'Terrifying directional audio cues indicating proximity, footsteps, and distant breathing in 3D space.',
      },
      {
        title: 'Calibrated 60 FPS Controls',
        desc: 'Optimized mobile performance ensuring fluid dual-touch movement across mid-range to flagship devices.',
      },
      {
        title: 'Offline Playable',
        desc: 'Full standalone mobile horror experience with randomized item spawns and multiple difficulty tiers.',
      },
    ],
    techSpecs: {
      platform: 'Android (Google Play)',
      engine: 'Unity 2022 LTS (Universal Render Pipeline)',
      targetFps: 'Stable 60 FPS Mobile Profile',
      audio: 'Binaural 3D Spatial Sound (Headphones Recommended)',
      fileSize: 'Optimized Mobile Download (~120 MB)',
      input: 'Virtual Dual-Touch Joystick & Gyro Aim Support',
    },
    featured: true,
  },
];
