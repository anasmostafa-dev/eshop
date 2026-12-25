import { useInsertData } from "@/hooks/useInsertData";
import {
  CREATE_CATEGORY,
  DELETE_CATEGORY,
  GET_ALL_CATEGORY,
  GET_CATEGORIES_STATS,
  GET_CATEGORIES_STATS_ERROR,
  GET_CATEGORIES_STATS_LOADING,
  GET_ERROR,
  UPDATE_CATEGORY,
} from "../Type";
import { useFetchData } from "@/hooks/UseFetchData";
import { useUpdateData } from "@/hooks/UseUpdateData";
import { useDeleteData } from "@/hooks/useDeleteData";

// @desc   : GET all categories
export const getAllCategory =
  (limit = 12, page = 1, keyword = "") =>
  async (dispatch) => {
    try {
      let queryString = `/api/v1/categories?limit=${limit}&page=${page}`;
      if (keyword) {
        queryString += `&keyword=${keyword}`;
      }
      const res = await useFetchData(queryString);

      dispatch({
        type: GET_ALL_CATEGORY,
        payload: res,
        loading: false,
      });
    } catch (err) {
      dispatch({
        type: GET_ERROR,
        payload: err?.response?.data || err?.message || String(err),
        loading: false,
      });
    }
  };

// @desc   : Create category
export const createCategory = (formData) => async (dispatch) => {
  try {
    const res = await useInsertData(`/api/v1/categories`, formData);

    dispatch({
      type: CREATE_CATEGORY,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err,
    });
  }
};

// @desc   : Update category
export const updateCategory = (formData, id) => async (dispatch) => {
  try {
    const res = await useUpdateData(`/api/v1/categories/${id}`, formData);

    dispatch({
      type: UPDATE_CATEGORY,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err,
    });
    throw err;
  }
};

// @desc   : Delete category
export const deleteCategory = (id) => async (dispatch) => {
  try {
    await useDeleteData(`/api/v1/categories/${id}`);

    dispatch({
      type: DELETE_CATEGORY,
      payload: id,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err,
    });
    throw err;
  }
};

// @desc   : Get categories KPIs (Admin/Manager)
export const getCategoriesStats = () => async (dispatch) => {
  try {
    dispatch({
      type: GET_CATEGORIES_STATS_LOADING,
      loading: true,
    });

    const res = await useFetchData("/api/v1/categories/stats");

    dispatch({
      type: GET_CATEGORIES_STATS,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء جلب إحصائيات التصنيفات",
    };

    dispatch({
      type: GET_CATEGORIES_STATS_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};
