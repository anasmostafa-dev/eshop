import ProductModalHook from "@/components/Custom-Hook/Product/ProductModalHook";
import { X, Save, Upload, Trash2, Plus, Loader2 } from "lucide-react";

const ProductModal = ({ isOpen, onClose, initialData = null }) => {
  const [
    isSubmitting,
    showColorPicker,
    setShowColorPicker,
    categoriesData,
    subcategoriesList,
    brandsData,
    handleToggleColor,
    getColorName,
    handleInputChange,
    handleSubcategoryToggle,
    handleRemoveColor,
    handleImageChange,
    handleRemoveImage,
    handleSubmit,
    formData,
    colors,
    AVAILABLE_COLORS,
    images,
  ] = ProductModalHook({ initialData, isOpen, onClose });

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50">
          <h2 className="text-sm font-black text-slate-900">
            {initialData ? "تعديل بيانات المنتج" : "إضافة منتج جديد للكتالوج"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="p-1 hover:bg-slate-200 rounded-lg text-slate-500 transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-5 space-y-4 text-xs font-bold text-slate-700"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {/* Title */}
            <div className="sm:col-span-3">
              <label className="mb-1 block text-slate-500">اسم المنتج *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500 focus:bg-white transition-all"
                placeholder="مثال: iPhone 15 Pro Max"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-1 block text-slate-500">
                التصنيف الرئيسي *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500 focus:bg-white"
              >
                <option value="">اختر التصنيف</option>
                {categoriesData?.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* SubCategory Multi-Select */}
            <div>
              <label className="mb-1 block text-slate-500">
                التصنيف الفرعي (يمكن اختيار أكثر من تصنيف)
              </label>

              {!formData.category ? (
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-400 text-center text-xs font-normal">
                  اختر التصنيف الرئيسي أولاً
                </div>
              ) : subcategoriesList.length === 0 ? (
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-400 text-center text-xs font-normal">
                  لا توجد تصنيفات فرعية مرتبطة بهذا التصنيف
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5 p-2 bg-slate-50 border border-slate-200 rounded-xl min-h-10.5 max-h-36 overflow-y-auto">
                  {subcategoriesList.map((sub) => {
                    const isSelected = formData.subcategory.includes(sub._id);
                    return (
                      <button
                        key={sub._id}
                        type="button"
                        onClick={() => handleSubcategoryToggle(sub._id)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? "bg-emerald-600 text-white border border-emerald-600 shadow-xs"
                            : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                        }`}
                      >
                        <span>{sub.name}</span>
                        {isSelected && <X className="w-3 h-3" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Brand */}
            <div>
              <label className="mb-1 block text-slate-500">البراند</label>
              <select
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500 focus:bg-white"
              >
                <option value="">اختر البراند</option>
                {brandsData?.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="mb-1 block text-slate-500">
                السعر الأصلي (EGP) *
              </label>
              <input
                type="number"
                name="price"
                min="0"
                value={formData.price}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            {/* Price After Discount */}
            <div>
              <label className="mb-1 block text-slate-500">
                السعر بعد الخصم
              </label>
              <input
                type="number"
                name="priceAfterDiscount"
                min="0"
                value={formData.priceAfterDiscount}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="mb-1 block text-slate-500">
                الكمية بالمخزون *
              </label>
              <input
                type="number"
                name="quantity"
                min="0"
                value={formData.quantity}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            {/* Colors Selector */}
            <div className="sm:col-span-1 space-y-1.5">
              <label className="block text-slate-500">
                الألوان المتاحة للمنتج
              </label>
              <div className="flex flex-wrap items-center gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-xl min-h-13">
                {/* الألوان المختارة حالياً */}
                {colors.map((color, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg shadow-xs"
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-slate-300 shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-[11px] font-bold text-slate-700">
                      {getColorName(color)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveColor(color)}
                      className="text-slate-400 hover:text-rose-600 p-0.5 rounded-md transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {/* زر فتح بليتة الألوان */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowColorPicker((prev) => !prev)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 border border-dashed border-slate-300 rounded-lg text-slate-600 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5 text-slate-500" />
                    <span className="text-[11px] font-bold">إضافة لون</span>
                  </button>

                  {/* Popover / لوحة الألوان */}
                  {showColorPicker && (
                    <>
                      {/* Overlay شفافة لإغلاق القائمة عند النقر خارجها */}
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setShowColorPicker(false)}
                      />

                      <div className="absolute right-0 top-full mt-2 z-20 w-64 p-3 bg-white border border-slate-200 rounded-2xl shadow-xl animate-in fade-in zoom-in-95 duration-100">
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                          <span className="text-[11px] font-extrabold text-slate-600">
                            اختر الألوان المتاحة
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowColorPicker(false)}
                            className="text-slate-400 hover:text-slate-600"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* شبكة الألوان */}
                        <div className="grid grid-cols-4 gap-1.5 max-h-48 overflow-y-auto p-0.5">
                          {AVAILABLE_COLORS.map((item) => {
                            const isSelected = colors.includes(item.value);
                            const isLightColor = [
                              "#FFFFFF",
                              "#F5F5DC",
                              "#EAB308",
                            ].includes(item.value);

                            return (
                              <button
                                key={item.value}
                                type="button"
                                onClick={() => handleToggleColor(item.value)}
                                className={`flex flex-col items-center gap-1 p-1.5 rounded-xl border text-center transition-all ${
                                  isSelected
                                    ? "border-emerald-500 bg-emerald-50/60 ring-1 ring-emerald-500"
                                    : "border-slate-100 hover:border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                <span
                                  className="w-5 h-5 rounded-full border border-slate-300/80 shadow-xs flex items-center justify-center shrink-0"
                                  style={{ backgroundColor: item.value }}
                                >
                                  {isSelected && (
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full ${
                                        isLightColor
                                          ? "bg-slate-900"
                                          : "bg-white"
                                      }`}
                                    />
                                  )}
                                </span>
                                <span className="text-[10px] font-bold text-slate-600 truncate w-full">
                                  {item.name}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Local Image Upload Section */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-slate-500">
                صور المنتج (أول صورة ستكون الغلاف تلقائياً - حتى 6 صور)
              </label>

              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-emerald-500 bg-slate-50/50 hover:bg-emerald-50/30 rounded-2xl p-4 cursor-pointer transition-all text-center">
                <Upload className="w-6 h-6 text-slate-400 mb-1" />
                <span className="text-slate-600 font-bold">
                  اضغط هنا لرفع صور من جهازك
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  disabled={images.length >= 6}
                />
              </label>

              {images.length > 0 && (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-3">
                  {images.map((img, index) => (
                    <div
                      key={index}
                      className="relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-square"
                    >
                      <img
                        src={img.preview || img}
                        alt={`product-thumb-${index}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />

                      {index === 0 && (
                        <span className="absolute bottom-1 right-1 bg-emerald-600 text-white text-[9px] px-1.5 py-0.5 rounded-md font-black shadow-xs">
                          الغلاف
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-1 left-1 p-1 bg-rose-600/80 hover:bg-rose-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                        title="حذف الصورة"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="sm:col-span-3">
              <label className="mb-1 block text-slate-500">وصف المنتج</label>
              <textarea
                name="desc"
                rows="3"
                value={formData.desc}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500 focus:bg-white resize-none"
                placeholder="أدخل وصفاً تفصيلياً للمنتج..."
              ></textarea>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 disabled:opacity-50 shadow-xs"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>جاري الحفظ...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>حفظ البيانات</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
