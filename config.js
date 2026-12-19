// Rasael business settings, shared by the home page and the order form.
// Prices in new Syrian lira (back from dollars 2026-12-19: 1250 / 1750 / 2000, wedding 1250 / 2000 / 3500). Change a price or the WhatsApp number here and it updates everywhere.
window.RASAEL = {
  whatsapp: '963983896568',        // orders arrive here: international format, no + or spaces
  instagram: 'rasael.studio',
  prices: {
    gift: [                        // love letter / proposal / birthday / Eid pages
      { id: 'popular', name: 'الأكثر طلباً', price: 1250, desc: 'الأسماء ورسالتك + موسيقى + صور + مفاجأة تفاعلية', best: true },
      { id: 'premium', name: 'مميز', price: 1750, desc: '+ نكتبلك الرسالة + كلمة سر + أولوية بالتسليم' },
    ],
    wrapped: [                     // «ملخّص حبّنا»: one complete package
      { id: 'wrapped', name: 'ملخّص حبّنا', price: 1750, desc: 'ستوري كاملة: السما ليلة ما التقيتو، صوركن، كويز، كرت خدش فيه وعد، موسيقى خاصة وكلمة سر… ونحنا منكتب كل شي', best: true },
    ],
    days: [                        // «٣٠ يوم حب»: one new message every midnight for 30 days
      { id: 'days', name: '٣٠ يوم حب', price: 2000, desc: 'كل يوم بنص الليل بتنفتحلها رسالة جديدة منك لمدة ٣٠ يوم، والباقي بيضل مقفول لبكرا… وباليوم ٣٠ رسالة حب كاملة مع عدّاد وزر ردّ. ونحنا منكتبلك الـ٣٠ رسالة', best: true },
    ],
    wedding: [
      { id: 'basic', name: 'أساسي', price: 1250, desc: 'الأسماء، الآية، التاريخ هجري وميلادي، الموقع' },
      { id: 'popular', name: 'الأكثر طلباً', price: 2000, desc: '+ تأكيد الحضور عبر واتساب + موسيقى + عدّاد', best: true },
      { id: 'premium', name: 'مميز', price: 3500, desc: '+ رابط باسم كل ضيف + ألوان حسب طلبك + ستوري مطابقة' },
    ],
  },
};
// Offers: none running. To run one, give a tier `was` (the old price) and set offerOn to true; the pages show the struck price.
window.RASAEL.offerOn = false;
if (!window.RASAEL.offerOn) Object.values(window.RASAEL.prices).forEach(ts => ts.forEach(p => { if (p.was) { p.price = p.was; delete p.was; } }));
window.RASAEL.fmt = n => new Intl.NumberFormat('ar-SY-u-nu-arab').format(n) + ' ل.س';
