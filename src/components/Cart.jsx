import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // useEffect(() => {
  //   const cart = JSON.parse(localStorage.getItem("cart")) || [];
  //   setCartItems(cart);
  // }, []); 
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

      // 🔹 NEW: ensure each item has quantity
    const cartWithQty = cart.map(item => ({
      ...item,
       quantity: item.quantity || 1
    }));



    setCartItems(cartWithQty);
  }, []);  
  let totalprice=0;
  cartItems.forEach(item => {
    totalprice += item.price*item.quantity;
  })    
  const increaseQty = (index) => {
    const updatedCart = [...cartItems];
    updatedCart[index].quantity = (updatedCart[index].quantity || 1) + 1;
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartItems(updatedCart);
  };

  const decreaseQty = (index) => {
    const updatedCart = [...cartItems];
    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      setCartItems(updatedCart);
    }
  };


  return (
    <>
      <Header />

      <div style={{ paddingTop: "120px", paddingBottom: "80px", textAlign: "center" }}>
        <h1>Your Cart</h1>

        {cartItems.length === 0 ? (
          <h3>No items in cart</h3>
        ) : (
          <div className="products">
            {cartItems.map((item, index) => (
              <div className="product" key={index}>
                <img src={item.thumbnail} alt={item.title} />
                <h3>{item.title}</h3>
                <p>Price: ₹{item.price}</p>
                <div>
                  <button  className="quantity"onClick={() => decreaseQty(index)}>-</button>
                  <span style={{ margin: "0 20px" }}>Item count: {item.quantity}</span>
                  <button className="quantity" onClick={() => increaseQty(index)}>+</button>
                </div>
                <button className="quantity" onClick={() => {
                    const updatedCart = cartItems.filter((_, i) => i !== index);
                    localStorage.setItem("cart", JSON.stringify(updatedCart));
                    setCartItems(updatedCart);
                }}>Remove from Cart</button>
              </div>
            ))}
          </div>
        )}
        <h2>Total Price: ₹{totalprice}</h2>

        
      </div>

      <Footer />
    </>
  );
}

export default Cart;