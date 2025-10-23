import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="not-found-container">
      <h1>404</h1>
      <h2>الصفحة غير موجودة</h2>
      <p>عذرًا، الصفحة التي تبحث عنها غير متاحة.</p>
      <Link to="/" className="home-link">العودة إلى الصفحة الرئيسية</Link>
    </div>
  );
};

export default NotFound;
