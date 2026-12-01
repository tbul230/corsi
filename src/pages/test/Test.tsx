import { useState, useEffect, useRef, useMemo } from 'react';
import Board from '~/components/Board';
import useStore from '~/store/useStore';
import { checkAnswer, generateLocation } from '~/utils';
import Button from '~/components/Button';
import Controls from '~/components/Controls';
import { MAX_COUNT, BOARD_LENGTH } from '~/constants';

const Test = (): JSX.Element => {
  const timeRef = useRef<ReturnType<typeof setTimeout> | undefined>();
  const [start, setStart] = useState<boolean>(false);
  const [index, setIndex] = useState<number>(-2);
  const [answer, setAnswer] = useState<number[]>([]);
  const {
    warning,
    correct,
    wrong,
    setScore,
    setWrong,
    setCorrect,
    flow,
    setFlow,
    count,
    setFinished,
    speed,
    type
  } = useStore((state) => state);

  const locations: number[] = useMemo(() => {
    return generateLocation(BOARD_LENGTH);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- regenerate locations for each new round
  }, [count, warning]);

  useEffect(() => {
    timeRef.current = setTimeout(() => {
      if (flow && index < count - 1) {
        setIndex(index + 1);
      } else {
        setFlow(false);
        setIndex(-1);
      }
    }, speed);

    return () => clearInterval(timeRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only step the sequence when index or flow changes
  }, [index, flow]);

  const startHandler = (): void => {
    if (!start) {
      setFlow(true);
      setStart(true);
    } else {
      const isMatch = checkAnswer(locations.slice(0, count), answer, type);
      setAnswer([]);
      if (isMatch) {
        if (count === MAX_COUNT) {
          setScore(MAX_COUNT);
          setCorrect(true);
          setFinished(true);
        } else {
          setCorrect(true);
          setScore(count);
        }
      } else {
        if (warning) {
          setWrong(true);
          setFinished(true);
        } else {
          setWrong(true);
        }
      }
    }
  };

  const spanEntries = Array.from({ length: MAX_COUNT }, (_, i) => i + 1);
  const busy = flow || correct || wrong;
  let hint = correct || wrong ? '' : 'Press Start, then watch the blocks light up.';
  if (start && !correct && !wrong) {
    hint = flow
      ? 'Watch the order.'
      : type === 'forward'
        ? 'Tap the blocks in the order they lit up, then press Done.'
        : 'Tap the blocks in reverse order, last one first, then press Done.';
  }

  return (
    <div className="test">
      <div className="side">
        <div>
          <p className="span-label">Blocks to remember</p>
          <p className="span-value">
            {count} <small>of {MAX_COUNT}</small>
          </p>
          <div className="pips" aria-hidden="true">
            {spanEntries.map((n) => (
              <span
                key={n}
                className={`pip${n < count ? ' is-done' : ''}${n === count ? ' is-now' : ''}`}
              />
            ))}
          </div>
        </div>
        <p className="hint" aria-live="polite">
          {hint}
        </p>
        <div>
          <Button onClick={startHandler} disabled={busy}>
            {start ? 'Done' : 'Start'}
          </Button>
        </div>
              </div>
      {!start && <Controls />}
      <Board
        locations={locations}
        answer={answer}
        setAnswer={setAnswer}
        count={count}
        index={index}
        start={start}
      />
    </div>
  );
};

export default Test;
