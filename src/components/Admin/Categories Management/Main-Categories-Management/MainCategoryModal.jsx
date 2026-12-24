import { X, Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import CreateCategoryHook from "@/components/Custom-Hook/Category/CreateCategoryHook";

const MainCategoryModal = ({
  isOpen,
  onClose,
  initialData,
  currentPage = 1,
  searchQuery = "",
}) => {
  const [
    isSubmitting,
    imagePreview,
    formData,
    handleImageChange,
    handleSubmit,
    handleNameChange,
  ] = CreateCategoryHook({
    initialData,
    isOpen,
    onClose,
    searchQuery,
    currentPage,
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-base font-black text-slate-900">
            {initialData ? "تعديل تصنيف رئيسي" : "إضافة تصنيف رئيسي جديد"}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-2">
              صورة التصنيف
            </label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0 relative">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-slate-300" />
                )}
              </div>
              <label className="flex-1 cursor-pointer bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl p-3 flex flex-col items-center justify-center gap-1 transition-colors">
                <Upload className="w-5 h-5 text-slate-500" />
                <span className="text-xs font-bold text-slate-600">
                  اختر صورة من جهازك
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              اسم التصنيف
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={handleNameChange}
              placeholder="مثال: إلكترونيات"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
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
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors flex items-center gap-2 disabled:opacity-50"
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

export default MainCategoryModal;
