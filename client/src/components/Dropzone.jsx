import { UploadCloud, FileBox } from "lucide-react";
import { useRef, useState } from "react";
const ACCEPT=".png,.jpg,.jpeg,.webp,.stl,.step,.stp,.iges,.igs,.dxf,.dwg,.obj,.3mf,.pdf";
const TYPES=new Set(["image/png","image/jpeg","image/webp","model/stl","application/sla","application/pdf","model/obj","model/3mf"]);
const EXT=/\.(png|jpe?g|webp|stl|step|stp|iges|igs|dxf|dwg|obj|3mf|pdf)$/i;
export default function Dropzone({onFile,compact=false}){
 const inputRef=useRef(null); const [message,setMessage]=useState("");
 const pick=file=>{if(!file)return; if(!TYPES.has(file.type)&&!EXT.test(file.name)){setMessage("We got you — please send a supported photo, STL, STEP, CAD/drawing or PDF. You can also email info@zvertex3d.com.");return;} if(file.size>20*1024*1024){setMessage("We got you — that file is over 20 MB. Please reduce the size or email it to info@zvertex3d.com.");return;} setMessage(""); onFile(file);};
 return <div><div className={`dropzone ${compact?"compact":""}`} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();pick(e.dataTransfer.files?.[0])}} onClick={()=>inputRef.current?.click()} role="button" tabIndex={0} onKeyDown={e=>e.key==="Enter"&&inputRef.current?.click()}>
  <input ref={inputRef} hidden type="file" accept={ACCEPT} onChange={e=>pick(e.target.files?.[0])}/>
  <div className="drop-icon"><UploadCloud size={compact?22:30}/></div><div><strong>{compact?"Replace file":"Drop your file here"}</strong><p>{compact?"Photo · STL · STEP · CAD · PDF":"Photo, STL, STEP, CAD/drawing or PDF · up to 20 MB"}</p></div><FileBox className="drop-image" size={34}/>
 </div>{message&&<div className="form-notice">{message}</div>}</div>;
}
