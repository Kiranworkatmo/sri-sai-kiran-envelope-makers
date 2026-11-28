import Link from 'next/link';

const wa = 'https://wa.me/916281501880?text=Hello%2C%20I%E2%80%99m%20interested%20in%20a%20Sri%20Sai%20Kiran%20wedding%20envelope%20suite.';
const weddingProducts = [
  { slug: 'muhurtam-maroon-suite', name: 'Muhurtam Maroon Suite', eyebrow: 'Foil-ready invitation envelope', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=88', alt: 'Maroon wedding envelope suite with ivory card, gold detail and dried florals', copy: 'Deep maroon stock, warm ivory liner and a measured gold foil accent for muhurtham cards and family invitations.' },
  { slug: 'haldi-ivory-liner', name: 'Haldi Ivory Liner', eyebrow: 'Textured celebration envelope', image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=88', alt: 'Ivory textured envelope with saffron liner and traditional floral wedding styling', copy: 'A quieter ivory cover with a saffron liner—suited to haldi, engagement and housewarming invitation sets.' },
  { slug: 'nakshatra-indigo-fold', name: 'Nakshatra Indigo Fold', eyebrow: 'Contemporary wedding suite', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=88', alt: 'Indigo envelope and invitation suite arranged with gold ribbon and wedding stationery', copy: 'Indigo maplitho, copper foil and a clean belly band for couples who prefer a modern Indian palette.' },
];

export default function Home() {
  return <main>
    <section className="wedding-showcase section" id="wedding-suites">
      <div className="section-heading"><p className="eyebrow">Wedding envelope showcase</p><h2>Made for the card that begins the celebration.</h2><p className="lede">Three considered directions for South Indian weddings, pujas and family celebrations—specified like a production job, not a mood board.</p></div>
      <div className="wedding-grid">{weddingProducts.map((product, index) => <article className={`wedding-card wedding-card-${index + 1}`} key={product.slug}>
        <Link href={`/products/wedding-invitations/${product.slug}/`} className="wedding-card-image"><img src={product.image} alt={product.alt} loading={index ? 'lazy' : 'eager'} /><span>View suite</span></Link>
        <div className="wedding-card-copy"><p className="eyebrow">{product.eyebrow}</p><h3><Link href={`/products/wedding-invitations/${product.slug}/`}>{product.name}</Link></h3><p>{product.copy}</p><Link className="text-link" href={`/products/wedding-invitations/${product.slug}/`}>Specifications <span>↗</span></Link></div>
      </article>)}</div>
      <div className="showcase-footer"><p>Prefer a quotation first? Share the card size, quantity and finish you have in mind.</p><a className="button button-primary" href={wa} target="_blank" rel="noreferrer">Discuss a wedding suite <span>↗</span></a></div>
    </section>
  </main>;
}
