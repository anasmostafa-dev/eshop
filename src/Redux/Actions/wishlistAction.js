import { useInsertData } from "@/hooks/useInsertData";
import {
  ADD_TO_WISHLIST,
  GET_USER_WISHLIST,
  REMOVE_FROM_WISHLIST,
  RESET_WISHLIST_ACTION,
} from "../Type";
import { useDeleteData } from "@/hooks/useDeleteData";
import { useFetchData } from "@/hooks/UseFetchData";
import toast from "react-hot-toast";

// @desc   : Add product to wishlist
export const addProductToWishlist = (productId) => async (dispatch) => {
  try {
    const res = await useInsertData("/api/v1/wishlist", { productId });
    dispatch({
      type: ADD_TO_WISHLIST,
      payload: res,
      loading: false,
    });

    const isError =
      Boolean(res?.errors?.length) ||
      res?.status === "error" ||
      res?.status === "fail" ||
      res?.statusCode === 403 ||
      res?.statusCode === 401;

    if (isError) {
      toast.error(
        res?.message ||
          res?.errors?.[0]?.msg ||
          "تعذر إضافة المنتج إلى المفضلة",
      );
      return;
    }

    toast.success(res?.message || "تمت الإضافة إلى المفضلة");
    dispatch(getUserWishlist());
  } catch (err) {
    const errData = err?.response?.data;
    dispatch({
      type: ADD_TO_WISHLIST,
      payload: errData || {
        status: "error",
        message: "تعذر إضافة المنتج إلى المفضلة",
      },
      loading: false,
    });
    toast.error(
      errData?.message ||
        errData?.errors?.[0]?.msg ||
        "تعذر إضافة المنتج إلى المفضلة",
    );
  }
};

// @desc   : Remove product from wishlist
export const removeProductFromWishlist = (productId) => async (dispatch) => {
  try {
    const res = await useDeleteData(`/api/v1/wishlist/${productId}`);
    dispatch({
      type: REMOVE_FROM_WISHLIST,
      payload: res,
      loading: false,
    });

    const isError =
      Boolean(res?.errors?.length) ||
      res?.status === "error" ||
      res?.status === "fail";

    if (isError) {
      toast.error(
        res?.message || res?.errors?.[0]?.msg || "تعذر إزالة المنتج من المفضلة",
      );
      return;
    }
    toast.success(res?.message || "تمت الإزالة من المفضلة");
    dispatch(getUserWishlist());
  } catch (err) {
    const errData = err?.response?.data;
    dispatch({
      type: REMOVE_FROM_WISHLIST,
      payload: errData || {
        status: "error",
        message: "تعذر إزالة المنتج من المفضلة",
      },
      loading: false,
    });
    toast.error(
      errData?.message ||
        errData?.errors?.[0]?.msg ||
        "تعذر إزالة المنتج من المفضلة",
    );
  }
};

// @desc   : Get logged user wishlist
export const getUserWishlist = () => async (dispatch) => {
  try {
    const res = await useFetchData("/api/v1/wishlist");
    dispatch({
      type: GET_USER_WISHLIST,
      payload: res,
      loading: false,
    });
  } catch (err) {
    dispatch({
      type: GET_USER_WISHLIST,
      payload: err?.response?.data || {
        status: "error",
        message: "تعذر جلب قائمة المفضلة",
      },
      loading: false,
    });
  }
};

export const resetWishlistAction = () => ({
  type: RESET_WISHLIST_ACTION,
});
