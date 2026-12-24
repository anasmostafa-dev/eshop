import { legacy_createStore as createStore, applyMiddleware } from "redux";
import {thunk} from "redux-thunk";
import rootReducer from "./Reducers/rootReducer";
import { composeWithDevTools } from "@redux-devtools/extension";

const initalStatus = {};
const middelware = [thunk];
const store = createStore(
  rootReducer,
  initalStatus,
  composeWithDevTools(applyMiddleware(...middelware)),
);
export default store;
