"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard, Package, Tags, Boxes, Users, Truck, Receipt, Wallet, BarChart3, UserCog, Settings as SettingsIcon, ShoppingCart, Plus, Search, Pencil, Upload, Download, Menu, X,
} from "lucide-react";
import { API_URL, api, getToken, lkr, toCents, isDemoMode, demoHeaders } from "@/lib/api";
import { Btn, Card, Modal, Spinner, Stat, UserChip, input, label, useToast, type Me } from "./ui";
import { InvoiceView } from "./InvoiceView";

type Toast = ReturnType<typeof useToast>;
type Variant = { id: string; product_id: string; size: string; colour: string; barcode: string | null; mrp: number | null; retail: number | null; wholesale: number | null; minimum_stock: number; stock: number };
type Product = { id: string; slug: string; name: string; brand_id: string | null; category_id: string | null; image: string | null; active: number; sort: number; details: Record<string, unknown>; variants: Variant[] };
type Named = { id: string; name: string; slug?: string; name_si?: string; active?: number; logo?: string };

const TABS = [
  { id: "dash", label: "Dashboard", icon: LayoutDashboard, roles: ["owner", "admin", "accountant", "inventory"] },
  { id: "products", label: "Website Products", icon: Package, roles: ["owner", "admin", "inventory"] },
  { id: "catalog", label: "Categories & Brands", icon: Tags, roles: ["owner", "admin"] },
  { id: "stock", label: "Stock & GRN", icon: Boxes, roles: ["owner", "admin", "inventory"] },
  { id: "customers", label: "Customers & Credit", icon: Users, roles: ["owner", "admin", "cashier", "accountant"] },
  { id: "suppliers", label: "Suppliers & Cheques", icon: Truck, roles: ["owner", "admin", "accountant"] },
  { id: "invoices", label: "Invoices & Returns", icon: Receipt, roles: ["owner", "admin", "cashier", "accountant"] },
  { id: "expenses", label: "Expenses", icon: Wallet, roles: ["owner", "admin", "accountant"] },
  { id: "reports", label: "Reports", icon: BarChart3, roles: ["owner", "admin", "accountant"] },
  { id: "closing", label: "Daily Closing", icon: Wallet, roles: ["owner", "admin", "accountant"] },
  { id: "history", label: "Purchase History", icon: Receipt, roles: ["owner", "admin", "accountant"] },
  { id: "loyalty", label: "Loyalty Points", icon: Users, roles: ["owner", "admin"] },
  { id: "sms", label: "SMS Gateway", icon: SettingsIcon, roles: ["owner", "admin"] },
  { id: "staff", label: "Staff & Access", icon: UserCog, roles: ["owner", "admin"] },
  { id: "settings", label: "Settings & Backup", icon: SettingsIcon, roles: ["owner", "admin"] },
] as const;
type TabId = (typeof TABS)[number]["id"];
const todayLK = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
const monthStart = () => todayLK().slice(0, 8) + "01";

export function AdminApp({ me, logout }: { me: Me; logout: () => void }) {
  const demo = isDemoMode();
  const tabs = TABS.filter((t) => (t.roles as readonly string[]).includes(me.role) && (!demo || t.id !== "staff"));
  const [tab, setTab] = useState<TabId>(tabs[0]?.id || "invoices");
  const [nav, setNav] = useState(false);
  const toast = useToast();
  return (
    <div className="min-h-screen bg-[#F4F7FC]">
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-[#0A2463] px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 lg:hidden" onClick={() => setNav(!nav)} aria-label="Menu">{nav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          <span className="rounded-lg bg-white px-2 py-1"><span className="relative block h-7 w-20"><Image src="/images/paintzone-logo-full.webp" alt="Paintzone.lk" fill sizes="80px" className="object-contain" /></span></span>
          <span className="hidden font-display text-lg font-bold sm:inline">Admin</span>
        </div>
        <div className="flex items-center gap-2">
          {["owner", "admin", "cashier"].includes(me.role) && <Link href={demo ? "/pos?demo=1" : "/pos"} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FFC20E] px-4 text-sm font-bold text-[#0A2463]"><ShoppingCart className="h-4 w-4" /> POS</Link>}
          <UserChip me={me} logout={logout} />
        </div>
      </header>
      {demo && <div role="status" className="flex flex-wrap items-center justify-between gap-2 bg-amber-100 px-4 py-3 text-sm font-bold text-amber-900"><span>DEMO MODE — Sample business data only. Real business records are separate.</span><a href="/admin" className="rounded-lg bg-amber-900 px-3 py-2 text-white">Exit demo / Live data</a></div>}
      <div className="flex">
        <aside className={`${nav ? "block" : "hidden"} fixed inset-y-0 left-0 top-16 z-20 w-64 overflow-y-auto border-r border-slate-200 bg-white p-3 lg:sticky lg:block lg:h-[calc(100vh-64px)]`}>
          {tabs.map((t) => (
            <button key={t.id} type="button" onClick={() => { setTab(t.id); setNav(false); }} className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${tab === t.id ? "bg-[#0A2463] text-white" : "text-slate-700 hover:bg-slate-100"}`}>
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
          <a href="/" target="_blank" className="mt-4 block rounded-xl bg-[#FFC20E]/20 px-3 py-2.5 text-sm font-semibold text-[#0A2463]">View website ↗</a>
        </aside>
        <main className="min-w-0 flex-1 p-3 sm:p-5">
          {tab === "dash" && <Dashboard toast={toast} />}
          {tab === "products" && <Products toast={toast} me={me} />}
          {tab === "catalog" && <CatalogAdmin toast={toast} />}
          {tab === "stock" && <Stock toast={toast} />}
          {tab === "customers" && <Customers toast={toast} me={me} />}
          {tab === "suppliers" && <Suppliers toast={toast} />}
          {tab === "invoices" && <Invoices toast={toast} />}
          {tab === "expenses" && <Expenses toast={toast} />}
          {tab === "reports" && <Reports toast={toast} />}
          {tab === "closing" && <ClosingTab toast={toast} />}
          {tab === "history" && <HistoryTab toast={toast} />}
          {tab === "loyalty" && <LoyaltyTab toast={toast} />}
          {tab === "sms" && <SmsTab toast={toast} />}
          {tab === "staff" && <Staff toast={toast} me={me} />}
          {tab === "settings" && <SettingsTab toast={toast} me={me} />}
        </main>
      </div>
      {toast.node}
    </div>
  );
}

/* ---------- helpers ---------- */
function useLoad<T>(path: string | null, toast: Toast) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const reload = useCallback(async () => {
    if (!path) return;
    setLoading(true);
    try { setData(await api<T>(path)); } catch (e) { toast.err(e); } finally { setLoading(false); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);
  useEffect(() => { reload(); }, [reload]);
  return { data, loading, reload };
}
const Table = ({ head, children, empty }: { head: string[]; children: React.ReactNode; empty?: boolean }) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200">
    <table className="w-full text-sm">
      <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500"><tr>{head.map((h) => <th key={h} className="whitespace-nowrap px-3 py-2.5 font-semibold">{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-slate-100">{children}</tbody>
    </table>
    {empty && <p className="p-6 text-center text-sm text-slate-500">Nothing here yet.</p>}
  </div>
);
const F = ({ l, children }: { l: string; children: React.ReactNode }) => <div><span className={label}>{l}</span>{children}</div>;
const DateRange = ({ from, to, set }: { from: string; to: string; set: (f: string, t: string) => void }) => (
  <div className="flex flex-wrap items-center gap-2">
    <input type="date" aria-label="From" value={from} onChange={(e) => set(e.target.value, to)} className={input + " w-40"} />
    <span className="text-slate-400">→</span>
    <input type="date" aria-label="To" value={to} onChange={(e) => set(from, e.target.value)} className={input + " w-40"} />
    <Btn variant="ghost" onClick={() => set(todayLK(), todayLK())}>Today</Btn>
    <Btn variant="ghost" onClick={() => set(monthStart(), todayLK())}>This month</Btn>
  </div>
);

/* ---------- Dashboard ---------- */
type Report = { sales: number; invoices: number; net_sales: number; cost: number; gross_profit: number; expenses: number; net_profit: number; margin_pct: number; returns: number; credit: number; collections: number; stock_value: number; low_stock: number; receivable: number; payable: number; methods: { method: string; amount: number }[]; top: { name: string; size: string; qty: number; revenue: number; profit: number }[] };
function Dashboard({ toast }: { toast: Toast }) {
  const day = useLoad<Report>(`/admin/report?from=${todayLK()}&to=${todayLK()}`, toast);
  const month = useLoad<Report>(`/admin/report?from=${monthStart()}&to=${todayLK()}`, toast);
  const d = day.data, m = month.data;
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold text-[#0A2463]">Good day! Here&apos;s your business today</h1>
      {!d ? <div className="flex justify-center py-10"><Spinner /></div> : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="Today's sales" value={lkr(d.net_sales)} hint={`${d.invoices} bills`} />
            <Stat label="Today's gross profit" value={lkr(d.gross_profit)} tone="green" />
            <Stat label="Credit given today" value={lkr(d.credit)} tone="gold" />
            <Stat label="Low-stock items" value={String(d.low_stock)} tone="red" />
          </div>
          {m && (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <Stat label="Month sales" value={lkr(m.net_sales)} tone="blue" />
              <Stat label="Month net profit" value={lkr(m.net_profit)} tone={m.net_profit >= 0 ? "green" : "red"} hint={`Margin ${m.margin_pct}%`} />
              <Stat label="Customers owe us" value={lkr(m.receivable)} tone="gold" />
              <Stat label="We owe suppliers" value={lkr(m.payable)} tone="red" hint={`Stock value ${lkr(m.stock_value)}`} />
            </div>
          )}
          <Card title="Top products this month">
            <Table head={["Product", "Qty", "Sales", "Profit"]} empty={!m?.top.length}>
              {m?.top.map((t, i) => <tr key={i}><td className="px-3 py-2">{t.name} {t.size}</td><td className="px-3 py-2">{t.qty}</td><td className="px-3 py-2">{lkr(t.revenue)}</td><td className="px-3 py-2 text-emerald-700">{lkr(t.profit)}</td></tr>)}
            </Table>
          </Card>
        </>
      )}
    </div>
  );
}

/* ---------- Products (website) ---------- */
function Products({ toast, me }: { toast: Toast; me: Me }) {
  const { data, loading, reload } = useLoad<{ items: Product[] }>("/admin/products", toast);
  const cats = useLoad<{ items: Named[] }>("/admin/categories", toast);
  const brands = useLoad<{ items: Named[] }>("/admin/brands", toast);
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState<Product | "new" | null>(null);
  const canEdit = ["owner", "admin"].includes(me.role);
  const list = (data?.items || []).filter((p) => (p.name + " " + (p.brand_id || "") + " " + (p.category_id || "")).toLowerCase().includes(q.toLowerCase()));
  return (
    <Card title="Website products" action={canEdit && <Btn onClick={() => setEdit("new")}><Plus className="h-4 w-4" /> Add product</Btn>}>
      <p className="-mt-2 mb-3 text-xs text-slate-500">Everything here shows on the website: name, photo, description, prices, featured/offer flags. Hide a product with “Show on website” off.</p>
      <div className="relative mb-3"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" aria-label="Search products" className={input + " pl-9"} /></div>
      {loading && !data ? <div className="flex justify-center py-10"><Spinner /></div> : (
        <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200">
          {!list.length && <p className="p-5 text-center text-sm text-slate-500">No products found</p>}
          {list.map(p => {
            const stock=p.variants.reduce((a,v)=>a+v.stock,0);
            const low=p.variants.some(v=>v.minimum_stock>0&&v.stock<=v.minimum_stock);
            return <details key={p.id} className="group bg-white">
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-2 px-2 py-2 hover:bg-slate-50 sm:gap-3 sm:px-3 [&::-webkit-details-marker]:hidden">
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-50">{p.image&&<Image src={p.image} alt="" fill sizes="40px" className="object-contain"/>}</span>
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold" title={p.name}>{p.name}</span><span className="block truncate text-xs text-slate-500">{p.category_id} · {p.variants.length} sizes</span></span>
                <span className={`shrink-0 whitespace-nowrap text-xs font-bold ${low?"text-red-600":"text-slate-700"}`} title="Stock">{stock} <span className="hidden sm:inline">stock</span></span>
                <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${p.active?"bg-emerald-100 text-emerald-700":"bg-slate-100 text-slate-600"}`}>{p.active?"Live":"Hidden"}</span>
                {canEdit&&<button type="button" aria-label={"Edit "+p.name} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100" onClick={e=>{e.preventDefault();e.stopPropagation();setEdit(p);}}><Pencil className="h-4 w-4"/></button>}
                <span aria-hidden="true" className="shrink-0 text-slate-400 transition-transform group-open:rotate-180">⌄</span>
              </summary>
              <div className="border-t border-slate-100 bg-slate-50 px-3 py-3 text-xs"><p className="mb-2 font-semibold text-slate-700">{p.name} · {p.brand_id}</p><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{p.variants.map(v=><div key={v.id} className="flex items-center justify-between gap-2 rounded-lg bg-white p-2"><span>{v.size} {v.colour&&v.colour!=="white"?v.colour:""}</span><b className="whitespace-nowrap">{lkr(v.retail)}</b></div>)}{!p.variants.length&&<span className="text-red-600">No prices</span>}</div></div>
            </details>;
          })}
        </div>
      )}
      {edit && <ProductEditor product={edit === "new" ? null : edit} cats={cats.data?.items || []} brands={brands.data?.items || []} toast={toast} onClose={() => setEdit(null)} onSaved={() => { reload(); }} />}
    </Card>
  );
}

