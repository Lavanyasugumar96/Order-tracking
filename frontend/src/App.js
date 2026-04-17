import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import CreateOrder from "./pages/CreateOrder";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";

function Layout() {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("token");

  return (
    <>
      {/* ✅ Show navbar only if logged in AND not on login page */}
      {isLoggedIn && location.pathname !== "/" && <Navbar />}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/create" element={<CreateOrder />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}