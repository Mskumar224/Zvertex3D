import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import ResetPassword from "./pages/ResetPassword";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Configure from "./pages/Configure";
import Marketplace from "./pages/Marketplace";
import Store from "./pages/Store";
import VendorRegister from "./pages/VendorRegister";
import Login from "./pages/Login";
import { Navigate } from "react-router-dom";
import VerifyEmail from "./pages/VerifyEmail";
import FutureProjects from "./pages/FutureProjects";
import VendorDashboard from "./pages/VendorDashboard";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
import Industry from "./pages/Industry";


export default function App() {
  const location = useLocation();
  useEffect(()=>{if(location.hash){requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());}else window.scrollTo(0,0);},[location.key,location.pathname,location.hash]);
  const isMarketplace = location.pathname === "/marketplace" || location.pathname.startsWith("/store/");
  return <div className={`app-shell ${isMarketplace ? "marketplace-shell" : ""}`}><Navbar/><main className="main-content"><Routes>
    <Route path="/" element={<Home/>}/><Route path="/company" element={<Home/>}/><Route path="/configure" element={<Configure/>}/><Route path="/marketplace" element={<Marketplace/>}/><Route path="/store/:slug" element={<Store/>}/><Route path="/future-projects" element={<FutureProjects/>}/><Route path="/solutions/:slug" element={<Industry/>}/><Route path="/vendor/register" element={<VendorRegister/>}/><Route path="/reset-password" element={<ResetPassword/>}/><Route path="/login" element={<Login/>}/><Route path="/signup" element={<Navigate to="/vendor/register" replace/>}/><Route path="/verify-email" element={<VerifyEmail/>}/><Route path="/vendor/dashboard" element={<VendorDashboard/>}/><Route path="/admin/login" element={<AdminLogin/>}/><Route path="/admin" element={<AdminDashboard/>}/><Route path="*" element={<NotFound/>}/>
  </Routes></main><a className="business-whatsapp" href="https://wa.me/917671002824" target="_blank" rel="noopener noreferrer">WhatsApp support</a>{!isMarketplace && <Footer/>}</div>;
}
