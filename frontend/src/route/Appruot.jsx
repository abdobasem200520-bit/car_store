import { Route, Routes } from "react-router-dom";
import Home from "../page/Home";
import Product from "../page/Product";
import Login from "../page/Login";
import Register from "../page/Register";
import Profile from "../page/Profile";
import Cart from "../page/Cart";



export default function Appruot() {
    return (
        <>

            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/product" element={<Product />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/cart" element={<Cart />} />
            </Routes>


        </>
    )
}
