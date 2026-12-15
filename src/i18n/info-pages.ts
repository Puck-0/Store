// Static information pages in the three languages. Edit the text here for each client.
// These are placeholder policies for the demo store: replace them with the client's real ones.
import type { Locale } from "@/config/store";

export type Section = { h: string; p: string[]; /** Show the copyable test card (number, expiry, security code) under this section. */ testCard?: boolean };
export type InfoPage = { title: string; intro: string; sections: Section[] };

export const infoSlugs = ["about", "shipping-returns", "size-guide", "faq", "contact", "privacy", "terms"] as const;
export type InfoSlug = (typeof infoSlugs)[number];

/**
 * Men's sizes for the size guide: EU size, foot length in cm, and the usual US and UK equivalents.
 * US and UK are approximate (brands differ by half a size), the cm column is what to trust.
 */
export type SizeRow = { eu: string; cm: number; us: string; uk: string };
export const sizeChart: SizeRow[] = [
  { eu: "40", cm: 25.5, us: "7", uk: "6" },
  { eu: "41", cm: 26.0, us: "8", uk: "7" },
  { eu: "42", cm: 26.7, us: "8.5", uk: "7.5" },
  { eu: "43", cm: 27.3, us: "9.5", uk: "8.5" },
  { eu: "44", cm: 28.0, us: "10", uk: "9" },
  { eu: "45", cm: 28.7, us: "11", uk: "10" },
];

/** Words for the designed size guide page: measuring steps, the size finder, the table, tips and the closing call to action. */
export type SizeGuideCopy = {
  eyebrow: string;
  diagramCaption: string;
  stepsTitle: string;
  steps: { h: string; p: string }[];
  chartTitle: string;
  chartIntro: string;
  cols: { eu: string; cm: string; inch: string; us: string; uk: string };
  chartNote: string;
  finder: {
    title: string;
    label: string;
    placeholder: string;
    unit: string;
    hint: string;
    yourSize: string;
    rounded: string;
    invalid: string;
    below: string;
    above: string;
  };
  tipsTitle: string;
  tips: { h: string; p: string }[];
  cta: { title: string; text: string };
};

