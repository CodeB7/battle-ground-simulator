import { getArmyById } from '../data/armies';
import { getTerrainById } from '../data/terrains';

// Base stats for unit types
const UNIT_STATS = {
  infantry: { hp: 100, attack: 10, range: 10, speed: 1.0, size: 2, color: '#CCCCCC' },
  cavalry: { hp: 150, attack: 15, range: 12, speed: 2.5, size: 3, color: '#888888' },
  archers: { hp: 80, attack: 8, range: 60, speed: 1.2, size: 2, color: '#AAAAAA' },
  elephants: { hp: 500, attack: 30, range: 15, speed: 0.7, size: 5, color: '#444444' },
  warships: { hp: 300, attack: 25, range: 100, speed: 1.5, size: 4, color: '#222222' },
  siege: { hp: 200, attack: 40, range: 120, speed: 0.5, size: 4, color: '#666666' }
};

export class SimulationEngine {
  constructor(store) {
    this.store = store;
    this.units = [];
    this.tickCount = 0;
    this.terrain = null;
    this.armyAData = null;
    this.armyBData = null;
  }

  initialize() {
    const state = this.store.getState();
    this.terrain = getTerrainById(state.terrainId);
    this.armyAData = getArmyById(state.armyA.id);
    this.armyBData = getArmyById(state.armyB.id);
    
    this.units = [];
    this.tickCount = 0;

    // To prevent rendering 100,000 units on a canvas, we use a scale factor
    // 1 agent on canvas = N actual soldiers. Let's aim for max 1000 agents total for performance.
    const totalSoldiers = state.armyA.totalSoldiers + state.armyB.totalSoldiers;
    const targetMaxAgents = 800;
    const scale = Math.max(1, totalSoldiers / targetMaxAgents);
    
    this.spawnArmy(state.armyA, 'A', this.armyAData, scale, 0.1, 0.4);
    this.spawnArmy(state.armyB, 'B', this.armyBData, scale, 0.6, 0.9);
    
    this.store.getState().addLogEvent(`Battle started on ${this.terrain.name}!`);
    this.store.getState().addLogEvent(`${this.armyAData.name} vs ${this.armyBData.name}`);
    
    this.updateStore();
  }

  spawnArmy(armyState, side, armyData, scale, minX, maxX) {
    const totalAgents = Math.floor(armyState.totalSoldiers / scale);
    
    // Base modifiers for the army on this terrain
    const armyTerrainAffinity = armyData.terrainAffinity[this.terrain.id] || 1.0;

    Object.entries(armyState.unitBreakdown).forEach(([type, percentage]) => {
      if (percentage <= 0) return;
      
      const count = Math.floor(totalAgents * percentage);
      const baseStats = UNIT_STATS[type];
      
      // Terrain modifier for this specific unit type
      const unitTerrainModifier = this.terrain.modifiers[type] || 1.0;
      
      // Calculate effective stats
      const effectiveAttack = baseStats.attack * armyTerrainAffinity * unitTerrainModifier;
      const effectiveSpeed = baseStats.speed * (unitTerrainModifier > 1 ? 1.2 : unitTerrainModifier < 1 ? 0.8 : 1.0);

      for (let i = 0; i < count; i++) {
        // Positioning: archers/siege in back, infantry/elephants middle, cavalry flanks
        let nx = minX + Math.random() * (maxX - minX);
        let ny = 0.1 + Math.random() * 0.8;
        
        if (type === 'archers' || type === 'siege') {
          nx = side === 'A' ? minX + 0.05 : maxX - 0.05; // further back
        } else if (type === 'cavalry') {
          ny = Math.random() > 0.5 ? 0.05 + Math.random() * 0.15 : 0.8 + Math.random() * 0.15; // Flanks
        } else if (type === 'warships') {
          // Only spawn if terrain allows navy. Put them on the very bottom edge (simulating water)
          if (this.terrain.navyAvailable) {
             ny = 0.9 + Math.random() * 0.1;
          } else {
             continue; // skip spawning ships on non-naval maps
          }
        }

        this.units.push({
          id: `${side}_${type}_${i}`,
          side,
          type,
          x: nx,
          y: ny,
          hp: baseStats.hp,
          maxHp: baseStats.hp,
          attack: effectiveAttack,
          range: baseStats.range,
          speed: effectiveSpeed,
          size: baseStats.size,
          baseColor: armyData.color,
          state: 'advancing',
          targetId: null,
          cooldown: Math.random() * 10
        });
      }
    });
  }

  tick() {
    const state = this.store.getState();
    if (state.isPaused || state.phase !== 'battle') return;

    // Apply speed multiplier
    const iterations = Math.floor(state.speed);
    
    for(let it = 0; it < iterations; it++) {
      this.tickCount++;
      
      // QuadTree or spatial hash would be better, but O(N^2) is okay for < 1000 units
      const unitsAlive = this.units.filter(u => u.hp > 0);
      
      // Check Win Condition
      const aAlive = unitsAlive.some(u => u.side === 'A');
      const bAlive = unitsAlive.some(u => u.side === 'B');
      
      if (!aAlive) {
        state.declareWinner('B');
        state.addLogEvent(`${this.armyBData.name} claims victory!`);
        return;
      }
      if (!bAlive) {
         state.declareWinner('A');
         state.addLogEvent(`${this.armyAData.name} claims victory!`);
         return;
      }

      // Update each unit
      for (let i = 0; i < this.units.length; i++) {
        const u = this.units[i];
        if (u.hp <= 0) continue;

        if (u.cooldown > 0) {
          u.cooldown--;
        }

        // Find nearest enemy
        let nearestEnemy = null;
        let minDist = Infinity;
        let dx = 0, dy = 0;

        for (let j = 0; j < unitsAlive.length; j++) {
          const enemy = unitsAlive[j];
          if (enemy.side === u.side) continue;

          const distSq = (enemy.x - u.x)**2 + (enemy.y - u.y)**2;
          if (distSq < minDist) {
            minDist = distSq;
            nearestEnemy = enemy;
            dx = enemy.x - u.x;
            dy = enemy.y - u.y;
          }
        }

        if (nearestEnemy) {
           const dist = Math.sqrt(minDist);
           const pixelDist = dist * 1000; // rough normalized to pixel space conversion

           if (pixelDist <= u.range) {
             // In range, Attack!
             u.state = 'attacking';
             if (u.cooldown <= 0) {
               // Add a bit of randomness to damage
               const damage = Math.max(1, u.attack * (0.8 + Math.random() * 0.4));
               nearestEnemy.hp -= damage;
               u.cooldown = u.type === 'siege' || u.type === 'warships' ? 60 : 20; // slower attacks for heavy

               if (nearestEnemy.hp <= 0) {
                 u.targetId = null;
               }
             }
           } else {
             // Move towards target
             u.state = 'advancing';
             // Normalize dx, dy
             const moveAmount = (u.speed * 0.0005);
             u.x += (dx / dist) * moveAmount;
             u.y += (dy / dist) * moveAmount;

             // Keep in bounds
             u.x = Math.max(0, Math.min(1, u.x));
             u.y = Math.max(0, Math.min(1, u.y));
           }
        } else {
           u.state = 'idle';
        }
      }
    }

    this.updateStore();
  }

  updateStore() {
    // Only pass active units to store to avoid rendering dead ones
    this.store.getState().updateSimulationState(
       this.units.filter(u => u.hp > 0).map(u => ({...u})), // clone so React detects change if needed
       this.tickCount
    );
  }
}
