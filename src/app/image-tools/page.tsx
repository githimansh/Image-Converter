import type { Metadata } from "next";
import { tools } from "@/config/tools";
import { ToolCard } from "@/components/tools/ToolCard";
import { Crop, ImageDown, Layers, Minimize2, RefreshCw, Images, Maximize2 } from "lucide-react";

export const metadata:Metadata={
 title:"Online Image Tools | SmartFileTools",
 description:"Convert, compress, resize, crop, rotate and edit image backgrounds with free browser-based tools.",
 alternates:{canonical:"/image-tools"},
};
const groups=[
 {title:"Image Converter",desc:"Convert between popular image formats and create PDFs.",icon:RefreshCw,slugs:["jpg-to-png","jpg-to-webp","png-to-webp","webp-to-png","webp-to-jpg","png-to-jpg","heic-to-jpg","png-to-svg","gif-converter","image-to-pdf"]},
 {title:"Compress Image",desc:"Reduce image file size toward your chosen target.",icon:Minimize2,slugs:["compress-image"]},
 {title:"Resize & Crop",desc:"Set custom dimensions, units and crop areas.",icon:Maximize2,slugs:["resize-image","crop-image","rotate-image"]},
 {title:"Background Editor",desc:"Add white or custom backgrounds, or remove a selected color.",icon:Layers,slugs:["remove-background","white-background","custom-background"]},
];
export default function ImageToolsPage(){
 return <main className="container-page min-h-[70vh] py-8 sm:py-11">
  <div className="mb-8 max-w-2xl"><p className="text-[11px] font-bold uppercase tracking-[.16em] text-violet-700">SmartFileTools workspace</p><h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">All Image Tools</h1><p className="mt-2 text-sm leading-6 text-slate-600">Everything for your images: convert formats, target a file size, resize in px/cm/mm, crop, rotate and prepare images for PDF.</p></div>
  <div className="space-y-9">{groups.map(group=>{const Icon=group.icon;const items=group.slugs.map(slug=>tools.find(t=>t.slug===slug)).filter(Boolean);return <section key={group.title}><div className="mb-4 flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-50 text-violet-700"><Icon size={19}/></span><div><h2 className="text-base font-bold text-slate-900">{group.title}</h2><p className="text-xs text-slate-500">{group.desc}</p></div></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{items.map(tool=>tool&&<ToolCard key={tool.slug} tool={tool}/>)}</div></section>})}</div>
 </main>;
}
