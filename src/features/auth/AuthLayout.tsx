import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { VeloraLogo } from '@/components/brand/VeloraLogo';

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg px-6 py-10 relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgb(var(--c-primary) / 0.30), transparent 55%)'
        }}
      />

      <div className="relative z-10 w-full max-w-md animate-fade-up">
        <div className="mb-8 flex justify-center">
          <Link to="/" aria-label="VELORA — strona główna">
            <VeloraLogo size="lg" />
          </Link>
        </div>

        <div className="rounded-2xl bg-surface border border-border p-6 md:p-8 shadow-soft">
          <h1 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-muted text-sm mt-1 mb-6">{subtitle}</p>
          )}
          {!subtitle && <div className="mb-6" />}

          {children}
        </div>
      </div>
    </div>
  );
}
