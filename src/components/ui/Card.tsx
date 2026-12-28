import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-surface border border-border p-5 shadow-soft ${className}`}
    >
      {children}
    </div>
  );
}
