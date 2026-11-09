import { useEffect } from "react";
import { notifyWebsiteVisit } from "../services/api";

export default function VisitorTracker(){
  useEffect(()=>{
    if(sessionStorage.getItem("zv_visit_notified")) return;
    const user=(()=>{try{return JSON.parse(localStorage.getItem("zv_user")||"null")}catch{return null}})();
    notifyWebsiteVisit({
      path:window.location.pathname+window.location.search,
      referrer:document.referrer||"Direct visit",
      screen:`${window.innerWidth}x${window.innerHeight}`,
      user:user?{id:user.id,name:user.name,email:user.email,role:user.role}:null
    }).then(()=>sessionStorage.setItem("zv_visit_notified","1")).catch(()=>{});
  },[]);
  return null;
}
