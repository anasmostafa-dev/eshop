/* eslint-disable no-case-declarations */
import {
  CREATE_PRODUCT,
  DELETE_PRODUCT,
  GET_ALL_PRODUCTS,
  GET_ALL_PRODUCTS_ERROR,
  GET_ALL_PRODUCTS_LOADING,
  GET_ONE_PRODUCT,
  GET_ONE_PRODUCT_ERROR,
  GET_ONE_PRODUCT_LOADING,
  GET_BEST_SELLER,
  GET_CHILD_CLOTHES,
  GET_ERROR,
  GET_LATEST,
  GET_LESS_THAN_200,
  GET_MEN_CLOTHES,
  GET_TOP_RATED,
  GET_WOMEN_CLOTHES,
  SET_PRODUCT_LOADING,
  UPDATE_PRODUCT,
  GET_PRODUCTS_STATS_LOADING,
  GET_PRODUCTS_STATS,
  GET_PRODUCTS_STATS_ERROR,
  GET_INVENTORY_STATS_LOADING,
  GET_INVENTORY_STATS,
  GET_INVENTORY_STATS_ERROR,
} from "../Type";

const inital = {
  products: [],
  productsRequestId: null,
  oneProduct: null,
  oneProductRequestId: null,
  oneProductLoading: true,
  oneProductError: null,
  bestSeller: [],
  topRated: [],
  latest: [],
  lessThan200: [],
  menClothes: [],
  womenClothes: [],
  childClothes: [],
  loadingByType: {
    products: true,
    bestSeller: true,
    topRated: true,
    latest: true,
    menClothes: true,
    womenClothes: true,
    childClothes: true,
  },
  productStats: null,
  statsLoading: false,
  statsError: null,
  loading: true,
  error: null,
  inventoryStats: null,
  inventoryStatsLoading: false,
  inventoryStatsError: null,
};

const productReducer = (state = inital, action) => {
  switch (action.type) {
    case GET_PRODUCTS_STATS_LOADING:
      return {
        ...state,
        statsLoading: true,
        statsError: null,
      };

    case SET_PRODUCT_LOADING:
      return {
        ...state,
        loadingByType: {
          ...state.loadingByType,
          [action.payload.key]: action.payload.loading,
        },
      };

    case GET_ALL_PRODUCTS_LOADING:
      return {
        ...state,
        productsRequestId: action.payload,
        loading: true,
        error: null,
        loadingByType: { ...state.loadingByType, products: true },
      };

    // cases for different sections for products collection
    case GET_ALL_PRODUCTS:
      if (action.meta?.requestId !== state.productsRequestId) return state;
      return {
        ...state,
        products: action.payload,
        loadingByType: { ...state.loadingByType, products: false },
        loading: false,
        error: null,
      };

    case GET_ALL_PRODUCTS_ERROR:
      if (action.meta?.requestId !== state.productsRequestId) return state;
      return {
        ...state,
        loading: false,
        error: action.payload,
        loadingByType: { ...state.loadingByType, products: false },
      };

    case GET_PRODUCTS_STATS:
      return {
        ...state,
        productStats: action.payload?.data || null,
        statsLoading: false,
        statsError: null,
      };

    case GET_PRODUCTS_STATS_ERROR:
      return {
        ...state,
        statsLoading: false,
        statsError: action.payload,
      };

    case GET_ONE_PRODUCT_LOADING:
      return {
        ...state,
        oneProduct: null,
        oneProductRequestId: action.payload,
        oneProductLoading: true,
        oneProductError: null,
      };

    case GET_ONE_PRODUCT:
      if (action.meta?.id !== state.oneProductRequestId) return state;
      return {
        ...state,
        oneProduct: action.payload,
        oneProductLoading: false,
        oneProductError: null,
      };

    case GET_ONE_PRODUCT_ERROR:
      if (action.payload?.id !== state.oneProductRequestId) return state;
      return {
        ...state,
        oneProduct: null,
        oneProductLoading: false,
        oneProductError: action.payload.message,
      };

    case GET_BEST_SELLER:
      return {
        ...state,
        bestSeller: action.payload,
        loadingByType: { ...state.loadingByType, bestSeller: false },
        loading: false,
        error: null,
      };

    case GET_TOP_RATED:
      return {
        ...state,
        topRated: action.payload,
        loadingByType: { ...state.loadingByType, topRated: false },
        loading: false,
        error: null,
      };
    case GET_LATEST:
      return {
        ...state,
        latest: action.payload,
        loadingByType: { ...state.loadingByType, latest: false },
        loading: false,
        error: null,
      };
    case GET_LESS_THAN_200:
      return {
        ...state,
        lessThan200: action.payload,
        loading: false,
        error: null,
      };
    case GET_MEN_CLOTHES:
      return {
        ...state,
        menClothes: action.payload,
        loadingByType: { ...state.loadingByType, menClothes: false },
        loading: false,
        error: null,
      };
    case GET_WOMEN_CLOTHES:
      return {
        ...state,
        womenClothes: action.payload,
        loadingByType: { ...state.loadingByType, womenClothes: false },
        loading: false,
        error: null,
      };
    case GET_CHILD_CLOTHES:
      return {
        ...state,
        childClothes: action.payload,
        loadingByType: { ...state.loadingByType, childClothes: false },
        loading: false,
        error: null,
      };

    case CREATE_PRODUCT:
      return {
        ...state,
        loading: false,
      };

    case UPDATE_PRODUCT:
      const updatedItem = action.payload?.data || action.payload;
      return {
        ...state,
        products: {
          ...state.products,
          data: state.products?.data?.map((item) =>
            item._id === updatedItem._id ? updatedItem : item,
          ),
        },
        loading: false,
      };

    case DELETE_PRODUCT:
      const deletedId = action.payload?._id || action.payload;
      return {
        ...state,
        products: {
          ...state.products,
          data: state.products?.data?.filter((item) => item._id !== deletedId),
        },
        loading: false,
      };

    case GET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case GET_INVENTORY_STATS_LOADING:
      return {
        ...state,
        inventoryStatsLoading: true,
        inventoryStatsError: null,
      };

    case GET_INVENTORY_STATS:
      return {
        ...state,
        inventoryStats: action.payload?.data || action.payload || null,
        inventoryStatsLoading: false,
        inventoryStatsError: null,
      };

    case GET_INVENTORY_STATS_ERROR:
      return {
        ...state,
        inventoryStatsLoading: false,
        inventoryStatsError: action.payload,
      };
    default:
      return state;
  }
};
export default productReducer;
