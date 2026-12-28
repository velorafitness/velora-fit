import { VeloraLogo } from '@/components/brand/VeloraLogo';

export function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="animate-pulse">
        <VeloraLogo size="lg" />
      </div>
    </div>
  );
}
