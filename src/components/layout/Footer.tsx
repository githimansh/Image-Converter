
import Link from "next/link";
import { FileStack, ShieldCheck, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        
        {/* Brand */}
        <div>
          <div className="mb-4 flex items-center gap-3 text-white">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600">
              <FileStack />
            </span>
            <b className="text-xl">SmartFileTools</b>
          </div>

          <p className="max-w-sm text-sm leading-7 text-slate-400">
            Easy-to-use image tools for everyday needs. Convert, resize,
            compress and edit your images without complicated software.
          </p>

          <div className="mt-5 flex items-center gap-2 text-xs text-emerald-300">
            <ShieldCheck size={16} />
            Your images stay on your device with supported tools
          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-4 font-bold text-white">Explore</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#tools" className="hover:text-white">
                All Image Tools
              </Link>
            </li>
            <li>
              <Link href="/premium" className="hover:text-white">
                Premium
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-4 font-bold text-white">Company</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="mb-4 font-bold text-white">Get in Touch</h3>
          <p className="mb-4 text-sm leading-6 text-slate-400">
            Have a question or found something that is not working?
            We did be happy to hear from you.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white"
          >
            <Mail size={16} />
            Contact Us
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-5">
        <div className="container-page flex flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} SmartFileTools. All rights reserved.
            <span className="mx-1">|</span>
            Built by Himanshu Kumar
          </span>

          <span>Simple tools. Less hassle.</span>
        </div>
      </div>
    </footer>
  );
}
