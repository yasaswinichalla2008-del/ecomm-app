import { useNavigate } from "react-router";
import { useState } from "react";
import Footer from "./Footer";
import Header from "./Header";

import img1 from "./images/apj1.jpg";
import img2 from "./images/apj2.jpg";
import img3 from "./images/apj3.jpg";

function Product(){
  const navigate = useNavigate();
  const [alert, setAlert] = useState(null);
  
  const handleAddToCart = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if(isLoggedIn==="true"){
      setAlert({ message: "Product added to cart!", type: "success" });
      setTimeout(() => navigate("/cart"), 1500);
    } else {
      setAlert({ message: "Please login first", type: "error" });
      setTimeout(() => navigate("/Login"), 1500);
    }
  };
  return(
    <>
    <Header/>
    {alert && (
      <Alert
        message={alert.message}
        type={alert.type}
        onClose={() => setAlert(null)}
      />
    )}
       <div className="products">
    <div className="product">
        <img src={img1} alt="Product 1"/>
        <h3>Book1</h3>
        <p>Price: 10</p>
        <button onClick={handleAddToCart}>Add to Cart</button>
      </div>
        <div className="product">
        <img src={img2} alt="Product 2"/>
        <h3>Book2</h3>
        <p>Price: $15</p>
        <button onClick={handleAddToCart}>Add to Cart</button>    
        </div>
        <div className="product">
        <img src={img3} alt="Product 3"/>
        <h2>Book3</h2>
        <p>Price: $20</p>
        <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
       </div>
       <Footer/>
    </>
  )
}
export default Product