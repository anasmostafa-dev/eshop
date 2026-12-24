import { useInsertData } from "@/hooks/useInsertData";
import {
  CLEAR_RESET_PASSWORD,
  CREATE_USER,
  DEACTIVATE_USER_ACCOUNT,
  DEACTIVATE_USER_LOADING,
  FORGOT_PASSWORD,
  GET_LOGGED_USER,
  LOGIN_USER,
  LOGOUT_USER,
  PASSWORD_LOADING,
  RESET_CREATE_USER,
  RESET_DEACTIVATE_USER,
  RESET_FORGOT_PASSWORD,
  RESET_LOGIN_USER,
  RESET_PASSWORD,
  RESET_PASSWORD_STATE,
  RESET_VERIFY_RESET_CODE,
  UPDATE_MY_PASSWORD,
  UPDATE_USER_PROFILE,
  UPDATE_USER_PROFILE_LOADING,
  VERIFY_RESET_CODE,
} from "../Type";
import { useFetchData } from "@/hooks/UseFetchData";
import { useUpdateData } from "@/hooks/UseUpdateData";

// @desc   : Create user
export const createUser = (formData) => async (dispatch) => {
  try {
    const res = await useInsertData(`/api/v1/auth/signup`, formData);

    dispatch({
      type: CREATE_USER,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: CREATE_USER,
      payload: err.response?.data || err.response || err.message,
      loading: false,
    });
    throw err;
  }
};

export const resetCreateUser = () => ({
  type: RESET_CREATE_USER,
});

// @desc   : Login user
export const loginUser = (formData) => async (dispatch) => {
  try {
    const res = await useInsertData("/api/v1/auth/login", formData);

    dispatch({
      type: LOGIN_USER,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: LOGIN_USER,
      payload: err.response?.data || err.response || err.message,
      loading: false,
    });
  }
};

export const resetLoginUser = () => ({
  type: RESET_LOGIN_USER,
});

// @desc   : Get current logged-in user data
export const getLoggedUser = (data) => async (dispatch) => {
  try {
    const res = await useFetchData("/api/v1/users/getMe", data);

    dispatch({
      type: GET_LOGGED_USER,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: GET_LOGGED_USER,
      payload: err?.response?.data || {
        statusCode: err?.response?.status,
        message: err?.message || "",
      },
      loading: false,
    });
    throw err;
  }
};

// @desc : Update logged user data (and/or image)
export const updateUserProfile = (data) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_USER_PROFILE_LOADING });
    const res = await useUpdateData("/api/v1/users/updateMe", data);

    dispatch({
      type: UPDATE_USER_PROFILE,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: UPDATE_USER_PROFILE,
      payload: err?.response?.data || {
        status: "error",
        message: "حدث خطأ أثناء تحديث البيانات",
      },
      loading: false,
    });
  }
};

// @desc   : Logout user & clear HttpOnly cookie on server
export const logoutUser = () => async (dispatch) => {
  try {
    await useFetchData("/api/v1/auth/logout");
  } catch (err) {
    console.error("Logout request error:", err);
  } finally {
    dispatch({ type: LOGOUT_USER });
  }
};

// @desc   : Send reset code to user email
export const forgotPassword = (data) => async (dispatch) => {
  try {
    const res = await useInsertData(`/api/v1/auth/forgotPassword`, data);

    dispatch({
      type: FORGOT_PASSWORD,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: FORGOT_PASSWORD,
      payload: err?.response?.data || {
        status: "error",
        message: "حدث خطأ أثناء إرسال رمز التحقق",
      },
      loading: false,
    });
    throw err;
  }
};

export const resetForgotPassword = () => ({
  type: RESET_FORGOT_PASSWORD,
});

// @desc   : Verify 6-digit password reset code
export const verifyResetCode = (data) => async (dispatch) => {
  try {
    const res = await useInsertData("/api/v1/auth/verifyResetCode", data);
    dispatch({
      type: VERIFY_RESET_CODE,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: VERIFY_RESET_CODE,
      payload: err?.response?.data || {
        status: "error",
        message: "رمز التحقق غير صحيح أو منتهي الصلاحية",
      },
      loading: false,
    });
  }
};

export const resetVerifyResetCode = () => ({
  type: RESET_VERIFY_RESET_CODE,
});

// @desc   : Reset user password using email and newPassword
export const resetPassword = (formData) => async (dispatch) => {
  try {
    const res = await useUpdateData("/api/v1/auth/resetPassword", formData);
    dispatch({
      type: RESET_PASSWORD,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: RESET_PASSWORD,
      payload: err?.response?.data || {
        status: "error",
        message: "حدث خطأ أثناء تعيين كلمة المرور الجديدة",
      },
      loading: false,
    });
  }
};

export const clearResetPassword = () => ({
  type: CLEAR_RESET_PASSWORD,
});

// @desc : Deactivate logged user account (Soft Delete)
export const deactivateUserAccount = () => async (dispatch) => {
  try {
    dispatch({ type: DEACTIVATE_USER_LOADING });

    const res = await useUpdateData("/api/v1/users/deactivateMe");

    dispatch({
      type: DEACTIVATE_USER_ACCOUNT,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: DEACTIVATE_USER_ACCOUNT,
      payload: err?.response?.data || {
        status: "error",
        message: "حدث خطأ أثناء إلغاء تفعيل الحساب",
      },
      loading: false,
    });
  }
};

export const resetDeactivateUser = () => ({
  type: RESET_DEACTIVATE_USER,
});

// @desc : Update logged user password
export const updateMyPassword = (body) => async (dispatch) => {
  try {
    dispatch({ type: PASSWORD_LOADING });
    const res = await useUpdateData("/api/v1/users/updateMyPassword", body);
    dispatch({
      type: UPDATE_MY_PASSWORD,
      payload: res,
    });
  } catch (err) {
    dispatch({
      type: UPDATE_MY_PASSWORD,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

export const resetPasswordState = () => ({
  type: RESET_PASSWORD_STATE,
});
