import proBeginnersZip from '../assets/pro_beginners_lite_v1.0.0.zip';

/**
 * Tools and Software dataset for GameDev Grow studio.
 * Categorized into:
 * 1. Our Tools (Proprietary plugins & custom software)
 * 2. Industry Tools We Use (Third-party game engines, 3D DCC software, and texturing suites)
 */

export const ourToolsData = {
  plugins: [
    {
      id: 'pro-beginners-lite',
      name: 'Pro Beginners Lite',
      platform: 'Blender 4.x / 3.x Addon',
      category: 'Blender Workflow Plugin',
      tagline: 'The essential workflow booster for 3D game artists and beginners in Blender',
      desc: 'Developed in-house by GameDev Grow, Pro Beginners Lite simplifies repetitive 3D modeling tasks in Blender. It features one-click origin centering, smart quad topology cleanup, UV layout presets, and one-click export configurations calibrated for Unreal Engine 5 and Unity.',
      status: 'Beta Release',
      badge: 'Beta',
      tag: 'Beta',
      version: 'v1.0.0 Beta',
      compatibility: 'Blender 3.6 LTS – 4.2+ (Python 3.10+)',
      fileSize: '84 KB',
      downloadUrl: proBeginnersZip,
      downloadFilename: 'pro_beginners_lite_v1.0.0.zip',
      features: [
        'One-click pivot origin centering & transforms freeze (Scale 1.0 guarantee)',
        'Automated non-manifold detector & N-gon cleanup assistant',
        'Direct engine export presets for Unreal Engine 5 & Unity (No negative scale bugs)',
        'Instant PBR texture node hookup (ORM channel packer in Shader Editor)',
        'One-click UCX simplified collision hull generator',
      ],
      icon: 'Box',
      actionUrl: proBeginnersZip,
      isStudioOriginal: true,
    },
  ],
  software: [], // Kept empty as requested: "in software leave empty and add test soon comming"
};

export const industryToolCategories = [
  'All Industry Tools',
  'Game Engines',
  '3D Modeling & Sculpting',
  'Texturing & Materials',
  'Dev & Productivity',
];

