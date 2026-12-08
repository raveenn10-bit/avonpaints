import { publicRoutes, erpRoutes } from './erp.mjs';
import { checkedDemo, demoRoutes } from './demo.mjs';
const hex = a => Array.from(new Uint8Array(a), x=>x.toString(16).padStart(2,'0')).join('');
const bytes = s => Uint8Array.from(s.match(/../g)||[], x=>parseInt(x,16));
const enc = new TextEncoder();
const digest = async s => hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
async function hash(p,s){const key=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytes(s),iterations:100000,hash:'SHA-256'},key,256));}
function same(a,b){if(a.length!==b.length)return false;let v=0;for(let i=0;i<a.length;i++)v|=a.charCodeAt(i)^b.charCodeAt(i);return v===0;}
const id=()=>crypto.randomUUID();
const origins=new Set(['https://avonpaints.vercel.app','https://paintzone.lk','https://www.paintzone.lk']);
function fail(m,s=400){throw Object.assign(new Error(m),{status:s});}
function str(x,max=200){if(typeof x!=='string'||!x.trim()||x.length>max)fail('Invalid text');return x.trim();}
function num(x,min=0,max=100000000000){if(!Number.isSafeInteger(x)||x<min||x>max)fail('Invalid number');return x;}
async function body(r){if(!r.headers.get('content-type')?.includes('application/json'))fail('JSON required',415);let s=await r.text();if(s.length>1500000)fail('Request too large',413);try{return JSON.parse(s)}catch{fail('Invalid JSON')}}
// eslint-disable-next-line import/no-anonymous-default-export
export default {async fetch(r,e){
const u=new URL(r.url), p=u.pathname,m=r.method,o=r.headers.get('Origin');
const headers={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'};
const okOrigin=o&&(origins.has(o)||(e.DEV_ORIGIN&&o===e.DEV_ORIGIN));
if(okOrigin)Object.assign(headers,{'Access-Control-Allow-Origin':o,'Access-Control-Allow-Methods':'GET,POST,PATCH,DELETE,OPTIONS','Access-Control-Allow-Headers':'Authorization,Content-Type,X-Paintzone-Demo'});
const json=(v,s=200)=>new Response(JSON.stringify(v),{status:s,headers});
const q=(s,...a)=>e.DB.prepare(s).bind(...a);
const all=async(s,...a)=>(await q(s,...a).all()).results;
const first=(s,...a)=>q(s,...a).first();
try{
if(o&&!okOrigin)return json({error:'Origin not allowed'},403);
if(m==='OPTIONS')return new Response(null,{status:204,headers});
if(p==='/health'&&m==='GET'){await first('SELECT 1 AS ok');return json({ok:true,service:'paintzone-api',database:'connected',version:'0.2.0'});}
if(p==='/catalog'&&m==='GET'){
const limit=Math.min(100,Math.max(1,Number(u.searchParams.get('limit'))||50)),offset=Math.min(100000,Math.max(0,Number(u.searchParams.get('offset'))||0));
return json({products:await all('SELECT p.id,p.slug,p.name,p.image,p.details,b.name brand,c.name category FROM products p LEFT JOIN brands b ON b.id=p.brand_id LEFT JOIN categories c ON c.id=p.category_id WHERE p.active=1 ORDER BY p.name LIMIT ? OFFSET ?',Math.floor(limit),Math.floor(offset)),limit,offset});}
{const pub=await publicRoutes({r,e,u,p,m,json,q,all,first});if(pub)return pub;}
if(p==='/auth/login'&&m==='POST'){
const b=await body(r),name=str(b.username,100).toLowerCase(),pw=str(b.password,256),now=Date.now();
const bucket=await digest('login:'+ (r.headers.get('CF-Connecting-IP')||'unknown'));
await q('INSERT INTO login_attempts(bucket,count,window_start) VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET count=CASE WHEN window_start<? THEN 1 ELSE count+1 END,window_start=CASE WHEN window_start<? THEN excluded.window_start ELSE window_start END',bucket,now,now-900000,now-900000).run();
const a=await first('SELECT count FROM login_attempts WHERE bucket=?',bucket);
if(a.count>8)fail('Too many attempts; try later',429);
const user=await first('SELECT * FROM users WHERE username=? AND active=1',name);
const h=await hash(pw,user?.salt||'00000000000000000000000000000000');
if(!user||!same(h,user.password_hash))fail('Invalid credentials',401);
const token=id()+id();
await q('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)',await digest(token),user.id,now+28800000).run();
return json({token,username:user.username,role:user.role,mustChange:!!user.must_change});
}
const token=r.headers.get('Authorization')?.match(/^Bearer ([a-f0-9-]{72})$/i)?.[1];
if(!token)fail('Authentication required',401);
const th=await digest(token);
const user=await first('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.active=1',th,Date.now());
if(!user)fail('Session expired',401);
if(p==='/auth/logout'&&m==='POST'){await q('DELETE FROM sessions WHERE token_hash=?',th).run();return json({ok:true});}
if(p==='/auth/password'&&m==='POST'){const b=await body(r);const old=str(b.currentPassword,256),next=str(b.newPassword,256);if(next.length<14||next===old)fail('Use a different password of at least 14 characters');if(!same(await hash(old,user.salt),user.password_hash))fail('Invalid current password',401);const salt=hex(crypto.getRandomValues(new Uint8Array(16)));await e.DB.batch([q('UPDATE users SET salt=?,password_hash=?,must_change=0 WHERE id=?',salt,await hash(next,salt),user.id),q('DELETE FROM sessions WHERE user_id=?',user.id)]);return json({ok:true,loginAgain:true});}
if(user.must_change)fail('Change initial password before continuing',403);
const pinState=await first('SELECT locked FROM quick_locks WHERE token_hash=?',th);
if(p==='/auth/pin/status'&&m==='GET')return json({locked:!!pinState?.locked,configured:!!(await first('SELECT user_id FROM staff_pins WHERE user_id=?',user.id))});
if(p==='/auth/pin/unlock'&&m==='POST'){
 const b=await body(r),pin=String(b.pin||''),now=Date.now();
 if(!/^\d{4}$/.test(pin))fail('Enter four digits');
 const a=await first('SELECT * FROM staff_pins WHERE user_id=?',user.id);
 if(!a)fail('PIN not configured',403);
 if(a.blocked_until>now)fail('Try again in 15 minutes',429);
 if(!same(await hash(pin,a.salt),a.pin_hash)){
 await q('UPDATE staff_pins SET attempts=CASE WHEN blocked_until>0 AND blocked_until<=? THEN 1 ELSE attempts+1 END,blocked_until=CASE WHEN attempts>=4 AND blocked_until=0 THEN ? ELSE 0 END WHERE user_id=?',now,now+900000,user.id).run();
 fail('Incorrect PIN',401);
 }
 await e.DB.batch([q('UPDATE staff_pins SET attempts=0,blocked_until=0 WHERE user_id=?',user.id),q('DELETE FROM quick_locks WHERE token_hash=?',th)]);
 return json({ok:true});
}
if(pinState?.locked)fail('Session locked',423);
if(p==='/auth/pin/lock'&&m==='POST'){
 if(!await first('SELECT user_id FROM staff_pins WHERE user_id=?',user.id))fail('Ask an administrator to set your PIN');
 await q('INSERT OR REPLACE INTO quick_locks(token_hash,locked) VALUES(?,1)',th).run();return json({ok:true});
}
if(p==='/admin/staff-pin'&&m==='POST'){
 if(!['owner','admin'].includes(user.role))fail('Permission denied',403);
 const b=await body(r),target=await first('SELECT id,role FROM users WHERE username=? AND active=1',str(b.username,100).toLowerCase()),pin=String(b.pin||'');
 if(!target|| (target.role==='owner'&&user.role!=='owner'))fail('Permission denied',403);
 if(!/^\d{4}$/.test(pin))fail('Enter four digits');
 const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
 await q('INSERT INTO staff_pins(user_id,salt,pin_hash) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET salt=excluded.salt,pin_hash=excluded.pin_hash,attempts=0,blocked_until=0',target.id,salt,await hash(pin,salt)).run();
 return json({ok:true});
}

{const d=await demoRoutes({r,e,p,m,json,user,body,fail});if(d)return d;}
if(r.headers.get('X-Paintzone-Demo')==='1'){
  if(user.role!=='owner')fail('Owner permission required for demo mode',403);
  const db=await checkedDemo(e,fail);
  // Demo reads and online demo POS sales only. No production fallback or shared storage writes.
  if(m!=='GET' && !(m==='POST'&&p==='/pos/sale'))fail('Demo mode: editing is disabled outside sample POS sales',403);
  const dq=(s,...a)=>db.prepare(s).bind(...a);
  const da=async(s,...a)=>(await dq(s,...a).all()).results;
  const df=(s,...a)=>dq(s,...a).first();
  const x=await erpRoutes({r,e:{DB:db},u,p,m,json,q:dq,all:da,first:df,user:{...user,id:'demo-cashier'},body,str,num,id,fail,hash,hex});
  if(x)return x;
  fail('Not available in demo mode',404);
}
{const x=await erpRoutes({r,e,u,p,m,json,q,all,first,user,body,str,num,id,fail,hash,hex});if(x)return x;}
if(!['owner','admin'].includes(user.role))fail('Owner/admin permission required',403);
const audit=(action,entity)=>q('INSERT INTO audit_logs(id,user_id,action,entity_id) VALUES(?,?,?,?)',id(),user.id,action,entity);
if(p==='/admin/catalog/import'&&m==='POST'){
const b=await body(r);if(!Array.isArray(b.products)||b.products.length>25)fail('Import 1-25 products at a time');let n=0;
for(const v of b.products){const key=str(v.id),slug=str(v.slug),name=str(v.name),brand=str(v.brand),cat=str(v.category),img=typeof v.image==='string'&&v.image.startsWith('/images/')?v.image:null;if(!Array.isArray(v.sizes)||v.sizes.length>30)fail('Invalid sizes');const stm=[q('INSERT OR IGNORE INTO brands(id,name) VALUES(?,?)',brand,brand),q('INSERT OR IGNORE INTO categories(id,name) VALUES(?,?)',cat,cat),q('INSERT OR IGNORE INTO products(id,slug,name,brand_id,category_id,image,details) VALUES(?,?,?,?,?,?,?)',key,slug,name,brand,cat,img,JSON.stringify({description:v.shortDesc||'',specs:v.specs||{},colors:v.colors||[],source:'existing catalogue'}))];
for(const size of v.sizes){str(size,40);const prices=v.prices?.[size]||{};const types=Object.keys(prices).filter(x=>['white','colours'].includes(x));for(const colour of types.length?types:['']){const price=prices[colour]==null?null:num(Math.round(prices[colour]*100));const retail=price===null?null:Math.round(price*(100-num(Math.round(v.discountPct||0),0,100))/100);stm.push(q('INSERT OR IGNORE INTO variants(id,product_id,size,colour,mrp,retail) VALUES(?,?,?,?,?,?)',key+'|'+size+'|'+colour,key,size,colour,price,retail));}}
stm.push(audit('catalog.import',key));await e.DB.batch(stm);n++;}
return json({imported:n});}
if(p==='/admin/variants'&&m==='GET')return json({items:await all('SELECT v.*,p.name,p.image,COALESCE((SELECT SUM(quantity) FROM batches b WHERE b.variant_id=v.id),0) stock FROM variants v JOIN products p ON p.id=v.product_id ORDER BY p.name,v.size,v.colour LIMIT 1000')});
if(p==='/admin/variants'&&m==='PATCH'){const b=await body(r),key=str(b.id,300);const value=x=>x===null?null:num(x);await e.DB.batch([q('UPDATE variants SET mrp=?,retail=?,wholesale=?,minimum_stock=? WHERE id=?',value(b.mrp),value(b.retail),value(b.wholesale),num(b.minimum_stock),key),audit('variant.price',key)]);return json({ok:true});}
if(p==='/admin/batches'&&m==='GET')return json({items:await all('SELECT b.*,p.name,v.size,v.colour,v.retail variant_retail FROM batches b JOIN variants v ON v.id=b.variant_id JOIN products p ON p.id=v.product_id WHERE b.quantity>0 ORDER BY b.received_at LIMIT 1000')});
if(p==='/admin/suppliers'&&m==='GET')return json({items:await all("SELECT s.*,COALESCE((SELECT SUM(total) FROM supplier_invoices i WHERE i.supplier_id=s.id),0)-COALESCE((SELECT SUM(p.amount) FROM payments p JOIN supplier_invoices i ON i.id=p.supplier_invoice_id WHERE i.supplier_id=s.id AND p.status='cleared'),0) outstanding FROM suppliers s ORDER BY s.name LIMIT 500")});
if(p==='/admin/suppliers'&&m==='POST'){const b=await body(r),key=id();await e.DB.batch([q('INSERT INTO suppliers(id,name,phone,credit_days) VALUES(?,?,?,?)',key,str(b.name),String(b.phone||'').slice(0,30),num(b.credit_days||0,0,365)),audit('supplier.create',key)]);return json({id:key},201);}
if(p==='/admin/customers'&&m==='GET')return json({items:await all('SELECT id,name,phone,route,credit_days,credit_limit FROM customers ORDER BY name LIMIT 500')});
if(p==='/admin/customers'&&m==='POST'){const b=await body(r),key=id();await e.DB.batch([q('INSERT INTO customers(id,name,phone,route,credit_days,credit_limit) VALUES(?,?,?,?,?,?)',key,str(b.name),str(b.phone,30),String(b.route||'').slice(0,100),num(b.credit_days||0,0,365),num(b.credit_limit||0)),audit('customer.create',key)]);return json({id:key},201);}
if(p==='/admin/grn'&&m==='POST'){const b=await body(r),supplier=str(b.supplier_id),ref=str(b.reference),key=id(),inv=id();if(!Array.isArray(b.lines)||!b.lines.length||b.lines.length>25)fail('1-25 lines required');let total=0;const lines=b.lines.map(x=>{const quantity=num(x.quantity,1,100000),cost=num(x.unit_cost);total=num(total+quantity*cost);return {key:id(),variant:str(x.variant_id,300),code:str(x.batch_code),quantity,cost};});const stm=[q('INSERT INTO supplier_invoices(id,supplier_id,reference,total,due_date) VALUES(?,?,?,?,?)',inv,supplier,ref,total,b.due_date||null),q('INSERT INTO grns(id,supplier_invoice_id,supplier_id,reference) VALUES(?,?,?,?)',key,inv,supplier,ref)];for(const x of lines){stm.push(q('INSERT INTO batches(id,variant_id,grn_id,batch_code,quantity,unit_cost) VALUES(?,?,?,?,?,?)',x.key,x.variant,key,x.code,x.quantity,x.cost),q('INSERT INTO stock_movements(id,batch_id,delta,reason,reference) VALUES(?,?,?,?,?)',id(),x.key,x.quantity,'grn',key));}stm.push(audit('grn.create',key));await e.DB.batch(stm);return json({id:key,total},201);}
if(p==='/admin/sales'&&m==='POST'){const b=await body(r),key=str(b.id,100);if(!/^[a-zA-Z0-9-]{16,100}$/.test(key))fail('Invalid transaction ID');const prev=await first('SELECT id,total FROM invoices WHERE id=? AND cashier_id=?',key,user.id);if(prev)return json({...prev,duplicate:true});if(!['cash','card','transfer'].includes(b.method))fail('Only fully paid cash/card/transfer sales supported in this version');if(!Array.isArray(b.lines)||!b.lines.length||b.lines.length>25)fail('1-25 lines required');let subtotal=0;const lines=[];for(const x of b.lines){const bid=str(x.batch_id),quantity=num(x.quantity,1,100000);const row=await first('SELECT b.id,b.unit_cost,b.quantity,COALESCE(b.retail,v.retail) price FROM batches b JOIN variants v ON v.id=b.variant_id WHERE b.id=?',bid);if(!row||row.price===null||row.quantity<quantity)fail('Missing price or insufficient stock',409);subtotal=num(subtotal+row.price*quantity);lines.push({bid,quantity,price:row.price,cost:row.unit_cost});}const discount=num(b.discount||0,0,subtotal),total=subtotal-discount;const stm=[q('INSERT INTO invoices(id,customer_id,cashier_id,subtotal,discount,total) VALUES(?,?,?,?,?,?)',key,b.customer_id||null,user.id,subtotal,discount,total)];for(const x of lines){stm.push(q('UPDATE batches SET quantity=quantity-? WHERE id=?',x.quantity,x.bid),q('INSERT INTO invoice_items(id,invoice_id,batch_id,quantity,unit_price,unit_cost) VALUES(?,?,?,?,?,?)',id(),key,x.bid,x.quantity,x.price,x.cost),q('INSERT INTO stock_movements(id,batch_id,delta,reason,reference) VALUES(?,?,?,?,?)',id(),x.bid,-x.quantity,'sale',key));}if(total>0)stm.push(q('INSERT INTO payments(id,invoice_id,amount,method,status) VALUES(?,?,?,?,?)',id(),key,total,b.method,'cleared'));stm.push(audit('sale.create',key));await e.DB.batch(stm);return json({id:key,subtotal,discount,total},201);}
if(p==='/admin/expenses'&&m==='POST'){const b=await body(r),key=id();if(!['fixed','variable'].includes(b.kind)||!/^\d{4}-\d{2}-\d{2}$/.test(b.expense_date))fail('Invalid expense type/date');await e.DB.batch([q('INSERT INTO expenses(id,category,description,amount,expense_date,kind) VALUES(?,?,?,?,?,?)',key,str(b.category),str(b.description),num(b.amount,1),b.expense_date,b.kind),audit('expense.create',key)]);return json({id:key},201);}
if(p==='/admin/summary'&&m==='GET'){const start=u.searchParams.get('from')||'1970-01-01',end=u.searchParams.get('to')||'9999-12-31';if(!/^\d{4}-\d{2}-\d{2}$/.test(start)||!/^\d{4}-\d{2}-\d{2}$/.test(end))fail('Invalid date');const sales=await first('SELECT COALESCE(SUM(total),0) sales,COUNT(*) invoices FROM invoices WHERE date(created_at) BETWEEN ? AND ?',start,end),cost=await first('SELECT COALESCE(SUM(t.quantity*t.unit_cost),0) cost FROM invoice_items t JOIN invoices i ON i.id=t.invoice_id WHERE date(i.created_at) BETWEEN ? AND ?',start,end),expense=await first('SELECT COALESCE(SUM(amount),0) expenses FROM expenses WHERE expense_date BETWEEN ? AND ?',start,end);return json({...sales,...cost,...expense,gross_profit:sales.sales-cost.cost,net_profit:sales.sales-cost.cost-expense.expenses});}
if(p==='/admin/images'&&m==='POST'){const typ=r.headers.get('Content-Type')||'';if(!['image/webp','image/png','image/jpeg'].includes(typ))fail('Invalid image type',415);const data=await r.arrayBuffer();if(data.byteLength>5*1024*1024)fail('Image exceeds 5MB',413);const key='products/'+id()+'.'+({'image/webp':'webp','image/png':'png','image/jpeg':'jpg'}[typ]);await e.STORAGE.put(key,data,{httpMetadata:{contentType:typ}});return json({key},201);}
return json({error:'Not found'},404);
}catch(err){if(err.status)return json({error:err.message},err.status);console.error('paintzone request failed',p,m);return json({error:'Operation failed; check input or retry safely'},500);}
}};