// src/components/ui/Button.tsx

import React from 'react';

interface ButtonProps {
  href?: string;
  variant?: 'primary' | 'ghost';
  size?: 'default' | 'sm';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Button({
  href,
  variant = 'primary',
  size = 'default',
  children,
  className = '',
  onClick,
}: ButtonProps) {
  const classes = [
    'btn',
    variant === 'ghost' ? 'ghost' : '',
    size === 'sm' ? 'btn-sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} type="button">
      {children}
    </button>
  );
}

