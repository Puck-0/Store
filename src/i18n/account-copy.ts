// Words for the designed My account page in en / fr / ar. {n}, {tier}, {size} and {cm} are filled in by the page.
import type { Locale } from "@/config/store";

export type AccountCopy = {
  eyebrow: string;
  since: string;
  levelLabel: string;
  tiers: [string, string, string, string];
  toNext: string; // "{n} more orders to reach {tier}"
  toNextOne: string; // "1 more order to reach {tier}"
  topLevel: string;
  levelNote: string;
  stats: { orders: string; items: string; spent: string; favorites: string };
  nav: { orders: string; size: string; favorites: string; settings: string };
  ordersTitle: string;
  filters: { all: string; paid: string; shipped: string; cancelled: string };
  noMatch: string;
  emptyTitle: string;
  emptyText: string;
  startShopping: string;
  track: { placed: string; paid: string; shipped: string; arrived: string };
  cancelledNote: string;
  eta: string; // "Estimated arrival {from} – {to}"
  showDetails: string;
  hideDetails: string;
  itemsLabel: string;
  buyAgain: string;
  sizeTitle: string;
  sizeText: string;
  sizeFoot: string; // "Foot length about {cm} cm"
  sizeSaved: string;
  sizeClear: string;
  sizeShop: string; // "Shop size {size}"
  sizeGuide: string;
  favoritesText: string;
  settingsTitle: string;
  language: string;
  help: string;
  helpLinks: { shipping: string; sizeGuide: string; faq: string; contact: string };
  signOut: string;
  months: string[];
  guest: { title: string; text: string; perks: { h: string; p: string }[] };
};

