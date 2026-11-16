import Link from "next/link";
import { tools } from "@/config/tools";
import { ToolCard } from "./ToolCard";
import { ArrowRight } from "lucide-react";

export function PopularTools(){
  const popular=tools.filter(t=>["jpg-to-png","compress-image","resize-image","crop-image","remove-background","image-to-pdf","rotate-image","white-background","custom-background","webp-to-png"].includes(t.slug));
  return <section id="tools" className="popular-section bg-white"><div className="container-page">
    <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><span className="text-[11px] font-bold uppercase tracking-[.16em] text-violet-700">Image tools made simple</span><h2 className="mt-2 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">Popular image tools</h2><p className="mt-1 text-xs text-slate-500">Convert, compress, resize and edit your images in one place.</p></div><Link href="/image-tools" className="inline-flex items-center gap-2 text-xs font-bold text-violet-700">Explore all tools <ArrowRight size={15}/></Link></div>
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">{popular.map(tool=><ToolCard key={tool.slug} tool={tool}/>)}</div>
  </div></section>;
}
export function CategoryBanners(){return null;}
