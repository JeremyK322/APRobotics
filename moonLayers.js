// ---- moonLayers.js ----
// Comprehensive Moon Viewer data – all major known surface sites + active/known orbits
// Generated August 2026 – captures as many historically significant and currently relevant features as practical

export const FEATURES = [
  // ============================================================
  // SOFT LANDINGS – Crewed
  // ============================================================
  { id: 'apollo_11', name: 'Apollo 11 (Tranquility Base)', lat: 0.674, lon: 23.473, radius_km: 4, tags: ['landing', 'heritage', 'political', 'crewed'] },
  { id: 'apollo_12', name: 'Apollo 12', lat: -3.013, lon: -23.422, radius_km: 4, tags: ['landing', 'heritage', 'crewed'] },
  { id: 'apollo_14', name: 'Apollo 14', lat: -3.645, lon: -17.472, radius_km: 4, tags: ['landing', 'heritage', 'crewed'] },
  { id: 'apollo_15', name: 'Apollo 15 (Hadley-Apennine)', lat: 26.132, lon: 3.633, radius_km: 5, tags: ['landing', 'heritage', 'helium3', 'crewed'] },
  { id: 'apollo_16', name: 'Apollo 16 (Descartes)', lat: -8.973, lon: 15.500, radius_km: 4, tags: ['landing', 'heritage', 'crewed'] },
  { id: 'apollo_17', name: 'Apollo 17 (Taurus-Littrow)', lat: 20.191, lon: 30.772, radius_km: 5, tags: ['landing', 'heritage', 'helium3', 'crewed'] },

  // ============================================================
  // SOFT LANDINGS – Robotic (successful / partial)
  // ============================================================
  { id: 'luna_9', name: 'Luna 9 (first soft landing)', lat: 7.08, lon: -64.37, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'surveyor_1', name: 'Surveyor 1', lat: -2.47, lon: -43.34, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'luna_13', name: 'Luna 13', lat: 18.87, lon: -62.05, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'surveyor_3', name: 'Surveyor 3', lat: -3.02, lon: -23.42, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'surveyor_5', name: 'Surveyor 5', lat: 1.46, lon: 23.19, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'surveyor_6', name: 'Surveyor 6', lat: 0.47, lon: -1.43, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'surveyor_7', name: 'Surveyor 7', lat: -40.86, lon: -11.47, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'luna_16', name: 'Luna 16', lat: -0.51, lon: 56.36, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'luna_17', name: 'Luna 17 / Lunokhod 1', lat: 38.24, lon: -35.00, radius_km: 4, tags: ['landing', 'heritage'] },
  { id: 'luna_20', name: 'Luna 20', lat: 3.79, lon: 56.62, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'luna_21', name: 'Luna 21 / Lunokhod 2', lat: 25.85, lon: 30.45, radius_km: 4, tags: ['landing', 'heritage'] },
  { id: 'luna_24', name: 'Luna 24', lat: 12.71, lon: 62.21, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'change_3', name: "Chang'e 3 / Yutu", lat: 44.12, lon: -19.51, radius_km: 4, tags: ['landing', 'heritage'] },
  { id: 'change_4', name: "Chang'e 4 / Yutu-2 (far side)", lat: -45.46, lon: 177.59, radius_km: 5, tags: ['landing', 'heritage', 'political'] },
  { id: 'change_5', name: "Chang'e 5", lat: 43.06, lon: -51.92, radius_km: 4, tags: ['landing', 'heritage'] },
  { id: 'chandrayaan3', name: 'Chandrayaan-3 / Vikram', lat: -69.37, lon: 32.32, radius_km: 5, tags: ['landing', 'heritage', 'political'] },
  { id: 'slim', name: 'SLIM (Japan)', lat: -13.32, lon: 25.25, radius_km: 3, tags: ['landing', 'heritage'] },
  { id: 'im1_odysseus', name: 'IM-1 Odysseus', lat: -80.13, lon: 1.44, radius_km: 4, tags: ['landing', 'heritage'] },
  { id: 'change_6', name: "Chang'e 6 (far side sample)", lat: -41.64, lon: -153.99, radius_km: 5, tags: ['landing', 'heritage'] },
  { id: 'blue_ghost_1', name: 'Blue Ghost Mission 1', lat: 18.56, lon: 61.81, radius_km: 4, tags: ['landing', 'heritage'] },

  // ============================================================
  // MAJOR IMPACTS
  // ============================================================
  { id: 'luna_2', name: 'Luna 2 (first impact)', lat: 29.1, lon: 0.0, radius_km: 5, tags: ['impact', 'heritage', 'political'] },
  { id: 'ranger_7', name: 'Ranger 7', lat: -10.63, lon: -20.68, radius_km: 3, tags: ['impact', 'heritage'] },
  { id: 'ranger_8', name: 'Ranger 8', lat: 2.64, lon: 24.79, radius_km: 3, tags: ['impact', 'heritage'] },
  { id: 'ranger_9', name: 'Ranger 9', lat: -12.83, lon: -2.39, radius_km: 3, tags: ['impact', 'heritage'] },
  { id: 'lcross', name: 'LCROSS (Cabeus)', lat: -84.72, lon: -49.36, radius_km: 4, tags: ['impact', 'water_ice', 'science_interest'] },
  { id: 'chandrayaan2_crash', name: 'Chandrayaan-2 Vikram crash', lat: -70.88, lon: 22.78, radius_km: 3, tags: ['impact'] },
  { id: 'luna_25_crash', name: 'Luna 25 crash', lat: -69.55, lon: 61.4, radius_km: 3, tags: ['impact'] },
  { id: 'falcon9_2026', name: 'Falcon 9 upper stage impact (2026)', lat: 19.46, lon: -93.59, radius_km: 3, tags: ['impact'] },

  // ============================================================
  // WATER ICE / PSRs (key south-polar craters)
  // ============================================================
  { id: 'shackleton', name: 'Shackleton Crater', lat: -89.67, lon: 129.78, radius_km: 11, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'cabeus', name: 'Cabeus Crater', lat: -85.33, lon: -42.13, radius_km: 50, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'shoemaker', name: 'Shoemaker Crater', lat: -88.14, lon: 45.91, radius_km: 26, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'haworth', name: 'Haworth Crater', lat: -86.9, lon: -4.0, radius_km: 26, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'faustini', name: 'Faustini Crater', lat: -87.18, lon: 84.31, radius_km: 21, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'de_gerlache', name: 'de Gerlache Crater', lat: -88.48, lon: -88.34, radius_km: 16, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'sverdrup', name: 'Sverdrup Crater', lat: -88.32, lon: -153.39, radius_km: 17, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'nobile', name: 'Nobile Crater', lat: -85.2, lon: 53.5, radius_km: 30, tags: ['water_ice', 'psr', 'science_interest'] },
  { id: 'malapert', name: 'Malapert Massif / region', lat: -86.0, lon: 0.0, radius_km: 25, tags: ['science_interest', 'political'] },

  // ============================================================
  // HELIUM-3 / HIGH-Ti REGIONS
  // ============================================================
  { id: 'taurus_littrow', name: 'Taurus-Littrow (Apollo 17)', lat: 20.19, lon: 30.77, radius_km: 15, tags: ['helium3', 'science_interest'] },
  { id: 'hadley_rille', name: 'Hadley Rille (Apollo 15)', lat: 26.13, lon: 3.63, radius_km: 12, tags: ['helium3', 'science_interest'] },
  { id: 'mare_tranquillitatis_w', name: 'Western Mare Tranquillitatis (high-Ti)', lat: 8.0, lon: 30.0, radius_km: 90, tags: ['helium3'] },
  { id: 'oceanus_procellarum', name: 'Oceanus Procellarum high-Ti zones', lat: 18.0, lon: -57.0, radius_km: 150, tags: ['helium3'] },
  { id: 'mare_imbrium', name: 'Mare Imbrium (selected high-Ti)', lat: 35.0, lon: -15.0, radius_km: 80, tags: ['helium3'] },

  // ============================================================
  // MAJOR GEOLOGICAL / SCIENCE FEATURES
  // ============================================================
  { id: 'spa_basin', name: 'South Pole-Aitken Basin', lat: -53, lon: -169, radius_km: 1100, tags: ['science_interest', 'geology', 'data_value'] },
  { id: 'daedalus', name: 'Daedalus Crater (far-side radio candidate)', lat: -5.9, lon: 179.4, radius_km: 47, tags: ['science_interest', 'radio_quiet', 'em_radio'] },
  { id: 'tycho', name: 'Tycho Crater', lat: -43.3, lon: -11.2, radius_km: 43, tags: ['geology', 'science_interest'] },
  { id: 'copernicus', name: 'Copernicus Crater', lat: 9.6, lon: -20.1, radius_km: 47, tags: ['geology'] },
  { id: 'aristarchus', name: 'Aristarchus Plateau', lat: 23.7, lon: -47.5, radius_km: 40, tags: ['geology', 'science_interest'] },

  // ============================================================
  // POLITICAL / SYMBOLIC / VIEWSHED
  // ============================================================
  { id: 'south_pole_region', name: 'South Pole Region (Artemis / ILRS focus)', lat: -89.5, lon: 0, radius_km: 80, tags: ['political'] },
  { id: 'earthrise_view', name: 'Classic Earthrise viewpoints (near-side limb)', lat: 0, lon: 90, radius_km: 25, tags: ['viewshed'] },
  { id: 'farside_vista', name: 'Farside antipode vista', lat: 0, lon: 180, radius_km: 30, tags: ['viewshed'] },

  // ============================================================
  // RADIO QUIET / ELECTROMAGNETIC
  // ============================================================
  {
    id: 'far_side_radio',
    name: 'Radio Quiet Zone (Far Side)',
    tags: ['radio_quiet', 'em_radio'],
    geometry: {
      type: 'hemisphere',
      lat: 0,
      lon: 180,
      radius_km: 1737.4,
      opacity: 0.12
    }
  },

  // ============================================================
  // ACTIVE / NOTABLE ORBITS (geometry objects)
  // ============================================================
  {
    id: 'lro_orbit',
    name: 'LRO (polar ~50-200 km)',
    tags: ['orbits', 'stable_orbits', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 100,
      inclination: 90,
      line_width: 2,
      dash: false,
      color: '#44aaff'
    }
  },
  {
    id: 'danuri_orbit',
    name: 'Danuri / KPLO (polar ~100 km)',
    tags: ['orbits', 'stable_orbits', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 100,
      inclination: 90,
      line_width: 1.5,
      dash: false,
      color: '#88ccff'
    }
  },
  {
    id: 'chandrayaan2_orbiter',
    name: 'Chandrayaan-2 Orbiter (~100 km polar)',
    tags: ['orbits', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 100,
      inclination: 90,
      line_width: 1.5,
      dash: false,
      color: '#aaddff'
    }
  },
  {
    id: 'queqiao_l2',
    name: 'Queqiao (Earth-Moon L2 halo)',
    tags: ['orbits', 'lagrange', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 65000,
      inclination: 30,
      line_width: 2.5,
      dash: true,
      color: '#ff88cc'
    }
  },
  {
    id: 'queqiao2',
    name: 'Queqiao-2 (L2 / elliptical relay)',
    tags: ['orbits', 'lagrange', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 40000,
      inclination: 45,
      line_width: 2,
      dash: true,
      color: '#ff99dd'
    }
  },
  {
    id: 'capstone_nrho',
    name: 'CAPSTONE (NRHO L2)',
    tags: ['orbits', 'lagrange', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 70000,
      inclination: 60,
      line_width: 2.5,
      dash: true,
      color: '#ffaaee'
    }
  },
  {
    id: 'low_lunar_polar',
    name: 'Generic Low Lunar Polar Orbit (100 km)',
    tags: ['orbits', 'stable_orbits'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 100,
      inclination: 90,
      line_width: 1,
      dash: false,
      color: '#aaccff'
    }
  },
  {
    id: 'gateway_nrho_concept',
    name: 'Lunar Gateway NRHO (planned)',
    tags: ['orbits', 'lagrange'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 70000,
      inclination: 60,
      line_width: 3,
      dash: true,
      color: '#ffccff'
    }
  }
];

