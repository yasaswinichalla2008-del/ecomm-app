
 import { use } from "react";
import image from "../images/blackbag.png";
import { Link, useNavigate } from "react-router-dom";

function Header(){
  const name=localStorage.getItem("username");
  const navigate=useNavigate();
  

  const handleLogout=()=>{  
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    localStorage.removeItem("cart");


    navigate("/login");

  }
  return(
    <>
       <header className="header">
        <div className="head">
        <img src={image} alt="Bag Logo" className="bag-logo" height="40px" width="19px" />  

        <h3 className="myshop">My Shop</h3>
        </div>
        
      
        <div className="logo">
          <Link to="/" className="link">Home</Link>
          <Link to="/product1" className="link">Product</Link>
          <Link to="/cart" className="link">Cart</Link>
         
          {/* <div className="user">
            Welcome, User
          </div> */}
           {name?<button className="logout" onClick={handleLogout}>Logout</button>:null}

          <div className="user">
        {name ? `Welcome, ${name}` : ""}
      </div>

      
        </div>
        
      
      
      </header>
    </>
  )
}
export default Header