import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, Compass, TrendingUp, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { VeloraLogo } from '@/components/brand/VeloraLogo';

const items = [
  { to: '/dashboard', icon: Home, key: 'nav.home' },
  { to: '/workouts', icon: Dumbbell, key: 'nav.workouts' },
  { to: '/discover', icon: Compass, key: 'nav.discover' },
  { to: '/progress', icon: TrendingUp, key: 'nav.progress' },
  { to: '/profile', icon: User, key: 'nav.profile' }
] as const;

export function SideNav() {
  const { t } = useTranslation();

  return (
    <aside className="hidden md:flex md:flex-col md:w-64 md:shrink-0 border-r border-border bg-surface/60 min-h-screen p-6">
      <NavLink to="/" className="mb-10 block">
        <VeloraLogo size="md" />
      </NavLink>

      <nav className="flex-1">
        <ul className="space-y-1">
          {items.map(({ to, icon: Icon, key }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted hover:text-text hover:bg-surface-2'
                  }`
                }
              >
                <Icon size={20} strokeWidth={2.2} />
                <span>{t(key)}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <p className="text-xs text-muted mt-6">v0.1.0</p>
    </aside>
  );
}
