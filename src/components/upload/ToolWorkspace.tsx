"use client";



import { useEffect, useMemo, useState } from "react";

import {

  UploadCloud, FileImage, X, Download, RefreshCw, LoaderCircle,

  AlertCircle, CheckCircle2, Image as ImageIcon,

} from "lucide-react";

import { formatBytes } from "@/lib/utils";



type Props = { slug: string; formats: string; status: "ready" | "limited" };

type Result = { blob: Blob; name: string; note?: string; width?: number; height?: number };



const imageSlugs = new Set([

  "jpg-to-png","jpg-to-webp","png-to-webp","webp-to-png","webp-to-jpg","png-to-jpg","heic-to-jpg",

  "png-to-svg","gif-converter","compress-image","resize-image","crop-image",

  "rotate-image","white-background","custom-background","remove-background",

]);

const acceptBySlug: Record<string,string> = {

  "jpg-to-png":"image/jpeg,.jpg,.jpeg","jpg-to-webp":"image/jpeg,.jpg,.jpeg",

  "png-to-webp":"image/png","webp-to-png":"image/webp","webp-to-jpg":"image/webp",

  "png-to-jpg":"image/png","heic-to-jpg":".heic,.heif,image/heic,image/heif",

  "png-to-svg":"image/png","gif-converter":"image/gif",

  "compress-image":"image/jpeg,image/png,image/webp","resize-image":"image/jpeg,image/png,image/webp",

  "crop-image":"image/jpeg,image/png,image/webp","rotate-image":"image/jpeg,image/png,image/webp",

  "white-background":"image/jpeg,image/png,image/webp","custom-background":"image/jpeg,image/png,image/webp",

  "remove-background":"image/jpeg,image/png,image/webp","image-to-pdf":"image/jpeg,image/png,image/webp",

};

const canvasBlob = (canvas:HTMLCanvasElement,type:string,quality=0.92) =>

  new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error("Image export failed. Try another image.")),type,quality));

const toPdfBlob = (bytes:Uint8Array) => new Blob([bytes.slice().buffer as ArrayBuffer],{type:"application/pdf"});

const hexToRgb = (hex:string) => { const s=hex.replace("#",""); return {r:parseInt(s.slice(0,2),16),g:parseInt(s.slice(2,4),16),b:parseInt(s.slice(4,6),16)}; };

const loadImage = (file:File) => new Promise<HTMLImageElement>((resolve,reject)=>{const url=URL.createObjectURL(file);const img=new Image();img.onload=()=>{URL.revokeObjectURL(url);resolve(img)};img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error("This image could not be opened by your browser. HEIC support depends on your device."))};img.src=url;});

const unitToPx = (value:number,unit:string) => unit==="cm"?value*96/2.54:unit==="mm"?value*96/25.4:unit==="in"?value*96:value;



