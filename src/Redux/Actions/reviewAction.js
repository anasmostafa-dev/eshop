import { useInsertData } from "@/hooks/useInsertData";
import {
  CREATE_REVIEW,
  DELETE_REVIEW,
  GET_ALL_REVIEWS,
  GET_REVIEWS_STATS,
  GET_REVIEWS_STATS_ERROR,
  GET_REVIEWS_STATS_LOADING,
  RESET_CREATE_REVIEW,
  RESET_DELETE_REVIEW,
  RESET_UPDATE_REVIEW,
  UPDATE_REVIEW,
} from "../Type";
import { useFetchData } from "@/hooks/UseFetchData";
import { useUpdateData } from "@/hooks/UseUpdateData";
import { useDeleteData } from "@/hooks/useDeleteData";

// @desc   : Add review to specific product
export const createReview = (productId, formData) => async (dispatch) => {
  try {
    const res = await useInsertData(
      `/api/v1/products/${productId}/reviews`,
      formData,
    );
    dispatch({
      type: CREATE_REVIEW,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: CREATE_REVIEW,
      payload: err?.response?.data || {
        status: "error",
        message: "حدث خطأ أثناء إرسال التقييم",
      },
      loading: false,
    });
  }
};

export const resetCreateReview = () => ({
  type: RESET_CREATE_REVIEW,
});

// @desc   : Get all reviews for a specific product
export const getAllReviews =
  (productId, query = "", page = 1, limit = 10) =>
  async (dispatch) => {
    dispatch({ type: GET_ALL_REVIEWS, payload: null, loading: true });
    try {
      const hasValidProductId =
        Boolean(productId) && productId !== "undefined" && productId !== "null";

      const baseEndpoint = hasValidProductId
        ? `/api/v1/products/${productId}/reviews`
        : `/api/v1/reviews`;

      const params = new URLSearchParams(query || "");

      const productParam = params.get("product");

      if (
        !productParam ||
        productParam === "undefined" ||
        productParam === "null"
      ) {
        params.delete("product");
      }

      if (!params.has("page")) params.set("page", page);
      if (!params.has("limit")) params.set("limit", limit);

      const queryString = params.toString();
      const endpoint = queryString
        ? `${baseEndpoint}?${queryString}`
        : baseEndpoint;

      const res = await useFetchData(endpoint);
      dispatch({
        type: GET_ALL_REVIEWS,
        payload: res,
        loading: false,
      });
    } catch (err) {
      dispatch({
        type: GET_ALL_REVIEWS,
        payload: err?.response?.data || {
          status: "error",
          message: "حدث خطأ أثناء جلب التقييمات",
        },
        loading: false,
      });
    }
  };

export const updateReview = (reviewId, formData) => async (dispatch) => {
  try {
    const res = await useUpdateData(`/api/v1/reviews/${reviewId}`, formData);
    dispatch({
      type: UPDATE_REVIEW,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: UPDATE_REVIEW,
      payload: err?.response?.data || {
        status: "error",
        message: "حدث خطأ أثناء تعديل التقييم",
      },
      loading: false,
    });
  }
};

export const resetUpdateReview = () => ({
  type: RESET_UPDATE_REVIEW,
});

export const deleteReview = (reviewId) => async (dispatch) => {
  try {
    const res = await useDeleteData(`/api/v1/reviews/${reviewId}`);
    dispatch({
      type: DELETE_REVIEW,
      payload:
        res && typeof res === "object" && Object.keys(res).length > 0
          ? { ...res, deleted: true }
          : { deleted: true, status: "success" },
      loading: false,
    });
  } catch (err) {
    // في بعض إعدادات axios/hooks لو السيرفر رجّع 204 واتعامل معاها كـ catch
    if (err?.response?.status === 204) {
      dispatch({
        type: DELETE_REVIEW,
        payload: { deleted: true, status: "success" },
        loading: false,
      });
      return;
    }

    dispatch({
      type: DELETE_REVIEW,
      payload: err?.response?.data || {
        status: "error",
        message: "حدث خطأ أثناء حذف التقييم",
      },
      loading: false,
    });
  }
};
export const resetDeleteReview = () => ({
  type: RESET_DELETE_REVIEW,
});

// @desc   : Get reviews KPIs & statistics (Admin/Manager)
export const getReviewsStats = () => async (dispatch) => {
  try {
    dispatch({
      type: GET_REVIEWS_STATS_LOADING,
      loading: true,
    });

    const res = await useFetchData("/api/v1/reviews/stats");

    dispatch({
      type: GET_REVIEWS_STATS,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء جلب إحصائيات التقييمات",
    };

    dispatch({
      type: GET_REVIEWS_STATS_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};
