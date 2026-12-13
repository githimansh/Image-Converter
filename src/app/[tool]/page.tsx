import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { tools, toolBySlug } from "@/config/tools";
import { siteConfig } from "@/config/site";
import { ToolPage } from "@/components/tools/ToolPage";

export function generateStaticParams() {
  return tools.map((tool) => ({ tool: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }): Promise<Metadata> {
  const { tool: slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.metaDescription,
    keywords: [tool.focusKeyword, tool.name, "free online image tools"],
    alternates: { canonical: tool.href },
    openGraph: {
      title: tool.title,
      description: tool.metaDescription,
      url: tool.href,
      type: "website",
      siteName: siteConfig.name,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${tool.name} online tool` }],
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.metaDescription,
      images: ["/og-image.png"],
    },
  };
}

export default async function ToolRoute({ params }: { params: Promise<{ tool: string }> }) {
  const { tool: slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Image Tools", item: `${siteConfig.url}/image-tools` },
      { "@type": "ListItem", position: 3, name: tool.name, item: `${siteConfig.url}${tool.href}` },
    ],
  };

  const relatedTools = tools.filter((item) => item.slug !== tool.slug && item.category === tool.category).slice(0, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      <ToolPage tool={tool} />
      <section className="container-page max-w-4xl pb-14">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="text-lg font-extrabold text-slate-900">About the {tool.name} tool</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{tool.metaDescription} {tool.description} Select a supported file, review the available settings, process it and download the result. Processing support depends on the file format and capabilities of your browser and device.</p>
          <h3 className="mt-5 text-base font-bold text-slate-900">How to use this {tool.name.toLowerCase()} tool</h3>
          <ol className="mt-2 list-inside list-decimal space-y-2 text-sm leading-6 text-slate-600">
            <li>Choose a supported image from your device.</li>
            <li>Review the preview and adjust any available options.</li>
            <li>Start processing and wait for the result.</li>
            <li>Download the output and check that it meets your needs.</li>
          </ol>
          <h3 className="mt-5 text-base font-bold text-slate-900">Related image tools</h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {relatedTools.map((item) => <li key={item.slug}><Link className="text-sm font-semibold text-violet-700 hover:underline" href={item.href}>{item.name} – {item.focusKeyword}</Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
