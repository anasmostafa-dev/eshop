import { useEffect, useState } from "react";
import {
  MoreVertical,
  Eye,
  Printer,
  Copy,
  CheckCircle2,
  XCircle,
  PhoneCall,
  Loader2,
} from "lucide-react";
import {
  OrderStatusMap,
  PaymentMethodMap,
  formatDate,
  formatCurrency,
} from "../../Utils/orderHelpers";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";
import { useNavigate } from "react-router-dom";

const formatWhatsAppNumber = (rawPhone) => {
  if (!rawPhone) return "";
  const digitsOnly = String(rawPhone).replace(/\D/g, "");
  if (digitsOnly.startsWith("20")) return digitsOnly;
  if (digitsOnly.startsWith("01")) return `2${digitsOnly}`;
  return digitsOnly;
};

const OrdersTable = ({
  orders,
  loading,
  updatingOrderId = null,
  onSelectOrder,
  onUpdateOrderStatus,
  onUpdatePaymentStatus,
}) => {
  const [activeMenuId, setActiveMenuId] = useState(null);

  const navigate = useNavigate();
  const goToOrderDetail = (order) => {
    navigate(`/admin/orders/${order._id}`);
  };
  useEffect(() => {
    const closeMenu = () => setActiveMenuId(null);
    if (activeMenuId) {
      window.addEventListener("click", closeMenu);
    }
    return () => window.removeEventListener("click", closeMenu);
  }, [activeMenuId]);

  const toggleMenu = (id, e) => {
    e.stopPropagation();
    setActiveMenuId(activeMenuId === id ? null : id);
  };

  const copyToClipboard = async (text, e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      toast.success("تم نسخ رقم الطلب بنجاح");
    } catch {
      toast.error("تعذر نسخ رقم الطلب");
    } finally {
      setActiveMenuId(null);
    }
  };

  return (
    <>
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden relative">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/80 text-slate-500 font-extrabold uppercase">
                <th className="py-3.5 px-4">رقم الطلب</th>
                <th className="py-3.5 px-4">العميل</th>
                <th className="py-3.5 px-4">السعر الإجمالي</th>
                <th className="py-3.5 px-4">تاريخ الطلب</th>
                <th className="py-3.5 px-4">طريقة الدفع</th>
                <th className="py-3.5 px-4">حالة الدفع</th>
                <th className="py-3.5 px-4">حالة الطلب</th>
                <th className="py-3.5 px-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {loading && orders.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-12 text-center">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-500">
                      <LoadingSpinner />
                      <span>جاري تحميل الطلبات...</span>
                    </div>
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="py-12 text-center text-slate-400 font-bold"
                  >
                    لا توجد طلبات مطابقة للفلاتر المحددة.
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const isRowUpdating = updatingOrderId === order._id;
                  const shortId = `#${String(order._id || "")
                    .slice(-6)
                    .toUpperCase()}`;
                  const statusInfo =
                    OrderStatusMap[order.status] || OrderStatusMap.pending;
                  const paymentInfo = PaymentMethodMap[
                    order.paymentMethodType
                  ] || {
                    label: order.paymentMethodType,
                    badge: "bg-slate-100",
                  };
                  const whatsappPhone = formatWhatsAppNumber(
                    order.shippingAddress?.phone || order.user?.phone,
                  );
                  const isCancelled = order.status === "cancelled";
                  const isPaymentLocked =
                    Boolean(order.isPaid) || isCancelled || isRowUpdating;
                  const isStatusLocked = isCancelled || isRowUpdating;

                  return (
                    <tr
                      key={order._id}
                      onClick={() => onSelectOrder?.(order)}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                    >
                      {/* Order ID */}
                      <td className="py-3.5 px-4 font-mono font-black text-emerald-600 group-hover:underline">
                        {shortId}
                      </td>

                      {/* Customer Info */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">
                          {order.user?.name || "عميل بدون اسم"}
                        </div>
                        <div className="text-[11px] text-slate-400 dir-ltr text-right">
                          {order.shippingAddress?.phone ||
                            order.user?.phone ||
                            "-"}
                        </div>
                      </td>

                      {/* Price */}
                      <td className="py-3.5 px-4 font-black text-slate-900 text-sm dir-ltr text-right">
                        {formatCurrency(order.totalOrderPrice)}
                      </td>

                      {/* Date */}
                      <td className="py-3.5 px-4 text-slate-500 font-bold text-[11px]">
                        {formatDate(order.createdAt)}
                      </td>

                      {/* Payment Method */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${paymentInfo.badge}`}
                        >
                          {paymentInfo.label}
                        </span>
                      </td>

                      {/* Interactive Payment Status Switcher */}
                      <td
                        className="py-3.5 px-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          disabled={isPaymentLocked}
                          title={
                            order.isPaid
                              ? "تم تأكيد الدفع ولا يمكن التراجع"
                              : isCancelled
                                ? "الطلب ملغي"
                                : "تأكيد الدفع"
                          }
                          onClick={() => {
                            if (isPaymentLocked) return;
                            onUpdatePaymentStatus?.(order._id, true);
                          }}
                          className={`px-3 py-1 rounded-full text-[11px] font-black border transition-all flex items-center gap-1 ${
                            order.isPaid
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200 opacity-85 cursor-not-allowed"
                              : isCancelled
                                ? "bg-slate-100 text-slate-400 border-slate-200 opacity-60 cursor-not-allowed"
                                : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 cursor-pointer"
                          } disabled:pointer-events-none`}
                        >
                          {isRowUpdating ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : order.isPaid ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <XCircle className="w-3 h-3" />
                          )}
                          <span>{order.isPaid ? "مدفوع" : "غير مدفوع"}</span>
                        </button>
                      </td>

                      {/* Interactive Order Status Dropdown */}
                      <td
                        className="py-3.5 px-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          disabled={isStatusLocked}
                          value={order.status}
                          title={
                            isCancelled
                              ? "لا يمكن تغيير حالة طلب ملغي"
                              : "تغيير حالة الطلب"
                          }
                          onChange={(e) => {
                            if (isStatusLocked) return;
                            onUpdateOrderStatus?.(order._id, e.target.value);
                          }}
                          className={`text-[11px] font-black rounded-xl px-2.5 py-1 border outline-none transition-opacity ${
                            isCancelled
                              ? "opacity-75 cursor-not-allowed"
                              : "disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                          } ${statusInfo.color}`}
                        >
                          <option value="pending">قيد الانتظار</option>
                          <option value="processing">قيد التجهيز</option>
                          <option value="shipped">تم الشحن</option>
                          <option value="delivered">تم التسليم</option>
                          <option value="cancelled">ملغي</option>
                        </select>
                      </td>

                      {/* Actions Menu (3 Dots) */}
                      <td
                        className="py-3.5 px-4 text-center relative"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={(e) => toggleMenu(order._id, e)}
                          className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-500 transition-colors cursor-pointer"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {activeMenuId === order._id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute left-4 top-10 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-1 space-y-0.5 text-right font-bold text-slate-700"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                goToOrderDetail(order);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded-lg text-xs transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5 text-slate-500" />
                              <span>عرض التفاصيل الكاملة</span>
                            </button>

                            <button
                              type="button"
                              onClick={(e) => copyToClipboard(order._id, e)}
                              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded-lg text-xs transition-colors"
                            >
                              <Copy className="w-3.5 h-3.5 text-slate-500" />
                              <span>نسخ رقم الطلب (ID)</span>
                            </button>

                            {whatsappPhone && (
                              <a
                                href={`https://wa.me/${whatsappPhone}`}
                                target="_blank"
                                rel="noreferrer"
                                onClick={() => setActiveMenuId(null)}
                                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded-lg text-xs transition-colors text-emerald-600"
                              >
                                <PhoneCall className="w-3.5 h-3.5" />
                                <span>تواصل عبر الواتساب</span>
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                setActiveMenuId(null);
                                setTimeout(() => window.print(), 50);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded-lg text-xs transition-colors"
                            >
                              <Printer className="w-3.5 h-3.5 text-slate-500" />
                              <span>طباعة الفاتورة</span>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default OrdersTable;
