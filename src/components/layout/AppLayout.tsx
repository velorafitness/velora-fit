import { Outlet } from 'react-router-dom';
import { SideNav } from './SideNav';
import { BottomNav } from './BottomNav';
import { TopBar } from './TopBar';
import { SiteFooter } from './SiteFooter';
import { VerifyEmailBanner } from '@/features/auth/VerifyEmailBanner';

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-bg">
      <SideNav />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-8 py-6 pb-24 md:pb-8">
          <VerifyEmailBanner />
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <BottomNav />
    </div>
  );
}
