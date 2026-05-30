import React, { useState, useEffect, useMemo } from 'react';
import { useBattleStore } from './store/battleStore';
import { ArmySelector } from './components/ArmySelector';
import { ArmyConfig } from './components/ArmyConfig';
import { TerrainSelector } from './components/TerrainSelector';
import { BattleCanvas } from './components/BattleCanvas';
import { BattleHUD } from './components/BattleHUD';
import { ResultScreen } from './components/ResultScreen';
import { SimulationEngine } from './engine/SimulationEngine';

export default function App() {
  const { phase, setPhase } = useBattleStore();
  const store = useBattleStore;
  
  // Create engine instance once
  const engine = useMemo(() => new SimulationEngine(store), [store]);

  const handleStart = () => {
    engine.initialize();
    setPhase("battle");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col font-inter overflow-hidden relative">
      
      {/* Background ambient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-blue-900/10 pointer-events-none"></div>

      {phase === "setup" && (
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <header className="text-center mb-8 animate-fade-in">
            <h1 className="text-5xl font-cinzel font-bold text-yellow-500 mb-2 drop-shadow-md tracking-wider">
              BATTLE GROUND SIMULATOR
            </h1>
            <p className="text-gray-400">Determine historical supremacy across eras and terrains.</p>
          </header>

          <div className="max-w-6xl mx-auto flex flex-col gap-8 animate-slide-up">
            
            {/* Top row: Armies */}
            <div className="flex gap-8">
               <div className="flex-1 flex flex-col">
                  <ArmySelector side="A" />
                  <ArmyConfig side="A" />
               </div>
               
               <div className="flex items-center justify-center px-4">
                 <span className="text-4xl font-cinzel text-red-500 font-bold">VS</span>
               </div>
               
               <div className="flex-1 flex flex-col">
                  <ArmySelector side="B" />
                  <ArmyConfig side="B" />
               </div>
            </div>

            {/* Bottom row: Terrain */}
            <TerrainSelector />

            {/* Start Button */}
            <div className="text-center mt-4 pb-12">
               <button 
                 onClick={handleStart}
                 className="px-12 py-4 bg-red-700 hover:bg-red-600 text-white font-bold text-xl rounded-full transition-all shadow-lg shadow-red-900/50 border border-red-500 hover:scale-105 active:scale-95 font-cinzel"
               >
                 COMMENCE BATTLE
               </button>
            </div>
            
          </div>
        </div>
      )}

      {(phase === "battle" || phase === "result") && (
        <div className="absolute inset-0 p-4 pb-6">
           <BattleCanvas engine={engine} />
           <div className="absolute inset-0 pointer-events-none">
             <BattleHUD />
           </div>
        </div>
      )}

      {phase === "result" && (
        <ResultScreen />
      )}

    </div>
  );
}
