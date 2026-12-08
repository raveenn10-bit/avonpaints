"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X, Loader2, LogOut, KeyRound } from "lucide-react";
import { api, getToken, setToken } from "@/lib/api";

export type Me = { username: string; role: string };

export const input =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0A2463] focus:ring-2 focus:ring-[#FFC20E]/60";
export const label = "mb-1 block text-xs font-semibold text-slate-600";

export function Btn({ children, variant = "primary", className = "", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" | "gold" | "green" }) {
  const v = {
    primary: "bg-[#0A2463] text-white hover:bg-[#061846]",
    gold: "bg-[#FFC20E] text-[#0A2463] hover:bg-[#F5B400]",
    green: "bg-emerald-600 text-white hover:bg-emerald-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "bg-white text-[#0A2463] ring-1 ring-slate-200 hover:bg-slate-50",
  }[variant];
  return (
    <button {...p} className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${v} ${className}`}>
      {children}
    </button>
  );
}

export function Card({ title, action, children, className = "" }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="font-display text-lg font-bold text-[#0A2463]">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label: l, value, tone = "navy", hint }: { label: string; value: string; tone?: "navy" | "green" | "red" | "gold" | "blue"; hint?: string }) {
  const t = { navy: "from-[#0A2463] to-[#1236A8]", green: "from-emerald-600 to-emerald-500", red: "from-red-600 to-rose-500", gold: "from-amber-500 to-yellow-400", blue: "from-sky-600 to-cyan-500" }[tone];
  return (
    <div className={`rounded-2xl bg-gradient-to-br ${t} p-4 text-white shadow-md`}>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80">{l}</p>
      <p className="mt-1 font-display text-xl font-bold sm:text-2xl">{value}</p>
      {hint && <p className="mt-0.5 text-[11px] text-white/80">{hint}</p>}
    </div>
  );
}

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className={`max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl ${wide ? "max-w-4xl" : "max-w-xl"}`} onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
          <h3 className="font-display text-lg font-bold text-[#0A2463]">{title}</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-3 sm:p-5">{children}</div>
      </div>
    </div>
  );
}

export function useToast() {
  const [msg, setMsg] = useState<{ text: string; bad?: boolean } | null>(null);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 4000);
    return () => clearTimeout(t);
  }, [msg]);
  const node = msg ? (
    <div className={`fixed bottom-5 left-1/2 z-[120] -translate-x-1/2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-xl ${msg.bad ? "bg-red-600" : "bg-emerald-600"}`} role="status">
      {msg.text}
    </div>
  ) : null;
  return { ok: (text: string) => setMsg({ text }), err: (e: unknown) => setMsg({ text: e instanceof Error ? e.message : String(e), bad: true }), node };
}

export const Spinner = () => <Loader2 className="h-4 w-4 animate-spin" />;

/** Login + forced first password change. Renders children once signed in. */
export function AuthGate({ title, children }: { title: string; children: (me: Me, logout: () => void) => React.ReactNode }) {
  const [me, setMe] = useState<Me | null>(null);
  const [checking, setChecking] = useState(true);
  const [locked,setLocked]=useState(false);
  const [pin,setPin]=useState("");
  const [mustChange, setMustChange] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getToken()) { setChecking(false); return; }
    api<{locked:boolean}>("/auth/pin/status").then(async s=>{if(s.locked){setLocked(true);return;}setMe(await api<Me>("/me"));}).catch((e) => { if (e.status === 403) setMustChange(true); else setToken(""); }).finally(() => setChecking(false));
  }, []);

  const logout = () => { api("/auth/logout", "POST", {}).catch(() => {}); setToken(""); setMe(null); };

  if (checking) return <div className="flex min-h-[70vh] items-center justify-center text-slate-500"><Spinner /></div>;
  if (locked) return <div className="flex min-h-[80vh] items-center justify-center bg-[#F4F7FC] p-4"><div className="w-full max-w-xs space-y-4 rounded-3xl bg-white p-6 shadow-xl"><h1 className="text-center text-xl font-bold text-[#0A2463]">Quick Access PIN</h1><input aria-label="Four digit PIN" type="password" inputMode="numeric" maxLength={4} value={pin} onChange={e=>setPin(e.target.value.replace(/[^0-9]/g,""))} className={input+" text-center text-2xl tracking-widest"}/><div className="grid grid-cols-3 gap-2">{["1","2","3","4","5","6","7","8","9","C","0","⌫"].map(n=><button key={n} type="button" className="rounded-xl bg-slate-100 p-3 text-lg font-bold" onClick={()=>setPin(v=>n==="C"?"":n==="⌫"?v.slice(0,-1):(v+n).slice(0,4))}>{n}</button>)}</div>{error&&<p role="alert" className="text-sm text-red-600">{error}</p>}<Btn className="w-full" disabled={busy||pin.length!==4} onClick={async()=>{setBusy(true);setError("");try{await api("/auth/pin/unlock","POST",{pin});setMe(await api<Me>("/me"));setLocked(false);setPin("");}catch(e){setError(e instanceof Error?e.message:"Unlock failed");setPin("");}finally{setBusy(false);}}}>Unlock</Btn><Btn variant="ghost" className="w-full" onClick={()=>{logout();setLocked(false);setError("");}}>Use password instead</Btn></div></div>;
  if (me) return <>{children(me, logout)}<button type="button" className="fixed bottom-4 right-4 z-40 rounded-full bg-[#0A2463] px-4 py-3 text-sm font-bold text-white shadow-lg" onClick={async()=>{try{await api("/auth/pin/lock","POST",{});setLocked(true);setError("");}catch(e){window.alert(e instanceof Error?e.message:"Lock failed");}}}>Lock PIN</button></>;

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#F4F7FC] px-4 py-10">
      <div className="w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
        <span className="rainbow-bar block h-1.5" />
        <div className="p-7">
          <div className="relative mx-auto h-14 w-36"><Image src="/images/paintzone-logo-full.webp" alt="Paintzone.lk" fill sizes="144px" className="object-contain" /></div>
          <h1 className="mt-4 text-center font-display text-xl font-bold text-[#0A2463]">{mustChange ? "Set your new password" : title}</h1>
          {mustChange ? (
            <form
              className="mt-5 space-y-3"
              onSubmit={async (ev) => {
                ev.preventDefault();
                const f = new FormData(ev.currentTarget);
                setBusy(true); setError("");
                try {
                  await api("/auth/password", "POST", { currentPassword: f.get("current"), newPassword: f.get("next") });
                  setToken(""); setMustChange(false); setError("Password changed. Please sign in again.");
                } catch (e) { setError(e instanceof Error ? e.message : "Failed"); } finally { setBusy(false); }
              }}
            >
              <div><label className={label} htmlFor="current">Current (temporary) password</label><input id="current" name="current" type="password" required className={input} autoComplete="current-password" /></div>
              <div><label className={label} htmlFor="next">New password (min 14 characters)</label><input id="next" name="next" type="password" minLength={14} required className={input} autoComplete="new-password" /></div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Btn type="submit" className="w-full" disabled={busy}>{busy ? <Spinner /> : <KeyRound className="h-4 w-4" />} Save password</Btn>
            </form>
          ) : (
            <form
              className="mt-5 space-y-3"
              onSubmit={async (ev) => {
                ev.preventDefault();
                const f = new FormData(ev.currentTarget);
                setBusy(true); setError("");
                try {
                  const r = await api<{ token: string; username: string; role: string; mustChange: boolean }>("/auth/login", "POST", { username: f.get("username"), password: f.get("password") });
                  setToken(r.token);
                  if (r.mustChange) setMustChange(true); else setMe({ username: r.username, role: r.role });
                } catch (e) { setError(e instanceof Error ? e.message : "Login failed"); } finally { setBusy(false); }
              }}
            >
              <div><label className={label} htmlFor="username">Username</label><input id="username" name="username" required className={input} autoComplete="username" /></div>
              <div><label className={label} htmlFor="password">Password</label><input id="password" name="password" type="password" required className={input} autoComplete="current-password" /></div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Btn type="submit" className="w-full" disabled={busy}>{busy ? <Spinner /> : null} Sign in</Btn>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function UserChip({ me, logout }: { me: Me; logout: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <span className="hidden rounded-full bg-white/10 px-3 py-1 text-xs font-semibold sm:inline">{me.username} · {me.role}</span>
      <button type="button" onClick={logout} aria-label="Sign out" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><LogOut className="h-4 w-4" /></button>
    </div>
  );
}
