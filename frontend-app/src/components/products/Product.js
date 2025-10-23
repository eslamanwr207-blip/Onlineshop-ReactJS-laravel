import './Products.css';


import axios from "axios"
import { useEffect, useState } from "react"
import { Container } from "react-bootstrap"
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from "react-router-dom"
import { getProductsByCategories } from '../Redux/Actions/CategoryActions';

export default function Product() {
    const dispatch = useDispatch()
    const {id} = useParams()


    const [products, setProducts] = useState([])


    useEffect(()=>{
        console.log()
        
        dispatch(getProductsByCategories(id))



        
    },[id])

    const productsByCategories = useSelector((state)=> state.Categories.categories)

    useEffect(()=>{
        setProducts(productsByCategories)
    }, [productsByCategories])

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

    )
}