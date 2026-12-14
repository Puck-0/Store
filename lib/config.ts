// ── املأ هذه القيم فقط ──  Fill in your real details. Empty values stay hidden or marked "to be added".
export const SITE={
 email:"soliabdo96@gmail.com",          // you@example.com
 whatsapp:"213783099260",       // digits only with country code, e.g. 213XXXXXXXXX
 phone:"+213783099260",
 web3formsKey:"8714307a-0137-4a84-8aa6-f2358d8ce5d7",   // free access key from https://web3forms.com : turns the contact form on
 showTestimonials:false, // set true only when you have real reviews
};
export const SITE_URL=(process.env.SITE_URL||"http://localhost:3000").replace(/\/$/,"");
export const CONTACTS:[string,string][]=[
 ["Email",SITE.email&&`mailto:${SITE.email}`],
 ["WhatsApp",SITE.whatsapp&&`https://wa.me/${SITE.whatsapp}`],
 ["Phone",SITE.phone&&`tel:${SITE.phone}`]];
