import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import OrdersFilterHeader from "./OrdersFilterHeader";
import OrdersTable from "./OrdersTable";
import {
  getAllOrders,
  updateOrderToPaid,
  updateOrderStatus,
} from "@/Redux/Actions/orderAction";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import OrdersKPIs from "./OrdersKPIs";

const Orders = () => {
  const INITIAL_FILTERS = {
    search: "",
    status: "",
    dateFrom: "",
    dateTo: "",
    minPrice: "",
    maxPrice: "",
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { orders = [], orderLoading } = useSelector(
    (state) => state.order || {},
  );
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [statsRefreshKey, setStatsRefreshKey] = useState(0);

  useEffect(() => {
    dispatch(getAllOrders(1, 50));
  }, [dispatch]);

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    setUpdatingOrderId(orderId);
    const res = await dispatch(updateOrderStatus(orderId, newStatus));
    setUpdatingOrderId(null);
    if (res?.ok) {
      toast.success("تم تحديث حالة الطلب بنجاح");
      setStatsRefreshKey((prev) => prev + 1);
    } else {
      toast.error(res?.error?.message || "تعذر تحديث حالة الطلب");
    }
  };

  const handleUpdatePaymentStatus = async (orderId, newIsPaid = true) => {
    setUpdatingOrderId(orderId);
    const res = await dispatch(updateOrderToPaid(orderId, newIsPaid));
    setUpdatingOrderId(null);
    if (res?.ok) {
      toast.success("تم تحديث حالة الدفع بنجاح");
      setStatsRefreshKey((prev) => prev + 1);
    } else {
      toast.error(res?.error?.message || "تعذر تحديث حالة الدفع");
    }
  };

  const filteredOrders = orders.filter((order) => {
    if (filters.status && order.status !== filters.status) return false;

    if (filters.search) {
      const query = filters.search.trim().toLowerCase();
      const matchId = String(order._id || "")
        .toLowerCase()
        .includes(query);
      const matchName = String(order.user?.name || "")
        .toLowerCase()
        .includes(query);
      const matchPhone = String(
        order.shippingAddress?.phone || order.user?.phone || "",
      )
        .toLowerCase()
        .includes(query);

      if (!matchId && !matchName && !matchPhone) return false;
    }

    if (filters.dateFrom) {
      const fromDate = new Date(`${filters.dateFrom}T00:00:00`);
      if (new Date(order.createdAt) < fromDate) return false;
    }

    if (filters.dateTo) {
      const toDate = new Date(`${filters.dateTo}T23:59:59.999`);
      if (new Date(order.createdAt) > toDate) return false;
    }

    const orderPrice = Number(order.totalOrderPrice || 0);
    if (filters.minPrice !== "" && orderPrice < Number(filters.minPrice)) {
      return false;
    }

    if (filters.maxPrice !== "" && orderPrice > Number(filters.maxPrice)) {
      return false;
    }

    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-black text-slate-900">
            إدارة الطلبات والمبيعات
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            متابعة ومعالجة جميع الطلبات، حركاتها المادية وحالات الشحن
          </p>
        </div>
        <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-xl self-start sm:self-auto">
          إجمالي الطلبات:{" "}
          <strong className="text-emerald-700">{filteredOrders.length}</strong>
        </span>
      </div>
      <OrdersKPIs refreshKey={statsRefreshKey} />;
      <OrdersFilterHeader
        filters={filters}
        setFilters={setFilters}
        onReset={resetFilters}
      />
      <OrdersTable
        orders={filteredOrders}
        loading={orderLoading}
        updatingOrderId={updatingOrderId}
        onSelectOrder={(order) => navigate(`/admin/orders/${order._id}`)}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdatePaymentStatus={handleUpdatePaymentStatus}
      />
    </div>
  );
};

export default Orders;
