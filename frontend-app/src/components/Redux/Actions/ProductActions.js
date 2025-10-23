import axios from "axios"

export const getAllProduct = ()=>{

    return async (dispatch)=>{
        const res = await axios.get("http://127.0.0.1:8000/api/product")
        console.log(res.data.products);
        dispatch({type:"ALL_PRODUCTS", data: res.data.products})

    }
    
    
}

export const getProductDetailes = (id)=>{
    return async (dispatch)=>{
        const res = await axios.get(`http://127.0.0.1:8000/api/product/${id}`)        
        
        dispatch({type:"PRODUCT_DETAILES", data: res.data.product})
        
    }
}