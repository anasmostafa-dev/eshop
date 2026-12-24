/* eslint-disable no-case-declarations */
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

const inital = {
  brand: [],
  loading: true,
  error: null,
  brandStats: null,
  statsLoading: false,
  statsError: null,
};

const brandReducer = (state = inital, action) => {
  switch (action.type) {
    case GET_ALL_BRAND:
      return {
        ...state,
        brand: action.payload,
        loading: false,
        error: null,
      };

    case CREATE_BRAND:
      return {
        brand: action.payload,
        loading: false,
      };

    case UPDATE_BRAND:
      const updatedItem = action.payload.data || action.payload;
      return {
        ...state,
        brand: {
          ...state.brand,
          data: state.brand?.data?.map((item) =>
            item._id === updatedItem._id ? updatedItem : item,
          ),
        },
        loading: false,
      };

    case DELETE_BRAND:
      const deletedId = action.payload?._id || action.payload;

      return {
        ...state,
        brand: {
          ...state.brand,
          data: state.brand?.data?.filter((item) => item._id !== deletedId),
        },
        loading: false,
      };

    case GET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case GET_BRANDS_STATS_LOADING:
      return {
        ...state,
        statsLoading: true,
        statsError: null,
      };

    case GET_BRANDS_STATS:
      return {
        ...state,
        brandStats: action.payload?.data || action.payload || null,
        statsLoading: false,
        statsError: null,
      };

    case GET_BRANDS_STATS_ERROR:
      return {
        ...state,
        statsLoading: false,
        statsError: action.payload,
      };
    default:
      return state;
  }
};
export default brandReducer;
