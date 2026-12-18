import { useEffect, useState } from 'react';

export interface ParsedRoute {
  path: string;
  segments: string[];
  query: URLSearchParams;
  raw: string;
}

function parseHash(): ParsedRoute {
  const rawHash = window.location.hash.replace(/^#/, '') || '/';
  const [rawPath, queryString = ''] = rawHash.split('?');
  const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const cleanPath =
    normalizedPath.length > 1 && normalizedPath.endsWith('/')
      ? normalizedPath.slice(0, -1)
      : normalizedPath;
  const segments = cleanPath.split('/').filter(Boolean);
  return {
    path: cleanPath,
    segments,
    query: new URLSearchParams(queryString),
    raw: rawHash,
  };
}

export function navigateTo(path: string): void {
  const target = path.startsWith('/') ? `#${path}` : `#/${path}`;
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = target;
}

export function useHashRoute(): ParsedRoute {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}
