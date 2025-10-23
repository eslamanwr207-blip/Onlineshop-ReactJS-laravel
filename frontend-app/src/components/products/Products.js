import './Products.css';


import axios from "axios";
import { use, useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getAllProduct } from '../Redux/Actions/ProductActions';

export default function Products() {

    const dispatch = useDispatch()
    const [products, setProducts] = useState([])


    useEffect(()=>{
        dispatch(getAllProduct())
    },[])

    const allProducts = useSelector((state)=> state.Products.product)

    useEffect(()=>{
        console.log(allProducts);
        setProducts(allProducts)
        
    }, [allProducts])


    
    return (
        <div className='products' style={{marginTop:'80px'}} >
        <div className='product' >
            {
                products.length > 0 &&(
                    products.map((product, key)=>(
                        <div  key={key} className="minproduct" >
                            <img src={`http://127.0.0.1:8000/${product.image}`} />
                            <h2>{product.title}</h2>
                            <div>
                                <span className='new-price' >{product.price}</span>
                                <span class="old-price" >{product.discount}</span>
                            </div>
                            <Link to={'/productdetails/'+product.id} ><button>اضافة الى السلة</button></Link>
                        </div>
                    ))
                )
            }
        </div>
        </div>
    );
}