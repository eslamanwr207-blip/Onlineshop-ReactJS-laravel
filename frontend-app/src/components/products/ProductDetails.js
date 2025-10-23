import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import './productDetails.css'
import { useDispatch, useSelector } from "react-redux";
import { getProductDetailes } from "../Redux/Actions/ProductActions";

export default function ProductDetails() {

    const dispatch = useDispatch();

    const { id } = useParams();
    const [product, setProduct] = useState({});
    const [quantity, setQuantity] = useState(1); // كمية المنتج

    const navigate = useNavigate();

    useEffect(() => {
        dispatch(getProductDetailes(id))
    }, []);

    const productDetails = useSelector((state) => state.Products.productDetails);

    useEffect(()=>{
        console.log(212121212121);
        
        console.log("productDetails:", productDetails);
        
        console.log(212121212121);

        setProduct(productDetails)

        
    })

    if (!product) {
        return <div>Loading...</div>;
    }



    // 🔹 دالة لحفظ المنتج في `localStorage`
    const addToCart = () => {
        const cart = JSON.parse(localStorage.getItem("cart")) || []; // جلب البيانات القديمة أو مصفوفة فارغة
        const existingProduct = cart.find((item) => item.id === product.id);

        if (existingProduct) {
            // تحديث الكمية إذا كان المنتج مضاف مسبقًا
            existingProduct.quantity += quantity;
        } else {
            // إضافة المنتج الجديد
            cart.push({ ...product, quantity });
        }

        localStorage.setItem("cart", JSON.stringify(cart)); // تخزين البيانات
        alert("تمت إضافة المنتج إلى السلة 🛒");

        navigate("/cart"); // الانتقال إلى صفحة السلة

    };

    return (
        <div className="details">
            <h1>تفاصيل المنتج</h1>
            <div className="productdetails">
                <div className="col-6">
                    <img src={`http://127.0.0.1:8000/${product.image}`} alt={product.title} />
                </div>
                <div id="text" className="col-6">
                    <h2>{product.title}</h2>
                    <div className="prices">
                        <span className="new-price">L.E {product.price}</span>
                        <span className="old-price">L.E {product.discount}</span>
                    </div>
                    <h3>{product.colors}</h3>
                    <h3>{product.sizes}</h3>

                    <div>
                        <input 
                            type="number" 
                            value={quantity} 
                            min="1"
                            onChange={(e) => setQuantity(parseInt(e.target.value))}
                        />
                                                <label> الكمية  :  </label>

                    </div>
                    <label>الوصف </label>
                    <p>{product.description}</p>
                </div>
            </div>
            <button onClick={addToCart}>إضافة إلى السلة</button>
        </div>
    );
}
