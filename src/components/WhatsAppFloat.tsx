import React from "react";
import { buildWhatsAppUrl } from "@/lib/config";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl("Hello Avon Paint & Hardware, I would like to inquire about paints and hardware.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-200 hover:scale-110"
    >
      <span aria-hidden="true" className="ring-ping absolute inset-0 rounded-full bg-[#25D366]" />
      <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-[#15343D] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      <svg viewBox="0 0 32 32" className="relative h-7 w-7 fill-current" aria-hidden="true">
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.615 4.647 1.784 6.668L2.667 29.333l6.83-1.753A13.27 13.27 0 0 0 16.004 29.333C23.367 29.333 29.333 23.36 29.333 16S23.367 2.667 16.004 2.667zm7.768 18.824c-.324.913-1.894 1.744-2.616 1.854-.672.103-1.522.146-2.456-.153-.567-.182-1.294-.424-2.226-.829-3.916-1.696-6.473-5.640-6.669-5.900-.195-.261-1.592-2.120-1.592-4.043 0-1.923 1.007-2.868 1.364-3.260.358-.391.780-.489 1.040-.489.260 0 .520.002.748.013.240.012.562-.091.879.671.324.782 1.105 2.696 1.202 2.891.098.195.163.424.033.684-.130.261-.195.424-.390.652-.195.228-.411.510-.586.684-.195.195-.399.407-.171.798.228.391 1.014 1.674 2.177 2.712 1.496 1.335 2.757 1.749 3.147 1.944.390.195.618.163.846-.098.228-.261.977-1.140 1.238-1.531.260-.391.520-.326.878-.195.358.130 2.276 1.073 2.666 1.268.390.195.650.293.748.456.097.163.097.944-.228 1.857z" />
      </svg>
    </a>
  );
}
