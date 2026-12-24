import {
  CREATE_REVIEW,
  DELETE_REVIEW,
  GET_ALL_REVIEWS,
  GET_REVIEWS_STATS,
  GET_REVIEWS_STATS_ERROR,
  GET_REVIEWS_STATS_LOADING,
  RESET_CREATE_REVIEW,
  RESET_DELETE_REVIEW,
  RESET_UPDATE_REVIEW,
  UPDATE_REVIEW,
} from "../Type";

const initial = {
  createReview: null,
  allReviews: null,
  loading: false,
};

const reviewReducer = (state = initial, action) => {
  switch (action.type) {
    case GET_ALL_REVIEWS:
      return {
        ...state,
        allReviews: action.payload,
        loading: action.loading ?? false,
      };
    case CREATE_REVIEW:
      return {
        ...state,
        createReview: action.payload,
        loading: action.loading ?? false,
      };
    case RESET_CREATE_REVIEW:
      return {
        ...state,
        createReview: null,
        loading: false,
      };
    case UPDATE_REVIEW:
      return {
        ...state,
        updateReview: action.payload,
        loading: action.loading ?? false,
      };
    case RESET_UPDATE_REVIEW:
      return {
        ...state,
        updateReview: null,
        loading: false,
      };
    case DELETE_REVIEW:
      return {
        ...state,
        deleteReview: action.payload,
        loading: action.loading ?? false,
      };
    case RESET_DELETE_REVIEW:
      return {
        ...state,
        deleteReview: null,
        loading: false,
      };

    case GET_REVIEWS_STATS_LOADING:
      return {
        ...state,
        statsLoading: true,
        statsError: null,
      };

    case GET_REVIEWS_STATS:
      return {
        ...state,
        reviewStats: action.payload?.data || action.payload || null,
        statsLoading: false,
        statsError: null,
      };

    case GET_REVIEWS_STATS_ERROR:
      return {
        ...state,
        statsLoading: false,
        statsError: action.payload,
      };
    default:
      return state;
  }
};

export default reviewReducer;
