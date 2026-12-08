"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, Trash2, User, Banknote, CreditCard, Landmark, Clock, ScanBarcode, WifiOff, CheckCircle2, LayoutDashboard } from "lucide-react";
import { api, lkr, toCents, isDemoMode } from "@/lib/api";
import { Btn, Card, Modal, Spinner, UserChip, input, label, useToast, type Me } from "./ui";
import { InvoiceView } from "./InvoiceView";

type Item = { id: string; name: string; brand: string | null; image: string | null; size: string; colour: string; barcode: string | null; retail: number | null; wholesale: number | null; mrp: number | null; stock: number };
type Line = Item & { qty: number; dType: "rs" | "pct"; dVal: string };
type Customer = { id: string; name: string; phone: string; credit_limit: number; discount_bp: number; route: string | null; outstanding: number; points: number; customer_type: string };
type Pay = { method: "cash" | "card" | "transfer" | "cheque"; amount: string; reference: string };
type Queued = { id: string; payload: unknown; at: number };

const QKEY = "pz_pos_queue";
const readQ = (): Queued[] => { try { return JSON.parse(localStorage.getItem(QKEY) || "[]"); } catch { return []; } };
const writeQ = (q: Queued[]) => { try { localStorage.setItem(QKEY, JSON.stringify(q)); } catch { /* ignore */ } };
const uid = () => crypto.randomUUID();

