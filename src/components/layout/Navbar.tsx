"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, Sparkles, Image as ImageIcon } from "lucide-react";

const menus = [
  { label:"Converter", items:["jpg-to-png","webp-to-png","webp-to-jpg","png-to-jpg","heic-to-jpg","png-to-svg","gif-converter","image-to-pdf"] },
  { label:"Compress", items:["compress-image"] },
  { label:"Resize", items:["resize-image","crop-image"] },
  { label:"Remove Background", items:["remove-background","white-background","custom-background"] },
];
const pretty=(slug:string)=>slug.split("-").map(s=>s[0].toUpperCase()+s.slice(1)).join(" ");

export function Navbar(){
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState<string|null>(null);
  return <header className="sticky top-0 z-50 border-b border-slate-700 bg-[#1c1d24] text-white shadow-sm">
    <div className="container-page flex h-[62px] items-center justify-between gap-3">
      <Link href="/" className="flex shrink-0 items-center gap-2" onClick={()=>setOpen(false)}>
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-blue-300"><ImageIcon size={21}/></span>
        <span className="text-base font-bold tracking-tight">SmartFileTools</span>
      </Link>
      <nav className="hidden items-center gap-4 2xl:gap-7 xl:flex">
        {menus.map(menu=><div key={menu.label} className="relative py-5" onMouseEnter={()=>setActive(menu.label)} onMouseLeave={()=>setActive(null)}>
          <button type="button" onClick={()=>setActive(active===menu.label?null:menu.label)} className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-100 hover:text-blue-300">{menu.label}<ChevronDown size={14}/></button>
          {active===menu.label&&<div className="absolute left-0 top-full z-50 min-w-[230px] rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-xl">
            {menu.items.map(slug=><Link key={slug} href={`/${slug}`} onClick={()=>setActive(null)} className="block rounded-lg px-3 py-2.5 text-xs font-medium hover:bg-violet-50 hover:text-violet-700">{pretty(slug)}</Link>)}
          </div>}
        </div>)}
        <Link href="/premium" className="text-[13px] font-semibold text-slate-100 hover:text-blue-300">Pricing</Link>
      </nav>
      <Link href="/premium" className="hidden items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-xs font-bold text-white hover:bg-violet-500 xl:inline-flex"><Sparkles size={14}/> Premium</Link>
      <button className="rounded-lg p-2 text-white hover:bg-white/10 xl:hidden" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
    </div>
    {open&&<nav className="max-h-[calc(100vh-62px)] overflow-y-auto border-t border-slate-700 bg-[#242630] px-4 py-3 xl:hidden">
      {menus.map(menu=><div key={menu.label} className="border-b border-white/10 py-2">
        <button onClick={()=>setActive(active===menu.label?null:menu.label)} className="flex w-full items-center justify-between px-2 py-2 text-left text-sm font-bold">{menu.label}<ChevronDown size={15}/></button>
        {active===menu.label&&<div className="grid grid-cols-2 gap-1 pb-2">{menu.items.map(slug=><Link key={slug} href={`/${slug}`} onClick={()=>setOpen(false)} className="rounded-md px-2 py-2 text-xs text-slate-300 hover:bg-white/10">{pretty(slug)}</Link>)}</div>}
      </div>)}
      <Link href="/premium" onClick={()=>setOpen(false)} className="mt-3 block rounded-lg bg-violet-600 px-4 py-3 text-center text-sm font-bold">Pricing / Premium</Link>
    </nav>}
  </header>;
}
