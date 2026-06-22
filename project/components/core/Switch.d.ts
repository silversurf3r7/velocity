import { CSSProperties } from 'react';

export interface SwitchProps {
  /** Controlled checked state */
  checked?: boolean;
  /** Called with the new boolean value on toggle */
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Size preset */
  size?: 'sm' | 'md' | 'lg';
  /** Optional text label */
  label?: string;
  /** Which side the label appears on */
  labelPosition?: 'left' | 'right';
  style?: CSSProperties;
  id?: string;
}

export declare function Switch(props: SwitchProps): JSX.Element;
