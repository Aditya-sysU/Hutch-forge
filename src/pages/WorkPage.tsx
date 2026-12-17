import React from 'react';
import { PageRoute } from '../types';
import { PROJECTS } from '../data/projects';
import { WebsiteShowcase } from '../components/WebsiteShowcase';
import { ArrowUpRight } from 'lucide-react';

interface WorkPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  return (
    <div className="w-full relative overflow-hidden bg-[#F7F7F7] min-h-screen text-[#131515]">
      {/* Surreal Atmospheric Cobalt & Periwinkle Light Blooms */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div
          className="animate-surreal-drift absolute -top-16 left-1/2 -translate-x-1/2 w-[960px] h-[540px] rounded-full opacity-60 blur-[110px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(47, 91, 255, 0.28) 0%, rgba(128, 174, 255, 0.36) 44%, rgba(247, 247, 247, 0) 78%)',
          }}
        />
        <div
          className="animate-surreal-drift-slow absolute top-72 -left-32 w-[560px] h-[560px] rounded-full opacity-50 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle at center, rgba(156, 196, 255, 0.52) 0%, rgba(196, 181, 255, 0.26) 45%, rgba(247, 247, 247, 0) 76%)',
          }}
        />
        <div
          className="animate-surreal-drift absolute bottom-24 -right-24 w-[620px] h-[540px] rounded-full opacity-45 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle at center, rgba(47, 91, 255, 0.22) 0%, rgba(168, 198, 255, 0.32) 48%, rgba(247, 247, 247, 0) 78%)',
          }}
        />

        {/* Subtle Surreal Horizon Halo Rings */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full border border-[#2F5BFF]/[0.06]" />
        <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[820px] h-[820px] rounded-full border border-[#2F5BFF]/[0.05]" />
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 sm:pt-36 pb-28 sm:pb-36 relative z-10 space-y-14 sm:space-y-16">
        {/* Minimal Page Header */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#2F5BFF]">
            Selected work
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#131515]">
            Websites we&apos;ve built
          </h1>
        </div>

        {/* Surreal Frosted Minimal Website Showcase */}
        <WebsiteShowcase projects={PROJECTS} showAllByDefault={true} />

        {/* Start a Project Callout */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-white/85 backdrop-blur-2xl ring-1 ring-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_28px_70px_-34px_rgba(22,52,160,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#131515]">
              Ready to start your project?
            </h3>
            <p className="text-sm text-neutral-500">
              Tell us what you&apos;re building and we&apos;ll get back to you shortly.
            </p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2F5BFF] hover:bg-[#1E45E0] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0 shadow-[0_12px_28px_-8px_rgba(47,91,255,0.45)]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