// ---- LAYER DEFINITIONS ----
export const LAYER_DEFS = {
  // Extractable
  water_ice: {
    label: 'Water Ice (PSR)',
    color: '#4488ff',
    tags: ['water_ice'],
    desc: 'Permanently shadowed regions with confirmed or high-probability water ice'
  },
  helium3: {
    label: 'Helium-3',
    color: '#88ff88',
    tags: ['helium3'],
    desc: 'Solar-wind implanted ³He in mature high-Ti regolith'
  },

  // Spatial
  landing: {
    label: 'Soft Landings',
    color: '#ff6644',
    tags: ['landing'],
    desc: 'Successful or partial soft landings (crewed + robotic)'
  },
  impact: {
    label: 'Major Impacts',
    color: '#ff4422',
    tags: ['impact'],
    desc: 'Historically significant intentional or unintentional impacts'
  },
  orbits: {
    label: 'Lunar Orbits',
    color: '#88ccff',
    tags: ['orbits', 'stable_orbits'],
    desc: 'Low and medium lunar orbits (active + representative)'
  },
  lagrange: {
    label: 'Lagrange / Halo Orbits',
    color: '#ff88cc',
    tags: ['lagrange'],
    desc: 'Earth-Moon L1/L2 halo and near-rectilinear halo orbits'
  },
  active: {
    label: 'Currently Active',
    color: '#44ff88',
    tags: ['active'],
    desc: 'Spacecraft confirmed or believed still operating (Aug 2026)'
  },

  // Environmental
  psr: {
    label: 'PSR (Fragile Environments)',
    color: '#4488ff',
    tags: ['psr'],
    desc: 'Permanently shadowed cold traps'
  },
  science_interest: {
    label: 'Scientific Interest',
    color: '#44ffaa',
    tags: ['science_interest'],
    desc: 'High-priority science targets and unique sites'
  },
  geology: {
    label: 'Unique Geology',
    color: '#ff8844',
    tags: ['geology'],
    desc: 'Major basins, classic craters, volcanic provinces'
  },
  radio_quiet: {
    label: 'Radio Quiet Zone',
    color: '#8844ff',
    tags: ['radio_quiet'],
    desc: 'Far-side radio-quiet environment'
  },
  sensitive: {
    label: 'Contamination-Sensitive',
    color: '#ff4488',
    tags: ['sensitive'],
    desc: 'Pristine scientific zones requiring protection'
  },

  // Intangible
  heritage: {
    label: 'Heritage Sites',
    color: '#ff5555',
    tags: ['heritage'],
    desc: 'Historic landers, impactors, and artefacts'
  },
  political: {
    label: 'Political / Symbolic',
    color: '#ff66aa',
    tags: ['political'],
    desc: 'Firsts, national prestige, Artemis / ILRS focus areas'
  },
  data_value: {
    label: 'Scientific Data Value',
    color: '#66ccff',
    tags: ['data_value'],
    desc: 'Unmodified natural record of high scientific value'
  },
  viewshed: {
    label: 'Cultural / View-shed',
    color: '#ffaa66',
    tags: ['viewshed'],
    desc: 'Earthrise and farside vista locations'
  },
  crewed: {
    label: 'Crewed Landings',
    color: '#ffcc44',
    tags: ['crewed'],
    desc: 'Apollo crewed landing sites only'
  },

  // Electromagnetic
  em_radio: {
    label: 'EM / Radio Resource',
    color: '#8844ff',
    tags: ['em_radio'],
    desc: 'Radio-quiet far side as an electromagnetic resource'
  }
};

// ---- CATEGORIES ----
export const CATEGORIES = {
  'Extractable': ['water_ice', 'helium3'],
  'Spatial': ['landing', 'impact', 'orbits', 'lagrange', 'active'],
  'Environmental': ['psr', 'science_interest', 'geology', 'radio_quiet', 'sensitive'],
  'Intangible': ['heritage', 'political', 'data_value', 'viewshed', 'crewed'],
  'Electromagnetic': ['em_radio']
};