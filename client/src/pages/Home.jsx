import { processGroups, materialGroups, hybridRoutes } from '../data/manufacturing.mjs';
import Configure from "./Configure";
import { Link } from "react-router-dom";
import {
  ArrowRight, Check, Factory, Mail, MapPin, Phone, UploadCloud, Wrench,
  Layers3, ScanLine, Boxes, Cog, Drill, Clapperboard, ShieldCheck,
  PackageCheck, Workflow, FlaskConical, Ruler, Sparkles
} from "lucide-react";

const technologyRoutes = [
  { tag: "IN-HOUSE CAPABILITY", title: "FDM / FFF", detail: "Thermoplastic parts for functional prototypes, fixtures, housings and suitable end-use applications.", materials: "PLA / PLA+ · PETG · ABS / ASA · TPU / TPE · PA / Nylon · PC · CF / GF composites · PEEK / PEKK via compatible specialist processes", image: "/showcase/industrial-system-wide.jpg", alt: "Physical engineering model produced using filament-based additive manufacturing", status: "Available in-house" },
  { tag: "PROJECT-BASED NETWORK", title: "SLA / DLP / MSLA", detail: "Fine-detail resin parts, smooth surfaces, master patterns, visual models and precision prototypes.", materials: "Standard · tough · flexible · clear · high-temperature · castable · engineering resins", image: "/showcase/cap-moulding-casting.jpg", alt: "Resin additive manufacturing prototype components", status: "Partner-enabled" },
  { tag: "PROJECT-BASED NETWORK", title: "SLS / MJF", detail: "Durable polymer parts with complex geometry, functional assemblies and repeatable batches.", materials: "PA12 · PA11 · glass-filled nylon · TPU (subject to process availability)", image: "/showcase/cap-3d-printing.jpg", alt: "White 3D printed engineering part with internal channels", status: "Partner-enabled" },
  { tag: "SPECIALIST METAL ROUTE", title: "Metal additive manufacturing", detail: "Complex metal geometries for suitable engineering applications using powder-bed fusion and other specialist metal AM routes.", materials: "AlSi10Mg aluminium · 316L stainless steel · Ti-6Al-4V titanium · Inconel · tool steel (route dependent)", image: "/showcase/hero-metal-additive.jpg", alt: "Metal 3D printed component produced using powder bed fusion additive manufacturing", status: "Specialist partner route" },
  { tag: "COMPLEMENTARY PROCESS", title: "CNC & metal fabrication", detail: "Machined metal interfaces, plates, shafts, brackets and fabricated components that integrate with printed parts.", materials: "Aluminium · mild steel · stainless steel · brass · copper and specified alloys", image: "/showcase/cap-metal-manufacturing.jpg", alt: "Laser cutting process on a metal sheet", status: "Partner-enabled" },
  { tag: "HYBRID MANUFACTURING", title: "Printed + machined assemblies", detail: "Combine printed geometry with metal inserts, fasteners, shafts, bearings, sheet-metal parts and finishing.", materials: "Engineering polymers + metals + elastomers + surface finishes", image: "/showcase/cap-injection-moulding.jpg", alt: "Finished plastic components from a moulding process", status: "Integrated project route" }
];

const manufacturingRoutes = [
  { icon: FlaskConical, title: "Silicone moulds & vacuum casting", range: "One-offs to short runs", text: "Create a 3D printed or machined master, build a silicone mould, then cast polyurethane, resin or suitable elastomer parts. Useful when you need more parts than a one-off prototype but are not ready for hard production tooling.", image: "/showcase/cap-moulding-casting.jpg" },
  { icon: Boxes, title: "Injection moulding", range: "Repeat and higher-volume production", text: "Use 3D printing to prove geometry and accelerate tooling development; move to machined moulds and conventional injection moulding when volumes, tolerances and economics justify it.", image: "/showcase/cap-injection-moulding.jpg" },
  { icon: Cog, title: "CNC machining & metalwork", range: "Precision metal components", text: "Pair additive parts with CNC-milled or turned metal components, laser-cut sheet metal, welded/fabricated structures and finishing for complete assemblies.", image: "/showcase/cap-metal-manufacturing.jpg" },
  { icon: Workflow, title: "Jigs, fixtures & rapid tooling", range: "Production-floor support", text: "Design and manufacture drill guides, assembly nests, checking aids, inspection gauges, positioning fixtures, soft jaws and custom tooling for manufacturing workflows.", image: "/showcase/industrial-system-wide.jpg" }
];

