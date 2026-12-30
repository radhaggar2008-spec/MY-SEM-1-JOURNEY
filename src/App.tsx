import { useState, useEffect } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Printer, X } from 'lucide-react';
import Header from './components/Header';
import MediaImage from './components/MediaImage';
import MilestoneModal from './components/MilestoneModal';
import CredentialsGrid from './components/CredentialsGrid';
import CertificatesSection from './components/CertificatesSection';
import RealBuildsSection from './components/RealBuildsSection';
import GallerySection from './components/GallerySection';
import ShayariSection from './components/ShayariSection';
import ContactSection from './components/ContactSection';
import {
  CERTIFICATE_ASSETS,
  CLASS_SECTION,
  CONTACT_EMAIL,
  COURSEWORK_ITEMS,
  FUTURE_GOALS,
  GROWTH_LESSONS,
  JOURNEY_MILESTONES,
  MARQUEE_ITEMS,
  MITTI_MITRA_URL,
  UNIVERSITY_NAME,
  USER_PHOTOS,
  type JourneyCategory,
  type JourneyMilestone,
} from './data/portfolioData';

const JOURNEY_CATEGORIES: JourneyCategory[] = [
  'All',
  'Campus Life',
  'Leadership',
  'Tech & Builds',
  'Community & Growth',
];

const HERO_METRICS = [
  { value: 'Class Rep', label: 'CSE 1A G2 · Student–faculty liaison' },
  { value: '11+ Apps', label: 'Built via Google AI Studio & workshops' },
  { value: '9th Place', label: 'Hospital hackathon · Round 2 qualified' },
  { value: '7 Verified', label: 'Certificates across tech, poetry & service' },
];

