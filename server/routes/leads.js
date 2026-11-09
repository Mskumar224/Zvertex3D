const router=require('express').Router(); const multer=require('multer'); const {sendQuoteRequestEmails,sendVisitorNotification}=require('../utils/mailer');
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:20*1024*1024}});
const safe=(value,max=500)=>String(value||'').trim().slice(0,max);

router.post('/visit',async(req,res)=>{
 try{
  const user=req.body?.user||null;
  const payload={path:safe(req.body?.path,300)||'/',referrer:safe(req.body?.referrer,500),screen:safe(req.body?.screen,40),ip:req.ip,time:new Date().toISOString(),userAgent:req.get('user-agent')||'Not available',user:user?{name:safe(user.name,120),email:safe(user.email,180),role:safe(user.role,40)}:null};
  await sendVisitorNotification(payload);
  res.status(204).end();
 }catch(e){console.error('Visit notification error:',e);res.status(204).end();}
});

router.post('/quote',upload.single('file'),async(req,res)=>{try{
 if(!req.file)return res.status(400).json({message:'Please upload a file or photo.'});
 const name=safe(req.body.name,120),email=safe(req.body.email,180),phone=safe(req.body.phone,80);
 if(!name||!email||!phone)return res.status(400).json({message:'Name, email and phone are required.'});
 const payload={name,email,phone,company:safe(req.body.company,180),projectType:safe(req.body.projectType,180),material:safe(req.body.material,80),quantity:safe(req.body.quantity,30),message:safe(req.body.message,3000),industry:safe(req.body.industry,100),estimate:safe(req.body.estimate,50),previewGenerated:safe(req.body.previewGenerated,20),file:{buffer:req.file.buffer,originalname:req.file.originalname,mimetype:req.file.mimetype,size:req.file.size}};
 await sendQuoteRequestEmails(payload); res.status(201).json({ok:true,message:'Request received. We got you — our team will reach you soon.'});
}catch(e){console.error('Quote request error:',e);res.status(500).json({message:'We got you — our team will reach you soon.'});}});
module.exports=router;
