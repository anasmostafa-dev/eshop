import {
  CREATE_CASH_ORDER,
  CREATE_CHECKOUT_SESSION,
  GET_ALL_ORDERS,
  GET_ORDERS_STATS,
  GET_ORDERS_STATS_ERROR,
  GET_ORDERS_STATS_LOADING,
  GET_SPECIFIC_ORDER,
  ORDER_ERROR,
  ORDER_LOADING,
  UPDATE_ORDER_SUCCESS,
} from "../Type";

const initialState = {
  orders: [],
  paginationResult: null,
  currentOrder: null,
  createdOrder: null,
  checkoutSession: null,
  orderLoading: false,
  orderError: null,
  orderStats: null,
  statsLoading: false,
  statsError: null,
};

const orderReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ORDERS_STATS_LOADING:
      return {
        ...state,
        statsLoading: true,
        statsError: null,
      };

    case GET_ORDERS_STATS:
      return {
        ...state,
        orderStats: action.payload?.data || action.payload || null,
        statsLoading: false,
        statsError: null,
      };

    case GET_ORDERS_STATS_ERROR:
      return {
        ...state,
        statsLoading: false,
        statsError: action.payload,
      };

    case ORDER_LOADING:
      return {
        ...state,
        orderLoading: true,
        orderError: null,
      };

    case CREATE_CASH_ORDER:
      return {
        ...state,
        orderLoading: false,
        createdOrder: action.payload?.data || action.payload,
        currentOrder: action.payload?.data || action.payload,
        orderError: null,
      };

    case CREATE_CHECKOUT_SESSION:
      return {
        ...state,
        orderLoading: false,
        checkoutSession:
          action.payload?.session || action.payload?.data || action.payload,
        orderError: null,
      };

    case GET_ALL_ORDERS:
      return {
        ...state,
        orderLoading: false,
        orders: Array.isArray(action.payload?.data) ? action.payload.data : [],
        paginationResult: action.payload?.paginationResult || null,
        orderError: null,
      };

    case GET_SPECIFIC_ORDER:
      return {
        ...state,
        orderLoading: false,
        currentOrder: action.payload?.data || action.payload,
        orderError: null,
      };

    case UPDATE_ORDER_SUCCESS: {
      const updatedOrder = action.payload?.data || action.payload;
      const updatedId = updatedOrder?._id || updatedOrder?.id;

      return {
        ...state,
        orderLoading: false,
        currentOrder: updatedOrder,
        orders: state.orders.map((ord) =>
          (ord._id || ord.id) === updatedId ? updatedOrder : ord,
        ),
        orderError: null,
      };
    }

    case ORDER_ERROR:
      return {
        ...state,
        orderLoading: false,
        orderError: action.payload,
      };

    default:
      return state;
  }
};

export default orderReducer;
