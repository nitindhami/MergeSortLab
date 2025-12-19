
import React from 'react';

interface CodeDisplayProps {
  activeLine: number;
}

const codeLines = [
  "function mergeSort(array, low, high) {",
  "  if (low < high) {",
  "    let mid = Math.floor((low + high) / 2);",
  "    mergeSort(array, low, mid);",
  "    mergeSort(array, mid + 1, high);",
  "    merge(array, low, mid, high);",
  "  }",
  "}",
  "function merge(array, low, mid, high) {",
  "  let L = array.slice(low, mid + 1);",
  "  let R = array.slice(mid + 1, high + 1);",
  "  let i = 0, j = 0, k = low;",
  "  while (i < L.length && j < R.length) {",
  "    if (L[i] <= R[j]) {",
  "      array[k] = L[i++];",
  "    } else {",
  "      array[k] = R[j++];",
  "    }",
  "    k++;",
  "  }",
  "  while (i < L.length) array[k++] = L[i++];",
  "  while (j < R.length) array[k++] = R[j++];",
  "}"
];

const CodeDisplay: React.FC<CodeDisplayProps> = ({ activeLine }) => {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 font-mono text-[11px] md:text-xs leading-relaxed overflow-hidden shadow-xl">
      <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-500"></div>
          <div className="w-2 h-2 rounded-full bg-amber-500"></div>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
        </div>
        <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">mergeSort.js</span>
      </div>
      <div className="space-y-0.5">
        {codeLines.map((line, idx) => (
          <div 
            key={idx} 
            className={`flex gap-4 px-2 py-0.5 rounded transition-colors duration-200 ${idx === activeLine ? 'bg-blue-500/20 border-l-2 border-blue-400' : 'border-l-2 border-transparent'}`}
          >
            <span className="w-4 text-right text-slate-600 select-none">{idx}</span>
            <pre className={`whitespace-pre ${idx === activeLine ? 'text-blue-300 font-bold' : 'text-slate-400'}`}>
              {line}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CodeDisplay;
