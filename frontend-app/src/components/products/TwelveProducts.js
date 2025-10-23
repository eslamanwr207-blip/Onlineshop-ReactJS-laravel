import "./Products.css";

import axios from "axios";
import { use, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getAllProduct } from "../Redux/Actions/ProductActions";

export default function TwelveProducts() {
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    dispatch(getAllProduct());
  }, []);

  const allProducts = useSelector((state) => state.Products.product);

  useEffect(() => {
    setProducts(allProducts);
  }, [allProducts]);

  if (!products || !Array.isArray(products) || products.length === 0) {
    return <p>جارٍ تحميل المنتجات...</p>;
  }

  return (
    <div className="pro">
      <h1>المنتجات</h1>

      <div className="products">
        <div className="product">
          {products.length > 0 &&
            products.slice(0, 12).map((product, key) => (
              <div key={key} className="minproduct">
                <img src={`http://127.0.0.1:8000/${product.image}`} />
                <h2>{product.title}</h2>
                <div>
                  <span className="new-price">{product.price}</span>
                  <span class="old-price">{product.discount}</span>
                </div>
                <Link to={"/productdetails/" + product.id}>
                  <button>اضافة الى السلة</button>
                </Link>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
