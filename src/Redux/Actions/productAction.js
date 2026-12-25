import { useFetchData } from "@/hooks/UseFetchData";
import {
  CREATE_PRODUCT,
  DELETE_PRODUCT,
  GET_ALL_PRODUCTS,
  GET_ALL_PRODUCTS_ERROR,
  GET_ALL_PRODUCTS_LOADING,
  GET_BEST_SELLER,
  GET_CHILD_CLOTHES,
  GET_ERROR,
  GET_INVENTORY_STATS,
  GET_INVENTORY_STATS_ERROR,
  GET_INVENTORY_STATS_LOADING,
  GET_LATEST,
  GET_LESS_THAN_200,
  GET_MEN_CLOTHES,
  GET_ONE_PRODUCT,
  GET_ONE_PRODUCT_ERROR,
  GET_ONE_PRODUCT_LOADING,
  GET_PRODUCTS_STATS,
  GET_PRODUCTS_STATS_ERROR,
  GET_PRODUCTS_STATS_LOADING,
  GET_TOP_RATED,
  GET_WOMEN_CLOTHES,
  SET_PRODUCT_LOADING,
  UPDATE_PRODUCT,
} from "../Type";
import { useInsertData } from "@/hooks/useInsertData";
import { useUpdateData } from "@/hooks/UseUpdateData";
import { useDeleteData } from "@/hooks/useDeleteData";

let productsRequestSequence = 0;

// @desc   : GET all products
export const getAllProducts =
  (limit = 25, page = 1, keyword = "", sort = "", filters = {}) =>
  async (dispatch) => {
    const requestId = ++productsRequestSequence;
    dispatch({
      type: GET_ALL_PRODUCTS_LOADING,
      payload: requestId,
    });
    try {
      const safeFilters = filters || {};
      let queryString = `/api/v1/products?limit=${limit}&page=${page}`;
      if (keyword) {
        queryString += `&keyword=${encodeURIComponent(keyword)}`;
      }
      if (sort) {
        queryString += `&sort=${sort}`;
      }

      // 1. filter category
      if (
        Array.isArray(safeFilters.categories) &&
        safeFilters.categories.length > 0
      ) {
        safeFilters.categories.forEach((cat) => {
          if (cat.id) queryString += `&category=${cat.id}`;
        });
      }

      // 2. filter subcategory
      if (
        Array.isArray(safeFilters.subcategories) &&
        safeFilters.subcategories.length > 0
      ) {
        safeFilters.subcategories.forEach((sub) => {
          if (sub.id) queryString += `&subcategory=${sub.id}`;
        });
      }

      // 3. filter brands
      if (Array.isArray(safeFilters.brands) && safeFilters.brands.length > 0) {
        safeFilters.brands.forEach((brand) => {
          if (brand.id) queryString += `&brand=${brand.id}`;
        });
      }

      // price filter
      if (filters.priceFrom !== "" && filters.priceFrom !== undefined) {
        queryString += `&price[gte]=${filters.priceFrom}`;
      }
      if (filters.priceTo !== "" && filters.priceTo !== undefined) {
        queryString += `&price[lte]=${filters.priceTo}`;
      }
      // rating filter
      if (filters.rating) {
        queryString += `&ratingsAvg[gte]=${filters.rating}`;
      }

      const res = await useFetchData(queryString);

      dispatch({
        type: GET_ALL_PRODUCTS,
        payload: res,
        meta: { requestId },
      });
    } catch (err) {
      dispatch({
        type: GET_ALL_PRODUCTS_ERROR,
        payload:
          err?.response?.data?.message || err?.message || "تعذر تحميل المنتجات",
        meta: { requestId },
      });
    }
  };

// @desc   : GET specific product
export const getOneProduct = (id) => async (dispatch) => {
  dispatch({
    type: GET_ONE_PRODUCT_LOADING,
    payload: id,
  });

  try {
    const res = await useFetchData(`/api/v1/products/${id}`);

    dispatch({
      type: GET_ONE_PRODUCT,
      payload: res,
      meta: { id },
    });
  } catch (err) {
    dispatch({
      type: GET_ONE_PRODUCT_ERROR,
      payload: {
        id,
        message:
          err?.response?.data?.message ||
          err?.message ||
          "تعذر تحميل بيانات المنتج",
      },
    });
  }
};

// @desc   : Get best seller products
export const getBestSellerProducts = () => async (dispatch) => {
  dispatch({
    type: SET_PRODUCT_LOADING,
    payload: { key: "bestSeller", loading: true },
  });
  try {
    const res = await useFetchData("/api/v1/products?sort=-sold&limit=12");
    dispatch({
      type: GET_BEST_SELLER,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err.response,
    });
    console.error(err);
  } finally {
    dispatch({
      type: SET_PRODUCT_LOADING,
      payload: { key: "bestSeller", loading: false },
    });
  }
};