function ProductEditor({ product, cats, brands, toast, onClose, onSaved }: { product: Product | null; cats: Named[]; brands: Named[]; toast: Toast; onClose: () => void; onSaved: () => void }) {
  const d = product?.details || {};
  const [f, setF] = useState({
    name: product?.name || "", brand_id: product?.brand_id || "", category_id: product?.category_id || "", image: product?.image || "",
    shortDesc: String(d.shortDesc || d.description || ""), isFeatured: !!d.isFeatured, isNewArrival: !!d.isNewArrival, isOffer: !!d.isOffer, active: product ? !!product.active : true,
  });
  const [variants, setVariants] = useState<Variant[]>(product?.variants || []);
  const [nv, setNv] = useState({ size: "", colour: "white", mrp: "", retail: "", wholesale: "", minimum_stock: "" });
  const [busy, setBusy] = useState(false);
  const [pid, setPid] = useState(product?.id || "");

  const upload = async (file: File) => {
    if (!["image/webp", "image/png", "image/jpeg"].includes(file.type) || file.size > 5 * 1024 * 1024) return toast.err("Use a WebP/PNG/JPG under 5MB");
    setBusy(true);
    try {
      const r = await fetch(API_URL + "/admin/images", { method: "POST", headers: { ...demoHeaders(), Authorization: "Bearer " + getToken(), "Content-Type": file.type }, body: file });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Upload failed");
      const key = j.key || j.path || j.id;
      setF((x) => ({ ...x, image: key?.startsWith("http") ? key : `${API_URL}/media/${key}` }));
      toast.ok("Photo uploaded");
    } catch (e) { toast.err(e); } finally { setBusy(false); }
  };

  const save = async () => {
    if (!f.name.trim()) return toast.err("Enter a product name");
    setBusy(true);
    const details = { shortDesc: f.shortDesc, isFeatured: f.isFeatured, isNewArrival: f.isNewArrival, isOffer: f.isOffer };
    try {
      if (pid) await api(`/admin/products/${encodeURIComponent(pid)}`, "PATCH", { name: f.name, brand_id: f.brand_id || null, category_id: f.category_id || null, image: f.image || null, active: f.active, details });
      else { const r = await api<{ id: string }>("/admin/products", "POST", { name: f.name, brand_id: f.brand_id || null, category_id: f.category_id || null, image: f.image || null, active: f.active, details }); setPid(r.id); }
      toast.ok("Saved. Website updates within a minute."); onSaved();
    } catch (e) { toast.err(e); } finally { setBusy(false); }
  };
  const saveVariant = async (v: Variant) => {
    try { await api("/admin/variant", "PATCH", { id: v.id, mrp: v.mrp, retail: v.retail, wholesale: v.wholesale, minimum_stock: v.minimum_stock, barcode: v.barcode }); toast.ok(`${v.size} prices saved`); onSaved(); } catch (e) { toast.err(e); }
  };
  const addVariant = async () => {
    if (!pid) return toast.err("Save the product first");
    if (!nv.size.trim()) return toast.err("Enter a size e.g. 4L");
    try {
      const r = await api<{ id: string }>("/admin/variants", "POST", { product_id: pid, size: nv.size.trim(), colour: nv.colour, mrp: toCents(nv.mrp), retail: toCents(nv.retail), wholesale: toCents(nv.wholesale), minimum_stock: Number(nv.minimum_stock) || 0 });
      setVariants([...variants, { id: r.id, product_id: pid, size: nv.size.trim(), colour: nv.colour, barcode: null, mrp: toCents(nv.mrp), retail: toCents(nv.retail), wholesale: toCents(nv.wholesale), minimum_stock: Number(nv.minimum_stock) || 0, stock: 0 }]);
      setNv({ size: "", colour: "white", mrp: "", retail: "", wholesale: "", minimum_stock: "" }); toast.ok("Size added"); onSaved();
    } catch (e) { toast.err(e); }
  };
  const setV = (id: string, k: keyof Variant, val: string) => setVariants(variants.map((v) => (v.id === id ? { ...v, [k]: k === "minimum_stock" ? Number(val) || 0 : k === "barcode" ? val : toCents(val) } : v)));

  return (
    <Modal open onClose={onClose} title={product ? `Edit: ${product.name}` : "Add product"} wide>
      <div className="grid gap-4 md:grid-cols-[180px_1fr]">
        <div>
          <span className="relative mx-auto flex h-28 w-full max-w-[180px] items-center justify-center overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200 md:h-40">{f.image ? <Image src={f.image} alt="Product photo" fill sizes="180px" className="object-contain" /> : <span className="text-xs text-slate-500">No product photo</span>}</span>
          <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-[#0A2463] hover:bg-slate-200">
            <Upload className="h-4 w-4" /> Upload photo
            <input type="file" accept="image/webp,image/png,image/jpeg" className="sr-only" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          </label>
          <p className="mt-1 text-[10px] text-slate-500">Use real pack photos only.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <F l="Product name"><input className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></F>
          <F l="Brand"><select className={input} value={f.brand_id} onChange={(e) => setF({ ...f, brand_id: e.target.value })}><option value="">—</option>{brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></F>
          <F l="Category"><select className={input} value={f.category_id} onChange={(e) => setF({ ...f, category_id: e.target.value })}><option value="">—</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></F>
          <F l="Photo path (or upload)"><input className={input} value={f.image} onChange={(e) => setF({ ...f, image: e.target.value })} placeholder="/images/packshots/..." /></F>
          <div className="sm:col-span-2"><F l="Description (shown on website)"><textarea className={input + " min-h-[80px]"} value={f.shortDesc} onChange={(e) => setF({ ...f, shortDesc: e.target.value })} /></F></div>
          <div className="flex flex-wrap gap-4 sm:col-span-2">
            {([["active", "Show on website"], ["isFeatured", "Featured"], ["isNewArrival", "New arrival"], ["isOffer", "Special offer"]] as const).map(([k, l]) => (
              <label key={k} className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="h-5 w-5 accent-[#0A2463]" checked={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.checked })} /> {l}</label>
            ))}
          </div>
          <div className="sm:col-span-2"><Btn onClick={save} disabled={busy}>{busy && <Spinner />} {pid ? "Save product" : "Create product"}</Btn></div>
        </div>
      </div>

      <h4 className="mb-2 mt-6 font-display text-base font-bold text-[#0A2463]">Sizes & prices (Rs.)</h4>
      <p className="mb-2 text-xs text-slate-500">“Selling” is the website & POS price. MRP shows crossed out when higher. Wholesale is hidden from the public.</p>
      <Table head={["Size", "Type", "MRP", "Selling", "Wholesale", "Min stock", "Barcode", "Stock", ""]} empty={!variants.length}>
        {variants.map((v) => (
          <tr key={v.id}>
            <td className="px-2 py-1.5 font-semibold">{v.size}</td>
            <td className="px-2 py-1.5 text-xs">{v.colour || "—"}</td>
            {(["mrp", "retail", "wholesale"] as const).map((k) => <td key={k} className="px-2 py-1.5"><input aria-label={k} className={input + " w-24 !py-1.5"} defaultValue={v[k] == null ? "" : (v[k]! / 100).toString()} onChange={(e) => setV(v.id, k, e.target.value)} inputMode="decimal" /></td>)}
            <td className="px-2 py-1.5"><input aria-label="Min stock" className={input + " w-16 !py-1.5"} defaultValue={v.minimum_stock} onChange={(e) => setV(v.id, "minimum_stock", e.target.value)} inputMode="numeric" /></td>
            <td className="px-2 py-1.5"><input aria-label="Barcode" className={input + " w-36 !py-1.5 font-mono text-xs"} defaultValue={v.barcode || ""} onChange={(e) => setV(v.id, "barcode", e.target.value)} /></td>
            <td className={`px-2 py-1.5 font-bold ${v.minimum_stock && v.stock <= v.minimum_stock ? "text-red-600" : ""}`}>{v.stock}</td>
            <td className="px-2 py-1.5"><Btn variant="ghost" onClick={() => saveVariant(variants.find((x) => x.id === v.id)!)}>Save</Btn></td>
          </tr>
        ))}
      </Table>
      <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 sm:grid-cols-7">
        <input aria-label="New size" placeholder="Size e.g. 4L" className={input} value={nv.size} onChange={(e) => setNv({ ...nv, size: e.target.value })} />
        <select aria-label="Type" className={input} value={nv.colour} onChange={(e) => setNv({ ...nv, colour: e.target.value })}><option value="white">Brilliant White</option><option value="colours">Colours</option><option value="">Standard</option></select>
        <input aria-label="MRP" placeholder="MRP" inputMode="decimal" className={input} value={nv.mrp} onChange={(e) => setNv({ ...nv, mrp: e.target.value })} />
        <input aria-label="Selling" placeholder="Selling" inputMode="decimal" className={input} value={nv.retail} onChange={(e) => setNv({ ...nv, retail: e.target.value })} />
        <input aria-label="Wholesale" placeholder="Wholesale" inputMode="decimal" className={input} value={nv.wholesale} onChange={(e) => setNv({ ...nv, wholesale: e.target.value })} />
        <input aria-label="Min stock" placeholder="Min stock" inputMode="numeric" className={input} value={nv.minimum_stock} onChange={(e) => setNv({ ...nv, minimum_stock: e.target.value })} />
        <Btn onClick={addVariant}><Plus className="h-4 w-4" /> Add size</Btn>
      </div>
    </Modal>
  );
}

