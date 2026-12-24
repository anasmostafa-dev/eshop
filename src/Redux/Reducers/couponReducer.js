import {
  COUPON_LOADING,
  CREATE_COUPON,
  DELETE_COUPON,
  GET_ALL_COUPONS,
  GET_COUPONS_STATS,
  GET_COUPONS_STATS_ERROR,
  GET_COUPONS_STATS_LOADING,
  RESET_COUPON_ACTION,
  UPDATE_COUPON,
} from "../Type";

const initialState = {
  coupons: [],
  paginationResult: {
    currentPage: 1,
    limit: 50,
    numberOfPages: 1,
  },
  couponLoading: false,
  couponActionResult: null,
  couponStats: null,
  statsLoading: false,
  statsError: null,
};

export const couponReducer = (state = initialState, action) => {
  switch (action.type) {
    case COUPON_LOADING:
      return {
        ...state,
        couponLoading: true,
      };

    case GET_ALL_COUPONS:
      return {
        ...state,
        couponLoading: false,
        coupons: action.payload?.data,
        paginationResult: action.payload?.paginationResult,
      };

    case CREATE_COUPON: {
      const createdData = action.payload?.data;
      const isSuccess = Boolean(createdData?._id || createdData?.name);

      return {
        ...state,
        couponLoading: false,
        couponActionResult: {
          type: "create",
          status: isSuccess ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };
    }

    case UPDATE_COUPON: {
      const isSuccess = Boolean(action.payload?.data?._id);

      return {
        ...state,
        couponLoading: false,
        couponActionResult: {
          type: "update",
          status: isSuccess ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };
    }

    case DELETE_COUPON: {
      const hasError =
        action.payload?.status === "error" || Boolean(action.payload?.errors);

      return {
        ...state,
        couponLoading: false,
        couponActionResult: {
          type: "delete",
          status: hasError ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };
    }

    case RESET_COUPON_ACTION:
      return {
        ...state,
        couponActionResult: null,
      };

    case GET_COUPONS_STATS_LOADING:
      return {
        ...state,
        statsLoading: true,
        statsError: null,
      };

    case GET_COUPONS_STATS:
      return {
        ...state,
        couponStats: action.payload?.data || action.payload || null,
        statsLoading: false,
        statsError: null,
      };

    case GET_COUPONS_STATS_ERROR:
      return {
        ...state,
        statsLoading: false,
        statsError: action.payload,
      };

    default:
      return state;
  }
};
