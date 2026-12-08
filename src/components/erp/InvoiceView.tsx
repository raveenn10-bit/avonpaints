"use client";

import React, { useEffect, useState } from "react";
import { Printer, MessageCircle } from "lucide-react";
import { api, lkr } from "@/lib/api";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/lib/config";
import { Btn, Spinner } from "./ui";

export type InvoiceData = {
  invoice: {
    id: string; number: string | null; created_at: string; subtotal: number; discount: number; total: number; credit_amount: number;
    customer: string | null; phone: string | null; address: string | null; cashier: string; price_tier: string; points_earned: number; note: string | null;
  };
  items: { id: string; name: string; size: string; colour: string; quantity: number; unit_price: number; discount?: number; disc_label?: string | null; returned: number }[];
  payments: { method: string; amount: number; status: string; reference: string | null }[];
};

type Paper = "80mm" | "58mm" | "A4";

export function InvoiceView({ id }: { id: string }) {
  const [data, setData] = useState<InvoiceData | null>(null);
  const [err, setErr] = useState("");
  const [paper, setPaper] = useState<Paper>("80mm");
  useEffect(() => { api<InvoiceData>("/pos/invoice/" + encodeURIComponent(id)).then(setData).catch((e) => setErr(e.message)); }, [id]);
  if (err) return <p className="text-sm text-red-600">{err}</p>;
  if (!data) return <div className="flex justify-center py-10"><Spinner /></div>;
  const { invoice: inv, items, payments } = data;
  const paid = payments.reduce((a, p) => a + p.amount, 0);
  const date = new Date(inv.created_at.replace(" ", "T") + "Z").toLocaleString("en-LK", { timeZone: "Asia/Colombo" });
  const thermal = paper !== "A4";

  const waText = [
    `${STORE_CONFIG.name} — Invoice ${inv.number}`,
    date,
    ...items.map((it) => `${it.name} ${it.size}${it.colour ? " " + it.colour : ""} x${it.quantity} = ${lkr(it.unit_price * it.quantity - (it.discount || 0))}${it.discount ? ` (disc ${it.disc_label})` : ""}`),
    `Total: ${lkr(inv.total)}`,
    inv.credit_amount ? `Balance due: ${lkr(inv.credit_amount)}` : "Paid in full. Thank you!",
  ].join("\n");

  return (
    <div>
      <div className="no-print mb-4 flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-xl bg-slate-100 p-1" role="radiogroup" aria-label="Paper size">
          {(["80mm", "58mm", "A4"] as Paper[]).map((p) => (
            <button key={p} type="button" role="radio" aria-checked={paper === p} onClick={() => setPaper(p)} className={`min-h-[38px] rounded-lg px-3 text-sm font-semibold ${paper === p ? "bg-white text-[#0A2463] shadow" : "text-slate-600"}`}>{p}</button>
          ))}
        </div>
        <Btn onClick={() => window.print()}><Printer className="h-4 w-4" /> Print / Save PDF</Btn>
        {inv.phone && (
          <a href={buildWhatsAppUrl(waText).replace(/wa\.me\/\d+/, "wa.me/94" + inv.phone.replace(/\D/g, "").slice(-9))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-white">
            <MessageCircle className="h-4 w-4" /> Send to customer
          </a>
        )}
      </div>

      <div id="print-area" data-paper={paper} className={`mx-auto bg-white text-black ${thermal ? (paper === "58mm" ? "w-[58mm] text-[10px]" : "w-[80mm] text-[11px]") + " p-2 font-mono" : "max-w-[210mm] p-8 text-sm"} rounded-lg ring-1 ring-slate-200`}>
        <div className={thermal ? "text-center" : "flex items-start justify-between border-b-4 border-[#0A2463] pb-4"}>
          <div>
            <p className={thermal ? "text-[13px] font-bold" : "font-display text-2xl font-extrabold text-[#0A2463]"}>{STORE_CONFIG.name}</p>
            <p className={thermal ? "" : "text-xs text-slate-600"}>Avon Paint &amp; Hardware</p>
            <p className={thermal ? "" : "text-xs text-slate-600"}>No. 338/C, New Kandy Road, Delgoda</p>
            <p className={thermal ? "" : "text-xs text-slate-600"}>Tel: 077 958 8885</p>
          </div>
          {!thermal && (
            <div className="text-right">
              <p className="font-display text-3xl font-extrabold tracking-tight text-[#E1251B]">INVOICE</p>
              <p className="font-mono text-sm font-bold">{inv.number}</p>
              <p className="text-xs text-slate-600">{date}</p>
            </div>
          )}
        </div>
        {thermal && (
          <div className="my-2 border-y border-dashed border-black py-1">
            <p>Invoice: <b>{inv.number}</b></p>
            <p>{date}</p>
            <p>Cashier: {inv.cashier}</p>
          </div>
        )}
        {inv.customer && (
          <div className={thermal ? "mb-1" : "mt-4 rounded-xl bg-slate-50 p-3"}>
            <p className={thermal ? "" : "text-[11px] font-bold uppercase text-slate-500"}>{thermal ? "Customer: " : "Bill to"}{thermal && <b>{inv.customer}</b>}</p>
            {!thermal && <p className="font-semibold">{inv.customer}</p>}
            {inv.phone && <p>{inv.phone}</p>}
          </div>
        )}

        <table className={`w-full ${thermal ? "mt-1" : "mt-5"}`}>
          <thead>
            <tr className={thermal ? "border-b border-dashed border-black" : "bg-[#0A2463] text-white"}>
              <th className={`text-left ${thermal ? "" : "px-3 py-2"}`}>Item</th>
              <th className={`text-right ${thermal ? "" : "px-3 py-2"}`}>Qty</th>
              {!thermal && <th className="px-3 py-2 text-right">Price</th>}
              <th className={`text-right ${thermal ? "" : "px-3 py-2"}`}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className={thermal ? "" : "border-b border-slate-100"}>
                <td className={thermal ? "py-0.5" : "px-3 py-2"}>
                  {it.name} {it.size}{it.colour && it.colour !== "white" && it.colour !== "colours" ? ` · ${it.colour}` : ""}
                  {thermal && <div className="text-[9px]">{it.quantity} x {(it.unit_price / 100).toFixed(2)}</div>}
                  {!!it.discount && <div className={thermal ? "text-[9px]" : "text-xs text-emerald-700"}>Discount {it.disc_label} · Net {((it.unit_price * it.quantity - it.discount) / 100).toFixed(2)}</div>}
                  {it.returned > 0 && <span className="ml-1 text-[9px] text-red-600">({it.returned} returned)</span>}
                </td>
                <td className={`text-right align-top ${thermal ? "" : "px-3 py-2"}`}>{it.quantity}</td>
                {!thermal && <td className="px-3 py-2 text-right">{lkr(it.unit_price)}</td>}
                <td className={`text-right align-top ${thermal ? "" : "px-3 py-2"}`}>{(it.unit_price * it.quantity / 100).toFixed(2)}{!!it.discount && <div className={thermal ? "text-[9px]" : "text-xs text-emerald-700"}>-{(it.discount / 100).toFixed(2)}</div>}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={thermal ? "mt-1 border-t border-dashed border-black pt-1" : "ml-auto mt-4 w-64 space-y-1"}>
          <Row k="Gross total" v={lkr(inv.subtotal)} />
          {inv.discount > 0 && <Row k="Total discount" v={"- " + lkr(inv.discount)} />}
          <Row k="NET TOTAL" v={lkr(inv.total)} bold />
          {payments.map((p, i) => <Row key={i} k={`Paid (${p.method}${p.status === "pending" ? ", pending" : ""})`} v={lkr(p.amount)} />)}
          {inv.credit_amount > 0 && <Row k="Balance due (credit)" v={lkr(inv.credit_amount)} bold red />}
          {inv.points_earned > 0 && <Row k="Loyalty points earned" v={String(inv.points_earned)} />}
          {paid === 0 && inv.credit_amount === 0 && inv.total === 0 && <Row k="Paid" v={lkr(0)} />}
        </div>
        <p className={`${thermal ? "mt-2 border-t border-dashed border-black pt-1 text-center" : "mt-8 border-t border-slate-200 pt-3 text-center text-xs text-slate-500"}`}>
          Thank you for shopping with Paintzone.lk! Goods once sold are exchangeable within 7 days with this invoice.
        </p>
      </div>
    </div>
  );
}

function Row({ k, v, bold, red }: { k: string; v: string; bold?: boolean; red?: boolean }) {
  return (
    <div className={`flex justify-between gap-2 ${bold ? "font-bold" : ""} ${red ? "text-red-600" : ""}`}>
      <span>{k}</span>
      <span>{v}</span>
    </div>
  );
}
