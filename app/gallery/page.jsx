import { WhatsAppButton } from '../components/SiteChrome';
import GalleryFilter from './GalleryFilter';

export const metadata={title:'Gallery | Workshop, wedding and stationery photography'};

const shots=[
  {category:'Wedding stationery',src:'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',alt:'Ivory wedding invitation suite with floral details arranged on a stationery table',caption:'Ivory invitation suites, liners and floral details'},
  {category:'Wedding stationery',src:'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=85',alt:'Deep blue and vermilion wedding stationery details prepared for a family celebration',caption:'Indigo, vermilion and ceremony stationery'},
  {category:'Wedding stationery',src:'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',alt:'Wedding paper goods arranged for a family announcement and invitation suite',caption:'Invitation inserts and coordinated paper goods'},
  {category:'Office & business',src:'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85',alt:'Desk with paper, pen and printed correspondence for office stationery planning',caption:'Letter envelopes for invoices, GST and official correspondence'},
  {category:'Custom printing',src:'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=1200&q=85',alt:'Printed paper samples and stationery textures being considered for a custom envelope',caption:'Printed papers, artwork and colour checks'},
  {category:'Cash envelopes',src:'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',alt:'Warm celebration details beside small envelopes for shagun and cash gifting',caption:'Cash envelopes for weddings, festivals and return gifts'},
  {category:'Paper processing',src:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85',alt:'Operator checking a precision cutting machine in a paper manufacturing workshop',caption:'Stock inspection and machine-side preparation'},
  {category:'Machinery',src:'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=1200&q=85',alt:'Industrial production equipment and workbench used for paper cutting and finishing',caption:'Cutting, creasing and die-line work'},
  {category:'Finishing',src:'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1200&q=85',alt:'Close view of printed paper pieces being checked for colour and alignment',caption:'Print registration and finishing inspection'},
  {category:'Packaging',src:'https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?auto=format&fit=crop&w=1200&q=85',alt:'Packed paper stationery prepared for careful dispatch to a customer',caption:'Packing finished stationery for dispatch'},
];

export default function Gallery(){return <><main><section className="page-hero slim"><div className="eyebrow">Gallery</div><h1>Paper, in its<br/><em>natural light.</em></h1><p>A visual sampler of wedding stationery, office envelopes, paper processing and finishing. Specific papers and finishes are confirmed with a physical swatch or sample.</p></section><section className="section" style={{paddingTop:20}}><GalleryFilter items={shots}/><p className="image-note">Photography sources: Unsplash-hosted editorial and workshop images, used via their standard image URLs. Product colours and machinery shown are illustrative; final paper and finish are confirmed with a physical sample.</p></section></main><WhatsAppButton/></>}
