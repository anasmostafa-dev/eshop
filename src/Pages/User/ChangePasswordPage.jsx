/* eslint-disable react-hooks/set-state-in-effect */
import ChangePassword from "@/components/User/Profile/Change-Password/ChangePassword";
import {
  resetPasswordState,
  updateMyPassword,
} from "@/Redux/Actions/authAction";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

export const ChangePasswordPage = () => {
  const dispatch = useDispatch();
  const [shouldResetForm, setShouldResetForm] = useState(false);

  const { passwordLoading = false, passwordActionResult = null } = useSelector(
    (state) => state.auth || {},
  );

  useEffect(() => {
    if (!passwordActionResult) return;

    if (passwordActionResult.status === "success") {
      toast.success("تم تغيير كلمة المرور بنجاح");
      setShouldResetForm(true);
      dispatch(resetPasswordState());
    } else {
      const errMsg =
        passwordActionResult.errors?.[0]?.msg ||
        passwordActionResult.message ||
        "تعذر تغيير كلمة المرور، تأكد من كلمة المرور الحالية";
      toast.error(errMsg);
      setShouldResetForm(false);
      dispatch(resetPasswordState());
    }
  }, [passwordActionResult, dispatch]);

  const handlePasswordSubmit = async ({
    currentPassword,
    password,
    passwordConfirm,
  }) => {
    setShouldResetForm(false);
    await dispatch(
      updateMyPassword({
        currentPassword,
        password,
        passwordConfirm,
      }),
    );
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 dir-rtl font-sans">
      <ChangePassword
        onSubmit={handlePasswordSubmit}
        isLoading={passwordLoading}
        resetTrigger={shouldResetForm}
      />
    </div>
  );
};

export default ChangePasswordPage;
