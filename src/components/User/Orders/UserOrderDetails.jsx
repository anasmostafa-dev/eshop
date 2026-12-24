import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowRight,
  Package,
  MapPin,
  CreditCard,
  CheckCircle2,
  XCircle,
  Clock,
  Truck,
  ShieldCheck,
  Hash,
  Receipt,
  Loader2,
} from "lucide-react";
import { getSpecificOrder } from "@/Redux/Actions/orderAction";

const UserOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    orders = [],
    currentOrder = null,
    loading = false,
  } = useSelector((state) => state.order || state.orders || {});

  const order =
    currentOrder?._id === id
      ? currentOrder
      : orders.find((o) => o._id === id) || null;

  useEffect(() => {
    if (id && !order) {
      dispatch(getSpecificOrder(id));
    }
  }, [id, order, dispatch]);

  if (loading && !order) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center bg-white rounded-3xl border border-slate-200 flex flex-col items-center gap-3">
        <Loader2 className="w-7 h-7 animate-spin text-blue-600" />
        <p className="text-xs font-bold text-slate-500">
          جاري تحميل تفاصيل الطلب...
        </p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto p-8 text-center bg-white rounded-3xl border border-slate-200">
        <XCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-slate-800">الطلب غير موجود</h2>
        <p className="text-xs text-slate-500 mt-1 mb-4">
          عذراً، لم نتمكن من العثور على الطلب المطلوب.
        </p>
        <button
          onClick={() => navigate("/account/orders")}
          className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl"
        >
          العودة للطلبات
        </button>
      </div>
    );
  }

  const cartItems = Array.isArray(order.cartItems) ? order.cartItems : [];
  const subtotal = cartItems.reduce(
    (acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0,
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "delivered":
        return {
          text: "تم التوصيل بنجاح",
          bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
          icon: CheckCircle2,
        };
      case "shipped":
        return {
          text: "تم الشحن",
          bg: "bg-blue-50 text-blue-700 border-blue-200",
          icon: Truck,
        };
      case "processing":
        return {
          text: "قيد التجهيز",
          bg: "bg-amber-50 text-amber-700 border-amber-200",
          icon: Clock,
        };
      case "cancelled":
        return {
          text: "ملغي",
          bg: "bg-rose-50 text-rose-700 border-rose-200",
          icon: XCircle,
        };
      case "pending":
      default:
        return {
          text: "قيد الانتظار",
          bg: "bg-slate-50 text-slate-700 border-slate-200",
          icon: Clock,
        };
    }
  };

  const statusInfo = getStatusBadge(order.status);
  const StatusIcon = statusInfo.icon;
  const userIdDisplay =
    typeof order.user === "object" ? order.user?._id : order.user;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition-all"
            title="رجوع"
          >
            <ArrowRight size={18} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900 tracking-tight">
                تفاصيل الطلب
              </h1>
              <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 font-mono text-[11px] font-bold rounded-lg border border-slate-200 dir-ltr">
                #{order._id}
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-400 mt-0.5">
              تاريخ الإنشاء:{" "}
              {order.createdAt
                ? new Date(order.createdAt).toLocaleString("ar-EG", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })
                : "-"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-black ${statusInfo.bg}`}
          >
            <StatusIcon size={15} />
            <span>{statusInfo.text}</span>
          </span>
        </div>
      </div>

      {/* 2. Status Highlights Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
          <div
            className={`p-2.5 rounded-xl ${
              order.isPaid
                ? "bg-emerald-50 text-emerald-600"
                : "bg-amber-50 text-amber-600"
            }`}
          >
            <CreditCard size={20} />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 block">
              حالة الدفع
            </span>
            <span
              className={`text-xs font-black ${
                order.isPaid ? "text-emerald-600" : "text-amber-600"
              }`}
            >
              {order.isPaid ? "تم الدفع بنجاح" : "بانتظار الدفع"}
            </span>
            {order.isPaid && order.paidAt && (
              <span className="text-[10px] text-slate-400 block mt-0.5 font-semibold">
                {new Date(order.paidAt).toLocaleTimeString("ar-EG", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            )}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
          <div
            className={`p-2.5 rounded-xl ${
              order.isDelivered
                ? "bg-blue-50 text-blue-600"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            <Truck size={20} />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 block">
              حالة الشحن والتوصيل
            </span>
            <span
              className={`text-xs font-black ${
                order.isDelivered ? "text-blue-600" : "text-slate-700"
              }`}
            >
              {order.isDelivered ? "تم الاستلام" : "قيد الشحن / التوصيل"}
            </span>
            {order.isDelivered && order.deliveredAt && (
              <span className="text-[10px] text-slate-400 block mt-0.5 font-semibold">
                {new Date(order.deliveredAt).toLocaleDateString("ar-EG")}
              </span>
            )}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600">
            <ShieldCheck size={20} />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 block">
              وسيلة الدفع
            </span>
            <span className="text-xs font-black text-slate-800">
              {order.paymentMethodType === "cash"
                ? "الدفع عند الاستلام (Cash)"
                : "بطاقة ائتمانية (Card)"}
            </span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-slate-100 text-slate-600">
            <Hash size={20} />
          </div>
          <div className="overflow-hidden">
            <span className="text-[11px] font-bold text-slate-400 block">
              معرف المستخدم
            </span>
            <span className="text-xs font-mono font-bold text-slate-700 truncate block dir-ltr text-right">
              {userIdDisplay || "-"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3. Products List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
            <h2 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <Package className="text-blue-600" size={18} />
              <span>المنتجات المطلوبة ({cartItems.length})</span>
            </h2>

            <div className="divide-y divide-slate-100">
              {cartItems.map((item, index) => {
                const prod =
                  typeof item.product === "object" && item.product !== null
                    ? item.product
                    : {};
                const imgSrc =
                  prod.coverImage || prod.image || item.coverImage || "";
                const title = prod.title || item.title || "منتج";
                const color = item.color || prod.color;

                return (
                  <div
                    key={item._id || index}
                    className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      {imgSrc && (
                        <img
                          src={imgSrc}
                          alt={title}
                          className="w-16 h-16 object-cover rounded-2xl border border-slate-100 bg-slate-50"
                          loading="lazy"
                        />
                      )}
                      <div className="space-y-1">
                        <h3 className="text-xs font-extrabold text-slate-900 line-clamp-1">
                          {title}
                        </h3>
                        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400">
                          {color && (
                            <span className="bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                              اللون: {color}
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-bold text-slate-600 block">
                          السعر الفردي: {item.price} ج.م × {item.quantity}
                        </span>
                      </div>
                    </div>

                    <div className="text-left">
                      <span className="text-xs font-extrabold text-slate-400 block">
                        الإجمالي
                      </span>
                      <span className="text-sm font-black text-slate-900">
                        {(Number(item.price) || 0) * (Number(item.quantity) || 1)} ج.م
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shipping Address Details */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
            <h2 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <MapPin className="text-emerald-600" size={18} />
              <span>عنوان التوصيل (Shipping Address)</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
              <div className="bg-slate-50/70 p-3.5 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-[11px] block">
                  العنوان / الشارع
                </span>
                <p className="text-slate-800 font-bold">
                  {order.shippingAddress?.details || "غير محدد"}
                </p>
              </div>

              <div className="bg-slate-50/70 p-3.5 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-[11px] block">
                  المدينة / المحافظة
                </span>
                <p className="text-slate-800 font-bold">
                  {order.shippingAddress?.city || "غير محدد"}
                </p>
              </div>

              <div className="bg-slate-50/70 p-3.5 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-[11px] block">
                  رقم الهاتف
                </span>
                <p className="text-slate-800 font-bold dir-ltr text-right">
                  {order.shippingAddress?.phone || "غير محدد"}
                </p>
              </div>

              {order.shippingAddress?.postalCode && (
                <div className="bg-slate-50/70 p-3.5 rounded-2xl border border-slate-100 space-y-1">
                  <span className="text-slate-400 text-[11px] block">
                    الرمز البريدي
                  </span>
                  <p className="text-slate-800 font-bold font-mono">
                    {order.shippingAddress.postalCode}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4. Financial Summary / Invoice Card */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs sticky top-6">
            <h2 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <Receipt className="text-purple-600" size={18} />
              <span>ملخص الفاتورة</span>
            </h2>

            <div className="space-y-3 text-xs font-semibold text-slate-600">
              <div className="flex justify-between items-center">
                <span>المجموع الفرعي للمنتجات</span>
                <span className="font-bold text-slate-900">{subtotal} ج.م</span>
              </div>

              <div className="flex justify-between items-center">
                <span>تكلفة الشحن (Shipping)</span>
                <span className="font-bold text-slate-900">
                  {(order.shippingPrice ?? 0) === 0
                    ? "مجاني"
                    : `${order.shippingPrice} ج.م`}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span>الضريبة (Tax)</span>
                <span className="font-bold text-slate-900">
                  {(order.taxPrice ?? 0) === 0 ? "0 ج.م" : `${order.taxPrice} ج.م`}
                </span>
              </div>

              <div className="border-t border-dashed border-slate-200 pt-3 mt-3 flex justify-between items-center">
                <span className="text-sm font-black text-slate-900">
                  الإجمالي النهائي
                </span>
                <span className="text-base font-black text-emerald-600">
                  {order.totalOrderPrice} ج.م
                </span>
              </div>
            </div>

            {order.updatedAt && (
              <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-[11px] font-semibold text-slate-500">
                <div className="flex items-center justify-between">
                  <span>تاريخ التعديل:</span>
                  <span className="font-mono text-slate-700">
                    {new Date(order.updatedAt).toLocaleDateString("ar-EG")}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserOrderDetails;