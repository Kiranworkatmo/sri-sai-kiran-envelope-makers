import './globals.css';
import { SiteHeader, SiteFooter } from './components/SiteChrome';

export const metadata = {
  metadataBase: new URL('https://kiranworkatmo.github.io/sri-sai-kiran-envelope-makers/'),
  title: { default: 'Sri Sai Kiran Envelopes | Custom paper envelopes in India', template: '%s | Sri Sai Kiran Envelopes' },
  description: 'Made-to-order wedding, business, celebration and custom paper envelopes from Sri Sai Kiran Envelope Makers. Get practical paper, print and finish recommendations across India.',
  keywords: ['custom envelopes India','wedding invitation envelopes','printed business envelopes','shagun envelopes','envelope makers Hyderabad'],
  openGraph: { title: 'Sri Sai Kiran Envelope Makers', description: 'Paper, print and finishing for invitations, businesses and celebrations.', type: 'website', locale: 'en_IN' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return <html lang="en-IN"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
