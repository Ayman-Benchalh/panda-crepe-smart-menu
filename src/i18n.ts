import type { Locale } from './catalog';

const fr = {
  reset:'Réinitialiser les filtres', categories:'Catégories', back:'Retour au panier',
  menu:'La carte', cart:'Panier', language:'Langue', hero:'Une pause qui fait fondre.', heroAccent:'Panda Crêpe',
  intro:'Crêpes sucrées, brunch et boissons. Trouvez votre prochaine pause gourmande.', seeMenu:'Voir la carte',
  section:'La carte Panda Crêpe', all:'Tout', search:'Rechercher dans la carte', placeholder:'Rechercher…',
  noMenu:'La carte est en préparation', noMenuInfo:'Les produits et leurs prix apparaîtront après validation.',
  noResults:'Aucun produit trouvé', offline:'Hors ligne. Confirmez les prix et la disponibilité auprès du personnel.',
  image:'Illustration d’une crêpe au chocolat et aux fraises', illustration:'Illustration culinaire',
  close:'Fermer', variant:'Format', extras:'Suppléments', quantity:'Quantité', add:'Ajouter au panier',
  pending:'Prix en attente de validation', unavailable:'Indisponible', details:'Voir le produit', from:'Dès',
  empty:'Votre panier est vide', total:'Total', clear:'Vider le panier', remove:'Retirer',
  present:'Présenter en magasin', order:'Votre récapitulatif', showStaff:'À présenter au serveur — commande non envoyée.',
  less:'Diminuer la quantité', more:'Augmenter la quantité', added:'Produit ajouté au panier',
  skip:'Aller à la carte', update:'Actualiser le menu', privacy:'Panier enregistré sur cet appareil.',
  review:'Carte provisoire. Les références en attente ne peuvent pas être ajoutées au panier.',
  clearPrompt:'Retirer tous les articles et effacer la note ?', cancel:'Annuler',
  note:'Note pour le serveur (facultative)',
  catalogError:'La carte est temporairement indisponible.', browse:'Continuer vers la carte',
};
type Copy = Record<keyof typeof fr, string>;
const en: Copy = {
  reset:'Reset filters', categories:'Categories', back:'Back to cart',
  menu:'Menu', cart:'Cart', language:'Language', hero:'Take a sweet break.', heroAccent:'Panda Crêpe',
  intro:'Browse sweet crêpes, brunch and drinks for your next break.', seeMenu:'View menu',
  section:'The Panda Crêpe menu', all:'All', search:'Search the menu', placeholder:'Search…',
  noMenu:'The menu is being prepared', noMenuInfo:'Products and prices will appear after verification.',
  noResults:'No products found', offline:'You’re offline. Confirm prices and availability with staff.',
  image:'Illustration of a chocolate and strawberry crepe', illustration:'Food illustration',
  close:'Close', variant:'Size', extras:'Extras', quantity:'Quantity', add:'Add to cart',
  pending:'Price awaiting verification', unavailable:'Unavailable', details:'View product', from:'From',
  empty:'Your cart is empty', total:'Total', clear:'Clear cart', remove:'Remove',
  present:'Show in store', order:'Your order summary', showStaff:'Show this to your server — order not sent.',
  less:'Decrease quantity', more:'Increase quantity', added:'Product added to your cart',
  skip:'Skip to the menu', update:'Refresh the menu', privacy:'Cart saved on this device.',
  review:'Provisional menu. Items awaiting verification cannot be added to the cart.',
  clearPrompt:'Remove all items and clear the note?', cancel:'Cancel',
  note:'Note for your server (optional)',
  catalogError:'The menu is temporarily unavailable.', browse:'Continue to the menu',
};
const ar: Copy = {
  reset:'إعادة ضبط الفلاتر', categories:'الفئات', back:'العودة إلى السلة',
  menu:'القائمة', cart:'السلة', language:'اللغة', hero:'استمتع باستراحة حلوة.', heroAccent:'باندا كريب',
  intro:'اكتشف تشكيلة الكريب الحلو والبرانش والمشروبات.', seeMenu:'عرض القائمة',
  section:'قائمة باندا كريب', all:'الكل', search:'البحث في القائمة', placeholder:'بحث…',
  noMenu:'القائمة قيد الإعداد', noMenuInfo:'ستظهر المنتجات والأسعار بعد التحقق منها.',
  noResults:'لم يتم العثور على منتجات', offline:'أنت غير متصل بالإنترنت. يرجى تأكيد الأسعار والتوفر مع الموظفين.',
  image:'صورة توضيحية لكريب بالشوكولاتة والفراولة', illustration:'صورة توضيحية للطعام',
  close:'إغلاق', variant:'الحجم', extras:'الإضافات', quantity:'الكمية', add:'إضافة إلى السلة',
  pending:'السعر قيد المراجعة', unavailable:'غير متاح', details:'عرض المنتج', from:'ابتداءً من',
  empty:'سلتك فارغة', total:'المجموع', clear:'إفراغ السلة', remove:'إزالة',
  present:'العرض في المحل', order:'ملخص طلبك', showStaff:'اعرض هذا الملخص على النادل — لم يُرسل الطلب.',
  less:'تقليل الكمية', more:'زيادة الكمية', added:'تمت إضافة المنتج إلى سلتك',
  skip:'الانتقال إلى القائمة', update:'تحديث القائمة', privacy:'تُحفظ السلة على هذا الجهاز.',
  review:'القائمة مؤقتة. لا يمكن إضافة الأصناف قيد المراجعة إلى السلة.',
  clearPrompt:'هل تريد إزالة جميع الأصناف ومسح الملاحظة؟', cancel:'إلغاء',
  note:'ملاحظة للنادل (اختياري)',
  catalogError:'القائمة غير متاحة مؤقتًا.', browse:'المتابعة إلى القائمة',
};
export const copy: Record<Locale, Copy> = { fr, en, ar };

export function readStorage(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

export function writeStorage(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* storage is optional */ }
}
