'use client';

import { useEffect, useState } from 'react';
import ContactDialog from './contact-dialog';

export default function SiteHeader() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 64);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return <div className="header-space">
    <header className={`sticky-header${compact ? ' is-compact' : ''}`}>
      <div className="site-header wrap">
        <a className="wordmark" href="#" aria-label="Narracue home"><img className="brand-icon" src="/favicon.svg" alt="" width="32" height="32"/>narracue<span className="brand-dot">.</span></a>
        <nav aria-label="Main navigation"><a href="#workspace">The workspace</a><a href="#approach">The difference</a><ContactDialog/><a className="nav-download" href="#download">Coming soon <span aria-hidden="true">↗</span></a></nav>
      </div>
    </header>
  </div>;
}
