const router=require('express').Router();
const multer=require('multer'); const sharp=require('sharp'); const {heightmapToBinaryStl}=require('../utils/stl');
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:5*1024*1024},fileFilter:(req,file,cb)=>cb(null,/^image\/(png|jpeg|webp)$/.test(file.mimetype))});
router.post('/heightmap',upload.single('image'),async(req,res)=>{try{if(!req.file)return res.status(400).json({message:'Image is required.'});const widthMm=Math.min(300,Math.max(20,Number(req.body.width)||100));const depthMm=Math.min(300,Math.max(20,Number(req.body.depth)||100));const heightMm=Math.min(30,Math.max(1,Number(req.body.height)||8));const raw=await sharp(req.file.buffer,{limitInputPixels:16000000}).resize({width:256,height:256,fit:"inside",withoutEnlargement:true}).ensureAlpha().raw().toBuffer({resolveWithObject:true});const {data,info}=raw;const result=heightmapToBinaryStl(data,info.width,info.height,widthMm,depthMm,heightMm);res.status(201).json({id:null,stlBase64:result.buffer.toString('base64'),width:widthMm,depth:depthMm,height:heightMm,vertices:result.vertices,sourceWidth:info.width,sourceHeight:info.height,temporary:true});}catch(e){console.error(e);res.status(500).json({message:'Unable to generate relief preview.'});}});
const rateLimit=require('express-rate-limit');
const {validateBinaryStl,MAX_STL_BYTES}=require('../utils/reconstruction');
const enabled=()=>process.env.RECONSTRUCTION_ENABLED==='true'&&/^https:\/\//.test(process.env.RECONSTRUCTION_URL||'');
router.get('/reconstruction-status',(req,res)=>res.json({enabled:enabled()}));
router.post('/reconstruct',rateLimit({windowMs:3600000,max:5,standardHeaders:true,legacyHeaders:false}),upload.single('image'),async(req,res)=>{
 if(!enabled())return res.status(503).json({message:'Automatic reconstruction is not configured.'});
 if(!req.file)return res.status(400).json({message:'A JPEG, PNG or WebP image is required.'});
 try{
  const image=await sharp(req.file.buffer,{limitInputPixels:16000000}).rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).png().toBuffer();
  const body=new FormData();body.append('image',new Blob([image],{type:'image/png'}),'reference.png');
  const headers=process.env.RECONSTRUCTION_TOKEN?{Authorization:`Bearer ${process.env.RECONSTRUCTION_TOKEN}`}:{ };
  const response=await fetch(process.env.RECONSTRUCTION_URL,{method:'POST',body,headers,signal:AbortSignal.timeout(100000),redirect:'error'});
  if(!response.ok||!response.body)throw Error('Provider unavailable');
  const reader=response.body.getReader();let size=0;const chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>MAX_STL_BYTES){await reader.cancel();throw Error('Model exceeds size limit');}chunks.push(Buffer.from(value));}
  const stl=Buffer.concat(chunks);if(!validateBinaryStl(stl))throw Error('Invalid binary STL');
  res.set('Cache-Control','no-store').type('application/octet-stream').send(stl);
 }catch(e){console.warn('Reconstruction failed:',e.message);res.status(502).json({message:'Automatic reconstruction failed. Request manual CAD review instead.'});}
});
module.exports=router;
