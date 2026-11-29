'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

export default function ContactForm(){
  const [sent,setSent]=useState(false);
  function submit(event){
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const text=`Hello, I'd like a quotation for Sri Sai Kiran envelopes.%0AName: ${encodeURIComponent(data.get('name')||'')}%0AType: ${encodeURIComponent(data.get('type')||'')}%0AQuantity and size: ${encodeURIComponent(data.get('quantity')||'')}%0ABrief: ${encodeURIComponent(data.get('brief')||'')}`;
    setSent(true);
    window.open(`https://wa.me/916281501880?text=${text}`,'_blank','noopener,noreferrer');
  }
  return <form className="contact-card form" onSubmit={submit} aria-describedby={sent?'enquiry-sent':undefined}>
    <label>Your name<input name="name" placeholder="Name" required/></label>
    <label>What are you making?<select name="type" defaultValue="Wedding envelopes"><option>Wedding envelopes</option><option>Business envelopes</option><option>Cash / shagun envelopes</option><option>Custom printed envelopes</option></select></label>
    <label>Quantity and size<input name="quantity" placeholder="For example: 500, C5"/></label>
    <label>Your brief<textarea name="brief" placeholder="Paper, print, colours, deadline…"/></label>
    <button className="button" type="submit">Send enquiry on WhatsApp <MessageCircle size={16}/></button>
    {sent && <p id="enquiry-sent" className="note" role="status">WhatsApp opened with your enquiry details. If it did not open, message +91 62815 01880 directly.</p>}
  </form>;
}