export const accountCopy: Record<Locale, AccountCopy> = {
  en: {
    eyebrow: "Member area",
    since: "Member since",
    levelLabel: "Your level",
    tiers: ["Rookie", "Runner", "Sprinter", "Champion"],
    toNext: "{n} more orders to reach {tier}",
    toNextOne: "1 more order to reach {tier}",
    topLevel: "Top level reached",
    levelNote: "A playful badge that grows with every order. It is for fun only and carries no discounts.",
    stats: { orders: "Orders", items: "Pairs & items", spent: "Total spent", favorites: "Favorites" },
    nav: { orders: "Orders", size: "My size", favorites: "Favorites", settings: "Settings" },
    ordersTitle: "My orders",
    filters: { all: "All", paid: "Paid", shipped: "Shipped", cancelled: "Cancelled" },
    noMatch: "No orders in this view.",
    emptyTitle: "Your first pair is waiting",
    emptyText: "Orders show up here with live tracking, from the moment you pay until it reaches your door.",
    startShopping: "Start shopping",
    track: { placed: "Placed", paid: "Paid", shipped: "Shipped", arrived: "Arrives" },
    cancelledNote: "This order was cancelled.",
    eta: "Estimated arrival {from} – {to}",
    showDetails: "Show details",
    hideDetails: "Hide details",
    itemsLabel: "Items",
    buyAgain: "Buy again",
    sizeTitle: "My size",
    sizeText: "Pick your EU size and we keep it on this device, so you can shop only what fits.",
    sizeFoot: "Foot length about {cm} cm",
    sizeSaved: "Saved on this device",
    sizeClear: "Clear",
    sizeShop: "Shop size {size}",
    sizeGuide: "Not sure? Size guide",
    favoritesText: "Shoes you saved for later.",
    settingsTitle: "Settings",
    language: "Language",
    help: "Need a hand?",
    helpLinks: { shipping: "Shipping & returns", sizeGuide: "Size guide", faq: "FAQ", contact: "Contact" },
    signOut: "Sign out",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    guest: {
      title: "Your corner of the store",
      text: "Sign in with Google to keep everything in one place. It takes one tap.",
      perks: [
        { h: "Track orders", p: "Follow every pair from payment to your door." },
        { h: "Save favorites", p: "Keep the shoes you love and come back to them." },
        { h: "Remember your size", p: "Shop only what fits, on every visit." },
        { h: "Cart that follows you", p: "Start on your phone and finish on your laptop." },
      ],
    },
  },
  fr: {
    eyebrow: "Espace membre",
    since: "Membre depuis",
    levelLabel: "Votre niveau",
    tiers: ["Débutant", "Coureur", "Sprinteur", "Champion"],
    toNext: "Encore {n} commandes pour atteindre {tier}",
    toNextOne: "Encore 1 commande pour atteindre {tier}",
    topLevel: "Niveau maximal atteint",
    levelNote: "Un badge ludique qui grandit à chaque commande. Il est là pour le plaisir et ne donne aucune remise.",
    stats: { orders: "Commandes", items: "Paires et articles", spent: "Total dépensé", favorites: "Favoris" },
    nav: { orders: "Commandes", size: "Ma pointure", favorites: "Favoris", settings: "Réglages" },
    ordersTitle: "Mes commandes",
    filters: { all: "Toutes", paid: "Payées", shipped: "Expédiées", cancelled: "Annulées" },
    noMatch: "Aucune commande dans cette vue.",
    emptyTitle: "Votre première paire vous attend",
    emptyText: "Vos commandes apparaissent ici avec leur suivi, du paiement jusqu'à votre porte.",
    startShopping: "Commencer mes achats",
    track: { placed: "Passée", paid: "Payée", shipped: "Expédiée", arrived: "Arrivée" },
    cancelledNote: "Cette commande a été annulée.",
    eta: "Arrivée estimée du {from} au {to}",
    showDetails: "Voir le détail",
    hideDetails: "Masquer le détail",
    itemsLabel: "Articles",
    buyAgain: "Racheter",
    sizeTitle: "Ma pointure",
    sizeText: "Choisissez votre pointure EU, nous la gardons sur cet appareil pour n'afficher que ce qui vous va.",
    sizeFoot: "Longueur du pied environ {cm} cm",
    sizeSaved: "Enregistrée sur cet appareil",
    sizeClear: "Effacer",
    sizeShop: "Voir la pointure {size}",
    sizeGuide: "Un doute ? Guide des tailles",
    favoritesText: "Les paires gardées pour plus tard.",
    settingsTitle: "Réglages",
    language: "Langue",
    help: "Besoin d'aide ?",
    helpLinks: { shipping: "Livraison et retours", sizeGuide: "Guide des tailles", faq: "FAQ", contact: "Contact" },
    signOut: "Se déconnecter",
    months: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
    guest: {
      title: "Votre coin de la boutique",
      text: "Connectez-vous avec Google pour tout retrouver au même endroit. Un seul clic suffit.",
      perks: [
        { h: "Suivre les commandes", p: "Chaque paire, du paiement jusqu'à votre porte." },
        { h: "Garder vos favoris", p: "Retrouvez les modèles que vous aimez." },
        { h: "Retenir votre pointure", p: "Ne voir que ce qui vous va, à chaque visite." },
        { h: "Un panier qui vous suit", p: "Commencez sur mobile, terminez sur ordinateur." },
      ],
    },
  },
  ar: {
    eyebrow: "منطقة الأعضاء",
    since: "عضو منذ",
    levelLabel: "مستواك",
    tiers: ["مبتدئ", "عدّاء", "سبّاق", "بطل"],
    toNext: "باقٍ {n} طلبات للوصول إلى {tier}",
    toNextOne: "باقٍ طلب واحد للوصول إلى {tier}",
    topLevel: "وصلت إلى أعلى مستوى",
    levelNote: "شارة للمتعة تكبر مع كل طلب. لا تمنح أي خصومات.",
    stats: { orders: "الطلبات", items: "الأحذية والقطع", spent: "إجمالي الإنفاق", favorites: "المفضلة" },
    nav: { orders: "الطلبات", size: "مقاسي", favorites: "المفضلة", settings: "الإعدادات" },
    ordersTitle: "طلباتي",
    filters: { all: "الكل", paid: "مدفوعة", shipped: "تم شحنها", cancelled: "ملغاة" },
    noMatch: "لا توجد طلبات في هذا العرض.",
    emptyTitle: "حذاؤك الأول بانتظارك",
    emptyText: "تظهر طلباتك هنا مع تتبّع مباشر، من لحظة الدفع حتى تصل إلى بابك.",
    startShopping: "ابدأ التسوق",
    track: { placed: "تم الطلب", paid: "تم الدفع", shipped: "تم الشحن", arrived: "الوصول" },
    cancelledNote: "تم إلغاء هذا الطلب.",
    eta: "الوصول المتوقع من {from} إلى {to}",
    showDetails: "عرض التفاصيل",
    hideDetails: "إخفاء التفاصيل",
    itemsLabel: "المنتجات",
    buyAgain: "اشترِ مجدداً",
    sizeTitle: "مقاسي",
    sizeText: "اختر مقاسك الأوروبي ونحفظه على هذا الجهاز، لتتسوق ما يناسبك فقط.",
    sizeFoot: "طول القدم نحو {cm} سم",
    sizeSaved: "محفوظ على هذا الجهاز",
    sizeClear: "مسح",
    sizeShop: "تسوّق مقاس {size}",
    sizeGuide: "لست متأكداً؟ دليل المقاسات",
    favoritesText: "الأحذية التي حفظتها لوقت لاحق.",
    settingsTitle: "الإعدادات",
    language: "اللغة",
    help: "تحتاج مساعدة؟",
    helpLinks: { shipping: "الشحن والإرجاع", sizeGuide: "دليل المقاسات", faq: "الأسئلة الشائعة", contact: "تواصل معنا" },
    signOut: "تسجيل الخروج",
    months: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
    guest: {
      title: "ركنك الخاص في المتجر",
      text: "سجّل الدخول بحساب غوغل لتجد كل شيء في مكان واحد. نقرة واحدة تكفي.",
      perks: [
        { h: "تتبّع الطلبات", p: "تابع كل حذاء من الدفع حتى باب بيتك." },
        { h: "احفظ مفضلتك", p: "احتفظ بالأحذية التي تعجبك وارجع إليها." },
        { h: "نتذكر مقاسك", p: "تسوّق ما يناسبك فقط في كل زيارة." },
        { h: "سلة ترافقك", p: "ابدأ من هاتفك وأكمل من حاسوبك." },
      ],
    },
  },
};
