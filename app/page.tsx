import type { Metadata } from "next";
import Link from "next/link";
import { toolCategories } from "./tools/catalog";

export const metadata: Metadata = {
  title: { absolute: "Travel Shock｜免費旅遊工具" },
  description: "比較東京地鐵票券、國旅與出國預算，以及海外刷卡和現金成本。",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16">
      <header className="rounded-3xl border border-sky-900 bg-gradient-to-br from-sky-950 via-slate-900 to-slate-950 p-6 sm:p-12">
        <p className="mb-3 font-bold text-sky-300">Travel Shock</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">旅遊工具</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-slate-300 sm:text-lg">
          出發前先算好交通票券、行程預算與海外支付成本。
        </p>
        <nav aria-label="工具分類" className="mt-6 flex flex-wrap gap-2">
          {toolCategories.map(category => (
            <a key={category.id} href={`#${category.id}`} className="inline-flex min-h-11 items-center rounded-full border border-slate-600 px-4 text-sm font-medium text-sky-100 hover:bg-slate-800">
              {category.name}
            </a>
          ))}
        </nav>
      </header>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {toolCategories.map(category => (
          <section key={category.id} id={category.id} className="scroll-mt-4 rounded-2xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-sm font-semibold text-sky-300">{category.name}</h2>
            <ul className="mt-2 space-y-3">
              {category.tools.map(tool => (
                <li key={tool.href}>
                  <h3 className="text-xl font-bold"><Link href={tool.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-sky-300 hover:underline">{tool.name}</Link></h3>
                  <p className="leading-relaxed text-slate-300">{tool.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
