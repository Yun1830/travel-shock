export function verifiedPreviewOffer(link: string | undefined, productId: string) {
  if (process.env.NEXT_PUBLIC_TRAVEL_SHOCK_PREVIEW !== "1" || !link) return null;

  const url = URL.parse(link);
  if (!url || url.origin !== "https://www.kkday.com" || url.username || url.password ||
      !new RegExp(`^/zh-tw/product/${productId}(?:-[a-z0-9-]+)?/?$`, "i").test(url.pathname) ||
      url.searchParams.getAll("cid").length !== 1 || url.searchParams.get("cid") !== "23850") {
    throw new Error(`Invalid KKday preview link for product ${productId}`);
  }
  return link;
}

export default function AffiliateOffer({ title, link, children }: {
  title: string;
  link: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-label={title} className="space-y-3 rounded-2xl border border-slate-700 p-4 sm:p-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-slate-300">{children}</p>
      <p className="text-sm text-slate-300">透過以下 KKday 聯盟連結完成符合條件的預訂，Travel Shock 可能獲得分潤。</p>
      <a href={link} target="_blank" rel="sponsored noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg bg-sky-300 px-4 font-semibold text-slate-950">
        在 KKday 查看{title}
      </a>
    </section>
  );
}
