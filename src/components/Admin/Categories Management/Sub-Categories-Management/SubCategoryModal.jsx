import { X, Loader2 } from "lucide-react";

import SubCategoryModalHook from "@/components/Custom-Hook/SubCategory/SubCategoryModalHook";

const SubCategoryModal = ({
  isOpen,
  onClose,
  initialData,
  mainCategories = [],
  page,
  searchQuery,
}) => {
  const [
    isSubmitting,
    handleNameChange,
    handleMainCategoryChange,
    handleSubmit,
    data,
  ] = SubCategoryModalHook({
    isOpen,
    page,
    searchQuery,
    initialData,
    mainCategories,
    onClose,
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-base font-black text-slate-900">
            {initialData ? "تعديل تصنيف فرعي" : "إضافة تصنيف فرعي جديد"}
          </h3>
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
              اسم التصنيف الفرعي
            </label>
            <input
              type="text"
              required
              value={data.name}
              onChange={handleNameChange}
              placeholder="مثال: هواتف ذكية"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              التصنيف الرئيسي الأب
            </label>
            <select
              required
              value={data.category}
              onChange={handleMainCategoryChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-500 bg-white transition-colors"
            >
              <option value="">اختر التصنيف الرئيسي...</option>
              {mainCategories.map((mainCat) => (
                <option key={mainCat._id} value={mainCat._id}>
                  {mainCat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {initialData ? "حفظ التعديلات" : "إضافة التصنيف"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubCategoryModal;
