import './App.css';
import Categories from './components/categories/Categories';
import { Route, Routes, Navigate, useLocation } from 'react-router-dom';
import Product from './components/products/Product';
import ProductDetails from './components/products/ProductDetails';
import NavBar from './components/navbar/NavBar';
import Products from './components/products/Products';
import Home from './components/home/Home';
import Cart from './components/cart/Cart';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import NotFound from './components/NotFound/NotFound';
import { useEffect, useState } from 'react';
import Footer from './components/footer/Footer';

function PrivateRoute({ element }) {
  const isAuthenticated = !!localStorage.getItem('token');
  return isAuthenticated ? element : <Navigate to='/login' />;
}

function App() {
  
  const location = useLocation();
  const isAuthPage = ['/login', '/register'].includes(location.pathname);
  const isNotFoundPage = location.pathname !== '/' &&
    !['/login', '/register', '/category', '/products', '/cart','/productdetails'].some(path => location.pathname.startsWith(path));

  return (
    <div>
      {!isAuthPage && !isNotFoundPage && <NavBar />} {/* إخفاء NavBar في صفحات التسجيل والخطأ */}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/category' element={<PrivateRoute element={<Categories />} />} />
        <Route path='/products' element={<PrivateRoute element={<Products />} />} />
        <Route path='/category/:id' element={<PrivateRoute element={<Product />} />} />
        <Route path='/productdetails/:id' element={<PrivateRoute element={<ProductDetails />} />} />
        <Route path='/cart' element={<PrivateRoute element={<Cart />} />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path="*" element={<NotFound />} /> {/* صفحة الخطأ 404 */}
      </Routes>
      {!isAuthPage && !isNotFoundPage && <Footer/>}
      
    </div>
  );
}

export default App;
