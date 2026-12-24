import { useInsertData } from "@/hooks/useInsertData";
import { useFetchData } from "@/hooks/UseFetchData";
import { useUpdateData } from "@/hooks/UseUpdateData";
import { useDeleteData } from "@/hooks/useDeleteData";
import {
  CREATE_BRAND,
  DELETE_BRAND,
  GET_ALL_BRAND,
  GET_BRANDS_STATS,
  GET_BRANDS_STATS_ERROR,
  GET_BRANDS_STATS_LOADING,
  GET_ERROR,
  UPDATE_BRAND,
} from "../Type";

// @desc   : GET all brands
export const getAllBrand =
  (limit = 12, page = 1, keyword = "") =>
  async (dispatch) => {
    try {
      let queryString = `/api/v1/brands?limit=${limit}&page=${page}`;
      if (keyword) {
        queryString += `&keyword=${keyword}`;
      }
      const res = await useFetchData(queryString);

      dispatch({
        type: GET_ALL_BRAND,
        payload: res,
        loading: true,
      });
    } catch (err) {
      dispatch({
        type: GET_ERROR,
        payload: "ERROR" + err,
      });
    }
  };

// @desc   : Create brand
export const createBrand = (formData) => async (dispatch) => {
  try {
    const res = await useInsertData(`/api/v1/brands`, formData);

    dispatch({
      type: CREATE_BRAND,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err,
    });
  }
};

// @desc   : Update brand
export const updateBrand = (formData, id) => async (dispatch) => {
  try {
    const res = await useUpdateData(`/api/v1/brands/${id}`, formData);

    dispatch({
      type: UPDATE_BRAND,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err,
    });
    throw err;
  }
};

// @desc   : Delete brand
export const deleteBrand = (id) => async (dispatch) => {
  try {
    await useDeleteData(`/api/v1/brands/${id}`);

    dispatch({
      type: DELETE_BRAND,
      payload: id,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err,
    });
    throw err;
  }
};

// @desc   : Get brands KPIs (Admin/Manager)
export const getBrandsStats = () => async (dispatch) => {
  try {
    dispatch({
      type: GET_BRANDS_STATS_LOADING,
      loading: true,
    });

    const res = await useFetchData("/api/v1/brands/stats");

    dispatch({
      type: GET_BRANDS_STATS,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء جلب إحصائيات البراندات",
    };

    dispatch({
      type: GET_BRANDS_STATS_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};
