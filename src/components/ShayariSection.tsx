import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  CERTIFICATE_ASSETS,
  DEFAULT_SHAYARI,
  SHAYARI_IMAGES,
  USER_PHOTOS,
  type ShayariCategory,
} from '../data/portfolioData';
import MediaImage from './MediaImage';

const CATEGORIES: ShayariCategory[] = ['All', 'Journey', 'Late Nights', 'Hope'];
const INSTAGRAM_HANDLE = 'sukun_e_mashaal';
const INSTAGRAM_URL = 'https://www.instagram.com/sukun_e_mashaal/';

interface LightboxItem {
  title: string;
  theme: string;
  caption: string;
  src: string;
  fit?: 'contain' | 'cover';
}

export default function ShayariSection() {
  const [filter, setFilter] = useState<ShayariCategory>('All');
  const [activeImage, setActiveImage] = useState<LightboxItem | null>(null);

  useEffect(() => {
    if (!activeImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveImage(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [activeImage]);

  const visibleEntries =
    filter === 'All'
      ? DEFAULT_SHAYARI
      : DEFAULT_SHAYARI.filter((entry) => entry.category === filter);

  return (
    <section id="shayari" className="py-20 md:py-28 bg-white border-t border-[#CBD8EC]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1E40AF] mb-3">
              Chapter 04 · Literary &amp; Creative Pursuits
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#0F1F3D] text-balance">
              Poetry, literary society &amp; stage expression
            </h2>
            <p className="mt-4 text-base text-[#3E5270] leading-relaxed">
              Alongside technical coursework and product development, creative writing provides
              a disciplined outlet for reflection, storytelling, and campus participation—published
              under my writing handle{' '}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1E40AF] hover:underline underline-offset-4"
              >
                @{INSTAGRAM_HANDLE}
              </a>
              .
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="card-lift inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-[#F2F6FC] border border-[#CBD8EC] hover:border-[#1E40AF] self-start md:self-auto shrink-0"
          >
            <img
              src={USER_PHOTOS.sukunEMashaal}
              alt="sukun_e_mashaal writing handle"
              referrerPolicy="no-referrer"
              className="h-6 w-auto object-contain rounded-sm"
            />
            <span className="text-xs font-medium text-[#1E40AF] inline-flex items-center gap-0.5 whitespace-nowrap">
              <span>Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>

        {/* Original Shayari Visual Cards */}
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHAYARI_IMAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setActiveImage({
                  title: item.title,
                  theme: `${item.theme} · @${INSTAGRAM_HANDLE}`,
                  caption: item.caption,
                  src: item.src,
                  fit: 'contain',
                })
              }
              className="card-lift group text-left rounded-2xl overflow-hidden bg-[#F2F6FC] border border-[#CBD8EC] hover:border-[#1E40AF]/50 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
            >
              <div className="w-full aspect-[4/5] bg-[#0B0C10] overflow-hidden flex items-center justify-center">
                <MediaImage
                  src={item.src}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full bg-[#0B0C10]"
                  imgClassName="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-xs font-medium text-[#1E40AF]">
                  {item.theme} · Original Piece · @{INSTAGRAM_HANDLE}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#0F1F3D] group-hover:text-[#1E40AF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#3E5270] leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#DCE6F5] rounded-lg w-fit mb-10 no-print">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === cat
                  ? 'bg-white text-[#0F1F3D] shadow-xs'
                  : 'text-[#3E5270] hover:text-[#0F1F3D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleEntries.map((entry, idx) => (
            <article
              key={entry.id}
              className="card-lift p-8 rounded-2xl bg-gradient-to-br from-[#F2F6FC] to-[#E6EEF9] border border-[#CBD8EC] flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#3E5270] mb-5 tabular-nums">
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.writtenWhen}</span>
                </div>
                <blockquote className="font-serif-editorial italic text-xl md:text-[23px] leading-[1.55] text-[#0F1F3D] space-y-1">
                  {entry.lines.map((line, lineIdx) => (
                    <p key={lineIdx}>{line}</p>
                  ))}
                </blockquote>
              </div>

              <div className="pt-5 border-t border-[#CBD8EC] space-y-1.5">
                <h3 className="text-sm font-semibold text-[#0F1F3D]">{entry.title}</h3>
                <p className="text-sm text-[#3E5270] leading-relaxed">{entry.translation}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Rehnuma Literary Society & Rang-e-Alfaaz Spotlight (Datewise) */}
        <div className="mt-14 pt-12 border-t border-[#CBD8EC] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() =>
                setActiveImage({
                  title: 'Rehnuma Literary Society Auditions',
                  theme: '27 August 2026 · DSW Lounge',
                  caption:
                    'Manav Rachna University’s literary society auditions across poetry, debates, public speaking, and storytelling.',
                  src: USER_PHOTOS.rehnumaPoster,
                  fit: 'contain',
                })
              }
              className="card-lift w-full block rounded-2xl bg-[#F2F6FC] border border-[#CBD8EC] hover:border-[#1E40AF]/50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
            >
              <MediaImage
                src={USER_PHOTOS.rehnumaPoster}
                alt="Rehnuma Literary Society Auditions — Manav Rachna University"
                fallbackTitle="Rehnuma Literary Society"
                className="w-full aspect-[4/5] bg-black rounded-xl"
                imgClassName="w-full h-full object-contain"
              />
            </button>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1E40AF]">
                Literary Society · 27 August 2026
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0F1F3D]">
                Rehnuma — Poetry, Debates &amp; Storytelling
              </h3>
              <p className="text-sm text-[#3E5270] leading-relaxed">
                Manav Rachna University’s literary society auditions hosted at DSW Lounge,
                H Block Basement.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() =>
                  setActiveImage({
                    title: 'Rang-e-Alfaaz — Certificate of Participation',
                    theme: '4 November 2026 · SoEH, MRU',
                    caption:
                      'Organized by the School of Education & Humanities, Manav Rachna University, recognizing creative participation in campus poetry and spoken expression.',
                    src: CERTIFICATE_ASSETS.rangEAlfaaz,
                    fit: 'contain',
                  })
                }
                className="card-lift w-full block rounded-2xl bg-[#F2F6FC] border border-[#CBD8EC] hover:border-[#1E40AF]/50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
              >
                <MediaImage
                  src={CERTIFICATE_ASSETS.rangEAlfaaz}
                  alt="Rang-e-Alfaaz Certificate of Participation — Manav Rachna University"
                  fallbackTitle="Rang-e-Alfaaz Certificate"
                  className="w-full aspect-[4/3] bg-white rounded-xl"
                  imgClassName="w-full h-full object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveImage({
                    title: 'Rang-e-Alfaaz & Campus Rangoli Team',
                    theme: 'School of Education & Humanities · MRU',
                    caption:
                      'Teaming up to create our colorful Shubh Labh Rangoli below the “From Local Learning to Global Impact” board.',
                    src: USER_PHOTOS.rangoliGroup,
                    fit: 'cover',
                  })
                }
                className="card-lift w-full block rounded-2xl bg-[#F2F6FC] border border-[#CBD8EC] hover:border-[#1E40AF]/50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
              >
                <MediaImage
                  src={USER_PHOTOS.rangoliGroup}
                  alt="Team posing with the Shubh Labh Rangoli below the From Local Learning to Global Impact board"
                  fallbackTitle="Campus Rangoli Team"
                  className="w-full aspect-[4/3] bg-white rounded-xl overflow-hidden"
                  imgClassName="w-full h-full object-cover object-top"
                />
              </button>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1E40AF]">
                Literary Event · 4 November 2026
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0F1F3D]">
                Rang-e-Alfaaz — Certificate, Rangoli &amp; Writing
              </h3>
              <p className="text-sm text-[#3E5270] leading-relaxed">
                Organized by the School of Education &amp; Humanities, Manav Rachna University,
                celebrating poetry, spoken expression, and campus Rangoli collaboration—paired
                with original shayari published under{' '}
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1E40AF] hover:underline underline-offset-2"
                >
                  @{INSTAGRAM_HANDLE}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#0F1F3D]/90 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative w-full max-w-3xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <p className="text-xs text-white/75">{activeImage.theme}</p>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                aria-label="Close shayari viewer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-black max-h-[75vh] flex items-center justify-center">
              <MediaImage
                src={activeImage.src}
                alt={activeImage.title}
                fallbackTitle={activeImage.title}
                className="w-full max-h-[72vh] bg-black flex items-center justify-center"
                imgClassName="max-w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>
            <div className="text-white">
              <h4 className="font-display text-xl font-semibold">{activeImage.title}</h4>
              <p className="mt-1 text-sm text-white/80 leading-relaxed">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
