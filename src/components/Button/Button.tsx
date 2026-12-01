import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  quiet?: boolean;
}

const Button = ({ quiet, className = '', ...rest }: ButtonProps): JSX.Element => (
  <button type="button" className={['btn', quiet && 'btn--quiet', className].filter(Boolean).join(' ')} {...rest} />
);

export default Button;
