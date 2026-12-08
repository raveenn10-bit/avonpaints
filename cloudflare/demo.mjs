// Only the dedicated DEMO_DB binding is writable here. Production is never touched.
const marker = "paintzone-isolated-demo-v1";
const seed = [
  "INSERT OR IGNORE INTO users(id,username,salt,password_hash,role,must_change,active) VALUES('demo-cashier','demo-cashier','disabled','disabled','cashier',0,0)",
  "INSERT OR IGNORE INTO brands(id,name) VALUES('demo-brand','Demo Paints')",
  "INSERT OR IGNORE INTO categories(id,name,slug,name_si) VALUES('demo-interior','Interior Paint','demo-interior','Interior Paint'),('demo-exterior','Exterior Paint','demo-exterior','Exterior Paint'),('demo-hardware','Hardware','demo-hardware','Hardware')",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<15) INSERT OR IGNORE INTO products(id,slug,name,brand_id,category_id,details,active) SELECT 'demo-product-'||i,'demo-product-'||i,CASE (i-1)%5 WHEN 0 THEN 'Interior Emulsion' WHEN 1 THEN 'Weather Shield' WHEN 2 THEN 'Gloss Enamel' WHEN 3 THEN 'Wall Primer' ELSE 'Wood Finish' END||' - Sample '||i,'demo-brand',CASE i%3 WHEN 0 THEN 'demo-interior' WHEN 1 THEN 'demo-exterior' ELSE 'demo-hardware' END,'{}',1 FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<15) INSERT OR IGNORE INTO variants(id,product_id,size,colour,barcode,mrp,retail,wholesale,minimum_stock) SELECT 'demo-variant-'||i,'demo-product-'||i,CASE i%3 WHEN 0 THEN '1L' WHEN 1 THEN '4L' ELSE '10L' END,CASE i%2 WHEN 0 THEN 'White' ELSE 'Colour' END,'DEMO'||printf('%04d',i),180000+i*22000,150000+i*20000,135000+i*18000,10 FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<5) INSERT OR IGNORE INTO suppliers(id,name,phone,address,credit_days) SELECT 'demo-supplier-'||i,'DEMO Supplier '||i,NULL,'Sample address',30 FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<20) INSERT OR IGNORE INTO customers(id,name,phone,address,route,credit_limit,credit_days,customer_type,created_at,sms_consent) SELECT 'demo-customer-'||i,'DEMO Customer '||printf('%02d',i),'00000000'||printf('%02d',i),'Sample address',CASE i%3 WHEN 0 THEN 'Delgoda' WHEN 1 THEN 'Gampaha' ELSE 'Kaduwela' END,5000000,30,CASE i%3 WHEN 0 THEN 'wholesale' ELSE 'retail' END,datetime('now','-90 days'),0 FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<15) INSERT OR IGNORE INTO supplier_invoices(id,supplier_id,reference,total,due_date,created_at) SELECT 'demo-si-'||i,'demo-supplier-'||(1+(i-1)%5),'DEMO-PO-'||printf('%03d',i),(CASE WHEN i=15 THEN 16 ELSE 85 END)*(100000+i*14000),date('now','+'||(i+5)||' days'),datetime('now','-'||(90+i)||' days') FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<15) INSERT OR IGNORE INTO grns(id,supplier_invoice_id,supplier_id,reference,created_at) SELECT 'demo-grn-'||i,'demo-si-'||i,'demo-supplier-'||(1+(i-1)%5),'DEMO-GRN-'||printf('%03d',i),datetime('now','-'||(90+i)||' days') FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<15) INSERT OR IGNORE INTO batches(id,variant_id,grn_id,batch_code,quantity,unit_cost,retail,received_at) SELECT 'demo-batch-'||i,'demo-variant-'||i,'demo-grn-'||i,'DEMO-BATCH-'||i,CASE WHEN i=15 THEN 16 ELSE 85 END,100000+i*14000,150000+i*20000,datetime('now','-'||(90+i)||' days') FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<15) INSERT OR IGNORE INTO stock_movements(id,batch_id,delta,reason,reference,created_at) SELECT 'demo-stock-in-'||i,'demo-batch-'||i,CASE WHEN i=15 THEN 16 ELSE 85 END,'grn','demo-grn-'||i,datetime('now','-'||(90+i)||' days') FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<50) INSERT OR IGNORE INTO invoices(id,customer_id,cashier_id,subtotal,discount,total,created_at,number,credit_amount,price_tier,note) SELECT 'demo-invoice-'||i,'demo-customer-'||(1+(i-1)%20),'demo-cashier',(1+i%4)*(150000+(1+(i-1)%15)*20000),0,(1+i%4)*(150000+(1+(i-1)%15)*20000),datetime('now','-'||(CASE WHEN i<=5 THEN 0 ELSE (i-5)*2-1 END)||' days'),'DEMO-INV-'||printf('%04d',i),CASE WHEN i%5=0 THEN (1+i%4)*(150000+(1+(i-1)%15)*20000)/2 ELSE 0 END,'retail','Sample transaction - not a real sale' FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<50) INSERT OR IGNORE INTO invoice_items(id,invoice_id,batch_id,quantity,unit_price,unit_cost,variant_id) SELECT 'demo-item-'||i,'demo-invoice-'||i,'demo-batch-'||(1+(i-1)%15),1+i%4,150000+(1+(i-1)%15)*20000,100000+(1+(i-1)%15)*14000,'demo-variant-'||(1+(i-1)%15) FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<50) INSERT OR IGNORE INTO stock_movements(id,batch_id,delta,reason,reference,created_at) SELECT 'demo-stock-out-'||i,'demo-batch-'||(1+(i-1)%15),-(1+i%4),'sale','demo-invoice-'||i,(SELECT created_at FROM invoices WHERE id='demo-invoice-'||i) FROM n",
  "UPDATE batches SET quantity=(SELECT COALESCE(SUM(delta),0) FROM stock_movements WHERE batch_id=batches.id) WHERE id LIKE 'demo-batch-%'",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<50) INSERT OR IGNORE INTO payments(id,invoice_id,amount,method,status,reference,created_at) SELECT 'demo-payment-'||i,'demo-invoice-'||i,total-credit_amount,CASE i%3 WHEN 0 THEN 'card' WHEN 1 THEN 'cash' ELSE 'transfer' END,'cleared','DEMO',created_at FROM n JOIN invoices ON invoices.id='demo-invoice-'||i",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<8) INSERT OR IGNORE INTO payments(id,supplier_invoice_id,amount,method,status,reference,created_at) SELECT 'demo-supplier-pay-'||i,'demo-si-'||i,total/3,'cheque',CASE WHEN i%3=0 THEN 'cleared' ELSE 'pending' END,'DEMO-CHQ-'||i,datetime('now','-'||i||' days') FROM n JOIN supplier_invoices ON supplier_invoices.id='demo-si-'||i",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<8) INSERT OR IGNORE INTO cheques(id,payment_id,number,bank,due_date,status) SELECT 'demo-cheque-'||i,'demo-supplier-pay-'||i,'DEMO-'||printf('%06d',i),'Sample Bank',date('now','+'||i||' days'),CASE WHEN i%3=0 THEN 'cleared' WHEN i%3=1 THEN 'released' ELSE 'pending' END FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<15) INSERT OR IGNORE INTO expenses(id,category,description,amount,expense_date,kind) SELECT 'demo-expense-'||i,CASE i%4 WHEN 0 THEN 'Rent' WHEN 1 THEN 'Transport' WHEN 2 THEN 'Electricity' ELSE 'Shop supplies' END,'DEMO expense '||i,35000+i*7000,date('now','-'||((i-1)*5)||' days'),CASE i%4 WHEN 0 THEN 'fixed' ELSE 'variable' END FROM n",
  "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<10) INSERT OR IGNORE INTO loyalty_ledger(id,customer_id,invoice_id,points,kind,expires_at,created_at) SELECT 'demo-loyalty-'||i,'demo-customer-'||i,'demo-invoice-'||i,30+i*15,'earn',date('now','+1 year'),datetime('now') FROM n",
  "INSERT INTO settings(key,value) VALUES('loyalty_enabled','1') ON CONFLICT(key) DO UPDATE SET value='1'"
];
const clearTables = ["return_items","returns","loyalty_ledger","sms_outbox","cheques","payments","customer_payments","invoice_items","invoices","stock_movements","batches","grns","supplier_invoices","expenses","customers","suppliers","variants","products","categories","brands","audit_logs"];
export async function checkedDemo(e, fail) {
  if (!e.DEMO_DB) fail('Demo database is not deployed', 503);
  const row=await e.DEMO_DB.prepare("SELECT value FROM settings WHERE key='demo_database'").first();
  if(row?.value!==marker) fail('Demo database safety check failed', 503);
  return e.DEMO_DB;
}
export async function demoRoutes(c) {
  const {e,p,m,user,json,body,r,fail}=c;
  if(!p.startsWith('/admin/demo')) return null;
  if(user.role!=='owner') fail('Owner permission required',403);
  const db=await checkedDemo(e,fail);
  const status=async()=>({invoices:(await db.prepare('SELECT COUNT(*) n FROM invoices').first()).n,customers:(await db.prepare('SELECT COUNT(*) n FROM customers').first()).n});
  if(p==='/admin/demo' && m==='GET') return json(await status());
  if(p==='/admin/demo/generate' && m==='POST'){
    if((await status()).invoices) fail('Demo data already exists. Clear it before regenerating.',409);
    await db.batch(seed.map(s=>db.prepare(s)));
    return json({ok:true,...await status()});
  }
  if(p==='/admin/demo/clear' && m==='POST'){
    const b=await body(r);
    if(b.confirm!=='DELETE DEMO') fail('Confirmation required');
    await db.batch([...clearTables.map(t=>db.prepare('DELETE FROM '+t)),db.prepare("UPDATE counters SET value=0"),db.prepare("UPDATE settings SET value='0' WHERE key='loyalty_enabled'")]);
    return json({ok:true,...await status()});
  }
  fail('Not found',404);
}