export const sizeGuideCopy: Record<Locale, SizeGuideCopy> = {
  en: {
    eyebrow: "Find your fit",
    diagramCaption: "Foot length runs from the back of the heel to the tip of the longest toe.",
    stepsTitle: "How to measure",
    steps: [
      { h: "Set up", p: "Tape a sheet of paper to a hard floor with one short edge against a wall." },
      { h: "Stand", p: "Put your heel against the wall and stand on the paper with your weight evenly on both feet." },
      { h: "Mark", p: "Mark the tip of your longest toe. It is not always the big toe." },
      { h: "Measure", p: "Step away and measure from the paper's edge at the wall to your mark, in centimeters." },
    ],
    chartTitle: "Size chart",
    chartIntro: "Type your foot length to find your size, or read it off the table. Between two sizes, take the larger one.",
    cols: { eu: "EU", cm: "Foot (cm)", inch: "Foot (in)", us: "US", uk: "UK" },
    chartNote: "Men's sizing. US and UK sizes are approximate and can differ by half a size between brands: go by the length in centimeters.",
    finder: {
      title: "Size finder",
      label: "Foot length",
      placeholder: "e.g. 26.5",
      unit: "cm",
      hint: "Use your longer foot.",
      yourSize: "Your size",
      rounded: "Your length falls between two sizes, so we picked the larger one.",
      invalid: "Enter a length between 15 and 40 cm.",
      below: "Your foot is shorter than our smallest size (EU {size}).",
      above: "Your foot is longer than our largest size (EU {size}).",
    },
    tipsTitle: "Good to know",
    tips: [
      { h: "Measure both feet", p: "Feet are rarely identical. Use the longer one." },
      { h: "Measure in the evening", p: "Feet swell during the day and are at their largest at night." },
      { h: "Wear your usual socks", p: "Measure with the socks you will wear with the shoes." },
      { h: "Wide foot?", p: "If your feet are wide or high-arched, go up one size." },
    ],
    cta: { title: "Still not sure?", text: "Unworn pairs can be returned within 30 days, so you can swap for another size." },
  },
  fr: {
    eyebrow: "Trouvez votre taille",
    diagramCaption: "La longueur du pied va de l'arrière du talon au bout de l'orteil le plus long.",
    stepsTitle: "Comment mesurer",
    steps: [
      { h: "Préparez", p: "Fixez une feuille sur un sol dur, un petit côté contre un mur." },
      { h: "Placez-vous", p: "Posez le talon contre le mur et tenez-vous sur la feuille, le poids réparti sur les deux pieds." },
      { h: "Marquez", p: "Marquez le bout de votre orteil le plus long. Ce n'est pas toujours le gros orteil." },
      { h: "Mesurez", p: "Écartez-vous et mesurez, en centimètres, du bord de la feuille contre le mur jusqu'à votre repère." },
    ],
    chartTitle: "Tableau des tailles",
    chartIntro: "Saisissez la longueur de votre pied pour trouver votre taille, ou lisez-la dans le tableau. Entre deux tailles, prenez la plus grande.",
    cols: { eu: "EU", cm: "Pied (cm)", inch: "Pied (po)", us: "US", uk: "UK" },
    chartNote: "Tailles homme. Les tailles US et UK sont approximatives et peuvent varier d'une demi-taille selon les marques : fiez-vous à la longueur en centimètres.",
    finder: {
      title: "Trouveur de taille",
      label: "Longueur du pied",
      placeholder: "ex. 26,5",
      unit: "cm",
      hint: "Prenez votre pied le plus long.",
      yourSize: "Votre taille",
      rounded: "Votre longueur se situe entre deux tailles : nous avons pris la plus grande.",
      invalid: "Saisissez une longueur entre 15 et 40 cm.",
      below: "Votre pied est plus court que notre plus petite taille (EU {size}).",
      above: "Votre pied est plus long que notre plus grande taille (EU {size}).",
    },
    tipsTitle: "Bon à savoir",
    tips: [
      { h: "Mesurez les deux pieds", p: "Les pieds sont rarement identiques. Gardez le plus long." },
      { h: "Mesurez le soir", p: "Les pieds gonflent dans la journée et sont les plus grands le soir." },
      { h: "Gardez vos chaussettes habituelles", p: "Mesurez avec les chaussettes que vous porterez avec les chaussures." },
      { h: "Pied large ?", p: "Si vos pieds sont larges ou à voûte haute, prenez une taille au-dessus." },
    ],
    cta: { title: "Toujours un doute ?", text: "Les paires non portées peuvent être retournées sous 30 jours : vous pouvez échanger contre une autre taille." },
  },
  ar: {
    eyebrow: "اعثر على مقاسك",
    diagramCaption: "يُقاس طول القدم من مؤخرة الكعب إلى طرف أطول إصبع.",
    stepsTitle: "كيف تقيس",
    steps: [
      { h: "التحضير", p: "ثبّت ورقة على أرضية صلبة بحيث يلامس أحد جانبيها القصيرين الجدار." },
      { h: "قف", p: "ضع كعبك على الجدار وقف على الورقة مع توزيع وزنك على القدمين بالتساوي." },
      { h: "علّم", p: "ضع علامة عند طرف أطول إصبع في قدمك. وليس بالضرورة أن يكون الإصبع الكبير." },
      { h: "قِس", p: "ابتعد عن الورقة، ثم قس بالسنتيمتر من حافة الورقة عند الجدار حتى العلامة." },
    ],
    chartTitle: "جدول المقاسات",
    chartIntro: "اكتب طول قدمك لنعرف مقاسك، أو اقرأه من الجدول. إن كنت بين مقاسين فاختر الأكبر.",
    cols: { eu: "الأوروبي", cm: "القدم (سم)", inch: "القدم (بوصة)", us: "الأمريكي", uk: "البريطاني" },
    chartNote: "مقاسات الرجال. المقاسان الأمريكي والبريطاني تقريبيان وقد يختلفان بنصف مقاس بين الماركات، فاعتمد على الطول بالسنتيمتر.",
    finder: {
      title: "أداة تحديد المقاس",
      label: "طول القدم",
      placeholder: "مثال 26.5",
      unit: "سم",
      hint: "استعمل القدم الأطول.",
      yourSize: "مقاسك",
      rounded: "طولك بين مقاسين، فاخترنا لك الأكبر.",
      invalid: "أدخل طولاً بين 15 و40 سم.",
      below: "قدمك أقصر من أصغر مقاس لدينا (EU {size}).",
      above: "قدمك أطول من أكبر مقاس لدينا (EU {size}).",
    },
    tipsTitle: "من المفيد أن تعرف",
    tips: [
      { h: "قس القدمين معاً", p: "نادراً ما تتطابق القدمان. اعتمد الأطول منهما." },
      { h: "قس في المساء", p: "تنتفخ القدمان خلال اليوم وتكونان في أكبر حجم لهما ليلاً." },
      { h: "البس جوربك المعتاد", p: "قس بالجورب الذي ستلبسه مع الحذاء." },
      { h: "قدم عريضة؟", p: "إن كانت قدمك عريضة أو مقوّسة، فاختر مقاساً أكبر." },
    ],
    cta: { title: "ما زلت غير متأكد؟", text: "يمكن إرجاع الأحذية غير المستعملة خلال 30 يوماً، فيمكنك استبدالها بمقاس آخر." },
  },
};

