export const ProductReducer = (state = { product: [], productDetails: {} }, action) => {
  switch (action.type) {
    case "ALL_PRODUCTS":
      return {product: action.data};

    case "PRODUCT_DETAILES":
      return {productDetails: action.data,};

    default:
      return state;
  }
};
