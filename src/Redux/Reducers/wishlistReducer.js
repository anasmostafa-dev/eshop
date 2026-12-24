import {
  ADD_TO_WISHLIST,
  GET_USER_WISHLIST,
  REMOVE_FROM_WISHLIST,
  RESET_WISHLIST_ACTION,
} from "../Type";

const initialState = {
  wishlist: [],
  addWishlistRes: null,
  removeWishlistRes: null,
  loading: false,
};

const wishlistReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_WISHLIST:
      return {
        ...state,
        addWishlistRes: action.payload,
        wishlist: Array.isArray(action.payload?.data)
          ? action.payload.data
          : state.wishlist,
        loading: false,
      };

    case REMOVE_FROM_WISHLIST:
      return {
        ...state,
        removeWishlistRes: action.payload,
        wishlist: Array.isArray(action.payload?.data)
          ? action.payload.data
          : state.wishlist,
        loading: false,
      };

    case GET_USER_WISHLIST:
      return {
        ...state,
        wishlist: Array.isArray(action.payload?.data)
          ? action.payload.data
          : [],
        loading: false,
      };

    case RESET_WISHLIST_ACTION:
      return {
        ...state,
        addWishlistRes: null,
        removeWishlistRes: null,
        loading: false,
      };

    default:
      return state;
  }
};

export default wishlistReducer;
