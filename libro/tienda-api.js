const BASE='https://rexqlajlgaeleapiqawv.supabase.co',KEY="sb_publishable_XpK-kFMWhgViT0Hy7qqeZw_dp8U_fH3",OWNER='bc48a084-93be-455e-b069-4c9931e56569',PRICE=250,WA='529982990230';
const mxn=n=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(n);
const $=s=>document.querySelector(s);
const wa=(message,number=WA)=>'https://wa.me/'+number.replace(/[^0-9]/g,'')+'?text='+encodeURIComponent(message);
const formatCode=id=>'MD-'+id.slice(0,8).toUpperCase();
const safeLink=s=>{try{let u=new URL(s);return u.protocol==='https:'?u.href:null}catch{return null}};
async function api(path,{method='GET',body,token,prefer='return=minimal'}={}){
 const headers={apikey:KEY,'Content-Type':'application/json',Prefer:prefer};
 if(token)headers.Authorization='Bearer '+token;
 const response=await fetch(BASE+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});
 let data=null; const text=await response.text();if(text){try{data=JSON.parse(text)}catch{}}
 if(!response.ok){const e=new Error(data?.message||data?.msg||data?.error_description||'No se pudo completar la solicitud.');e.status=response.status;throw e}
 return data;
}
async function readSettings(token){const data=await api('/rest/v1/md_book_settings?select=id,stock_available,payment_link&id=eq.1',{token});if(!Array.isArray(data)||!data[0])throw Error('No se pudo consultar la disponibilidad');return data[0]}
const deliveryName=d=>d==='shipping'?'Envío nacional':'Recogida en Cancún';
const paymentName=p=>p==='card'?'Enlace de pago':'Transferencia bancaria';
