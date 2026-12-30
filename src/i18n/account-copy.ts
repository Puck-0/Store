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
  filters: { all: string; success: string; paid: string; cancelled: string };
  showMore: string;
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
  receipt: { title: string; qty: string; item: string; subtotal: string; adjust: string; coupon: string; total: string; shipTo: string; paidStamp: string; shippedStamp: string; voidStamp: string; thanks: string; voidNote: string; tear: string; method: string; methodValue: string };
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
  settingsCard: { account: string; google: string; preferences: string; helpTitle: string };
  perks: {
    nav: string;
    title: string;
    intro: string;
    noStack: string;
    heroNote: string; // "Your level takes {p}% off at checkout, on its own. ..."
    heroNoteStart: string; // Rookie: nothing yet
    here: string;
    unlocked: string;
    orders: string; // "{n} orders"
    ordersOne: string;
    friendTitle: string;
    friendText: string; // "{p}% off their first order"
    copy: string;
    copied: string;
    shareMessage: string; // "{code}", "{p}", "{store}"
    progressTitle: string;
    progressText: string; // "{n} more friends for your next reward"
    progressTextOne: string;
    rewardsTitle: string;
    rewardsText: string; // "{p}% off, one use, only for you"
    rewardReady: string;
    rewardUsed: string;
    rewardUntil: string; // "Valid until {date}"
    noRewards: string; // "{n} friends who buy with your code earn your first reward"
    lockedTitle: string;
    lockedText: string;
  };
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
    filters: { all: "All", success: "Successful", paid: "Processing", cancelled: "Failed" },
    showMore: "Show more",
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
    receipt: { title: "Receipt", qty: "Qty", item: "Item", subtotal: "Subtotal", adjust: "Shipping & discounts", coupon: "Coupon", total: "Total", shipTo: "Ship to", paidStamp: "Paid", shippedStamp: "Shipped", voidStamp: "Void", thanks: "Thank you, see you on the track", voidNote: "No charge was kept for this order", tear: "Tear here", method: "Method", methodValue: "Card" },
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
    settingsCard: { account: "Account", google: "Signed in with Google", preferences: "Language", helpTitle: "Help & info" },
    perks: {
      nav: "Perks",
      title: "Level perks",
      intro: "Every order moves you up a level. Your discount applies by itself at checkout, with no code to type.",
      noStack: "It never adds up with a coupon: at checkout you get whichever is better.",
      heroNote: "Your level takes {p}% off at checkout, on its own. It does not add up with a coupon.",
      heroNoteStart: "Your first order starts your discount: every level after it takes more off.",
      here: "You are here",
      unlocked: "Unlocked",
      orders: "{n} orders",
      ordersOne: "1 order",
      friendTitle: "Your friend code",
      friendText: "Share it. A friend gets {p}% off their first order, and you earn rewards.",
      copy: "Copy code",
      copied: "Copied",
      shareMessage: "Use my code {code} for {p}% off your first pair at {store}.",
      progressTitle: "Friends who bought",
      progressText: "{n} more friends for your next reward",
      progressTextOne: "1 more friend for your next reward",
      rewardsTitle: "Your reward codes",
      rewardsText: "{p}% off, one use, only for you.",
      rewardReady: "Ready",
      rewardUsed: "Used",
      rewardUntil: "Valid until {date}",
      noRewards: "Your first reward unlocks after {n} friends buy with your code.",
      lockedTitle: "Champion unlocks your friend code",
      lockedText: "Reach Champion to get a personal code to share. Friends get a discount on their first order, and you earn reward codes.",
    },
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
    filters: { all: "Toutes", success: "Réussies", paid: "En cours", cancelled: "Échouées" },
    showMore: "Afficher plus",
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
    receipt: { title: "Reçu", qty: "Qté", item: "Article", subtotal: "Sous-total", adjust: "Livraison et remises", coupon: "Coupon", total: "Total", shipTo: "Livrer à", paidStamp: "Payé", shippedStamp: "Expédié", voidStamp: "Annulé", thanks: "Merci, à bientôt sur la piste", voidNote: "Aucun montant n'a été conservé pour cette commande", tear: "Détacher ici", method: "Moyen", methodValue: "Carte" },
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
    settingsCard: { account: "Compte", google: "Connecté avec Google", preferences: "Langue", helpTitle: "Aide et infos" },
    perks: {
      nav: "Avantages",
      title: "Avantages du niveau",
      intro: "Chaque commande vous fait monter d'un niveau. Votre remise s'applique toute seule au paiement, sans code à saisir.",
      noStack: "Elle ne s'ajoute jamais à un coupon : au paiement, vous avez la meilleure des deux.",
      heroNote: "Votre niveau retire {p} % au paiement, tout seul. Il ne s'ajoute pas à un coupon.",
      heroNoteStart: "Votre première commande lance votre remise : chaque niveau suivant retire davantage.",
      here: "Vous êtes ici",
      unlocked: "Débloqué",
      orders: "{n} commandes",
      ordersOne: "1 commande",
      friendTitle: "Votre code ami",
      friendText: "Partagez-le. Un ami obtient {p} % sur sa première commande, et vous gagnez des récompenses.",
      copy: "Copier le code",
      copied: "Copié",
      shareMessage: "Utilisez mon code {code} pour {p} % de remise sur votre première paire chez {store}.",
      progressTitle: "Amis qui ont acheté",
      progressText: "Encore {n} amis pour votre prochaine récompense",
      progressTextOne: "Encore 1 ami pour votre prochaine récompense",
      rewardsTitle: "Vos codes récompense",
      rewardsText: "{p} % de remise, un seul usage, rien que pour vous.",
      rewardReady: "Prêt",
      rewardUsed: "Utilisé",
      rewardUntil: "Valable jusqu'au {date}",
      noRewards: "Votre première récompense se débloque quand {n} amis achètent avec votre code.",
      lockedTitle: "Champion débloque votre code ami",
      lockedText: "Atteignez Champion pour recevoir un code personnel à partager. Vos amis ont une remise sur leur première commande, et vous gagnez des codes récompense.",
    },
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
    filters: { all: "الكل", success: "الناجحة", paid: "قيد التجهيز", cancelled: "الفاشلة" },
    showMore: "أظهر المزيد",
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
    receipt: { title: "قسيمة دفع", qty: "الكمية", item: "المنتج", subtotal: "المجموع الفرعي", adjust: "الشحن والخصومات", coupon: "الكوبون", total: "الإجمالي", shipTo: "الشحن إلى", paidStamp: "مدفوع", shippedStamp: "تم الشحن", voidStamp: "ملغي", thanks: "شكراً لك، نراك في المضمار", voidNote: "لم يُحتسب أي مبلغ على هذا الطلب", tear: "قصّ من هنا", method: "الطريقة", methodValue: "بطاقة" },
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
    settingsCard: { account: "الحساب", google: "تم الدخول بحساب غوغل", preferences: "اللغة", helpTitle: "مساعدة ومعلومات" },
    perks: {
      nav: "المزايا",
      title: "مزايا المستوى",
      intro: "كل طلب يرفعك مستوى. ينطبق خصمك تلقائياً عند الدفع دون كتابة أي رمز.",
      noStack: "لا يجتمع مع الكوبون أبداً: عند الدفع تحصل على الأفضل منهما.",
      heroNote: "مستواك يخصم {p}% عند الدفع تلقائياً. ولا يجتمع مع الكوبون.",
      heroNoteStart: "طلبك الأول يبدأ خصمك: وكل مستوى بعده يخصم أكثر.",
      here: "أنت هنا",
      unlocked: "مفتوح",
      orders: "{n} طلبات",
      ordersOne: "طلب واحد",
      friendTitle: "رمز الصديق الخاص بك",
      friendText: "شاركه. يحصل صديقك على {p}% من أول طلب، وتربح أنت مكافآت.",
      copy: "نسخ الرمز",
      copied: "تم النسخ",
      shareMessage: "استخدم رمزي {code} لتحصل على {p}% على أول حذاء لك من {store}.",
      progressTitle: "الأصدقاء الذين اشتروا",
      progressText: "باقٍ {n} أصدقاء لمكافأتك التالية",
      progressTextOne: "باقٍ صديق واحد لمكافأتك التالية",
      rewardsTitle: "رموز مكافآتك",
      rewardsText: "{p}% خصم، لاستعمال واحد، لك وحدك.",
      rewardReady: "جاهز",
      rewardUsed: "مستخدم",
      rewardUntil: "صالح حتى {date}",
      noRewards: "تُفتح مكافأتك الأولى بعد أن يشتري {n} أصدقاء برمزك.",
      lockedTitle: "مستوى بطل يفتح رمز صديقك",
      lockedText: "ابلغ مستوى بطل لتحصل على رمز شخصي تشاركه. يحصل أصدقاؤك على خصم في أول طلب، وتربح أنت رموز مكافآت.",
    },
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
