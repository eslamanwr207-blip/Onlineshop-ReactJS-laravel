export const CategoryReducer = (state = {categories: []}, action)=>{
    switch(action.type){
        case "ALL_CATEGORIES":
            return {categories: action.data}

        case "PRODUCTS_BY_CATEGORIES":
            return {categories: action.data}

        default:
            return state;
    }
}