import { create } from 'zustand';
import { armies, getArmyById } from '../data/armies';
import { terrains } from '../data/terrains';

export const useBattleStore = create((set, get) => ({
  // Setup Phase State
  phase: "setup", // "setup" | "battle" | "result"
  
  armyA: {
    id: "mongols",
    totalSoldiers: 50000,
    unitBreakdown: { ...armies.find(a => a.id === "mongols").defaultUnits }
  },
  
  armyB: {
    id: "rajputs",
    totalSoldiers: 60000,
    unitBreakdown: { ...armies.find(a => a.id === "rajputs").defaultUnits }
  },
  
  terrainId: "plains",
  
  // Battle Simulation State
  units: [],
  tickCount: 0,
  winner: null,
  isPaused: false,
  speed: 1, // 0.5, 1, 2, 4
  battleLog: [],

  // --- Actions ---

  setPhase: (phase) => set({ phase }),
  
  setArmyAId: (id) => set((state) => {
    const army = getArmyById(id);
    return {
      armyA: {
        ...state.armyA,
        id,
        unitBreakdown: { ...army.defaultUnits }
      }
    };
  }),

  setArmyBId: (id) => set((state) => {
    const army = getArmyById(id);
    return {
      armyB: {
        ...state.armyB,
        id,
        unitBreakdown: { ...army.defaultUnits }
      }
    };
  }),

  setArmyATotal: (total) => set((state) => ({ armyA: { ...state.armyA, totalSoldiers: total } })),
  setArmyBTotal: (total) => set((state) => ({ armyB: { ...state.armyB, totalSoldiers: total } })),
  
  setArmyABreakdown: (breakdown) => set((state) => ({ armyA: { ...state.armyA, unitBreakdown: breakdown } })),
  setArmyBBreakdown: (breakdown) => set((state) => ({ armyB: { ...state.armyB, unitBreakdown: breakdown } })),
  
  setTerrainId: (terrainId) => set({ terrainId }),
  
  setSpeed: (speed) => set({ speed }),
  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
  
  addLogEvent: (message) => set((state) => {
    const newLog = [message, ...state.battleLog].slice(0, 50); // Keep last 50 events
    return { battleLog: newLog };
  }),

  // Used by the SimulationEngine to update the frame state
  updateSimulationState: (units, tickCount) => set({ units, tickCount }),
  
  declareWinner: (winnerId) => set({ 
    winner: winnerId,
    phase: "result",
    isPaused: true
  }),

  resetBattle: () => set({
    phase: "setup",
    units: [],
    tickCount: 0,
    winner: null,
    isPaused: false,
    battleLog: []
  })
}));
