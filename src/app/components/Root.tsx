import { Outlet, useLocation } from 'react-router';
import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { LoadingScreen } from './LoadingScreen';
import { PageTransition } from './PageTransition';
import { CursorAccent } from './CursorAccent';
import { ThemeProvider } from './ThemeProvider';
import { LangProvider } from './LangProvider';

export function Root() {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <LangProvider>
      <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <CursorAccent />
        <LoadingScreen />
        <Header />
        <main className="flex-1">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
    </LangProvider>
  );
}
