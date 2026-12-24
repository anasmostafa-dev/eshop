import { useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addProductToWishlist,
  removeProductFromWishlist,
} from "@/Redux/Actions/wishlistAction";

const useWishlistHook = (productId) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist?.wishlist ?? []);

  const wishlistIds = useMemo(() => {
    if (!Array.isArray(wishlist)) return [];
    return wishlist
      .map((item) => (typeof item === "string" ? item : item?._id || item?.id))
      .filter(Boolean)
      .map(String);
  }, [wishlist]);

  const isWishlisted = useMemo(() => {
    if (!productId) return false;
    return wishlistIds.includes(String(productId));
  }, [wishlistIds, productId]);

  const handleToggleWishlist = useCallback(
    (targetId = productId) => {
      if (!targetId) return;

      const exists = wishlistIds.includes(String(targetId));
      if (exists) {
        dispatch(removeProductFromWishlist(targetId));
      } else {
        dispatch(addProductToWishlist(targetId));
      }
    },
    [dispatch, productId, wishlistIds],
  );

  return {
    wishlist,
    wishlistIds,
    isWishlisted,
    handleToggleWishlist,
  };
};

export default useWishlistHook;
