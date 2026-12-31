import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-screen bg-white text-slate-900 md:grid-cols-[53%_47%]">
      <aside className="bg-[#3565d8] p-8 text-white md:p-12">
        <div className="inline-flex items-center gap-2 rounded-lg bg-white py-1 pl-2 pr-4 font-serif text-slate-900">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#2f6fd0] text-white">GM.</span>
          GiGMandu.
        </div>
        <h2 className="mt-12 max-w-sm text-4xl font-bold md:mt-28">Good work is closer than you think.</h2>
        <p className="mt-4 text-sm">Real jobs from real neighbors, one simple place</p>
      </aside>
      <section className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">{children}</div>
      </section>
    </main>
  );
}