import React from "react";
import { MapPin, Phone, Mail, Clock, Navigation, MessageCircle } from "lucide-react";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/lib/config";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-2">Contact &amp; Visit Our Store</h1>
      <p className="text-sm text-[#0F172A]/70 mb-8">
        Reach us by phone, WhatsApp, email, or visit us on New Kandy Road, Delgoda.
      </p>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-[24px] bg-white p-8 border border-[#0A2463]/10 space-y-5">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-[#0A2463] mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase text-[#C4160F]">Address</p>
              <p className="text-sm font-medium">{STORE_CONFIG.address}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="h-5 w-5 text-[#0A2463] mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase text-[#C4160F]">Phone</p>
              <p className="text-sm font-medium">
                {STORE_CONFIG.primaryPhone} / {STORE_CONFIG.secondaryPhone}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-[#0A2463] mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase text-[#C4160F]">Email</p>
              <p className="text-sm font-medium">{STORE_CONFIG.email}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-[#0A2463] mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase text-[#C4160F]">Store Hours</p>
              <p className="text-sm text-[#0F172A]/75">{STORE_CONFIG.verifiedHoursNote}</p>
            </div>
          </div>
          <div className="pt-3 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl("Hello Paintzone.lk, I have a question.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A2463] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#FFC20E]" />
              <span>WhatsApp</span>
            </a>
            <a
              href={STORE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#0A2463]/20 px-5 py-2.5 text-sm font-semibold text-[#0A2463]"
            >
              <Navigation className="h-4 w-4" />
              <span>Directions</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 overflow-hidden rounded-[24px] border border-[#0A2463]/10 min-h-[380px]">
          <iframe
            title="Paintzone.lk Map"
            src={STORE_CONFIG.googleMapsEmbedUrl}
            className="h-full w-full min-h-[380px] border-0"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
