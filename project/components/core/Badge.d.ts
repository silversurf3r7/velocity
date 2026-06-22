import { CSSProperties, ReactNode } from 'react';

export interface BadgeProps {
  children: ReactNode;
  /** Color/intent variant */
  variant?: 'default' | 'subtle' | 'brand' | 'brand-fill' | 'success' | 'error' | 'warning' | 'info' | 'outline';
  /** Size preset */
  size?: 'sm' | 'md' | 'lg';
  /** Prepend a filled circle in the badge's own color */
  dot?: boolean;
  style?: CSSProperties;
}

export declare function Badge(props: BadgeProps): JSX.Element;
