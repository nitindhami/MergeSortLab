
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Visualizer from './components/Visualizer';
import Controls from './components/Controls';
import CodeDisplay from './components/CodeDisplay';
import { generateMergeSortSteps } from './utils/mergeSort';
import { AnimationStep } from './types';
import { getAlgorithmExplanation } from './services/geminiService';

const App: React.FC = () => {
  const [arraySize, setArraySize] = useState(8); // Small by default for maximum clarity
  const [array, setArray] = useState<number[]>([]);
  const [steps, setSteps] = useState<AnimationStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(600); 
  const [aiExplanation, setAiExplanation] = useState<string>('');
  const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);

  const initialArrayRef = useRef<number[]>([]);

  const generateNewArray = useCallback((size: number) => {
    // Sequential 1 to N shuffled
    const base = Array.from({ length: size }, (_, i) => i + 1);
    const shuffled = [...base].sort(() => Math.random() - 0.5);
    
    setArray(shuffled);
    initialArrayRef.current = [...shuffled];
    const newSteps = generateMergeSortSteps(shuffled);
    setSteps(newSteps);
    setCurrentStepIndex(0);
    setIsPlaying(false);
    setAiExplanation('Ready. Watch how the array splits into independent groups.');
  }, []);

  useEffect(() => {
    generateNewArray(arraySize);
  }, [arraySize, generateNewArray]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if (isPlaying && currentStepIndex < steps.length - 1) {
      timeoutId = setTimeout(() => {
        setCurrentStepIndex(prev => prev + 1);
      }, speed);
    } else if (currentStepIndex >= steps.length - 1) {
      setIsPlaying(false);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isPlaying, currentStepIndex, steps.length, speed]);

  useEffect(() => {
    const step = steps[currentStepIndex];
    if (!step) return;

    const fetchExplanation = async () => {
      if (step.type === 'SPLIT' || step.type === 'MERGE_START' || currentStepIndex === steps.length - 1) {
        setIsLoadingExplanation(true);
        const explanation = await getAlgorithmExplanation(
          step.arrayState,
          step.description,
          initialArrayRef.current
        );
        setAiExplanation(explanation || '');
        setIsLoadingExplanation(false);
      }
    };

    fetchExplanation();
  }, [currentStepIndex, steps]);

  const currentStep = steps[currentStepIndex];
  const displayArray = currentStep ? currentStep.arrayState : array;

  return (
    <div className="min-h-screen bg-[#020617] p-4 md:p-8 flex flex-col items-center max-w-7xl mx-auto space-y-8">
      <header className="w-full text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
          MERGE<span className="text-blue-500">SORT</span> LAB
        </h1>
        <div className="h-1 w-24 bg-blue-600 mx-auto rounded-full"></div>
        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest pt-2">
          Divide • Conquer • Combine
        </p>
      </header>

      {/* Stage: Visualizer */}
      <div className="w-full">
        <Visualizer array={displayArray} currentStep={currentStep} />
      </div>

      {/* Lab Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-stretch">
        
        {/* Code Console */}
        <div className="lg:col-span-5 h-full">
          <CodeDisplay activeLine={currentStep?.lineIndex ?? -1} />
        </div>

        {/* Intelligence & Control Unit */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Controls
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            onReset={() => generateNewArray(arraySize)}
            onStepForward={() => { if(currentStepIndex < steps.length-1) { setCurrentStepIndex(currentStepIndex+1); setIsPlaying(false); } }}
            onStepBackward={() => { if(currentStepIndex > 0) { setCurrentStepIndex(currentStepIndex-1); setIsPlaying(false); } }}
            speed={speed}
            onSpeedChange={setSpeed}
            arraySize={arraySize}
            onSizeChange={setArraySize}
            disabled={isPlaying}
          />

          <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-8 flex-1 flex flex-col justify-between shadow-2xl backdrop-blur-sm">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                  </span>
                  <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Live Status</h2>
                </div>
                <div className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] font-mono text-blue-400">
                  STEP_{currentStepIndex + 1}
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="text-white text-2xl font-bold leading-tight tracking-tight">
                  {currentStep?.description || 'Awaiting initialization...'}
                </p>
                
                <div className="flex items-center gap-3 py-2">
                  <div className="h-px flex-1 bg-slate-800"></div>
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">AI Educator Insight</span>
                  <div className="h-px flex-1 bg-slate-800"></div>
                </div>

                <div className={`relative p-5 rounded-xl bg-blue-500/5 border border-blue-500/10 min-h-[100px] transition-all duration-500 ${isLoadingExplanation ? 'blur-sm' : 'blur-0'}`}>
                  <p className="text-slate-300 text-sm leading-relaxed italic">
                    {aiExplanation || "The AI is analyzing the algorithm's current state..."}
                  </p>
                  {isLoadingExplanation && (
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-2 gap-4 text-[10px] font-mono text-slate-500">
              <div className="space-y-1">
                <p>BIG O: <span className="text-blue-400">O(n log n)</span></p>
                <p>SPACE: <span className="text-blue-400">O(n)</span></p>
              </div>
              <div className="text-right space-y-1">
                <p>STATUS: <span className="text-emerald-400">{isPlaying ? 'EXECUTING' : 'IDLE'}</span></p>
                <p>ARRAY_LEN: <span className="text-white">{arraySize}</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-slate-700 text-[10px] font-black uppercase tracking-[0.3em] py-8">
        Visual Computer Science &bull; Interactive Learning Module
      </footer>
    </div>
  );
};

export default App;
