import { useInsertData } from "@/hooks/useInsertData";
import {
  CREATE_CASH_ORDER,
  CREATE_CHECKOUT_SESSION,
  GET_ALL_ORDERS,
  GET_ORDERS_STATS,
  GET_ORDERS_STATS_ERROR,
  GET_ORDERS_STATS_LOADING,
  GET_SPECIFIC_ORDER,
  ORDER_ERROR,
  ORDER_LOADING,
  UPDATE_ORDER_SUCCESS,
} from "../Type";
import { useFetchData } from "@/hooks/UseFetchData";
import { useUpdateData } from "@/hooks/UseUpdateData";

// @desc : Create cash order for logged user cart
export const createCashOrder =
  (cartId, { addressId, shippingAddress, notes } = {}) =>
  async (dispatch) => {
    try {
      dispatch({ type: ORDER_LOADING });
      const body = {};
      if (addressId) body.addressId = addressId;
      if (shippingAddress) body.shippingAddress = shippingAddress;
      if (notes?.trim()) body.notes = notes.trim();

      const res = await useInsertData(`/api/v1/orders/${cartId}`, body);
      dispatch({ type: CREATE_CASH_ORDER, payload: res });
      dispatch({ type: "RESET_CART" });
      return { ok: true, data: res };
    } catch (err) {
      const errorData = err?.response?.data || {
        message: "تعذر إتمام الطلب، حاول مرة أخرى",
      };
      dispatch({ type: ORDER_ERROR, payload: errorData });
      return { ok: false, error: errorData };
    }
  };

// @desc : Create checkout session (Online payment)
export const createCheckoutSession =
  (cartId, { addressId, shippingAddress } = {}) =>
  async (dispatch) => {
    try {
      const params = {};
      if (addressId) params.addressId = addressId;
      if (shippingAddress) {
        params.details = shippingAddress.details;
        params.phone = shippingAddress.phone;
        params.city = shippingAddress.city;
        if (shippingAddress.postalCode) {
          params.postalCode = shippingAddress.postalCode;
        }
      }
      dispatch({ type: ORDER_LOADING });
      const res = await useFetchData(
        `/api/v1/orders/checkout-session/${cartId}`,
        { params },
      );
      dispatch({ type: CREATE_CHECKOUT_SESSION, payload: res });
      return { ok: true, data: res };
    } catch (err) {
      const errorData = err?.response?.data || {
        message: "تعذر بدء جلسة الدفع الإلكتروني",
      };
      dispatch({ type: ORDER_ERROR, payload: errorData });
      return { ok: false, error: errorData };
    }
  };

// @desc : Get all orders / logged user orders
export const getAllOrders =
  (page = 1, limit = 10) =>
  async (dispatch) => {
    try {
      dispatch({ type: ORDER_LOADING });
      const res = await useFetchData(
        `/api/v1/orders?page=${page}&limit=${limit}`,
      );
      dispatch({ type: GET_ALL_ORDERS, payload: res });
      return { ok: true, data: res };
    } catch (err) {
      const errorData = err?.response?.data || {
        message: "تعذر جلب الطلبات",
      };
      dispatch({ type: ORDER_ERROR, payload: errorData });
      return { ok: false, error: errorData };
    }
  };

// @desc : Get specific order by id
export const getSpecificOrder = (orderId) => async (dispatch) => {
  try {
    dispatch({ type: ORDER_LOADING });
    const res = await useFetchData(`/api/v1/orders/${orderId}`);
    dispatch({ type: GET_SPECIFIC_ORDER, payload: res });
    return { ok: true, data: res };
  } catch (err) {
    const errorData = err?.response?.data || {
      message: "تعذر جلب تفاصيل الطلب",
    };
    dispatch({ type: ORDER_ERROR, payload: errorData });
    return { ok: false, error: errorData };
  }
};

// @desc : Cancel order
export const cancelOrder = (orderId) => async (dispatch) => {
  try {
    dispatch({ type: ORDER_LOADING });
    const res = await useUpdateData(`/api/v1/orders/${orderId}/cancle`, {});
    dispatch({ type: UPDATE_ORDER_SUCCESS, payload: res });
    return { ok: true, data: res };
  } catch (err) {
    const errorData = err?.response?.data || {
      message: "تعذر إلغاء الطلب",
    };
    dispatch({ type: ORDER_ERROR, payload: errorData });
    return { ok: false, error: errorData };
  }
};

// 6. Admin: Mark Order as Paid (PUT /api/v1/orders/:id/pay)
export const updateOrderToPaid = (orderId) => async (dispatch) => {
  try {
    dispatch({ type: ORDER_LOADING });
    const res = await useUpdateData(`/api/v1/orders/${orderId}/pay`, {});
    dispatch({ type: UPDATE_ORDER_SUCCESS, payload: res });
    return { ok: true, data: res };
  } catch (err) {
    const errorData = err?.response?.data || {
      message: "تعذر تحديث حالة الدفع",
    };
    dispatch({ type: ORDER_ERROR, payload: errorData });
    return { ok: false, error: errorData };
  }
};

// 7. Admin: Update Order Status (PUT /api/v1/orders/:id/status)
export const updateOrderStatus = (orderId, status) => async (dispatch) => {
  try {
    dispatch({ type: ORDER_LOADING });
    const res = await useUpdateData(`/api/v1/orders/${orderId}/status`, {
      status,
    });
    dispatch({ type: UPDATE_ORDER_SUCCESS, payload: res });
    return { ok: true, data: res };
  } catch (err) {
    const errorData = err?.response?.data || {
      message: "تعذر تحديث حالة الطلب",
    };
    dispatch({ type: ORDER_ERROR, payload: errorData });
    return { ok: false, error: errorData };
  }
};

// @desc   : Get orders KPIs & statistics (Admin/Manager)
export const getOrdersStats = () => async (dispatch) => {
  try {
    dispatch({
      type: GET_ORDERS_STATS_LOADING,
      loading: true,
    });

    const res = await useFetchData("/api/v1/orders/stats");

    dispatch({
      type: GET_ORDERS_STATS,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء جلب إحصائيات الطلبات",
    };

    dispatch({
      type: GET_ORDERS_STATS_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};
