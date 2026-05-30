export const terrains = [
  {
    id: "plains",
    name: "Open Plains",
    emoji: "⛰️",
    background: "linear-gradient(to bottom, #87CEEB, #90EE90)",
    color: "#90EE90",
    modifiers: {
      infantry: 1.0,
      cavalry: 1.2, // Perfect for cavalry charges
      archers: 1.0,
      elephants: 1.1,
      warships: 0.0,
      siege: 1.0
    },
    navyAvailable: false
  },
  {
    id: "snow_mountain",
    name: "Snow-Covered Mountains",
    emoji: "🏔️",
    background: "linear-gradient(to bottom, #E0FFFF, #FFFFFF)",
    color: "#FFFFFF",
    modifiers: {
      infantry: 0.9,
      cavalry: 0.5, // Cavalry struggles in snow and incline
      archers: 0.8,
      elephants: 0.3, // Elephants hate the cold
      warships: 0.0,
      siege: 0.7
    },
    navyAvailable: false
  },
  {
    id: "desert",
    name: "Harsh Desert",
    emoji: "🏜️",
    background: "linear-gradient(to bottom, #FFDAB9, #F4A460)",
    color: "#F4A460",
    modifiers: {
      infantry: 0.8,
      cavalry: 0.9,
      archers: 0.9,
      elephants: 0.9,
      warships: 0.0,
      siege: 0.8
    },
    navyAvailable: false
  },
  {
    id: "forest",
    name: "Dense Forest",
    emoji: "🌲",
    background: "linear-gradient(to bottom, #2E8B57, #006400)",
    color: "#228B22",
    modifiers: {
      infantry: 1.2, // Good for ambushes
      cavalry: 0.4, // Terrible for mobility
      archers: 0.6, // Trees block arrows
      elephants: 0.5,
      warships: 0.0,
      siege: 0.3 // Can't move siege engines well
    },
    navyAvailable: false
  },
  {
    id: "coastal",
    name: "Coastal Beach",
    emoji: "🏖️",
    background: "linear-gradient(to bottom, #87CEEB, #F5DEB3)",
    color: "#F5DEB3",
    modifiers: {
      infantry: 0.9,
      cavalry: 0.8, // Sand slows down horses
      archers: 1.0,
      elephants: 0.8,
      warships: 1.5, // Navy dominates the coast
      siege: 1.0
    },
    navyAvailable: true
  },
  {
    id: "steppe",
    name: "Steppe",
    emoji: "🌾",
    background: "linear-gradient(to bottom, #BDB76B, #DAA520)",
    color: "#DAA520",
    modifiers: {
      infantry: 0.9,
      cavalry: 1.5, // The ultimate cavalry terrain
      archers: 1.1,
      elephants: 1.0,
      warships: 0.0,
      siege: 1.0
    },
    navyAvailable: false
  },
  {
    id: "river",
    name: "River Delta",
    emoji: "🌊",
    background: "linear-gradient(to bottom, #4682B4, #5F9EA0)",
    color: "#4682B4",
    modifiers: {
      infantry: 0.7, // Mud and water slow movement
      cavalry: 0.6,
      archers: 1.0,
      elephants: 0.8,
      warships: 1.2, // Shallow draft ships excel
      siege: 0.5
    },
    navyAvailable: true
  }
];

export const getTerrainById = (id) => terrains.find(t => t.id === id);
