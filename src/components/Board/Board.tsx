import { useMemo } from 'react';
import Block from '~/components/Block';
import Info from '~/components/Info';
import useStore from '~/store/useStore';
import { generateOffset } from '~/utils';
import { BOARD_LENGTH } from '~/constants';

interface BoardProps {
  start: boolean;
  index: number;
  count: number;
  locations: number[];
  answer: number[];
  setAnswer: React.Dispatch<React.SetStateAction<number[]>>;
}

const Board = ({ index, count, answer, setAnswer, locations, start }: BoardProps): JSX.Element => {
  const { warning, flow, correct, wrong } = useStore((state) => state);

  const offsets = useMemo(
    () => Array.from({ length: BOARD_LENGTH }, generateOffset),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- regenerate positions for each new round
    [count, warning]
  );

  const canTap = start && !flow && !correct && !wrong;

  return (
    <div className="board">
      <Info />
      {offsets.map((offset, idx) => (
        <div className="cell" key={idx}>
          {locations.includes(idx) && (
            <Block
              offset={offset}
              disabled={!canTap}
              label={`Block at row ${Math.floor(idx / 4) + 1}, column ${(idx % 4) + 1}`}
              onClick={() => setAnswer((prev) => [...prev, idx])}
              lit={locations[index] === idx || answer[answer.length - 1] === idx}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default Board;
