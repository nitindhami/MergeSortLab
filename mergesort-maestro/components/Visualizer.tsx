
import React from 'react';
import { AnimationStep, Partition } from '../types';

interface VisualizerProps {
  array: number[];
  currentStep?: AnimationStep;
}

const Visualizer: React.FC<VisualizerProps> = ({ array, currentStep }) => {
  if (!currentStep) return null;

  const { partitions, indices, type, range } = currentStep;

  // Helper to get styling for a specific index
  const getBoxStyles = (index: number) => {
    const isTarget = indices.includes(index);
    const isInFocus = range ? (index >= range[0] && index <= range[1]) : true;

    if (type === 'COMPARE' && isTarget) {
      return 'bg-amber-500 border-amber-300 text-white scale-110 shadow-lg z-10 ring-4 ring-amber-500/50';
    }
    if (type === 'OVERWRITE' && isTarget) {
      return 'bg-emerald-500 border-emerald-300 text-white scale-110 z-20 ring-4 ring-emerald-500/50';
    }
    if (isTarget) {
      return 'bg-blue-500 border-blue-300 text-white ring-2 ring-blue-300';
    }
    
    return isInFocus 
      ? 'bg-slate-800 border-slate-700 text-slate-200' 
      : 'bg-slate-900 border-slate-800 text-slate-600 opacity-40';
  };

  // We need to render the boxes grouped by partitions
  // For indices not in any partition, we render them as "idle" boxes
  
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[18rem] bg-slate-950 rounded-2xl border border-slate-800 p-8 shadow-2xl relative overflow-hidden transition-all duration-500">
      
      {/* Legend */}
      <div className="absolute top-4 left-6 flex items-center gap-4 text-[9px] font-black uppercase tracking-widest text-slate-600">
         <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-amber-500 rounded-full"></span> Comparison</div>
         <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Movement</div>
         <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Target</div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-12 w-full transition-all duration-500">
        {partitions.map((part, pIdx) => (
          <div 
            key={pIdx} 
            className={`flex gap-1.5 p-3 rounded-xl border-2 transition-all duration-500 transform ${part.isActive ? 'border-blue-500/30 bg-blue-500/5 scale-105' : 'border-transparent opacity-60'}`}
          >
            {/* Label for sub-array */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-blue-400 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
              Group {pIdx + 1}
            </div>

            {array.slice(part.start, part.end + 1).map((val, i) => {
              const actualIndex = part.start + i;
              return (
                <div
                  key={actualIndex}
                  className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border-2 rounded-lg font-mono text-sm font-black transition-all duration-300 ease-out shadow-md ${getBoxStyles(actualIndex)}`}
                >
                  {val}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* If there are gaps in partitions (unlikely in this logic but safe to handle), 
          show how the remaining array looks */}
      {partitions.length === 0 && (
         <div className="flex gap-2">
            {array.map((val, idx) => (
               <div key={idx} className={`w-12 h-12 flex items-center justify-center border-2 rounded-lg font-mono text-sm font-bold bg-slate-800 border-slate-700 text-slate-200`}>
                  {val}
               </div>
            ))}
         </div>
      )}

      <div className="absolute bottom-6 text-[10px] text-slate-700 font-bold uppercase tracking-[0.2em]">
        Recursion Level Visualization
      </div>
    </div>
  );
};

export default Visualizer;
