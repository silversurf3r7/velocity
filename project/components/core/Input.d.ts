import { CSSProperties, ChangeEventHandler, FocusEventHandler, ReactNode } from 'react';

export interface InputProps {
  value?: string;
  defaultValue?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onFocus?: FocusEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number';
  /** Size preset */
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  readOnly?: boolean;
  /** Error message; also styles border red */
  error?: string;
  /** Hint text shown below the field (only when no error) */
  hint?: string;
  /** Label rendered above the field, linked via htmlFor */
  label?: string;
  /** Left adornment (icon, text, currency symbol) */
  prefix?: ReactNode;
  /** Right adornment (icon, unit) */
  suffix?: ReactNode;
  fullWidth?: boolean;
  id?: string;
  style?: CSSProperties;
  inputStyle?: CSSProperties;
}

export declare function Input(props: InputProps): JSX.Element;
