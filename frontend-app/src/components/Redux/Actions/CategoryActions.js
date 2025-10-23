import axios from "axios";

export const getAllCategories =()=>{
    return async (dispatch)=>{
        const res = await axios.get("http://127.0.0.1:8000/api/category")
        console.log(1232122112);
        
        console.log(res.data.categories);
        console.log(1232122112);

        dispatch({type: "ALL_CATEGORIES", data: res.data.categories})
        
    }
}

export const getProductsByCategories=(id)=>{
    return async (dispatch)=>{
        const res = await axios.get('http://127.0.0.1:8000/api/category/'+id)
        console.log(2222)
        
        console.log(res.data.products);
        console.log(2222)

        dispatch({type:"PRODUCTS_BY_CATEGORIES", data: res.data.products})
    }
}