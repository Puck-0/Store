export const adminUi = {
  ar: { basics: "الأساسيات", pricing: "السعر", story: "الوصف", visibility: "الظهور", preview: "معاينة البطاقة", search: "ابحث بالاسم أو الفئة", lowOnly: "مخزون قليل", today: "ماذا يحتاج منك الآن؟", calm: "كل شيء تحت السيطرة", waiting: "بانتظار الدفع", ship: "جاهزة للشحن", sent: "تم شحنها", addProduct: "إضافة منتج", addHint: "صور وألوان ومقاسات", stockHint: "عدّل الكميات", couponHint: "أنشئ خصماً", eventHint: "أعلن عن إصدار", jump: "انتقال سريع", jumpHint: "اكتب اسم الصفحة…", days: "مبيعات 14 يوماً", total: "إجمالي 14 يوماً", avg: "المعدل اليومي", week: "آخر 7 أيام", vsPrev: "عن الأسبوع السابق", noPrev: "لا مقارنة بعد", best: "الأكثر مبيعاً", pairs: "زوج", noBest: "ستظهر هنا الأحذية الأكثر مبيعاً بعد أول طلب مدفوع." },
  en: { basics: "Basics", pricing: "Price", story: "Description", visibility: "Visibility", preview: "Tag preview", search: "Search name or category", lowOnly: "Low stock", today: "What needs you now?", calm: "All caught up", waiting: "Awaiting payment", ship: "Ready to ship", sent: "Shipped", addProduct: "Add product", addHint: "Photos, colors, sizes", stockHint: "Update quantities", couponHint: "Create a discount", eventHint: "Announce a drop", jump: "Quick jump", jumpHint: "Type a page name…", days: "Sales, last 14 days", total: "14-day total", avg: "Daily average", week: "Last 7 days", vsPrev: "vs previous week", noPrev: "No comparison yet", best: "Best sellers", pairs: "pairs", noBest: "Your best-selling shoes will show up here after the first paid order." },
  fr: { basics: "L’essentiel", pricing: "Prix", story: "Description", visibility: "Visibilité", preview: "Aperçu de l’étiquette", search: "Nom ou catégorie", lowOnly: "Stock faible", today: "Qu’est-ce qui vous attend ?", calm: "Tout est à jour", waiting: "En attente de paiement", ship: "À expédier", sent: "Expédiées", addProduct: "Ajouter un produit", addHint: "Photos, couleurs, pointures", stockHint: "Mettre à jour le stock", couponHint: "Créer une remise", eventHint: "Annoncer une sortie", jump: "Accès rapide", jumpHint: "Nom de la page…", days: "Ventes sur 14 jours", total: "Total 14 jours", avg: "Moyenne par jour", week: "7 derniers jours", vsPrev: "vs semaine précédente", noPrev: "Pas encore de comparaison", best: "Meilleures ventes", pairs: "paires", noBest: "Vos meilleures ventes apparaîtront ici après la première commande payée." },
};

export const invUi = {
  ar: { search: "ابحث باسم المنتج أو اللون", all: "الكل", low: "مخزون قليل", out: "نافد", units: "قطعة في المخزون", health: "حالة المقاسات", ok: "متوفر", none: "لا توجد نتائج. غيّر البحث أو الفلتر." },
  en: { search: "Search product or color", all: "All", low: "Low stock", out: "Sold out", units: "units in stock", health: "Size status", ok: "In stock", none: "No matches. Change the search or filter." },
  fr: { search: "Produit ou couleur", all: "Tout", low: "Stock faible", out: "Épuisé", units: "unités en stock", health: "État des pointures", ok: "En stock", none: "Aucun résultat. Modifiez la recherche ou le filtre." },
};

export const ordUi = {
  ar: { revenue: "إجمالي المدفوع", pieces: "القطع", none: "لا توجد طلبات تطابق البحث.", code: "كود الخصم", copy: "نسخ بيانات الشحن", copied: "تم النسخ ✓" },
  en: { revenue: "Total paid", pieces: "Items", none: "No orders match.", code: "Discount code", copy: "Copy shipping details", copied: "Copied ✓" },
  fr: { revenue: "Total payé", pieces: "Articles", none: "Aucune commande ne correspond.", code: "Code de remise", copy: "Copier l’adresse d’expédition", copied: "Copié ✓" },
};

export const setUi = {
  ar: { identity: "هوية المتجر", shipping: "الشحن", sizes: "المقاسات" },
  en: { identity: "Store identity", shipping: "Shipping", sizes: "Sizes" },
  fr: { identity: "Identité", shipping: "Livraison", sizes: "Pointures" },
};

export const themeUi = {
  ar: { title: "ألوان الموقع", labels: { accent: "الأزرار", highlight: "التمييز", dark: "الداكن", light: "الخلفية", signal: "البرتقالي (الهيرو والتخفيضات)" }, presets: ["الأصلي", "زمردي", "أحمر رياضي", "بنفسجي", "رملي"], low: "الألوان غير مقروءة: اجعل الداكن أغمق، والخلفية والتمييز والبرتقالي أفتح.", failed: "تعذّر الحفظ. تأكد من تشغيل supabase/phase14.sql." },
  en: { title: "Store colors", labels: { accent: "Buttons", highlight: "Highlight", dark: "Dark", light: "Background", signal: "Signal (hero & sales)" }, presets: ["Original", "Emerald", "Sport red", "Violet", "Sand"], low: "Hard to read: use a darker dark, and a lighter background, highlight and signal.", failed: "Could not save. Check that supabase/phase14.sql has run." },
  fr: { title: "Couleurs", labels: { accent: "Boutons", highlight: "Accent", dark: "Foncé", light: "Fond", signal: "Signal (hero & promos)" }, presets: ["Original", "Émeraude", "Rouge sport", "Violet", "Sable"], low: "Peu lisible : foncez le foncé, éclaircissez le fond, l’accent et le signal.", failed: "Échec. Vérifiez que supabase/phase14.sql a été exécuté." },
};
