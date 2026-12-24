import { useEffect } from "react";

import { Loader2, Package, Truck } from "lucide-react";
import OrdersTable from "./OrdersTable";
import { useDispatch, useSelector } from "react-redux";
import { cancelOrder, getAllOrders } from "@/Redux/Actions/orderAction";
import toast from "react-hot-toast";
import AppPagination from "@/components/Utility/pagination";
import { useSearchParams } from "react-router-dom";

const Orders = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const {
    orders = [],
    paginationResult = {},
    orderLoading,
    error = null,
  } = useSelector((state) => state.order || {});

  useEffect(() => {
    dispatch(getAllOrders(page, 10));
  }, [dispatch, page]);

  const pageCount = paginationResult?.numberOfPages || 1;
  const currentPage = paginationResult?.currentPage || page;

  const handleCancelOrder = async (orderId) => {
    const res = await dispatch(cancelOrder(orderId));
    if (res?.ok) {
      toast.success("تم إلغاء الطلب بنجاح");
    } else {
      toast.error(res?.error?.message || "تعذر إلغاء الطلب");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Package className="text-blue-600" size={24} />
            <span>الطلبات</span>
          </h1>
          <p className="text-xs font-semibold text-slate-400 mt-1">
            تتبع الطلبات وعرض التفاصيل الخاصة بجميع مشترياتك.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 flex items-center gap-2">
            <Truck size={16} className="text-emerald-500" />
            <span>
              {pageCount > 1
                ? `صفحة ${currentPage} من ${pageCount} • (${orders.length} طلب)`
                : `إجمالي الطلبات: ${orders.length}`}
            </span>
          </div>
        </div>
      </div>

      {orderLoading && orders.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center gap-3 text-slate-500 text-xs font-bold">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span>جاري تحميل الطلبات...</span>
        </div>
      ) : error && orders.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl border border-rose-200 text-center space-y-3">
          <p className="text-xs font-bold text-rose-600">
            {typeof error === "string"
              ? error
              : error?.message || "تعذر تحميل الطلبات"}
          </p>
          <button
            onClick={() => dispatch(getAllOrders())}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl"
          >
            إعادة المحاولة
          </button>
        </div>
      ) : (
        <OrdersTable orders={orders} onCancelOrder={handleCancelOrder} />
      )}
      {pageCount > 1 && (
        <div className="mt-6">
          <AppPagination totalPages={pageCount} />
        </div>
      )}
    </div>
  );
};

export default Orders;