/* ---------- Categories & brands ---------- */
function CatalogAdmin({ toast }: { toast: Toast }) {
  const cats = useLoad<{ items: Named[] }>("/admin/categories", toast);
  const brands = useLoad<{ items: Named[] }>("/admin/brands", toast);
  const [c, setC] = useState({ name: "", name_si: "" });
  const [b, setB] = useState("");
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Categories">
        <div className="mb-3 flex gap-2"><input className={input} placeholder="New category name" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} /><input className={input} placeholder="සිංහල නම" value={c.name_si} onChange={(e) => setC({ ...c, name_si: e.target.value })} />
          <Btn onClick={async () => { try { await api("/admin/categories", "POST", c); setC({ name: "", name_si: "" }); cats.reload(); toast.ok("Category added"); } catch (e) { toast.err(e); } }}><Plus className="h-4 w-4" /></Btn></div>
        <Table head={["Name", "Sinhala", "Website"]} empty={!cats.data?.items.length}>
          {cats.data?.items.map((x) => (
            <tr key={x.id}><td className="px-3 py-2 font-semibold">{x.name}</td><td className="px-3 py-2 font-sinhala">{x.name_si}</td>
              <td className="px-3 py-2"><label className="flex items-center gap-2 text-xs"><input type="checkbox" className="h-4 w-4" defaultChecked={x.active !== 0} onChange={async (e) => { try { await api(`/admin/categories/${encodeURIComponent(x.id)}`, "PATCH", { active: e.target.checked }); toast.ok("Saved"); } catch (er) { toast.err(er); } }} /> Visible</label></td></tr>
          ))}
        </Table>
      </Card>
      <Card title="Brands">
        <div className="mb-3 flex gap-2"><input className={input} placeholder="New brand name" value={b} onChange={(e) => setB(e.target.value)} />
          <Btn onClick={async () => { try { await api("/admin/brands", "POST", { name: b }); setB(""); brands.reload(); toast.ok("Brand added"); } catch (e) { toast.err(e); } }}><Plus className="h-4 w-4" /></Btn></div>
        <Table head={["Brand"]} empty={!brands.data?.items.length}>{brands.data?.items.map((x) => <tr key={x.id}><td className="px-3 py-2 font-semibold">{x.name}</td></tr>)}</Table>
      </Card>
    </div>
  );
}

