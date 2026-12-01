// Generate 9 unique integers between 0 and n, then returns them in an array

export const generateLocation = (n: number): number[] => {
  const arr = [];
  while (arr.length < 9) {
    const r = Math.floor(Math.random() * n);
    if (arr.indexOf(r) === -1) {
      arr.push(r);
    }
  }
  return arr;
};

// Random offset (in % of a cell) so the blocks sit unevenly, like the scattered blocks of the original board.
export const generateOffset = (): { dx: string; dy: string } => {
  const jitter = () => `${Math.round(Math.random() * 36 - 18)}%`;
  return { dx: jitter(), dy: jitter() };
};

export const checkAnswer = (arr1: number[], arr2: number[], type: 'forward' |'backward') => {
  if (arr1.length !== arr2.length) {
    return false;
  } else {
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[type==='forward' ?i : arr2.length-i-1]) {
        return false;
      }
    }
  }

  return true
};