/** Extra copy for the designed About page (stats, feature cards, call to action). */
export type AboutCopy = {
  eyebrow: string;
  stats: { products: string; brands: string; languages: string; orders: string };
  featuresTitle: string;
  features: { h: string; p: string }[];
  builtBy: { eyebrow: string; title: string; text: string };
  contact: { title: string; text: string; waMessage: string };
};

export const aboutCopy: Record<Locale, AboutCopy> = {
  en: {
    eyebrow: "The project",
    stats: { products: "Sample products", brands: "Brands", languages: "Languages", orders: "Real orders" },
    featuresTitle: "What's inside",
    features: [
      { h: "Browse and filter", p: "Search, filter by brand, size and colour, and sort the results." },
      { h: "Cart and checkout", p: "Live totals, a coupon field and free-shipping progress, then checkout." },
      { h: "Sign in", p: "Sign in with Google to keep favourites and follow your orders." },
      { h: "Test payments", p: "Pay with a test card. Nothing is ever charged." },
      { h: "Admin panel", p: "Products, stock, orders, coupons and events, managed from one dashboard." },
      { h: "Three languages", p: "English, French and Arabic, switchable from the header." },
    ],
    builtBy: { eyebrow: "Behind the store", title: "Built by AbdElSalame Selimane", text: "This shop is one sample from my portfolio. Browse more web design and development projects there." },
    contact: { title: "Want a store like this?", text: "Tell me about your project and I will reply as soon as I can.", waMessage: "Hi! I saw your store demo and I'd like to talk about a project." },
  },
  fr: {
    eyebrow: "Le projet",
    stats: { products: "Produits d'exemple", brands: "Marques", languages: "Langues", orders: "Commandes réelles" },
    featuresTitle: "Ce qu'il y a dedans",
    features: [
      { h: "Parcourir et filtrer", p: "Recherche, filtres par marque, taille et couleur, et tri des résultats." },
      { h: "Panier et paiement", p: "Totaux en direct, champ de code promo et progression de la livraison gratuite, puis paiement." },
      { h: "Connexion", p: "Connectez-vous avec Google pour garder vos favoris et suivre vos commandes." },
      { h: "Paiements de test", p: "Payez avec une carte de test. Rien n'est jamais prélevé." },
      { h: "Panneau d'administration", p: "Produits, stock, commandes, codes promo et événements, gérés depuis un seul tableau de bord." },
      { h: "Trois langues", p: "Anglais, français et arabe, au choix depuis l'en-tête." },
    ],
    builtBy: { eyebrow: "Derrière la boutique", title: "Conçu par AbdElSalame Selimane", text: "Cette boutique est un exemple de mon portfolio. Découvrez-y d'autres projets de design et de développement web." },
    contact: { title: "Envie d'une boutique comme celle-ci ?", text: "Parlez-moi de votre projet, je réponds dès que possible.", waMessage: "Bonjour ! J'ai vu votre boutique de démonstration et j'aimerais parler d'un projet." },
  },
  ar: {
    eyebrow: "عن المشروع",
    stats: { products: "منتجات تجريبية", brands: "ماركات", languages: "لغات", orders: "طلبات حقيقية" },
    featuresTitle: "ماذا في الداخل",
    features: [
      { h: "تصفح وفلترة", p: "بحث وفلترة حسب الماركة والمقاس واللون، وترتيب النتائج." },
      { h: "السلة والدفع", p: "مجاميع فورية وخانة كوبون وتقدّم الشحن المجاني، ثم إتمام الطلب." },
      { h: "تسجيل الدخول", p: "سجّل الدخول بحساب Google لتحفظ المفضلة وتتابع طلباتك." },
      { h: "مدفوعات تجريبية", p: "ادفع ببطاقة تجريبية. لا يُسحب أي مبلغ أبداً." },
      { h: "لوحة الإدارة", p: "المنتجات والمخزون والطلبات والكوبونات والفعاليات، كلها من لوحة واحدة." },
      { h: "ثلاث لغات", p: "الإنجليزية والفرنسية والعربية، بالتبديل من الترويسة." },
    ],
    builtBy: { eyebrow: "خلف المتجر", title: "من تصميم وتطوير عبد السلام سليمان", text: "هذا المتجر نموذج واحد من معرض أعمالي. تصفّح هناك المزيد من مشاريع تصميم وتطوير المواقع." },
    contact: { title: "تريد متجراً مثل هذا؟", text: "أخبرني عن مشروعك وسأرد عليك في أقرب وقت.", waMessage: "مرحباً! شاهدت المتجر التجريبي وأريد أن أتحدث عن مشروع." },
  },
};