/* ---------- Stock & GRN ---------- */
type StockRow = { id: string; name: string; brand: string; size: string; colour: string; barcode: string | null; retail: number | null; minimum_stock: number; stock: number; value: number };
function Stock({ toast }: { toast: Toast }) {
  const st = useLoad<{ items: StockRow[] }>("/admin/stock", toast);
  const sup = useLoad<{ items: Named[] }>("/admin/suppliers", toast);
  const [q, setQ] = useState("");
  const [onlyLow, setOnlyLow] = useState(false);
  const [grn, setGrn] = useState(false);
  const rows = (st.data?.items || []).filter((r) => (r.name + r.size + r.colour + (r.barcode || "")).toLowerCase().includes(q.toLowerCase()) && (!onlyLow || (r.minimum_stock > 0 && r.stock <= r.minimum_stock)));
  const value = (st.data?.items || []).reduce((a, r) => a + r.value, 0);
  return (
    <Card title="Stock" action={<Btn onClick={() => setGrn(true)}><Plus className="h-4 w-4" /> New GRN (receive stock)</Btn>}>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="relative flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search item / barcode" className={input + " pl-9"} /></div>
        <label className="flex items-center gap-2 text-sm font-semibold text-red-700"><input type="checkbox" checked={onlyLow} onChange={(e) => setOnlyLow(e.target.checked)} className="h-4 w-4" /> Low stock only</label>
        <span className="rounded-full bg-[#0A2463]/5 px-3 py-1.5 text-sm font-semibold text-[#0A2463]">Stock value: {lkr(value)}</span>
      </div>
      <Table head={["Item", "Size", "Type", "Barcode", "Selling", "In stock", "Min"]} empty={!rows.length}>
        {rows.map((r) => {
          const low = r.minimum_stock > 0 && r.stock <= r.minimum_stock;
          return <tr key={r.id} className={low ? "bg-red-50" : ""}><td className="px-3 py-2 font-semibold">{r.name}</td><td className="px-3 py-2">{r.size}</td><td className="px-3 py-2 text-xs">{r.colour}</td><td className="px-3 py-2 font-mono text-xs">{r.barcode}</td><td className="px-3 py-2">{lkr(r.retail)}</td><td className={`px-3 py-2 font-bold ${low ? "text-red-600" : "text-emerald-700"}`}>{r.stock}</td><td className="px-3 py-2">{r.minimum_stock}</td></tr>;
        })}
      </Table>
      {grn && <GrnForm items={st.data?.items || []} suppliers={sup.data?.items || []} toast={toast} onClose={() => setGrn(false)} onSaved={() => { setGrn(false); st.reload(); }} onSupplier={sup.reload} />}
    </Card>
  );
}
function GrnForm({ items, suppliers, toast, onClose, onSaved, onSupplier }: { items: StockRow[]; suppliers: Named[]; toast: Toast; onClose: () => void; onSaved: () => void; onSupplier: () => void }) {
  const [supplier, setSupplier] = useState("");
  const [ref, setRef] = useState("");
  const [due, setDue] = useState("");
  const [lines, setLines] = useState<{ variant_id: string; quantity: string; unit_cost: string; batch_code: string }[]>([{ variant_id: "", quantity: "", unit_cost: "", batch_code: "" }]);
  const [newSup, setNewSup] = useState("");
  const total = lines.reduce((a, l) => a + (Number(l.quantity) || 0) * (toCents(l.unit_cost) || 0), 0);
  const save = async () => {
    try {
      await api("/admin/grn", "POST", { supplier_id: supplier, reference: ref, due_date: due || null, lines: lines.filter((l) => l.variant_id).map((l) => ({ variant_id: l.variant_id, quantity: Number(l.quantity), unit_cost: toCents(l.unit_cost), batch_code: l.batch_code || ref || "B" + Date.now() })) });
      toast.ok("Stock received and supplier bill recorded"); onSaved();
    } catch (e) { toast.err(e); }
  };
  return (
    <Modal open onClose={onClose} title="Goods Received Note (GRN)" wide>
      <div className="grid gap-3 sm:grid-cols-3">
        <F l="Supplier"><select className={input} value={supplier} onChange={(e) => setSupplier(e.target.value)}><option value="">Select…</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></F>
        <F l="Supplier invoice no."><input className={input} value={ref} onChange={(e) => setRef(e.target.value)} /></F>
        <F l="Payment due date"><input type="date" className={input} value={due} onChange={(e) => setDue(e.target.value)} /></F>
      </div>
      <div className="mt-2 flex gap-2"><input className={input} placeholder="Quick add supplier name" value={newSup} onChange={(e) => setNewSup(e.target.value)} /><Btn variant="ghost" onClick={async () => { try { const r = await api<{ id: string }>("/admin/suppliers", "POST", { name: newSup }); onSupplier(); setSupplier(r.id); setNewSup(""); toast.ok("Supplier added"); } catch (e) { toast.err(e); } }}>Add supplier</Btn></div>
      <div className="mt-4 space-y-2">
        {lines.map((l, i) => (
          <div key={i} className="grid grid-cols-2 gap-2 sm:grid-cols-[2fr_1fr_1fr_1fr_auto]">
            <select aria-label="Item" className={input + " col-span-2 sm:col-span-1"} value={l.variant_id} onChange={(e) => setLines(lines.map((x, j) => (j === i ? { ...x, variant_id: e.target.value } : x)))}><option value="">Select item…</option>{items.map((it) => <option key={it.id} value={it.id}>{it.name} — {it.size} {it.colour}</option>)}</select>
            <input aria-label="Qty" placeholder="Qty" inputMode="numeric" className={input} value={l.quantity} onChange={(e) => setLines(lines.map((x, j) => (j === i ? { ...x, quantity: e.target.value } : x)))} />
            <input aria-label="Unit cost" placeholder="Cost each (Rs.)" inputMode="decimal" className={input} value={l.unit_cost} onChange={(e) => setLines(lines.map((x, j) => (j === i ? { ...x, unit_cost: e.target.value } : x)))} />
            <input aria-label="Batch" placeholder="Batch no." className={input} value={l.batch_code} onChange={(e) => setLines(lines.map((x, j) => (j === i ? { ...x, batch_code: e.target.value } : x)))} />
            <Btn variant="ghost" onClick={() => setLines(lines.filter((_, j) => j !== i))} aria-label="Remove line"><X className="h-4 w-4" /></Btn>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <Btn variant="ghost" onClick={() => setLines([...lines, { variant_id: "", quantity: "", unit_cost: "", batch_code: "" }])}><Plus className="h-4 w-4" /> Add line</Btn>
        <span className="font-display text-xl font-bold text-[#0A2463]">Total {lkr(total)}</span>
      </div>
      <Btn className="mt-4 w-full" onClick={save} disabled={!supplier || !ref}>Save GRN & add stock</Btn>
    </Modal>
  );
}

/* ---------- Customers ---------- */
type Cust = { id: string; name: string; phone: string; address: string | null; route: string | null; credit_limit: number; credit_days: number; discount_bp: number; customer_type: string; outstanding: number; oldest_credit: string | null; email: string | null; sms_consent: number };
function Customers({ toast, me }: { toast: Toast; me: Me }) {
  const { data, reload } = useLoad<{ items: Cust[] }>("/admin/customers/list", toast);
  const [q, setQ] = useState("");
  const [route, setRoute] = useState("");
  const [edit, setEdit] = useState<Cust | "new" | null>(null);
  const [pay, setPay] = useState<Cust | null>(null);
  const routes = useMemo(() => Array.from(new Set((data?.items || []).map((c) => c.route).filter(Boolean))) as string[], [data]);
  const list = (data?.items || []).filter((c) => (c.name + c.phone).toLowerCase().includes(q.toLowerCase()) && (!route || c.route === route));
  const owed = list.reduce((a, c) => a + Math.max(0, c.outstanding), 0);
  const canEdit = ["owner", "admin"].includes(me.role);
  return (
    <Card title="Customers & credit" action={canEdit && <Btn onClick={() => setEdit("new")}><Plus className="h-4 w-4" /> Add customer</Btn>}>
      <div className="mb-3 flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name / phone" className={input + " max-w-xs"} />
        <select value={route} onChange={(e) => setRoute(e.target.value)} className={input + " w-48"} aria-label="Route"><option value="">All routes</option>{routes.map((r) => <option key={r}>{r}</option>)}</select>
        <span className="rounded-full bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-800">Total owed: {lkr(owed)}</span>
      </div>
      <Table head={["Customer", "Phone", "Route", "Type", "Limit", "Owes", "Overdue", ""]} empty={!list.length}>
        {list.map((c) => {
          const overdue = c.outstanding > 0 && c.oldest_credit && c.credit_days && (Date.now() - new Date(c.oldest_credit.replace(" ", "T") + "Z").getTime()) / 864e5 > c.credit_days;
          return (
            <tr key={c.id} className={overdue ? "bg-red-50" : ""}>
              <td className="px-3 py-2 font-semibold">{c.name}{c.discount_bp ? <span className="ml-1 rounded bg-emerald-100 px-1.5 text-[10px] text-emerald-700">{c.discount_bp / 100}% off</span> : null}</td>
              <td className="px-3 py-2">{c.phone}</td><td className="px-3 py-2">{c.route}</td><td className="px-3 py-2 capitalize">{c.customer_type}</td>
              <td className="px-3 py-2">{lkr(c.credit_limit)}</td><td className={`px-3 py-2 font-bold ${c.outstanding > 0 ? "text-red-600" : ""}`}>{lkr(c.outstanding)}</td>
              <td className="px-3 py-2">{overdue ? <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">Overdue</span> : "—"}</td>
              <td className="flex gap-1 px-3 py-2">
                {c.outstanding > 0 && <Btn variant="green" onClick={() => setPay(c)}>Receive</Btn>}
                {c.outstanding > 0 && <a className="inline-flex min-h-[42px] items-center rounded-xl bg-[#25D366] px-3 text-sm font-semibold text-white" target="_blank" rel="noopener noreferrer" href={`https://wa.me/94${c.phone.replace(/\D/g, "").slice(-9)}?text=${encodeURIComponent(`Dear ${c.name}, this is a friendly reminder from Paintzone.lk (Avon Paint & Hardware). Your outstanding balance is ${lkr(c.outstanding)}. Thank you!`)}`}>Remind</a>}
                {canEdit && <Btn variant="ghost" onClick={() => setEdit(c)} aria-label="Edit"><Pencil className="h-4 w-4" /></Btn>}
              </td>
            </tr>
          );
        })}
      </Table>
      {edit && <CustomerForm c={edit === "new" ? null : edit} toast={toast} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); reload(); }} />}
      {pay && (
        <Modal open onClose={() => setPay(null)} title={`Receive payment — ${pay.name}`}>
          <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); try { await api(`/admin/customers/${pay.id}/payments`, "POST", { amount: toCents(String(f.get("amount"))), method: f.get("method"), reference: f.get("ref") }); toast.ok("Payment recorded"); setPay(null); reload(); } catch (er) { toast.err(er); } }}>
            <p className="text-sm">Outstanding: <b className="text-red-600">{lkr(pay.outstanding)}</b></p>
            <F l="Amount (Rs.)"><input name="amount" required inputMode="decimal" className={input} defaultValue={(pay.outstanding / 100).toFixed(2)} /></F>
            <F l="Method"><select name="method" className={input}><option value="cash">Cash</option><option value="transfer">Transfer</option><option value="card">Card</option><option value="cheque">Cheque</option></select></F>
            <F l="Reference"><input name="ref" className={input} /></F>
            <Btn type="submit" variant="green" className="w-full">Save payment</Btn>
          </form>
        </Modal>
      )}
    </Card>
  );
}
function CustomerForm({ c, toast, onClose, onSaved }: { c: Cust | null; toast: Toast; onClose: () => void; onSaved: () => void }) {
  return (
    <Modal open onClose={onClose} title={c ? `Edit ${c.name}` : "Add customer"}>
      <form className="grid gap-3 sm:grid-cols-2" onSubmit={async (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        const payload = { name: f.name, phone: f.phone, address: f.address, route: f.route, customer_type: f.type, credit_limit: toCents(f.limit) || 0, credit_days: Number(f.days) || 0, discount_bp: Math.round((Number(f.disc) || 0) * 100), email: f.email, sms_consent: f.sms === "on" };
        try { if (c) await api(`/admin/customers/${c.id}`, "PATCH", payload); else { const r = await api<{ id: string }>("/admin/customers", "POST", payload); await api(`/admin/customers/${r.id}`, "PATCH", payload); } toast.ok("Customer saved"); onSaved(); } catch (er) { toast.err(er); }
      }}>
        <F l="Name"><input name="name" required className={input} defaultValue={c?.name} /></F>
        <F l="Phone"><input name="phone" required inputMode="tel" className={input} defaultValue={c?.phone} /></F>
        <F l="Address"><input name="address" className={input} defaultValue={c?.address || ""} /></F>
        <F l="Route / area"><input name="route" className={input} defaultValue={c?.route || ""} placeholder="e.g. Delgoda – Gampaha" /></F>
        <F l="Customer type"><select name="type" className={input} defaultValue={c?.customer_type || "retail"}><option value="retail">Retail</option><option value="wholesale">Wholesale</option><option value="contractor">Contractor</option><option value="painter">Painter</option><option value="special">Special customer</option></select></F>
        <F l="Special discount %"><input name="disc" inputMode="decimal" className={input} defaultValue={c ? c.discount_bp / 100 : ""} /></F>
        <F l="Credit limit (Rs.)"><input name="limit" inputMode="decimal" className={input} defaultValue={c ? c.credit_limit / 100 : ""} /></F>
        <F l="Credit period (days)"><input name="days" inputMode="numeric" className={input} defaultValue={c?.credit_days || ""} /></F>
        <F l="Email"><input name="email" type="email" className={input} defaultValue={c?.email || ""} /></F>
        <label className="flex items-center gap-2 self-end pb-2 text-sm font-semibold"><input name="sms" type="checkbox" className="h-5 w-5" defaultChecked={!!c?.sms_consent} /> Agrees to SMS</label>
        <Btn type="submit" className="sm:col-span-2">Save customer</Btn>
      </form>
    </Modal>
  );
}

