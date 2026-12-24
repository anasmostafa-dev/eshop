import { combineReducers } from "redux";
import categoryReducer from "./categoryReducer";
import brandReducer from "./brandReducer";
import subCategoryReducer from "./subcategoryReducer";
import productReducer from "./productReducer";
import authReducer from "./authReducer";
import reviewReducer from "./reviewReducer";
import wishlistReducer from "./wishlistReducer";
import { addressReducer } from "./addressReducer";
import { couponReducer } from "./couponReducer";
import { cartReducer } from "./cartReducer";
import orderReducer from "./orderReducer";
import userReducer from "./userReducer";
import reportReducer from "./reportReducer";
import dashboardReducer from "./dashboardReducer";

export default combineReducers({
  allCategory: categoryReducer,
  allBrand: brandReducer,
  subCategory: subCategoryReducer,
  allProduct: productReducer,
  auth: authReducer,
  review: reviewReducer,
  wishlist: wishlistReducer,
  addresses: addressReducer,
  coupons: couponReducer,
  cart: cartReducer,
  order: orderReducer,
  users: userReducer,
  report: reportReducer,
  dashboard: dashboardReducer,
});