const whyUs = [
  [ScanLine, "Start with the engineering problem", "We look at function, geometry, operating conditions, quantity and fit — not just the file format."],
  [Layers3, "Choose the right process", "We compare additive, subtractive, moulding and hybrid routes instead of forcing every job into one technology."],
  [ShieldCheck, "Prototype before committing", "Validate dimensions, assembly and design intent before investing in production tooling."],
  [PackageCheck, "One coordinated project path", "From design review and prototyping to tooling, production coordination and delivery." ]
];

const propServices = ["Character busts, heads and display sculptures", "Creature parts, masks, helmets and costume components", "Screen props, set dressing and scale models", "Detachable assemblies, fitment and internal mounting", "Texture, surface preparation, priming and paint-ready finishing", "Large-format parts split, joined and assembled"];

export default function Home() {
  return (
    <div className="zv-corporate-home zv-manufacturing-home">
      <Configure compact/>
      <section className="zv-hero zv-manufacturing-hero">
        <div className="container zv-hero-grid">
          <div className="zv-hero-copy">
            <div className="zv-eyebrow"><span /> ZVERTEX PRIVATE LIMITED · HYDERABAD, INDIA</div>
            <h1>One engineering partner. <em>Multiple manufacturing routes.</em></h1>
            <p className="zv-hero-lead">Zvertex3D helps businesses turn product ideas, CAD files, drawings and physical-part requirements into manufacturable components. We combine 3D printing with machining, moulding, metal fabrication and production methods to find the right route for each project.</p>
            <div className="zv-hero-actions">
              <Link className="zv-button zv-button-primary" to="/configure"><UploadCloud size={18}/> Discuss a requirement</Link>
              <a className="zv-button zv-button-secondary" href="#manufacturing-routes">Explore our capabilities <ArrowRight size={17}/></a>
            </div>
            <div className="zv-proof-points">
              <span><Check size={16}/> Engineering-led process selection</span>
              <span><Check size={16}/> Additive + traditional manufacturing</span>
              <span><Check size={16}/> Prototype to production pathway</span>
            </div>
          </div>
          <div className="zv-hero-photo-wrap">
            <img className="zv-hero-photo" src="/showcase/hero-metal-additive.jpg" alt="Industrial laser cutting machine working on sheet metal" fetchPriority="high"/>
            <div className="zv-photo-caption"><span>ADDITIVE · SUBTRACTIVE · HYBRID</span><strong>From a digital design to a production-ready part</strong></div>
            <div className="zv-photo-index"><Factory size={16}/> Manufacturing & product development</div>
          </div>
        </div>
      </section>

      <section className="zv-purpose-band">
        <div className="container zv-purpose-grid">
          <div><span>OUR PURPOSE</span><h2>Make manufacturing more accessible, adaptable and practical.</h2></div>
          <p>We help engineering teams, manufacturers, product companies and creative studios reduce the distance between an idea and a physical outcome — selecting the right technology, material and production method for the job.</p>
        </div>
      </section>

      <section className="zv-section zv-why-section">
        <div className="container">
          <div className="zv-section-heading"><div><div className="zv-kicker">WHY ZVERTEX</div><h2>Not just a printer. <em>A manufacturing problem-solver.</em></h2></div><p>Different parts need different processes. We help you make an informed decision before committing time and money.</p></div>
          <div className="zv-why-grid">{whyUs.map(([Icon,title,copy])=><article key={title}><div><Icon size={21}/></div><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </div>
      </section>

      <section className="zv-section zv-tech-section" id="manufacturing-routes">
        <div className="container">
          <div className="zv-section-heading"><div><div className="zv-kicker">3D PRINTING TECHNOLOGY & MATERIALS</div><h2>More than one way to <em>build a part.</em></h2></div><p>We use our in-house FDM capability and coordinate specialist additive technologies through project-based manufacturing partners. Technology and material availability are confirmed against each requirement.</p></div>
          <div className="zv-tech-grid">{technologyRoutes.map((item,i)=><article className="zv-tech-card" key={item.title}>
            <div className="zv-tech-image"><img src={item.image} alt={item.alt} loading="lazy"/><span>{item.tag}</span></div>
            <div className="zv-tech-content"><div className="zv-tech-title-row"><h3>{item.title}</h3><small>{item.status}</small></div><p>{item.detail}</p><div className="zv-materials"><strong>Material examples</strong><span>{item.materials}</span></div></div>
          </article>)}</div>
          <p className="zv-capability-disclaimer">Capability transparency: FDM/FFF is our current in-house additive process. SLA/DLP/MSLA, SLS/MJF, metal additive manufacturing, CNC machining and other specialist processes are arranged through external manufacturing partners where suitable. They are not represented as machines owned or operated by Zvertex.</p>
        </div>
      </section>

      <section className="zv-section zv-hybrid-section">
        <div className="container">
          <div className="zv-section-heading"><div><div className="zv-kicker">HYBRID & COMPLEMENTARY MANUFACTURING</div><h2>Use 3D printing to unlock <em>the next process.</em></h2></div><p>3D printing is often the starting point — for a master, pattern, prototype, mould insert or custom geometry. The final part may come from casting, machining or moulding.</p></div>
          <div className="zv-route-grid">{manufacturingRoutes.map(({icon:Icon,title,range,text,image})=><article className="zv-route-card" key={title}><div className="zv-route-image"><img src={image} alt={`${title} manufacturing reference`} loading="lazy"/></div><div className="zv-route-body"><div className="zv-route-icon"><Icon size={20}/></div><span>{range}</span><h3>{title}</h3><p>{text}</p></div></article>)}</div>
          <div className="zv-batch-path"><div><strong>01 · Prototype</strong><span>3D printed or machined master</span></div><ArrowRight/><div><strong>02 · Short run</strong><span>Silicone mould + PU / resin casting</span></div><ArrowRight/><div><strong>03 · Scale up</strong><span>Production tooling + injection moulding</span></div></div>
        </div>
      </section>

      <section className="zv-section" id="manufacturing-catalog"><div className="container"><div className="zv-section-heading"><div><div className="zv-kicker">ONE PLATFORM · MULTIPLE PROCESSES</div><h2>Explore the manufacturing ecosystem.</h2></div><p>FDM is our in-house capability. All other processes and materials are subject to engineering review and partner availability.</p></div><div className="zv-why-grid">{Object.entries(processGroups).map(([group,items])=><article key={group}><h3>{group}</h3><p>{items.join(' · ')}</p></article>)}</div><h2>Material possibilities</h2><div className="zv-why-grid">{Object.entries(materialGroups).map(([group,items])=><article key={group}><h3>{group}</h3><p>{items.join(' · ')}</p></article>)}</div><h2>Hybrid manufacturing pathways</h2><div className="zv-why-grid">{hybridRoutes.map(([name,route])=><article key={name}><h3>{name}</h3><p>{route}</p></article>)}</div><Link className="zv-button zv-button-primary" to="/configure">Configure your project</Link></div></section>
      <section className="zv-film-section" id="film-production">
        <div className="container zv-film-grid">
          <div className="zv-film-photo"><img src="/showcase/cap-film-props.jpg" alt="Large 3D printed mech sculpture being assembled in a workshop, representative of production prop fabrication" loading="lazy"/><span>FILM · OTT · THEATRE · DISPLAY</span></div>
          <div className="zv-film-copy"><div className="zv-kicker">A DEDICATED CREATIVE MANUFACTURING VERTICAL</div><h2>Film production <em>props & physical builds.</em></h2><p>We welcome requirements from film production houses, art departments, prop designers and creative studios. From a digital sculpt or reference image, we can help develop physical props using suitable 3D printing, moulding, fabrication and finishing routes.</p>
            <div className="zv-film-services">{propServices.map(x=><span key={x}><Check size={15}/>{x}</span>)}</div>
            <div className="zv-film-note"><Clapperboard size={18}/><span>Share a reference, dimensions, quantity, finish and production deadline. We will review the build approach and quotation options.</span></div>
            <Link className="zv-button zv-button-primary" to="/configure" state={{industry:"film-production-props"}}>Discuss a film prop project <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>

      <section className="zv-section zv-capabilities-section" id="capabilities">
        <div className="container">
          <div className="zv-section-heading"><div><div className="zv-kicker">WHAT WE CAN HELP MANUFACTURE</div><h2>From a single component to a <em>complete workflow.</em></h2></div><p>Every project is reviewed for technical fit, material, quantity, finish and the most practical route to manufacture.</p></div>
          <div className="zv-capability-grid zv-capability-grid-expanded">
            {[
              [Wrench,"Functional components","Brackets, housings, covers, mounts, ducts and suitable replacement parts."],
              [Drill,"Jigs & fixtures","Drill guides, assembly nests, locating aids, soft jaws and positioning fixtures."],
              [Ruler,"Inspection & gauges","Checking fixtures, go/no-go concepts, templates and custom measurement aids."],
              [Boxes,"Prototype & batch parts","Concept, fit-check and functional prototypes; repeat small-batch components."],
              [Cog,"Metal-integrated assemblies","Printed polymer parts combined with machined or fabricated metal hardware."],
              [Sparkles,"Models, props & displays","Architectural models, product displays, film props and physical presentation models."]
            ].map(([Icon,title,copy],i)=><article className="zv-capability-card" key={title}><div className="zv-cap-icon"><Icon size={21}/></div><span className="zv-card-number">0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="zv-process-section"><div className="container zv-process-layout"><div><div className="zv-kicker zv-kicker-light">HOW WE WORK</div><h2>One brief.<br/><em>The right route.</em></h2><p>Send the part, drawing or problem. We assess what it needs to do, then recommend the manufacturing route that makes sense.</p></div><div className="zv-process-list">
        <div><span>01</span><div><strong>Share your requirement</strong><p>Upload CAD, STL, STEP, drawing, reference photo or a short description.</p></div></div>
        <div><span>02</span><div><strong>Engineering & process review</strong><p>We assess function, geometry, material, quantity, tolerance and finish.</p></div></div>
        <div><span>03</span><div><strong>Route & quotation</strong><p>We recommend additive, machining, moulding or a hybrid combination and explain the scope.</p></div></div>
        <div><span>04</span><div><strong>Manufacture & delivery</strong><p>After approval, we coordinate the agreed production route and delivery.</p></div></div>
      </div></div></section>

      <section className="zv-contact-section"><div className="container zv-contact-card"><div><div className="zv-kicker">LET'S DISCUSS YOUR REQUIREMENT</div><h2>Have a component, product or production challenge?</h2><p>Send your drawing, sample or reference. Our team will review the requirement and respond with a practical next step.</p></div><div className="zv-contact-actions"><Link className="zv-button zv-button-primary" to="/configure"><UploadCloud size={17}/> Submit a project</Link><a href="mailto:info@zvertex3d.com" className="zv-contact-link"><Mail size={16}/> info@zvertex3d.com</a><a href="tel:+917671002824" className="zv-contact-link"><Phone size={16}/> +91 76710 02824</a></div></div></section>
      <section className="zv-location-strip"><div className="container"><MapPin size={18}/><span>8JH8+GFR, IPM Blood Bank Colony, Hayathnagar_Khalsa, Hyderabad, Telangana 501505</span><a target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=8JH8%2BGFR%2C%20IPM%20Blood%20Bank%20Colony%2C%20Hayathnagar_Khalsa%2C%20Hyderabad%2C%20Telangana%20501505">View location <ArrowRight size={14}/></a></div></section>
    </div>
  );
}
