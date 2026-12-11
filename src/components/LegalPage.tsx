import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <a href="/" className="text-primary hover:text-primary-hover transition-colors text-sm mb-8 inline-block">
          &larr; На главную
        </a>
        <h1 className="font-heading text-3xl font-bold text-primary mb-8">{title}</h1>
        <div className="space-y-4 text-text-primary leading-relaxed">{children}</div>
      </div>
    </main>
  );
}

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="font-heading text-xl font-bold text-text-primary pt-6 scroll-mt-24">
      {children}
    </h2>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-1">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
