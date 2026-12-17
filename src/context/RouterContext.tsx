import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getDepartmentBySlug } from '../data/catalog';
import { INFO_PAGES_MAP, type InfoPageData } from '../data/infoPages';
import { getLandingBySlug } from '../data/landings';
import { useLenis } from './LenisContext';

export type RouteMatch =
  | { kind: 'home' }
  | { kind: 'landing'; slug: string }
  | { kind: 'category'; slug: string }
  | { kind: 'info'; slug: string; path: string }
  | { kind: 'not-found'; attemptedPath: string };

interface RouterContextValue {
  currentPath: string;
  route: RouteMatch;
  activeInfoPage: InfoPageData | null;
  isLanding: boolean;
  isNotFound: boolean;
  navigate: (to: string, hashId?: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizeBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === '/') return '';
  return raw.endsWith('/') ? raw.slice(0, -1) : raw;
}

function stripBaseAndNormalize(pathname: string): string {
  const base = normalizeBasePath();
  let clean = pathname || '/';

  if (base && (clean === base || clean.startsWith(`${base}/`))) {
    clean = clean.slice(base.length) || '/';
  }

  if (!clean.startsWith('/')) {
    clean = `/${clean}`;
  }

  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }

  return clean;
}

function toBrowserUrl(appPath: string, hashId?: string): string {
  const base = normalizeBasePath();
  const normalized = appPath.startsWith('/') ? appPath : `/${appPath}`;
  const fullPath = normalized === '/' ? `${base}/` : `${base}${normalized}`;
  return hashId ? `${fullPath}#${hashId}` : fullPath;
}

function resolveRoute(path: string): RouteMatch {
  if (path === '/' || path === '/index.html') {
    return { kind: 'home' };
  }

  if (path.startsWith('/categoria/')) {
    const slug = path.slice('/categoria/'.length);
    if (slug && !slug.includes('/') && getDepartmentBySlug(slug)) {
      return { kind: 'category', slug };
    }
    return { kind: 'not-found', attemptedPath: path };
  }

  if (path.startsWith('/produto/')) {
    const slug = path.slice('/produto/'.length);
    if (slug && !slug.includes('/') && getLandingBySlug(slug)) {
      return { kind: 'landing', slug };
    }
    return { kind: 'not-found', attemptedPath: path };
  }

  const infoPage = INFO_PAGES_MAP[path];
  if (infoPage) {
    return { kind: 'info', slug: infoPage.slug, path: infoPage.path };
  }

  const singleSegment = path.slice(1);
  if (singleSegment && !singleSegment.includes('/') && getLandingBySlug(singleSegment)) {
    return { kind: 'landing', slug: singleSegment };
  }

  return { kind: 'not-found', attemptedPath: path };
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { scrollToTop, scrollToId } = useLenis();
  const [currentPath, setCurrentPath] = useState<string>(() =>
    stripBaseAndNormalize(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(stripBaseAndNormalize(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const route = useMemo(() => resolveRoute(currentPath), [currentPath]);
  const activeInfoPage = useMemo(
    () => (route.kind === 'info' ? INFO_PAGES_MAP[route.path] ?? null : null),
    [route]
  );

  const navigate = useCallback(
    (to: string, hashId?: string) => {
      const [rawPath, inlineHash] = to.split('#');
      const targetHash = hashId || inlineHash;
      const targetPath = stripBaseAndNormalize(rawPath || '/');
      const nextUrl = toBrowserUrl(targetPath, targetHash);

      if (targetPath !== currentPath) {
        window.history.pushState({}, '', nextUrl);
        setCurrentPath(targetPath);
        if (targetHash) {
          window.setTimeout(() => scrollToId(targetHash), 90);
        } else {
          scrollToTop(true);
        }
      } else if (targetHash) {
        window.history.replaceState({}, '', nextUrl);
        scrollToId(targetHash);
      } else {
        scrollToTop(false);
      }
    },
    [currentPath, scrollToId, scrollToTop]
  );

  useEffect(() => {
    if (route.kind === 'home') {
      document.title = 'Nívora-PT — Soluções práticas para o dia a dia';
    } else if (route.kind === 'category') {
      const dept = getDepartmentBySlug(route.slug);
      document.title = dept
        ? `${dept.name} · Nívora-PT`
        : 'Categoria · Nívora-PT';
    } else if (route.kind === 'landing') {
      const lp = getLandingBySlug(route.slug);
      document.title = lp
        ? `${lp.shortName} · Nívora-PT`
        : 'Produto · Nívora-PT';
    } else if (route.kind === 'info') {
      const page = INFO_PAGES_MAP[route.path];
      document.title = page
        ? `${page.title} — Nívora-PT`
        : 'Informação — Nívora-PT';
    } else {
      document.title = 'Página não encontrada · Nívora-PT';
    }
  }, [route]);

  return (
    <RouterContext.Provider
      value={{
        currentPath,
        route,
        activeInfoPage,
        isLanding: route.kind === 'landing',
        isNotFound: route.kind === 'not-found',
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter deve ser utilizado dentro de RouterProvider');
  }
  return ctx;
}
