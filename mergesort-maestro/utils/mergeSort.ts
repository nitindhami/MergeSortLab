
import { AnimationStep, Partition } from '../types';

export const generateMergeSortSteps = (inputArray: number[]): AnimationStep[] => {
  const steps: AnimationStep[] = [];
  const array = [...inputArray];
  
  // Track the current structure of the array (which ranges exist)
  let currentPartitions: Partition[] = [{ start: 0, end: array.length - 1, isActive: true }];

  const updatePartitions = (activeStart: number, activeEnd: number): Partition[] => {
    // This is a simplified partition tracker for visualization
    // It helps the UI decide where to put gaps
    const parts: Partition[] = [];
    
    // We want to show a split at every level of the tree
    // However, for a single animation frame, we highlight the "current" range
    return currentPartitions.map(p => ({
      ...p,
      isActive: (activeStart >= p.start && activeEnd <= p.end)
    }));
  };

  steps.push({
    type: 'RESET',
    indices: [],
    description: 'Starting Merge Sort. The array is one single group.',
    arrayState: [...array],
    lineIndex: 0,
    partitions: [{ start: 0, end: array.length - 1, isActive: true }]
  });

  const merge = (mainArr: number[], start: number, mid: number, end: number) => {
    const left = mainArr.slice(start, mid + 1);
    const right = mainArr.slice(mid + 1, end + 1);
    
    // During merge, we treat the range [start...end] as the focus
    const parts = [{ start, end, isActive: true }];

    steps.push({
      type: 'MERGE_START',
      indices: Array.from({ length: end - start + 1 }, (_, i) => start + i),
      range: [start, end],
      description: `Merging sorted sub-arrays [${left.join(',')}] and [${right.join(',')}].`,
      arrayState: [...mainArr],
      lineIndex: 8,
      partitions: parts
    });

    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
      steps.push({
        type: 'COMPARE',
        indices: [start + i, mid + 1 + j],
        description: `Comparing elements ${left[i]} and ${right[j]}.`,
        arrayState: [...mainArr],
        lineIndex: 13,
        partitions: parts
      });

      if (left[i] <= right[j]) {
        mainArr[k] = left[i];
        steps.push({
          type: 'OVERWRITE',
          indices: [k],
          values: [left[i]],
          description: `Smallest is ${left[i]}. Moving to position ${k}.`,
          arrayState: [...mainArr],
          lineIndex: 14,
          partitions: parts
        });
        i++;
      } else {
        mainArr[k] = right[j];
        steps.push({
          type: 'OVERWRITE',
          indices: [k],
          values: [right[j]],
          description: `Smallest is ${right[j]}. Moving to position ${k}.`,
          arrayState: [...mainArr],
          lineIndex: 16,
          partitions: parts
        });
        j++;
      }
      k++;
    }

    while (i < left.length) {
      mainArr[k] = left[i];
      steps.push({
        type: 'OVERWRITE',
        indices: [k],
        description: `Left has remaining element: ${left[i]}.`,
        arrayState: [...mainArr],
        lineIndex: 20,
        partitions: parts
      });
      i++; k++;
    }

    while (j < right.length) {
      mainArr[k] = right[j];
      steps.push({
        type: 'OVERWRITE',
        indices: [k],
        description: `Right has remaining element: ${right[j]}.`,
        arrayState: [...mainArr],
        lineIndex: 21,
        partitions: parts
      });
      j++; k++;
    }

    steps.push({
      type: 'MERGE_END',
      indices: Array.from({ length: end - start + 1 }, (_, i) => start + i),
      description: `Merge complete for this section.`,
      arrayState: [...mainArr],
      lineIndex: 22,
      partitions: parts
    });
  };

  const sort = (mainArr: number[], start: number, end: number) => {
    if (start >= end) {
        steps.push({
            type: 'RESET',
            indices: [start],
            description: `Base case: array of size 1 is already sorted.`,
            arrayState: [...mainArr],
            lineIndex: 1,
            partitions: [{start, end, isActive: true}]
          });
        return;
    }

    const mid = Math.floor((start + end) / 2);

    // Record the split visually
    const splitPartitions = [
        { start: start, end: mid, isActive: true },
        { start: mid + 1, end: end, isActive: true }
    ];

    steps.push({
      type: 'SPLIT',
      indices: [start, end],
      range: [start, end],
      description: `Divide: Splitting [${start}...${end}] at index ${mid}.`,
      arrayState: [...mainArr],
      lineIndex: 2,
      partitions: splitPartitions
    });

    steps.push({
      type: 'SPLIT',
      indices: [start, mid],
      description: `Going deeper: Left half [${start}...${mid}].`,
      arrayState: [...mainArr],
      lineIndex: 3,
      partitions: [{start, end: mid, isActive: true}]
    });
    sort(mainArr, start, mid);

    steps.push({
      type: 'SPLIT',
      indices: [mid + 1, end],
      description: `Going deeper: Right half [${mid + 1}...${end}].`,
      arrayState: [...mainArr],
      lineIndex: 4,
      partitions: [{start: mid + 1, end: end, isActive: true}]
    });
    sort(mainArr, mid + 1, end);

    merge(mainArr, start, mid, end);
  };

  sort(array, 0, array.length - 1);

  steps.push({
    type: 'RESET',
    indices: [],
    description: 'Merge Sort complete!',
    arrayState: [...array],
    lineIndex: 7,
    partitions: [{ start: 0, end: array.length - 1, isActive: true }]
  });

  return steps;
};
