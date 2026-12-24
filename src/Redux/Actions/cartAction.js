import { useFetchData } from "@/hooks/UseFetchData";
import {
  ADD_TO_CART_FAIL,
  ADD_TO_CART_SUCCESS,
  APPLY_COUPON_CART,
  CART_ACTION_FAIL,
  CART_ACTION_SUCCESS,
  GET_LOGGED_USER_CART,
  OPTIMISTIC_ADD_TO_CART,
  OPTIMISTIC_CLEAR_CART,
  OPTIMISTIC_REMOVE_CART_ITEM,
  OPTIMISTIC_UPDATE_CART_QTY,
  REMOVE_COUPON_CART,
} from "../Type";
import { useInsertData } from "@/hooks/useInsertData";
import { useUpdateData } from "@/hooks/UseUpdateData";
import { useDeleteData } from "@/hooks/useDeleteData";

export const getLoggedUserCart = () => async (dispatch) => {
  try {
    const res = await useFetchData("/api/v1/cart");
    dispatch({
      type: GET_LOGGED_USER_CART,
      payload: res,
    });
  } catch (err) {
    dispatch({
      type: GET_LOGGED_USER_CART,
      payload: err?.response?.data || null,
    });
  }
};

// @desc : Add product to cart with Optimistic UI
export const addToCartOptimistic =
  ({ product, color = "", quantity = 1 }) =>
  async (dispatch) => {
    // 1. تحديث لحظي للواجهة فوراً (0ms latency)
    dispatch({
      type: OPTIMISTIC_ADD_TO_CART,
      payload: { product, color, quantity },
    });

    try {
      const body = {
        productId: product._id,
        quantity,
      };
      if (color) body.color = color;
      // 2. إرسال الطلب الفعلي للسيرفر في الخلفية
      const res = await useInsertData("/api/v1/cart", body);

      // 3. مزامنة السلة بالبيانات الرسمية من الباك إند
      dispatch({
        type: ADD_TO_CART_SUCCESS,
        payload: res,
      });

      return { ok: true, data: res };
    } catch (err) {
      const errorData = err?.response?.data || {
        message: "تعذر إضافة المنتج للسلة",
      };

      // 4. التراجع (Rollback) لو السيرفر رفض الطلب
      dispatch({
        type: ADD_TO_CART_FAIL,
        payload: errorData,
      });

      return { ok: false, error: errorData };
    }
  };

export const updateCartItemQuantityOptimistic =
  (itemId, quantity) => async (dispatch) => {
    if (quantity < 1) return { ok: false };

    dispatch({
      type: OPTIMISTIC_UPDATE_CART_QTY,
      payload: { itemId, quantity },
    });

    try {
      const res = await useUpdateData(`/api/v1/cart/${itemId}`, { quantity });
      dispatch({ type: CART_ACTION_SUCCESS, payload: res });
      return { ok: true, data: res };
    } catch (err) {
      const errorData = err?.response?.data || {
        message: "تعذر تحديث الكمية",
      };
      dispatch({ type: CART_ACTION_FAIL, payload: errorData });
      return { ok: false, error: errorData };
    }
  };

export const removeCartItemOptimistic = (itemId) => async (dispatch) => {
  dispatch({
    type: OPTIMISTIC_REMOVE_CART_ITEM,
    payload: { itemId },
  });

  try {
    const res = await useDeleteData(`/api/v1/cart/${itemId}`);
    dispatch({ type: CART_ACTION_SUCCESS, payload: res });
    return { ok: true, data: res };
  } catch (err) {
    const errorData = err?.response?.data || {
      message: "تعذر حذف العنصر من السلة",
    };
    dispatch({ type: CART_ACTION_FAIL, payload: errorData });
    return { ok: false, error: errorData };
  }
};

export const clearCartOptimistic = () => async (dispatch) => {
  dispatch({ type: OPTIMISTIC_CLEAR_CART });

  try {
    const res = await useDeleteData("/api/v1/cart");
    dispatch({
      type: CART_ACTION_SUCCESS,
      payload: res || {
        data: { cartItems: [], totalCartPrice: 0 },
        summary: { numOfCartItems: 0, totalQuantity: 0 },
      },
    });
    return { ok: true, data: res };
  } catch (err) {
    const errorData = err?.response?.data || {
      message: "تعذر تفريغ السلة",
    };
    dispatch({ type: CART_ACTION_FAIL, payload: errorData });
    return { ok: false, error: errorData };
  }
};

export const applyCouponToCart = (coupon) => async (dispatch) => {
  try {
    const res = await useUpdateData("/api/v1/cart/applyCoupon", {
      coupon,
    });
    dispatch({ type: APPLY_COUPON_CART, payload: res });
    return { ok: true, data: res };
  } catch (err) {
    const errorData = err?.response?.data || {
      message: "الكوبون غير صالح أو منتهي الصلاحية",
    };
    return { ok: false, error: errorData };
  }
};

export const removeCouponFromCart = () => async (dispatch) => {
  try {
    const res = await useDeleteData("/api/v1/cart/coupon");
    dispatch({ type: REMOVE_COUPON_CART, payload: res });
    return { ok: true, data: res };
  } catch (err) {
    const errorData = err?.response?.data || {
      message: "تعذر إلغاء الكوبون",
    };
    return { ok: false, error: errorData };
  }
};
