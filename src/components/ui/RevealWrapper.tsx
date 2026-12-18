// src/components/ui/RevealWrapper.tsx

'use client';

import React, { JSX } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface RevealWrapperProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  threshold?: number;
}

export default function RevealWrapper({
  children,
  className = '',
  as: Tag = 'div',
  threshold = 0.2,
}: RevealWrapperProps) {
  const { ref, isVisible } = useIntersectionObserver({ threshold });

  const Component = Tag as any;

  return (
    <Component
      ref={ref}
      className={`rv ${isVisible ? 'in' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}

