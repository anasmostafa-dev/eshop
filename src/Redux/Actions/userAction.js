import { useInsertData } from "@/hooks/useInsertData";
import { useFetchData } from "@/hooks/UseFetchData";
import { useUpdateData } from "@/hooks/UseUpdateData";
import { useDeleteData } from "@/hooks/useDeleteData";
import {
  CHANGE_USER_PASSWORD,
  CHANGE_USER_STATUS,
  CREATE_USER,
  DELETE_USER,
  GET_ALL_USERS,
  GET_USERS_STATS,
  GET_USERS_STATS_ERROR,
  GET_USERS_STATS_LOADING,
  UPDATE_USER,
  USER_LOADING,
} from "../Type";

export const getAllUsers =
  (page = 1, limit = 15) =>
  async (dispatch) => {
    dispatch({ type: USER_LOADING });
    try {
      const res = await useFetchData(
        `/api/v1/users?page=${page}&limit=${limit}`,
      );
      dispatch({ type: GET_ALL_USERS, payload: res });
    } catch (err) {
      dispatch({
        type: GET_ALL_USERS,
        payload: err?.response?.data || {
          status: "error",
          message: err.message,
        },
      });
    }
  };

export const createUser = (body) => async (dispatch) => {
  dispatch({ type: USER_LOADING });
  try {
    const res = await useInsertData("/api/v1/users", body);
    dispatch({ type: CREATE_USER, payload: res });
  } catch (err) {
    dispatch({
      type: CREATE_USER,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

export const updateUser = (id, body) => async (dispatch) => {
  dispatch({ type: USER_LOADING });
  try {
    const res = await useUpdateData(`/api/v1/users/${id}`, body);
    dispatch({ type: UPDATE_USER, payload: res });
  } catch (err) {
    dispatch({
      type: UPDATE_USER,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

export const deleteUser = (id) => async (dispatch) => {
  dispatch({ type: USER_LOADING });
  try {
    await useDeleteData(`/api/v1/users/${id}`);
    dispatch({ type: DELETE_USER, payload: { id } });
  } catch (err) {
    dispatch({
      type: DELETE_USER,
      payload: err?.response?.data || {
        status: "error",
        message: err.message,
        id,
      },
    });
  }
};

export const changeUserPassword = (id, password) => async (dispatch) => {
  dispatch({ type: USER_LOADING });
  try {
    const res = await useUpdateData(`/api/v1/users/changepassword/${id}`, {
      password,
      passwordConfirm: password,
    });
    dispatch({ type: CHANGE_USER_PASSWORD, payload: res });
  } catch (err) {
    dispatch({
      type: CHANGE_USER_PASSWORD,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

export const changeUserStatus = (id, isActive) => async (dispatch) => {
  dispatch({ type: USER_LOADING });
  try {
    const res = await useUpdateData(`/api/v1/users/changeStatus/${id}`, {
      isActive,
    });
    dispatch({ type: CHANGE_USER_STATUS, payload: res });
  } catch (err) {
    dispatch({
      type: CHANGE_USER_STATUS,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

// @desc   : Get users KPIs (Admin/Manager)
export const getUsersStats = () => async (dispatch) => {
  try {
    dispatch({
      type: GET_USERS_STATS_LOADING,
      loading: true,
    });

    const res = await useFetchData("/api/v1/users/stats");

    dispatch({
      type: GET_USERS_STATS,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء جلب إحصائيات المستخدمين",
    };

    dispatch({
      type: GET_USERS_STATS_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};
