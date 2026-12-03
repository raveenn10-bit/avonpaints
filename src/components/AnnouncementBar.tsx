import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/lib/config";

export function AnnouncementBar() {
  return (
    <div className="bg-[#0E252C] text-[#FAF8F4] text-xs border-b border-white/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <p className="font-sinhala tracking-wide text-[#D8C09D] truncate">
          {STORE_CONFIG.taglineSinhala}
        </p>
        <div className="flex items-center gap-4 shrink-0">
          <a
            href={`tel:${STORE_CONFIG.primaryPhoneTel}`}
            className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#D8C09D] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#D8C09D]" />
            <span>{STORE_CONFIG.primaryPhone}</span>
          </a>
          <a
            href={buildWhatsAppUrl("Hello Avon Paint & Hardware, I have an inquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#D8C09D] hover:underline"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