export default function App() {
  const [journeyFilter, setJourneyFilter] = useState<JourneyCategory>('All');
  const [selectedMilestone, setSelectedMilestone] = useState<JourneyMilestone | null>(null);
  const [previewDoc, setPreviewDoc] = useState<{
    src: string;
    title: string;
    subtitle: string;
    caption: string;
    fit?: 'contain' | 'cover';
  } | null>(null);

  useEffect(() => {
    if (!previewDoc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [previewDoc]);

  const filteredMilestones =
    journeyFilter === 'All'
      ? JOURNEY_MILESTONES
      : JOURNEY_MILESTONES.filter((item) => item.category === journeyFilter);

  return (
    <div id="top" className="min-h-screen bg-[#ECF2FA] text-[#0F1F3D] flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Executive Split-Screen Hero */}
        <section className="hero-blue-surface pt-14 md:pt-20 pb-14 md:pb-20 text-white">
          <div
            aria-hidden="true"
            className="hero-grid-overlay absolute inset-0 pointer-events-none"
          />
          <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col justify-between py-2 gap-8">
                <div className="space-y-6">
                  <p className="text-xs font-semibold tracking-wide text-[#BFDBFE]">
                    Radhika Aggarwal · {CLASS_SECTION} · {UNIVERSITY_NAME}
                  </p>
                  <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.06] font-bold tracking-tight text-white text-balance">
                    Computer Science Undergraduate Building{' '}
                    <span className="font-serif-editorial italic font-normal text-[#DBEAFE]">
                      Practical
                    </span>{' '}
                    Web &amp; AI Solutions
                  </h1>
                  <p className="text-base md:text-[17px] text-[#DBEAFE]/95 leading-relaxed max-w-xl">
                    Semester 1 academic portfolio documenting applied projects, verified
                    certifications, hackathon engineering, industry exposure at Microsoft,
                    campus leadership as Class Representative, and literary pursuits—led by{' '}
                    <span className="text-white font-semibold">MittiMitra (SoilGuard)</span>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={MITTI_MITRA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F244A] bg-white hover:bg-[#EFF6FF] rounded-lg transition-all duration-150 whitespace-nowrap shadow-md hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#122D5E]"
                  >
                    <span>View MittiMitra</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="no-print inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-white/10 border border-white/25 hover:bg-white/20 rounded-lg transition-colors duration-150 whitespace-nowrap backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Save as PDF</span>
                  </button>
                  <a
                    href="#journey"
                    className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-[#DBEAFE] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <span>Timeline</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
                <div className="relative w-full max-w-[420px]">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -inset-3 rounded-[22px] border border-white/15 bg-white/[0.03] translate-x-2 translate-y-2 pointer-events-none"
                  />
                  <div className="relative rounded-2xl overflow-hidden shadow-editorial aspect-[4/5] bg-[#0F244A]">
                    <MediaImage
                      src={USER_PHOTOS.radhikaPortrait}
                      alt="Radhika Aggarwal portrait"
                      fallbackTitle="Radhika Aggarwal — Manav Rachna University"
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07142B]/85 via-[#07142B]/35 to-transparent pointer-events-none"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="font-display text-base font-semibold leading-tight">
                        Radhika Aggarwal
                      </p>
                      <p className="text-xs text-[#BFDBFE] mt-0.5">
                        Class Representative · {CLASS_SECTION}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured First Campus Photo — Directly Below Portrait */}
            <button
              type="button"
              onClick={() =>
                setPreviewDoc({
                  src: USER_PHOTOS.mruCampusFull,
                  title: 'Manav Rachna University',
                  subtitle: 'My College · Journey Started 28 July 2026',
                  caption:
                    'Golden morning view of the Manav Rachna University campus where my B.Tech CSE Semester 1 journey began.',
                  fit: 'contain',
                })
              }
              className="group relative mt-10 md:mt-12 w-full block text-left rounded-2xl overflow-hidden shadow-editorial border border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F244A]"
            >
              <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[1200/460] bg-[#0F244A] overflow-hidden">
                <MediaImage
                  src={USER_PHOTOS.mruCampusBanner}
                  alt="Manav Rachna University campus sign at sunrise"
                  fallbackTitle="Manav Rachna University Campus"
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07142B]/80 via-[#07142B]/15 to-transparent pointer-events-none"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-xs font-semibold text-[#BFDBFE] tracking-wide">
                      My College · 28 July 2026
                    </p>
                    <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight mt-0.5">
                      Manav Rachna University
                    </h2>
                  </div>
                  <p className="text-xs font-medium text-white/85 group-hover:text-white transition-colors whitespace-nowrap no-print">
                    Click to view full photo
                  </p>
                </div>
              </div>
            </button>

            {/* Full-Width 4-Column Summary Strip */}
            <div className="mt-12 pt-8 border-t border-white/20 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {HERO_METRICS.map((metric) => (
                <div key={metric.value} className="space-y-1.5">
                  <p className="font-display text-[26px] md:text-[32px] leading-none font-bold tracking-tight text-white tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs md:text-sm text-[#BFDBFE] leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quiet Marquee Section Divider */}
        <div
          aria-hidden="true"
          className="marquee-strip border-b border-[#CBD8EC] bg-[#F4F8FE] py-3.5 overflow-hidden select-none"
        >
          <div className="marquee-track flex items-center gap-8 text-xs font-medium text-[#3E5270]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={`${item}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="text-[#1E40AF]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Chapter 01 — Semester 1 Timeline */}
        <section id="journey" className="py-20 md:py-28">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-[#1E40AF] mb-3">
                Chapter 01 · Semester 1 Record
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#0F1F3D] text-balance">
                Chronological milestones from 28 July orientation to end-semester evaluation
              </h2>
              <p className="mt-4 text-base text-[#3E5270] leading-relaxed">
                Select any milestone below to inspect the context, reflection, and supporting
                documentation across academics, leadership, engineering, and community service.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#DCE6F5] rounded-lg w-fit mb-8 no-print">
              {JOURNEY_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setJourneyFilter(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    journeyFilter === category
                      ? 'bg-white text-[#0F1F3D] shadow-xs'
                      : 'text-[#3E5270] hover:text-[#0F1F3D]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="border-t border-[#CBD8EC] divide-y divide-[#CBD8EC]">
              {filteredMilestones.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedMilestone(item)}
                  className="group w-full text-left py-5 md:py-6 px-3 md:px-5 -mx-3 md:-mx-5 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-200 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-start md:items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                >
                  <div className="md:col-span-2 flex items-center gap-3 text-xs text-[#3E5270] tabular-nums">
                    <span className="font-display text-sm font-bold text-[#1E40AF]">
                      {item.order}
                    </span>
                    <span aria-hidden="true" className="text-[#94A3B8]">
                      /
                    </span>
                    <span className="font-medium text-[#0F1F3D]">{item.date}</span>
                  </div>

                  <div className="md:col-span-4 flex items-center gap-3.5 min-w-0">
                    {item.image && (
                      <div className="hidden sm:block w-14 h-14 rounded-lg overflow-hidden border border-[#CBD8EC] bg-white shrink-0">
                        <MediaImage
                          src={item.image}
                          alt={item.title}
                          fallbackTitle={item.title}
                          className="w-full h-full bg-white"
                          imgClassName={`w-full h-full ${
                            item.imageFit === 'contain'
                              ? 'object-contain p-0.5'
                              : 'object-cover object-top'
                          } group-hover:scale-105 transition-transform duration-200`}
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display text-base md:text-lg font-semibold text-[#0F1F3D] group-hover:text-[#1E40AF] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#3E5270] mt-0.5">
                        {item.category}
                        {item.image && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span className="text-[#1E40AF] font-medium">
                              {item.imageFit === 'contain' ? 'Document' : 'Photo'}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <p className="md:col-span-5 text-sm text-[#3E5270] leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="md:col-span-1 flex md:justify-end no-print">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E3ECF9] text-[#1E40AF] group-hover:bg-[#1E40AF] group-hover:text-white group-hover:translate-x-0.5 transition-all duration-200">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Chapter 02 — Projects, Coursework, Certificates & Credentials */}
        <section id="projects" className="py-20 md:py-28 bg-white border-t border-[#CBD8EC]">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 space-y-16">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#1E40AF] mb-3">
                Chapter 02 · Engineering &amp; Academics
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#0F1F3D] text-balance">
                Applied software projects, coursework &amp; technical recognition
              </h2>
            </div>

            {/* Dominant Flagship Showcase — MittiMitra */}
            <div className="card-lift rounded-2xl overflow-hidden bg-[#F2F6FC] border border-[#CBD8EC] grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7">
                <MediaImage
                  src={USER_PHOTOS.mittiMitraPreview}
                  alt="MittiMitra SoilGuard live application preview"
                  fallbackTitle="MittiMitra (SoilGuard)"
                  className="w-full h-full min-h-[260px] aspect-[16/9] lg:aspect-auto"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#1E40AF]">
                    Flagship Project · End-Semester Evaluation
                  </p>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#0F1F3D]">
                    MittiMitra (SoilGuard)
                  </h3>
                  <p className="text-[15px] text-[#3E5270] leading-relaxed">
                    Primary web application presented for the Semester 1 end-semester evaluation,
                    built to monitor soil health indicators and support contamination reporting
                    with NPK/pH awareness. Appreciated by evaluators for practical utility and
                    polished execution.
                  </p>
                </div>

                <div className="space-y-4 pt-5 border-t border-[#CBD8EC]">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewDoc({
                        src: USER_PHOTOS.mittiMitraTeam,
                        title: 'MittiMitra (SoilGuard) — Project Team',
                        subtitle: 'End-Semester Flagship Showcase',
                        caption:
                          'Radhika Aggarwal and teammate presenting MittiMitra (SoilGuard) for the Semester 1 end-semester evaluation.',
                        fit: 'cover',
                      })
                    }
                    className="group w-full flex items-center gap-3.5 p-2.5 rounded-xl bg-white border border-[#CBD8EC] hover:border-[#1E40AF] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                  >
                    <MediaImage
                      src={USER_PHOTOS.mittiMitraTeam}
                      alt="Radhika Aggarwal and teammate for MittiMitra (SoilGuard)"
                      fallbackTitle="MittiMitra Team"
                      className="w-24 h-14 rounded-lg overflow-hidden border border-[#CBD8EC] shrink-0"
                      imgClassName="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-xs font-semibold text-[#1E40AF]">
                        Project Team · End-Sem
                      </p>
                      <p className="text-xs text-[#3E5270] group-hover:text-[#0F1F3D] transition-colors">
                        Click to view full team photo
                      </p>
                    </div>
                  </button>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#3E5270]">
                    <span>Google AI Studio</span>
                    <span aria-hidden="true">·</span>
                    <span>Agritech</span>
                    <span aria-hidden="true">·</span>
                    <span>Faculty Appreciated</span>
                  </div>
                  <a
                    href={MITTI_MITRA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F1F3D] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Visit mittimitra-soilguard.ai.studio</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Secondary Featured Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <article className="card-lift rounded-2xl overflow-hidden bg-[#F2F6FC] border border-[#CBD8EC] flex flex-col">
                <MediaImage
                  src={USER_PHOTOS.hospitalHackathonTeam}
                  alt="Radhika Aggarwal and team presenting the hospital management hackathon prototype"
                  fallbackTitle="Hospital Management Hackathon"
                  className="w-full aspect-[16/10]"
                  imgClassName="w-full h-full object-cover object-top"
                />
                <div className="p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#3E5270] tabular-nums">
                      <span className="text-[#1E40AF] font-semibold">9th Position</span>
                      <span aria-hidden="true">·</span>
                      <span>Team Ctrl+Alt+Elite</span>
                      <span aria-hidden="true">·</span>
                      <span>SIH Software Category</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#0F1F3D]">
                      Hospital Management Prototype
                    </h3>
                    <p className="text-sm text-[#3E5270] leading-relaxed">
                      Architected and prototyped a streamlined hospital workflow under hackathon
                      constraints. Listed at #9 under the Software category on the official
                      Avishkar 2026 selection sheet, advancing our team to Round 2 / SIH portal.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPreviewDoc({
                        src: USER_PHOTOS.avishkarResultSheet,
                        title: 'Avishkar 2026 — Official Selection Sheet',
                        subtitle: 'IIC-MRU · SIH Software Category',
                        caption:
                          'Row #9: Ctrl+Alt+Elite — SOFTWARE selected for Smart India Hackathon portal upload.',
                        fit: 'contain',
                      })
                    }
                    className="group w-full flex items-center gap-3.5 p-3 rounded-xl bg-white border border-[#CBD8EC] hover:border-[#1E40AF] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                  >
                    <MediaImage
                      src={USER_PHOTOS.avishkarResultSheet}
                      alt="Avishkar 2026 official selection sheet showing Ctrl+Alt+Elite at #9"
                      fallbackTitle="Avishkar 2026 Results"
                      className="w-16 h-20 rounded-lg border border-[#CBD8EC] bg-white shrink-0"
                      imgClassName="w-full h-full object-contain"
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-xs font-semibold text-[#1E40AF]">
                        Official Selection Proof · Avishkar 2026
                      </p>
                      <p className="text-sm font-semibold text-[#0F1F3D] truncate">
                        #9 Ctrl+Alt+Elite · SOFTWARE
                      </p>
                      <p className="text-xs text-[#3E5270] group-hover:text-[#1E40AF] transition-colors">
                        Click to view full results sheet
                      </p>
                    </div>
                  </button>
                </div>
              </article>

              <article className="card-lift rounded-2xl overflow-hidden bg-[#F2F6FC] border border-[#CBD8EC] flex flex-col">
                <MediaImage
                  src={USER_PHOTOS.microsoftBuilding}
                  alt="Microsoft campus facade photographed during the Semester 1 industry visit"
                  fallbackTitle="Microsoft Industry Visit"
                  className="w-full aspect-[16/10]"
                />
                <div className="p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#3E5270]">
                      <span className="text-[#1E40AF] font-semibold">Industry Exposure</span>
                      <span aria-hidden="true">·</span>
                      <span>Microsoft Visitor 102</span>
                      <span aria-hidden="true">·</span>
                      <span>AI Studio &amp; Competitions</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#0F1F3D]">
                      Microsoft Visit, AI Studio Builds &amp; Competitions
                    </h3>
                    <p className="text-sm text-[#3E5270] leading-relaxed">
                      Combined industry exposure from visiting Microsoft as Visitor 102,
                      attending Google Build with AI sessions, shipping 11+ AI Studio prototypes,
                      and earning Special Mention recognition at IEEE MRU Prompthon’26.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#3E5270]">
                      Industry Exposure Highlights (select to enlarge)
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        {
                          src: USER_PHOTOS.microsoftBadge,
                          label: 'Visitor 102',
                          title: 'Microsoft Sovereign Visitor 102',
                          subtitle: 'Industry Visit · October 2026',
                          caption:
                            'Official Microsoft visitor lanyard and badge from our Semester 1 industry exposure visit.',
                        },
                        {
                          src: USER_PHOTOS.buildWithAiStage,
                          label: 'Build with AI',
                          title: 'Build with AI Session',
                          subtitle: 'Industry Workshop · Semester 1',
                          caption:
                            'Closing stage slide from our Build with AI campus session celebrating practical AI builders.',
                        },
                      ].map((item) => (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() =>
                            setPreviewDoc({
                              src: item.src,
                              title: item.title,
                              subtitle: item.subtitle,
                              caption: item.caption,
                              fit: 'cover',
                            })
                          }
                          className="group text-left rounded-xl overflow-hidden bg-white border border-[#CBD8EC] hover:border-[#1E40AF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                        >
                          <MediaImage
                            src={item.src}
                            alt={item.title}
                            fallbackTitle={item.label}
                            className="w-full aspect-[4/3]"
                            imgClassName="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-200"
                          />
                          <p className="px-2 py-1.5 text-[11px] font-medium text-[#0F1F3D] truncate group-hover:text-[#1E40AF] transition-colors">
                            {item.label}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Real AI Studio Builds, MIT App Inventor & Electronics Lab */}
            <RealBuildsSection />

            {/* Coursework Completed & Registered */}
            <div className="pt-12 border-t border-[#CBD8EC]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold text-[#3E5270] mb-1.5">
                    Academic Foundation
                  </p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0F1F3D]">
                    Semester 1 Coursework
                  </h3>
                </div>
                <p className="text-sm text-[#3E5270]">
                  Core B.Tech CSE curriculum registered alongside laboratory sessions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {COURSEWORK_ITEMS.map((course) => (
                  <div
                    key={course.code}
                    className="group py-5 border-t-2 border-[#0F1F3D] hover:border-[#1E40AF] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#1E40AF]/80 tabular-nums">
                        {course.code}
                      </p>
                      <h4 className="font-display text-base font-semibold text-[#0F1F3D] group-hover:text-[#1E40AF] transition-colors leading-snug">
                        {course.title}
                      </h4>
                      <p className="text-sm text-[#3E5270] leading-relaxed">{course.focus}</p>
                    </div>
                    <p className="text-xs font-medium text-[#3E5270]">{course.status}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Certificates Showcase */}
            <CertificatesSection />

            {/* AWS Builder ID, AI Studio Passport, LinkedIn, Instagram */}
            <CredentialsGrid />
          </div>
        </section>

        {/* Chapter 03 — Grouped Campus & Collaboration Gallery + Muted Highlight Reel */}
        <GallerySection />

        {/* Chapter 04 — Literary & Creative Pursuits */}
        <ShayariSection />

        {/* Chapter 05 — Personal Growth, Direction & Community Service */}
        <section id="growth" className="py-20 md:py-28 border-t border-[#CBD8EC]">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10">
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-semibold text-[#1E40AF] mb-3">
                Chapter 05 · Growth &amp; Future Direction
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#0F1F3D] text-balance">
                Key lessons from Semester 1 &amp; roadmap ahead
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0F1F3D] pb-4 border-b border-[#0F1F3D]">
                  Personal Growth &amp; Lessons Learned
                </h3>
                <div className="divide-y divide-[#CBD8EC]">
                  {GROWTH_LESSONS.map((lesson) => (
                    <div key={lesson.index} className="py-6 flex gap-5">
                      <span className="text-xs font-semibold text-[#1E40AF] tabular-nums pt-1 shrink-0">
                        {lesson.index}
                      </span>
                      <div className="space-y-1.5">
                        <h4 className="font-display text-base font-semibold text-[#0F1F3D]">
                          {lesson.title}
                        </h4>
                        <p className="text-sm text-[#3E5270] leading-relaxed">
                          {lesson.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold text-[#0F1F3D] pb-4 border-b border-[#0F1F3D]">
                  Future Goals &amp; Aspirations
                </h3>
                <div className="divide-y divide-[#CBD8EC]">
                  {FUTURE_GOALS.map((goal) => (
                    <div key={goal.index} className="py-6 flex gap-5">
                      <span className="text-xs font-semibold text-[#3E5270] tabular-nums pt-1 shrink-0">
                        {goal.index}
                      </span>
                      <div className="space-y-1.5">
                        <h4 className="font-display text-base font-semibold text-[#0F1F3D]">
                          {goal.title}
                        </h4>
                        <p className="text-sm text-[#3E5270] leading-relaxed">
                          {goal.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Self-Awareness (Johari Window) & AI Studio Wrapped 2026 */}
            <div className="mt-16 pt-14 border-t border-[#CBD8EC] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-3">
                <div className="card-lift rounded-2xl bg-white border border-[#CBD8EC] p-3">
                  <MediaImage
                    src={USER_PHOTOS.johariWindow}
                    alt="Self-Awareness and the Johari Window — Manav Rachna University"
                    fallbackTitle="Self-Awareness & the Johari Window"
                    className="w-full aspect-[16/9] bg-white rounded-xl"
                    imgClassName="w-full h-full object-contain"
                  />
                </div>
                <p className="text-xs text-[#3E5270]">
                  Learning to Learn I · Growth Mindset &amp; Self-Awareness at Manav Rachna University
                </p>
              </div>
              <div className="lg:col-span-4 space-y-3">
                <div className="card-lift rounded-2xl bg-[#F4F1EA] border border-[#CBD8EC] p-2">
                  <MediaImage
                    src={USER_PHOTOS.aiStudioWrapped}
                    alt="Google AI Studio Wrapped 2026 — Consider shipping in 2027?"
                    fallbackTitle="AI Studio Wrapped 2026"
                    className="w-full aspect-[9/16] max-h-[380px] bg-[#F4F1EA] rounded-xl"
                    imgClassName="w-full h-full object-contain"
                  />
                </div>
                <p className="text-xs text-[#3E5270]">
                  Google AI Studio Wrapped 2026 · Committed to shipping more in 2027
                </p>
              </div>
            </div>

            {/* Community Service — Blood Donation Drive Spotlight */}
            <div className="mt-16 pt-14 border-t border-[#CBD8EC] space-y-8">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold text-[#1E40AF]">
                  Community Impact · 16 September 2026
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#0F1F3D]">
                  Campus Blood Donation Drive
                </h3>
                <p className="text-[15px] text-[#3E5270] leading-relaxed">
                  Donated blood and received a Certificate of Appreciation at the drive held
                  in association with Manav Rachna Educational Institutions, Dr. O P Bhalla
                  Foundation, Samanvaya Parivar Trust, and Sant Bhagat Singh Ji Maharaj
                  Charitable Hospital.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <div className="card-lift rounded-2xl overflow-hidden bg-white border border-[#CBD8EC] aspect-[4/3]">
                  <MediaImage
                    src={USER_PHOTOS.bloodDonationPhoto}
                    alt="Radhika Aggarwal donating blood at the Manav Rachna University drive"
                    fallbackTitle="Blood Donation Drive"
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover"
                  />
                </div>
                <div className="card-lift rounded-2xl bg-white border border-[#CBD8EC] p-3 aspect-[4/3]">
                  <MediaImage
                    src={CERTIFICATE_ASSETS.bloodDonation}
                    alt="Blood Donation Certificate of Appreciation — Dr. O P Bhalla Foundation"
                    fallbackTitle="Blood Donation Certificate"
                    className="w-full h-full bg-white rounded-xl"
                    imgClassName="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 06 — Contact & Collaboration */}
        <ContactSection />
      </main>

      <footer className="bg-[#0F244A] border-t border-[#1E3A8A]/60 py-11 text-white">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              Radhika Aggarwal
            </a>
            <p className="mt-1 text-xs text-[#BFDBFE]">
              {CLASS_SECTION} · {UNIVERSITY_NAME}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#CBD5E1]">
            <a href="#journey" className="hover:text-white transition-colors">
              Timeline
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#certificates" className="hover:text-white transition-colors">
              Certificates
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#shayari" className="hover:text-white transition-colors">
              Shayari
            </a>
            <a href="#growth" className="hover:text-white transition-colors">
              Growth
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-white transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={MITTI_MITRA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#93C5FD] hover:text-white hover:underline underline-offset-2 inline-flex items-center gap-1"
            >
              <span>MittiMitra</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

      <MilestoneModal
        milestone={selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
      />

      {previewDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#0F1F3D]/90 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-label={previewDoc.title}
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="relative w-full max-w-3xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <p className="text-xs text-white/80">{previewDoc.subtitle}</p>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close preview"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white p-2 max-h-[78vh] flex items-center justify-center">
              <MediaImage
                src={previewDoc.src}
                alt={previewDoc.title}
                fallbackTitle={previewDoc.title}
                className="w-full max-h-[74vh] bg-white flex items-center justify-center"
                imgClassName={`max-w-full max-h-[74vh] object-contain mx-auto`}
              />
            </div>
            <div className="text-white">
              <h4 className="font-display text-lg font-semibold">{previewDoc.title}</h4>
              <p className="text-sm text-white/85 mt-0.5">{previewDoc.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
