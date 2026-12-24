import {
  CHANGE_USER_PASSWORD,
  CHANGE_USER_STATUS,
  CREATE_USER,
  DELETE_USER,
  GET_ALL_USERS,
  GET_USERS_STATS,
  GET_USERS_STATS_ERROR,
  GET_USERS_STATS_LOADING,
  RESET_USER_ACTION,
  UPDATE_USER,
  USER_LOADING,
} from "../Type";

const initialState = {
  users: [],
  paginationResult: null,
  userLoading: false,
  userActionResult: null,
  usersStats: null,
  statsLoading: false,
  statsError: null,
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case USER_LOADING:
      return { ...state, userLoading: true };

    case GET_ALL_USERS:
      return {
        ...state,
        userLoading: false,
        users: action.payload?.data || [],
        paginationResult: action.payload?.paginationResult || null,
        userActionResult:
          action.payload?.status === "error"
            ? { type: "get", status: "error", message: action.payload?.message }
            : null,
      };

    case CREATE_USER:
      return {
        ...state,
        userLoading: false,
        users: action.payload?.data
          ? [action.payload.data, ...state.users]
          : state.users,
        userActionResult: {
          type: "create",
          status: action.payload?.data?._id ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };

    case UPDATE_USER: {
      const updated = action.payload?.data;
      return {
        ...state,
        userLoading: false,
        users: updated
          ? state.users.map((user) =>
              user._id === updated._id ? updated : user,
            )
          : state.users,
        userActionResult: {
          type: "update",
          status: updated?._id ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };
    }

    case DELETE_USER: {
      const deletedId = action.payload?.id;
      const isSuccess = Boolean(deletedId) && !action.payload?.status;
      return {
        ...state,
        userLoading: false,
        users: isSuccess
          ? state.users.filter((user) => user._id !== deletedId)
          : state.users,
        userActionResult: {
          type: "delete",
          status: isSuccess ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };
    }

    case CHANGE_USER_PASSWORD:
      return {
        ...state,
        userLoading: false,
        userActionResult: {
          type: "password",
          status: action.payload?.data?._id ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };

    case CHANGE_USER_STATUS: {
      const updated = action.payload?.data;
      return {
        ...state,
        userLoading: false,
        users: updated
          ? state.users.map((user) =>
              user._id === updated._id ? updated : user,
            )
          : state.users,
        userActionResult: {
          type: "status",
          status: updated?._id ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };
    }

    case RESET_USER_ACTION:
      return { ...state, userActionResult: null };

    case GET_USERS_STATS_LOADING:
      return {
        ...state,
        statsLoading: true,
        statsError: null,
      };

    case GET_USERS_STATS:
      return {
        ...state,
        usersStats: action.payload?.data || action.payload || null,
        statsLoading: false,
        statsError: null,
      };

    case GET_USERS_STATS_ERROR:
      return {
        ...state,
        statsLoading: false,
        statsError: action.payload,
      };
    default:
      return state;
  }
};

export default userReducer;
