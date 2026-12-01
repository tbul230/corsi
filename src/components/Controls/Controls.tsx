import useStore from '~/store/useStore';
import { MIN_SPEED, MAX_SPEED, STEP_SPEED } from '~/constants';

const Controls = (): JSX.Element => {
  const { type, setType, speed, setSpeed } = useStore((state) => state);

  return (
    <div className="controls">
      <fieldset>
        <legend>Order</legend>
        <div className="segmented">
          <input
            type="radio"
            name="type"
            id="forward"
            checked={type === 'forward'}
            onChange={() => setType('forward')}
          />
          <label htmlFor="forward">Forward</label>
          <input
            type="radio"
            name="type"
            id="backward"
            checked={type === 'backward'}
            onChange={() => setType('backward')}
          />
          <label htmlFor="backward">Backward</label>
        </div>
      </fieldset>
      <div>
        <label className="field-label" htmlFor="speed">
          Time each block stays lit
        </label>
        <input
          id="speed"
          type="range"
          min={MIN_SPEED}
          max={MAX_SPEED}
          step={STEP_SPEED}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
        />
        <p className="speed-note">{speed} ms</p>
      </div>
    </div>
  );
};

export default Controls;
