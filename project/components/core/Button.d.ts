import { CSSProperties, MouseEventHandler, ReactNode } from 'react';

/**
 * @startingPoint section="Components" subtitle="Primary, secondary, ghost and destructive buttons in three sizes" viewport="700x220"
 */
export interface ButtonProps {
  /** Button label or content */
  children?: ReactNode;
  /** Visual style variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'brand-ghost' | 'destructive';
  /** Size preset */
  size?: 'sm' | 'md' | 'lg';
  /** Disables all interaction */
  disabled?: boolean;
  /** Replaces leading icon with a spinner */
  loading?: boolean;
  /** Icon placed before children */
  iconLeft?: ReactNode;
  /** Icon placed after children */
  iconRight?: ReactNode;
  /** HTML button type */
  type?: 'button' | 'submit' | 'reset';
  /** Stretch to fill container width */
  fullWidth?: boolean;
  /** Override or extend styles */
  style?: CSSProperties;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export declare function Button(props: ButtonProps): JSX.Element;
