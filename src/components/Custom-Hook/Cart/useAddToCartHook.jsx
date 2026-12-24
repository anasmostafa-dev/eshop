import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCartOptimistic } from "@/Redux/Actions/cartAction";
import toast from "react-hot-toast";

const useAddToCartHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth?.user);

  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  const handleAddToCart = async ({
    product,
    selectedColor,
    quantity = 1,
  }) => {
    if (!product?._id) return;

    // التحقق من تسجيل الدخول
    if (!user) {
      toast.error("سجّل دخولك أولاً لإضافة المنتجات إلى السلة");
      navigate("/login");
      return;
    }

    // في الإضافة السريعة من الكارت: نختار أول لون تلقائياً لو المنتج له ألوان
    const finalColor =
      selectedColor !== undefined
        ? selectedColor
        : Array.isArray(product.colors) && product.colors.length > 0
          ? product.colors[0]
          : "";

    // تفعيل علامة الصح اللحظية على الزرار
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setJustAdded(false);
    }, 1100);

    // تنفيذ الـ Optimistic Add
    const result = await dispatch(
      addToCartOptimistic({
        product,
        color: finalColor,
        quantity,
      }),
    );

    if (!result?.ok) {
      setJustAdded(false);
      const errMsg =
        result?.error?.errors?.[0]?.msg ||
        result?.error?.message ||
        "تعذر إضافة المنتج إلى السلة";
      toast.error(errMsg);
    }
  };

  return { handleAddToCart, justAdded };
};

export default useAddToCartHook;