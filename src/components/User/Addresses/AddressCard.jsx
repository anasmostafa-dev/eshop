import {
  Home,
  Briefcase,
  MapPin,
  Phone,
  Trash2,
  Plus,
  Hash,
} from "lucide-react";

const getAliasInfo = (alias = "") => {
  const normalized = alias.trim().toLowerCase();
  if (
    normalized === "work" ||
    normalized === "العمل" ||
    normalized === "العمل / المكتب"
  ) {
    return { label: alias || "العمل", icon: Briefcase };
  }
  if (normalized === "home" || normalized === "المنزل") {
    return { label: alias || "المنزل", icon: Home };
  }
  return { label: alias || "عنوان التوصيل", icon: MapPin };
};

// 1. كارت العنوان الرئيسي (مطابق لبيانات AddressModal)
export const AddressCard = ({ address, onDelete, isDeleting = false }) => {
  const { _id, id, alias, city, details, postalCode, phone } = address;

  const addressId = _id || id;
  const aliasInfo = getAliasInfo(alias);
  const AliasIcon = aliasInfo.icon;

  return (
    <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 p-5 flex flex-col justify-between transition-all duration-200">
      {/* Top Banner / Alias Title */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
            <AliasIcon size={15} />
          </div>
          <h3 className="text-sm font-black text-slate-900">
            {aliasInfo.label}
          </h3>
        </div>

        {city && (
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold">
            {city}
          </span>
        )}
      </div>

      {/* Details List */}
      <div className="py-4 space-y-3 text-xs font-semibold text-slate-600">
        <div className="flex items-start gap-2">
          <MapPin size={15} className="text-emerald-700 shrink-0 mt-0.5" />
          <p className="text-slate-800 leading-relaxed font-bold">
            {details}
            {city ? ` - ${city}` : ""}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Phone size={15} className="text-emerald-700 shrink-0" />
          <span className="font-mono font-bold text-slate-700 dir-ltr text-right">
            {phone || "—"}
          </span>
        </div>

        {postalCode && (
          <div className="flex items-center gap-2 text-slate-500">
            <Hash size={14} className="text-slate-400 shrink-0" />
            <span>الرمز البريدي: {postalCode}</span>
          </div>
        )}
      </div>

      {/* Delete Action */}
      <div className="pt-3 border-t border-slate-100">
        <button
          type="button"
          disabled={isDeleting}
          onClick={() => onDelete && onDelete(addressId)}
          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 text-rose-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
        >
          <Trash2 size={13} />
          <span>{isDeleting ? "جاري الحذف..." : "حذف العنوان"}</span>
        </button>
      </div>
    </div>
  );
};

// 2. كارت إضافة عنوان جديد
export const AddAddressCard = ({ onOpenModal }) => {
  return (
    <button
      type="button"
      onClick={onOpenModal}
      className="min-h-[220px] w-full bg-slate-50/50 hover:bg-emerald-50/30 border-2 border-dashed border-slate-300 hover:border-emerald-600 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-200 group cursor-pointer"
    >
      <div className="w-12 h-12 rounded-full bg-slate-200/70 group-hover:bg-emerald-100 text-slate-500 group-hover:text-emerald-800 flex items-center justify-center transition-colors">
        <Plus size={24} />
      </div>
      <span className="text-xs font-black text-slate-600 group-hover:text-emerald-800 transition-colors">
        أضف عنوان توصيل جديد
      </span>
    </button>
  );
};
