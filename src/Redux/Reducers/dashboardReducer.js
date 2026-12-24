import {
  GET_DASHBOARD_OVERVIEW,
  GET_DASHBOARD_OVERVIEW_ERROR,
  GET_DASHBOARD_OVERVIEW_LOADING,
  GET_TOP_CATEGORIES,
  GET_TOP_CATEGORIES_ERROR,
  GET_TOP_CATEGORIES_LOADING,
} from "../Type";

const initialState = {
  overview: null,
  overviewLoading: false,
  overviewError: null,
  topCategories: [],
  topCategoriesLoading: false,
  topCategoriesError: null,
};

const dashboardReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_DASHBOARD_OVERVIEW_LOADING:
      return { ...state, overviewLoading: true, overviewError: null };
    case GET_DASHBOARD_OVERVIEW:
      return {
        ...state,
        overview: action.payload?.data || null,
        overviewLoading: false,
        overviewError: null,
      };
    case GET_DASHBOARD_OVERVIEW_ERROR:
      return {
        ...state,
        overviewLoading: false,
        overviewError: action.payload,
      };

    case GET_TOP_CATEGORIES_LOADING:
      return {
        ...state,
        topCategoriesLoading: true,
        topCategoriesError: null,
      };
    case GET_TOP_CATEGORIES:
      return {
        ...state,
        topCategories: Array.isArray(action.payload?.data)
          ? action.payload.data
          : [],
        topCategoriesLoading: false,
        topCategoriesError: null,
      };
    case GET_TOP_CATEGORIES_ERROR:
      return {
        ...state,
        topCategoriesLoading: false,
        topCategoriesError: action.payload,
      };

    default:
      return state;
  }
};

export default dashboardReducer;
