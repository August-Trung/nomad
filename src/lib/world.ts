export interface LocationMetadata {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  missionId: string;
  cameraPreset: {
    position: [number, number, number];
    target: [number, number, number];
    fov: number;
  };
  transitionType: "fly" | "orbit" | "zoom" | "portal" | "fade";
  ambientTheme: string;
  musicTheme: string;
  allowFastTravel: boolean;
  previousLocations: string[];
  nextLocations: string[];
  isUnlocked: boolean;
  order: number;
  onEnter?: () => void;
  onExit?: () => void;
  onPreload?: () => void;
  onDispose?: () => void;
  onMissionComplete?: () => void;

  // Milestone 5: Extended Experience Metadata
  lightingPreset: string;
  particlePreset: string;
  soundscape: string;
  weather: string;
  fogDensity: number;
  entryAnimation: string;
  exitAnimation: string;
  nomadSpawnPoint: [number, number, number];
  nomadBehavior: string;
  sceneScale: number;
}

export const SCENE_REGISTRY: LocationMetadata[] = [
  {
    id: 0,
    slug: "base-camp",
    title: "Base Camp",
    subtitle: "Gateway Coordinates",
    description: "The primary entry sector to Nomad's digital world.",
    iconName: "Home",
    missionId: "explore-base",
    cameraPreset: {
      position: [0, 0, 20],
      target: [0, 0, 0],
      fov: 60,
    },
    transitionType: "fade",
    ambientTheme: "silent-space",
    musicTheme: "synth-hum",
    allowFastTravel: true,
    previousLocations: [],
    nextLocations: ["journey-map"],
    isUnlocked: true,
    order: 0,
    lightingPreset: "dim-ambient",
    particlePreset: "galaxy-drift",
    soundscape: "space-wind-loop",
    weather: "grid-spark",
    fogDensity: 0.01,
    entryAnimation: "zoom-in-fade",
    exitAnimation: "fade-out",
    nomadSpawnPoint: [0, 0, 0],
    nomadBehavior: "avatar-default",
    sceneScale: 1.0,
  },
  {
    id: 1,
    slug: "journey-map",
    title: "Journey Map",
    subtitle: "Navigation Timeline",
    description: "Laser coordinates charting career and growth milestones.",
    iconName: "Map",
    missionId: "view-journey",
    cameraPreset: {
      position: [-6, 4, 16],
      target: [-2, 0, 0],
      fov: 55,
    },
    transitionType: "orbit",
    ambientTheme: "timeline-sonar",
    musicTheme: "synth-space",
    allowFastTravel: true,
    previousLocations: ["base-camp"],
    nextLocations: ["tech-lab"],
    isUnlocked: true,
    order: 1,
    lightingPreset: "timeline-spotlight",
    particlePreset: "linear-stream",
    soundscape: "sonar-pulse-loop",
    weather: "laser-beams",
    fogDensity: 0.015,
    entryAnimation: "slide-horizontal",
    exitAnimation: "slide-fade",
    nomadSpawnPoint: [-2, 0, 0],
    nomadBehavior: "analytical-thinker",
    sceneScale: 1.0,
  },
  {
    id: 2,
    slug: "tech-lab",
    title: "Tech Lab",
    subtitle: "Systems Compiler",
    description: "Diagnostic command center displaying technical stack nodes.",
    iconName: "Cpu",
    missionId: "initialize-compiler",
    cameraPreset: {
      position: [0, -2, 10],
      target: [0, 0, 0],
      fov: 50,
    },
    transitionType: "zoom",
    ambientTheme: "data-hum",
    musicTheme: "tech-pulse",
    allowFastTravel: true,
    previousLocations: ["journey-map"],
    nextLocations: ["project-vault"],
    isUnlocked: true,
    order: 2,
    lightingPreset: "industrial-console",
    particlePreset: "binary-fall",
    soundscape: "compiler-fans-loop",
    weather: "electric-static",
    fogDensity: 0.02,
    entryAnimation: "console-boot",
    exitAnimation: "console-shutdown",
    nomadSpawnPoint: [0, 0, 0],
    nomadBehavior: "coding-terminal",
    sceneScale: 1.0,
  },
  {
    id: 3,
    slug: "project-vault",
    title: "Project Vault",
    subtitle: "Sectors Archive",
    description: "Secure containment files storing completed project specs.",
    iconName: "FolderGit2",
    missionId: "retrieve-specs",
    cameraPreset: {
      position: [10, 6, 18],
      target: [0, 0, -4],
      fov: 68,
    },
    transitionType: "fly",
    ambientTheme: "city-noise",
    musicTheme: "cyberpunk-core",
    allowFastTravel: true,
    previousLocations: ["tech-lab"],
    nextLocations: ["memory-library"],
    isUnlocked: true,
    order: 3,
    lightingPreset: "dramatic-contrast",
    particlePreset: "cyber-snow",
    soundscape: "traffic-hum-loop",
    weather: "grid-rain",
    fogDensity: 0.025,
    entryAnimation: "vault-unlock",
    exitAnimation: "vault-lock",
    nomadSpawnPoint: [0, 0, -4],
    nomadBehavior: "debugging-magnifier",
    sceneScale: 1.0,
  },
  {
    id: 4,
    slug: "memory-library",
    title: "Memory Library",
    subtitle: "Data Forest",
    description: "Decrypted thought logs and system design notes.",
    iconName: "BookOpen",
    missionId: "read-codex",
    cameraPreset: {
      position: [-8, 0, 14],
      target: [2, 0, 0],
      fov: 52,
    },
    transitionType: "fade",
    ambientTheme: "rain-relax",
    musicTheme: "ambient-library",
    allowFastTravel: true,
    previousLocations: ["project-vault"],
    nextLocations: ["signal-tower"],
    isUnlocked: true,
    order: 4,
    lightingPreset: "soft-violet-glow",
    particlePreset: "floating-wisps",
    soundscape: "soft-rain-loop",
    weather: "rain-relax",
    fogDensity: 0.03,
    entryAnimation: "book-open",
    exitAnimation: "book-close",
    nomadSpawnPoint: [2, 0, 0],
    nomadBehavior: "reading-book",
    sceneScale: 1.0,
  },
  {
    id: 5,
    slug: "signal-tower",
    title: "Signal Tower",
    subtitle: "Summit Metrics",
    description: "Holographic display showing system compliance analytics.",
    iconName: "Trophy",
    missionId: "align-metrics",
    cameraPreset: {
      position: [0, 14, 18],
      target: [0, 2, 0],
      fov: 58,
    },
    transitionType: "orbit",
    ambientTheme: "spark-nodes",
    musicTheme: "summit-triumphant",
    allowFastTravel: true,
    previousLocations: ["memory-library"],
    nextLocations: ["portal"],
    isUnlocked: true,
    order: 5,
    lightingPreset: "hero-beam",
    particlePreset: "aurora-rise",
    soundscape: "wind-howl-loop",
    weather: "rising-sparks",
    fogDensity: 0.005,
    entryAnimation: "triumphant-reveal",
    exitAnimation: "pan-down-fade",
    nomadSpawnPoint: [0, 2, 0],
    nomadBehavior: "celebrate-success",
    sceneScale: 1.0,
  },
  {
    id: 6,
    slug: "portal",
    title: "Portal Outpost",
    subtitle: "Campfire Transceiver",
    description: "The final coordinate outpost to send outbound transmissions.",
    iconName: "Flame",
    missionId: "send-transmission",
    cameraPreset: {
      position: [0, -1, 8],
      target: [0, 0, 0],
      fov: 45,
    },
    transitionType: "portal",
    ambientTheme: "campfire-crackles",
    musicTheme: "peaceful-guitar",
    allowFastTravel: true,
    previousLocations: ["signal-tower"],
    nextLocations: [],
    isUnlocked: true,
    order: 6,
    lightingPreset: "warm-campfire",
    particlePreset: "rising-embers",
    soundscape: "guitar-campfire-loop",
    weather: "starry-sky",
    fogDensity: 0.012,
    entryAnimation: "portal-warp-in",
    exitAnimation: "portal-warp-out",
    nomadSpawnPoint: [0, 0, 0],
    nomadBehavior: "sleeping-camp",
    sceneScale: 1.0,
  },
];

export interface WorldState {
  currentLocation: string; // slug of active location
  previousLocation: string | null;
  visitedLocations: string[];
  activeMission: string | null;
  discoveredLocations: string[];
  transitionInProgress: boolean;
}

export function getInitialWorldState(defaultSlug: string = "base-camp"): WorldState {
  return {
    currentLocation: defaultSlug,
    previousLocation: null,
    visitedLocations: [defaultSlug],
    activeMission: SCENE_REGISTRY.find((l) => l.slug === defaultSlug)?.missionId || null,
    discoveredLocations: [defaultSlug],
    transitionInProgress: false,
  };
}

export function getLocationBySlug(slug: string): LocationMetadata | undefined {
  return SCENE_REGISTRY.find((l) => l.slug === slug);
}

export function getLocationById(id: number): LocationMetadata | undefined {
  return SCENE_REGISTRY.find((l) => l.id === id);
}
