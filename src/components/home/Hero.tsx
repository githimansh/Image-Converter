
import Link from "next/link";
import {
  ArrowRight,
  FileImage,
  ShieldCheck,
  Zap,
  UserRoundCheck,
  MonitorSmartphone,
  UploadCloud,
  Crop,
  Maximize2,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f8f7ff]">
      <div className="absolute inset-0 opacity-40 soft-grid" />

      <div className="container-page relative grid min-h-[390px] items-center gap-8 py-10 sm:py-12 lg:grid-cols-[1.08fr_.92fr] xl:gap-12 xl:py-14">

        {/* Hero Content */}
        <div className="hero-content">

          <h1 className="max-w-2xl text-[34px] font-black leading-[1.12] tracking-tight text-slate-950 sm:text-[40px] lg:text-[42px] xl:text-[48px]">
            All-in-One Image Tools
            <span className="mt-2 block bg-gradient-to-r from-violet-700 to-blue-600 bg-clip-text text-transparent">
              Convert, Compress & Edit
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base">
            Convert, compress, resize, crop and edit JPG, PNG, WebP and other
            images with simple browser-based tools.
          </p>

          {/* 3D Buttons */}
          <div className="mt-6 flex flex-wrap gap-4">

            <Link
              href="#tools"
              className="hero-button-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold text-white transition-all duration-200 sm:text-base"
            >
              Explore All Tools
              <ArrowRight size={19} />
            </Link>

            <Link
              href="#how-it-works"
              className="hero-button-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold transition-all duration-200 sm:text-base"
            >
              How It Works
            </Link>

          </div>

          {/* Trust Indicators */}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-600 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <Zap size={18} className="text-amber-500" />
              Your files stay yours — Edit privately, <br /> Right in your browser.
            </span>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="hero-visual relative mx-auto w-full max-w-[440px]">
          <div className="absolute inset-8 rounded-[40px] bg-gradient-to-br from-violet-200 to-blue-100 blur-2xl" />

          <div className="relative rounded-[30px] border border-white bg-white/90 p-5 shadow-[0_25px_60px_rgba(68,46,130,.18)] backdrop-blur">

            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex gap-1.5">
                <i className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <i className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <i className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs font-semibold text-slate-400">
                smartfiletools.com
              </span>
              <span className="w-8" />
            </div>

            <div className="p-5 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-violet-50 text-violet-700">
                <UploadCloud size={32} />
              </div>

              <h2 className="mt-4 text-xl font-extrabold text-slate-900">
                Drop files here
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Choose a tool and get started
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <Crop className="mx-auto text-blue-600" />
                  <span className="mt-2 block text-xs font-bold text-slate-600">
                    Crop
                  </span>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <FileImage className="mx-auto text-orange-500" />
                  <span className="mt-2 block text-xs font-bold text-slate-600">
                    Convert
                  </span>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <Maximize2 className="mx-auto text-emerald-600" />
                  <span className="mt-2 block text-xs font-bold text-slate-600">
                    Resize
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-violet-50 px-4 py-3 text-left">
                <div>
                  <p className="text-sm font-bold text-violet-900">
                    Your files stay on device
                  </p>
                  <p className="mt-1 text-xs text-violet-700">
                    For supported browser tools
                  </p>
                </div>
                <ShieldCheck className="text-violet-700" size={22} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export function FeatureStrip() {
  const items = [
    {
      Icon: Zap,
      title: "Super Fast",
      desc: "Process supported files in seconds.",
    },
    {
      Icon: ShieldCheck,
      title: "Privacy Focused",
      desc: "Files stay on your device for local tools.",
    },
    {
      Icon: UserRoundCheck,
      title: "No Registration",
      desc: "Start using core tools without an account.",
    },
    {
      Icon: MonitorSmartphone,
      title: "Works Everywhere",
      desc: "Responsive on mobile, tablet and desktop.",
    },
  ];

  return (
    <section className="border-y border-slate-100 bg-white">
      <div className="container-page grid grid-cols-2 gap-x-4 gap-y-4 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:py-7">
        {items.map(({ Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-700">
              <Icon size={20} />
            </span>

            <div>
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                {title}
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