export const industryTools = [
  // Game Engines
  {
    id: 'unreal-engine',
    name: 'Unreal Engine 5.4',
    category: 'Game Engines',
    tagline: 'High-end photorealism, Nanite & Lumen AAA virtual production',
    desc: 'Epic Games’ flagship game engine. At GameDev Grow, we use UE5 for large-scale modular environments, Nanite mesh staging, Chaos physics, and high-fidelity rendering.',
    howWeUse: 'Modular level staging, volumetric lighting, and high-fidelity PC/Console prototypes.',
    websiteUrl: 'https://www.unrealengine.com',
    docsUrl: 'https://dev.epicgames.com/documentation/en-us/unreal-engine',
    icon: 'Cpu',
    badge: 'Core Engine',
  },
  {
    id: 'unity',
    name: 'Unity 6 / 2022 LTS',
    category: 'Game Engines',
    tagline: 'Versatile multiplatform engine for mobile & indie game production',
    desc: 'Comprehensive real-time engine with Universal Render Pipeline (URP). Used to develop and publish our launched Android horror escape game Darkest Ritual.',
    howWeUse: 'Primary engine for mobile game releases, touch gameplay prototyping, and lightweight URP shaders.',
    websiteUrl: 'https://unity.com',
    docsUrl: 'https://docs.unity.com',
    icon: 'Layers',
    badge: 'Mobile Core',
  },
  {
    id: 'godot',
    name: 'Godot Engine 4.3',
    category: 'Game Engines',
    tagline: 'Lightweight, free, open-source 2D and 3D game engine',
    desc: 'Community-driven open-source engine with Vulkan Forward+ renderer. Used by our studio for lightweight 3D stylized prototypes and rapid game jams.',
    howWeUse: 'Lightweight game jam builds and procedural 3D experimental slices.',
    websiteUrl: 'https://godotengine.org',
    docsUrl: 'https://docs.godotengine.org',
    icon: 'Code',
    badge: 'Open Source',
  },

  // 3D Modeling & Sculpting
  {
    id: 'blender',
    name: 'Blender 4',
    category: '3D Modeling & Sculpting',
    tagline: 'All-in-one open-source 3D modeling, UV unwrapping & rigging suite',
    desc: 'The backbone of GameDev Grow’s daily production. Every character silhouette, prop blockout, modular kit, and animation rig passes through Blender.',
    howWeUse: 'Daily driver for low-poly retopology, UV unwrapping, hard-surface subdivision, and rigging.',
    websiteUrl: 'https://www.blender.org',
    docsUrl: 'https://docs.blender.org/manual/en/latest/',
    icon: 'Box',
    badge: 'Daily Driver',
  },
  {
    id: 'zbrush',
    name: 'Maxon ZBrush',
    category: '3D Modeling & Sculpting',
    tagline: 'Industry-standard high-resolution digital sculpting',
    desc: 'Manipulates tens of millions of polygons with organic responsiveness. Used by our 3D artists for high-frequency creature skin, monster anatomy, and rock photogrammetry.',
    howWeUse: 'High-poly character sculpting, grotesque creature anatomy, and cloth wrinkles before baking.',
    websiteUrl: 'https://www.maxon.net/en/zbrush',
    docsUrl: 'http://docs.pixologic.com',
    icon: 'Feather',
    badge: 'High-Poly Sculpt',
  },
  {
    id: 'plasticity',
    name: 'Plasticity',
    category: '3D Modeling & Sculpting',
    tagline: 'NURBS CAD modeling built specifically for game concept artists',
    desc: 'Fluid CAD workflow designed for hard-surface sci-fi weaponry, futuristic vehicle frames, and industrial consoles with perfect filleted edges.',
    howWeUse: 'Precision hard-surface weapons, robotic joints, and complex curved mech armor.',
    websiteUrl: 'https://www.plasticity.xyz',
    docsUrl: 'https://www.plasticity.xyz/docs',
    icon: 'PenTool',
    badge: 'Hard Surface',
  },

  // Texturing & Materials
  {
    id: 'substance-painter',
    name: 'Adobe Substance 3D Painter',
    category: 'Texturing & Materials',
    tagline: 'The gold standard for real-time PBR material creation',
    desc: 'Layer-based 3D texturing software with smart masks, procedural weathering, and channel export presets for Unreal, Unity, and Godot.',
    howWeUse: 'Baking normal/curvature maps, applying procedural edge wear, and ORM channel packing.',
    websiteUrl: 'https://www.adobe.com/products/substance3d-painter.html',
    docsUrl: 'https://helpx.adobe.com/substance-3d-painter.html',
    icon: 'Palette',
    badge: 'PBR Standard',
  },
  {
    id: 'marmoset-toolbag',
    name: 'Marmoset Toolbag 5',
    category: 'Texturing & Materials',
    tagline: 'Real-time asset lookdev, GPU texture baking & staging',
    desc: 'High-speed GPU baker and viewport look development suite. We use Marmoset to bake flawless normal maps with skew mesh adjustment and stage 3D portfolio turnarounds.',
    howWeUse: 'Baking high-to-low cage maps without ray errors and lighting lookdev renders.',
    websiteUrl: 'https://marmoset.co/toolbag/',
    docsUrl: 'https://marmoset.co/toolbag/learn/',
    icon: 'Sparkles',
    badge: 'LookDev & Bake',
  },

  // Dev & Productivity
  {
    id: 'renderdoc',
    name: 'RenderDoc',
    category: 'Dev & Productivity',
    tagline: 'Open-source stand-alone graphics debugger & frame profiler',
    desc: 'Captures DirectX and Vulkan GPU frames to isolate draw-call spikes, inspect shader passes, and diagnose GPU pipeline bottlenecks.',
    howWeUse: 'Profiling mobile framerates and auditing material draw calls.',
    websiteUrl: 'https://renderdoc.org',
    docsUrl: 'https://renderdoc.org/docs',
    icon: 'Gauge',
    badge: 'GPU Profiler',
  },
  {
    id: 'pureref',
    name: 'PureRef',
    category: 'Dev & Productivity',
    tagline: 'Lightweight reference image viewer for 3D modeling sessions',
    desc: 'Floating canvas utility for organizing concept art, anatomy charts, and moodboards without consuming system memory.',
    howWeUse: 'Pinned to secondary monitors during sculpting and modeling sprints.',
    websiteUrl: 'https://www.pureref.com',
    docsUrl: 'https://www.pureref.com/support.php',
    icon: 'Image',
    badge: 'Workflow Essential',
  },
  {
    id: 'git-lfs',
    name: 'Git & Git LFS',
    category: 'Dev & Productivity',
    tagline: 'Version control with large binary file storage for game projects',
    desc: 'Tracks large binary assets (3D FBX files, textures, sound banks, unitypackages) with clean commit versioning and team branches.',
    howWeUse: 'Managing project repositories and multi-artist asset handoffs.',
    websiteUrl: 'https://git-lfs.com',
    docsUrl: 'https://docs.github.com/en/repositories/working-with-files/managing-large-files',
    icon: 'GitBranch',
    badge: 'Version Control',
  },
];