export function Pos({ me, logout }: { me: Me; logout: () => void }) {
  const toast = useToast();
  const demo = isDemoMode();
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Item[]>([]);
  const [searching, setSearching] = useState(false);
  const [cart, setCart] = useState<Line[]>([]);
  const [tier, setTier] = useState<"retail" | "wholesale">("retail");
  const [phone, setPhone] = useState("");
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [newName, setNewName] = useState("");
  const [discount, setDiscount] = useState("");
  const [pays, setPays] = useState<Pay[]>([{ method: "cash", amount: "", reference: "" }]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [queue, setQueue] = useState<Queued[]>([]);
  const [online, setOnline] = useState(true);
  const searchRef = useRef<HTMLInputElement>(null);

  // search (debounced) + barcode enter
  useEffect(() => {
    const t = setTimeout(async () => {
      setSearching(true);
      try { setResults((await api<{ items: Item[] }>("/pos/items?q=" + encodeURIComponent(q))).items); } catch (e) { toast.err(e); } finally { setSearching(false); }
    }, 220);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  // offline queue
  const flush = useCallback(async () => {
    if (isDemoMode()) return;
    const list = readQ();
    if (!list.length) return;
    const left: Queued[] = [];
    for (const x of list) {
      try { await api("/pos/sale", "POST", x.payload); } catch (e) { if ((e as { status?: number }).status === 0) left.push(x); else toast.err(`Queued bill failed: ${(e as Error).message}`); }
    }
    writeQ(left); setQueue(left);
    if (!left.length) toast.ok("Offline bills synced");
  }, [toast]);
  useEffect(() => {
    if (!isDemoMode()) setQueue(readQ()); setOnline(navigator.onLine);
    const on = () => { setOnline(true); flush(); }, off = () => setOnline(false);
    window.addEventListener("online", on); window.addEventListener("offline", off);
    const t = setInterval(flush, 30000);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); clearInterval(t); };
  }, [flush]);

  const price = (l: Item) => (tier === "wholesale" ? l.wholesale ?? l.retail : l.retail);
  const add = (it: Item) => {
    if (price(it) == null) return toast.err("No price set for this item. Set it in Admin → Products.");
    setCart((c) => {
      const f = c.find((x) => x.id === it.id);
      const nextQty = (f?.qty || 0) + 1;
      if (nextQty > it.stock) { toast.err(`Only ${it.stock} in stock`); return c; }
      return f ? c.map((x) => (x.id === it.id ? { ...x, qty: nextQty } : x)) : [...c, { ...it, qty: 1, dType: "pct", dVal: "" }];
    });
  };
  const setQty = (id: string, qty: number) => setCart((c) => c.flatMap((x) => (x.id !== id ? [x] : qty <= 0 ? [] : [{ ...x, qty: Math.min(qty, x.stock) }])));

  const gross = (l: Line) => (price(l) || 0) * l.qty;
  const lineDisc = (l: Line) => {
    const v = Math.max(0, Number(l.dVal) || 0);
    return Math.min(gross(l), l.dType === "pct" ? Math.round((gross(l) * Math.min(v, 100)) / 100) : Math.round(v * 100));
  };
  const setLine = (id: string, patch: Partial<Line>) => setCart((c) => c.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const subtotal = cart.reduce((a, l) => a + gross(l), 0);
  const lineDiscTotal = cart.reduce((a, l) => a + lineDisc(l), 0);
  const plainGross = cart.reduce((a, l) => a + (lineDisc(l) ? 0 : gross(l)), 0);
  const custDisc = customer?.discount_bp ? Math.round((plainGross * customer.discount_bp) / 10000) : 0;
  const disc = Math.min(subtotal, lineDiscTotal + (toCents(discount) || 0) + custDisc);
  const total = subtotal - disc;
  const paid = pays.reduce((a, p) => a + (toCents(p.amount) || 0), 0);
  const change = Math.max(0, paid - total);
  const credit = Math.max(0, total - paid);

  const findCustomer = async () => {
    if (phone.replace(/\D/g, "").length < 9) return toast.err("Enter a valid phone number");
    try {
      const r = await api<{ customer: Customer | null }>("/pos/customer?phone=" + encodeURIComponent(phone));
      setCustomer(r.customer);
      if (r.customer?.customer_type === "wholesale") setTier("wholesale");
      if (!r.customer) toast.ok("New customer: enter a name to save with this bill");
    } catch (e) { toast.err(e); }
  };

  const reset = () => { setCart([]); setCustomer(null); setPhone(""); setNewName(""); setDiscount(""); setPays([{ method: "cash", amount: "", reference: "" }]); setTier("retail"); searchRef.current?.focus(); };

  const complete = async () => {
    if (isDemoMode() && !navigator.onLine) return toast.err("Demo billing requires internet; no offline records will be stored.");
    if (!cart.length) return toast.err("Cart is empty");
    if (credit > 0 && !customer) return toast.err("Credit balance needs a registered customer");
    const payload = {
      id: uid(), price_tier: tier, customer_id: customer?.id,
      customer_phone: !customer && phone ? phone : undefined, customer_name: !customer && phone ? newName || "Walk-in customer" : undefined,
      lines: cart.map((l) => ({ variant_id: l.id, quantity: l.qty, discount_type: l.dType, discount_value: Number(l.dVal) || 0 })),
      discount: toCents(discount) || 0,
      payments: pays.filter((p) => toCents(p.amount)).map((p) => ({ method: p.method, amount: toCents(p.amount), reference: p.reference || undefined })),
    };
    setBusy(true);
    try {
      const r = await api<{ id: string; number: string }>("/pos/sale", "POST", payload);
      setDone(r.id); toast.ok(`Saved ${r.number}`); reset();
    } catch (e) {
      if ((e as { status?: number }).status === 0 && !isDemoMode()) {
        const qd = [...readQ(), { id: payload.id, payload, at: Date.now() }]; writeQ(qd); setQueue(qd);
        toast.ok("Offline: bill saved on this device and will sync automatically"); reset();
      } else toast.err(e);
    } finally { setBusy(false); }
  };

  // quick keys
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "F2") { e.preventDefault(); searchRef.current?.focus(); } if (e.key === "F9") { e.preventDefault(); complete(); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const PayIcon = { cash: Banknote, card: CreditCard, transfer: Landmark, cheque: Clock };

  return (
    <div className="min-h-screen bg-[#F4F7FC]">
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-[#0A2463] px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg font-bold">Paintzone POS</span>
          {!online && <span className="inline-flex items-center gap-1 rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold"><WifiOff className="h-3.5 w-3.5" /> Offline</span>}
          {queue.length > 0 && <button type="button" onClick={flush} className="rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold text-[#0A2463]">{queue.length} bill(s) waiting to sync</button>}
        </div>
        <div className="flex items-center gap-2">
          {["owner", "admin", "accountant", "inventory"].includes(me.role) && (
            <Link href={demo ? "/admin?demo=1" : "/admin"} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/10 px-3 text-sm font-semibold hover:bg-white/20"><LayoutDashboard className="h-4 w-4" /> Admin</Link>
          )}
          <UserChip me={me} logout={logout} />
        </div>
      </header>

      {demo && <div role="status" className="bg-amber-100 px-4 py-3 text-sm font-bold text-amber-900">DEMO POS — Sample bills only. No real stock, payments or offline queue affected. <a href="/pos" className="underline">Exit demo</a></div>}
      <div className="grid gap-4 p-3 lg:grid-cols-[1fr_420px] lg:p-4">
        {/* products */}
        <Card>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <ScanBarcode className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                ref={searchRef}
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && results.length === 1) { add(results[0]); setQ(""); } if (e.key === "Enter" && results.length > 1) { const exact = results.find((r) => r.barcode === q.trim()); if (exact) { add(exact); setQ(""); } } }}
                placeholder="Scan barcode or search product, brand, colour (F2)"
                aria-label="Search products"
                className={input + " pl-10 text-base"}
              />
            </div>
            <div className="inline-flex rounded-xl bg-slate-100 p-1" role="radiogroup" aria-label="Price tier">
              {(["retail", "wholesale"] as const).map((t) => (
                <button key={t} type="button" role="radio" aria-checked={tier === t} onClick={() => setTier(t)} className={`rounded-lg px-3 text-sm font-semibold capitalize ${tier === t ? "bg-[#0A2463] text-white" : "text-slate-600"}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="mt-3 grid max-h-[calc(100vh-190px)] grid-cols-2 gap-2.5 overflow-y-auto sm:grid-cols-3 xl:grid-cols-4">
            {searching && !results.length && <div className="col-span-full flex justify-center py-10"><Spinner /></div>}
            {results.map((it) => {
              const low = it.stock <= 0;
              return (
                <button key={it.id} type="button" disabled={low} onClick={() => add(it)} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-2.5 text-left transition hover:border-[#0A2463] hover:shadow-md disabled:opacity-45">
                  <span className="relative mb-2 block aspect-square overflow-hidden rounded-xl bg-slate-50">
                    {it.image && <Image src={it.image} alt="" fill sizes="160px" className="object-contain p-1" />}
                    <span className={`absolute right-1.5 top-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${low ? "bg-red-600 text-white" : it.stock < 5 ? "bg-amber-400 text-[#0A2463]" : "bg-emerald-600 text-white"}`}>{low ? "Out" : `${it.stock} left`}</span>
                  </span>
                  <span className="line-clamp-2 text-xs font-bold text-slate-900">{it.name}</span>
                  <span className="text-[11px] text-slate-500">{it.size}{it.colour ? ` · ${it.colour}` : ""}</span>
                  <span className="mt-1 text-sm font-extrabold text-[#0A2463]">{price(it) == null ? "No price" : lkr(price(it))}</span>
                </button>
              );
            })}
            {!searching && !results.length && <p className="col-span-full py-10 text-center text-sm text-slate-500">No items. Add products and stock (GRN) in Admin.</p>}
          </div>
        </Card>

        {/* bill */}
        <div className="space-y-3">
          <Card>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input value={phone} onChange={(e) => { setPhone(e.target.value); setCustomer(null); }} onKeyDown={(e) => e.key === "Enter" && findCustomer()} inputMode="tel" placeholder="Customer phone (optional)" aria-label="Customer phone" className={input + " pl-9"} />
              </div>
              <Btn variant="ghost" onClick={findCustomer}>Find</Btn>
            </div>
            {customer ? (
              <div className="mt-2 rounded-xl bg-emerald-50 p-3 text-sm">
                <p className="font-bold text-emerald-800">{customer.name} <span className="font-normal capitalize">· {customer.customer_type}</span></p>
                <p className="text-xs text-emerald-900/80">
                  {customer.route ? `Route: ${customer.route} · ` : ""}Owes {lkr(customer.outstanding)} · Limit {lkr(customer.credit_limit)}
                  {customer.discount_bp ? ` · ${customer.discount_bp / 100}% discount` : ""} · {customer.points} pts
                </p>
              </div>
            ) : phone.replace(/\D/g, "").length >= 9 ? (
              <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="New customer name (saved with bill)" aria-label="New customer name" className={input + " mt-2"} />
            ) : null}
          </Card>

          <Card className="!p-0">
            <ul className="max-h-[34vh] divide-y divide-slate-100 overflow-y-auto">
              {cart.map((l) => (
                <li key={l.id} className="px-4 py-2.5"><div className="flex items-center gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{l.name}</p>
                    <p className="text-xs text-slate-500">{l.size}{l.colour ? ` · ${l.colour}` : ""} · {lkr(price(l))}</p>
                  </div>
                  <button type="button" aria-label="Less" onClick={() => setQty(l.id, l.qty - 1)} className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100"><Minus className="h-4 w-4" /></button>
                  <input aria-label="Quantity" value={l.qty} onChange={(e) => setQty(l.id, Number(e.target.value) || 0)} inputMode="numeric" className="h-9 w-12 rounded-lg border border-slate-200 text-center text-sm font-bold" />
                  <button type="button" aria-label="More" onClick={() => setQty(l.id, l.qty + 1)} className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100"><Plus className="h-4 w-4" /></button>
                  <span className="w-24 text-right text-sm font-bold">{lkr(gross(l) - lineDisc(l))}{lineDisc(l) > 0 && <span className="block text-[11px] font-normal text-slate-400 line-through">{lkr(gross(l))}</span>}</span>
                  <button type="button" aria-label="Remove" onClick={() => setQty(l.id, 0)} className="flex h-9 w-9 items-center justify-center rounded-lg text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-xs">
                    <span className="text-slate-500">Discount</span>
                    <input aria-label={`Discount for ${l.name}`} value={l.dVal} onChange={(e) => setLine(l.id, { dVal: e.target.value })} inputMode="decimal" placeholder="0" className="h-8 w-20 rounded-lg border border-slate-200 px-2 text-right text-sm" />
                    <div className="inline-flex rounded-lg bg-slate-100 p-0.5" role="radiogroup" aria-label="Discount type">
                      {(["pct", "rs"] as const).map((t) => (
                        <button key={t} type="button" role="radio" aria-checked={l.dType === t} onClick={() => setLine(l.id, { dType: t })} className={`h-7 min-w-[38px] rounded-md px-2 font-bold ${l.dType === t ? "bg-[#E1251B] text-white" : "text-slate-600"}`}>{t === "pct" ? "%" : "Rs."}</button>
                      ))}
                    </div>
                    {lineDisc(l) > 0 && <span className="font-semibold text-emerald-700">- {lkr(lineDisc(l))}</span>}
                  </div>
                </li>
              ))}
              {!cart.length && <li className="px-4 py-8 text-center text-sm text-slate-500">Tap a product or scan a barcode to start a bill.</li>}
            </ul>
            <div className="space-y-1.5 border-t border-slate-100 px-4 py-3 text-sm">
              <div className="flex justify-between"><span>Gross total</span><span>{lkr(subtotal)}</span></div>
              {lineDiscTotal > 0 && <div className="flex justify-between text-emerald-700"><span>Item discounts</span><span>- {lkr(lineDiscTotal)}</span></div>}
              {custDisc > 0 && <div className="flex justify-between text-emerald-700"><span>Customer discount</span><span>- {lkr(custDisc)}</span></div>}
              {disc > 0 && <div className="flex justify-between font-semibold text-emerald-700"><span>Total discount</span><span>- {lkr(disc)}</span></div>}
              <div className="flex justify-between font-display text-2xl font-extrabold text-[#0A2463]"><span>Net total</span><span>{lkr(total)}</span></div>
            </div>
          </Card>

          <Card>
            <p className={label}>Payment (add more for split payment)</p>
            <div className="space-y-2">
              {pays.map((p, i) => {
                const Icon = PayIcon[p.method];
                return (
                  <div key={i} className="flex gap-2">
                    <div className="relative">
                      <Icon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <select aria-label="Method" value={p.method} onChange={(e) => setPays(pays.map((x, j) => (j === i ? { ...x, method: e.target.value as Pay["method"] } : x)))} className={input + " w-32 pl-8"}>
                        <option value="cash">Cash</option><option value="card">Card</option><option value="transfer">Transfer</option><option value="cheque">Cheque</option>
                      </select>
                    </div>
                    <input aria-label="Amount" value={p.amount} onChange={(e) => setPays(pays.map((x, j) => (j === i ? { ...x, amount: e.target.value } : x)))} inputMode="decimal" placeholder="Amount" className={input} />
                    {p.method !== "cash" && <input aria-label="Reference" value={p.reference} onChange={(e) => setPays(pays.map((x, j) => (j === i ? { ...x, reference: e.target.value } : x)))} placeholder={p.method === "card" ? "Last 4 / ref" : "Ref no."} className={input + " w-28"} />}
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Btn variant="ghost" onClick={() => setPays([...pays, { method: "card", amount: "", reference: "" }])}><Plus className="h-4 w-4" /> Split</Btn>
              <Btn variant="ghost" onClick={() => setPays([{ method: "cash", amount: (total / 100).toFixed(2), reference: "" }])}>Exact cash</Btn>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-xl bg-emerald-50 p-2.5"><p className="text-xs text-emerald-800">Change</p><p className="font-bold text-emerald-800">{lkr(change)}</p></div>
              <div className={`rounded-xl p-2.5 ${credit ? "bg-red-50" : "bg-slate-50"}`}><p className={`text-xs ${credit ? "text-red-700" : "text-slate-500"}`}>Credit (balance)</p><p className={`font-bold ${credit ? "text-red-700" : "text-slate-500"}`}>{lkr(credit)}</p></div>
            </div>
            <Btn variant="green" className="mt-3 w-full !min-h-[54px] text-base" disabled={busy || !cart.length} onClick={complete}>
              {busy ? <Spinner /> : <CheckCircle2 className="h-5 w-5" />} Complete sale (F9)
            </Btn>
          </Card>
        </div>
      </div>

      <Modal open={!!done} onClose={() => setDone(null)} title="Invoice" wide>
        {done && <InvoiceView id={done} />}
      </Modal>
      {toast.node}
    </div>
  );
}
