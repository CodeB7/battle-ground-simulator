import React from 'react';
import { useBattleStore } from '../store/battleStore';
import { getArmyById } from '../data/armies';

export const ResultScreen = () => {
  const { winner, armyA, armyB, resetBattle } = useBattleStore();
  
  const winnerArmy = winner === 'A' ? getArmyById(armyA.id) : getArmyById(armyB.id);
  const loserArmy = winner === 'A' ? getArmyById(armyB.id) : getArmyById(armyA.id);

  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-2xl w-full shadow-2xl flex flex-col items-center text-center animate-fade-in">
        
        <h1 className="text-4xl font-cinzel font-bold text-yellow-500 mb-2">VICTORY!</h1>
        <p className="text-gray-400 mb-8 font-cinzel">The dust settles on the battlefield...</p>

        <div className="text-8xl mb-4 drop-shadow-2xl">{winnerArmy.flag}</div>
        <h2 className="text-3xl font-bold text-white mb-2" style={{ color: winnerArmy.color }}>
          {winnerArmy.name}
        </h2>
        <p className="text-gray-300 max-w-md italic mb-8">
          Led by {winnerArmy.leader}, they have crushed the forces of {loserArmy.name}.
        </p>

        <button 
          onClick={resetBattle}
          className="px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-black font-bold text-xl rounded-full transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-yellow-500/20"
        >
          Setup New Battle
        </button>

      </div>
    </div>
  );
};
