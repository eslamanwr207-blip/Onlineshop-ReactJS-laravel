import { combineReducers } from "redux";
import { ProductReducer } from "./ProductReducer";
import { CategoryReducer } from "./CategoryReducer";

export const RootReducer = combineReducers({
    Products: ProductReducer,
    Categories: CategoryReducer
})