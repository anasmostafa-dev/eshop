import {
  COUPON_LOADING,
  GET_ALL_COUPONS,
  CREATE_COUPON,
  UPDATE_COUPON,
  DELETE_COUPON,
  RESET_COUPON_ACTION,
  GET_COUPONS_STATS_LOADING,
  GET_COUPONS_STATS,
  GET_COUPONS_STATS_ERROR,
} from "../Type";
import { useInsertData } from "@/hooks/useInsertData";
import { useUpdateData } from "@/hooks/UseUpdateData";
import { useDeleteData } from "@/hooks/useDeleteData";
import { useFetchData } from "@/hooks/UseFetchData";

// @desc : Get all coupons (with optional page & limit)
export const getAllCoupons =
  (page = 1, limit = 50) =>
  async (dispatch) => {
    try {
      dispatch({ type: COUPON_LOADING });
      const res = await useFetchData(
        `/api/v1/coupons?page=${page}&limit=${limit}`,
      );
      dispatch({
        type: GET_ALL_COUPONS,
        payload: res,
      });
    } catch (err) {
      dispatch({
        type: GET_ALL_COUPONS,
        payload: err?.response?.data || {
          status: "error",
          message: err.message,
        },
      });
    }
  };

// @desc : Create new coupon
export const createCoupon = (body) => async (dispatch) => {
  try {
    dispatch({ type: COUPON_LOADING });
    const res = await useInsertData("/api/v1/coupons", body);
    dispatch({
      type: CREATE_COUPON,
      payload: res,
    });
  } catch (err) {
    dispatch({
      type: CREATE_COUPON,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

// @desc : Update coupon by id
export const updateCoupon = (id, body) => async (dispatch) => {
  try {
    dispatch({ type: COUPON_LOADING });
    const res = await useUpdateData(`/api/v1/coupons/${id}`, body);
    dispatch({
      type: UPDATE_COUPON,
      payload: res,
    });
  } catch (err) {
    dispatch({
      type: UPDATE_COUPON,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

// @desc : Delete coupon by id
export const deleteCoupon = (id) => async (dispatch) => {
  try {
    dispatch({ type: COUPON_LOADING });
    const res = await useDeleteData(`/api/v1/coupons/${id}`);
    dispatch({
      type: DELETE_COUPON,
      payload: res || { status: "success" },
    });
  } catch (err) {
    dispatch({
      type: DELETE_COUPON,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

export const resetCouponAction = () => ({
  type: RESET_COUPON_ACTION,
});

// @desc   : Get coupons KPIs (Admin/Manager)
export const getCouponsStats = () => async (dispatch) => {
  try {
    dispatch({
      type: GET_COUPONS_STATS_LOADING,
      loading: true,
    });

    const res = await useFetchData("/api/v1/coupons/stats");

    dispatch({
      type: GET_COUPONS_STATS,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء جلب إحصائيات الكوبونات",
    };

    dispatch({
      type: GET_COUPONS_STATS_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};