export function ToolWorkspace({slug,formats}:Props) {

  const [files,setFiles]=useState<File[]>([]);

  const [busy,setBusy]=useState(false);

  const [progress,setProgress]=useState(0);

  const [result,setResult]=useState<Result|null>(null);

  const [error,setError]=useState("");

  const [quality,setQuality]=useState(82);

  const [targetSize,setTargetSize]=useState("300");

  const [targetUnit,setTargetUnit]=useState<"KB"|"MB">("KB");

  const [width,setWidth]=useState("1200");

  const [height,setHeight]=useState("800");

  const [dimensionUnit,setDimensionUnit]=useState("px");

  const [resizeMode,setResizeMode]=useState<"pixels"|"percent">("pixels");

  const [percentage,setPercentage]=useState("50");

  const [lockRatio,setLockRatio]=useState(true);

  const [cropX,setCropX]=useState("0");

  const [cropY,setCropY]=useState("0");

  const [cropWidth,setCropWidth]=useState("800");

  const [cropHeight,setCropHeight]=useState("600");

  const [rotation,setRotation]=useState(0);

  const [flipH,setFlipH]=useState(false);

  const [flipV,setFlipV]=useState(false);

  const [backgroundColor,setBackgroundColor]=useState("#ffffff");

  const [tolerance,setTolerance]=useState(35);

  const [dragging,setDragging]=useState(false);

  const [natural,setNatural]=useState({width:0,height:0});

  const [originalUrl,setOriginalUrl]=useState("");

  const [resultUrl,setResultUrl]=useState("");



  const accept=acceptBySlug[slug]??"image/*";

  const isImage=imageSlugs.has(slug);

  const isPdf=slug==="image-to-pdf";

  const isMulti=isPdf;

  const isReady=isImage||isPdf;

  const inputAccept=useMemo(()=>accept,[accept]);



  useEffect(()=>{

    if(!files[0]) {setOriginalUrl("");setNatural({width:0,height:0});return;}

    const url=URL.createObjectURL(files[0]);setOriginalUrl(url);

    const img=new Image();img.onload=()=>setNatural({width:img.naturalWidth,height:img.naturalHeight});img.src=url;

    return ()=>URL.revokeObjectURL(url);

  },[files]);

  useEffect(()=>{

    if(!result){setResultUrl("");return;}

    const url=URL.createObjectURL(result.blob);setResultUrl(url);

    return ()=>URL.revokeObjectURL(url);

  },[result]);



  const choose=(list:FileList|null)=>{

    if(!list)return;

    const selected=Array.from(list).filter(f=>f.type.startsWith("image/")||/\.(heic|heif)$/i.test(f.name));

    if(!selected.length){setError("Please choose a supported image file.");return;}

    setFiles(isMulti?selected:selected.slice(0,1));setResult(null);setError("");

    setCropX("0");setCropY("0");

  };

  const reset=()=>{setFiles([]);setResult(null);setError("");setProgress(0);};



  const run=async()=>{

    setError("");setResult(null);

    if(!files.length){setError("Choose an image to continue.");return;}

    setBusy(true);setProgress(8);

    try {

      if(isPdf){

        const {PDFDocument}=await import("pdf-lib");

        const pdf=await PDFDocument.create();

        for(let i=0;i<files.length;i++){

          const file=files[i];

          const img=await loadImage(file);

          const canvas=document.createElement("canvas");canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;

          const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Could not prepare image.");

          ctx.drawImage(img,0,0);

          const png=await canvasBlob(canvas,"image/png");

          const embedded=await pdf.embedPng(await png.arrayBuffer());

          const page=pdf.addPage([embedded.width,embedded.height]);

          page.drawImage(embedded,{x:0,y:0,width:embedded.width,height:embedded.height});

          setProgress(10+Math.round(((i+1)/files.length)*75));

        }

        const blob=toPdfBlob(await pdf.save());

        setResult({blob,name:"images-to-pdf.pdf",note:`${files.length} image(s) added as ${files.length} PDF page(s).`});

      } else {

        const file=files[0];

        const img=await loadImage(file);

        const sourceW=img.naturalWidth,sourceH=img.naturalHeight;

        let outW=sourceW,outH=sourceH;

        let cropLeft=0,cropTop=0;

        if(slug==="resize-image"){

          if(resizeMode==="percent"){const scale=Math.max(1,Number(percentage)||100)/100;outW=Math.round(sourceW*scale);outH=Math.round(sourceH*scale);}

          else {outW=Math.max(1,Math.round(dimensionUnit==="px"?Number(width):unitToPx(Number(width),dimensionUnit)));outH=Math.max(1,Math.round(dimensionUnit==="px"?Number(height):unitToPx(Number(height),dimensionUnit)));if(lockRatio){const ratio=Math.min(outW/sourceW,outH/sourceH);outW=Math.max(1,Math.round(sourceW*ratio));outH=Math.max(1,Math.round(sourceH*ratio));}}

        }

        if(slug==="crop-image"){

          cropLeft=Number(cropX);

          cropTop=Number(cropY);

          const requestedWidth=Number(cropWidth);

          const requestedHeight=Number(cropHeight);

          if(![cropLeft,cropTop,requestedWidth,requestedHeight].every(Number.isFinite)){

            throw new Error("Enter valid crop coordinates and dimensions.");

          }

          if(cropLeft<0||cropTop<0||requestedWidth<=0||requestedHeight<=0||cropLeft>=sourceW||cropTop>=sourceH){

            throw new Error("The crop area is outside the image or has invalid dimensions.");

          }

          outW=Math.min(Math.round(requestedWidth),sourceW-cropLeft);

          outH=Math.min(Math.round(requestedHeight),sourceH-cropTop);

        }

        const rotated=slug==="rotate-image"&&(rotation===90||rotation===270);

        const canvas=document.createElement("canvas");

        canvas.width=rotated?sourceH:outW;canvas.height=rotated?sourceW:outH;

        const ctx=canvas.getContext("2d",{willReadFrequently:slug==="remove-background"});

        if(!ctx)throw new Error("Your browser could not create an image canvas.");

        if(slug==="white-background"||slug==="custom-background"){ctx.fillStyle=slug==="white-background"?"#ffffff":backgroundColor;ctx.fillRect(0,0,canvas.width,canvas.height);}

        if(slug==="rotate-image"){

          ctx.translate(canvas.width/2,canvas.height/2);ctx.rotate(rotation*Math.PI/180);ctx.scale(flipH?-1:1,flipV?-1:1);ctx.drawImage(img,-sourceW/2,-sourceH/2);

        } else if(slug==="crop-image"){

          ctx.drawImage(img,cropLeft,cropTop,outW,outH,0,0,outW,outH);

        } else if(slug==="resize-image") ctx.drawImage(img,0,0,outW,outH);

        else ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        if (slug === "remove-background") {
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const { data, width: pixelWidth, height: pixelHeight } = imageData;
          const target = hexToRgb(backgroundColor);
          const total = pixelWidth * pixelHeight;
          const visited = new Uint8Array(total);
          const queue = new Uint32Array(total);
          let head = 0;
          let tail = 0;
          const threshold = tolerance * 1.732;

          const matches = (index: number) => {
            const i = index * 4;
            const dr = data[i] - target.r;
            const dg = data[i + 1] - target.g;
            const db = data[i + 2] - target.b;
            return Math.sqrt(dr * dr + dg * dg + db * db) <= threshold;
          };

          const addPixel = (index: number) => {
            if (visited[index]) return;
            visited[index] = 1;
            if (matches(index)) queue[tail++] = index;
          };

          // Remove matching pixels connected to the image edges.
          for (let x = 0; x < pixelWidth; x++) {
            addPixel(x);
            addPixel((pixelHeight - 1) * pixelWidth + x);
          }

          for (let y = 0; y < pixelHeight; y++) {
            addPixel(y * pixelWidth);
            addPixel(y * pixelWidth + pixelWidth - 1);
          }

          while (head < tail) {
            const index = queue[head++];
            data[index * 4 + 3] = 0;

            const x = index % pixelWidth;
            const y = Math.floor(index / pixelWidth);

            if (x > 0) addPixel(index - 1);
            if (x < pixelWidth - 1) addPixel(index + 1);
            if (y > 0) addPixel(index - pixelWidth);
            if (y < pixelHeight - 1) addPixel(index + pixelWidth);
          }

          ctx.putImageData(imageData, 0, 0);
        }
        if(slug==="png-to-svg"){

          const dataUrl=await new Promise<string>((resolve,reject)=>{const r=new FileReader();r.onload=()=>typeof r.result==="string"?resolve(r.result):reject(new Error("Could not read PNG."));r.readAsDataURL(file);});

          const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${sourceW}" height="${sourceH}" viewBox="0 0 ${sourceW} ${sourceH}"><image width="${sourceW}" height="${sourceH}" href="${dataUrl}"/></svg>`;

          setResult({blob:new Blob([svg],{type:"image/svg+xml"}),name:`${file.name.replace(/\.[^.]+$/,"")}.svg`,width:sourceW,height:sourceH,note:"SVG container with embedded raster image; pixels are not traced into editable vector paths."});

        } else if(slug==="compress-image"){

          const targetBytes=Math.max(1,Number(targetSize)||300)*(targetUnit==="MB"?1024*1024:1024);

          let best:Blob|null=null, bestQuality=0.92, bestWidth=sourceW, bestHeight=sourceH;

          for(let pass=0;pass<5;pass++){

            const scale=Math.pow(0.88,pass);

            const c=document.createElement("canvas");c.width=Math.max(1,Math.round(sourceW*scale));c.height=Math.max(1,Math.round(sourceH*scale));

            const cctx=c.getContext("2d");if(!cctx)throw new Error("Could not create compression canvas.");cctx.fillStyle="#ffffff";cctx.fillRect(0,0,c.width,c.height);cctx.drawImage(img,0,0,c.width,c.height);

            let low=0.08,high=Math.max(0.2,quality/100),localBest:Blob|null=null,localQ=low;

            for(let n=0;n<9;n++){const q=(low+high)/2;const b=await canvasBlob(c,"image/jpeg",q);localBest=b;localQ=q;if(b.size>targetBytes)high=q;else low=q;}

if (!localBest) {
  throw new Error("Could not generate compressed image.");
}

if (
  !best ||
  Math.abs(localBest.size - targetBytes) <
    Math.abs(best.size - targetBytes)
) {
  best = localBest;
  bestQuality = localQ;
  bestWidth = c.width;
  bestHeight = c.height;
}

if (localBest.size <= targetBytes) {
  break;
}


          }

          if(!best)throw new Error("Could not compress this image.");

          setResult({blob:best,name:`${file.name.replace(/\.[^.]+$/,"")}-compressed.jpg`,width:bestWidth,height:bestHeight,note:`Target: ${targetUnit==="MB"?targetSize+" MB":targetSize+" KB"} · Actual: ${formatBytes(best.size)} · JPEG quality approx. ${Math.round(bestQuality*100)}%. Exact target sizes cannot always be guaranteed.`});

        } else {

          const mime=slug==="jpg-to-png"||slug==="webp-to-png"||slug==="gif-converter"||slug==="remove-background"?"image/png":

            slug==="jpg-to-webp"||slug==="png-to-webp"?"image/webp":

            slug==="webp-to-jpg"||slug==="png-to-jpg"||slug==="heic-to-jpg"||slug==="white-background"||slug==="custom-background"?"image/jpeg":

            file.type==="image/webp"?"image/webp":file.type==="image/png"?"image/png":"image/jpeg";

          const blob=await canvasBlob(canvas,mime,quality/100);

          const ext=mime==="image/png"?"png":mime==="image/webp"?"webp":"jpg";

          let note:string|undefined;

          if(slug==="remove-background")note="Removes selected-color pixels connected to the image edges. This is not AI subject segmentation and works best with plain, even backgrounds.";

          if(slug==="white-background"||slug==="custom-background")note="Adds a solid background behind transparent areas. It does not remove the existing background from an opaque photo.";

          if(slug==="gif-converter")note="Only the first GIF frame is exported; animation is not preserved.";

          if(slug==="heic-to-jpg")note="HEIC conversion depends on native browser/device decoding support.";

          if(slug==="png-to-jpg"||slug==="webp-to-jpg")note="Transparent pixels are placed on a white background for JPG output.";

          setResult({blob,name:`${file.name.replace(/\.[^.]+$/,"")}.${ext}`,width:canvas.width,height:canvas.height,note});

        }

      }

      setProgress(100);

    } catch(e) {setError(e instanceof Error?e.message:"Something went wrong while processing this image.");}

    finally {setBusy(false);}

  };



  if(!isReady)return <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">This tool is not available.</div>;



  const inputClass="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

  const labelClass="block text-xs font-semibold text-slate-600";

  return (

    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      <div className="grid lg:grid-cols-[340px_minmax(0,1fr)]">

        <aside className="border-b border-slate-200 bg-slate-50 p-4 lg:border-b-0 lg:border-r sm:p-5">

          <div className={`rounded-xl border-2 border-dashed p-5 text-center transition ${dragging?"border-violet-500 bg-violet-50":"border-slate-300 bg-white"}`}

            onDragOver={e=>{e.preventDefault();setDragging(true)}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false);choose(e.dataTransfer.files)}}>

            <input id={`file-${slug}`} type="file" accept={inputAccept} multiple={isMulti} className="hidden" onChange={e=>choose(e.target.files)}/>

            <label htmlFor={`file-${slug}`} className="flex cursor-pointer flex-col items-center">

              <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet-700"><UploadCloud size={23}/></span>

              <span className="mt-3 text-sm font-bold text-slate-900">Add images</span>

              <span className="mt-1 text-[11px] text-slate-500">Drag & drop or browse files</span>

              <span className="mt-3 rounded-lg bg-violet-700 px-4 py-2 text-xs font-bold text-white">Choose image</span>

            </label>

            <p className="mt-3 text-[10px] text-slate-400">Supported: {formats} · Max recommended size 20 MB</p>

          </div>



          {files.length>0&&<div className="mt-3 space-y-2">{files.map((f,i)=><div key={`${f.name}-${i}`} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-2"><FileImage size={17} className="shrink-0 text-violet-600"/><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-700">{f.name}</p><p className="text-[10px] text-slate-400">{formatBytes(f.size)}</p></div><button onClick={()=>setFiles(v=>v.filter((_,n)=>n!==i))} aria-label="Remove file" className="p-1 text-slate-400 hover:text-rose-600"><X size={15}/></button></div>)}</div>}



          {files.length>0&&isImage&&<div className="mt-4 space-y-4">

            <div className="flex items-center justify-between"><h2 className="text-sm font-bold text-slate-900">Settings</h2><button onClick={()=>{setQuality(82);setTargetSize("300");setWidth("1200");setHeight("800");setDimensionUnit("px");setResizeMode("pixels");setPercentage("50");setLockRatio(true);setRotation(0);setFlipH(false);setFlipV(false);setBackgroundColor("#ffffff");}} className="text-[11px] font-semibold text-violet-700">Reset settings</button></div>

            {slug==="compress-image"&&<div className="space-y-3">

              <label className={labelClass}>Target file size</label>

              <div className="grid grid-cols-[1fr_90px] gap-2"><input className={inputClass} type="number" min="1" value={targetSize} onChange={e=>setTargetSize(e.target.value)}/><select className={inputClass} value={targetUnit} onChange={e=>setTargetUnit(e.target.value as "KB"|"MB")}><option>KB</option><option>MB</option></select></div>

              <label className={labelClass}>Maximum quality: {quality}%<input className="mt-2 w-full accent-violet-700" type="range" min="20" max="95" value={quality} onChange={e=>setQuality(Number(e.target.value))}/></label>

              <p className="text-[10px] leading-5 text-slate-500">Target size is approximate. Very small targets may require reducing image dimensions. Output is JPEG for predictable size control.</p>

            </div>}

            {slug==="resize-image"&&<div className="space-y-3">

              <div className="flex gap-1 rounded-lg bg-slate-200 p-1"><button onClick={()=>setResizeMode("pixels")} className={`flex-1 rounded-md py-2 text-xs font-semibold ${resizeMode==="pixels"?"bg-white text-violet-700 shadow-sm":"text-slate-600"}`}>By size</button><button onClick={()=>setResizeMode("percent")} className={`flex-1 rounded-md py-2 text-xs font-semibold ${resizeMode==="percent"?"bg-white text-violet-700 shadow-sm":"text-slate-600"}`}>Percentage</button></div>

              {resizeMode==="pixels"?<><div className="grid grid-cols-2 gap-2"><label className={labelClass}>Width<input className={inputClass} type="number" min="1" value={width} onChange={e=>setWidth(e.target.value)}/></label><label className={labelClass}>Height<input className={inputClass} type="number" min="1" value={height} onChange={e=>setHeight(e.target.value)}/></label></div><label className={labelClass}>Unit<select className={inputClass} value={dimensionUnit} onChange={e=>setDimensionUnit(e.target.value)}><option value="px">Pixels (px)</option><option value="cm">Centimetres (cm)</option><option value="mm">Millimetres (mm)</option><option value="in">Inches (in)</option></select></label><label className="flex items-center gap-2 text-xs text-slate-700"><input type="checkbox" checked={lockRatio} onChange={e=>setLockRatio(e.target.checked)} className="accent-violet-700"/> Lock aspect ratio</label></>:<label className={labelClass}>Scale percentage<input className={inputClass} type="number" min="1" max="500" value={percentage} onChange={e=>setPercentage(e.target.value)}/></label>}

              <p className="text-[10px] text-slate-500">Original: {natural.width||"—"} × {natural.height||"—"} px. Physical units use 96 DPI.</p>

            </div>}

            {slug==="crop-image"&&<div className="space-y-3"><p className="text-xs text-slate-500">Enter crop position and dimensions in pixels.</p><div className="grid grid-cols-2 gap-2">{[["X",cropX,setCropX],["Y",cropY,setCropY],["Width",cropWidth,setCropWidth],["Height",cropHeight,setCropHeight]].map(([n,v,fn])=><label key={n as string} className={labelClass}>{n as string}<input className={inputClass} type="number" min="0" value={v as string} onChange={e=>(fn as (v:string)=>void)(e.target.value)}/></label>)}</div><button onClick={()=>{setCropWidth(String(natural.width));setCropHeight(String(natural.height));setCropX("0");setCropY("0")}} className="text-[11px] font-semibold text-violet-700">Use full image dimensions</button></div>}

            {slug==="rotate-image"&&<div className="space-y-3"><label className={labelClass}>Rotation<select className={inputClass} value={rotation} onChange={e=>setRotation(Number(e.target.value))}><option value={0}>0°</option><option value={90}>90° clockwise</option><option value={180}>180°</option><option value={270}>270° clockwise</option></select></label><label className="flex items-center gap-2 text-xs text-slate-700"><input type="checkbox" checked={flipH} onChange={e=>setFlipH(e.target.checked)} className="accent-violet-700"/> Flip horizontally</label><label className="flex items-center gap-2 text-xs text-slate-700"><input type="checkbox" checked={flipV} onChange={e=>setFlipV(e.target.checked)} className="accent-violet-700"/> Flip vertically</label></div>}

            {slug === "white-background" && (
              <div className="space-y-3">
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg border border-slate-300 bg-white shadow-sm" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">White Background</p>
                      <p className="text-xs text-slate-500">Background color is fixed to white.</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-6 text-slate-500">
                  Adds a white background behind transparent areas. It does not remove the background from a normal photo.
                </p>
              </div>
            )}

            {slug === "custom-background" && (
              <div className="space-y-3">
                <label className={labelClass}>
                  Choose Background Color
                  <input
                    className="mt-2 h-12 w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                  />
                </label>
                <p className="text-xs leading-6 text-slate-500">
                  Choose any color to place behind transparent areas of your image.
                </p>
              </div>
            )}

            {slug === "remove-background" && (
              <div className="space-y-3">
                <label className={labelClass}>
                  Background Color to Remove
                  <input
                    className="mt-2 h-12 w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                  />
                </label>
                <label className={labelClass}>
                  Color Tolerance: {tolerance}
                  <input
                    className="mt-2 w-full accent-violet-700"
                    type="range"
                    min="0"
                    max="150"
                    value={tolerance}
                    onChange={(e) => setTolerance(Number(e.target.value))}
                  />
                </label>
                <p className="text-xs leading-6 text-slate-500">
                  Removes matching background-colored pixels connected to the image edges. Best for plain backgrounds.
                </p>
              </div>
            )}

          </div>}



          {error&&<div role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-xs text-rose-700"><AlertCircle className="mb-1 inline" size={15}/> {error}</div>}

          {busy&&<div className="mt-4"><div className="mb-1 flex justify-between text-[11px] text-slate-500"><span>Processing…</span><span>{progress}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-violet-600" style={{width:`${progress}%`}}/></div></div>}

          <div className="mt-4 flex gap-2"><button onClick={run} disabled={!files.length||busy} className="flex-1 rounded-lg bg-violet-700 px-4 py-3 text-sm font-bold text-white hover:bg-violet-800 disabled:opacity-50">{busy?<><LoaderCircle size={15} className="mr-1 inline animate-spin"/>Processing</>:"Apply changes"}</button><button onClick={reset} disabled={busy} className="rounded-lg border border-slate-200 px-3 text-slate-600 hover:bg-slate-100" aria-label="Reset"><RefreshCw size={16}/></button></div>

        </aside>



        <section className="min-h-[430px] bg-[#f3f4f6] p-4 sm:p-5">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><h2 className="text-sm font-bold text-slate-900">Preview workspace</h2><p className="text-[10px] text-slate-500">Compare original and processed image before downloading.</p></div>{result&&<span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700"><CheckCircle2 size={13}/> Ready to download</span>}</div>

          <div className="grid gap-3 xl:grid-cols-2">

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

              <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2"><span className="text-xs font-semibold text-slate-700">Original</span>{natural.width>0&&<span className="text-[10px] text-slate-400">{natural.width} × {natural.height}px</span>}</div>

              <div className="flex min-h-[260px] items-center justify-center bg-[linear-gradient(45deg,#e5e7eb_25%,transparent_25%),linear-gradient(-45deg,#e5e7eb_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e5e7eb_75%),linear-gradient(-45deg,transparent_75%,#e5e7eb_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] p-3">{originalUrl?<img src={originalUrl} alt="Original image preview" className="max-h-[360px] max-w-full object-contain"/>:<div className="text-center text-xs text-slate-400"><ImageIcon className="mx-auto mb-2" size={28}/>Your original preview will appear here</div>}</div>

            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

              <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2"><span className="text-xs font-semibold text-slate-700">Processed preview</span>{result?.width&&result?.height&&<span className="text-[10px] text-slate-400">{result.width} × {result.height}px</span>}</div>

              <div className="flex min-h-[260px] items-center justify-center bg-[linear-gradient(45deg,#e5e7eb_25%,transparent_25%),linear-gradient(-45deg,#e5e7eb_25%,transparent_25%),linear-gradient(45deg,transparent 75%,#e5e7eb 75%),linear-gradient(-45deg,transparent 75%,#e5e7eb 75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] p-3">{resultUrl?(isPdf?<iframe src={resultUrl} title="Generated PDF preview" className="h-[360px] w-full bg-white"/>:<img src={resultUrl} alt="Processed image preview" className="max-h-[360px] max-w-full object-contain"/>):<div className="text-center text-xs text-slate-400"><ImageIcon className="mx-auto mb-2" size={28}/>Apply changes to see the result</div>}</div>

            </div>

          </div>

          {files.length>0&&<div className="mt-3 rounded-lg border border-slate-200 bg-white p-3"><div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-xs font-semibold text-slate-800">{result?.name||files[0].name}</p><p className="mt-1 text-[10px] text-slate-500">Original {formatBytes(files[0].size)}{result?` · Output ${formatBytes(result.blob.size)}`:" · Output not generated yet"}</p>{result?.note&&<p className="mt-1 max-w-2xl text-[10px] leading-4 text-slate-500">{result.note}</p>}</div>{result&&<button onClick={()=>{const url=URL.createObjectURL(result.blob);const a=document.createElement("a");a.href=url;a.download=result.name;a.click();window.setTimeout(()=>URL.revokeObjectURL(url),1500)}} className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"><Download size={15}/> Download</button>}</div></div>}

          {isPdf&&<p className="mt-3 text-[10px] leading-5 text-slate-500">Each selected image becomes one PDF page. PNG, JPG and WebP inputs are supported; images are embedded into the PDF in your browser.</p>}

        </section>

      </div>

    </div>

  );

}
