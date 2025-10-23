import { applyMiddleware, createStore } from "redux";
import { ProductReducer } from "../Reducer/ProductReducer";
import { composeWithDevTools } from "@redux-devtools/extension";
import { thunk } from "redux-thunk";
import { RootReducer } from "../Reducer/RootReducer";

export const store = createStore(RootReducer, applyMiddleware(thunk));