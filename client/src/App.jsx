import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import { Dashboard } from "./Dashboard.jsx";
import { Youraccount } from "./component/Youraccount.jsx";
import { Checkout } from "./component/Checkout.jsx";
import { Orderpage } from "./component/Orderpage.jsx";
import { CartPage } from "./component/CartPage.jsx";

import { SellerDashboard } from "./component/SellerDashboard.jsx";
import { DeliveryDashboard } from "./component/DeliveryDashboard.jsx";
import { WishlistPage } from "./component/WishlistPage.jsx";
import { ProductPage } from "./component/ProductPage.jsx";
import { CategoryPage } from "./component/CategoryPage.jsx";

import { Addrole } from "./component/Addrole.jsx";

import { Loginrole } from "./component/Loginrole.jsx";

// ... import your other components ...

export default function App() {
  // Simple check for access token
  const isAuthenticated = !!localStorage.getItem("accessToken");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Protected Routes */}
        <Route 
          path="/account" 
          element={isAuthenticated ? <Youraccount /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/checkout" 
          element={isAuthenticated ? <Checkout /> : <Navigate to="/login" />} 
        />

        <Route
          path="/order"
          element={<Orderpage/>}
        />

        <Route
          path="/cart"
          element={<CartPage/>}
        />

        <Route
          path="/seller"
          element={<SellerDashboard/>}
        />

        <Route
          path="/delivery"
          element={<DeliveryDashboard/>}
        />

        <Route
          path="/add-role"
          element={<Addrole/>}
        />

        <Route
          path="/login-role"
          element={<Loginrole/>}
        />

        <Route
          path="/wishlist"
          element={<WishlistPage/>}
        />
        <Route
          path="/product/:id"
          element={<ProductPage/>}
        />

        <Route path="/category/:categoryName" element={<CategoryPage />} />


        {/* Add similar ternary checks for /order, /seller, and /delivery */}
      </Routes>
    </BrowserRouter>
  );
}