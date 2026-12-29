import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-up">
      <Link to="/dashboard">
        <Button variant="ghost" size="sm">
          <ArrowLeft size={16} />
          {t('static.back')}
        </Button>
      </Link>

      <h1 className="font-display text-3xl font-extrabold tracking-tight">
        {t('static.about.title')}
      </h1>

      <div className="space-y-4 text-sm text-muted leading-relaxed">
        <p>{t('static.about.p1')}</p>
        <p>{t('static.about.p2')}</p>
        <p>{t('static.about.p3')}</p>
      </div>
    </div>
  );
}
