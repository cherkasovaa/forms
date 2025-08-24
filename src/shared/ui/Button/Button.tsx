import type { ButtonProps } from '@/shared/model/types';

export const Button = ({ children, onClick = undefined }: ButtonProps) => {
  return <button onClick={onClick}>{children}</button>;
};