/* ---------- Suppliers ---------- */
type SupInv = { id: string; supplier: string; reference: string; total: number; paid: number; due_date: string | null; created_at: string };
type Cheque = { id: string; number: string; bank: string; due_date: string; status: string; amount: number; supplier: string | null };
function Suppliers({ toast }: { toast: Toast }) {
  const inv = useLoad<{ items: SupInv[] }>("/admin/supplier-invoices", toast);
  const sup = useLoad<{ items: (Named & { outstanding: number; phone: string; credit_days: number })[] }>("/admin/suppliers", toast);
  const chq = useLoad<{ items: Cheque[] }>("/admin/cheques", toast);
  const [pay, setPay] = useState<SupInv | null>(null);
  const [method, setMethod] = useState("transfer");
  return (
    <div className="space-y-4">
      <Card title="Supplier balances">
        <Table head={["Supplier", "Phone", "Credit days", "We owe"]} empty={!sup.data?.items.length}>
          {sup.data?.items.map((s) => <tr key={s.id}><td className="px-3 py-2 font-semibold">{s.name}</td><td className="px-3 py-2">{s.phone}</td><td className="px-3 py-2">{s.credit_days}</td><td className={`px-3 py-2 font-bold ${s.outstanding > 0 ? "text-red-600" : ""}`}>{lkr(s.outstanding)}</td></tr>)}
        </Table>
      </Card>
      <Card title="Supplier invoices">
        <Table head={["Supplier", "Invoice", "Date", "Due", "Total", "Paid", "Balance", ""]} empty={!inv.data?.items.length}>
          {inv.data?.items.map((i) => {
            const bal = i.total - i.paid, overdue = bal > 0 && i.due_date && i.due_date < todayLK();
            return <tr key={i.id} className={overdue ? "bg-red-50" : ""}><td className="px-3 py-2 font-semibold">{i.supplier}</td><td className="px-3 py-2">{i.reference}</td><td className="px-3 py-2 text-xs">{i.created_at.slice(0, 10)}</td><td className="px-3 py-2 text-xs">{i.due_date}</td><td className="px-3 py-2">{lkr(i.total)}</td><td className="px-3 py-2">{lkr(i.paid)}</td><td className={`px-3 py-2 font-bold ${bal > 0 ? "text-red-600" : "text-emerald-700"}`}>{lkr(bal)}</td><td className="px-3 py-2">{bal > 0 && <Btn variant="ghost" onClick={() => setPay(i)}>Pay</Btn>}</td></tr>;
          })}
        </Table>
      </Card>
      <Card title="Cheques">
        <Table head={["No.", "Bank", "Supplier", "Amount", "Due", "Status"]} empty={!chq.data?.items.length}>
          {chq.data?.items.map((c) => (
            <tr key={c.id} className={c.status === "pending" && c.due_date <= todayLK() ? "bg-amber-50" : ""}><td className="px-3 py-2 font-mono">{c.number}</td><td className="px-3 py-2">{c.bank}</td><td className="px-3 py-2">{c.supplier}</td><td className="px-3 py-2">{lkr(c.amount)}</td><td className="px-3 py-2">{c.due_date}</td>
              <td className="px-3 py-2"><select aria-label="Cheque status" className={input + " !py-1.5"} value={c.status} onChange={async (e) => { try { await api("/admin/cheques", "PATCH", { id: c.id, status: e.target.value }); toast.ok("Cheque updated"); chq.reload(); inv.reload(); sup.reload(); } catch (er) { toast.err(er); } }}>{["pending", "released", "deposited", "cleared", "returned", "cancelled"].map((s) => <option key={s}>{s}</option>)}</select></td></tr>
          ))}
        </Table>
      </Card>
      {pay && (
        <Modal open onClose={() => setPay(null)} title={`Pay ${pay.supplier} — ${pay.reference}`}>
          <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>; try { await api("/admin/supplier-payments", "POST", { supplier_invoice_id: pay.id, amount: toCents(f.amount), method, reference: f.ref, cheque_number: f.chq, bank: f.bank, due_date: f.due }); toast.ok("Payment saved"); setPay(null); inv.reload(); sup.reload(); chq.reload(); } catch (er) { toast.err(er); } }}>
            <F l="Amount (Rs.)"><input name="amount" required inputMode="decimal" className={input} defaultValue={((pay.total - pay.paid) / 100).toFixed(2)} /></F>
            <F l="Method"><select className={input} value={method} onChange={(e) => setMethod(e.target.value)}><option value="transfer">Bank transfer</option><option value="cash">Cash</option><option value="cheque">Cheque</option></select></F>
            {method === "cheque" && <div className="grid grid-cols-3 gap-2"><input name="chq" required placeholder="Cheque no." className={input} /><input name="bank" required placeholder="Bank" className={input} /><input name="due" type="date" required className={input} /></div>}
            <F l="Reference"><input name="ref" className={input} /></F>
            <Btn type="submit" className="w-full">Save payment</Btn>
          </form>
        </Modal>
      )}
    </div>
  );
}

