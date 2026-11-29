'use client';

import { useState } from 'react';

export default function GalleryFilter({ items }) {
  const categories = ['All', ...new Set(items.map((item) => item.category))];
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? items : items.filter((item) => item.category === active);

  return <>
    <div className="gallery-filters" role="group" aria-label="Filter gallery by category">
      {categories.map((category) => <button key={category} type="button" className={`filter ${active === category ? 'active' : ''}`} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>)}
    </div>
    <div className="gallery-grid" aria-live="polite">{visible.map((shot) => <figure key={shot.src}><img src={shot.src} alt={shot.alt} loading="lazy"/><figcaption><strong>{shot.category}</strong><span>{shot.caption}</span></figcaption></figure>)}</div>
  </>;
}
