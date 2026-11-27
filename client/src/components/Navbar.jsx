import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, LogIn, Bot, ArrowUpRight, UploadCloud } from "lucide-react";
import { useState } from "react";
import Button from "@mui/material/Button";

export default function Navbar(){
  const location=useLocation(); const [open,setOpen]=useState(false); const navigate=useNavigate();
  const token=localStorage.getItem("zv_token");let role,user;try{user=JSON.parse(localStorage.getItem("zv_user")||"null");role=user?.role}catch{}
  const logout=()=>{localStorage.removeItem("zv_token");localStorage.removeItem("zv_user");navigate("/");setOpen(false)};
  const links=[["Industries","/#who-are-you"],["Capabilities","/#capabilities"],["Applications","/#applications"],["Product Innovation Hub","/configure"],["Marketplace","/marketplace"],["Future Projects","/future-projects"]];
  return <header className="nav-wrap site-nav-wrap corporate-nav">
    <div className="corporate-topline"><div className="container corporate-topline-inner"><span>MANUFACTURING & INNOVATION</span><div><a href="mailto:info@zvertex3d.com">info@zvertex3d.com</a><span className="topline-separator">·</span><a href="tel:+917671002824">+91 76710 02824</a></div></div></div>
    <nav className="nav site-main-nav corporate-main-nav container"><Link className="brand" to="/" onClick={()=>{setOpen(false);window.scrollTo({top:0,behavior:"instant"});}}><img className="nav-uploaded-logo" src="/brand/zvertex-wordmark.jpg" alt="Zvertex3D — Manufacturing & Innovation"/></Link><div className={`nav-links corporate-nav-links ${open?"is-open":""}`}>{links.map(([label,href])=><NavLink key={label} to={href} className={()=>location.pathname+location.hash===href?"active":""} onClick={()=>setOpen(false)}>{label==="Future Projects"&&<Bot size={14}/>} {label}</NavLink>)}{token?<><span className="zv-signed-in">{user?.name||user?.email||"Signed in"}</span><NavLink to={role==="admin"?"/admin":"/vendor/dashboard"} onClick={()=>setOpen(false)}>Dashboard</NavLink><button className="nav-text-button" onClick={logout}>Log out</button></>:<NavLink to="/login" onClick={()=>setOpen(false)}><LogIn size={15}/> Partner login</NavLink>}<Button component={Link} to="/configure" onClick={()=>setOpen(false)} className="nav-cta" variant="contained" size="medium" startIcon={<UploadCloud size={16}/>} endIcon={<ArrowUpRight size={14}/>}>Get a quote</Button></div><button className="mobile-menu" onClick={()=>setOpen(v=>!v)} aria-label="Toggle navigation" aria-expanded={open}>{open?<X/>:<Menu/>}</button></nav>
  </header>
}
