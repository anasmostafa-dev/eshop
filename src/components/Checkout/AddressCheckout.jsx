import { useState } from "react";
import { MapPin, Plus } from "lucide-react";
import AddAddressModal from "./AddAddressModal";
import AddressItem from "../addresses/AddressItem";

const AddressCheckout = ({
  addresses = [],
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
      {/* Title Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-slate-700" />
          <span>1. عنوان التوصيل</span>
        </h2>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="text-xs font-bold text-slate-700 hover:text-slate-900 flex items-center gap-1 cursor-pointer bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          إضافة عنوان جديد
        </button>
      </div>

      {/* Address Grid List */}
      {addresses.length === 0 ? (
        <div className="text-center py-6 bg-slate-50/70 rounded-xl border border-dashed border-slate-200 space-y-2">
          <p className="text-xs font-bold text-slate-600">
            لا توجد عناوين محفوظة بعد
          </p>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="text-xs font-extrabold text-emerald-700 hover:underline cursor-pointer"
          >
            أضف عنوان التوصيل الآن
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {addresses?.map((address) => {
            const addrId = address?._id || address?.id;
            return (
              <AddressItem
                key={addrId}
                address={address}
                isSelected={selectedAddressId === addrId}
                onSelect={() => onSelectAddress?.(addrId)}
              />
            );
          })}
        </div>
      )}

      {/* Modal Integration */}
      <AddAddressModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={(newAddr) => {
          onAddAddress?.(newAddr);
          setIsModalOpen(false);
        }}
      />
    </div>
  );
};

export default AddressCheckout;
