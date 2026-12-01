import { CSSProperties } from 'react';

interface BlockProps {
  lit: boolean;
  disabled: boolean;
  offset: { dx: string; dy: string };
  label: string;
  onClick?: () => void;
}

const Block = ({ lit, disabled, offset, label, onClick }: BlockProps): JSX.Element => (
  <button
    type="button"
    className={`block${lit ? ' is-lit' : ''}`}
    style={{ '--dx': offset.dx, '--dy': offset.dy } as CSSProperties}
    disabled={disabled}
    aria-label={label}
    onClick={onClick}
  />
);

export default Block;
