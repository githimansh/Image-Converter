import Link from "next/link";
import { ChevronRight, ShieldCheck, Zap, FileCheck2 } from "lucide-react";
import type { ToolDefinition } from "@/config/tools";
import { ToolWorkspace } from "@/components/upload/ToolWorkspace";

export function ToolPage({ tool }: { tool: ToolDefinition }) {
  const Icon = tool.icon;
  const categoryHref = "/image-tools";

  return (
    <>
      <section className="bg-white py-8 sm:bg-[#f8f7ff] sm:py-10">
        <div className="container-page">
          <div className="mb-5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 sm:mb-6 sm:text-xs">
            <Link href="/" className="hover:text-violet-700">Home</Link>
            <ChevronRight size={12} />
            <Link href={categoryHref} className="hover:text-violet-700">{tool.category} Tools</Link>
            <ChevronRight size={12} />
            <span className="font-semibold text-slate-700">{tool.name}</span>
          </div>
          <div className="mx-auto max-w-3xl text-center">
            <span className={`mx-auto grid h-12 w-12 place-items-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl ${tool.color}`}><Icon size={24} /></span>
            <h1 className="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:mt-5 sm:text-3xl md:text-4xl">{tool.name} Online</h1>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-3 sm:text-base sm:leading-7">{tool.description} Simple controls, clear results and browser-based processing for supported file types.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[11px] font-semibold text-slate-500 sm:mt-5 sm:text-xs">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-600" /> Browser processing</span>
              <span className="inline-flex items-center gap-1.5"><Zap size={14} className="text-amber-500" /> No registration</span>
              <span className="inline-flex items-center gap-1.5"><FileCheck2 size={14} className="text-blue-600" /> {tool.formats}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="container-page -mt-1 max-w-4xl pb-10 sm:-mt-3 sm:pb-12">
        <ToolWorkspace slug={tool.slug} formats={tool.formats} status={tool.status} />
      </section>
    </>
  );
}
