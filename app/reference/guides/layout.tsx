import { AppHeader } from '@/app/components/app-header';

export default function GuidesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-300">
      <AppHeader />
      {children}
    </div>
  );
}
