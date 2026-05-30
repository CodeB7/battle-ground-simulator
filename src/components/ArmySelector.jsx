import React from 'react';
import { useBattleStore } from '../store/battleStore';
import { armies } from '../data/armies';

export const ArmySelector = ({ side }) => {
  const selectedArmyId = useBattleStore(state => side === 'A' ? state.armyA.id : state.armyB.id);
  const setArmyId = useBattleStore(state => side === 'A' ? state.setArmyAId : state.setArmyBId);

  return (
    <div className="army-selector p-4 bg-gray-900/50 rounded-lg border border-gray-700 backdrop-blur-sm">
      <h2 className="text-xl font-bold mb-4 text-center text-white font-cinzel">Army {side}</h2>
      
      <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
        {armies.map(army => (
          <button
            key={army.id}
            onClick={() => setArmyId(army.id)}
            className={`flex flex-col items-center p-2 rounded border transition-all ${
              selectedArmyId === army.id 
                ? 'border-yellow-500 bg-yellow-500/20' 
                : 'border-gray-600 hover:border-gray-400 bg-gray-800'
            }`}
          >
            <span className="text-2xl mb-1">{army.flag}</span>
            <span className="text-xs text-center font-bold text-gray-200">{army.name}</span>
          </button>
        ))}
      </div>
      
      {/* Selected Army Details */}
      {selectedArmyId && (
        <div className="mt-4 p-3 bg-gray-800 rounded text-sm text-gray-300">
          <p className="mb-1"><span className="text-gray-400">Leader:</span> {armies.find(a => a.id === selectedArmyId).leader}</p>
          <p className="mb-1"><span className="text-gray-400">Era:</span> {armies.find(a => a.id === selectedArmyId).era}</p>
          <p className="text-xs italic text-gray-400">{armies.find(a => a.id === selectedArmyId).description}</p>
        </div>
      )}
    </div>
  );
};
