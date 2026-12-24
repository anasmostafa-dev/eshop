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
  "دمياط",
  "بورسعيد",
  "الإسماعيلية",
  "السويس",
  "شمال سيناء",
  "جنوب سيناء",
  "البحر الأحمر",
  "مطروح",
  "الفيوم",
  "بني سويف",
  "المنيا",
  "أسيوط",
  "سوهاج",
  "قنا",
  "الأقصر",
  "أسوان",
  "الوادي الجديد",
];

const AddAddressModal = ({ isOpen, onClose, onSave }) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const type = formData.get("type") || "home";
    const alias =
      type === "home" ? "المنزل" : type === "work" ? "العمل" : "موقع آخر";
    const city = (formData.get("city") || "").trim();
    const district = (formData.get("district") || "").trim();
    const street = (formData.get("street") || "").trim();
    const postalCode = (formData.get("postalCode") || "").trim();
    const rawPhone = (formData.get("phone") || "").trim();

    const details = district ? `${district} - ${street}` : street;
    const phone = rawPhone.startsWith("+20") ? rawPhone : `+20${rawPhone}`;

    const newAddress = {
      id: `custom_${Date.now()}`,
      isCustom: true, // لتمييز إنه عنوان جديد مُدخل للطلب لو مش محفوظ في user.addresses
      type,
      alias,
      title: alias,
      city,
      district,
      street,
      details,
      postalCode,
      phone,
      shippingAddress: {
        details,
        phone,
        city,
        postalCode,
      },
    };

    onSave?.(newAddress);
    onClose?.();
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
                إضافة عنوان توصيل جديد
              </h3>
              <p className="text-[11px] text-slate-500">
                يرجى إدخال بيانات العنوان بدقة لضمان سرعة وموثوقية التسليم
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
          {/* Address Type Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              نوع العنوان والمسمى <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <label className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 font-bold text-xs has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50 has-[:checked]:text-emerald-800">
                <input
                  type="radio"
                  name="type"
                  value="home"
                  defaultChecked
                  className="hidden"
                />
                <Home className="w-3.5 h-3.5" /> المنزل
              </label>
              <label className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 font-bold text-xs has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50 has-[:checked]:text-emerald-800">
                <input
                  type="radio"
                  name="type"
                  value="work"
                  className="hidden"
                />
                <Briefcase className="w-3.5 h-3.5" /> العمل / المكتب
              </label>
              <label className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 font-bold text-xs has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50 has-[:checked]:text-emerald-800">
                <input
                  type="radio"
                  name="type"
                  value="other"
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
                المحافظة <span className="text-red-500">*</span>
              </label>
              <select
                name="city"
                defaultValue="الشرقية"
                required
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
                المنطقة / الحي <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="district"
                placeholder="مثال: أبو كبير / مدينة نصر"
                required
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
              name="street"
              rows="2"
              placeholder="الشارع - رقم العمارة - الدور / الشقة"
              required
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
                placeholder="44661"
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 font-semibold"
              />
            </div>
            <div className="col-span-8">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                رقم جوال الاستلام <span className="text-red-500">*</span>
              </label>
              <div className="flex dir-ltr border border-slate-200 rounded-xl overflow-hidden focus-within:border-emerald-500">
                <span className="bg-slate-50 text-slate-600 px-3 py-2.5 text-xs font-bold border-r border-slate-200 flex items-center">
                  +20
                </span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="01032xxxxxx"
                  required
                  className="w-full text-xs p-2.5 outline-none font-semibold text-right"
                />
              </div>
            </div>
          </div>

          {/* شريط حماية البيانات والمعلومات */}
          <div className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-emerald-50/40 border border-emerald-100/80">
            <ShieldCheck className="w-4 h-4 text-emerald-800 shrink-0" />
            <span className="text-[10px] font-bold text-slate-500 text-center leading-normal">
              بيانات موقعك محمية ومخزنة وفق أعلى معايير أمان البيانات.
            </span>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-xs"
            >
              <Check className="w-4 h-4" />
              حفظ العنوان واستخدامه للطلب
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAddressModal;