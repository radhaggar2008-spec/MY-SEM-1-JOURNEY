import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  CERTIFICATES,
  type CertificateCategory,
} from '../data/portfolioData';
import MediaImage from './MediaImage';

const CERT_CATEGORIES: CertificateCategory[] = [
  'All',
  'Competitions & Hackathons',
  'Workshops & Webinars',
  'Creative & Community',
];

export default function CertificatesSection() {
  const [filter, setFilter] = useState<CertificateCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleCerts =
    filter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleCerts.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleCerts.length) % visibleCerts.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, visibleCerts.length]);

  const activeCert = activeIndex !== null ? visibleCerts[activeIndex] : null;

  return (
    <div id="certificates" className="pt-14 border-t border-[#CBD8EC]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#1E40AF] mb-1.5">
            Verified Certificates &amp; Recognition
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#0F1F3D]">
            Semester 1 Certificates ({CERTIFICATES.length})
          </h3>
          <p className="mt-2 text-sm text-[#3E5270] leading-relaxed">
            Select any certificate to view the full-resolution document.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#DCE6F5] rounded-lg w-fit no-print">
          {CERT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setFilter(category);
                setActiveIndex(null);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === category
                  ? 'bg-white text-[#0F1F3D] shadow-xs'
                  : 'text-[#3E5270] hover:text-[#0F1F3D]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleCerts.map((cert, idx) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="card-lift group text-left rounded-2xl overflow-hidden bg-[#F2F6FC] border border-[#CBD8EC] hover:border-[#1E40AF]/50 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
          >
            <div className="w-full aspect-[4/3] bg-white border-b border-[#CBD8EC] p-2.5 flex items-center justify-center overflow-hidden">
              <MediaImage
                src={cert.image}
                alt={`${cert.title} — ${cert.badge}`}
                fallbackTitle={cert.title}
                className="w-full h-full bg-white rounded-lg"
                imgClassName="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-200"
              />
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#3E5270] tabular-nums">
                  <span className="text-[#1E40AF] font-medium">{cert.badge}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cert.date}</span>
                  {cert.secondaryImage && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#1E40AF] font-medium">Certificate + Photo</span>
                    </>
                  )}
                </div>
                <h4 className="font-display text-lg font-semibold text-[#0F1F3D] group-hover:text-[#1E40AF] transition-colors">
                  {cert.title}
                </h4>
                <p className="text-xs text-[#3E5270] leading-snug">{cert.issuer}</p>
              </div>
              <p className="text-sm text-[#3E5270] line-clamp-2 leading-relaxed">
                {cert.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {activeCert && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#0F1F3D]/90 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2 text-xs text-white/75 tabular-nums">
                <span>
                  {activeIndex + 1} / {visibleCerts.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeCert.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeCert.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close certificate viewer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeCert.secondaryImage ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-2xl overflow-hidden bg-white p-3 md:p-4 max-h-[68vh]">
                <MediaImage
                  src={activeCert.image}
                  alt={`${activeCert.title} certificate`}
                  fallbackTitle={activeCert.title}
                  className="w-full h-full bg-white max-h-[58vh] aspect-[4/3] flex items-center justify-center rounded-xl border border-[#CBD8EC]"
                  imgClassName="max-w-full max-h-[58vh] object-contain mx-auto"
                />
                <MediaImage
                  src={activeCert.secondaryImage}
                  alt={activeCert.secondaryCaption || `${activeCert.title} award photo`}
                  fallbackTitle={`${activeCert.title} photo`}
                  className="w-full h-full bg-[#F2F6FC] max-h-[58vh] aspect-[4/3] rounded-xl overflow-hidden border border-[#CBD8EC]"
                  imgClassName="w-full h-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden bg-white p-3 md:p-4 max-h-[68vh] flex items-center justify-center">
                <MediaImage
                  src={activeCert.image}
                  alt={`${activeCert.title} certificate`}
                  fallbackTitle={activeCert.title}
                  className="w-full h-full bg-white max-h-[62vh] flex items-center justify-center"
                  imgClassName="max-w-full max-h-[62vh] object-contain mx-auto"
                />
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-white/70 mb-1">
                  {activeCert.badge} · {activeCert.issuer}
                </p>
                <h4 className="font-display text-xl font-semibold">
                  {activeCert.title}
                </h4>
                <p className="mt-1 text-sm text-white/80 leading-relaxed">
                  {activeCert.description}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + visibleCerts.length) % visibleCerts.length
                    )
                  }
                  aria-label="Previous certificate"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/25 hover:bg-white/15 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? null : (prev + 1) % visibleCerts.length
                    )
                  }
                  aria-label="Next certificate"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/25 hover:bg-white/15 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