/* ---------- Invoices & returns ---------- */
type InvRow = { id: string; number: string; total: number; credit_amount: number; created_at: string; customer: string | null; phone: string | null; cashier: string };
function Invoices({ toast }: { toast: Toast }) {
  const [range, setRange] = useState({ from: todayLK(), to: todayLK() });
  const [q, setQ] = useState("");
  const { data } = useLoad<{ items: InvRow[] }>(`/pos/invoices?from=${range.from}&to=${range.to}&q=${encodeURIComponent(q)}`, toast);
  const [view, setView] = useState<string | null>(null);
  const [ret, setRet] = useState<string | null>(null);
  const total = (data?.items || []).reduce((a, i) => a + i.total, 0);
  return (
    <Card title="Invoices" action={<span className="rounded-full bg-[#0A2463]/5 px-3 py-1.5 text-sm font-semibold text-[#0A2463]">{data?.items.length || 0} bills · {lkr(total)}</span>}>
      <div className="mb-3 flex flex-wrap gap-2"><DateRange from={range.from} to={range.to} set={(from, to) => setRange({ from, to })} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Invoice no. / customer" className={input + " max-w-xs"} /></div>
      <Table head={["Invoice", "Date", "Customer", "Cashier", "Total", "Credit", ""]} empty={!data?.items.length}>
        {data?.items.map((i) => (
          <tr key={i.id}><td className="px-3 py-2 font-mono font-bold">{i.number}</td><td className="px-3 py-2 text-xs">{new Date(i.created_at.replace(" ", "T") + "Z").toLocaleString("en-LK", { timeZone: "Asia/Colombo" })}</td><td className="px-3 py-2">{i.customer || "Walk-in"}</td><td className="px-3 py-2">{i.cashier}</td><td className="px-3 py-2 font-bold">{lkr(i.total)}</td><td className={`px-3 py-2 ${i.credit_amount ? "font-bold text-red-600" : ""}`}>{i.credit_amount ? lkr(i.credit_amount) : "—"}</td>
            <td className="flex gap-1 px-3 py-2"><Btn variant="ghost" onClick={() => setView(i.id)}>View / Print</Btn><Btn variant="ghost" onClick={() => setRet(i.id)}>Return</Btn></td></tr>
        ))}
      </Table>
      <Modal open={!!view} onClose={() => setView(null)} title="Invoice" wide>{view && <InvoiceView id={view} />}</Modal>
      {ret && <ReturnForm id={ret} toast={toast} onClose={() => setRet(null)} />}
    </Card>
  );
}
function ReturnForm({ id, toast, onClose }: { id: string; toast: Toast; onClose: () => void }) {
  const [items, setItems] = useState<{ id: string; name: string; size: string; quantity: number; returned: number; unit_price: number }[]>([]);
  const [qty, setQty] = useState<Record<string, string>>({});
  const [method, setMethod] = useState("cash");
  useEffect(() => { api<{ items: typeof items }>("/pos/invoice/" + id).then((r) => setItems(r.items)).catch(toast.err); }, [id, toast.err]);
  return (
    <Modal open onClose={onClose} title="Return / refund items">
      <div className="space-y-2">
        {items.map((it) => (
          <div key={it.id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 text-sm">
            <span>{it.name} {it.size} <span className="text-xs text-slate-500">(sold {it.quantity}, returned {it.returned})</span></span>
            <input aria-label="Return qty" inputMode="numeric" placeholder="0" className={input + " w-20"} value={qty[it.id] || ""} onChange={(e) => setQty({ ...qty, [it.id]: e.target.value })} />
          </div>
        ))}
      </div>
      <F l="Refund method"><select className={input} value={method} onChange={(e) => setMethod(e.target.value)}><option value="cash">Cash</option><option value="card">Card</option><option value="transfer">Transfer</option><option value="credit">Reduce customer credit</option></select></F>
      <Btn className="mt-4 w-full" variant="danger" onClick={async () => {
        const lines = Object.entries(qty).filter(([, v]) => Number(v) > 0).map(([item_id, v]) => ({ item_id, quantity: Number(v) }));
        if (!lines.length) return toast.err("Enter a quantity to return");
        try { const r = await api<{ number: string; amount: number }>("/pos/return", "POST", { invoice_id: id, method, lines }); toast.ok(`${r.number}: refund ${lkr(r.amount)}. Stock updated.`); onClose(); } catch (e) { toast.err(e); }
      }}>Process return</Btn>
    </Modal>
  );
}

/* ---------- Expenses ---------- */
function Expenses({ toast }: { toast: Toast }) {
  const [range, setRange] = useState({ from: monthStart(), to: todayLK() });
  const { data, reload } = useLoad<{ items: { id: string; category: string; description: string; amount: number; expense_date: string; kind: string }[] }>(`/admin/expenses?from=${range.from}&to=${range.to}`, toast);
  const total = (data?.items || []).reduce((a, x) => a + x.amount, 0);
  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
      <Card title="Add expense">
        <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); const el = e.currentTarget; const f = Object.fromEntries(new FormData(el)) as Record<string, string>; try { await api("/admin/expenses", "POST", { kind: f.kind, category: f.category, description: f.description, amount: toCents(f.amount), expense_date: f.date }); toast.ok("Expense saved"); el.reset(); reload(); } catch (er) { toast.err(er); } }}>
          <F l="Type"><select name="kind" className={input}><option value="variable">Daily / variable</option><option value="fixed">Monthly / fixed</option></select></F>
          <F l="Category"><select name="category" className={input}>{["Rent", "Salaries", "Electricity", "Water", "Internet", "Transport", "Fuel", "Delivery", "Petty cash", "Maintenance", "Other"].map((c) => <option key={c}>{c}</option>)}</select></F>
          <F l="Description"><input name="description" required className={input} /></F>
          <F l="Amount (Rs.)"><input name="amount" required inputMode="decimal" className={input} /></F>
          <F l="Date"><input name="date" type="date" required defaultValue={todayLK()} className={input} /></F>
          <Btn type="submit" className="w-full">Save expense</Btn>
        </form>
      </Card>
      <Card title="Expenses" action={<span className="font-bold text-red-600">{lkr(total)}</span>}>
        <div className="mb-3"><DateRange from={range.from} to={range.to} set={(from, to) => setRange({ from, to })} /></div>
        <Table head={["Date", "Type", "Category", "Description", "Amount"]} empty={!data?.items.length}>
          {data?.items.map((x) => <tr key={x.id}><td className="px-3 py-2">{x.expense_date}</td><td className="px-3 py-2 capitalize">{x.kind}</td><td className="px-3 py-2">{x.category}</td><td className="px-3 py-2">{x.description}</td><td className="px-3 py-2 font-bold">{lkr(x.amount)}</td></tr>)}
        </Table>
      </Card>
    </div>
  );
}

