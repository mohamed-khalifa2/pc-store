import type { ReactNode } from "react";

type AccountCardProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AccountCard({ title, description, children }: AccountCardProps) {
  return (
    <section className="border-surface-800 bg-surface-900/60 rounded-card space-y-6 border p-6 sm:p-8">
      <div className="space-y-2">
        <h2 className="text-xl font-black tracking-tight text-white">{title}</h2>
        <p className="text-surface-400 text-sm leading-relaxed">{description}</p>
      </div>
      {children}
    </section>
  );
}
