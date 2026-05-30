import React from 'react';
import { useBattleStore } from '../store/battleStore';
import { getArmyById } from '../data/armies';

export const BattleHUD = () => {
  const { armyA, armyB, units, isPaused, speed, battleLog, togglePause, setSpeed, resetBattle } = useBattleStore();
  
  const armyAData = getArmyById(armyA.id);
  const armyBData = getArmyById(armyB.id);

  const unitsAliveA = units.filter(u => u.hp > 0 && u.side === 'A').length;
  const unitsAliveB = units.filter(u => u.hp > 0 && u.side === 'B').length;
  
  const totalSpawnedA = units.filter(u => u.side === 'A').length || 1;
  const totalSpawnedB = units.filter(u => u.side === 'B').length || 1;

  const pctA = (unitsAliveA / totalSpawnedA) * 100;
  const pctB = (unitsAliveB / totalSpawnedB) * 100;

  return (
    <div className="flex flex-col h-full pointer-events-none">
      
      {/* Top Bar - Health & Info */}
      <div className="flex justify-between items-center p-4 bg-gray-900/80 backdrop-blur-md rounded-b-xl border-b border-gray-700 pointer-events-auto">
         <div className="flex-1">
            <div className="flex justify-between text-white font-bold mb-1">
               <span className="flex items-center gap-2 text-xl">{armyAData.flag} {armyAData.name}</span>
               <span>{((pctA / 100) * armyA.totalSoldiers).toLocaleString(undefined, {maximumFractionDigits: 0})} / {armyA.totalSoldiers.toLocaleString()}</span>
            </div>
            <div className="h-4 bg-gray-800 rounded-full overflow-hidden border border-gray-600">
               <div className="h-full transition-all duration-300" style={{ width: `${pctA}%`, backgroundColor: armyAData.color }}></div>
            </div>
         </div>
         
         <div className="px-8 text-center">
            <h1 className="text-3xl font-cinzel font-bold text-yellow-500 drop-shadow-lg">VS</h1>
         </div>

         <div className="flex-1 text-right">
            <div className="flex justify-between text-white font-bold mb-1">
               <span>{((pctB / 100) * armyB.totalSoldiers).toLocaleString(undefined, {maximumFractionDigits: 0})} / {armyB.totalSoldiers.toLocaleString()}</span>
               <span className="flex items-center gap-2 text-xl">{armyBData.name} {armyBData.flag}</span>
            </div>
            <div className="h-4 bg-gray-800 rounded-full overflow-hidden border border-gray-600 flex justify-end">
               <div className="h-full transition-all duration-300" style={{ width: `${pctB}%`, backgroundColor: armyBData.color }}></div>
            </div>
         </div>
      </div>

      {/* Main Area space */}
      <div className="flex-1"></div>

      {/* Bottom Controls & Log */}
      <div className="flex p-4 gap-4 pointer-events-auto">
        <div className="w-1/3 bg-gray-900/80 backdrop-blur-md rounded-xl border border-gray-700 p-3 flex flex-col justify-end">
           <h3 className="text-gray-400 text-xs uppercase font-bold mb-2">Battle Log</h3>
           <div className="h-32 overflow-y-auto custom-scrollbar flex flex-col-reverse text-sm">
             {battleLog.map((log, i) => (
               <div key={i} className="text-gray-300 py-1 border-b border-gray-800/50 last:border-0">{log}</div>
             ))}
           </div>
        </div>

        <div className="flex-1 flex justify-center items-end pb-2">
           <div className="bg-gray-900/80 backdrop-blur-md rounded-full border border-gray-700 p-2 flex gap-2">
              <button onClick={togglePause} className="w-12 h-12 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-white border border-gray-600 transition-colors">
                 {isPaused ? '▶️' : '⏸️'}
              </button>
              <div className="w-px bg-gray-700 my-2 mx-1"></div>
              {[0.5, 1, 2, 4].map(s => (
                <button 
                  key={s} 
                  onClick={() => setSpeed(s)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${speed === s ? 'bg-yellow-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700 border border-gray-600'}`}
                >
                  {s}x
                </button>
              ))}
              <div className="w-px bg-gray-700 my-2 mx-1"></div>
              <button onClick={resetBattle} className="px-4 h-12 rounded-full bg-red-900/50 hover:bg-red-800/50 text-red-200 border border-red-800 transition-colors font-bold text-sm">
                 End Battle
              </button>
           </div>
        </div>
        
        <div className="w-1/3"></div>
      </div>
    </div>
  );
};
