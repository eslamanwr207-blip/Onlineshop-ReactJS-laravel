import './Categories.css';

import axios from "axios"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getAllCategories } from '../Redux/Actions/CategoryActions';



export default function Categories() {
    const dispatch = useDispatch();

    const [categories, setCategories] = useState([])
    useEffect(()=>{
        dispatch(getAllCategories())

    },[])

    const allCategories = useSelector((state)=> state.Categories.categories);
    useEffect(()=>{
        setCategories(allCategories);
    }, [allCategories])

    return (
        <div>
            <div className='categories' >


            

            {
                categories.length > 0 && (
                    categories.map((category, key)=>(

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