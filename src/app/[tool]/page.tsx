import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { tools, toolBySlug } from "@/config/tools";
import { siteConfig } from "@/config/site";
import { getToolSeoContent } from "@/config/tool-seo-content";
import { ToolPage } from "@/components/tools/ToolPage";

export function generateStaticParams() {
  return tools.map((tool) => ({ tool: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }): Promise<Metadata> {
  const { tool: slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) return {};
  const canonicalUrl = `${siteConfig.url}${tool.href}`;
  return {
    title: tool.title,
    description: tool.metaDescription,
    keywords: [tool.focusKeyword, tool.name, "free online image tools"],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: tool.title,
      description: tool.metaDescription,
      url: canonicalUrl,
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
    robots: { index: true, follow: true },
  };
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default async function ToolRoute({ params }: { params: Promise<{ tool: string }> }) {
  const { tool: slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) notFound();

  const seo = getToolSeoContent(tool);
  const canonicalUrl = `${siteConfig.url}${tool.href}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Image Tools", item: `${siteConfig.url}/image-tools` },
      { "@type": "ListItem", position: 3, name: tool.name, item: canonicalUrl },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: seo.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const relatedTools = seo.relatedSlugs
    .map((relatedSlug) => toolBySlug(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd} />
      <ToolPage tool={tool} />
      <section className="container-page max-w-4xl pb-14 sm:pb-20">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
            {tool.name}: format guide and usage tips
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">{seo.intro}</p>

          <h3 className="mt-7 text-base font-bold text-slate-900">Why use this {tool.name.toLowerCase()} tool?</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600">
            {seo.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>

          <h3 className="mt-7 text-base font-bold text-slate-900">How to use the tool</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-600">
            {seo.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>

          <h3 className="mt-7 text-base font-bold text-slate-900">Important format and quality considerations</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">{seo.considerations}</p>

          <h3 className="mt-8 text-lg font-extrabold text-slate-900">Frequently asked questions</h3>
          <div className="mt-3 divide-y divide-slate-200">
            {seo.faqs.map((faq) => (
              <section key={faq.question} className="py-4 first:pt-2 last:pb-1">
                <h4 className="text-sm font-bold text-slate-900">{faq.question}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </section>
            ))}
          </div>

          <h3 className="mt-8 text-base font-bold text-slate-900">Explore related image tools</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Continue your workflow with these related SmartFileTools utilities.
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {relatedTools.map((item) => (
              <li key={item.slug}>
                <Link className="text-sm font-semibold text-violet-700 hover:underline" href={item.href}>
                  {item.name} — {item.focusKeyword}
                </Link>
              </li>
            ))}
            <li><Link className="text-sm font-semibold text-violet-700 hover:underline" href="/image-tools">Browse all image tools</Link></li>
          </ul>
        </article>
      </section>
    </>
  );
}
