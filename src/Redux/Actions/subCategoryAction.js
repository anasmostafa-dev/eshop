import { useInsertData } from "@/hooks/useInsertData";
import {
  CREATE_SUBCATEGORIES,
  DELETE_SUBCATEGORIES,
  GET_ALL_SUBCATEGORIES,
  GET_ERROR,
  GET_SUBCATEGORIES_STATS,
  GET_SUBCATEGORIES_STATS_ERROR,
  GET_SUBCATEGORIES_STATS_LOADING,
  GET_SUBCATEGORY,
  UPDATE_SUBCATEGORIES,
} from "../Type";
import { useFetchData } from "@/hooks/UseFetchData";
import { useUpdateData } from "@/hooks/UseUpdateData";
import { useDeleteData } from "@/hooks/useDeleteData";

// @desc   : GET all subCategories
export const getAllSubCategory =
  (limit = 12, page = 1, keyword = "") =>
  async (dispatch) => {
    try {
      let queryString = `/api/v1/subcategories?limit=${limit}&page=${page}`;
      if (keyword) {
        queryString += `&keyword=${keyword}`;
      }
      const res = await useFetchData(queryString);

      dispatch({
        type: GET_ALL_SUBCATEGORIES,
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

// @desc   : GET subcategories depend on selected category
export const getSubCategoriesOnCategory = (categoryId) => async (dispatch) => {
  try {
    let res = await useFetchData(
      `/api/v1/categories/${categoryId}/subcategories`,
    );

    dispatch({
      type: GET_SUBCATEGORY,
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

// @desc   : Create subCategory
export const createSubCategory = (data) => async (dispatch) => {
  try {
    const res = await useInsertData(`/api/v1/subcategories`, data);

    dispatch({
      type: CREATE_SUBCATEGORIES,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err.response,
    });
    throw err;
  }
};

// @desc   : Update subCategory
export const updateSubCategory = (data, id) => async (dispatch) => {
  try {
    const res = await useUpdateData(`/api/v1/subcategories/${id}`, data);

    dispatch({
      type: UPDATE_SUBCATEGORIES,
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

// @desc   : Delete subCategory
export const deleteSubCategory = (id) => async (dispatch) => {
  try {
    await useDeleteData(`/api/v1/subcategories/${id}`);

    dispatch({
      type: DELETE_SUBCATEGORIES,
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

export const getSubCategoriesStats = () => async (dispatch) => {
  try {
    dispatch({
      type: GET_SUBCATEGORIES_STATS_LOADING,
      loading: true,
    });

    const res = await useFetchData("/api/v1/subcategories/stats");

    dispatch({
      type: GET_SUBCATEGORIES_STATS,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء جلب إحصائيات التصنيفات الفرعية",
    };

    dispatch({
      type: GET_SUBCATEGORIES_STATS_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};
