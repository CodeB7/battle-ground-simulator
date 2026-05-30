import React from 'react';
import { useBattleStore } from '../store/battleStore';
import { getArmyById, unitTypes } from '../data/armies';

export const ArmyConfig = ({ side }) => {
  const armyState = useBattleStore(state => side === 'A' ? state.armyA : state.armyB);
  const setTotal = useBattleStore(state => side === 'A' ? state.setArmyATotal : state.setArmyBTotal);
  const setBreakdown = useBattleStore(state => side === 'A' ? state.setArmyABreakdown : state.setArmyBBreakdown);
  
  const armyData = getArmyById(armyState.id);
  const caps = armyData.unitCaps;

  const handleBreakdownChange = (type, value) => {
    const numValue = parseFloat(value) / 100;
    
    // Check against cap
    const maxAllowed = caps[type] !== undefined ? caps[type] : 1.0;
    const clampedValue = Math.min(numValue, maxAllowed);
    
    // Very simple normalisation (could be improved, but works for prototype)
    const newBreakdown = { ...armyState.unitBreakdown, [type]: clampedValue };
    
    // Normalize others if sum > 1
    const sum = Object.values(newBreakdown).reduce((a, b) => a + b, 0);
    if (sum > 1) {
       const excess = sum - 1;
       // find something to reduce
       for (const t of unitTypes) {
         if (t !== type && newBreakdown[t] > 0) {
           newBreakdown[t] = Math.max(0, newBreakdown[t] - excess);
           break;
         }
       }
    }

    setBreakdown(newBreakdown);
  };

  return (
    <div className="army-config mt-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700 backdrop-blur-sm">
      <h3 className="text-lg font-bold mb-2 text-white">Strength Config</h3>
      
      <div className="mb-4">
        <label className="block text-sm text-gray-300 mb-1">
          Total Soldiers: {armyState.totalSoldiers.toLocaleString()}
        </label>
        <input 
          type="range" 
          min="1000" 
          max="100000" 
          step="1000"
          value={armyState.totalSoldiers}
          onChange={(e) => setTotal(parseInt(e.target.value))}
          className="w-full accent-red-600"
        />
      </div>

      <div className="space-y-2">
        {unitTypes.map(type => {
           const val = armyState.unitBreakdown[type] || 0;
           const cap = caps[type] !== undefined ? caps[type] : 1.0;
           if (cap === 0 && val === 0) return null; // hide types this army can't have

           return (
             <div key={type} className="flex flex-col text-sm">
               <div className="flex justify-between text-gray-300">
                 <span className="capitalize">{type}</span>
                 <span>{(val * 100).toFixed(0)}% (Max {cap * 100}%)</span>
               </div>
               <input 
                 type="range" 
                 min="0" 
                 max={cap * 100} 
                 step="1"
                 value={val * 100}
                 onChange={(e) => handleBreakdownChange(type, e.target.value)}
                 className="w-full accent-yellow-500"
               />
             </div>
           );
        })}
      </div>
    </div>
  );
};