// @desc   : Get top rated products
export const getTopRatedProducts = () => async (dispatch) => {
  dispatch({
    type: SET_PRODUCT_LOADING,
    payload: { key: "topRated", loading: true },
  });
  try {
    const res = await useFetchData(
      "/api/v1/products?sort=-ratingsAvg&limit=12",
    );
    dispatch({
      type: GET_TOP_RATED,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err.response,
    });
    console.error(err);
  } finally {
    dispatch({
      type: SET_PRODUCT_LOADING,
      payload: { key: "topRated", loading: false },
    });
  }
};

// @desc   : Get latest products
export const getLatestProducts = () => async (dispatch) => {
  dispatch({
    type: SET_PRODUCT_LOADING,
    payload: { key: "latest", loading: true },
  });
  try {
    const res = await useFetchData("/api/v1/products?sort=-createdAt&limit=12");
    dispatch({
      type: GET_LATEST,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err.response,
    });
    console.error(err);
  } finally {
    dispatch({
      type: SET_PRODUCT_LOADING,
      payload: { key: "latest", loading: false },
    });
  }
};

// @desc   : Get less than 200(egp) products
export const getLessThan200Products = () => async (dispatch) => {
  try {
    const res = await useFetchData("/api/v1/products?price[$lte]=200&limit=15");
    dispatch({
      type: GET_LESS_THAN_200,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err.response,
    });
    console.error(err);
  }
};

// @desc   : Get men clothes products
export const getMenClothesProducts = () => async (dispatch) => {
  dispatch({
    type: SET_PRODUCT_LOADING,
    payload: { key: "menClothes", loading: true },
  });
  try {
    const res = await useFetchData(
      "/api/v1/products?category=6b2e57fbe0d9d0d5741f91b4&limit=12",
    );
    dispatch({
      type: GET_MEN_CLOTHES,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err.response,
    });
    console.error(err);
  } finally {
    dispatch({
      type: SET_PRODUCT_LOADING,
      payload: { key: "menClothes", loading: false },
    });
  }
};
// @desc   : Get women clothes products
export const getWomenClothesProducts = () => async (dispatch) => {
  dispatch({
    type: SET_PRODUCT_LOADING,
    payload: { key: "womenClothes", loading: true },
  });
  try {
    const res = await useFetchData(
      `/api/v1/products?category=6b2e57e3e0d9d0d5741f91b3&limit=12`,
    );
    dispatch({
      type: GET_WOMEN_CLOTHES,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err.response,
    });
    console.error(err);
  } finally {
    dispatch({
      type: SET_PRODUCT_LOADING,
      payload: { key: "womenClothes", loading: false },
    });
  }
};
// @desc   : Get child clothes products
export const getChildClothesProducts = () => async (dispatch) => {
  dispatch({
    type: SET_PRODUCT_LOADING,
    payload: { key: "childClothes", loading: true },
  });
  try {
    const res = await useFetchData(
      `/api/v1/products?category=6b2e57cce0d9d0d5741f91b2&limit=12`,
    );
    dispatch({
      type: GET_CHILD_CLOTHES,
      payload: res,
      loading: true,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err.response,
    });
    console.error(err);
  } finally {
    dispatch({
      type: SET_PRODUCT_LOADING,
      payload: { key: "childClothes", loading: false },
    });
  }
};

// @desc   : Create product
export const createProduct = (formData) => async (dispatch) => {
  try {
    const res = await useInsertData(`/api/v1/products`, formData);

    dispatch({
      type: CREATE_PRODUCT,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err.response,
      loading: false,
    });
    throw err;
  }
};

// @desc   : Update product
export const updateProduct = (formData, id) => async (dispatch) => {
  try {
    const res = await useUpdateData(`/api/v1/products/${id}`, formData);
    dispatch({
      type: UPDATE_PRODUCT,
      payload: res,
      loading: false,
    });
  } catch (err) {
    console.log(err);
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err,
      loading: false,
    });
    throw err;
  }
};

// @desc   : Delete product
export const deleteProduct = (id) => async (dispatch) => {
  try {
    await useDeleteData(`/api/v1/products/${id}`);

    dispatch({
      type: DELETE_PRODUCT,
      payload: id,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: GET_ERROR,
      payload: "ERROR" + err,
      loading: false,
    });
    throw err;
  }
};

// @desc   : Get products & inventory KPIs (Admin/Manager)
export const getProductsStats = () => async (dispatch) => {
  try {
    dispatch({
      type: GET_PRODUCTS_STATS_LOADING,
      loading: true,
    });

    const res = await useFetchData("/api/v1/products/stats");

    dispatch({
      type: GET_PRODUCTS_STATS,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء جلب إحصائيات المنتجات",
    };

    dispatch({
      type: GET_PRODUCTS_STATS_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};

// @desc   : Get inventory KPIs (Admin/Manager)
export const getInventoryStats = () => async (dispatch) => {
  try {
    dispatch({
      type: GET_INVENTORY_STATS_LOADING,
      loading: true,
    });

    const res = await useFetchData("/api/v1/inventory/stats");

    dispatch({
      type: GET_INVENTORY_STATS,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء جلب إحصائيات المخزون",
    };

    dispatch({
      type: GET_INVENTORY_STATS_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};
