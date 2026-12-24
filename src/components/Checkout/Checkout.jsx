/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from "react";
import CheckoutHeader from "./CheckoutHeader";
import AddressCheckout from "./AddressCheckout";
import ChoosePaymentMethod from "./ChoosePaymentMethod";
import CheckoutSummary from "./CheckoutSummary";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getLoggedUserCart } from "@/Redux/Actions/cartAction";
import toast from "react-hot-toast";
import {
  createCashOrder,
  createCheckoutSession,
} from "@/Redux/Actions/orderAction";
import { getLoggedUserAddresses } from "@/Redux/Actions/addressAction";


const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(2);
  const [customAddresses, setCustomAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("cash");
  const [notes, setNotes] = useState("");

  const user = useSelector((state) => state.auth?.user);
  const { cart } = useSelector((state) => state.cart || {});
  const { orderLoading = false } = useSelector((state) => state.order || {});

  const storeAddresses = useSelector((state) => state.addresses?.addresses);

  useEffect(() => {
    if (!user) return;
    if (!cart) {
      dispatch(getLoggedUserCart());
    }
    dispatch(getLoggedUserAddresses());
  }, [user, cart, dispatch]);

  const addresses = useMemo(() => {
    const savedList = Array.isArray(storeAddresses) ? storeAddresses : [];

    const combined = [...customAddresses, ...savedList];

    return combined.map((addr) => ({
      ...addr,
      id: addr._id || addr.id,
      title: addr.alias || addr.title || "العنوان",
      street: addr.details || addr.street || "",
    }));
  }, [customAddresses, storeAddresses]);

  useEffect(() => {
    if (!selectedAddressId && addresses.length > 0) {
      setSelectedAddressId(addresses[0].id);
      setCurrentStep(2);
    }
  }, [addresses, selectedAddressId]);

  const cartId = cart?._id;

  const items = useMemo(() => {
    const rawItems = Array.isArray(cart?.cartItems) ? cart.cartItems : [];
    return rawItems.map((item) => {
      const prod =
        typeof item.product === "object" && item.product !== null
          ? item.product
          : {};
      return {
        id: item._id || item.id,
        title: prod.title || item.title || "منتج",
        quantity: Number(item.quantity) || 1,
        price: Number(item.price) || 0,
        image: prod.coverImage || prod.image || item.image || "",
      };
    });
  }, [cart]);

  const handleAddAddress = (newAddr) => {
    const id = newAddr._id || newAddr.id || `custom_${Date.now()}`;
    const formatted = { ...newAddr, id, isCustom: !newAddr._id };
    setCustomAddresses((prev) => [formatted, ...prev]);
    setSelectedAddressId(id);
    setCurrentStep(2);
  };

  const summary = useMemo(() => {
    const subtotal =
      typeof cart?.totalCartPrice === "number"
        ? cart.totalCartPrice
        : items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const hasDiscount =
      typeof cart?.totalPriceAfterDiscount === "number" &&
      cart.totalPriceAfterDiscount < subtotal;

    const discountedSubtotal = hasDiscount
      ? cart.totalPriceAfterDiscount
      : subtotal;

    const shipping = 0;
    const total = Math.max(0, discountedSubtotal + shipping);

    return {
      subtotal,
      shipping,
      discount: hasDiscount ? subtotal - cart.totalPriceAfterDiscount : 0,
      total,
    };
  }, [cart, items]);

  const handleConfirmOrder = async () => {
    if (!cartId) {
      toast.error("لا توجد عربة نشطة لإتمام الطلب");
      return;
    }

    const chosenAddress = addresses.find((a) => a.id === selectedAddressId);
    if (!chosenAddress) {
      toast.error("يرجى اختيار عنوان التوصيل أولاً");
      return;
    }

    const addressPayload = chosenAddress.isCustom
      ? {
          shippingAddress: chosenAddress.shippingAddress || {
            details: chosenAddress.details || chosenAddress.street,
            phone: chosenAddress.phone,
            city: chosenAddress.city,
            postalCode: chosenAddress.postalCode || "",
          },
        }
      : { addressId: chosenAddress.id };

    if (selectedPayment === "cash") {
      const res = await dispatch(
        createCashOrder(cartId, { ...addressPayload, notes }),
      );

      if (res?.ok) {
        toast.success("تم إنشاء طلبك بنجاح!");
        navigate("/account/orders");
      } else {
        toast.error(res?.error?.message || "تعذر إنشاء الطلب");
      }
    } else {
      const res = await dispatch(createCheckoutSession(cartId, addressPayload));

      const checkoutUrl =
        res?.data?.session?.url || res?.data?.url || res?.data?.data?.url;

      if (res?.ok && checkoutUrl) {
        window.location.href = checkoutUrl;
      } else {
        toast.error(res?.error?.message || "تعذر الانتقال لصفحة الدفع");
      }
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12 font-sans text-right">
      <CheckoutHeader currentStep={currentStep} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Right Column: Address & Payment */}
          <div className="lg:col-span-8 space-y-5">
            <AddressCheckout
              addresses={addresses}
              selectedAddressId={selectedAddressId}
              onSelectAddress={(id) => {
                setSelectedAddressId(id);
                setCurrentStep(2);
              }}
              onAddAddress={handleAddAddress}
            />

            <ChoosePaymentMethod
              selectedMethod={selectedPayment}
              onSelectMethod={(method) => {
                setSelectedPayment(method);
                setCurrentStep(3);
              }}
            />

            {/* Optional Notes */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
              <label className="text-xs font-bold text-slate-800 block">
                ملاحظات خاصة بالتوصيل (اختياري)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="مثال: يرجى الاتصال قبل الوصول بـ 15 دقيقة، أو ترك الشحنة عند الباب..."
                className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-emerald-600 font-semibold resize-none h-20"
              />
            </div>
          </div>

          {/* Left Column: Summary */}
          <div className="lg:col-span-4">
            <CheckoutSummary
              items={items}
              summary={summary}
              isSubmitting={orderLoading}
              onConfirmOrder={handleConfirmOrder}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
