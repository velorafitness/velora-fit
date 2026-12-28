import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg px-6 text-center">
      <p className="font-display text-6xl font-extrabold text-primary mb-2">
        404
      </p>
      <h1 className="font-display text-2xl font-bold mb-2">
        {t('notFound.title')}
      </h1>
      <p className="text-muted mb-8 max-w-sm">{t('notFound.body')}</p>
      <Link to="/">
        <Button>
          <ArrowLeft size={16} />
          {t('notFound.back')}
        </Button>
      </Link>
    </div>
  );
}
