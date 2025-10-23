import './NavBar.css';
import { useState } from "react";
import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { FaBars, FaShoppingCart, FaTimes } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';

const NavBar = () => {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Navbar 
      expand="md" 
      bg="white" 
      variant="light" 
      fixed="top" 
      className={`shadow transition-navbar ${expanded ? "navbar-expanded" : ""}`} 
      expanded={expanded}
    >
      <Container>
        {/* Logo */}
        <Navbar.Brand as={Link} to="/" className="fw-bold text-primary">
           OnlineShop
        </Navbar.Brand>

        {/* زر القائمة للجوال */}
        <Navbar.Toggle onClick={() => setExpanded(!expanded)}>
          {expanded ? <FaTimes size={24} /> : <FaBars size={24} />}
        </Navbar.Toggle>

        {/* قائمة الروابط */}
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className="text-dark" style={{fontSize: "20px", fontWeight:"bold"}}
             onClick={() => setExpanded(false)}>
              الرئيسية
            </Nav.Link>
            <Nav.Link as={Link} to="/category" className="text-dark" style={{fontSize: "20px", fontWeight:"bold"}}
             onClick={() => setExpanded(false)}>
              الأقسام
            </Nav.Link>
            <Nav.Link as={Link} to="/products" className="text-dark" style={{fontSize: "20px", fontWeight:"bold"}}
             onClick={() => setExpanded(false)}>
              المنتجات
            </Nav.Link>

            {/* زر تسجيل الخروج */}
            <Button variant="link" className="text-dark nav-link" style={{textAlign: "right", fontSize: "20px", fontWeight:"bold"}}
             onClick={handleLogout}>
              تسجيل الخروج
            </Button>

            {/* أيقونة عربة التسوق */}
            <Nav.Link as={Link} to="/cart" className="text-dark position-relative ms-3" onClick={() => setExpanded(false)}>
              <FaShoppingCart size={24} />
              {/* <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle">
                3
              </Badge> */}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>

    </Navbar>
  );
};

export default NavBar;
