// ترجمة حالات الطلب وألوانها
export const OrderStatusMap = {
  pending: {
    label: "قيد الانتظار",
    color: "bg-amber-50 text-amber-700 border-amber-200",
  },
  processing: {
    label: "قيد التجهيز",
    color: "bg-blue-50 text-blue-700 border-blue-200",
  },
  shipped: {
    label: "تم الشحن",
    color: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  delivered: {
    label: "تم التسليم",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  cancelled: {
    label: "ملغي",
    color: "bg-rose-50 text-rose-700 border-rose-200",
  },
};

// ترجمة وسائل الدفع
export const PaymentMethodMap = {
  cash: { label: "كاش عند الاستلام", badge: "bg-slate-100 text-slate-700" },
  card: {
    label: "بطاقة ائتمان / فيزا",
    badge: "bg-purple-50 text-purple-700 border-purple-200",
  },
};

// تنسيق التاريخ والوقت العربي
export const formatDate = (dateString) => {
  if (!dateString) return "---";
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("ar-EG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

// تنسيق المبالغ المالية
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 2,
  }).format(amount || 0);
};
