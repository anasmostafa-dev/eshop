import {
  ADDRESS_LOADING,
  GET_USER_ADDRESSES,
  ADD_USER_ADDRESS,
  REMOVE_USER_ADDRESS,
  RESET_ADDRESS_ACTION,
} from "../Type";
import { useInsertData } from "@/hooks/useInsertData";
import { useDeleteData } from "@/hooks/useDeleteData";
import { useFetchData } from "@/hooks/UseFetchData";

// @desc : Get logged user addresses
export const getLoggedUserAddresses = () => async (dispatch) => {
  try {
    dispatch({ type: ADDRESS_LOADING });
    const res = await useFetchData("/api/v1/addresses");
    dispatch({
      type: GET_USER_ADDRESSES,
      payload: res,
    });
  } catch (err) {
    dispatch({
      type: GET_USER_ADDRESSES,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

// @desc : Add new address
export const addUserAddress = (body) => async (dispatch) => {
  try {
    dispatch({ type: ADDRESS_LOADING });
    const res = await useInsertData("/api/v1/addresses", body);
    dispatch({
      type: ADD_USER_ADDRESS,
      payload: res,
    });
  } catch (err) {
    dispatch({
      type: ADD_USER_ADDRESS,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

// @desc : Remove address by id
export const removeUserAddress = (addressId) => async (dispatch) => {
  try {
    dispatch({ type: ADDRESS_LOADING });
    const res = await useDeleteData(`/api/v1/addresses/${addressId}`);
    dispatch({
      type: REMOVE_USER_ADDRESS,
      payload: res,
    });
  } catch (err) {
    dispatch({
      type: REMOVE_USER_ADDRESS,
      payload: err?.response?.data || { status: "error", message: err.message },
    });
  }
};

export const resetAddressAction = () => ({
  type: RESET_ADDRESS_ACTION,
});
