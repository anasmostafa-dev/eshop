/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { X, Ticket, BadgePercent, Calendar } from "lucide-react";

const CouponModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({
    name: "",
    discount: "",
    expire: "",
  });

  useEffect(() => {
    if (initialData) {
      // Format date string to YYYY-MM-DD for input type="date"
      const formattedExpire = initialData.expire
        ? new Date(initialData.expire).toISOString().split("T")[0]
        : "";

      setFormData({
        name: initialData.name || "",
        discount: initialData.discount || "",
        expire: formattedExpire,
      });
    } else {
      setFormData({
        name: "",
        discount: "",
        expire: "",
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      discount: Number(formData.discount),
      name: formData.name.trim().toUpperCase(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-black text-slate-900">
              {initialData ? "تعديل الكوبون" : "إضافة كوبون خصم جديد"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              كود الكوبون (Coupon Code)
            </label>
            <div className="relative">
              <Ticket className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="مثال: BLACK_FRIDAY, SUMMER20"
                className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 uppercase placeholder:normal-case placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              نسبة الخصم (%)
            </label>
            <div className="relative">
              <BadgePercent className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="number"
                required
                min="1"
                max="100"
                value={formData.discount}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, discount: e.target.value }))
                }
                placeholder="مثال: 30"
                className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              تاريخ الإنتهاء
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input
                type="date"
                required
                value={formData.expire}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, expire: e.target.value }))
                }
                className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors"
            >
              {initialData ? "حفظ التعديلات" : "إضافة الكوبون"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CouponModal;
