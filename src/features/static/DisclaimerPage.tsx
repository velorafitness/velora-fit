import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function DisclaimerPage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-up">
      <Link to="/dashboard">
        <Button variant="ghost" size="sm">
          <ArrowLeft size={16} />
          {t('static.back')}
        </Button>
      </Link>

      <div className="flex items-center gap-3">
        <ShieldAlert size={28} className="text-amber-400 shrink-0" />
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          {t('static.disclaimer.title')}
        </h1>
      </div>

      <div className="rounded-2xl bg-amber-500/5 border border-amber-500/30 p-5 space-y-4 text-sm text-text leading-relaxed">
        <p>{t('static.disclaimer.p1')}</p>
        <p>{t('static.disclaimer.p2')}</p>
        <p>{t('static.disclaimer.p3')}</p>
        <p className="font-medium">{t('static.disclaimer.p4')}</p>
      </div>
    </div>
  );
}
