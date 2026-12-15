// Words for the three designed info pages (contact, faq, shipping-returns) in en / fr / ar.
import type { Locale } from "@/config/store";

export type ContactCopy = {
  eyebrow: string; title: string; lead: string;
  channels: { email: string; whatsapp: string; portfolio: string };
  note: string;
  b: { from: string; to: string; route: string; service: string; stamp: string; title: string; kindsLabel: string; kinds: { id: string; label: string; msg: string }[]; extrasLabel: string; extras: string[]; nameLabel: string; namePh: string; msgLabel: string; greet: string; extrasIntro: string; signoff: string; wa: string; mail: string; subject: string };
};
export type FaqCopy = {
  demo: { badge: string; text: string }; maker: { title: string; text: string };
  eyebrow: string; search: string; all: string; count: string; emptyTitle: string; emptyText: string; contact: string;
  cats: { id: string; label: string }[]; items: { c: string; q: string; a: string }[];
};
export type ShipCopy = {
  eyebrow: string; shipTitle: string; journey: { d: string; h: string; p: string }[];
  feeTitle: string; under: string; flat: string; from: string; free: string; countriesTitle: string; countriesNote: string;
  retTitle: string; window: string; windowText: string; day0: string; day30: string;
  steps: { h: string; p: string }[]; okTitle: string; ok: string[]; noTitle: string; no: string[];
  ctaSize: string; ctaContact: string;
  route: { title: string; air: string; bike: string; truck: string; home: string };
  calc: { title: string; label: string; ship: string; left: string; done: string };
};

export const contactCopy: Record<Locale, ContactCopy> = {
  en: {
    eyebrow: "Get in touch", title: "Let's build yours", lead: "Fill in the label, stick it on the box, send it. Your project arrives in my inbox.",
    channels: { email: "Email", whatsapp: "WhatsApp", portfolio: "Portfolio" },
    note: "I reply as soon as I can.",
    b: { from: "From", to: "To", route: "Algeria → anywhere", service: "Service", stamp: "Fast reply", title: "Shipping label", kindsLabel: "What do you need?", kinds: [
      { id: "store", label: "An online store", msg: "I'd like an online store like your demo." },
      { id: "site", label: "A business website", msg: "I'd like a website for my business." },
      { id: "redo", label: "A redesign", msg: "I'd like to redesign my current website." },
    ], extrasLabel: "Contents", extras: ["Several languages", "Online payments", "Admin panel", "Mobile-first design"], nameLabel: "Your name", namePh: "Optional", msgLabel: "Note", greet: "Hi!", extrasIntro: "It should include:", signoff: "Thanks,", wa: "Dispatch on WhatsApp", mail: "Dispatch by email", subject: "Website project" },
  },
  fr: {
    eyebrow: "Contact", title: "Créons le vôtre", lead: "Remplissez l'étiquette, collez-la sur la boîte, expédiez. Votre projet arrive dans ma boîte.",
    channels: { email: "E-mail", whatsapp: "WhatsApp", portfolio: "Portfolio" },
    note: "Je réponds dès que possible.",
    b: { from: "De", to: "À", route: "Algérie → partout", service: "Service", stamp: "Réponse rapide", title: "Étiquette d'expédition", kindsLabel: "De quoi avez-vous besoin ?", kinds: [
      { id: "store", label: "Une boutique en ligne", msg: "Je voudrais une boutique en ligne comme votre démo." },
      { id: "site", label: "Un site d'entreprise", msg: "Je voudrais un site web pour mon activité." },
      { id: "redo", label: "Une refonte", msg: "Je voudrais refondre mon site actuel." },
    ], extrasLabel: "Contenu", extras: ["Plusieurs langues", "Paiement en ligne", "Panneau d'administration", "Design mobile d'abord"], nameLabel: "Votre nom", namePh: "Facultatif", msgLabel: "Note", greet: "Bonjour !", extrasIntro: "Il doit inclure :", signoff: "Merci,", wa: "Expédier par WhatsApp", mail: "Expédier par e-mail", subject: "Projet de site web" },
  },
  ar: {
    eyebrow: "تواصل معنا", title: "لنبنِ متجرك", lead: "املأ الملصق، ألصقه على العلبة، وأرسلها. مشروعك يصل إلى بريدي.",
    channels: { email: "البريد", whatsapp: "واتساب", portfolio: "معرض الأعمال" },
    note: "أرد في أقرب وقت ممكن.",
    b: { from: "من", to: "إلى", route: "الجزائر ← إلى أي مكان", service: "الخدمة", stamp: "رد سريع", title: "ملصق الشحن", kindsLabel: "ماذا تحتاج؟", kinds: [
      { id: "store", label: "متجر إلكتروني", msg: "أريد متجراً إلكترونياً مثل متجرك التجريبي." },
      { id: "site", label: "موقع لنشاطي", msg: "أريد موقعاً لنشاطي التجاري." },
      { id: "redo", label: "إعادة تصميم", msg: "أريد إعادة تصميم موقعي الحالي." },
    ], extrasLabel: "المحتويات", extras: ["عدة لغات", "دفع إلكتروني", "لوحة إدارة", "تصميم للهاتف أولاً"], nameLabel: "اسمك", namePh: "اختياري", msgLabel: "ملاحظة", greet: "مرحباً!", extrasIntro: "أريد أن يشمل:", signoff: "شكراً،", wa: "أرسل عبر واتساب", mail: "أرسل بالبريد", subject: "مشروع موقع" },
  },
};

