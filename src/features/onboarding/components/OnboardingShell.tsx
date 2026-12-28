import type { ReactNode } from 'react';
import { ChevronLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';

interface OnboardingShellProps {
  step: number;
  total: number;
  onBack: () => void;
  onNext: () => void;
  canNext: boolean;
  submitting?: boolean;
  nextLabel?: string;
  hideBack?: boolean;
  children: ReactNode;
}

export function OnboardingShell({
  step,
  total,
  onBack,
  onNext,
  canNext,
  submitting = false,
  nextLabel,
  hideBack = false,
  children
}: OnboardingShellProps) {
  const { t } = useTranslation();
  const progress = ((step + 1) / total) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            disabled={step === 0 || hideBack}
            aria-label={t('onboarding.back')}
            className="p-2 -m-2 rounded-lg text-muted hover:text-text hover:bg-surface-2 transition-colors disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronLeft size={20} />
          </button>

          <span className="text-xs text-muted tabular-nums font-medium">
            {step + 1} / {total}
          </span>

          <div className="w-6" aria-hidden />
        </div>

        <div className="max-w-lg mx-auto px-4 pb-3">
          <div className="h-1 rounded-full bg-surface-2 overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-6 py-8 pb-32">
        {children}
      </main>

      <footer className="sticky bottom-0 z-30 bg-bg/95 backdrop-blur-xl border-t border-border">
        <div className="max-w-lg mx-auto px-6 py-4 pb-[max(env(safe-area-inset-bottom),16px)]">
          <Button
            onClick={onNext}
            disabled={!canNext || submitting}
            size="lg"
            className="w-full"
          >
            {submitting ? t('onboarding.saving') : nextLabel ?? t('onboarding.next')}
            {!submitting && <ArrowRight size={18} />}
          </Button>
        </div>
      </footer>
    </div>
  );
}
