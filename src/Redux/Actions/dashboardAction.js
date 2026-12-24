import { useFetchData } from "@/hooks/UseFetchData";
import {
  GET_DASHBOARD_OVERVIEW,
  GET_DASHBOARD_OVERVIEW_ERROR,
  GET_DASHBOARD_OVERVIEW_LOADING,
  GET_TOP_CATEGORIES,
  GET_TOP_CATEGORIES_ERROR,
  GET_TOP_CATEGORIES_LOADING,
} from "../Type";

export const getDashboardOverview = () => async (dispatch) => {
  try {
    dispatch({ type: GET_DASHBOARD_OVERVIEW_LOADING, loading: true });
    const res = await useFetchData("/api/v1/reports/dashboard");
    dispatch({ type: GET_DASHBOARD_OVERVIEW, payload: res, loading: false });
    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "تعذر جلب مؤشرات لوحة التحكم",
    };
    dispatch({
      type: GET_DASHBOARD_OVERVIEW_ERROR,
      payload: errorPayload,
      loading: false,
    });
    return { ok: false, error: errorPayload };
  }
};

export const getTopCategories =
  (limit = 5) =>
  async (dispatch) => {
    try {
      dispatch({ type: GET_TOP_CATEGORIES_LOADING, loading: true });
      const res = await useFetchData(
        `/api/v1/categories/top-selling?limit=${limit}`,
      );
      dispatch({ type: GET_TOP_CATEGORIES, payload: res, loading: false });
      return { ok: true, data: res };
    } catch (err) {
      const errorPayload = err?.response?.data || {
        status: "error",
        message: "تعذر جلب أعلى الفئات مبيعاً",
      };
      dispatch({
        type: GET_TOP_CATEGORIES_ERROR,
        payload: errorPayload,
        loading: false,
      });
      return { ok: false, error: errorPayload };
    }
  };
