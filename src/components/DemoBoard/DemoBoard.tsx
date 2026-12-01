import { useEffect, useState } from 'react';
import Block from '~/components/Block';

// Fixed, hand-placed layout so the home page is stable. Cell index -> offset.
const SPOTS: { cell: number; dx: string; dy: string }[] = [
  { cell: 0, dx: '-10%', dy: '8%' },
  { cell: 2, dx: '12%', dy: '-12%' },
  { cell: 3, dx: '-6%', dy: '14%' },
  { cell: 5, dx: '10%', dy: '6%' },
  { cell: 6, dx: '-14%', dy: '-8%' },
  { cell: 8, dx: '4%', dy: '-14%' },
  { cell: 10, dx: '14%', dy: '10%' },
  { cell: 13, dx: '-8%', dy: '-6%' },
  { cell: 15, dx: '6%', dy: '12%' }
];
const SEQUENCE = [1, 5, 7, 3];

const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const DemoBoard = (): JSX.Element => {
  // Start with the first block lit; with reduced motion it simply stays that way.
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Light each block in turn, rest for two beats, repeat.
    const total = SEQUENCE.length + 2;
    let tick = 0;
    const id = setInterval(() => {
      tick = (tick + 1) % total;
      setStep(tick < SEQUENCE.length ? tick : -1);
    }, 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="board" role="img" aria-label="A board of nine blocks lighting up in sequence">
      {Array.from({ length: 16 }, (_, cell) => {
        const spotIdx = SPOTS.findIndex((s) => s.cell === cell);
        const spot = SPOTS[spotIdx];
        return (
          <div className="cell" key={cell}>
            {spot && (
              <Block
                lit={step >= 0 && SEQUENCE[step] === spotIdx}
                disabled
                offset={{ dx: spot.dx, dy: spot.dy }}
                label=""
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default DemoBoard;
