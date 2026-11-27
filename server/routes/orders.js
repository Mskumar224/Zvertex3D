const router=require('express').Router(); const {supabase}=require('../config/db'); const {rowToOrder,rowToAsset,rowToVendor}=require('../lib/data'); const {auth}=require('../middleware/auth'); const {sendOrderEmails}=require('../utils/mailer');
router.post('/',(req,res)=>res.status(409).json({message:'Direct order placement is not enabled. Request an engineering quotation first.'}));
router.get('/vendor',auth,async(req,res)=>{if(req.user.role!=='vendor')return res.status(403).json({message:'Vendor access only.'});const r=await supabase.from('orders').select('*, model_assets(id,original_name,mime_type,width,depth,height,vertices,source_width,source_height,created_at,updated_at)').eq('vendor_id',req.user.vendorId).order('created_at',{ascending:false}).limit(100);if(r.error)return res.status(500).json({message:r.error.message});res.json((r.data||[]).map(o=>rowToOrder(o,o.model_assets)));});
router.patch('/vendor/:id/status',auth,async(req,res)=>{
 if(req.user.role!=='vendor')return res.status(403).json({message:'Vendor access only.'});
 const allowed={requested:['accepted','cancelled'],accepted:['in_production'],in_production:['shipped'],shipped:['completed']};
 const current=await supabase.from('orders').select('id,status').eq('id',req.params.id).eq('vendor_id',req.user.vendorId).maybeSingle();
 if(current.error)return res.status(500).json({message:'Could not load job.'});if(!current.data)return res.status(404).json({message:'Job not found.'});
 if(!(allowed[current.data.status]||[]).includes(req.body.status))return res.status(409).json({message:'Invalid job status transition.'});
 const r=await supabase.from('orders').update({status:req.body.status}).eq('id',req.params.id).eq('vendor_id',req.user.vendorId).eq('status',current.data.status).select('*').maybeSingle();
 if(r.error||!r.data)return res.status(409).json({message:'Status update could not be confirmed. Refresh and try again.'});res.json(rowToOrder(r.data));
});
module.exports=router;
