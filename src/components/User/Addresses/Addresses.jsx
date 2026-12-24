/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { Plus, MapPin } from "lucide-react";
import { AddAddressCard, AddressCard } from "./AddressCard";
import AddressModal from "./AddressModal";
import { useDispatch, useSelector } from "react-redux";
import {
  addUserAddress,
  getLoggedUserAddresses,
  removeUserAddress,
  resetAddressAction,
} from "@/Redux/Actions/addressAction";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";

const Addresses = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);

  const { addresses, addressLoading, addressActionResult } = useSelector(
    (state) => state.addresses,
  );
  useEffect(() => {
    dispatch(getLoggedUserAddresses());
  }, [dispatch]);

  useEffect(() => {
    if (!addressActionResult) return;

    if (addressActionResult.status === "success") {
      if (addressActionResult.type === "add") {
        toast.success("تم إضافة العنوان بنجاح");
        setIsModalOpen(false);
      } else if (addressActionResult.type === "remove") {
        toast.success("تم حذف العنوان بنجاح");
      }
      dispatch(getLoggedUserAddresses());
      dispatch(resetAddressAction());
    } else {
      const errMsg =
        addressActionResult.errors?.[0]?.msg ||
        addressActionResult.message ||
        "حدث خطأ أثناء تنفيذ العملية";
      toast.error(errMsg);
      dispatch(resetAddressAction());
    }
  }, [addressActionResult, dispatch]);

  // فتح المودال للإضافة
  const handleOpenAdd = () => {
    setSelectedAddress(null);
    setIsModalOpen(true);
  };

  // فتح المودال للتعديل
  const handleOpenEdit = (address) => {
    setSelectedAddress(address);
    setIsModalOpen(true);
  };

  // حفظ العنوان (إضافة أو تعديل)
  const handleSaveAddress = async (formData) => {
    const payload = {
      alias: formData.alias,
      details: formData.details,
      phone: formData.phone,
      city: formData.city,
      postalCode: formData.postalCode,
    };

    if (selectedAddress) {
      toast.error(
        "تعديل العنوان غير متاح حالياً، يمكنك إضافة عنوان جديد أو حذف الحالي",
      );
      return;
    }

    await dispatch(addUserAddress(payload));
  };
  // حذف عنوان
  const handleDeleteAddress = async (id) => {
    const confirmed = window.confirm("هل أنت متأكد من رغبتك في حذف العنوان؟");
    if (!confirmed) return;
    await dispatch(removeUserAddress(id));
  };

  if (addressLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <LoadingSpinner />
      </div>
    );
  }
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <MapPin size={22} className="text-blue-600" />
            <span>إدارة العناوين الشخصية</span>
          </h1>
          <p className="text-xs font-semibold text-slate-400 mt-1">
            قم بإضافة وإدارة عناوين التوصيل الخاصة بك.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/95 text-white rounded-xl text-xs font-black transition-all shadow-xs self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>إضافة عنوان جديد</span>
        </button>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* كروت العناوين الموجودة */}
        {addresses?.map((address) => (
          <AddressCard
            key={address._id}
            address={address}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteAddress}
          />
        ))}

        {/* كارت "أضف عنوان" الداشد */}
        <AddAddressCard onOpenModal={handleOpenAdd} />
      </div>

      {/* مودال الإضافة والتعديل */}
      <AddressModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveAddress}
        initialData={selectedAddress}
        isLoading={addressLoading}
      />
    </div>
  );
};

export default Addresses;
