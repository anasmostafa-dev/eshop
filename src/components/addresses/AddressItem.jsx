import { Home, Briefcase, MapPin, Check } from "lucide-react";

const AddressItem = ({ address, isSelected, onSelect }) => {
  const normalizedType = (address.alias || "").toString().toLowerCase();
  const addressId = address?._id || address?.id;

  const getBadgeIcon = () => {
    if (
      normalizedType === "home" ||
      normalizedType.includes("منزل") ||
      normalizedType.includes("بيت")
    ) {
      return <Home className="w-3.5 h-3.5" />;
    }
    if (
      normalizedType === "work" ||
      normalizedType.includes("عمل") ||
      normalizedType.includes("مكتب")
    ) {
      return <Briefcase className="w-3.5 h-3.5" />;
    }
    return <MapPin className="w-3.5 h-3.5" />;
  };

  const title = address.alias || address.title || "العنوان";
  const street = address.details || address.street || "";

  return (
    <div
      onClick={() => onSelect?.(addressId)}
      className={`relative p-4 rounded-2xl border-2 transition-all cursor-pointer bg-white ${
        isSelected
          ? "border-emerald-500 bg-emerald-50/20 shadow-sm"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800">
              {getBadgeIcon()}
              {title}
            </span>
          </div>

          {street && (
            <p className="text-xs font-bold text-slate-800 leading-relaxed pt-1 break-words">
              {street}
            </p>
          )}

          {(address.district || address.city || address.postalCode) && (
            <p className="text-[11px] font-semibold text-slate-500">
              {[address.district, address.city].filter(Boolean).join(" - ")}
              {address.postalCode ? ` (${address.postalCode})` : ""}
            </p>
          )}

          {address.phone && (
            <p className="text-[11px] font-bold text-slate-700 dir-ltr text-right pt-0.5">
              {address.phone}
            </p>
          )}
        </div>

        <div className="flex flex-col items-end justify-between h-full gap-4 shrink-0">
          <div
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
              isSelected
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-slate-300 bg-white"
            }`}
          >
            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressItem;
