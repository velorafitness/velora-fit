import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { VeloraLogo } from '@/components/brand/VeloraLogo';

export function SiteFooter() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border bg-bg/60 mt-12">
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <VeloraLogo size="sm" />
          <nav
            aria-label={t('footer.navLabel')}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted"
          >
            <Link to="/about" className="hover:text-text transition-colors">
              {t('footer.about')}
            </Link>
            <Link to="/terms" className="hover:text-text transition-colors">
              {t('footer.terms')}
            </Link>
            <Link to="/privacy" className="hover:text-text transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link
              to="/disclaimer"
              className="hover:text-text transition-colors"
            >
              {t('footer.disclaimer')}
            </Link>
          </nav>
          <p className="text-[10px] text-muted/60">
            © {new Date().getFullYear()} VELORA FIT
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-border/50 text-center">
          <p className="text-[10px] text-muted/60 leading-relaxed">
            3D Exercise Animations by{' '}
            <a
              href="https://sportsreflector.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-muted"
            >
              SportsReflector
            </a>{' '}
            (sportsreflector.com) — CC BY 4.0. Other media:{' '}
            <a
              href="https://github.com/webmatehq/free-exercise-3d"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-muted"
            >
              free-exercise-3d
            </a>{' '}
            (CC0),{' '}
            <a
              href="https://github.com/alejacre/open-exercise-animations"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-muted"
            >
              open-exercise-animations
            </a>{' '}
            (CC0),{' '}
            <a
              href="https://github.com/yuhonas/free-exercise-db"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-muted"
            >
              free-exercise-db
            </a>{' '}
            (public domain).
          </p>
        </div>
      </div>
    </footer>
  );
}
