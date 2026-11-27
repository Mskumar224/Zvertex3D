import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';
import {applications} from '../data/applications';
export default function ApplicationSlides(){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches),[hover,setHover]=useState(false),[focused,setFocused]=useState(false);
 const touch=useRef(null); const count=applications.length; const item=applications[index];
 const move=delta=>setIndex(i=>(i+delta+count)%count);
 useEffect(()=>{if(paused||hover||focused)return;const timer=setInterval(()=>setIndex(i=>(i+1)%count),6500);return()=>clearInterval(timer)},[paused,hover,focused,count]);
 return <section id="applications" className="zv53-applications" aria-label="Manufacturing applications" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocus={()=>setFocused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
 <div className="container"><div className="zv-kicker">ENGINEERING FOR EVERY APPLICATION</div><h2>What are you building?</h2>
 <div className="zv53-slide" onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{if(touch.current===null)return;const delta=e.changedTouches[0].clientX-touch.current;touch.current=null;if(Math.abs(delta)>55)move(delta<0?1:-1)}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>
 <div className="zv53-slide-image"><img key={item.image} src={'/showcase/'+item.image} alt={item.alt} loading="lazy"/><span>Representative application imagery</span></div>
 <div className="zv53-slide-copy" aria-live={paused?'polite':'off'}><small>{String(index+1).padStart(2,'0')} / {String(count).padStart(2,'0')} · {item.name}</small><h3>{item.title}</h3><p>{item.description}</p><Link className="zv-button zv-button-primary" to="/configure" state={{purpose:item.name,service:item.name}}>Get a quote <ArrowRight size={18}/></Link></div>
 </div><div className="zv53-slide-controls"><button type="button" aria-label="Previous application" onClick={()=>move(-1)}><ChevronLeft/></button><div className="zv53-slide-tabs">{applications.map((a,i)=><button type="button" key={a.name} aria-pressed={i===index} onClick={()=>setIndex(i)}>{a.name}</button>)}</div><button type="button" aria-label="Next application" onClick={()=>move(1)}><ChevronRight/></button><button type="button" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(p=>!p)}>{paused?<Play/>:<Pause/>}</button></div></div></section>
}