/* ---------- Reports ---------- */
function Reports({ toast }: { toast: Toast }) {
  const [range, setRange] = useState({ from: monthStart(), to: todayLK() });
  const { data: r } = useLoad<Report>(`/admin/report?from=${range.from}&to=${range.to}`, toast);
  const csv = () => {
    if (!r) return;
    const rows = [["Metric", "LKR"], ["Gross sales", r.sales], ["Returns", r.returns], ["Net sales", r.net_sales], ["Cost of goods", r.cost], ["Gross profit", r.gross_profit], ["Expenses", r.expenses], ["Net profit", r.net_profit], ["Credit given", r.credit], ["Credit collected", r.collections], ...r.methods.map((m) => ["Paid by " + m.method, m.amount])].map(([k, v]) => `${k},${typeof v === "number" ? (v / 100).toFixed(2) : v}`);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" }));
    a.download = `paintzone-report-${range.from}-to-${range.to}.csv`; a.click();
  };
  return (
    <div className="space-y-4">
      <Card title="Profit & sales report" action={<div className="flex gap-2"><Btn variant="ghost" onClick={csv}><Download className="h-4 w-4" /> Excel (CSV)</Btn><Btn variant="ghost" onClick={() => window.print()}>Print / PDF</Btn></div>}>
        <DateRange from={range.from} to={range.to} set={(from, to) => setRange({ from, to })} />
      </Card>
      {!r ? <div className="flex justify-center py-10"><Spinner /></div> : (
        <div id="print-area" className="space-y-4">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="Net sales" value={lkr(r.net_sales)} hint={`${r.invoices} bills · returns ${lkr(r.returns)}`} />
            <Stat label="Gross profit" value={lkr(r.gross_profit)} tone="green" hint={`Margin ${r.margin_pct}%`} />
            <Stat label="Expenses" value={lkr(r.expenses)} tone="red" />
            <Stat label="Net profit" value={lkr(r.net_profit)} tone={r.net_profit >= 0 ? "green" : "red"} />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card title="Cash collection (day-end)">
              <Table head={["Method", "Amount"]}>
                {r.methods.map((m) => <tr key={m.method}><td className="px-3 py-2 capitalize">{m.method}</td><td className="px-3 py-2 font-bold">{lkr(m.amount)}</td></tr>)}
                <tr><td className="px-3 py-2">Credit collections</td><td className="px-3 py-2 font-bold">{lkr(r.collections)}</td></tr>
                <tr className="bg-amber-50"><td className="px-3 py-2">Credit given</td><td className="px-3 py-2 font-bold text-red-600">{lkr(r.credit)}</td></tr>
              </Table>
            </Card>
            <Card title="Balances (all time)">
              <Table head={["", "Amount"]}>
                <tr><td className="px-3 py-2">Customers owe (receivable)</td><td className="px-3 py-2 font-bold">{lkr(r.receivable)}</td></tr>
                <tr><td className="px-3 py-2">We owe suppliers (payable)</td><td className="px-3 py-2 font-bold">{lkr(r.payable)}</td></tr>
                <tr><td className="px-3 py-2">Stock value (at cost)</td><td className="px-3 py-2 font-bold">{lkr(r.stock_value)}</td></tr>
                <tr><td className="px-3 py-2">Cost of goods sold</td><td className="px-3 py-2 font-bold">{lkr(r.cost)}</td></tr>
              </Table>
            </Card>
          </div>
          <Card title="Best-selling products">
            <Table head={["Product", "Qty", "Sales", "Profit"]} empty={!r.top.length}>{r.top.map((t, i) => <tr key={i}><td className="px-3 py-2">{t.name} {t.size}</td><td className="px-3 py-2">{t.qty}</td><td className="px-3 py-2">{lkr(t.revenue)}</td><td className="px-3 py-2 text-emerald-700">{lkr(t.profit)}</td></tr>)}</Table>
          </Card>
        </div>
      )}
    </div>
  );
}

/* ---------- Staff ---------- */
type U = { id: string; username: string; role: string; active: number; must_change: number };
function Staff({ toast, me }: { toast: Toast; me: Me }) {
  const { data, reload } = useLoad<{ items: U[] }>("/admin/users", toast);
  const [reset, setReset] = useState<U | null>(null);
  const [pinUser,setPinUser]=useState<U|null>(null);
  const roles = me.role === "owner" ? ["owner", "admin", "cashier", "inventory", "accountant"] : ["admin", "cashier", "inventory", "accountant"];
  const patch = async (u: U, data: Record<string, unknown>, msg: string) => { try { await api("/admin/users", "PATCH", { id: u.id, ...data }); toast.ok(msg); reload(); } catch (e) { toast.err(e); } };
  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
      <Card title="Add staff member">
        <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); const el = e.currentTarget; const f = Object.fromEntries(new FormData(el)) as Record<string, string>; try { await api("/admin/users", "POST", f); toast.ok(`${f.username} added. They must set a new password at first login.`); el.reset(); reload(); } catch (er) { toast.err(er); } }}>
          <F l="Username"><input name="username" required pattern="[A-Za-z0-9._-]{3,60}" className={input} /></F>
          <F l="Temporary password (min 10)"><input name="password" type="password" minLength={10} required className={input} autoComplete="new-password" /></F>
          <F l="Role"><select name="role" className={input}>{roles.map((r) => <option key={r}>{r}</option>)}</select></F>
          <ul className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
            <li><b>cashier</b>: POS, invoices, returns, credit collection</li>
            <li><b>inventory</b>: stock, GRN, product list</li>
            <li><b>accountant</b>: reports, expenses, suppliers, cheques</li>
            <li><b>admin/owner</b>: everything incl. website & staff</li>
          </ul>
          <Btn type="submit" className="w-full">Add staff</Btn>
        </form>
      </Card>
      <Card title="Staff accounts">
        <Table head={["User", "Role", "Status", ""]} empty={!data?.items.length}>
          {data?.items.map((u) => (
            <tr key={u.id} className={u.active ? "" : "opacity-50"}>
              <td className="px-3 py-2 font-semibold">{u.username}{u.must_change ? <span className="ml-1 text-[10px] text-amber-700">(must set password)</span> : null}</td>
              <td className="px-3 py-2"><select aria-label="Role" className={input + " !py-1.5"} value={u.role} disabled={u.role === "owner" && me.role !== "owner"} onChange={(e) => patch(u, { role: e.target.value }, "Role updated")}>{Array.from(new Set([...roles, u.role])).map((r) => <option key={r}>{r}</option>)}</select></td>
              <td className="px-3 py-2">{u.active ? <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">Active</span> : <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-bold">Removed</span>}</td>
              <td className="flex flex-wrap gap-1 px-3 py-2">
                <Btn variant="ghost" onClick={() => setReset(u)}>Reset password</Btn><Btn variant="ghost" onClick={()=>setPinUser(u)}>Set PIN</Btn>
                {u.username !== me.username && (u.active ? <Btn variant="danger" onClick={() => confirm(`Remove ${u.username}? They will be signed out and blocked.`) && patch(u, { active: false }, "Staff removed")}>Remove</Btn> : <Btn variant="ghost" onClick={() => patch(u, { active: true }, "Staff re-activated")}>Re-activate</Btn>)}
              </td>
            </tr>
          ))}
        </Table>
        <p className="mt-2 text-xs text-slate-500">Removing keeps their past bills for records (accounts are deactivated, never deleted).</p>
      </Card>
      {pinUser&&<Modal open onClose={()=>setPinUser(null)} title={"Set PIN for "+pinUser.username}><form className="space-y-3" onSubmit={async e=>{e.preventDefault();const f=new FormData(e.currentTarget);try{await api("/admin/staff-pin","POST",{username:pinUser.username,pin:f.get("pin")});toast.ok("PIN saved");setPinUser(null);}catch(e){toast.err(e);}}}><input name="pin" aria-label="Four digit PIN" type="password" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} required className={input}/><Btn type="submit">Save PIN</Btn></form></Modal>}
      {reset && (
        <Modal open onClose={() => setReset(null)} title={`New password for ${reset.username}`}>
          <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); await patch(reset, { password: f.get("pw") }, "Password reset. They must change it at next login."); setReset(null); }}>
            <input name="pw" type="password" minLength={10} required className={input} placeholder="Temporary password" autoComplete="new-password" />
            <Btn type="submit" className="w-full">Set password</Btn>
          </form>
        </Modal>
      )}
    </div>
  );
}

