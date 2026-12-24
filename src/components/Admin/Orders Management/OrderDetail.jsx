import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  ArrowRight,
  Printer,
  User,
  MapPin,
  Phone,
  CreditCard,
  Clock,
  Truck,
  PackageCheck,
  Loader2,
} from "lucide-react";
import {
  OrderStatusMap,
  PaymentMethodMap,
  formatDate,
  formatCurrency,
} from "../../Utils/orderHelpers";
import {
  getSpecificOrder,
  updateOrderToPaid,
} from "@/Redux/Actions/orderAction";

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    orders = [],
    currentOrder = null,
    specificOrder = null,
    orderLoading = false,
  } = useSelector((state) => state.order || {});

  useEffect(() => {
    if (id) {
      dispatch(getSpecificOrder(id));
    }
  }, [id, dispatch]);

  const rawOrder =
    currentOrder?._id === id
      ? currentOrder
      : specificOrder?._id === id
        ? specificOrder
        : orders.find((o) => o._id === id) || null;

  // لو الباك إند بيرجع { data: order } أو { order } أو الأوردر مباشرة
  const order = rawOrder?.data || rawOrder?.order || rawOrder || null;

  const handleTogglePayment = async () => {
    if (!order || order.isPaid || order.status === "cancelled") return;
    const res = await dispatch(updateOrderToPaid(order._id, true));
    if (res?.ok) {
      toast.success("تم تأكيد دفع الطلب بنجاح");
      dispatch(getSpecificOrder(order._id));
    } else {
      toast.error(res?.error?.message || "تعذر تحديث حالة الدفع");
    }
  };

  if (orderLoading && !order) {
    return (
      <div className="bg-white border border-slate-200/80 rounded-2xl p-16 flex flex-col items-center justify-center gap-3 text-slate-500">
        <Loader2 className="w-7 h-7 animate-spin text-emerald-600" />
        <span className="text-xs font-bold">جاري تحميل تفاصيل الطلب...</span>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-white border border-slate-200/80 rounded-2xl p-10 text-center space-y-3">
        <p className="text-sm font-bold text-slate-800">الطلب غير موجود</p>
        <button
          type="button"
          onClick={() => navigate("/admin/orders")}
          className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer"
        >
          العودة للطلبات
        </button>
      </div>
    );
  }

  const shortId = `#${String(order._id).slice(-6).toUpperCase()}`;
  const statusInfo = OrderStatusMap[order.status] || OrderStatusMap.pending;
  const paymentInfo = PaymentMethodMap[order.paymentMethodType] || {
    label: order.paymentMethodType,
    badge: "bg-slate-100",
  };
  const isPaymentLocked = Boolean(order.isPaid) || order.status === "cancelled";

  return (
    <div className="space-y-6">
      {/* Top Header & Back Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200/80 p-5 rounded-2xl shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/orders")}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
            title="رجوع للطلبات"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900">
                تفاصيل الطلب {shortId}
              </h1>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-black border ${statusInfo.color}`}
              >
                {statusInfo.label}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-bold mt-0.5 dir-ltr text-right">
              ID: {order._id}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>طباعة الفاتورة</span>
          </button>
        </div>
      </div>

      {/* Visual Order Timeline */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
        <h3 className="text-xs font-extrabold text-slate-400 uppercase mb-4">
          مسار الطلب (Order Progress)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
          <div className="flex items-center gap-3">
            <div
              className={`p-2.5 rounded-xl border ${
                order.createdAt
                  ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                  : "bg-slate-50 text-slate-400"
              }`}
            >
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">تم إنشاء الطلب</p>
              <p className="text-[11px] text-slate-400 font-bold">
                {formatDate(order.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`p-2.5 rounded-xl border ${
                order.isPaid
                  ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                  : "bg-slate-50 text-slate-400"
              }`}
            >
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">حالة الدفع</p>
              <p className="text-[11px] text-slate-400 font-bold">
                {order.isPaid
                  ? `مدفوع (${formatDate(order.paidAt)})`
                  : "في انتظار الدفع"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`p-2.5 rounded-xl border ${
                order.status === "shipped" || order.status === "delivered"
                  ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                  : "bg-slate-50 text-slate-400"
              }`}
            >
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">الشحن والتوصيل</p>
              <p className="text-[11px] text-slate-400 font-bold">
                {order.status === "shipped"
                  ? "قيد الشحن الآن"
                  : order.status === "delivered"
                    ? "تم الشحن"
                    : "لم يتم الشحن بعد"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`p-2.5 rounded-xl border ${
                order.isDelivered
                  ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                  : "bg-slate-50 text-slate-400"
              }`}
            >
              <PackageCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">استلام العميل</p>
              <p className="text-[11px] text-slate-400 font-bold">
                {order.isDelivered
                  ? formatDate(order.deliveredAt)
                  : "لم يتم التسليم"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900">
            المنتجات المطلوبة ({order.cartItems?.length || 0})
          </h3>

          <div className="divide-y divide-slate-100">
            {order.cartItems?.map((item, idx) => {
              const qty = Number(item.quantity ?? item.count ?? 1);
              const price = Number(item.price || 0);
              const prod =
                typeof item.product === "object" && item.product !== null
                  ? item.product
                  : {};
              const title = item.title || prod.title || "منتج بدون اسم";
              const image =
                item.image ||
                prod.coverImage ||
                prod.image ||
                "https://via.placeholder.com/100";

              return (
                <div
                  key={item._id || idx}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={image}
                      alt={title}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                      loading="lazy"
                    />
                    <div className="truncate">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {title}
                      </p>
                      <p className="text-[11px] text-slate-500 font-bold mt-0.5">
                        الكمية:{" "}
                        <span className="text-emerald-700 font-mono">
                          {qty}
                        </span>{" "}
                        × {formatCurrency(price)}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs font-black text-slate-900 dir-ltr">
                    {formatCurrency(qty * price)}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-xs font-bold text-slate-600 pt-3 border border-slate-200/60">
            <div className="flex justify-between">
              <span>المجموع الفرعي:</span>
              <span className="font-mono text-slate-900">
                {formatCurrency(
                  Number(order.totalOrderPrice || 0) -
                    Number(order.taxPrice || 0) -
                    Number(order.shippingPrice || 0),
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span>ضريبة القيمة المضافة (Tax):</span>
              <span className="font-mono text-slate-900">
                {formatCurrency(order.taxPrice || 0)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>تكلفة الشحن (Shipping):</span>
              <span className="font-mono text-slate-900">
                {formatCurrency(order.shippingPrice || 0)}
              </span>
            </div>
            <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
              <span>الإجمالي النهائي:</span>
              <span className="font-mono text-emerald-700 dir-ltr">
                {formatCurrency(order.totalOrderPrice || 0)}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <User className="w-4 h-4 text-emerald-600" />
              <span>بيانات العميل والتوصيل</span>
            </div>

            <div className="space-y-3 text-xs font-medium text-slate-700 border-t border-slate-100 pt-3">
              <div>
                <p className="text-[11px] text-slate-400 font-bold">
                  اسم العميل
                </p>
                <p className="font-bold text-slate-900">
                  {order.user?.name || "غير محدد"}
                </p>
              </div>

              <div>
                <p className="text-[11px] text-slate-400 font-bold">
                  رقم الهاتف
                </p>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-mono dir-ltr font-bold">
                    {order.shippingAddress?.phone || order.user?.phone || "---"}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[11px] text-slate-400 font-bold">
                  عنوان الشحن التفصيلي
                </p>
                <div className="flex items-start gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <p className="font-bold text-slate-800">
                    {order.shippingAddress?.details || "---"} -{" "}
                    {order.shippingAddress?.city} (الرمز البريدي:{" "}
                    {order.shippingAddress?.postalCode || "---"})
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <CreditCard className="w-4 h-4 text-emerald-600" />
              <span>طريقة وحالة الدفع</span>
            </div>

            <div className="space-y-3 text-xs border-t border-slate-100 pt-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-bold">طريقة الدفع:</span>
                <span className="font-bold text-slate-900">
                  {paymentInfo.label}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-bold">
                  حالة الدفع الحالية:
                </span>
                <button
                  type="button"
                  disabled={isPaymentLocked}
                  onClick={handleTogglePayment}
                  className={`px-3 py-1 rounded-full text-xs font-black border transition-all ${
                    order.isPaid
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200 opacity-85 cursor-not-allowed"
                      : order.status === "cancelled"
                        ? "bg-slate-100 text-slate-400 border-slate-200 opacity-60 cursor-not-allowed"
                        : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 cursor-pointer"
                  }`}
                >
                  {order.isPaid ? "مدفوع" : "غير مدفوع (تأكيد الدفع)"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;