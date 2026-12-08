// Paintzone ERP / POS / website-management routes (v0.2).
// All money is integer LKR cents. Every write uses one D1 batch (atomic).

const ROLES = ['owner', 'admin', 'cashier', 'inventory', 'accountant'];
const can = {
  manage: ['owner', 'admin'],
  sell: ['owner', 'admin', 'cashier'],
  stock: ['owner', 'admin', 'inventory'],
  money: ['owner', 'admin', 'accountant'],
  view: ROLES,
};
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
const day = (x, d) => (x && /^\d{4}-\d{2}-\d{2}$/.test(x) ? x : d);
const today = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

/* ---------------- Public (no login) ---------------- */
export async function publicRoutes({ e, p, m, json, all }) {
  if (p === '/public/catalog' && m === 'GET') {
    const products = await all(
      `SELECT p.id,p.slug,p.name,p.image,p.details,p.active,p.sort,b.name brand,c.name category,c.slug category_slug
       FROM products p LEFT JOIN brands b ON b.id=p.brand_id LEFT JOIN categories c ON c.id=p.category_id
       WHERE p.active=1 ORDER BY p.sort,p.name LIMIT 2000`
    );
    const variants = await all(
      `SELECT v.product_id,v.size,v.colour,v.mrp,v.retail,
        CASE WHEN COALESCE((SELECT SUM(quantity) FROM batches b WHERE b.variant_id=v.id),0)>0 THEN 1 ELSE 0 END in_stock
       FROM variants v JOIN products p ON p.id=v.product_id WHERE p.active=1`
    );
    const categories = await all('SELECT id,name,slug,name_si FROM categories WHERE COALESCE(active,1)=1 ORDER BY name');
    const brands = await all('SELECT id,name,logo FROM brands ORDER BY name');
    const by = {};
    for (const v of variants) (by[v.product_id] ||= []).push(v);
    return json(
      { products: products.map((x) => ({ ...x, details: safe(x.details), variants: by[x.id] || [] })), categories, brands },
      200
    );
  }
  if (p.startsWith('/media/') && m === 'GET') {
    const key = decodeURIComponent(p.slice(7));
    if (!/^products\/[a-f0-9-]{36}\.(webp|png|jpg)$/.test(key)) return json({ error: 'Not found' }, 404);
    const obj = await e.STORAGE.get(key);
    if (!obj) return json({ error: 'Not found' }, 404);
    return new Response(obj.body, {
      headers: { 'Content-Type': obj.httpMetadata?.contentType || 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' },
    });
  }
  return null;
}
function safe(s) {
  try { return JSON.parse(s || '{}'); } catch { return {}; }
}

/* ---------------- Authenticated ---------------- */
export async function erpRoutes(c) {
  const { r, e, u, p, m, json, q, all, first, user, body, str, num, id, fail, hash, hex } = c;
  const need = (group) => { if (!can[group].includes(user.role)) fail('Permission denied for your role', 403); };
  const audit = (action, entity) => q('INSERT INTO audit_logs(id,user_id,action,entity_id) VALUES(?,?,?,?)', id(), user.id, action, entity);
  const opt = (x, max = 300) => (x == null || x === '' ? null : str(String(x), max));
  const money = (x) => (x == null || x === '' ? null : num(Math.round(Number(x))));
  const seg = p.split('/').filter(Boolean);

  /* who am I */
  if (p === '/me' && m === 'GET') return json({ username: user.username, role: user.role });

  /* ======== POS ======== */
  if (p === '/pos/items' && m === 'GET') {
    need('view');
    const t = '%' + (u.searchParams.get('q') || '').slice(0, 60) + '%';
    const code = (u.searchParams.get('q') || '').trim();
    return json({
      items: await all(
        `SELECT v.id,v.size,v.colour,v.barcode,v.mrp,v.retail,v.wholesale,v.minimum_stock,p.name,p.image,b.name brand,
          COALESCE((SELECT SUM(quantity) FROM batches x WHERE x.variant_id=v.id),0) stock
         FROM variants v JOIN products p ON p.id=v.product_id LEFT JOIN brands b ON b.id=p.brand_id
         WHERE p.active=1 AND (p.name LIKE ? OR b.name LIKE ? OR v.barcode=? OR v.colour LIKE ?)
         ORDER BY p.name,v.size LIMIT 60`,
        t, t, code, t
      ),
    });
  }
  if (p === '/pos/customer' && m === 'GET') {
    need('view');
    const phone = (u.searchParams.get('phone') || '').replace(/\D/g, '');
    if (phone.length < 9) return json({ customer: null });
    const cu = await first(`SELECT * FROM customers WHERE replace(replace(phone,' ',''),'-','') LIKE ?`, '%' + phone.slice(-9));
    if (!cu) return json({ customer: null });
    return json({ customer: { ...cu, outstanding: await outstanding(first, cu.id), points: await points(first, cu.id) } });
  }
  if (p === '/pos/sale' && m === 'POST') {
    need('sell');
    const b = await body(r);
    const key = str(b.id, 100);
    if (!/^[a-zA-Z0-9-]{16,100}$/.test(key)) fail('Invalid transaction ID');
    const prev = await first('SELECT id,number,total FROM invoices WHERE id=?', key);
    if (prev) return json({ ...prev, duplicate: true });
    const tier = b.price_tier === 'wholesale' ? 'wholesale' : 'retail';
    if (!Array.isArray(b.lines) || !b.lines.length || b.lines.length > 60) fail('Add 1-60 items');

    // customer (existing or quick-create)
    let customer = null;
    if (b.customer_id) customer = await first('SELECT * FROM customers WHERE id=?', str(b.customer_id));
    const newCustomer = !customer && b.customer_phone ? { id: id(), name: str(b.customer_name || 'Walk-in customer', 100), phone: str(String(b.customer_phone), 30) } : null;

    // price + FIFO batch allocation
    let subtotal = 0, lineDiscTotal = 0, plainGross = 0;
    const items = [];
    const stm = [];
    for (const x of b.lines) {
      const vid = str(x.variant_id, 300), qty = num(x.quantity, 1, 100000);
      const v = await first('SELECT v.*,p.name FROM variants v JOIN products p ON p.id=v.product_id WHERE v.id=?', vid);
      if (!v) fail('Item not found', 404);
      let price = tier === 'wholesale' ? v.wholesale ?? v.retail : v.retail;
      if (x.unit_price != null) {
        if (!can.manage.includes(user.role)) fail('Only owner/admin can change prices at the till', 403);
        price = num(Math.round(x.unit_price));
      }
      if (price == null) fail(`No price set for ${v.name} ${v.size}`, 409);
      const gross = price * qty;
      let ld = 0, label = null;
      const dv = Number(x.discount_value) || 0;
      if (dv < 0) fail('Discount cannot be negative');
      if (dv > 0 && x.discount_type === 'pct') { if (dv > 100) fail('Discount % must be 0-100'); ld = Math.round((gross * dv) / 100); label = `${+dv.toFixed(2)}%`; }
      else if (dv > 0) { ld = Math.round(dv * 100); if (ld > gross) fail(`Discount is more than the price of ${v.name} ${v.size}`); label = `Rs.${(ld / 100).toFixed(2)}`; }
      if (!ld) plainGross += gross;
      lineDiscTotal += ld;
      let ldLeft = ld;
      const batches = await all('SELECT id,quantity,unit_cost FROM batches WHERE variant_id=? AND quantity>0 ORDER BY received_at,id', vid);
      let left = qty;
      for (const bt of batches) {
        if (!left) break;
        const take = Math.min(left, bt.quantity);
        left -= take;
        const iid = id();
        const share = left === 0 ? ldLeft : Math.round((ld * take) / qty);
        ldLeft -= share;
        items.push({ iid, bid: bt.id, vid, qty: take, price, cost: bt.unit_cost, name: v.name, size: v.size, colour: v.colour, ld: share, label });
        stm.push(
          q('UPDATE batches SET quantity=quantity-? WHERE id=?', take, bt.id),
          q('INSERT INTO stock_movements(id,batch_id,delta,reason,reference) VALUES(?,?,?,?,?)', id(), bt.id, -take, 'sale', key)
        );
      }
      if (left > 0) fail(`Not enough stock: ${v.name} ${v.size}${v.colour ? ' ' + v.colour : ''}`, 409);
      subtotal = num(subtotal + price * qty);
    }
    const custDisc = customer?.discount_bp ? Math.round((plainGross * customer.discount_bp) / 10000) : 0;
    const discount = num(Math.min(subtotal, lineDiscTotal + (money(b.discount) || 0) + custDisc));
    const total = subtotal - discount;

    // payments
    const pays = Array.isArray(b.payments) ? b.payments : [];
    let paid = 0;
    const payRows = [];
    for (const pm of pays) {
      if (!['cash', 'card', 'transfer', 'cheque'].includes(pm.method)) fail('Invalid payment method');
      const amt = num(Math.round(pm.amount), 0);
      if (!amt) continue;
      payRows.push({ method: pm.method, amount: amt, reference: opt(pm.reference, 100) });
      paid += amt;
    }
    // cash change: cap cash so we never record more than total
    let over = Math.max(0, paid - total);
    for (const pr of payRows) {
      if (!over) break;
      if (pr.method === 'cash') { const cut = Math.min(over, pr.amount); pr.amount -= cut; over -= cut; }
    }
    if (over > 0) fail('Card/transfer amount is more than the bill total');
    paid = payRows.reduce((a, x) => a + x.amount, 0);
    const credit = total - paid;
    if (credit > 0) {
      if (!customer && !newCustomer) fail('Select a customer for credit sales');
      if (customer) {
        const owed = await outstanding(first, customer.id);
        if (customer.credit_limit > 0 && owed + credit > customer.credit_limit) fail(`Credit limit exceeded (limit Rs.${customer.credit_limit / 100})`, 409);
        if (!customer.credit_limit) fail('This customer has no credit limit. Set one in Customers first.', 409);
      } else fail('New customers cannot buy on credit until a credit limit is set');
    }

    const n = await first("UPDATE counters SET value=value+1 WHERE name='invoice' RETURNING value");
    const number = 'INV-' + String(n.value).padStart(6, '0');
    const custId = customer?.id || newCustomer?.id || null;
    const head = [];
    if (newCustomer) head.push(q('INSERT INTO customers(id,name,phone,created_at) VALUES(?,?,?,CURRENT_TIMESTAMP)', newCustomer.id, newCustomer.name, newCustomer.phone));
    head.push(q('INSERT INTO invoices(id,number,customer_id,cashier_id,subtotal,discount,total,credit_amount,price_tier,note) VALUES(?,?,?,?,?,?,?,?,?,?)', key, number, custId, user.id, subtotal, discount, total, credit, tier, opt(b.note, 300)));
    for (const it of items) stm.push(q('INSERT INTO invoice_items(id,invoice_id,batch_id,variant_id,quantity,unit_price,unit_cost,discount,disc_label) VALUES(?,?,?,?,?,?,?,?,?)', it.iid, key, it.bid, it.vid, it.qty, it.price, it.cost, it.ld, it.label));
    for (const pr of payRows) if (pr.amount > 0) stm.push(q("INSERT INTO payments(id,invoice_id,amount,method,status,reference) VALUES(?,?,?,?,?,?)", id(), key, pr.amount, pr.method, pr.method === 'cheque' ? 'pending' : 'cleared', pr.reference));
    // loyalty: earn on paid amount
    const loy = await first("SELECT (SELECT value FROM settings WHERE key='loyalty_enabled') en,(SELECT value FROM settings WHERE key='loyalty_rate_bp') bp");
    const clearedPaid = payRows.filter(pr => pr.method !== 'cheque').reduce((sum, pr) => sum + pr.amount, 0);
    if (custId && loy?.en === '1' && clearedPaid > 0) {
      const pts = Math.floor((clearedPaid * Number(loy.bp || 0)) / 10000 / 100);
      if (pts > 0) stm.push(q("INSERT INTO loyalty_ledger(id,customer_id,invoice_id,points,kind,expires_at) VALUES(?,?,?,?,'earn',date('now','+1 year'))", id(), custId, key, pts));
    }
    stm.push(audit('sale.create', key));
    await e.DB.batch([...head, ...stm]);
    return json({ id: key, number, subtotal, discount, total, paid, credit }, 201);
  }
  if (p === '/pos/invoices' && m === 'GET') {
    need('view');
    const from = day(u.searchParams.get('from'), today()), to = day(u.searchParams.get('to'), today());
    const t = '%' + (u.searchParams.get('q') || '') + '%';
    return json({
      items: await all(
        `SELECT i.id,i.number,i.total,i.credit_amount,i.created_at,c.name customer,c.phone,us.username cashier
         FROM invoices i LEFT JOIN customers c ON c.id=i.customer_id LEFT JOIN users us ON us.id=i.cashier_id
         WHERE date(i.created_at,'+330 minutes') BETWEEN ? AND ? AND (COALESCE(i.number,'') LIKE ? OR COALESCE(c.name,'') LIKE ? OR COALESCE(c.phone,'') LIKE ?)
         ORDER BY i.created_at DESC LIMIT 300`,
        from, to, t, t, t
      ),
    });
  }
  if (seg[0] === 'pos' && seg[1] === 'invoice' && seg[2] && m === 'GET') {
    need('view');
    const inv = await first(
      `SELECT i.*,c.name customer,c.phone,c.address,us.username cashier FROM invoices i LEFT JOIN customers c ON c.id=i.customer_id LEFT JOIN users us ON us.id=i.cashier_id WHERE i.id=? OR i.number=?`,
      seg[2], seg[2]
    );
    if (!inv) fail('Invoice not found', 404);
    const items = await all(
      `SELECT t.id,t.quantity,t.unit_price,t.discount,t.disc_label,t.returned,p.name,v.size,v.colour FROM invoice_items t JOIN batches b ON b.id=t.batch_id JOIN variants v ON v.id=b.variant_id JOIN products p ON p.id=v.product_id WHERE t.invoice_id=?`,
      inv.id
    );
    const payments = await all('SELECT method,amount,status,reference FROM payments WHERE invoice_id=?', inv.id);
    const pts = await first("SELECT COALESCE(SUM(points),0) pts FROM loyalty_ledger WHERE invoice_id=? AND kind='earn'", inv.id);
    if (!can.money.includes(user.role)) for (const it of items) delete it.unit_cost;
    return json({ invoice: { ...inv, points_earned: pts.pts }, items, payments });
  }
  if (p === '/pos/return' && m === 'POST') {
    need('sell');
    const b = await body(r);
    const inv = await first('SELECT i.*,(SELECT COALESCE(SUM(discount),0) FROM invoice_items WHERE invoice_id=i.id) line_disc FROM invoices i WHERE i.id=?', str(b.invoice_id));
    if (!inv) fail('Invoice not found', 404);
    const method = ['cash', 'card', 'transfer', 'credit'].includes(b.method) ? b.method : 'cash';
    if (!Array.isArray(b.lines) || !b.lines.length) fail('Select items to return');
    const rid = id(), stm = [];
    let amount = 0;
    for (const x of b.lines) {
      const it = await first('SELECT * FROM invoice_items WHERE id=? AND invoice_id=?', str(x.item_id), inv.id);
      if (!it) fail('Item not on this invoice');
      const qty = num(x.quantity, 1, it.quantity - it.returned);
      const lineNet = it.unit_price * it.quantity - (it.discount || 0), billNet = (inv.subtotal || 0) - (inv.line_disc || 0);
      const amt = Math.round(((lineNet * qty) / it.quantity) * ((inv.total || 0) / (billNet || 1)));
      amount += amt;
      stm.push(
        q('UPDATE invoice_items SET returned=returned+? WHERE id=? AND returned+?<=quantity', qty, it.id, qty),
        q('UPDATE batches SET quantity=quantity+? WHERE id=?', qty, it.batch_id),
        q('INSERT INTO stock_movements(id,batch_id,delta,reason,reference) VALUES(?,?,?,?,?)', id(), it.batch_id, qty, 'return', rid),
        q('INSERT INTO return_items(id,return_id,invoice_item_id,quantity,amount) VALUES(?,?,?,?,?)', id(), rid, it.id, qty, amt)
      );
    }
    if (method === 'credit') {
      if (!inv.customer_id) fail('Credit refund needs a customer invoice');
      const owed = await outstanding(first, inv.customer_id);
      if (amount > owed) fail(`Customer owes only Rs.${(owed / 100).toFixed(2)}. Refund the rest in cash.`);
    }
    const n = await first("UPDATE counters SET value=value+1 WHERE name='return' RETURNING value");
    const number = 'RET-' + String(n.value).padStart(6, '0');
    await e.DB.batch([q('INSERT INTO returns(id,number,invoice_id,amount,method,user_id) VALUES(?,?,?,?,?,?)', rid, number, inv.id, amount, method, user.id), ...stm, audit('sale.return', rid)]);
    return json({ id: rid, number, amount }, 201);
  }

  /* ======== Website catalogue management ======== */
  if (p === '/admin/products' && m === 'GET') {
    need('stock');
    const products = await all('SELECT p.*,b.name brand,c.name category FROM products p LEFT JOIN brands b ON b.id=p.brand_id LEFT JOIN categories c ON c.id=p.category_id ORDER BY p.sort,p.name LIMIT 2000');
    const variants = await all('SELECT v.*,COALESCE((SELECT SUM(quantity) FROM batches b WHERE b.variant_id=v.id),0) stock FROM variants v LIMIT 10000');
    const by = {};
    for (const v of variants) (by[v.product_id] ||= []).push(v);
    return json({ items: products.map((x) => ({ ...x, details: safe(x.details), variants: by[x.id] || [] })) });
  }
  if (p === '/admin/products' && m === 'POST') {
    need('manage');
    const b = await body(r);
    const name = str(b.name, 200), key = slugify(b.slug || name) || id();
    if (await first('SELECT id FROM products WHERE slug=?', key)) fail('A product with this slug already exists', 409);
    const details = JSON.stringify(cleanDetails(b.details));
    await e.DB.batch([
      q('INSERT INTO products(id,slug,name,brand_id,category_id,image,details,active,sort) VALUES(?,?,?,?,?,?,?,?,?)', key, key, name, opt(b.brand_id), opt(b.category_id), imagePath(b.image), details, b.active === false ? 0 : 1, Number.isSafeInteger(b.sort) ? b.sort : 0),
      audit('product.create', key),
    ]);
    return json({ id: key }, 201);
  }
  if (seg[0] === 'admin' && seg[1] === 'products' && seg[2] && m === 'PATCH') {
    need('manage');
    const b = await body(r), pid = str(decodeURIComponent(seg[2]), 300);
    const cur = await first('SELECT * FROM products WHERE id=?', pid);
    if (!cur) fail('Product not found', 404);
    const details = b.details ? JSON.stringify({ ...safe(cur.details), ...cleanDetails(b.details) }) : cur.details;
    await e.DB.batch([
      q('UPDATE products SET name=?,brand_id=?,category_id=?,image=?,details=?,active=?,sort=? WHERE id=?',
        b.name ? str(b.name, 200) : cur.name, b.brand_id !== undefined ? opt(b.brand_id) : cur.brand_id, b.category_id !== undefined ? opt(b.category_id) : cur.category_id,
        b.image !== undefined ? imagePath(b.image) : cur.image, details, b.active === undefined ? cur.active : b.active ? 1 : 0, Number.isSafeInteger(b.sort) ? b.sort : cur.sort, pid),
      audit('product.update', pid),
    ]);
    return json({ ok: true });
  }
  if (p === '/admin/variants' && m === 'POST') {
    need('manage');
    const b = await body(r), pid = str(b.product_id, 300), size = str(b.size, 40), colour = String(b.colour || '').slice(0, 60);
    const key = `${pid}:${size}:${colour}`;
    await e.DB.batch([
      q('INSERT INTO variants(id,product_id,size,colour,barcode,mrp,retail,wholesale,minimum_stock) VALUES(?,?,?,?,?,?,?,?,?)', key, pid, size, colour, opt(b.barcode, 60) || genBarcode(), money(b.mrp), money(b.retail), money(b.wholesale), num(b.minimum_stock || 0, 0, 100000)),
      audit('variant.create', key),
    ]);
    return json({ id: key }, 201);
  }
  if (p === '/admin/variant' && m === 'PATCH') {
    need('manage');
    const b = await body(r), key = str(b.id, 300);
    const cur = await first('SELECT * FROM variants WHERE id=?', key);
    if (!cur) fail('Variant not found', 404);
    const pick = (k, f) => (b[k] === undefined ? cur[k] : f(b[k]));
    await e.DB.batch([
      q('UPDATE variants SET mrp=?,retail=?,wholesale=?,minimum_stock=?,barcode=? WHERE id=?', pick('mrp', money), pick('retail', money), pick('wholesale', money), pick('minimum_stock', (x) => num(x, 0, 100000)), pick('barcode', (x) => opt(x, 60)), key),
      audit('variant.update', key),
    ]);
    return json({ ok: true });
  }
  if (p === '/admin/variants/barcodes' && m === 'POST') {
    need('manage');
    const rows = await all('SELECT id FROM variants WHERE barcode IS NULL LIMIT 500');
    if (rows.length) await e.DB.batch(rows.map((x) => q('UPDATE variants SET barcode=? WHERE id=?', genBarcode(), x.id)));
    return json({ updated: rows.length });
  }
  if ((p === '/admin/categories' || p === '/admin/brands') && m === 'GET') {
    need('view');
    return json({ items: await all(p.endsWith('categories') ? 'SELECT * FROM categories ORDER BY name' : 'SELECT * FROM brands ORDER BY name') });
  }
  if (p === '/admin/categories' && m === 'POST') {
    need('manage');
    const b = await body(r), name = str(b.name, 100), slug = slugify(b.slug || name);
    await e.DB.batch([q('INSERT INTO categories(id,name,slug,name_si,active) VALUES(?,?,?,?,1)', name, name, slug, opt(b.name_si, 100)), audit('category.create', name)]);
    return json({ id: name }, 201);
  }
  if (seg[0] === 'admin' && seg[1] === 'categories' && seg[2] && m === 'PATCH') {
    need('manage');
    const b = await body(r), cid = decodeURIComponent(seg[2]);
    await e.DB.batch([q('UPDATE categories SET slug=COALESCE(?,slug),name_si=COALESCE(?,name_si),active=COALESCE(?,active) WHERE id=?', opt(b.slug), opt(b.name_si), b.active === undefined ? null : b.active ? 1 : 0, cid), audit('category.update', cid)]);
    return json({ ok: true });
  }
  if (p === '/admin/brands' && m === 'POST') {
    need('manage');
    const b = await body(r), name = str(b.name, 100);
    await e.DB.batch([q('INSERT INTO brands(id,name,logo) VALUES(?,?,?)', name, name, imagePath(b.logo)), audit('brand.create', name)]);
    return json({ id: name }, 201);
  }

  /* ======== Stock ======== */
  if (p === '/admin/stock' && m === 'GET') {
    need('view');
    return json({
      items: await all(
        `SELECT v.id,v.size,v.colour,v.barcode,v.retail,v.minimum_stock,p.name,b.name brand,
          COALESCE((SELECT SUM(quantity) FROM batches x WHERE x.variant_id=v.id),0) stock,
          COALESCE((SELECT SUM(quantity*unit_cost) FROM batches x WHERE x.variant_id=v.id),0) value
         FROM variants v JOIN products p ON p.id=v.product_id LEFT JOIN brands b ON b.id=p.brand_id ORDER BY p.name,v.size LIMIT 3000`
      ),
    });
  }
  if (p === '/admin/stock/adjust' && m === 'POST') {
    need('stock');
    const b = await body(r), bid = str(b.batch_id, 300), delta = Math.round(Number(b.delta));
    if (!Number.isSafeInteger(delta) || !delta) fail('Enter a non-zero quantity');
    await e.DB.batch([
      q('UPDATE batches SET quantity=quantity+? WHERE id=?', delta, bid),
      q('INSERT INTO stock_movements(id,batch_id,delta,reason,reference) VALUES(?,?,?,?,?)', id(), bid, delta, 'adjust:' + str(b.reason || 'count', 60), user.id),
      audit('stock.adjust', bid),
    ]);
    return json({ ok: true });
  }

  /* ======== Customers & credit ======== */
  if (p === '/admin/customers/list' && m === 'GET') {
    need('view');
    return json({
      items: await all(
        `SELECT c.*,
          COALESCE((SELECT SUM(credit_amount) FROM invoices i WHERE i.customer_id=c.id),0)
          -COALESCE((SELECT SUM(amount) FROM customer_payments x WHERE x.customer_id=c.id),0)
          -COALESCE((SELECT SUM(r.amount) FROM returns r JOIN invoices i ON i.id=r.invoice_id WHERE i.customer_id=c.id AND r.method='credit'),0) outstanding,
          (SELECT MIN(i.created_at) FROM invoices i WHERE i.customer_id=c.id AND i.credit_amount>0) oldest_credit
         FROM customers c ORDER BY c.name LIMIT 2000`
      ),
    });
  }
  if (seg[0] === 'admin' && seg[1] === 'customers' && seg[2] && seg[3] === 'payments' && m === 'POST') {
    need('sell');
    const b = await body(r), cid = str(decodeURIComponent(seg[2]), 100), key = id();
    if (!['cash', 'card', 'transfer', 'cheque'].includes(b.method)) fail('Invalid method');
    await e.DB.batch([q('INSERT INTO customer_payments(id,customer_id,amount,method,reference,user_id) VALUES(?,?,?,?,?,?)', key, cid, num(Math.round(b.amount), 1), b.method, opt(b.reference, 100), user.id), audit('customer.payment', key)]);
    return json({ id: key }, 201);
  }
  if (seg[0] === 'admin' && seg[1] === 'customers' && seg[2] && !seg[3] && m === 'PATCH') {
    need('manage');
    const b = await body(r), cid = decodeURIComponent(seg[2]);
    const cur = await first('SELECT * FROM customers WHERE id=?', cid);
    if (!cur) fail('Customer not found', 404);
    const v = (k, f) => (b[k] === undefined ? cur[k] : f(b[k]));
    await e.DB.batch([
      q('UPDATE customers SET name=?,phone=?,address=?,route=?,credit_limit=?,credit_days=?,discount_bp=?,customer_type=?,email=?,sms_consent=? WHERE id=?',
        v('name', (x) => str(x, 100)), v('phone', (x) => str(String(x), 30)), v('address', (x) => opt(x)), v('route', (x) => opt(x, 100)), v('credit_limit', (x) => num(Math.round(x))),
        v('credit_days', (x) => num(x, 0, 365)), v('discount_bp', (x) => num(x, 0, 10000)), v('customer_type', (x) => (['retail', 'wholesale', 'contractor', 'painter', 'special'].includes(x) ? x : 'retail')),
        v('email', (x) => opt(x, 120)), v('sms_consent', (x) => (x ? 1 : 0)), cid),
      audit('customer.update', cid),
    ]);
    return json({ ok: true });
  }

  /* ======== Suppliers ======== */
  if (p === '/admin/supplier-invoices' && m === 'GET') {
    need('money');
    return json({
      items: await all(
        `SELECT si.*,s.name supplier,COALESCE((SELECT SUM(amount) FROM payments x WHERE x.supplier_invoice_id=si.id AND x.status IN ('cleared','pending')),0) paid
         FROM supplier_invoices si JOIN suppliers s ON s.id=si.supplier_id ORDER BY si.created_at DESC LIMIT 1000`
      ),
    });
  }
  if (p === '/admin/supplier-payments' && m === 'POST') {
    need('money');
    const b = await body(r), inv = await first('SELECT * FROM supplier_invoices WHERE id=?', str(b.supplier_invoice_id));
    if (!inv) fail('Supplier invoice not found', 404);
    if (!['cash', 'card', 'transfer', 'cheque'].includes(b.method)) fail('Invalid method');
    const paid = await first("SELECT COALESCE(SUM(amount),0) s FROM payments WHERE supplier_invoice_id=? AND status IN ('cleared','pending')", inv.id);
    const amount = num(Math.round(b.amount), 1, inv.total - paid.s);
    const pid = id(), stm = [q('INSERT INTO payments(id,supplier_invoice_id,amount,method,status,reference) VALUES(?,?,?,?,?,?)', pid, inv.id, amount, b.method, b.method === 'cheque' ? 'pending' : 'cleared', opt(b.reference, 100))];
    if (b.method === 'cheque') stm.push(q("INSERT INTO cheques(id,payment_id,number,bank,due_date,status) VALUES(?,?,?,?,?,'pending')", id(), pid, str(b.cheque_number, 40), str(b.bank, 80), day(b.due_date, today())));
    stm.push(audit('supplier.payment', pid));
    await e.DB.batch(stm);
    return json({ id: pid }, 201);
  }
  if (p === '/admin/cheques' && m === 'GET') {
    need('money');
    return json({ items: await all('SELECT ch.*,pm.amount,pm.supplier_invoice_id,pm.invoice_id,s.name supplier FROM cheques ch JOIN payments pm ON pm.id=ch.payment_id LEFT JOIN supplier_invoices si ON si.id=pm.supplier_invoice_id LEFT JOIN suppliers s ON s.id=si.supplier_id ORDER BY ch.due_date LIMIT 1000') });
  }
  if (p === '/admin/cheques' && m === 'PATCH') {
    need('money');
    const b = await body(r), st = b.status;
    if (!['pending', 'released', 'deposited', 'cleared', 'returned', 'cancelled'].includes(st)) fail('Invalid status');
    const ch = await first('SELECT * FROM cheques WHERE id=?', str(b.id));
    if (!ch) fail('Cheque not found', 404);
    const payStatus = st === 'cleared' ? 'cleared' : st === 'returned' ? 'returned' : st === 'cancelled' ? 'cancelled' : 'pending';
    await e.DB.batch([q('UPDATE cheques SET status=? WHERE id=?', st, ch.id), q('UPDATE payments SET status=? WHERE id=?', payStatus, ch.payment_id), audit('cheque.' + st, ch.id)]);
    return json({ ok: true });
  }

  /* ======== Expenses & reports ======== */
  if (p === '/admin/expenses' && m === 'GET') {
    need('money');
    const from = day(u.searchParams.get('from'), today().slice(0, 8) + '01'), to = day(u.searchParams.get('to'), today());
    return json({ items: await all('SELECT * FROM expenses WHERE expense_date BETWEEN ? AND ? ORDER BY expense_date DESC LIMIT 1000', from, to) });
  }
  if (p === '/admin/report' && m === 'GET') {
    need('money');
    const from = day(u.searchParams.get('from'), today()), to = day(u.searchParams.get('to'), today());
    const D = "date(i.created_at,'+330 minutes') BETWEEN ? AND ?";
    const sales = await first(`SELECT COALESCE(SUM(total),0) sales,COALESCE(SUM(discount),0) discount,COALESCE(SUM(credit_amount),0) credit,COUNT(*) invoices FROM invoices i WHERE ${D}`, from, to);
    const cost = await first(`SELECT COALESCE(SUM(t.quantity*t.unit_cost),0) cost FROM invoice_items t JOIN invoices i ON i.id=t.invoice_id WHERE ${D}`, from, to);
    const rets = await first(`SELECT COALESCE(SUM(r.amount),0) amount FROM returns r WHERE date(r.created_at,'+330 minutes') BETWEEN ? AND ?`, from, to);
    const retCost = await first(`SELECT COALESCE(SUM(ri.quantity*t.unit_cost),0) cost FROM return_items ri JOIN invoice_items t ON t.id=ri.invoice_item_id JOIN returns r ON r.id=ri.return_id WHERE date(r.created_at,'+330 minutes') BETWEEN ? AND ?`, from, to);
    const exp = await first('SELECT COALESCE(SUM(amount),0) expenses FROM expenses WHERE expense_date BETWEEN ? AND ?', from, to);
    const methods = await all(`SELECT p.method,COALESCE(SUM(p.amount),0) amount FROM payments p JOIN invoices i ON i.id=p.invoice_id WHERE ${D} GROUP BY p.method`, from, to);
    const collections = await first("SELECT COALESCE(SUM(amount),0) amount FROM customer_payments WHERE date(created_at,'+330 minutes') BETWEEN ? AND ?", from, to);
    const top = await all(`SELECT p.name,v.size,SUM(t.quantity) qty,SUM(t.quantity*t.unit_price-t.discount) revenue,SUM(t.quantity*(t.unit_price-t.unit_cost)-t.discount) profit FROM invoice_items t JOIN invoices i ON i.id=t.invoice_id JOIN variants v ON v.id=t.variant_id JOIN products p ON p.id=v.product_id WHERE ${D} GROUP BY v.id ORDER BY revenue DESC LIMIT 10`, from, to);
    const stock = await first('SELECT COALESCE(SUM(quantity*unit_cost),0) value FROM batches');
    const low = await first('SELECT COUNT(*) n FROM variants v WHERE v.minimum_stock>0 AND COALESCE((SELECT SUM(quantity) FROM batches b WHERE b.variant_id=v.id),0)<=v.minimum_stock');
    const receivable = await first(`SELECT COALESCE((SELECT SUM(credit_amount) FROM invoices),0)-COALESCE((SELECT SUM(amount) FROM customer_payments),0)-COALESCE((SELECT SUM(amount) FROM returns WHERE method='credit'),0) amount`);
    const payable = await first("SELECT COALESCE((SELECT SUM(total) FROM supplier_invoices),0)-COALESCE((SELECT SUM(amount) FROM payments WHERE supplier_invoice_id IS NOT NULL AND status IN ('cleared','pending')),0) amount");
    const netSales = sales.sales - rets.amount, cogs = cost.cost - retCost.cost, gross = netSales - cogs;
    return json({
      from, to, ...sales, returns: rets.amount, net_sales: netSales, cost: cogs, gross_profit: gross, expenses: exp.expenses, net_profit: gross - exp.expenses,
      margin_pct: netSales ? Math.round((gross / netSales) * 1000) / 10 : 0, methods, collections: collections.amount, top, stock_value: stock.value,
      low_stock: low.n, receivable: receivable.amount, payable: payable.amount,
    });
  }

  if(p==='/admin/purchase-history' && m==='GET'){need('money');const cid=u.searchParams.get('customer')||'';return json({items:cid?await all('SELECT id,number,created_at,total,credit_amount FROM invoices WHERE customer_id=? ORDER BY created_at DESC LIMIT 500',cid):[]});}
  if(p==='/admin/loyalty/summary' && m==='GET'){need('manage');return json({items:await all("SELECT c.id,c.name,c.phone,MAX(0,COALESCE(SUM(CASE WHEN l.expires_at IS NULL OR l.expires_at>=date('now') OR l.kind<>'earn' THEN l.points ELSE 0 END),0)) points FROM customers c LEFT JOIN loyalty_ledger l ON l.customer_id=c.id GROUP BY c.id ORDER BY points DESC LIMIT 500")});}
  if(p==='/admin/sms/status' && m==='GET'){need('manage');const s=await first("SELECT value FROM settings WHERE key='sms_enabled'");return json({configured:!!e.TEXTLK_API_TOKEN,enabled:s?.value==='1'});}
  /* ======== Staff ======== */
  if (p === '/admin/users' && m === 'GET') { need('manage'); return json({ items: await all('SELECT id,username,role,active,must_change FROM users ORDER BY username') }); }
  if (p === '/admin/users' && m === 'POST') {
    need('manage');
    const b = await body(r), name = str(b.username, 60).toLowerCase(), pw = str(b.password, 256);
    if (!/^[a-z0-9._-]{3,60}$/.test(name)) fail('Username: 3+ letters/numbers');
    if (pw.length < 10) fail('Initial password must be at least 10 characters');
    if (!ROLES.includes(b.role) || (b.role === 'owner' && user.role !== 'owner')) fail('Invalid role');
    const salt = hex(crypto.getRandomValues(new Uint8Array(16))), key = id();
    await e.DB.batch([q('INSERT INTO users(id,username,salt,password_hash,role,must_change,active) VALUES(?,?,?,?,?,1,1)', key, name, salt, await hash(pw, salt), b.role), audit('user.create', key)]);
    return json({ id: key }, 201);
  }
  if (p === '/admin/users' && m === 'PATCH') {
    need('manage');
    const b = await body(r), target = await first('SELECT * FROM users WHERE id=?', str(b.id));
    if (!target) fail('User not found', 404);
    if (target.role === 'owner' && user.role !== 'owner') fail('Only the owner can change the owner', 403);
    const stm = [];
    if (b.role && ROLES.includes(b.role) && !(b.role === 'owner' && user.role !== 'owner')) stm.push(q('UPDATE users SET role=? WHERE id=?', b.role, target.id));
    if (b.active !== undefined && target.id !== user.id) stm.push(q('UPDATE users SET active=? WHERE id=?', b.active ? 1 : 0, target.id), q('DELETE FROM sessions WHERE user_id=?', target.id));
    if (b.password) {
      const pw = str(b.password, 256);
      if (pw.length < 10) fail('Password must be at least 10 characters');
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      stm.push(q('UPDATE users SET salt=?,password_hash=?,must_change=1 WHERE id=?', salt, await hash(pw, salt), target.id), q('DELETE FROM sessions WHERE user_id=?', target.id));
    }
    if (!stm.length) fail('Nothing to change');
    await e.DB.batch([...stm, audit('user.update', target.id)]);
    return json({ ok: true });
  }
  if (p === '/admin/settings' && m === 'GET') { need('manage'); return json({ items: await all("SELECT key,value FROM settings WHERE key NOT LIKE '%token%'") }); }
  if (p === '/admin/settings' && m === 'PATCH') {
    need('manage');
    const b = await body(r), allowed = ['loyalty_enabled', 'loyalty_rate_bp', 'sms_enabled', 'shop_name', 'shop_address', 'shop_phone', 'invoice_footer'];
    const stm = Object.entries(b).filter(([k]) => allowed.includes(k)).map(([k, v]) => q('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value', k, String(v).slice(0, 300)));
    if (!stm.length) fail('Nothing to save');
    await e.DB.batch([...stm, audit('settings.update', 'settings')]);
    return json({ ok: true });
  }
  if (p === '/admin/backup' && m === 'GET') {
    need('manage');
    const tables = ['brands', 'categories', 'products', 'variants', 'suppliers', 'customers', 'supplier_invoices', 'grns', 'batches', 'invoices', 'invoice_items', 'payments', 'cheques', 'customer_payments', 'returns', 'return_items', 'expenses', 'loyalty_ledger', 'settings'];
    const out = {};
    for (const t of tables) out[t] = await all(`SELECT * FROM ${t} LIMIT 50000`);
    return json({ exported_at: new Date().toISOString(), version: '0.2.0', tables: out });
  }
  return null;
}

async function outstanding(first, cid) {
  const o = await first(
    `SELECT COALESCE((SELECT SUM(credit_amount) FROM invoices WHERE customer_id=?),0)
      -COALESCE((SELECT SUM(amount) FROM customer_payments WHERE customer_id=?),0)
      -COALESCE((SELECT SUM(r.amount) FROM returns r JOIN invoices i ON i.id=r.invoice_id WHERE i.customer_id=? AND r.method='credit'),0) v`,
    cid, cid, cid
  );
  return o?.v || 0;
}
async function points(first, cid) {
  const o = await first("SELECT COALESCE(SUM(points),0) v FROM loyalty_ledger WHERE customer_id=? AND (expires_at IS NULL OR expires_at>=date('now') OR kind<>'earn')", cid);
  return o?.v || 0;
}
function cleanDetails(d) {
  if (!d || typeof d !== 'object') return {};
  const out = {};
  const s = (k, max = 2000) => { if (typeof d[k] === 'string') out[k] = d[k].slice(0, max); };
  ['description', 'shortDesc', 'subCategory', 'nameSi', 'descriptionSi'].forEach((k) => s(k));
  ['isFeatured', 'isNewArrival', 'isOffer'].forEach((k) => { if (typeof d[k] === 'boolean') out[k] = d[k]; });
  if (Array.isArray(d.sizes)) out.sizes = d.sizes.filter((x) => typeof x === 'string').slice(0, 20);
  if (d.specs && typeof d.specs === 'object') out.specs = Object.fromEntries(Object.entries(d.specs).filter(([, v]) => typeof v === 'string').slice(0, 12).map(([k, v]) => [k, v.slice(0, 500)]));
  if (Array.isArray(d.colors)) out.colors = d.colors.filter((c) => c && typeof c.name === 'string' && /^#[0-9a-f]{6}$/i.test(c.hex || '')).slice(0, 20);
  if (Number.isSafeInteger(d.discountPct) && d.discountPct >= 0 && d.discountPct <= 90) out.discountPct = d.discountPct;
  return out;
}
function imagePath(x) {
  if (typeof x !== 'string' || !x) return null;
  if (x.startsWith('/images/') && x.length < 300) return x;
  if (/^https:\/\/paintzone-api\.[a-z0-9-]+\.workers\.dev\/media\/products\/[a-f0-9-]{36}\.(webp|png|jpg)$/.test(x)) return x;
  return null;
}
function genBarcode() {
  // Internal EAN-13 starting with 200 (in-store range) + check digit
  const d = '200' + String(Math.floor(Math.random() * 1e9)).padStart(9, '0');
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += Number(d[i]) * (i % 2 ? 3 : 1);
  return d + ((10 - (sum % 10)) % 10);
}
