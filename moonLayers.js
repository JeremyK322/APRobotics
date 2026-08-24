// moonLayers.js
// Comprehensive Moon Viewer data - natural lunar surface features, historical/recent landing sites, and active orbits

export const FEATURES = [
  // ============================================================
  // NATURAL FEATURES - Maria / Seas
  // ============================================================
  { id: 'mare_tranquillitatis', name: 'Mare Tranquillitatis', lat: 8.5, lon: 31.4, radius_km: 437, tags: ['natural', 'maria'] },
  { id: 'mare_imbrium', name: 'Mare Imbrium', lat: 32.8, lon: -15.6, radius_km: 570, tags: ['natural', 'maria', 'helium3'] },
  { id: 'mare_serenitatis', name: 'Mare Serenitatis', lat: 28.0, lon: 17.5, radius_km: 374, tags: ['natural', 'maria'] },
  { id: 'mare_crisium', name: 'Mare Crisium', lat: 17.0, lon: 59.1, radius_km: 281, tags: ['natural', 'maria'] },
  { id: 'oceanus_procellarum', name: 'Oceanus Procellarum', lat: 18.4, lon: -57.4, radius_km: 1200, tags: ['natural', 'maria', 'helium3'] },
  { id: 'mare_orientale', name: 'Mare Orientale', lat: -19.4, lon: -92.8, radius_km: 164, tags: ['natural', 'maria'] },
  { id: 'mare_nectaris', name: 'Mare Nectaris', lat: -15.2, lon: 35.5, radius_km: 167, tags: ['natural', 'maria'] },
  { id: 'mare_humorum', name: 'Mare Humorum', lat: -24.4, lon: -38.6, radius_km: 195, tags: ['natural', 'maria'] },
  { id: 'mare_moscoviense', name: 'Mare Moscoviense (Far Side)', lat: 27.3, lon: 147.9, radius_km: 138, tags: ['natural', 'maria'] },
  { id: 'mare_ingenii', name: 'Mare Ingenii (Far Side)', lat: -33.7, lon: 163.5, radius_km: 159, tags: ['natural', 'maria'] },

  // ============================================================
  // NATURAL FEATURES - Major Craters
  // ============================================================
  { id: 'tycho', name: 'Tycho Crater', lat: -43.3, lon: -11.2, radius_km: 85, tags: ['natural', 'craters', 'geology'] },
  { id: 'copernicus', name: 'Copernicus Crater', lat: 9.6, lon: -20.1, radius_km: 93, tags: ['natural', 'craters', 'geology'] },
  { id: 'aristarchus', name: 'Aristarchus Crater', lat: 23.7, lon: -47.4, radius_km: 40, tags: ['natural', 'craters', 'geology', 'science_interest'] },
  { id: 'plato', name: 'Plato Crater', lat: 51.6, lon: -9.3, radius_km: 101, tags: ['natural', 'craters'] },
  { id: 'clavius', name: 'Clavius Crater', lat: -58.4, lon: -14.4, radius_km: 225, tags: ['natural', 'craters'] },
  { id: 'kepler', name: 'Kepler Crater', lat: 8.1, lon: -38.0, radius_km: 31, tags: ['natural', 'craters'] },
  { id: 'archimedes', name: 'Archimedes Crater', lat: 29.7, lon: -4.0, radius_km: 83, tags: ['natural', 'craters'] },
  { id: 'tsiolkovskiy', name: 'Tsiolkovskiy Crater (Far Side)', lat: -20.4, lon: 129.1, radius_km: 185, tags: ['natural', 'craters', 'science_interest'] },
  { id: 'jackson', name: 'Jackson Crater (Far Side)', lat: 22.1, lon: -163.3, radius_km: 71, tags: ['natural', 'craters'] },
  { id: 'korolev', name: 'Korolev Basin/Crater (Far Side)', lat: -4.0, lon: -157.4, radius_km: 437, tags: ['natural', 'craters', 'basins'] },

  // ============================================================
  // NATURAL FEATURES - Mountains & Basins
  // ============================================================
  { id: 'montes_apenninus', name: 'Montes Apenninus', lat: 18.9, lon: 3.7, radius_km: 300, tags: ['natural', 'mountains', 'geology'] },
  { id: 'montes_caucasus', name: 'Montes Caucasus', lat: 38.4, lon: 10.0, radius_km: 260, tags: ['natural', 'mountains'] },
  { id: 'montes_alpes', name: 'Montes Alpes', lat: 46.4, lon: -0.8, radius_km: 180, tags: ['natural', 'mountains'] },
  { id: 'spa_basin', name: 'South Pole-Aitken Basin', lat: -53.0, lon: -169.0, radius_km: 1250, tags: ['natural', 'basins', 'science_interest', 'data_value'] },

  // ============================================================
  // SOFT LANDINGS - Crewed (Apollo)
  // ============================================================
  { id: 'apollo_11', name: 'Apollo 11 (Tranquility Base)', lat: 0.674, lon: 23.473, radius_km: 10, tags: ['landing', 'heritage', 'political', 'crewed'] },
  { id: 'apollo_12', name: 'Apollo 12', lat: -3.013, lon: -23.422, radius_km: 10, tags: ['landing', 'heritage', 'crewed'] },
  { id: 'apollo_14', name: 'Apollo 14', lat: -3.645, lon: -17.472, radius_km: 10, tags: ['landing', 'heritage', 'crewed'] },
  { id: 'apollo_15', name: 'Apollo 15 (Hadley-Apennine)', lat: 26.132, lon: 3.633, radius_km: 10, tags: ['landing', 'heritage', 'crewed'] },
  { id: 'apollo_16', name: 'Apollo 16 (Descartes)', lat: -8.973, lon: 15.500, radius_km: 10, tags: ['landing', 'heritage', 'crewed'] },
  { id: 'apollo_17', name: 'Apollo 17 (Taurus-Littrow)', lat: 20.191, lon: 30.772, radius_km: 10, tags: ['landing', 'heritage', 'crewed'] },

  // ============================================================
  // SOFT LANDINGS - Robotic (Historic & Recent)
  // ============================================================
  { id: 'luna_9', name: 'Luna 9 (first soft landing)', lat: 7.08, lon: -64.37, radius_km: 10, tags: ['landing', 'heritage'] },
  { id: 'surveyor_1', name: 'Surveyor 1', lat: -2.47, lon: -43.34, radius_km: 10, tags: ['landing', 'heritage'] },
  { id: 'luna_16', name: 'Luna 16', lat: -0.51, lon: 56.36, radius_km: 10, tags: ['landing', 'heritage'] },
  { id: 'luna_17', name: 'Luna 17 / Lunokhod 1', lat: 38.24, lon: -35.00, radius_km: 10, tags: ['landing', 'heritage'] },
  { id: 'luna_20', name: 'Luna 20', lat: 3.79, lon: 56.62, radius_km: 10, tags: ['landing', 'heritage'] },
  { id: 'luna_21', name: 'Luna 21 / Lunokhod 2', lat: 25.85, lon: 30.45, radius_km: 10, tags: ['landing', 'heritage'] },
  { id: 'luna_24', name: 'Luna 24', lat: 12.71, lon: 62.21, radius_km: 10, tags: ['landing', 'heritage'] },
  { id: 'change_3', name: "Chang'e 3 / Yutu", lat: 44.12, lon: -19.51, radius_km: 10, tags: ['landing', 'heritage'] },
  { id: 'change_4', name: "Chang'e 4 / Yutu-2 (Far Side)", lat: -45.46, lon: 177.59, radius_km: 10, tags: ['landing', 'heritage', 'political'] },
  { id: 'change_5', name: "Chang'e 5", lat: 43.06, lon: -51.92, radius_km: 10, tags: ['landing', 'heritage'] },
  { id: 'blue_ghost_1', name: 'Blue Ghost Mission 1 (Firefly)', lat: 18.56, lon: 61.81, radius_km: 10, tags: ['landing', 'active'] },
  { id: 'chandrayaan3', name: 'Chandrayaan-3 / Vikram', lat: -69.37, lon: 32.32, radius_km: 10, tags: ['landing', 'heritage', 'political', 'active'] },
  { id: 'slim', name: 'SLIM (Japan)', lat: -13.32, lon: 25.25, radius_km: 10, tags: ['landing', 'heritage', 'active'] },
  { id: 'im1_odysseus', name: 'IM-1 Odysseus', lat: -80.13, lon: 1.44, radius_km: 10, tags: ['landing', 'heritage', 'active'] },
  { id: 'change_6', name: "Chang'e 6 (Far Side sample)", lat: -41.64, lon: -153.99, radius_km: 10, tags: ['landing', 'heritage', 'political', 'active'] },

  // ============================================================
  // MAJOR IMPACTS
  // ============================================================
  { id: 'luna_2', name: 'Luna 2 (first impact)', lat: 29.1, lon: 0.0, radius_km: 10, tags: ['impact', 'heritage', 'political'] },
  { id: 'ranger_7', name: 'Ranger 7', lat: -10.63, lon: -20.68, radius_km: 10, tags: ['impact', 'heritage'] },
  { id: 'lcross', name: 'LCROSS (Cabeus)', lat: -84.72, lon: -49.36, radius_km: 10, tags: ['impact', 'water_ice', 'science_interest'] },
  { id: 'chandrayaan2_crash', name: 'Chandrayaan-2 Vikram crash', lat: -70.88, lon: 22.78, radius_km: 10, tags: ['impact'] },
  { id: 'luna_25_crash', name: 'Luna 25 crash', lat: -69.55, lon: 61.4, radius_km: 10, tags: ['impact'] },
  { id: 'hakuto_r_crash', name: 'Hakuto-R M1 crash', lat: 47.58, lon: 44.09, radius_km: 10, tags: ['impact'] },
  { id: 'peregrine_impact', name: 'Peregrine Mission 1', lat: 35.2, lon: -30.5, radius_km: 10, tags: ['impact'] },

  // ============================================================
  // WATER ICE / PSRs (key south-polar craters)
  // ============================================================
  { id: 'shackleton', name: 'Shackleton Crater', lat: -89.67, lon: 129.78, radius_km: 21, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'cabeus', name: 'Cabeus Crater', lat: -85.33, lon: -42.13, radius_km: 50, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'shoemaker', name: 'Shoemaker Crater', lat: -88.14, lon: 45.91, radius_km: 26, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },
  { id: 'haworth', name: 'Haworth Crater', lat: -86.9, lon: -4.0, radius_km: 26, tags: ['water_ice', 'psr', 'science_interest', 'sensitive'] },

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
  // ACTIVE / NOTABLE ORBITS WITH DYNAMIC SATELLITES
  // ============================================================
  {
    id: 'lro_orbit',
    name: 'LRO (Lunar Reconnaissance Orbiter)',
    tags: ['orbits', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 100,
      inclination: 90,
      color: '#44aaff',
      has_satellite: true,
      satellite_name: 'LRO',
      speed: 0.25
    }
  },
  {
    id: 'danuri_orbit',
    name: 'Danuri / KPLO',
    tags: ['orbits', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 100,
      inclination: 75,
      color: '#88ccff',
      has_satellite: true,
      satellite_name: 'Danuri',
      speed: 0.30
    }
  },
  {
    id: 'chandrayaan2_orbiter',
    name: 'Chandrayaan-2 Orbiter',
    tags: ['orbits', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 100,
      inclination: 88,
      color: '#aaddff',
      has_satellite: true,
      satellite_name: 'Chandrayaan-2',
      speed: 0.22
    }
  },
  {
    id: 'queqiao_l2',
    name: 'Queqiao Relay (L2 Halo)',
    tags: ['orbits', 'lagrange', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 3500,
      inclination: 30,
      dash: true,
      color: '#ff88cc',
      has_satellite: true,
      satellite_name: 'Queqiao',
      speed: 0.15
    }
  },
  {
    id: 'queqiao2_relay',
    name: 'Queqiao-2 Relay',
    tags: ['orbits', 'lagrange', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 2500,
      inclination: 55,
      dash: true,
      color: '#ff99dd',
      has_satellite: true,
      satellite_name: 'Queqiao-2',
      speed: 0.18
    }
  },
  {
    id: 'capstone_nrho',
    name: 'CAPSTONE (NRHO)',
    tags: ['orbits', 'lagrange', 'active'],
    geometry: {
      type: 'orbit',
      radius_km: 1737.4 + 4000,
      inclination: 65,
      dash: true,
      color: '#ffaaee',
      has_satellite: true,
      satellite_name: 'CAPSTONE',
      speed: 0.20
    }
  }
];

