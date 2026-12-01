const NotFound = (): JSX.Element => (
  <div className="lost">
    <h1>This page doesn’t exist.</h1>
    <p>The link may be old or mistyped.</p>
    <a className="btn" href="/">
      Back to the start
    </a>
  </div>
);

export default NotFound;
