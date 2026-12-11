"use client";

import { company } from "@/data/company";
import { sendMetrikaGoal, sendContactGoal } from "./Analytics";

const phoneIcon = (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const messengers = [
  { id: "whatsapp", label: "WhatsApp", href: company.social.whatsapp, className: "bg-green-600 hover:bg-green-700" },
  { id: "telegram", label: "Telegram", href: company.social.telegram, className: "bg-blue-600 hover:bg-blue-700" },
  { id: "max", label: "MAX", href: company.social.max, className: "bg-sky-700 hover:bg-sky-800" },
] as const;

export default function ContactOptions({
  serviceId,
  source,
}: {
  serviceId?: string;
  source: "header" | "contacts";
}) {
  const track = (channel: string) => () => {
    sendContactGoal(channel);
    sendMetrikaGoal(serviceId, source);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-text-secondary text-sm mb-3">Позвоните нам — {company.hours}</p>
        <div className="space-y-3">
          {[
            { label: company.phone, raw: company.phoneRaw },
            { label: company.phone2, raw: company.phone2Raw },
          ].map((p) => (
            <a
              key={p.raw}
              href={`tel:${p.raw}`}
              onClick={track("call")}
              className="w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {phoneIcon}
              {p.label}
            </a>
          ))}
        </div>
      </div>

      <div>
        <p className="text-text-secondary text-sm mb-3">Или напишите в мессенджер</p>
        <div className="grid grid-cols-3 gap-3">
          {messengers.map((m) => (
            <a
              key={m.id}
              href={m.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={track(m.id)}
              className={`${m.className} text-white py-3 rounded-xl font-semibold text-sm text-center transition-colors`}
            >
              {m.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
