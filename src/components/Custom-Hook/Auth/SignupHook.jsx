/* eslint-disable react-hooks/set-state-in-effect */
import { createUser, resetCreateUser } from "@/Redux/Actions/authAction";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const INITIAL_FORM = {
  name: "",
  email: "",
  password: "",
  passwordConfirm: "",
};
const useAuth = () => {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toastIdRef = useRef(null);
  const signupRes = useSelector((state) => state.auth.createUser);
  const loading = useSelector((state) => state.auth.loading);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errorMsg) setErrorMsg("");
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "الاسم مطلوب";
    if (!formData.email.trim()) return "البريد الإلكتروني مطلوب";
    if (formData.password.length < 6 || formData.passwordConfirm.length < 6) {
      return "كلمة المرور يجب أن تكون 6 رموز على الأقل";
    }
    if (formData.password !== formData.passwordConfirm) {
      return "كلمة المرور غير متطابقة";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    toastIdRef.current = toast.loading("جاري تسجيل الحساب...");
    setIsSubmitted(true);
    try {
      await dispatch(createUser(formData));
    } catch (err) {
      console.error("Signup dispatch error:", err);
    }
  };

  useEffect(() => {
    if (!isSubmitted || loading || !signupRes) return;

    const isSuccess =
      signupRes.status === "success" ||
      signupRes.status === 201 ||
      signupRes.status === 200 ||
      Boolean(signupRes.token || signupRes.data?.token);

    if (isSuccess) {
      toast.success("تم تسجيل الحساب بنجاح", {
        id: toastIdRef.current ?? undefined,
      });
      toastIdRef.current = null;
      setIsSubmitted(false);
      navigate("/login");
    } else {
      const msg = signupRes?.errors?.[0]?.msg || "حدث خطأ أثناء إنشاء الحساب";
      setErrorMsg(msg);
      toast.error(msg, {
        id: toastIdRef.current ?? undefined,
      });
      toastIdRef.current = null;
      setIsSubmitted(false);
    }
  }, [signupRes, loading, isSubmitted, navigate]);

  useEffect(() => {
    return () => {
      dispatch(resetCreateUser());
    };
  }, [dispatch]);

  const fieldErrors = signupRes?.errors ?? signupRes?.data?.errors ?? [];
  const getFieldError = (field) =>
    fieldErrors.find((item) => item.path === field)?.msg || "";

  return [
    showPassword,
    setShowPassword,
    handleChange,
    handleSubmit,
    formData,
    getFieldError,
    loading,
    errorMsg,
  ];
};

export default useAuth;
