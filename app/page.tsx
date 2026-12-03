import type { Metadata } from "next";
import { canonical } from "./site-seo";
import Link from "next/link";
import { operator, reading } from "./brand";
import { toolCategories } from "./tools/catalog";

export const metadata: Metadata = {
  title: { absolute: "Travel Shock｜免費旅遊工具" },
  description: "比較東京地鐵票券、國旅與出國預算，以及海外刷卡和現金成本。",
  alternates: canonical("/"),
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
      <section id="about" className="mt-8 scroll-mt-4 rounded-2xl border border-slate-700 p-5 sm:p-6">
        <h2 className="text-2xl font-bold">關於 Travel Shock</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-slate-300">
          Travel Shock 是 {operator.studio} 旗下的旅遊工具品牌，由 {operator.byline} 營運。工具提供交通票券、旅行預算與海外支付的比較，搭配「跨界旅人3Y的生活實驗室」記錄實際體驗。
        </p>
        <a href={operator.blog} className="inline-flex min-h-11 items-center text-sky-300 underline">閱讀跨界旅人3Y的部落格</a>
        <h3 className="mt-4 text-lg font-semibold">部落格推薦閱讀</h3>
        <ul className="mt-2 grid gap-3 sm:grid-cols-2">
          {reading.map(article => (
            <li key={article.href} className="rounded-xl bg-slate-900 px-4 py-3">
              <p className="text-sm text-slate-300">{article.category}</p>
              <a href={article.href} className="inline-flex min-h-11 items-center text-sky-300 underline">{article.title}</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
