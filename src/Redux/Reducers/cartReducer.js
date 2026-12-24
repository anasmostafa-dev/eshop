import {
  ADD_TO_CART_FAIL,
  ADD_TO_CART_SUCCESS,
  APPLY_COUPON_CART,
  CART_ACTION_FAIL,
  CART_ACTION_SUCCESS,
  CART_LOADING,
  GET_LOGGED_USER_CART,
  OPTIMISTIC_ADD_TO_CART,
  OPTIMISTIC_CLEAR_CART,
  OPTIMISTIC_REMOVE_CART_ITEM,
  OPTIMISTIC_UPDATE_CART_QTY,
  REMOVE_COUPON_CART,
} from "../Type";

const initialState = {
  cart: null,
  numOfCartItems: 0,
  totalQuantity: 0,
  backupCart: null,
  backupNumOfCartItems: 0,
  backupTotalQuantity: 0,
  cartError: null,
};

const extractCounts = (payload, cartData) => {
  const summary = payload?.summary || {};
  const items = Array.isArray(cartData?.cartItems) ? cartData.cartItems : [];

  const computedQuantity = items.reduce(
    (sum, item) => sum + Number(item.quantity || 1),
    0,
  );

  return {
    numOfCartItems: summary.numOfCartItems ?? items.length ?? 0,
    totalQuantity: summary.totalQuantity ?? computedQuantity,
  };
};

const recalculateTotals = (items) => {
  const totalCartPrice = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0,
  );
  const totalQuantity = items.reduce(
    (sum, item) => sum + Number(item.quantity || 1),
    0,
  );
  return {
    totalCartPrice,
    totalQuantity,
    numOfCartItems: items.length,
  };
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case CART_LOADING:
      return {
        ...state,
        cartLoading: true,
      };

    case GET_LOGGED_USER_CART: {
      const cartData = action.payload?.data || null;
      const { numOfCartItems, totalQuantity } = extractCounts(
        action.payload,
        cartData,
      );
      return {
        ...state,
        cart: cartData,
        numOfCartItems,
        totalQuantity,
        cartError: null,
      };
    }

    case APPLY_COUPON_CART:
    case REMOVE_COUPON_CART: {
      const serverCart = action.payload?.data || state.cart;
      const { numOfCartItems, totalQuantity } = extractCounts(
        action.payload,
        serverCart,
      );

      return {
        ...state,
        cart: serverCart,
        numOfCartItems,
        totalQuantity,
        cartError: null,
      };
    }

    case OPTIMISTIC_ADD_TO_CART: {
      const { product, color, quantity } = action.payload;
      const currentItems = Array.isArray(state.cart?.cartItems)
        ? [...state.cart.cartItems]
        : [];

      const unitPrice =
        typeof product.priceAfterDiscount === "number" &&
        product.priceAfterDiscount > 0 &&
        product.priceAfterDiscount < product.price
          ? product.priceAfterDiscount
          : Number(product.price) || 0;

      // هل المنتج بنفس اللون موجود مسبقاً في السلة؟
      const existingIndex = currentItems.findIndex(
        (item) =>
          (item.product?._id || item.product) === product._id &&
          (item.color || "") === (color || ""),
      );

      if (existingIndex > -1) {
        currentItems[existingIndex] = {
          ...currentItems[existingIndex],
          quantity: (currentItems[existingIndex].quantity || 1) + quantity,
        };
      } else {
        const newItem = {
          _id: `temp_${Date.now()}`,
          product: product._id,
          quantity,
          price: unitPrice,
        };
        if (color) newItem.color = color;
        currentItems.push(newItem);
      }

      const newTotalCartPrice = currentItems.reduce(
        (sum, item) =>
          sum + Number(item.price || 0) * Number(item.quantity || 1),
        0,
      );

      const newTotalQuantity = currentItems.reduce(
        (sum, item) => sum + Number(item.quantity || 1),
        0,
      );

      return {
        ...state,
        backupCart: state.cart,
        backupNumOfCartItems: state.numOfCartItems,
        backupTotalQuantity: state.totalQuantity,
        cart: {
          ...(state.cart || {}),
          cartItems: currentItems,
          totalCartPrice: newTotalCartPrice,
        },
        numOfCartItems: currentItems.length,
        totalQuantity: newTotalQuantity,
        cartError: null,
      };
    }

    case OPTIMISTIC_UPDATE_CART_QTY: {
      const { itemId, quantity } = action.payload;
      const currentItems = Array.isArray(state.cart?.cartItems)
        ? state.cart.cartItems.map((item) =>
            (item._id || item.id) === itemId ? { ...item, quantity } : item,
          )
        : [];

      const totals = recalculateTotals(currentItems);

      return {
        ...state,
        backupCart: state.cart,
        backupNumOfCartItems: state.numOfCartItems,
        backupTotalQuantity: state.totalQuantity,
        cart: {
          ...(state.cart || {}),
          cartItems: currentItems,
          totalCartPrice: totals.totalCartPrice,
        },
        numOfCartItems: totals.numOfCartItems,
        totalQuantity: totals.totalQuantity,
        cartError: null,
      };
    }

    case OPTIMISTIC_REMOVE_CART_ITEM: {
      const { itemId } = action.payload;
      const currentItems = Array.isArray(state.cart?.cartItems)
        ? state.cart.cartItems.filter(
            (item) => (item._id || item.id) !== itemId,
          )
        : [];

      const totals = recalculateTotals(currentItems);

      return {
        ...state,
        backupCart: state.cart,
        backupNumOfCartItems: state.numOfCartItems,
        backupTotalQuantity: state.totalQuantity,
        cart: {
          ...(state.cart || {}),
          cartItems: currentItems,
          totalCartPrice: totals.totalCartPrice,
        },
        numOfCartItems: totals.numOfCartItems,
        totalQuantity: totals.totalQuantity,
        cartError: null,
      };
    }

    case OPTIMISTIC_CLEAR_CART:
      return {
        ...state,
        backupCart: state.cart,
        backupNumOfCartItems: state.numOfCartItems,
        backupTotalQuantity: state.totalQuantity,
        cart: state.cart
          ? { ...state.cart, cartItems: [], totalCartPrice: 0 }
          : null,
        numOfCartItems: 0,
        totalQuantity: 0,
        cartError: null,
      };

    case ADD_TO_CART_SUCCESS:
    case CART_ACTION_SUCCESS: {
      const serverCart = action.payload?.data ?? state.cart;
      const { numOfCartItems, totalQuantity } = extractCounts(
        action.payload,
        serverCart,
      );

      return {
        ...state,
        cart: serverCart,
        numOfCartItems,
        totalQuantity,
        backupCart: null,
        cartError: null,
      };
    }

    case ADD_TO_CART_FAIL:
    case CART_ACTION_FAIL:
      return {
        ...state,
        cart: state.backupCart,
        numOfCartItems: state.backupNumOfCartItems,
        totalQuantity: state.backupTotalQuantity,
        backupCart: null,
        cartError: action.payload,
      };

    default:
      return state;
  }
};
