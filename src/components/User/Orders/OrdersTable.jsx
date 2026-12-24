import React, { useState } from "react";
import { Eye, ChevronDown, ChevronUp, CreditCard, Ban } from "lucide-react";
import OrderTracker from "./OrderTracker";
import { useNavigate } from "react-router-dom";

const OrdersTable = ({ orders = [], onCancelOrder }) => {
  const navigate = useNavigate();
  // للتحكم في الأكورديون المفتوح
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedOrderId((prev) => (prev === id ? null : id));
  };
  const handleCancelClick = async (orderId) => {
    if (!onCancelOrder) return;
    setCancellingId(orderId);
    await onCancelOrder(orderId);
    setCancellingId(null);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "delivered":
        return "bg-emerald-50 text-emerald-600 border-emerald-200";
      case "shipped":
        return "bg-blue-50 text-blue-600 border-blue-200";
      case "processing":
        return "bg-amber-50 text-amber-600 border-amber-200";
      case "cancelled":
        return "bg-rose-50 text-rose-600 border-rose-200";
      case "pending":
      default:
        return "bg-slate-50 text-slate-600 border-slate-200";
    }
  };

  const translateStatus = (status) => {
    const map = {
      pending: "قيد الانتظار",
      processing: "جاري التجهيز",
      shipped: "تم الشحن",
      delivered: "تم التوصيل",
      cancelled: "ملغي",
    };
    return map[status] || status;
  };

  if (!orders.length) {
    return (
      <div className="bg-white p-10 rounded-2xl border border-slate-200/80 text-center text-xs font-bold text-slate-500">
        لا توجد طلبات مسجلة حتى الآن.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-4 px-4">رقم الطلب</th>
              <th className="py-4 px-4">عدد المنتجات</th>
              <th className="py-4 px-4">سعر الطلب</th>
              <th className="py-4 px-4">التاريخ</th>
              <th className="py-4 px-4">طريقة الدفع</th>
              <th className="py-4 px-4">حالة الطلب</th>
              <th className="py-4 px-4 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs font-semibold">
            {orders.map((order) => {
              const isExpanded = expandedOrderId === order._id;
              const items = Array.isArray(order.cartItems)
                ? order.cartItems
                : [];
              const totalItems = items.reduce(
                (acc, item) => acc + (Number(item.quantity) || 1),
                0,
              );
              const canCancel = ["pending", "processing"].includes(
                order.status,
              );

              return (
                <React.Fragment key={order._id}>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4 font-mono font-bold text-slate-800">
                      #{String(order._id).slice(-8).toUpperCase()}
                    </td>

                    <td className="py-4 px-4 text-slate-600">
                      {totalItems} {totalItems > 10 ? "منتج" : "منتجات"}
                    </td>

                    <td className="py-4 px-4 font-bold text-slate-900">
                      {order.totalOrderPrice} ج.م
                    </td>

                    <td className="py-4 px-4 text-slate-500">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString(
                            "ar-EG",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            },
                          )
                        : "-"}
                    </td>

                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 text-slate-700">
                        <CreditCard size={14} className="text-slate-400" />
                        {order.paymentMethodType === "cash"
                          ? "الدفع عند الاستلام"
                          : "بطاقة ائتمان"}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full border text-[11px] font-extrabold ${getStatusBadge(
                          order.status,
                        )}`}
                      >
                        {translateStatus(order.status)}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => toggleExpand(order._id)}
                          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border transition-all text-xs font-bold ${
                            isExpanded
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                          }`}
                        >
                          <span>تتبع</span>
                          {isExpanded ? (
                            <ChevronUp size={14} />
                          ) : (
                            <ChevronDown size={14} />
                          )}
                        </button>

                        <button
                          onClick={() =>
                            navigate(`/account/orders/${order._id}`)
                          }
                          className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-100 rounded-xl transition-all text-xs font-bold"
                        >
                          <Eye size={14} />
                          <span>التفاصيل</span>
                        </button>

                        {canCancel && onCancelOrder && (
                          <button
                            disabled={cancellingId === order._id}
                            onClick={() => handleCancelClick(order._id)}
                            className="flex items-center gap-1 px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100 rounded-xl transition-all text-xs font-bold disabled:opacity-50"
                            title="إلغاء الطلب"
                          >
                            <Ban size={13} />
                            <span>
                              {cancellingId === order._id ? "جاري..." : "إلغاء"}
                            </span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>

                  {isExpanded && (
                    <tr className="bg-slate-50/40">
                      <td
                        colSpan="7"
                        className="p-4 border-t border-b border-slate-100"
                      >
                        <OrderTracker status={order.status} />
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersTable;
