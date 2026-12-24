/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { X, Package, DollarSign, Layers } from "lucide-react";

const InventoryModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({
    title: "",
    totalStock: 0,
    available: 0,
    unitCost: 0,
    status: "متوفر",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        totalStock: initialData.totalStock || 0,
        available: initialData.available || 0,
        unitCost: initialData.unitCost || 0,
        status:
          (initialData.available || 0) === 0
            ? "نفذ"
            : (initialData.available || 0) <= 5
              ? "منخفض المخزون"
              : "متوفر",
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...initialData,
      ...formData,
      totalStock: Number(formData.totalStock),
      available: Number(formData.available),
      unitCost: Number(formData.unitCost),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-black text-slate-900">
              تعديل مخزون المنتج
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
              اسم المنتج
            </label>
            <input
              type="text"
              readOnly
              value={formData.title}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-xs font-bold text-slate-500 cursor-not-allowed"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                المتوفر حالياً
              </label>
              <div className="relative">
                <Layers className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.available}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      available: e.target.value,
                    }))
                  }
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                تكلفة الوحدة (ج.م)
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.unitCost}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      unitCost: e.target.value,
                    }))
                  }
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                حالة المخزون
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, status: e.target.value }))
                }
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-500"
              >
                <option value="متوفر">متوفر</option>
                <option value="منخفض المخزون">منخفض المخزون</option>
                <option value="نفذ">نفذ</option>
              </select>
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
              حفظ التغييرات
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InventoryModal;
