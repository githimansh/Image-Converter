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
      <section className="container-page max-w-4xl pb-14 sm:pb-20">
        <div className="grid gap-7 md:grid-cols-2 md:gap-8">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">How to use {tool.name}</h2>
            <ol className="mt-3 list-inside list-decimal space-y-2 text-xs leading-6 text-slate-600 sm:mt-4 sm:space-y-3 sm:text-sm">
              <li>Select a supported file from your device.</li>
              <li>Adjust the available settings for your task.</li>
              <li>Choose Process file and wait for the result.</li>
              <li>Download the processed file to your device.</li>
            </ol>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">About this tool</h2>
            <p className="mt-3 text-xs leading-6 text-slate-600 sm:mt-4 sm:text-sm sm:leading-7">{tool.metaDescription} The tool runs in a modern browser and may be limited by available device memory and file complexity. Keep an original copy of important documents before processing.</p>
            <h3 className="mt-4 text-sm font-bold text-slate-900 sm:mt-5 sm:text-base">Frequently asked question</h3>
            <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm sm:leading-7">Are my files uploaded? Implemented browser-side operations process selected files locally on your device rather than sending them to a SmartFileTools processing server.</p>
          </div>
        </div>
      </section>
    </>
  );
}
