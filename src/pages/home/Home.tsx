import DemoBoard from '~/components/DemoBoard';
import { MAX_COUNT } from '~/constants';

const Home = (): JSX.Element => (
  <div className="home">
    <div>
      <h1>Watch the blocks. Tap them back in order.</h1>
      <p className="lede">
        The Corsi block-tapping test measures visual-spatial working memory, the kind you use to
        remember where things are. It starts with 2 blocks and builds to {MAX_COUNT}.
      </p>
      <div className="actions">
        <a className="btn" href="/test">
          Start the test
        </a>
      </div>
      <dl className="rules">
        <div>
          <dt>Forward</dt>
          <dd>Tap the blocks in the order they lit up.</dd>
        </div>
        <div>
          <dt>Backward</dt>
          <dd>Tap them in reverse, last one first. This is harder.</dd>
        </div>
        <div>
          <dt>Misses</dt>
          <dd>You can miss once and retry. A second miss ends the test.</dd>
        </div>
      </dl>
    </div>
    <DemoBoard />
  </div>
);

export default Home;
