import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WhatsAppButton } from '../components/SiteChrome';

export const metadata={title:'FAQ | Envelopes, MOQ, delivery and artwork'};
const questions=[
 ['What kinds of envelopes can I order?','We make wedding invitation envelopes, business and office envelopes, cash or shagun envelopes, liners, belly bands and custom formats. Share the insert size and we will recommend a practical envelope size.'],
 ['Can I send my own design or logo?','Yes. Send a print-ready PDF, vector logo or even a reference image on WhatsApp. We check artwork, bleed, colour and placement before production. If you are still designing, we can guide the paper and print route first.'],
 ['How custom can the envelope be?','You can choose paper colour and texture, size, flap style, liner, print coverage, foil, embossing, seals and ribbons. Custom die-lines are possible after a sample and quotation.'],
 ['What is the minimum order quantity?','Most custom wedding and celebration runs begin at 100 pieces. Business envelopes usually begin at 500 pieces, while a special finish or custom die-line may change the minimum. We confirm the exact MOQ in your quote.'],
 ['How long does production and delivery take?','As a guide, standard printed runs take 7–10 working days after artwork approval. Foil, embossing, sampling and custom fabrication can add time. Dispatch across India is planned and confirmed with the quotation.'],
 ['How do I get a price?','Send the envelope type, insert size, quantity, paper or colour preference, artwork status and deadline. We will reply with a sensible paper and production route on WhatsApp at +91 62815 01880.'],
 ['Do you offer samples?','Yes. We can recommend a paper swatch or sample route for considered custom work. A physical sample is especially useful for foil, liners, unusual folds and colour-sensitive brand work.'],
 ['Can you print different addresses on each envelope?','Variable address printing can be discussed for business or invitation runs. Share the list format and quantity so we can confirm feasibility, data handling and pricing.'],
];
export default function FAQ(){return <><main><section className="page-hero slim"><div className="eyebrow">Helpful answers</div><h1>Before the first<br/><em>envelope opens.</em></h1><p>Clear guidance on custom printing, minimum quantities, delivery and the easiest way to start a quotation.</p></section><section className="section"><div className="faq-list">{questions.map(([q,a])=><details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div><div style={{textAlign:'center',marginTop:42}}><Link className="button" href="/contact/">Still have a question? Start an enquiry <ArrowRight size={16}/></Link></div></section></main><WhatsAppButton/></>}
