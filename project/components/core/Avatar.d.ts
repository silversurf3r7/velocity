import { CSSProperties } from 'react';

export interface AvatarProps {
  /** Photo URL — shown as cover-fit image when provided */
  src?: string;
  /** Person's name — used for initials fallback and alt text */
  name?: string;
  /** Size preset */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Shape for non-AI avatars */
  shape?: 'circle' | 'rounded';
  /** Renders the Velocity AI glyph (V mark) in brand orange */
  isAI?: boolean;
  style?: CSSProperties;
}

export declare function Avatar(props: AvatarProps): JSX.Element;
