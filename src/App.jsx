import {  HashRouter, Route, Routes } from "react-router"
import Home from "./components/Home"
import "./components/style.css"
import Product from "./components/Product"
import Login from "./components/Login"
import Cart from "./components/Cart"
import Product1 from "./components/Product1"
import Signup from "./components/Signup"



function App(){
  return(
    <>
    <HashRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      {/* <Route path="/product" element={<Product/>} /> */}
      <Route   path="/product1" element={<Product1/>} />


      <Route path="/login" element={<Login/>} />
      <Route path="/cart" element={<Cart/>} />
      <Route path="/signup" element={<Signup/>} />
    </Routes>
    </HashRouter>
    </>
  )
}
export default App
