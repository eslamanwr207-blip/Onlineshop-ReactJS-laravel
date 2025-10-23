import './Categories.css';

import axios from "axios"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getAllProduct } from '../Redux/Actions/ProductActions';
import { getAllCategories } from '../Redux/Actions/CategoryActions';



export default function FiveCategories() {




    const [categories, setCategories] = useState([])
    const dispatch  = useDispatch();
    useEffect(()=>{
        dispatch(getAllCategories())
    },[]);

const five_categories = useSelector((state) => state.Categories.categories);

useEffect(() => {
    console.log("five_categories:", five_categories);

    if (Array.isArray(five_categories)) {
        setCategories(five_categories);
    } else {
        setCategories([]); // لتجنب الخطأ
    }

}, [five_categories]);


    return (
        <div className='cat' >
            <h1 >الاقسام</h1>

            <div className='FiveCategories' >
            


            

            {
                categories.length > 0 && (
                    categories.slice(0,5).map((category, key)=>(

                        <div key={key} className="mincategory" >
                            <Link style={{textDecoration:'none'}} to={'/category/'+category.id} >
                            <img className="category_image" src={`http://127.0.0.1:8000/${category.image}`} />
                            <h2 className="category_title" >{category.title}</h2></Link>
                            
                        </div>
                    ))
                )
            }



        </div>
        </div>
    );
}