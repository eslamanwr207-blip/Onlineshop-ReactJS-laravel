import React from "react";
import "./Footer.css";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section about">
            <h2>OnlineShop</h2>
            <p>أفضل متجر إلكتروني يوفر لك تجربة تسوق ممتعة وسهلة.</p>
          </div>

          <div className="footer-section links">
            <h2>روابط سريعة</h2>
            <ul>
              <li><a href="/">الرئيسية</a></li>
              <li><a href="/products">المنتجات</a></li>
              <li><a href="/category">الأقسام</a></li>
              <li><a href="/cart">عربة التسوق</a></li>
            </ul>
          </div>

          <div className="footer-section social">
            <h2>تابعنا</h2>
            <div className="social-icons">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaYoutube /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>جميع الحقوق محفوظة &copy; 2025 OnlineShop</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
