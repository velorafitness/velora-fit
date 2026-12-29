import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function PrivacyPage() {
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
        {t('static.privacy.title')}
      </h1>

      <div className="space-y-4 text-sm text-muted leading-relaxed">
        <p>{t('static.privacy.intro')}</p>
        <h2 className="font-display text-lg font-bold text-text">
          {t('static.privacy.s1Title')}
        </h2>
        <p>{t('static.privacy.s1Body')}</p>
        <h2 className="font-display text-lg font-bold text-text">
          {t('static.privacy.s2Title')}
        </h2>
        <p>{t('static.privacy.s2Body')}</p>
        <h2 className="font-display text-lg font-bold text-text">
          {t('static.privacy.s3Title')}
        </h2>
        <p>{t('static.privacy.s3Body')}</p>
      </div>
    </div>
  );
}
