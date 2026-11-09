import { ArrowRight, Check, UploadCloud, Mail } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { solutionMap } from "../data/solutions";

export default function Industry(){
 const {slug}=useParams(); const item=solutionMap[slug];
 if(!item)return <section className="section"><div className="container"><h1>Solution not found</h1><Link className="button primary" to="/">Back home</Link></div></section>;
 const Icon=item.icon;
 return <section className="industry-page zv-industry-page">
  <div className="industry-hero"><div className="container industry-hero-grid">
    <div><div className="eyebrow">ZVERTEX3D · {item.label.toUpperCase()}</div><h1>Manufacturing support for <em>{item.label}.</em></h1><p>{item.synopsis}</p><div className="hero-actions"><Link className="button primary large" to="/configure" state={{industry:item.slug}}><UploadCloud size={18}/> {item.cta}</Link><Link className="button ghost large" to="/#who-are-you">Explore industries <ArrowRight size={17}/></Link></div></div>
    <div className="zv-industry-photo"><img src={item.image} alt={`Photograph of a physical 3D printed sample relevant to ${item.label}`} /><div><span><Icon size={16}/> ZVERTEX3D SAMPLE PHOTOGRAPH</span><strong>Physical models. Practical manufacturing.</strong></div></div>
  </div></div>

  <div className="container section industry-overview"><div className="industry-overview-copy"><div><div className="eyebrow">YOUR REQUIREMENT</div><h2>Designed around <em>your application.</em></h2></div><p>{item.overview||item.synopsis}</p><p>We focus on practical applications where custom geometry, rapid iteration, small quantities or physical communication add value. Upload what you already have — a photo, drawing, STL, STEP or CAD file — and our team will assess the manufacturing route.</p><div className="industry-benefits"><span><Check/> Application-focused design review</span><span><Check/> Material and finish guidance</span><span><Check/> Prototype to small-batch pathway</span><span><Check/> Direct support from Zvertex3D</span></div></div><div className="industry-highlight"><Icon/><strong>Engineering-first review</strong><p>We assess the actual requirement, intended use, geometry and quantity before recommending a manufacturing approach. No generic concept renders are presented as completed work.</p></div></div>

  <div className="container section industry-body"><div className="section-heading"><div><div className="eyebrow">PRACTICAL APPLICATIONS</div><h2>What can we make <em>for you?</em></h2></div><p>These are examples, not a fixed catalogue. Send a photo, drawing, STL, STEP or CAD file and we will assess the geometry, material and manufacturing route.</p></div><div className="usecase-grid">{item.useCases.map((useCase,i)=><article key={useCase}><span>0{i+1}</span><Check size={18}/><h3>{useCase}</h3><p>{item.useCaseDetails?.[i]||'Configured around your dimensions, application and expected finish.'}</p></article>)}</div></div>

  <div className="section industry-process"><div className="container industry-process-grid"><div><div className="eyebrow">HOW TO START</div><h2>Show us the <em>idea.</em></h2><p>Don't worry if your file is incomplete. A drawing, reference photograph or early concept is enough to start a conversation.</p></div><div className="industry-steps"><div><strong>01</strong><span>Upload your file or photo</span></div><div><strong>02</strong><span>We review manufacturability</span></div><div><strong>03</strong><span>We recommend material & route</span></div><div><strong>04</strong><span>We send a quote and next steps</span></div></div></div></div>
  <div className="container section industry-cta"><div className="cta-banner"><div><div className="eyebrow">READY TO START?</div><h2>Let's turn your {item.label.toLowerCase()} idea into something physical.</h2><p className="muted">Your uploaded file is used for this request and is not saved in our customer database.</p></div><Link className="button primary large" to="/configure" state={{industry:item.slug}}><UploadCloud size={18}/> Upload & request a quote</Link></div></div>
  <div className="container industry-direct-help"><Mail size={18}/><span>Need help? Contact <a href="mailto:info@zvertex3d.com">info@zvertex3d.com</a> or submit your requirement through the project form.</span></div>
 </section>;
}
