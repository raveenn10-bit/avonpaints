import { JsonLd } from "./JsonLd";
import { FAQS, faqSchema } from "@/lib/site";

/** Visible FAQ + FAQPage schema (helps search and AI answer engines). */
export function HomeFaq() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <JsonLd data={faqSchema()} />
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C4160F]">Questions</p>
      <h2 id="faq-title" className="mt-2 font-display text-3xl font-bold text-[#0A2463]">Frequently asked questions</h2>
      <div className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {FAQS.map((f) => (
          <details key={f.q} className="group p-5 open:bg-slate-50/60">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#0F172A]">
              {f.q}
              <span aria-hidden className="text-xl text-[#0A2463] transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