// ---- LAYER DEFINITIONS ----
export const LAYER_DEFS = {
  // Natural Features
  maria: {
    label: 'Maria & Lunar Seas',
    color: '#6688aa',
    tags: ['maria'],
    desc: 'Large dark basaltic plains formed by ancient volcanic eruptions'
  },
  craters: {
    label: 'Major Craters',
    color: '#aaccdd',
    tags: ['craters'],
    desc: 'Prominent impact craters across near and far sides'
  },
  mountains: {
    label: 'Mountain Ranges & Ridges',
    color: '#ddbbaa',
    tags: ['mountains'],
    desc: 'Major mountain ranges rimming ancient impact basins'
  },
  basins: {
    label: 'Basins & Formations',
    color: '#bbaacc',
    tags: ['basins'],
    desc: 'Large impact basins and regional geology'
  },

  // Extractable
  water_ice: {
    label: 'Water Ice (PSR)',
    color: '#4488ff',
    tags: ['water_ice'],
    desc: 'Permanently shadowed regions with confirmed or high-probability water ice'
  },
  helium3: {
    label: 'Helium-3 Regions',
    color: '#88ff88',
    tags: ['helium3'],
    desc: 'Solar-wind implanted 3He in mature high-titanium regolith'
  },

  // Spatial
  landing: {
    label: 'Soft Landings',
    color: '#ff6644',
    tags: ['landing'],
    desc: 'Successful soft landings (crewed + robotic)'
  },
  impact: {
    label: 'Major Impacts',
    color: '#ff4422',
    tags: ['impact'],
    desc: 'Historically significant intentional or unintentional impacts'
  },
  orbits: {
    label: 'Active Lunar Orbits',
    color: '#88ccff',
    tags: ['orbits'],
    desc: 'Orbits and active spacecraft around the Moon'
  },
  lagrange: {
    label: 'Lagrange & Halo Orbits',
    color: '#ff88cc',
    tags: ['lagrange'],
    desc: 'L1/L2 halo and near-rectilinear halo orbit trajectories'
  },
  active: {
    label: 'Currently Active Missions',
    color: '#44ff88',
    tags: ['active'],
    desc: 'Active surface landers and operational satellites'
  },

  // Environmental
  psr: {
    label: 'PSR (Fragile Environments)',
    color: '#4488ff',
    tags: ['psr'],
    desc: 'Permanently shadowed cold traps'
  },
  science_interest: {
    label: 'High Scientific Interest',
    color: '#44ffaa',
    tags: ['science_interest'],
    desc: 'High-priority targets for geological and physical research'
  },
  geology: {
    label: 'Unique Geology',
    color: '#ff8844',
    tags: ['geology'],
    desc: 'Volcanic features, ray systems, and rim structures'
  },
  radio_quiet: {
    label: 'Radio Quiet Zone',
    color: '#8844ff',
    tags: ['radio_quiet'],
    desc: 'Far-side electromagnetic radio quiet zone'
  },
  sensitive: {
    label: 'Contamination-Sensitive',
    color: '#ff4488',
    tags: ['sensitive'],
    desc: 'Pristine scientific environments requiring protection'
  },

  // Intangible
  heritage: {
    label: 'Heritage Sites',
    color: '#ff5555',
    tags: ['heritage'],
    desc: 'Historic spacecraft landing and impact locations'
  },
  political: {
    label: 'Political & Symbolic Sites',
    color: '#ff66aa',
    tags: ['political'],
    desc: 'Pioneering achievements and exploration focus areas'
  },
  data_value: {
    label: 'Scientific Data Value',
    color: '#66ccff',
    tags: ['data_value'],
    desc: 'Unmodified planetary records of high scientific value'
  },
  crewed: {
    label: 'Crewed Landings',
    color: '#ffcc44',
    tags: ['crewed'],
    desc: 'Apollo crewed landing locations'
  },

  // Electromagnetic
  em_radio: {
    label: 'EM / Radio Resource',
    color: '#8844ff',
    tags: ['em_radio'],
    desc: 'Far side radio quiet zone environment'
  }
};

// ---- CATEGORIES ----
export const CATEGORIES = {
  'Natural Features': ['maria', 'craters', 'mountains', 'basins'],
  'Extractable': ['water_ice', 'helium3'],
  'Spatial': ['landing', 'impact', 'orbits', 'lagrange', 'active'],
  'Environmental': ['psr', 'science_interest', 'geology', 'radio_quiet', 'sensitive'],
  'Intangible': ['heritage', 'political', 'data_value', 'crewed'],
  'Electromagnetic': ['em_radio']
};
