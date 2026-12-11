"use client";

import { useEffect, useState } from "react";
import { getCookieConsent, setCookieConsent, type CookieConsent } from "@/lib/cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getCookieConsent() === null);
  }, []);

  if (!visible) return null;

  const choose = (value: CookieConsent) => {
    setCookieConsent(value);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Использование файлов cookie"
      className="fixed bottom-0 inset-x-0 z-[90] p-3 sm:p-4"
    >
      <div className="max-w-4xl mx-auto bg-white rounded-card shadow-card-hover border border-gray-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <p className="text-sm text-text-primary leading-relaxed flex-1">
          Мы используем файлы cookie и сервис «Яндекс.Метрика», чтобы анализировать посещаемость и
          улучшать сайт. Нажимая «Принять», вы даёте согласие на обработку этих данных. Подробнее — в{" "}
          <a href="/privacy#cookies" className="text-primary underline">
            Политике обработки персональных данных
          </a>
          .
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            type="button"
            onClick={() => choose("declined")}
            className="px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-text-primary hover:bg-gray-50 transition-colors"
          >
            Отклонить
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
          >
            Принять
          </button>
        </div>
      </div>
    </div>
  );
}
