import {
  ADDRESS_LOADING,
  GET_USER_ADDRESSES,
  ADD_USER_ADDRESS,
  REMOVE_USER_ADDRESS,
  RESET_ADDRESS_ACTION,
} from "../Type";

const initialState = {
  addresses: [],
  addressLoading: false,
  addressActionResult: null,
};

export const addressReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADDRESS_LOADING:
      return {
        ...state,
        addressLoading: true,
      };

    case GET_USER_ADDRESSES:
      return {
        ...state,
        addressLoading: false,
        addresses: action.payload?.data,
      };

    case ADD_USER_ADDRESS: {
      const isSuccess =
        action.payload?.message === "Address added successfully";
      return {
        ...state,
        addressLoading: false,
        addresses: action.payload?.data,
        addressActionResult: {
          type: "add",
          status: isSuccess ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };
    }

    case REMOVE_USER_ADDRESS: {
      const isSuccess =
        action.payload?.message === "Address deleted successfully";

      return {
        ...state,
        addressLoading: false,
        addresses: action.payload?.data,
        addressActionResult: {
          type: "remove",
          status: isSuccess ? "success" : "error",
          message: action.payload?.message || "",
          errors: action.payload?.errors || null,
        },
      };
    }

    case RESET_ADDRESS_ACTION:
      return {
        ...state,
        addressActionResult: null,
      };

    default:
      return state;
  }
};
