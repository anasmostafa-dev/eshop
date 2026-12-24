/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { X, MapPin, Home, Briefcase, Check, ShieldCheck } from "lucide-react";

const optionsAllCity = [
  "القاهرة",
  "الجيزة",
  "الإسكندرية",
  "الشرقية",
  "الدقهلية",
  "القليوبية",
  "الغربية",
  "المنوفية",
  "البحيرة",
  "كفر الشيخ",
  "المنيا",
  "أسيوط",
  "سوهاج",
  "قنا",
  "أسوان",
  "بورسعيد",
  "السويس",
  "الإسماعيلية",
  "الأقصر",
  "البحر الأحمر",
  "جنوب سيناء",
  "شمال سيناء",
  "مطروح",
  "الوادي الجديد",
  "الفيوم",
  "بني سويف",
];

const AddressModal = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState({
    alias: "المنزل",
    city: "الشرقية",
    district: "",
    details: "",
    postalCode: "",
    phone: "",
  });

  // تحديث الحقول تلقائياً سواء في وضع الإضافة أو التعديل
  useEffect(() => {
    if (initialData) {
      setFormData({
        alias: initialData.alias || "المنزل",
        city: initialData.city || "الشرقية",
        district: "",
        details: initialData.details || "",
        postalCode: initialData.postalCode || "",
        phone: initialData.phone || "",
      });
    } else {
      setFormData({
        alias: "المنزل",
        city: "الشرقية",
        district: "",
        details: "",
        postalCode: "",
        phone: "",
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const combinedDetails = formData.district.trim()
      ? `${formData.district.trim()} - ${formData.details.trim()}`
      : formData.details.trim();

    await onSave({
      alias: formData.alias.trim() || "المنزل",
      city: formData.city.trim(),
      details: combinedDetails,
      postalCode: formData.postalCode.trim(),
      phone: formData.phone.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-slate-100 text-right font-sans">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                {initialData ? "تعديل عنوان التوصيل" : "إضافة عنوان توصيل جديد"}
              </h3>
              <p className="text-[11px] text-slate-500">
                يرجى إدخال بيانات العنوان بدقة لضمان سرعة التوصيل
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className="p-5 overflow-y-auto space-y-4 flex-1"
        >
          {/* مسمى العنوان (alias) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              نوع العنوان والمسمى <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <label className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 font-bold text-xs has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50 has-[:checked]:text-emerald-800">
                <input
                  type="radio"
                  name="alias"
                  value="المنزل"
                  checked={
                    formData.alias === "المنزل" ||
                    formData.alias.toLowerCase() === "home"
                  }
                  onChange={(e) =>
                    setFormData({ ...formData, alias: e.target.value })
                  }
                  className="hidden"
                />
                <Home className="w-3.5 h-3.5" /> المنزل
              </label>

              <label className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 font-bold text-xs has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50 has-[:checked]:text-emerald-800">
                <input
                  type="radio"
                  name="alias"
                  value="العمل"
                  checked={
                    formData.alias === "العمل" ||
                    formData.alias.toLowerCase() === "work"
                  }
                  onChange={(e) =>
                    setFormData({ ...formData, alias: e.target.value })
                  }
                  className="hidden"
                />
                <Briefcase className="w-3.5 h-3.5" /> العمل
              </label>

              <label className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 font-bold text-xs has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50 has-[:checked]:text-emerald-800">
                <input
                  type="radio"
                  name="alias"
                  value="موقع آخر"
                  checked={
                    !["المنزل", "العمل", "home", "work"].includes(
                      formData.alias.toLowerCase(),
                    )
                  }
                  onChange={(e) =>
                    setFormData({ ...formData, alias: e.target.value })
                  }
                  className="hidden"
                />
                <MapPin className="w-3.5 h-3.5" /> موقع آخر
              </label>
            </div>
          </div>

          {/* City & District */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                المحافظة / المدينة <span className="text-red-500">*</span>
              </label>
              <select
                name="city"
                required
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-white font-semibold outline-none focus:border-emerald-500"
              >
                {optionsAllCity.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                المنطقة / الحي
              </label>
              <input
                type="text"
                name="district"
                placeholder="مثال: حي سوارس / المجاورة 62"
                value={formData.district}
                onChange={(e) =>
                  setFormData({ ...formData, district: e.target.value })
                }
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 font-semibold"
              />
            </div>
          </div>

          {/* Detailed Address */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              تفاصيل العنوان <span className="text-red-500">*</span>
            </label>
            <textarea
              name="details"
              rows="2"
              placeholder="شارع الجيش - عمارة 33 - الشقة 8"
              required
              value={formData.details}
              onChange={(e) =>
                setFormData({ ...formData, details: e.target.value })
              }
              className="w-full text-xs p-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 font-semibold resize-none"
            ></textarea>
          </div>

          {/* Postal Code & Phone */}
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                الرمز البريدي
              </label>
              <input
                type="text"
                name="postalCode"
                placeholder="12345"
                value={formData.postalCode}
                onChange={(e) =>
                  setFormData({ ...formData, postalCode: e.target.value })
                }
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 font-semibold"
              />
            </div>

            <div className="col-span-8">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                رقم جوال الاستلام <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="01032504598"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 font-semibold font-mono dir-ltr text-right"
              />
            </div>
          </div>

          {/* شريط حماية البيانات */}
          <div className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-emerald-50/40 border border-emerald-100/80">
            <ShieldCheck className="w-4 h-4 text-emerald-800 shrink-0" />
            <span className="text-[10px] font-bold text-slate-500 text-center leading-normal">
              بيانات موقعك محمية ومخزنة وفق معايير أمان البيانات.
            </span>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white font-extrabold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-xs"
            >
              <Check className="w-4 h-4" />
              <span>
                {isLoading
                  ? "جاري الحفظ..."
                  : initialData
                    ? "حفظ التعديلات"
                    : "حفظ العنوان"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddressModal;