/** Labels for the copyable test card on the About page. */
export const testCardLabels: Record<Locale, { number: string; expiry: string; cvc: string; copy: string; copied: string }> = {
  en: { number: "Card number", expiry: "Expiry date", cvc: "Security code (CVC)", copy: "Copy", copied: "Copied" },
  fr: { number: "Numéro de carte", expiry: "Date d'expiration", cvc: "Code de sécurité (CVC)", copy: "Copier", copied: "Copié" },
  ar: { number: "رقم البطاقة", expiry: "تاريخ الانتهاء", cvc: "رمز الأمان", copy: "نسخ", copied: "تم النسخ" },
};

export const infoPages: Record<Locale, Record<InfoSlug, InfoPage>> = {
  en: {
    about: {
      title: "About us",
      intro: "This is a demo store built to showcase a web design and development project. Nothing on this site is actually sold or shipped.",
      sections: [
        { h: "A demo store", p: ["Products, prices, stock, discounts and orders here are sample data. No real order is processed, no money is taken and no parcel is ever sent."] },
        { h: "What you are seeing", p: ["A working online store: browsing and filters, cart, sign-in, test payments, an admin panel, and three languages. The shipping, returns and other policy pages are examples only and do not apply to anything real."] },
        { h: "Try a test payment", p: ["To test the checkout, use the test card below: tap Copy next to each field and paste it into the payment form. The expiry date can be any future date and the security code any 3 digits.", "No money is taken: it is a test card that only works in test mode."], testCard: true },
      ],
    },
    "shipping-returns": {
      title: "Shipping & returns",
      intro: "Simple rules, so you know what to expect before you order.",
      sections: [
        { h: "Shipping", p: ["We ship to the countries listed at checkout. Delivery usually takes 3 to 7 working days after your order is confirmed.", "Shipping is a flat fee, and it is free above a minimum order amount."] },
        { h: "Returns", p: ["You can return unworn pairs in their original box within 30 days of delivery.", "Contact us with your order number and we will send you the return instructions. Refunds go back to the original payment method."] },
      ],
    },
    "size-guide": {
      title: "Size guide",
      intro: "Measure your foot and pick the matching size. If you are between two sizes, choose the larger one.",
      sections: [], // the page is built from sizeGuideCopy (steps, finder, table, tips)
    },
    faq: {
      title: "Frequently asked questions",
      intro: "Quick answers to the most common questions.",
      sections: [
        { h: "Do I need an account to order?", p: ["You can browse and fill your cart freely. You sign in with Google when you are ready to pay."] },
        { h: "Which payment methods do you accept?", p: ["Bank cards, processed securely by Stripe. We never see or store your card number."] },
        { h: "Can I change or cancel an order?", p: ["Write to us as soon as possible. We can change or cancel an order that has not shipped yet."] },
        { h: "How do I know my size?", p: ["See the size guide, and check the sizes listed on each product page."] },
      ],
    },
    contact: {
      title: "Contact",
      intro: "This is a demo store, so there are no real orders and no customer service for purchases. The website itself is real work: if you want a similar one for your business, get in touch.",
      sections: [
        { h: "Need a website like this?", p: ["I am a web designer. This store is a design and development showcase, and I can build a similar website for you: your brand, your products, your languages.", "Write to me at the address below, or see more of my work in my portfolio."] },
        { h: "About this store", p: ["Everything here is demo content: the shoes, prices and policies are examples to show what the site can do. No real shoes are sold."] },
      ],
    },
    privacy: {
      title: "Privacy",
      intro: "What we collect and why, in plain words.",
      sections: [
        { h: "What we collect", p: ["Your name and email from your Google account, your cart, favorites and orders, and the shipping address you enter when you pay."] },
        { h: "How we use it", p: ["Only to run your account and deliver your orders. We do not sell your data. Card details are handled by Stripe and never reach our servers."] },
        { h: "Your rights", p: ["You can ask us to see or delete your data at any time by writing to the contact address."] },
      ],
    },
    terms: {
      title: "Terms of sale",
      intro: "The rules that apply when you order from this store.",
      sections: [
        { h: "Orders", p: ["An order is confirmed once payment succeeds. Prices include the discount shown and exclude shipping unless stated."] },
        { h: "Stock", p: ["If an item sells out while you pay, the order is cancelled and you are refunded automatically."] },
        { h: "Demo notice", p: ["This is a demonstration store. No goods are sold or shipped."] },
      ],
    },
  },
  fr: {
    about: {
      title: "À propos",
      intro: "Ceci est une boutique de démonstration, créée pour présenter un projet de conception et de développement web. Rien n'est réellement vendu ni expédié sur ce site.",
      sections: [
        { h: "Une boutique de démonstration", p: ["Les produits, prix, stocks, remises et commandes affichés ici sont des données d'exemple. Aucune commande réelle n'est traitée, aucun argent n'est prélevé et aucun colis n'est envoyé."] },
        { h: "Ce que vous voyez", p: ["Une boutique en ligne fonctionnelle : navigation et filtres, panier, connexion, paiements de test, panneau d'administration et trois langues. Les pages de livraison, de retours et les autres politiques sont de simples exemples et ne s'appliquent à rien de réel."] },
        { h: "Essayer un paiement de test", p: ["Pour tester le paiement, utilisez la carte de test ci-dessous : appuyez sur Copier à côté de chaque champ, puis collez-le dans le formulaire de paiement. La date d'expiration peut être n'importe quelle date future et le code de sécurité n'importe quels 3 chiffres.", "Aucun argent n'est prélevé : c'est une carte de test qui ne fonctionne qu'en mode test."], testCard: true },
      ],
    },
    "shipping-returns": {
      title: "Livraison et retours",
      intro: "Des règles simples, pour savoir à quoi s'attendre avant de commander.",
      sections: [
        { h: "Livraison", p: ["Nous livrons dans les pays proposés au paiement. La livraison prend généralement de 3 à 7 jours ouvrés après confirmation de la commande.", "Les frais de port sont fixes, et gratuits au-delà d'un montant minimum de commande."] },
        { h: "Retours", p: ["Vous pouvez retourner les paires non portées, dans leur boîte d'origine, sous 30 jours après la livraison.", "Écrivez-nous avec votre numéro de commande et nous vous enverrons les instructions. Le remboursement se fait sur le moyen de paiement d'origine."] },
      ],
    },
    "size-guide": {
      title: "Guide des tailles",
      intro: "Mesurez votre pied et choisissez la taille correspondante. Entre deux tailles, prenez la plus grande.",
      sections: [],
    },
    faq: {
      title: "Questions fréquentes",
      intro: "Des réponses rapides aux questions les plus courantes.",
      sections: [
        { h: "Faut-il un compte pour commander ?", p: ["Vous pouvez parcourir le site et remplir votre panier librement. Vous vous connectez avec Google au moment de payer."] },
        { h: "Quels moyens de paiement acceptez-vous ?", p: ["Les cartes bancaires, traitées de façon sécurisée par Stripe. Nous ne voyons ni ne conservons jamais votre numéro de carte."] },
        { h: "Puis-je modifier ou annuler une commande ?", p: ["Écrivez-nous au plus vite. Nous pouvons modifier ou annuler une commande qui n'est pas encore expédiée."] },
        { h: "Comment connaître ma taille ?", p: ["Consultez le guide des tailles et les tailles indiquées sur chaque fiche produit."] },
      ],
    },
    contact: {
      title: "Contact",
      intro: "Ceci est une boutique de démonstration : il n'y a ni vraies commandes ni service client pour des achats. Le site, lui, est un vrai travail : si vous en voulez un semblable pour votre activité, contactez-moi.",
      sections: [
        { h: "Besoin d'un site comme celui-ci ?", p: ["Je suis concepteur de sites web. Cette boutique est une vitrine de design et de développement, et je peux créer un site semblable pour vous : votre marque, vos produits, vos langues.", "Écrivez-moi à l'adresse ci-dessous, ou découvrez d'autres réalisations dans mon portfolio."] },
        { h: "À propos de cette boutique", p: ["Tout ce que vous voyez ici est du contenu de démonstration : les chaussures, les prix et les politiques sont des exemples pour montrer ce que le site sait faire. Aucune vraie chaussure n'est vendue."] },
      ],
    },
    privacy: {
      title: "Confidentialité",
      intro: "Ce que nous collectons et pourquoi, en termes simples.",
      sections: [
        { h: "Ce que nous collectons", p: ["Votre nom et votre e-mail depuis votre compte Google, votre panier, vos favoris et vos commandes, ainsi que l'adresse de livraison saisie au paiement."] },
        { h: "Comment nous l'utilisons", p: ["Uniquement pour gérer votre compte et livrer vos commandes. Nous ne vendons pas vos données. Les données de carte sont traitées par Stripe et n'arrivent jamais sur nos serveurs."] },
        { h: "Vos droits", p: ["Vous pouvez demander à consulter ou supprimer vos données à tout moment en écrivant à l'adresse de contact."] },
      ],
    },
    terms: {
      title: "Conditions de vente",
      intro: "Les règles qui s'appliquent lorsque vous commandez dans cette boutique.",
      sections: [
        { h: "Commandes", p: ["Une commande est confirmée lorsque le paiement aboutit. Les prix incluent la remise affichée et excluent la livraison sauf mention contraire."] },
        { h: "Stock", p: ["Si un article est épuisé pendant votre paiement, la commande est annulée et vous êtes remboursé automatiquement."] },
        { h: "Avis de démonstration", p: ["Ceci est une boutique de démonstration. Aucun produit n'est vendu ni expédié."] },
      ],
    },
  },
  ar: {
    about: {
      title: "من نحن",
      intro: "هذا متجر تجريبي أُنشئ لعرض مشروع تصميم وتطوير مواقع. لا يُباع ولا يُشحن أي شيء على هذا الموقع فعلاً.",
      sections: [
        { h: "متجر تجريبي", p: ["المنتجات والأسعار والمخزون والخصومات والطلبات المعروضة هنا بيانات نموذجية. لا تتم معالجة أي طلب حقيقي، ولا يُسحب أي مبلغ، ولا يُرسل أي طرد."] },
        { h: "ما تشاهده", p: ["متجر إلكتروني يعمل بالكامل: تصفح وفلاتر، سلة، تسجيل دخول، مدفوعات تجريبية، لوحة إدارة، وثلاث لغات. صفحات الشحن والإرجاع وبقية السياسات أمثلة فقط ولا تنطبق على شيء حقيقي."] },
        { h: "جرّب دفعاً تجريبياً", p: ["لتجربة الدفع استخدم البطاقة التجريبية أدناه: اضغط «نسخ» بجانب كل خانة ثم الصقها في نموذج الدفع. يمكن أن يكون تاريخ الانتهاء أي تاريخ مستقبلي، ورمز الأمان أي 3 أرقام.", "لا يُسحب أي مبلغ: هذه بطاقة اختبار لا تعمل إلا في الوضع التجريبي."], testCard: true },
      ],
    },
    "shipping-returns": {
      title: "الشحن والإرجاع",
      intro: "قواعد بسيطة لتعرف ما تتوقعه قبل الطلب.",
      sections: [
        { h: "الشحن", p: ["نشحن إلى الدول المعروضة عند الدفع. يستغرق التوصيل عادة من 3 إلى 7 أيام عمل بعد تأكيد الطلب.", "رسوم الشحن ثابتة، وهي مجانية فوق حدّ أدنى لقيمة الطلب."] },
        { h: "الإرجاع", p: ["يمكنك إرجاع الأحذية غير المستعملة في علبتها الأصلية خلال 30 يوماً من التسليم.", "راسلنا برقم طلبك وسنرسل لك تعليمات الإرجاع. يعود المبلغ إلى وسيلة الدفع الأصلية."] },
      ],
    },
    "size-guide": {
      title: "دليل المقاسات",
      intro: "قس قدمك واختر المقاس المناسب. إن كنت بين مقاسين فاختر الأكبر.",
      sections: [],
    },
    faq: {
      title: "الأسئلة الشائعة",
      intro: "إجابات سريعة عن أكثر الأسئلة تكراراً.",
      sections: [
        { h: "هل أحتاج حساباً لأطلب؟", p: ["يمكنك التصفح وملء السلة بحرية. تسجّل الدخول بحساب غوغل عندما تكون جاهزاً للدفع."] },
        { h: "ما وسائل الدفع المقبولة؟", p: ["البطاقات المصرفية، وتعالجها ستريب بأمان. لا نرى رقم بطاقتك ولا نحتفظ به."] },
        { h: "هل أستطيع تعديل الطلب أو إلغاءه؟", p: ["راسلنا في أقرب وقت. نستطيع تعديل أو إلغاء الطلب ما دام لم يُشحن."] },
        { h: "كيف أعرف مقاسي؟", p: ["راجع دليل المقاسات والمقاسات المعروضة في صفحة كل منتج."] },
      ],
    },
    contact: {
      title: "تواصل معنا",
      intro: "هذا متجر تجريبي، فلا توجد طلبات حقيقية ولا خدمة عملاء للمشتريات. أما الموقع نفسه فهو عمل حقيقي: إن أردت موقعاً مشابهاً لنشاطك فتواصل معي.",
      sections: [
        { h: "تريد موقعاً مثل هذا؟", p: ["أنا مصمم مواقع. هذا المتجر واجهة لعرض التصميم والتطوير، ويمكنني بناء موقع مشابه لك: بعلامتك ومنتجاتك ولغاتك.", "راسلني على العنوان أدناه، أو شاهد المزيد من أعمالي في معرض أعمالي."] },
        { h: "عن هذا المتجر", p: ["كل ما هنا محتوى تجريبي: الأحذية والأسعار والسياسات أمثلة لإظهار ما يستطيعه الموقع. لا تُباع هنا أي أحذية حقيقية."] },
      ],
    },
    privacy: {
      title: "الخصوصية",
      intro: "ما نجمعه ولماذا، بكلمات بسيطة.",
      sections: [
        { h: "ما نجمعه", p: ["اسمك وبريدك من حساب غوغل، وسلتك ومفضلتك وطلباتك، وعنوان الشحن الذي تدخله عند الدفع."] },
        { h: "كيف نستعمله", p: ["فقط لتشغيل حسابك وتوصيل طلباتك. لا نبيع بياناتك. بيانات البطاقة تعالجها ستريب ولا تصل إلى خوادمنا."] },
        { h: "حقوقك", p: ["يمكنك أن تطلب الاطلاع على بياناتك أو حذفها في أي وقت بمراسلة عنوان التواصل."] },
      ],
    },
    terms: {
      title: "شروط البيع",
      intro: "القواعد التي تسري عند الطلب من هذا المتجر.",
      sections: [
        { h: "الطلبات", p: ["يتأكد الطلب عند نجاح الدفع. الأسعار تشمل الخصم المعروض ولا تشمل الشحن ما لم يُذكر غير ذلك."] },
        { h: "المخزون", p: ["إن نفد منتج أثناء دفعك يُلغى الطلب ويُعاد إليك المبلغ تلقائياً."] },
        { h: "تنبيه تجريبي", p: ["هذا متجر تجريبي. لا يُباع ولا يُشحن أي منتج."] },
      ],
    },
  },
};
