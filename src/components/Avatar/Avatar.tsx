import { useState, type HTMLAttributes } from 'react';
import './Avatar.css';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The person’s name. It makes the initials, and screen readers read it out. */
  name: string;
  /** The address of their photo. Their initials show if there isn’t one, or it won’t load. */
  src?: string;
  size?: 'small' | 'medium' | 'large';
  /** Hides it from screen readers. Use it when the name is written next to the avatar. */
  decorative?: boolean;
}

/** The first letters of the first and last names. */
function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  const chosen = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return chosen.map((word) => [...word][0] ?? '').join('').toUpperCase();
}

/** Stands for a person, with their photo or initials. */
export function Avatar({
  name,
  src,
  size = 'medium',
  decorative = false,
  className,
  ...props
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const accessibility = decorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': name };

  return (
    <span
      className={['ds-avatar', `ds-avatar--${size}`, className].filter(Boolean).join(' ')}
      {...accessibility}
      {...props}
    >
      {src && src !== failedSrc ? (
        <img className="ds-avatar__photo" src={src} alt="" onError={() => setFailedSrc(src)} />
      ) : (
        getInitials(name)
      )}
    </span>
  );
}
