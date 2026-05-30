import React from 'react';
import { useBattleStore } from '../store/battleStore';
import { terrains } from '../data/terrains';

export const TerrainSelector = () => {
  const selectedTerrainId = useBattleStore(state => state.terrainId);
  const setTerrainId = useBattleStore(state => state.setTerrainId);

  return (
    <div className="terrain-selector mt-6 p-4 bg-gray-900/50 rounded-lg border border-gray-700 backdrop-blur-sm">
      <h2 className="text-xl font-bold mb-4 text-center text-white font-cinzel">Select Battlefield</h2>
      
      <div className="flex overflow-x-auto gap-4 pb-4 custom-scrollbar">
        {terrains.map(terrain => (
          <button
            key={terrain.id}
            onClick={() => setTerrainId(terrain.id)}
            className={`flex-shrink-0 w-32 h-32 rounded-lg border-2 transition-all relative overflow-hidden flex flex-col items-center justify-center
              ${selectedTerrainId === terrain.id ? 'border-yellow-500 scale-105' : 'border-gray-600 hover:border-gray-400 opacity-70'}
            `}
            style={{ background: terrain.background }}
          >
            <span className="text-4xl drop-shadow-md z-10">{terrain.emoji}</span>
            <span className="text-sm font-bold mt-2 text-white drop-shadow-md z-10 bg-black/40 px-1 rounded">{terrain.name}</span>
            {/* simple overlay to make text readable */}
            <div className="absolute inset-0 bg-black/10 z-0"></div>
          </button>
        ))}
      </div>
      
      {/* Modifiers info */}
      <div className="mt-2 text-sm text-gray-300">
        <p className="font-bold mb-1">Terrain Effects:</p>
        <div className="flex flex-wrap gap-2">
           {Object.entries(terrains.find(t => t.id === selectedTerrainId).modifiers).map(([unit, mod]) => {
             if (mod === 1.0) return null;
             const isBuff = mod > 1.0;
             return (
               <span key={unit} className={`px-2 py-1 rounded text-xs ${isBuff ? 'bg-green-900/50 text-green-300' : 'bg-red-900/50 text-red-300'}`}>
                 {unit}: {(mod * 100).toFixed(0)}%
               </span>
             );
           })}
           {!terrains.find(t => t.id === selectedTerrainId).navyAvailable && (
             <span className="px-2 py-1 rounded text-xs bg-red-900/50 text-red-300">No Naval Units</span>
           )}
        </div>
      </div>
    </div>
  );
};
