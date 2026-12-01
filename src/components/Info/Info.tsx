import { useNavigate } from 'react-router-dom';
import Button from '~/components/Button';
import useStore from '~/store/useStore';
import { MAX_COUNT } from '~/constants';

const Info = (): JSX.Element | null => {
  const {
    correct,
    wrong,
    setCorrect,
    setWrong,
    finished,
    score,
    setFlow,
    setCount,
    count,
    setWarning
  } = useStore((state) => state);
  const navigate = useNavigate();

  const continueHandler = (): void => {
    if (correct) {
      setCount(count + 1);
      setFlow(true);
      setCorrect(false);
    }
    if (wrong) {
      setWrong(false);
      setWarning(true);
      setFlow(true);
    }
  };

  if (!correct && !wrong) {
    return null;
  }

  if (finished) {
    return (
      <div className={`status${wrong ? ' is-miss' : ''}`} role="status">
        <p>Your span</p>
        <div className="final">{score}</div>
        <p>
          {score === MAX_COUNT
            ? `You remembered all ${MAX_COUNT} blocks.`
            : 'Your second miss ended the test.'}
        </p>
        <div className="row">
          <Button onClick={() => navigate(0)}>Try again</Button>
          <a className="btn btn--quiet" href="/">
            Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`status${wrong ? ' is-miss' : ''}`} role="status">
      <h2>{correct ? 'Correct' : 'Not quite'}</h2>
      <p>
        {correct
          ? `Next: ${count + 1} blocks.`
          : 'You get one retry. The blocks will be in new places.'}
      </p>
      <Button onClick={continueHandler}>{correct ? 'Next round' : 'Retry'}</Button>
    </div>
  );
};

export default Info;
