/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import ProfileHeader from "./ProfileHeader";
import MainDataProfile from "./MainDataProfile";
import EditProfile from "./EditProfile";
import { useDispatch, useSelector } from "react-redux";
import {
  deactivateUserAccount,
  getLoggedUser,
  logoutUser,
  resetDeactivateUser,
  updateUserProfile,
} from "@/Redux/Actions/authAction";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import DeactivatedAccountView from "./DeactivatedAccountView";

export const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const {
    user,
    isAccountDeactivated,
    updateProfile,
    updateLoading,
    deactivateAccount,
    deactivateLoading,
  } = useSelector((state) => state.auth || {});

  const userData = user || null;

  useEffect(() => {
    dispatch(getLoggedUser());
  }, [dispatch]);

  useEffect(() => {
    if (!updateProfile) return;

    if (updateProfile.status === "success") {
      toast.success("تم تحديث بياناتك بنجاح");
      dispatch(getLoggedUser());
      setIsEditModalOpen(false);
    } else if (updateProfile.message || updateProfile.errors) {
      const errMsg = updateProfile.errors?.[0]?.msg || "تعذر تحديث البيانات";
      toast.error(errMsg);
    }
  }, [updateProfile, dispatch]);

  // حفظ تعديلات البيانات
  const handleSaveProfile = async (updatedFields, image) => {
    const payload = new FormData();
    let hasChanges = false;

    if (updatedFields.name && updatedFields.name !== userData?.name) {
      payload.append("name", updatedFields.name);
      hasChanges = true;
    }

    if (updatedFields.email && updatedFields.email !== userData?.email) {
      payload.append("email", updatedFields.email);
      hasChanges = true;
    }

    if (updatedFields.phone && updatedFields.phone !== userData?.phone) {
      payload.append("phone", updatedFields.phone);
      hasChanges = true;
    }

    if (image instanceof File) {
      payload.append("image", image);
      hasChanges = true;
    }

    if (!hasChanges) {
      setIsEditModalOpen(false);
      return;
    }

    await dispatch(updateUserProfile(payload));
  };

  const handleDeactivateAccount = async () => {
    const confirmed = window.confirm(
      "هل أنت متأكد من رغبتك في إلغاء تفعيل الحساب؟ سيتم إيقاف حسابك مؤقتاً.",
    );
    if (!confirmed) return;

    await dispatch(deactivateUserAccount());
  };
  const handleForceLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  useEffect(() => {
    if (!deactivateAccount) return;

    const isSuccess = deactivateAccount.status === "success";

    if (isSuccess) {
      toast.success("تم إلغاء تفعيل حسابك بنجاح");
      dispatch(resetDeactivateUser());
      dispatch(logoutUser());
      navigate("/login");
    } else if (deactivateAccount.message || deactivateAccount.errors) {
      const errMsg =
        deactivateAccount.errors?.[0]?.msg ||
        deactivateAccount.message ||
        "تعذر إلغاء تفعيل الحساب";
      toast.error(errMsg);
      dispatch(resetDeactivateUser());
    }
  }, [deactivateAccount, dispatch, navigate]);

  if ((userData && userData.isActive === false) || isAccountDeactivated) {
    return (
      <DeactivatedAccountView
        userData={userData}
        onLogout={handleForceLogout}
        isLoggingOut={deactivateLoading}
      />
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6 font-sans dir-rtl">
      <ProfileHeader userData={userData} />

      <MainDataProfile
        userData={userData}
        onOpenEdit={() => setIsEditModalOpen(true)}
      />

      <EditProfile
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        userData={userData}
        onSave={handleSaveProfile}
        isLoading={updateLoading}
      />

      <div className="bg-white rounded-3xl p-6 border border-rose-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-right dir-rtl">
        <div className="space-y-1">
          <h4 className="text-sm font-extrabold text-rose-700">
            إلغاء تفعيل الحساب
          </h4>
          <p className="text-xs text-slate-500 font-medium">
            سيتم إيقاف حسابك مؤقتاً ولن يظهر للنظام حتى يتم إعادة تفعيله.
          </p>
        </div>

        <button
          type="button"
          disabled={deactivateLoading}
          onClick={handleDeactivateAccount}
          className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 disabled:opacity-60 text-rose-700 border border-rose-200 text-xs font-extrabold transition-all cursor-pointer shrink-0 active:scale-95"
        >
          {deactivateLoading ? "جاري الإلغاء..." : "إلغاء تفعيل الحساب"}
        </button>
      </div>
    </div>
  );
};

export default Profile;