export const faqCopy: Record<Locale, FaqCopy> = {
  en: {
    demo: { badge: "Demo store", text: "Nothing here is really sold or shipped. This site is a design and development showcase, so these answers explain how the demo works." },
    maker: { title: "Built by AbdElSalame Selimane", text: "I designed and developed this store as a portfolio project. Want one for your business? Reach me here." },
    eyebrow: "Help centre", search: "Search the questions", all: "All", count: "{n} answers", emptyTitle: "No answer found", emptyText: "Try other words, or ask directly.", contact: "Contact",
    cats: [{ id: "order", label: "Ordering" }, { id: "pay", label: "Payment" }, { id: "ship", label: "Delivery & fit" }, { id: "demo", label: "This demo" }],
    items: [
      { c: "order", q: "Do I need an account to order?", a: "You can browse and fill your cart freely. You sign in with Google when you are ready to pay." },
      { c: "order", q: "Can I change or cancel an order?", a: "Write to us as soon as possible. We can change or cancel an order that has not shipped yet." },
      { c: "pay", q: "Which payment methods do you accept?", a: "Bank cards, processed securely by Stripe. We never see or store your card number." },
      { c: "pay", q: "Will my card be charged?", a: "No. Checkout runs in test mode: use the test card from the About page and nothing is taken." },
      { c: "ship", q: "How long does delivery take?", a: "Usually 3 to 7 working days after your order is confirmed. See Shipping & returns for the details." },
      { c: "ship", q: "Can I return a pair?", a: "Yes, unworn pairs in their original box within 30 days of delivery. Refunds go back to the original payment method." },
      { c: "ship", q: "How do I know my size?", a: "Measure your foot with the size guide, and check the sizes listed on each product page." },
      { c: "demo", q: "Is this a real shop?", a: "No. It is a design and development showcase: the shoes, prices and policies are examples, and nothing is sold or shipped." },
      { c: "demo", q: "Who built this store?", a: "AbdElSalame Selimane, a web designer and developer. His email, WhatsApp and portfolio are at the bottom of this page." },
      { c: "demo", q: "Can I get a store like this?", a: "Yes. Write with your idea: your brand, products and languages. Use the email or WhatsApp links below, or see more work in the portfolio." },
    ],
  },
  fr: {
    demo: { badge: "Boutique démo", text: "Rien ici n'est réellement vendu ni expédié. Ce site est une vitrine de design et de développement : ces réponses expliquent le fonctionnement de la démo." },
    maker: { title: "Conçu par AbdElSalame Selimane", text: "J'ai conçu et développé cette boutique comme projet de portfolio. Envie d'une boutique pour votre activité ? Contactez-moi ici." },
    eyebrow: "Centre d'aide", search: "Rechercher une question", all: "Toutes", count: "{n} réponses", emptyTitle: "Aucune réponse trouvée", emptyText: "Essayez d'autres mots, ou écrivez-nous.", contact: "Contact",
    cats: [{ id: "order", label: "Commande" }, { id: "pay", label: "Paiement" }, { id: "ship", label: "Livraison et taille" }, { id: "demo", label: "Cette démo" }],
    items: [
      { c: "order", q: "Faut-il un compte pour commander ?", a: "Vous pouvez parcourir le site et remplir votre panier librement. Vous vous connectez avec Google au moment de payer." },
      { c: "order", q: "Puis-je modifier ou annuler une commande ?", a: "Écrivez-nous au plus vite. Nous pouvons modifier ou annuler une commande qui n'est pas encore expédiée." },
      { c: "pay", q: "Quels moyens de paiement acceptez-vous ?", a: "Les cartes bancaires, traitées de façon sécurisée par Stripe. Nous ne voyons ni ne conservons jamais votre numéro de carte." },
      { c: "pay", q: "Ma carte sera-t-elle débitée ?", a: "Non. Le paiement fonctionne en mode test : utilisez la carte de test de la page À propos, rien n'est prélevé." },
      { c: "ship", q: "Quel est le délai de livraison ?", a: "En général de 3 à 7 jours ouvrés après confirmation de la commande. Voir Livraison et retours pour les détails." },
      { c: "ship", q: "Puis-je retourner une paire ?", a: "Oui, les paires non portées, dans leur boîte d'origine, sous 30 jours après la livraison. Le remboursement se fait sur le moyen de paiement d'origine." },
      { c: "ship", q: "Comment connaître ma taille ?", a: "Mesurez votre pied avec le guide des tailles et consultez les tailles indiquées sur chaque fiche produit." },
      { c: "demo", q: "Est-ce une vraie boutique ?", a: "Non. C'est une vitrine de design et de développement : les chaussures, prix et politiques sont des exemples, rien n'est vendu ni expédié." },
      { c: "demo", q: "Qui a créé cette boutique ?", a: "AbdElSalame Selimane, concepteur et développeur web. Son e-mail, son WhatsApp et son portfolio sont en bas de cette page." },
      { c: "demo", q: "Puis-je avoir une boutique comme celle-ci ?", a: "Oui. Écrivez avec votre idée : votre marque, vos produits et vos langues. Utilisez les liens e-mail ou WhatsApp ci-dessous, ou découvrez d'autres réalisations dans le portfolio." },
    ],
  },
  ar: {
    demo: { badge: "متجر تجريبي", text: "لا يُباع ولا يُشحن أي شيء هنا فعلاً. هذا الموقع واجهة لعرض التصميم والتطوير، وهذه الإجابات تشرح كيف يعمل العرض." },
    maker: { title: "من تصميم وتطوير عبد السلام سليمان", text: "صممت هذا المتجر وطورته كمشروع في معرض أعمالي. تريد متجراً لنشاطك؟ تواصل معي من هنا." },
    eyebrow: "مركز المساعدة", search: "ابحث في الأسئلة", all: "الكل", count: "{n} إجابات", emptyTitle: "لم نجد إجابة", emptyText: "جرّب كلمات أخرى، أو اسألنا مباشرة.", contact: "تواصل معنا",
    cats: [{ id: "order", label: "الطلب" }, { id: "pay", label: "الدفع" }, { id: "ship", label: "التوصيل والمقاس" }, { id: "demo", label: "هذا العرض" }],
    items: [
      { c: "order", q: "هل أحتاج حساباً لأطلب؟", a: "يمكنك التصفح وملء السلة بحرية. تسجّل الدخول بحساب غوغل عندما تكون جاهزاً للدفع." },
      { c: "order", q: "هل أستطيع تعديل الطلب أو إلغاءه؟", a: "راسلنا في أقرب وقت. نستطيع تعديل أو إلغاء الطلب ما دام لم يُشحن." },
      { c: "pay", q: "ما وسائل الدفع المقبولة؟", a: "البطاقات المصرفية، وتعالجها ستريب بأمان. لا نرى رقم بطاقتك ولا نحتفظ به." },
      { c: "pay", q: "هل ستُخصم من بطاقتي؟", a: "لا. الدفع يعمل في الوضع التجريبي: استعمل البطاقة التجريبية من صفحة من نحن ولن يُسحب أي مبلغ." },
      { c: "ship", q: "كم يستغرق التوصيل؟", a: "عادة من 3 إلى 7 أيام عمل بعد تأكيد الطلب. التفاصيل في صفحة الشحن والإرجاع." },
      { c: "ship", q: "هل أستطيع إرجاع حذاء؟", a: "نعم، الأحذية غير المستعملة في علبتها الأصلية خلال 30 يوماً من التسليم. يعود المبلغ إلى وسيلة الدفع الأصلية." },
      { c: "ship", q: "كيف أعرف مقاسي؟", a: "قس قدمك بدليل المقاسات، وراجع المقاسات المعروضة في صفحة كل منتج." },
      { c: "demo", q: "هل هذا متجر حقيقي؟", a: "لا. هو واجهة لعرض التصميم والتطوير: الأحذية والأسعار والسياسات أمثلة، ولا يُباع ولا يُشحن شيء." },
      { c: "demo", q: "من صنع هذا المتجر؟", a: "عبد السلام سليمان، مصمم ومطور مواقع. بريده وواتساب ومعرض أعماله في أسفل هذه الصفحة." },
      { c: "demo", q: "هل أستطيع الحصول على متجر مثل هذا؟", a: "نعم. راسلني بفكرتك: علامتك ومنتجاتك ولغاتك. استعمل روابط البريد أو واتساب أدناه، أو شاهد المزيد في معرض الأعمال." },
    ],
  },
};

