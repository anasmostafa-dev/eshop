/* eslint-disable no-case-declarations */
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

const inital = {
  subcategory: [],
  loading: true,
  error: null,
  subCategoryStats: null,
  statsLoading: false,
  statsError: null,
};

const subCategoryReducer = (state = inital, action) => {
  switch (action.type) {
    case GET_ALL_SUBCATEGORIES:
    case GET_SUBCATEGORY:
      return {
        ...state,
        subcategory: action.payload,
        loading: false,
        error: null,
      };

    case CREATE_SUBCATEGORIES:
      return {
        ...state,
        loading: false,
      };

    case UPDATE_SUBCATEGORIES:
      const updatedItem = action.payload?.data || action.payload;
      return {
        ...state,
        subcategory: {
          ...state.subcategory,
          data: state.subcategory?.data?.map((item) =>
            item._id === updatedItem._id ? updatedItem : item,
          ),
        },
        loading: false,
      };

    case DELETE_SUBCATEGORIES:
      const deletedId = action.payload?._id || action.payload;

      return {
        ...state,
        subcategory: {
          ...state.subcategory,
          data: state.subcategory?.data?.filter(
            (item) => item._id !== deletedId,
          ),
        },
        loading: false,
      };

    case GET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case GET_SUBCATEGORIES_STATS_LOADING:
      return {
        ...state,
        statsLoading: true,
        statsError: null,
      };

    case GET_SUBCATEGORIES_STATS:
      return {
        ...state,
        subCategoryStats: action.payload?.data || action.payload || null,
        statsLoading: false,
        statsError: null,
      };

    case GET_SUBCATEGORIES_STATS_ERROR:
      return {
        ...state,
        statsLoading: false,
        statsError: action.payload,
      };
    default:
      return state;
  }
};
export default subCategoryReducer;
