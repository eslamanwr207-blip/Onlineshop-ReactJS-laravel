import { useEffect } from 'react';
import Categories from '../categories/Categories';
import FiveCategories from '../categories/FiveCategories';
import TwelveProducts from '../products/TwelveProducts';
import UserProfile from '../profile/UserProfile';
import './Home.css';

import Slider from "./slider/Slider";
import { useDispatch } from 'react-redux';
import { getAllProduct } from '../Redux/Actions/ProductActions';

export default function Home() {
    const dispatch  = useDispatch();
    useEffect(()=>{
        dispatch(getAllProduct())
    },[]);

    return(
        <div className="home" >
            <Slider/>
            <hr/>
            <FiveCategories/>
            <hr/>
            <TwelveProducts/>
        </div>
    )
}




