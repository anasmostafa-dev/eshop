/* eslint-disable no-case-declarations */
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

const inital = {
  category: [],
  loading: true,
  error: null,
  categoryStats: null,
  statsLoading: false,
  statsError: null,
};

const categoryReducer = (state = inital, action) => {
  switch (action.type) {
    case GET_ALL_CATEGORY:
      return {
        ...state,
        category: action.payload,
        loading: false,
        error: null,
      };

    case CREATE_CATEGORY:
      return {
        category: action.payload,
        loading: false,
      };

    case UPDATE_CATEGORY:
      const updatedItem = action.payload.data || action.payload;
      return {
        ...state,
        category: {
          ...state.category,
          data: state.category?.data?.map((item) =>
            item._id === updatedItem._id ? updatedItem : item,
          ),
        },
        loading: false,
      };

    case DELETE_CATEGORY:
      const deletedId = action.payload?._id || action.payload;

      return {
        ...state,
        category: {
          ...state.category,
          data: state.category?.data?.filter((item) => item._id !== deletedId),
        },
        loading: false,
      };

    case GET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case GET_CATEGORIES_STATS_LOADING:
      return {
        ...state,
        statsLoading: true,
        statsError: null,
      };

    case GET_CATEGORIES_STATS:
      return {
        ...state,
        categoryStats: action.payload?.data || action.payload || null,
        statsLoading: false,
        statsError: null,
      };

    case GET_CATEGORIES_STATS_ERROR:
      return {
        ...state,
        statsLoading: false,
        statsError: action.payload,
      };
    default:
      return state;
  }
};
export default categoryReducer;
