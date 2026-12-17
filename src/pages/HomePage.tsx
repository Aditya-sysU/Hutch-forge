import React, { useState } from 'react';
import { PageRoute } from '../types';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { PROCESS_PHASES, ENGAGEMENT_PLANS } from '../data/studioData';
import { FAQS } from '../data/faq';
import { MetallicHero } from '../components/MetallicHero';
import { StaggeredHeading, StaggeredBadge } from '../components/TextReveal';
import { WebsiteShowcase } from '../components/WebsiteShowcase';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Layers,
  Compass,
  Terminal,
  Sparkles,
  CheckCircle2,
  Plus,
  Minus,
  Check,
  ShieldCheck,
  Share2,
  Users,
  Package,
  Receipt,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([]);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const phaseIcons = [Compass, Sparkles, Terminal];
  const serviceIcons = [Compass, Terminal, Users, Package, Receipt, Share2];

  return (
    <div className="relative w-full bg-[#000000] text-[#F5F5F5] selection:bg-[#1368e6] selection:text-white">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION: 3D Ribbed Metallic Cinematic Canvas                       */}
      {/* ========================================================================= */}
      <section className="relative w-full">
        <MetallicHero onNavigate={onNavigate} />
      </section>

      {/* ========================================================================= */}
      {/* 2. SERVICES & DISCIPLINES: End-to-End Digital Craft                       */}
      {/* ========================================================================= */}
      <section className="w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#050505] border-t border-white/10">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div>
              <StaggeredBadge className="mb-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1368e6]/10 border border-[#1368e6]/20 text-[11px] font-mono text-[#93c5fd]">
                  <Layers className="w-3.5 h-3.5 text-[#1368e6]" />
                  <span>SERVICES & DISCIPLINES</span>
                </div>
              </StaggeredBadge>
              <StaggeredHeading
                text="End-to-End Digital Craft"
                as="h2"
                className="text-2xl sm:text-[28px] font-extrabold uppercase tracking-tight text-white font-sans"
              />
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="btn-pill-secondary text-xs self-start md:self-end cursor-pointer"
            >
              <span>Explore All Services</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length] || Layers;
              return (
                <div
                  key={service.id}
                  className="bento-card p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#0a0a0a] border border-white/10 hover:border-[#1368e6]/40 transition-[transform,border-color,box-shadow] duration-300 h-full shadow-lg"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#1368e6]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-white/40">
                        0{index + 1} // DISCIPLINE
                      </span>
                    </div>

                    <StaggeredHeading
                      text={service.title}
                      as="h3"
                      delay={0.1 + index * 0.05}
                      className="text-2xl font-bold text-white tracking-tight"
                    />

                    <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {service.deliverables.slice(0, 4).map((d, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-white/80 bg-white/[0.02] p-2 rounded-lg border border-white/5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1368e6] shrink-0 mt-0.5" />
                          <span className="text-[11px]">{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                    {service.toolsAndTech.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 text-[11px] font-mono bg-white/5 border border-white/10 text-white/70 rounded-md"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. WORKFLOW: The 3-Phase Workflow                                         */}
      {/* ========================================================================= */}
      <section className="w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#ECECEC] text-[#111111] border-t border-neutral-300">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          <div className="border-b border-black/10 pb-8">
            <StaggeredBadge className="mb-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 border border-black/10 text-[11px] font-mono text-neutral-800">
                <Compass className="w-3.5 h-3.5 text-[#1368e6]" />
                <span>THE 3-PHASE WORKFLOW</span>
              </div>
            </StaggeredBadge>
            <StaggeredHeading
              text="From Research to Launch"
              as="h2"
              className="text-2xl sm:text-[28px] font-extrabold uppercase tracking-tight text-[#111111] font-sans"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_PHASES.map((phase, idx) => {
              const Icon = phaseIcons[idx];
              return (
                <div
                  key={phase.number}
                  className="rounded-[28px] p-7 sm:p-8 flex flex-col justify-between space-y-6 relative group bg-white text-[#111111] border border-neutral-200/80 hover:border-neutral-300 transition-all duration-300 h-full shadow-sm hover:shadow-xl hover:-translate-y-0.5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-xl bg-black/5 border border-black/10 flex items-center justify-center text-neutral-800">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-2xl font-black text-neutral-400 group-hover:text-neutral-900 transition-colors font-mono">
                        {phase.number}
                      </span>
                    </div>

                    <StaggeredHeading
                      text={phase.title}
                      as="h3"
                      delay={0.1 + idx * 0.05}
                      className="text-2xl font-extrabold text-[#111111] tracking-tight"
                    />

                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                      {phase.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-black/10">
                      <ul className="space-y-1.5">
                        {phase.deliverables.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-neutral-700 font-medium"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0 mt-1.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <div className="w-10 h-10 rounded-full bg-black/5 group-hover:bg-neutral-900 group-hover:text-white text-neutral-800 flex items-center justify-center transition-all duration-300 shadow-sm">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SELECTED WORK: Seamless & Surreal Cobalt Mist Showcase                 */}
      {/* ========================================================================= */}
      <section className="w-full relative overflow-hidden bg-[#F7F7F7] text-[#131515]">
        {/* Top Seamless Dissolve from Section 3 (#ECECEC) into Luminous Mist */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-56 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, #ECECEC 0%, rgba(236, 236, 236, 0.72) 38%, rgba(247, 247, 247, 0) 100%)',
          }}
        />

        {/* Surreal Atmospheric Cobalt & Periwinkle Light Blooms */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          <div
            className="animate-surreal-drift absolute top-20 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full opacity-55 blur-[110px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(47, 91, 255, 0.28) 0%, rgba(128, 174, 255, 0.34) 42%, rgba(247, 247, 247, 0) 76%)',
            }}
          />
          <div
            className="animate-surreal-drift-slow absolute top-56 -left-32 w-[560px] h-[560px] rounded-full opacity-50 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle at center, rgba(156, 196, 255, 0.52) 0%, rgba(196, 181, 255, 0.25) 45%, rgba(247, 247, 247, 0) 75%)',
            }}
          />
          <div
            className="animate-surreal-drift absolute bottom-32 -right-24 w-[620px] h-[520px] rounded-full opacity-45 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle at center, rgba(47, 91, 255, 0.22) 0%, rgba(168, 198, 255, 0.32) 48%, rgba(247, 247, 247, 0) 78%)',
            }}
          />

          {/* Subtle Surreal Horizon Halo Rings */}
          <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full border border-[#2F5BFF]/[0.06]" />
          <div className="absolute top-44 left-1/2 -translate-x-1/2 w-[820px] h-[820px] rounded-full border border-[#2F5BFF]/[0.05]" />
        </div>

        <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 lg:px-10 pt-28 sm:pt-36 pb-40 sm:pb-48 relative z-10 space-y-14 sm:space-y-16">
          {/* Minimal Header floating in serene light */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#2F5BFF]">
                Selected work
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#131515]">
                Websites we&apos;ve built
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 hover:bg-[#2F5BFF] text-[#131515] hover:text-white ring-1 ring-black/[0.08] backdrop-blur-xl text-xs font-semibold transition-all duration-300 shadow-[0_10px_28px_-10px_rgba(47,91,255,0.22)] self-start md:self-end cursor-pointer"
            >
              <span>See all projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Spacious Minimal Showcase */}
          <WebsiteShowcase projects={PROJECTS} initialLimit={4} />
        </div>

        {/* Bottom Twilight Dissolve settling into Section 5 (#040404) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(247, 247, 247, 0) 0%, rgba(188, 208, 255, 0.28) 38%, rgba(16, 30, 86, 0.58) 74%, #040404 100%)',
          }}
        />
      </section>

      {/* ========================================================================= */}
      {/* 5. PRICING & COLLABORATION: Transparent Engagement                        */}
      {/* ========================================================================= */}
      <section className="w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#040404]">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          <div className="border-b border-white/10 pb-8">
            <StaggeredBadge className="mb-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1368e6]/10 border border-[#1368e6]/20 text-[11px] font-mono text-[#93c5fd]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1368e6]" />
                <span>COLLABORATION MODELS</span>
              </div>
            </StaggeredBadge>
            <StaggeredHeading
              text="Transparent Engagement"
              as="h2"
              className="text-2xl sm:text-[28px] font-extrabold uppercase tracking-tight text-white font-sans"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ENGAGEMENT_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between space-y-8 relative overflow-hidden h-full shadow-xl ${
                  plan.popular
                    ? 'bg-gradient-to-b from-[#141414] to-[#0c0c0c] border-2 border-[#1368e6]/60 shadow-[0_0_40px_rgba(19,104,230,0.18)]'
                    : 'bg-[#0c0c0c] border border-white/10'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-4 right-6 px-3 py-1 rounded-full bg-[#1368e6] text-white text-[10px] font-bold tracking-wider uppercase shadow-md">
                    MOST POPULAR
                  </div>
                )}

                <div className="space-y-6">
                  <div className="space-y-2">
                    <StaggeredHeading
                      text={plan.name}
                      as="h3"
                      delay={0.1}
                      className="text-3xl font-extrabold text-white tracking-tight"
                    />
                    <p className="text-xs font-mono text-white/50">{plan.tagline}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                    <div className="text-sm font-mono text-white/80 font-bold">
                      {plan.priceDescriptor}
                    </div>
                    <p className="text-xs text-white/60 mt-1">{plan.description}</p>
                  </div>

                  <div className="space-y-2.5">
                    {plan.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80"
                      >
                        <Check className="w-4 h-4 text-[#1368e6] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 space-y-3">
                  <button
                    onClick={() => onNavigate('contact')}
                    className={`w-full justify-center text-sm py-3.5 cursor-pointer ${
                      plan.popular ? 'btn-pill-primary' : 'btn-pill-secondary'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. FAQ: Frequently Asked Questions                                        */}
      {/* ========================================================================= */}
      <section className="w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#000000] border-t border-white/10">
        <div className="max-w-4xl mx-auto w-full space-y-12">
          <div className="border-b border-white/10 pb-8">
            <StaggeredBadge className="mb-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1368e6]/10 border border-[#1368e6]/20 text-[11px] font-mono text-[#93c5fd]">
                <Sparkles className="w-3.5 h-3.5 text-[#1368e6]" />
                <span>COMMON INQUIRIES</span>
              </div>
            </StaggeredBadge>
            <StaggeredHeading
              text="Frequently Asked Questions"
              as="h2"
              className="text-2xl sm:text-[28px] font-extrabold uppercase tracking-tight text-white font-sans"
            />
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.slice(0, 5).map((faq, index) => {
              const isOpen = openFaqIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="py-6 transition-colors duration-300 hover:bg-white/[0.015] px-2 rounded-xl"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-start justify-between text-left gap-4 group cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-xs font-mono text-white/30 shrink-0 pt-0.5">
                        0{index + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#60a5fa] transition-colors">
                        {faq.question}
                      </h3>
                    </div>

                    <span className="p-1 rounded-full bg-white/5 border border-white/10 text-white/60 shrink-0 mt-0.5 group-hover:border-[#1368e6]">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pt-3 pl-8 text-xs sm:text-sm text-white/60 leading-relaxed font-light"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center pt-4">
            <button
              onClick={() => onNavigate('faq')}
              className="btn-pill-secondary text-xs px-6 py-3 cursor-pointer"
            >
              <span>View All FAQ & Process Protocols</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
