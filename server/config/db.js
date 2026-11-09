const { createClient } = require('@supabase/supabase-js');
const url=(process.env.SUPABASE_URL||'').trim();
const serverKey=(process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||'').trim();
const supabase=(url&&serverKey)?createClient(url,serverKey,{auth:{autoRefreshToken:false,persistSession:false}}):null;
async function connectDB(){if(!supabase)throw new Error('Supabase not configured.');const{error}=await supabase.from('users').select('id').limit(1);if(error)throw new Error(`Supabase connection failed: ${error.message}`);console.log('Supabase PostgreSQL connected');return supabase;}
async function closeDB(){}
module.exports={supabase,connectDB,closeDB};
