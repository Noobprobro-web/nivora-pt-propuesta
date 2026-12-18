import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface LenisContextValue {
  stopScroll: () => void;
  startScroll: () => void;
  scrollToTop: (immediate?: boolean) => void;
  scrollToId: (id: string, offset?: number) => void;
}

const LenisContext = createContext<LenisContextValue | null>(null);

function hasOpenDialog(): boolean {
  if (typeof document === 'undefined') return false;
  return document.querySelector('dialog[open]') !== null;
}

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const manualLockRef = useRef(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const teardownLenis = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const setupLenis = () => {
      teardownLenis();
      if (motionQuery.matches) return;

      const lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        prevent: (node) => Boolean(node.closest('dialog')),
      });

      lenisRef.current = lenis;

      if (manualLockRef.current || hasOpenDialog()) {
        lenis.stop();
      }

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };

      rafId = window.requestAnimationFrame(raf);
    };

    setupLenis();

    const handleMotionChange = () => {
      setupLenis();
    };
    motionQuery.addEventListener('change', handleMotionChange);

    // Pause Lenis automatically whenever any native <dialog open> is active
    const observer = new MutationObserver(() => {
      const lenis = lenisRef.current;
      if (!lenis) return;

      if (hasOpenDialog()) {
        lenis.stop();
      } else if (!manualLockRef.current) {
        lenis.start();
      }
    });

    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['open'],
    });

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      observer.disconnect();
      teardownLenis();
    };
  }, []);

  const stopScroll = useCallback(() => {
    manualLockRef.current = true;
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    manualLockRef.current = false;
    if (!hasOpenDialog()) {
      lenisRef.current?.start();
    }
  }, []);

  const scrollToTop = useCallback((immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const scrollToId = useCallback((id: string, offset = -84) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset });
    } else {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  return (
    <LenisContext.Provider value={{ stopScroll, startScroll, scrollToTop, scrollToId }}>
      {children}
    </LenisContext.Provider>
  );
};

export function useLenis(): LenisContextValue {
  const ctx = useContext(LenisContext);
  if (!ctx) {
    throw new Error('useLenis deve ser utilizado dentro de LenisProvider');
  }
  return ctx;
}
