// Set RESEND_API_KEY and QUOTE_FROM in Vercel. QUOTE_FROM must be a verified sender.
export default async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed.'})}
 let b;try{b=typeof req.body==='string'?JSON.parse(req.body):req.body||{}}catch{return res.status(400).json({error:'Invalid enquiry data.'})}if(!b||typeof b!=='object'||Array.isArray(b))return res.status(400).json({error:'Invalid enquiry data.'});
 const limits={name:100,phone:40,email:150,type:100,size:20,location:150,message:4000};
 for(const [key,max] of Object.entries(limits)){if(typeof b[key]!=='string'||!b[key].trim()||b[key].length>max)return res.status(400).json({error:'Please complete all required fields.'})}
 if(b.website||!/^\S+@\S+\.\S+$/.test(b.email)||!Number.isFinite(Number(b.size))||Number(b.size)<=0||Number(b.size)>1000000||b.phone.replace(/\D/g,'').length<7)return res.status(400).json({error:'Please check your contact details and project size.'});
 if(!process.env.RESEND_API_KEY||!process.env.QUOTE_FROM)return res.status(503).json({error:'Please contact us directly by email or WhatsApp.'});
 try{
 const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.QUOTE_FROM,to:['info@renodecks.co.za'],reply_to:b.email,subject:'RenoDecks design consultation enquiry',text:Object.keys(limits).map(k=>k+': '+b[k]).join('\n')})});
 if(!response.ok)return res.status(502).json({error:'Email delivery could not be accepted.'});
 return res.status(200).json({ok:true});
 }catch{return res.status(502).json({error:'Email service unavailable.'})}
}
