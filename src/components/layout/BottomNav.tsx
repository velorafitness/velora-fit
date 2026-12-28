import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, Compass, TrendingUp, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const items = [
  { to: '/dashboard', icon: Home, key: 'nav.home' },
  { to: '/workouts', icon: Dumbbell, key: 'nav.workouts' },
  { to: '/discover', icon: Compass, key: 'nav.discover' },
  { to: '/progress', icon: TrendingUp, key: 'nav.progress' },
  { to: '/profile', icon: User, key: 'nav.profile' }
] as const;

export function BottomNav() {
  const { t } = useTranslation();

  return (
    <nav
      aria-label="Główna nawigacja"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-border bg-surface/95 backdrop-blur-xl"
      style={{
        paddingBottom: 'max(env(safe-area-inset-bottom), 0px)'
      }}
    >
      <ul className="grid grid-cols-5">
        {items.map(({ to, icon: Icon, key }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-primary' : 'text-muted hover:text-text'
                }`
              }
            >
              <Icon size={22} strokeWidth={2.2} />
              <span>{t(key)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
