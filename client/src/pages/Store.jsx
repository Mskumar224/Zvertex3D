import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin, Package, ShieldCheck, Star, ExternalLink, FileBox } from "lucide-react";
import VendorDashboard from "./VendorDashboard";
import { getMe, getStore } from "../services/api";

export default function Store() {
  const { slug } = useParams();
  const [vendor, setVendor] = useState(null); const [owner,setOwner]=useState(null); const [editing,setEditing]=useState(false);
  useEffect(()=>{if(localStorage.getItem("zv_token"))getMe().then(r=>setOwner(r.data.vendor?.id)).catch(()=>{});},[]);
  useEffect(()=>{getStore(slug).then(r=>setVendor(r.data)).catch(()=>setVendor(false))},[slug]);

  if (vendor === false) return <section className="center-page"><div className="empty-card"><h2>Store not found</h2><Link to="/marketplace">Browse makers</Link></div></section>;
  if (!vendor) return <section className="center-page"><div className="loader">Loading store…</div></section>;

  return <section className="store-page">
    {owner===vendor.id&&<div className="container zv-owner-bar"><button className="button primary" onClick={()=>{if(editing)getStore(slug).then(r=>setVendor(r.data));setEditing(!editing)}}>{editing?"Close editor & refresh":"Edit your storefront"}</button></div>}{editing&&owner===vendor.id&&<VendorDashboard embedded/>}
    <div className="store-hero"><div className="container store-hero-inner">
      <div className="store-logo"><img src="/zvertex-logo.png" alt="Zvertex3D" /></div>
      <div><div className="eyebrow">VERIFIED ZVERTEX3D VENDOR</div><h1>{vendor.storeName || vendor.name}</h1><p>{vendor.tagline}</p><div className="store-meta"><span><MapPin size={14}/> {vendor.city || "India"}</span><span><ShieldCheck size={14}/> Approved maker</span></div></div>
    </div></div>
    <div className="container store-content">
      <div><div className="section-heading"><div><div className="eyebrow">STORE</div><h2>Products & capabilities</h2></div></div>
        <div className="product-grid">{(vendor.products||[]).map(p=><div className="product-card" key={p._id||p.name}><div className="product-image">{p.image?<img src={p.image} alt={p.name}/>:<Package size={36}/>}</div><div className="product-body"><span className="product-category-label">{p.category||"Manufacturing & 3D models"}</span><h3>{p.name}</h3><p>{p.description}</p>{p.price!==undefined&&p.price!==null&&p.price!==""&&<strong>From ₹{Number(p.price||0).toLocaleString("en-IN")}</strong>}<div className="store-product-links">{p.fileTypes&&<span><FileBox size={13}/>{p.fileTypes}</span>}{p.modelUrl&&<a href={p.modelUrl} target="_blank" rel="noreferrer">Model files <ExternalLink size={13}/></a>}{p.productUrl&&<a href={p.productUrl} target="_blank" rel="noreferrer">Product details <ExternalLink size={13}/></a>}</div></div></div>)}</div>
        {!vendor.products?.length && <div className="empty-card">This vendor is setting up their product catalog.</div>}
      </div>
      <aside className="store-side"><h3>Why buy here?</h3><span><CheckCircle2/> Zvertex3D approved</span><span><CheckCircle2/> Custom manufacturing</span><span><CheckCircle2/> Zvertex3D coordinated orders</span><Link className="button primary full" to="/configure" state={{vendorId:vendor.id}}>Start a custom job <ArrowRight size={17}/></Link>{vendor.business_address&&<div className="zv-store-map"><h3>Business location</h3><p>{vendor.business_address}</p><iframe title="Vendor business location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={"https://maps.google.com/maps?q="+encodeURIComponent(vendor.business_address)+"&output=embed"}/><a href={"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(vendor.business_address)} target="_blank" rel="noreferrer">Get directions <ExternalLink size={14}/></a></div>}</aside>
    </div>
  </section>;
}