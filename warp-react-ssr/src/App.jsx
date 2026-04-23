import React, { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { componentRoutes } from './routes.js';

function runClientEnhancements(slug) {
  if (slug === 'modal') {
    const openButton = document.getElementById('open-modal');
    const closeButton = document.getElementById('close-modal');
    const modal = document.getElementById('demo-modal');
    const open = () => modal?.open?.();
    const close = () => modal?.close?.();
    openButton?.addEventListener('click', open);
    closeButton?.addEventListener('click', close);
    return () => {
      openButton?.removeEventListener('click', open);
      closeButton?.removeEventListener('click', close);
    };
  }

  if (slug === 'toast') {
    let detach = () => {};
    import('https://assets.finn.no/pkg/@warp-ds/elements/2.8.2-next.6/api.js').then(({ toast }) => {
      const button = document.getElementById('toast-btn');
      const onClick = () => toast('message goes here', { type: 'error', canclose: true });
      button?.addEventListener('click', onClick);
      detach = () => button?.removeEventListener('click', onClick);
    });
    return () => detach();
  }

  if (slug === 'combobox') {
    const combobox = document.getElementById('demo-combobox');
    if (combobox) {
      combobox.options = [
        { value: 'one', label: 'One' },
        { value: 'two', label: 'Two' },
        { value: 'three', label: 'Three' }
      ];
    }
    return () => {};
  }

  if (slug === 'pagination') {
    const pagination = document.getElementById('controlled-pagination');
    pagination?.setAttribute('current-page', '6');
    return () => {};
  }

  if (slug === 'step-indicator') {
    const indicator = document.getElementById('controlled-steps');
    const steps = indicator?.querySelectorAll('w-step');
    if (steps?.[0]) steps[0].completed = true;
    if (steps?.[1]) steps[1].active = true;
    return () => {};
  }

  return () => {};
}

function HomePage() {
  return (
    <main className="page">
      <h1>Warp Elements React SSR + Hydration</h1>
      <p className="note">One route per component example from the original index.html showcase.</p>
      <nav className="route-grid" aria-label="Component routes">
        {componentRoutes.map((componentRoute) => (
          <Link key={componentRoute.slug} className="route-link" to={`/components/${componentRoute.slug}`}>
            {componentRoute.title}
          </Link>
        ))}
      </nav>
    </main>
  );
}

function ComponentPage() {
  const { slug } = useParams();
  const route = componentRoutes.find((item) => item.slug === slug);

  useEffect(() => {
    if (!route) {
      return undefined;
    }
    return runClientEnhancements(route.slug);
  }, [route]);

  if (!route) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="page">
      <header className="page-head">
        <Link to="/" className="back-link">
          Back to routes
        </Link>
        <h1>{route.title}</h1>
      </header>
      <section className="example" dangerouslySetInnerHTML={{ __html: route.html }} />
    </main>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <div key={location.pathname}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/components/:slug" element={<ComponentPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export function renderApp(RouterComponent, routerProps) {
  return (
    <RouterComponent {...routerProps}>
      <AppRoutes />
    </RouterComponent>
  );
}
