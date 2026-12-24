// تنسيق العملة
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

// تحديد حالة المخزون
export const getStockStatus = (quantity) => {
  if (quantity <= 0) {
    return { label: "نفذت الكمية", color: "bg-rose-50 text-rose-700 border-rose-200" };
  }
  if (quantity <= 5) {
    return { label: "مخزون حرِج", color: "bg-amber-50 text-amber-700 border-amber-200" };
  }
  return { label: "متاح بالمخزون", color: "bg-emerald-50 text-emerald-700 border-emerald-200" };
};