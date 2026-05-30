export const armies = [
  {
    id: "mongols",
    name: "Mongol Empire (Genghis Khan)",
    era: "1206–1227 CE",
    leader: "Genghis Khan",
    flag: "🏇",
    color: "#8B0000",
    description: "Masters of mobile warfare, relying heavily on horse archers and rapid cavalry maneuvers.",
    terrainAffinity: {
      steppe: 1.5,
      snow_mountain: 1.2,
      desert: 0.9,
      forest: 0.7,
      coastal: 0.6,
      plains: 1.4,
      river: 0.8
    },
    defaultUnits: {
      infantry: 0.10,
      cavalry: 0.60,
      archers: 0.25,
      elephants: 0.00,
      warships: 0.00,
      siege: 0.05
    },
    unitCaps: {
      cavalry: 1.0,
      elephants: 0.0,
      warships: 0.05
    },
    strengths: ["Cavalry speed", "Hit-and-run tactics", "Ranged combat"],
    weaknesses: ["Naval combat", "Jungle/dense terrain"]
  },
  {
    id: "rajputs",
    name: "Rajput Confederacy (Maha Rana Pratap)",
    era: "1540–1597 CE",
    leader: "Maha Rana Pratap",
    flag: "🐘",
    color: "#FF8C00",
    description: "Fierce warriors known for their heavy cavalry, war elephants, and unyielding infantry.",
    terrainAffinity: {
      steppe: 1.0,
      snow_mountain: 0.7,
      desert: 1.4,
      forest: 1.1,
      coastal: 0.8,
      plains: 1.2,
      river: 0.9
    },
    defaultUnits: {
      infantry: 0.40,
      cavalry: 0.35,
      archers: 0.10,
      elephants: 0.15,
      warships: 0.00,
      siege: 0.00
    },
    unitCaps: {
      cavalry: 0.60,
      elephants: 0.25,
      warships: 0.10
    },
    strengths: ["War Elephants", "Desert warfare", "Heavy Infantry"],
    weaknesses: ["Snow/Cold weather", "Ranged mobility"]
  },
  {
    id: "marathas",
    name: "Maratha Empire",
    era: "1674–1818 CE",
    leader: "Shivaji Maharaj",
    flag: "🚩",
    color: "#FFA500",
    description: "Exceptional light cavalry and guerrilla warfare tactics, highly adaptable to hilly terrains.",
    terrainAffinity: {
      steppe: 1.1,
      snow_mountain: 0.8,
      desert: 1.0,
      forest: 1.4,
      coastal: 1.2,
      plains: 1.2,
      river: 1.1
    },
    defaultUnits: {
      infantry: 0.40,
      cavalry: 0.45,
      archers: 0.10,
      elephants: 0.02,
      warships: 0.03,
      siege: 0.00
    },
    unitCaps: {
      cavalry: 0.70,
      elephants: 0.05,
      warships: 0.20
    },
    strengths: ["Guerrilla tactics", "Light cavalry", "Hilly/Forest terrain"],
    weaknesses: ["Heavy pitched battles", "Siege defense"]
  },
  {
    id: "khilji",
    name: "Delhi Sultanate (Alauddin Khilji)",
    era: "1296–1316 CE",
    leader: "Alauddin Khilji",
    flag: "☪️",
    color: "#006400",
    description: "A formidable mix of Central Asian cavalry tactics and Indian war elephants.",
    terrainAffinity: {
      steppe: 1.2,
      snow_mountain: 0.9,
      desert: 1.2,
      forest: 0.9,
      coastal: 0.8,
      plains: 1.3,
      river: 1.0
    },
    defaultUnits: {
      infantry: 0.35,
      cavalry: 0.40,
      archers: 0.15,
      elephants: 0.10,
      warships: 0.00,
      siege: 0.00
    },
    unitCaps: {
      cavalry: 0.60,
      elephants: 0.15,
      warships: 0.00
    },
    strengths: ["Mixed arms", "Cavalry charges", "War Elephants"],
    weaknesses: ["Naval capabilities", "Dense forests"]
  },
  {
    id: "alexander",
    name: "Macedonian Empire (Alexander the Great)",
    era: "336–323 BCE",
    leader: "Alexander the Great",
    flag: "☀️",
    color: "#FFD700",
    description: "Unbeatable phalanx infantry formations supported by elite Companion cavalry.",
    terrainAffinity: {
      steppe: 1.2,
      snow_mountain: 0.8,
      desert: 1.1,
      forest: 0.8,
      coastal: 1.3,
      plains: 1.5,
      river: 1.1
    },
    defaultUnits: {
      infantry: 0.60,
      cavalry: 0.25,
      archers: 0.10,
      elephants: 0.00,
      warships: 0.00,
      siege: 0.05
    },
    unitCaps: {
      cavalry: 0.40,
      elephants: 0.00,
      warships: 0.20
    },
    strengths: ["Phalanx Infantry", "Companion Cavalry", "Tactical discipline"],
    weaknesses: ["Broken terrain", "War Elephants"]
  },
  {
    id: "romans",
    name: "Roman Legion",
    era: "27 BCE–476 CE",
    leader: "Julius Caesar",
    flag: "🦅",
    color: "#B22222",
    description: "Highly disciplined heavy infantry legions, excellent engineering and siege capabilities.",
    terrainAffinity: {
      steppe: 1.1,
      snow_mountain: 1.0,
      desert: 0.9,
      forest: 1.1,
      coastal: 1.4,
      plains: 1.4,
      river: 1.2
    },
    defaultUnits: {
      infantry: 0.70,
      cavalry: 0.10,
      archers: 0.10,
      elephants: 0.00,
      warships: 0.05,
      siege: 0.05
    },
    unitCaps: {
      cavalry: 0.20,
      elephants: 0.00,
      warships: 0.30
    },
    strengths: ["Heavy Infantry", "Siege warfare", "Discipline"],
    weaknesses: ["Weak cavalry", "Mobility"]
  },
  {
    id: "viking",
    name: "Norse Vikings",
    era: "793–1066 CE",
    leader: "Ragnar Lothbrok",
    flag: "⛵",
    color: "#4682B4",
    description: "Fearsome raiders excelling in naval movement, coastal attacks, and fierce infantry combat.",
    terrainAffinity: {
      steppe: 0.8,
      snow_mountain: 1.5,
      desert: 0.5,
      forest: 1.2,
      coastal: 1.5,
      plains: 1.0,
      river: 1.5
    },
    defaultUnits: {
      infantry: 0.60,
      cavalry: 0.05,
      archers: 0.15,
      elephants: 0.00,
      warships: 0.20,
      siege: 0.00
    },
    unitCaps: {
      cavalry: 0.10,
      elephants: 0.00,
      warships: 0.50
    },
    strengths: ["Naval superiority", "Winter warfare", "Berserker infantry"],
    weaknesses: ["Cavalry", "Open plains combat", "Desert"]
  },
  {
    id: "ottoman",
    name: "Ottoman Empire",
    era: "1299–1922 CE",
    leader: "Suleiman the Magnificent",
    flag: "🌙",
    color: "#2E8B57",
    description: "Pioneers of gunpowder warfare, with elite Janissary infantry and devastating cannons.",
    terrainAffinity: {
      steppe: 1.1,
      snow_mountain: 0.9,
      desert: 1.2,
      forest: 1.0,
      coastal: 1.4,
      plains: 1.3,
      river: 1.1
    },
    defaultUnits: {
      infantry: 0.40,
      cavalry: 0.30,
      archers: 0.10,
      elephants: 0.00,
      warships: 0.10,
      siege: 0.10
    },
    unitCaps: {
      cavalry: 0.50,
      elephants: 0.00,
      warships: 0.30
    },
    strengths: ["Gunpowder/Siege", "Janissary Infantry", "Balanced forces"],
    weaknesses: ["Extreme cold", "Heavy cavalry shock"]
  }
];

export const unitTypes = [
  "infantry", "cavalry", "archers", "elephants", "warships", "siege"
];

export const getArmyById = (id) => armies.find(a => a.id === id);
