import Link from "next/link";
import { ArrowLeft, Compass, Film, Layers, Palette, Briefcase } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] pt-28 pb-20 px-4 flex flex-col items-center justify-center text-center bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white font-sans">
      <div className="max-w-xl mx-auto p-8 rounded-3xl bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] shadow-2xl space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-mono font-bold uppercase tracking-widest">
          <Compass className="w-3.5 h-3.5" />
          <span>404 • Route Not Found</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
          Lost in the Portfolio?
        </h1>

        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          That link doesn&apos;t match an active exhibition room. Jump straight to any curated discipline below or press <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 font-mono text-xs">⌘K</kbd> to search all projects.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2">
          <Link
            href="/ux"
            className="p-3.5 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-[#00E5FF] flex items-center gap-3 transition-colors"
          >
            <Briefcase className="w-4 h-4 text-[#00E5FF] shrink-0" />
            <div>
              <span className="text-xs font-extrabold uppercase block">UI/UX Case Studies</span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">Product &amp; System Design</span>
            </div>
          </Link>
          <Link
            href="/gallery/posters"
            className="p-3.5 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-[#00E5FF] flex items-center gap-3 transition-colors"
          >
            <Film className="w-4 h-4 text-red-400 shrink-0" />
            <div>
              <span className="text-xs font-extrabold uppercase block">Movie Posters</span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">Theatrical Keyart</span>
            </div>
          </Link>
          <Link
            href="/gallery"
            className="p-3.5 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-[#00E5FF] flex items-center gap-3 transition-colors"
          >
            <Palette className="w-4 h-4 text-purple-400 shrink-0" />
            <div>
              <span className="text-xs font-extrabold uppercase block">All 13 Galleries</span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">Manipulation, Social, Brand</span>
            </div>
          </Link>
          <Link
            href="/photoshop"
            className="p-3.5 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-[#00E5FF] flex items-center gap-3 transition-colors"
          >
            <Layers className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <span className="text-xs font-extrabold uppercase block">68-Work Vault</span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">Print, Flyers &amp; Ads</span>
            </div>
          </Link>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
}
