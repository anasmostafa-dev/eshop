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
  RESET_UPDATE_PROFILE,
  RESET_VERIFY_RESET_CODE,
  UPDATE_MY_PASSWORD,
  UPDATE_USER_PROFILE,
  UPDATE_USER_PROFILE_LOADING,
  VERIFY_RESET_CODE,
} from "../Type";

const initial = {
  createUser: null,
  loginUser: null,
  user: null,
  isAuthChecked: false,
  updateProfile: null,
  updateLoading: false,
  forgotPassword: null,
  verifyResetCode: null,
  resetPassword: null,
  deactivateAccount: null,
  deactivateLoading: false,
  passwordLoading: false,
  passwordActionResult: null,
  loading: false,
};

const extractUser = (payload) => {
  if (!payload || typeof payload !== "object") return null;
  if (
    payload.errors ||
    payload.status === "error" ||
    payload.status === "fail"
  ) {
    return null;
  }
  return payload.data?.user || payload.user || payload.data || null;
};

const authReducer = (state = initial, action) => {
  switch (action.type) {
    case CREATE_USER:
      return {
        ...state,
        createUser: action.payload,
        loading: action.loading ?? false,
      };
    case RESET_CREATE_USER:
      return {
        ...state,
        createUser: null,
        loading: false,
      };

    case LOGIN_USER: {
      const payload = action.payload;
      const isSuccess =
        payload?.status === "success" || Boolean(extractUser(payload));

      return {
        ...state,
        loginUser: payload,
        user: isSuccess ? extractUser(payload) : null,
        isAccountDeactivated: false,
        loading: action.loading ?? false,
      };
    }

    case RESET_LOGIN_USER:
      return {
        ...state,
        loginUser: null,
        loading: false,
      };

    case GET_LOGGED_USER: {
      const payload = action.payload;
      const rawMessage = payload?.message || "";
      const statusCode = payload?.statusCode || payload?.error?.statusCode;
      const extracted = extractUser(payload);

      const deactivatedMsg =
        statusCode === 401 || rawMessage.toLowerCase().includes("deactivated");

      return {
        ...state,
        // لو فشل التحقق مؤقتاً ومفيش user جديد، احتفظ باللي موجود أو خليه null لو مفيش أصلاً
        user: extracted ?? state.user,
        isAccountDeactivated: Boolean(deactivatedMsg),
        isAuthChecked: true,
        loading: false,
      };
    }

    case LOGOUT_USER:
      return {
        ...state,
        user: null,
        loginUser: null,
        isAuthChecked: true,
        loading: false,
      };

    case FORGOT_PASSWORD:
      return {
        ...state,
        forgotPassword: action.payload,
        loading: action.loading ?? false,
      };

    case RESET_FORGOT_PASSWORD:
      return {
        ...state,
        forgotPassword: null,
        loading: false,
      };
    case VERIFY_RESET_CODE:
      return {
        ...state,
        verifyResetCode: action.payload,
        loading: action.loading ?? false,
      };
    case RESET_VERIFY_RESET_CODE:
      return {
        ...state,
        verifyResetCode: null,
        loading: false,
      };
    case RESET_PASSWORD:
      return {
        ...state,
        resetPassword: action.payload,
        loading: action.loading ?? false,
      };
    case CLEAR_RESET_PASSWORD:
      return {
        ...state,
        resetPassword: null,
        loading: false,
      };
    case UPDATE_USER_PROFILE_LOADING:
      return {
        ...state,
        updateLoading: true,
      };

    case UPDATE_USER_PROFILE: {
      const updatedUser = extractUser(action.payload);
      return {
        ...state,
        updateProfile: action.payload,
        user: updatedUser ? { ...state.user, ...updatedUser } : state.user,
        updateLoading: false,
      };
    }

    case RESET_UPDATE_PROFILE:
      return {
        ...state,
        updateProfile: null,
        loading: false,
      };

    case DEACTIVATE_USER_LOADING:
      return {
        ...state,
        deactivateLoading: true,
      };

    case DEACTIVATE_USER_ACCOUNT: {
      return {
        ...state,
        deactivateAccount: action.payload,
        deactivateLoading: false,
      };
    }
    case RESET_DEACTIVATE_USER:
      return {
        ...state,
        deactivateAccount: null,
        deactivateLoading: false,
      };

    case PASSWORD_LOADING:
      return {
        ...state,
        passwordLoading: true,
      };

    case UPDATE_MY_PASSWORD: {
      const isSuccess =
        action.payload?.status === "success" ||
        Boolean(action.payload?.token || action.payload?.data);

      return {
        ...state,
        passwordLoading: false,
        passwordActionResult: {
          status: isSuccess ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };
    }
    case RESET_PASSWORD_STATE:
      return {
        ...state,
        passwordActionResult: null,
      };

    default:
      return state;
  }
};

export default authReducer;