export const shipCopy: Record<Locale, ShipCopy> = {
  en: {
    eyebrow: "Delivery & returns", shipTitle: "Shipping",
    journey: [{ d: "Day 0", h: "Confirmed", p: "Payment goes through and your confirmation arrives." }, { d: "Day 1", h: "Packed", p: "Your pair is boxed and handed to the carrier." }, { d: "In transit", h: "On the way", p: "Travelling to your country." }, { d: "Day 3–7", h: "Delivered", p: "At your door, 3 to 7 working days after confirmation." }],
    feeTitle: "Shipping cost", under: "Orders under {amount}", flat: "flat fee", from: "From {amount}", free: "Free", countriesTitle: "We ship to", countriesNote: "The list is shown again at checkout.",
    retTitle: "Returns", window: "30 days", windowText: "from the day it is delivered", day0: "Delivered", day30: "Day 30",
    steps: [{ h: "Write to us", p: "Send your order number and we reply with the return instructions." }, { h: "Pack the pair", p: "Put it back in its original box." }, { h: "Get refunded", p: "The money returns to the original payment method." }],
    okTitle: "We accept", ok: ["Unworn pairs", "In the original box", "Within 30 days of delivery"], noTitle: "We can't accept", no: ["Worn pairs", "Pairs without their box", "Requests after 30 days"],
    ctaSize: "Not sure of your size?", ctaContact: "Ask a question",
    route: { title: "From our hands to your door", air: "By air", bike: "By bike", truck: "By truck", home: "Home" },
    calc: { title: "Try it: what will I pay?", label: "Your order total", ship: "Shipping", left: "Add {amount} more and shipping is free.", done: "Free shipping unlocked." },
  },
  fr: {
    eyebrow: "Livraison et retours", shipTitle: "Livraison",
    journey: [{ d: "Jour 0", h: "Confirmée", p: "Le paiement passe et votre confirmation arrive." }, { d: "Jour 1", h: "Préparée", p: "Votre paire est emballée et remise au transporteur." }, { d: "En route", h: "En transit", p: "Elle voyage vers votre pays." }, { d: "Jour 3–7", h: "Livrée", p: "À votre porte, 3 à 7 jours ouvrés après la confirmation." }],
    feeTitle: "Frais de port", under: "Commandes de moins de {amount}", flat: "frais fixes", from: "À partir de {amount}", free: "Gratuit", countriesTitle: "Nous livrons en", countriesNote: "La liste est rappelée au paiement.",
    retTitle: "Retours", window: "30 jours", windowText: "à partir du jour de la livraison", day0: "Livrée", day30: "Jour 30",
    steps: [{ h: "Écrivez-nous", p: "Envoyez votre numéro de commande, nous répondons avec les instructions de retour." }, { h: "Emballez la paire", p: "Remettez-la dans sa boîte d'origine." }, { h: "Soyez remboursé", p: "L'argent revient sur le moyen de paiement d'origine." }],
    okTitle: "Nous acceptons", ok: ["Les paires non portées", "Dans leur boîte d'origine", "Sous 30 jours après la livraison"], noTitle: "Nous refusons", no: ["Les paires portées", "Les paires sans leur boîte", "Les demandes après 30 jours"],
    ctaSize: "Un doute sur votre taille ?", ctaContact: "Poser une question",
    route: { title: "De nos mains à votre porte", air: "En avion", bike: "À moto", truck: "En camion", home: "Chez vous" },
    calc: { title: "Essayez : combien vais-je payer ?", label: "Total de votre commande", ship: "Livraison", left: "Ajoutez {amount} et la livraison est gratuite.", done: "Livraison gratuite débloquée." },
  },
  ar: {
    eyebrow: "الشحن والإرجاع", shipTitle: "الشحن",
    journey: [{ d: "اليوم 0", h: "تأكيد الطلب", p: "ينجح الدفع ويصلك تأكيد الطلب." }, { d: "اليوم 1", h: "التجهيز", p: "يُوضع حذاؤك في علبته ويُسلَّم لشركة الشحن." }, { d: "في الطريق", h: "قيد النقل", p: "يتجه إلى بلدك." }, { d: "اليوم 3–7", h: "التسليم", p: "عند بابك، بعد 3 إلى 7 أيام عمل من التأكيد." }],
    feeTitle: "تكلفة الشحن", under: "الطلبات الأقل من {amount}", flat: "رسم ثابت", from: "ابتداءً من {amount}", free: "مجاني", countriesTitle: "نشحن إلى", countriesNote: "تُعرض القائمة مجدداً عند الدفع.",
    retTitle: "الإرجاع", window: "30 يوماً", windowText: "من يوم التسليم", day0: "التسليم", day30: "اليوم 30",
    steps: [{ h: "راسلنا", p: "أرسل رقم طلبك وسنرد عليك بتعليمات الإرجاع." }, { h: "جهّز الحذاء", p: "أعده إلى علبته الأصلية." }, { h: "استرد أموالك", p: "يعود المبلغ إلى وسيلة الدفع الأصلية." }],
    okTitle: "نقبل", ok: ["أحذية غير مستعملة", "في علبتها الأصلية", "خلال 30 يوماً من التسليم"], noTitle: "لا نقبل", no: ["أحذية مستعملة", "أحذية بلا علبتها", "طلبات بعد 30 يوماً"],
    ctaSize: "غير متأكد من مقاسك؟", ctaContact: "اطرح سؤالاً",
    route: { title: "من يدنا إلى بابك", air: "بالطائرة", bike: "بالدراجة", truck: "بالشاحنة", home: "المنزل" },
    calc: { title: "جرّب: كم سأدفع؟", label: "إجمالي طلبك", ship: "الشحن", left: "أضف {amount} فقط ليصبح الشحن مجانياً.", done: "تم فتح الشحن المجاني." },
  },
};
