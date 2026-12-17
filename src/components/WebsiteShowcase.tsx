import React, { useState } from 'react';
import { Project } from '../types';
import { ArrowUpRight, Layers, ChevronDown } from 'lucide-react';

interface WebsiteShowcaseProps {
  projects: Project[];
  showAllByDefault?: boolean;
  initialLimit?: number;
}

export function WebsiteShowcase({
  projects,
  showAllByDefault = false,
  initialLimit = 4,
}: WebsiteShowcaseProps) {
  const [expanded, setExpanded] = useState(showAllByDefault);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    expanded || showAllByDefault ? projects : projects.slice(0, initialLimit);

  const getDomain = (url?: string) => {
    if (!url) return '';
    try {
      const host = new URL(url).hostname.replace(/^www\./, '');
      return host === 'figma.com' ? 'figma.com' : host;
    } catch {
      return '';
    }
  };

  return (
    <div className="space-y-14">
      {/* Weightless frosted-glass card grid with generous negative space */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
        {visibleProjects.map((project) => (
          <a
            key={project.id}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-[28px] bg-white/85 backdrop-blur-2xl ring-1 ring-black/[0.06] p-4 sm:p-5 flex flex-col justify-between transition-[transform,box-shadow,background-color] duration-500 ease-out shadow-[0_28px_70px_-34px_rgba(22,52,160,0.22),0_4px_20px_-8px_rgba(47,91,255,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-white hover:shadow-[0_38px_86px_-26px_rgba(47,91,255,0.32),0_8px_28px_-10px_rgba(14,36,128,0.14)] hover:-translate-y-1.5"
          >
            {/* Preview Image */}
            <div className="aspect-[16/10] w-full rounded-[18px] overflow-hidden bg-[#EEF2FA] ring-1 ring-black/[0.04]">
              {!failedImages[project.id] ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                  }
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EEF3FF] to-[#E2EBFF] text-[#131515]">
                  <Layers className="w-6 h-6 text-[#2F5BFF] mb-2" />
                  <span className="text-sm font-semibold">{project.title}</span>
                </div>
              )}
            </div>

            {/* Minimal Text & Negative Space */}
            <div className="px-2 sm:px-3 pt-6 pb-2 flex items-center justify-between gap-4">
              <div className="min-w-0 space-y-1">
                <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#131515] truncate group-hover:text-[#2F5BFF] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-500 truncate">
                  {getDomain(project.liveUrl)}
                </p>
              </div>

              <span className="w-10 h-10 rounded-full bg-[#F3F6FC] group-hover:bg-[#2F5BFF] text-[#131515] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Expand Toggle */}
      {!showAllByDefault && projects.length > initialLimit && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/85 backdrop-blur-xl hover:bg-[#2F5BFF] text-[#131515] hover:text-white ring-1 ring-black/[0.08] text-sm font-semibold transition-all duration-300 shadow-[0_16px_36px_-14px_rgba(32,68,204,0.22)] cursor-pointer"
          >
            <span>
              {expanded
                ? 'Show fewer'
                : `View more websites (${projects.length - initialLimit})`}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${
                expanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      )}
    </div>
  );
}