/* ---------- Settings ---------- */
function SettingsTab({ toast, me }: { toast: Toast; me: Me }) {
  const { data, reload } = useLoad<{ items: { key: string; value: string }[] }>("/admin/settings", toast);
  const s = Object.fromEntries((data?.items || []).map((x) => [x.key, x.value]));
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {me.role === "owner" && <DemoDataCard toast={toast} />}
      <Card title="Backup">
        <p className="mb-3 text-sm text-slate-600">Download a full copy of all business data (products, stock, invoices, customers, suppliers, expenses). Keep it safely, e.g. Google Drive. Do this weekly.</p>
        <Btn onClick={async () => { try { const d = await api("/admin/backup"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: "application/json" })); a.download = `paintzone-backup-${todayLK()}.json`; a.click(); toast.ok("Backup downloaded"); } catch (e) { toast.err(e); } }}><Download className="h-4 w-4" /> Download backup</Btn>
      </Card>

    </div>
  );
}

/* Demo is isolated from all production records. Full-page navigation resets UI caches. */
function DemoDataCard({toast}:{toast:Toast}) {
  const {data,reload}=useLoad<{invoices:number;customers:number}>("/admin/demo",toast);
  const [busy,setBusy]=useState(false);
  const demo=isDemoMode();
  const run=async(clear:boolean)=>{
    if(clear && !window.confirm("Delete ALL sample demo data? Real business data will not be changed.")) return;
    setBusy(true);
    try {
      await api(clear?"/admin/demo/clear":"/admin/demo/generate","POST",clear?{confirm:"DELETE DEMO"}:{});
      toast.ok(clear?"Demo data removed":"Demo data generated");
      reload();
      if(clear && demo) window.location.assign("/admin");
    } catch(e){toast.err(e);} finally{setBusy(false);}
  };
  return <Card title="Demo Data Management" className="lg:col-span-2">
    <p className="mb-3 text-sm text-slate-600">Show a realistic sample business without changing your live data. Demo records are stored in a separate database. No real SMS or payments are sent.</p>
    <div className="mb-3 rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-900">{data ? data.invoices+" sample invoices · "+data.customers+" sample customers" : "Checking demo status..."}</div>
    <div className="flex flex-wrap gap-2">
      <Btn variant="green" disabled={busy||!data||data.invoices>0} onClick={()=>run(false)}>Generate Demo Data</Btn>
      <Btn disabled={busy||!data||data.invoices===0} onClick={()=>window.location.assign(demo?"/admin":"/admin?demo=1")}>{demo?"Exit Demo Mode":"Open Demo Dashboard"}</Btn>
      <Btn variant="danger" disabled={busy||!data||data.invoices===0} onClick={()=>run(true)}>Delete All Demo Data</Btn>
    </div>
    <p className="mt-3 text-xs text-slate-500">Owner only. Demo POS allows online sample billing; offline queue and other editing are disabled in demo mode.</p>
  </Card>;
}

function LoyaltyTab({toast}:{toast:Toast}){
 const {data,reload}=useLoad<{items:{key:string;value:string}[]}>("/admin/settings",toast);
 const s=Object.fromEntries((data?.items||[]).map(x=>[x.key,x.value]));
 const ledger=useLoad<{items:{id:string;name:string;phone:string;points:number}[]}>("/admin/loyalty/summary",toast);
 return <div className="space-y-4">      <Card title="Loyalty points">
        <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>; try { await api("/admin/settings", "PATCH", { loyalty_enabled: f.en === "on" ? "1" : "0", loyalty_rate_bp: String(Math.round(Number(f.rate) * 100)) }); toast.ok("Saved"); reload(); } catch (er) { toast.err(er); } }}>
          <label className="flex items-center gap-2 text-sm font-semibold"><input name="en" type="checkbox" className="h-5 w-5" defaultChecked={s.loyalty_enabled === "1"} key={s.loyalty_enabled} /> Give loyalty points (by phone number)</label>
          <F l="Points earned (% of paid amount, 1 point = Rs.1, expire after 1 year)"><input name="rate" inputMode="decimal" className={input} defaultValue={s.loyalty_rate_bp ? Number(s.loyalty_rate_bp) / 100 : 1} key={s.loyalty_rate_bp} /></F>
          <Btn type="submit">Save</Btn>
        </form>
      </Card>
<Card title="Customer point balances"><div className="divide-y">{ledger.data?.items.map(x=><div key={x.id} className="flex justify-between gap-3 py-3 text-sm"><span>{x.name} · {x.phone}</span><b>{x.points} pts</b></div>)}</div></Card></div>;
}
function SmsTab({toast}:{toast:Toast}){
 const {data,reload}=useLoad<{configured:boolean;enabled:boolean}>("/admin/sms/status",toast);
 return <Card title="SMS Gateway — Text.lk"><p className="mb-3 text-sm">Worker API token: {data?.configured?"Configured":"Not configured"}. Sending: {data?.enabled?"Enabled":"Disabled"}.</p><p className="mb-3 text-sm text-slate-500">Keep credentials in Worker secrets. This panel does not send messages or schedule reminders.</p><Btn onClick={reload}>Refresh status</Btn></Card>;
}
function ClosingTab({toast}:{toast:Toast}){
 const [date,setDate]=useState(todayLK());
 const {data}=useLoad<{sales:number;net_sales:number;invoices:number;discount:number;returns:number;credit:number;collections:number;expenses:number;gross_profit:number;net_profit:number;methods:{method:string;amount:number}[]}>("/admin/report?from="+date+"&to="+date,toast);
 return <Card title="Daily Business Closing"><input aria-label="Closing date" type="date" className={input} value={date} onChange={e=>setDate(e.target.value)}/>{data&&<div className="mt-4 grid gap-3 sm:grid-cols-2">{[["Invoices",String(data.invoices)],["Net sales",lkr(data.net_sales)],["Discounts",lkr(data.discount)],["Returns",lkr(data.returns)],["Credit sales",lkr(data.credit)],["Credit collections",lkr(data.collections)],["Expenses",lkr(data.expenses)],["Gross profit",lkr(data.gross_profit)],["Net profit",lkr(data.net_profit)],...data.methods.map(m=>[m.method+" payments",lkr(m.amount)])].map(([k,v])=><div key={k} className="rounded-xl border p-3"><p className="text-xs text-slate-500">{k}</p><b>{v}</b></div>)}</div>}<p className="mt-3 text-xs text-slate-500">Daily report only; payment totals may include pending cheques.</p></Card>;
}
function HistoryTab({toast}:{toast:Toast}){
 const customers=useLoad<{items:Cust[]}>("/admin/customers/list",toast);
 const [cid,setCid]=useState("");
 const history=useLoad<{items:{id:string;number:string;created_at:string;total:number;credit_amount:number}[]}>("/admin/purchase-history?customer="+encodeURIComponent(cid),toast);
 return <Card title="Customer Purchase History"><select aria-label="Customer" className={input} value={cid} onChange={e=>setCid(e.target.value)}><option value="">Select customer</option>{customers.data?.items.map(x=><option key={x.id} value={x.id}>{x.name} · {x.phone}</option>)}</select><div className="mt-3 divide-y">{history.data?.items.map(x=><div key={x.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span>{x.number} · {x.created_at.slice(0,10)}</span><b>{lkr(x.total)}</b><span>Credit: {lkr(x.credit_amount)}</span></div>)}</div></Card>;
}
