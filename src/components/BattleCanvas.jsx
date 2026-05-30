import React, { useRef, useEffect } from 'react';
import { useBattleStore } from '../store/battleStore';
import { useAnimationFrame } from '../hooks/useAnimationFrame';
import { getTerrainById } from '../data/terrains';

export const BattleCanvas = ({ engine }) => {
  const canvasRef = useRef(null);
  const units = useBattleStore(state => state.units);
  const terrainId = useBattleStore(state => state.terrainId);

  // We use the animation frame to both tick the engine and draw
  useAnimationFrame((deltaTime) => {
    if (engine) {
       engine.tick();
       draw(engine.units); // Draw directly from engine for perf
    }
  });

  const draw = (unitsToDraw) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw Units
    for (let i = 0; i < unitsToDraw.length; i++) {
      const u = unitsToDraw[i];
      if (u.hp <= 0) continue;

      const px = u.x * width;
      const py = u.y * height;

      ctx.beginPath();
      
      // Draw unit shape based on type
      if (u.type === 'cavalry') {
         // Triangle
         ctx.moveTo(px, py - u.size - 2);
         ctx.lineTo(px - u.size, py + u.size);
         ctx.lineTo(px + u.size, py + u.size);
      } else if (u.type === 'elephants' || u.type === 'siege') {
         // Square
         ctx.rect(px - u.size, py - u.size, u.size * 2, u.size * 2);
      } else {
         // Circle
         ctx.arc(px, py, u.size, 0, Math.PI * 2);
      }
      
      ctx.fillStyle = u.baseColor;
      ctx.fill();

      // Draw attack flash if attacking
      if (u.state === 'attacking') {
         ctx.strokeStyle = 'rgba(255, 255, 0, 0.6)';
         ctx.lineWidth = 1;
         ctx.stroke();
      }
      
      // Health bar for large units
      if ((u.type === 'elephants' || u.type === 'warships') && u.hp < u.maxHp) {
         const hpPct = u.hp / u.maxHp;
         ctx.fillStyle = 'red';
         ctx.fillRect(px - 5, py - u.size - 4, 10, 2);
         ctx.fillStyle = '#00FF00';
         ctx.fillRect(px - 5, py - u.size - 4, 10 * hpPct, 2);
      }
    }
  };

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
       if (canvasRef.current) {
          const parent = canvasRef.current.parentElement;
          canvasRef.current.width = parent.clientWidth;
          canvasRef.current.height = parent.clientHeight;
       }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Init size
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const terrain = getTerrainById(terrainId);

  return (
    <div 
      className="w-full h-full relative rounded-xl overflow-hidden border-2 border-gray-700 shadow-2xl"
      style={{ background: terrain?.background }}
    >
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full z-10"
      />
      {/* Visual river/coast line if needed */}
      {terrain?.navyAvailable && (
         <div className="absolute bottom-0 left-0 right-0 h-16 bg-blue-500/20 z-0 border-t border-blue-400/30"></div>
      )}
    </div>
  );
};
