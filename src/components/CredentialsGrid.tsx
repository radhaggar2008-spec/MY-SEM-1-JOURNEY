import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CREDENTIALS_LIST, type CredentialItem } from '../data/portfolioData';
import MediaImage from './MediaImage';

function CredentialGlyph({ type }: { type: CredentialItem['accentType'] }) {
  switch (type) {
    case 'aws':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 text-[#0F1F3D]" fill="none" aria-hidden="true">
          <path d="M9 19.5c-2.2 0-4-1.7-4-3.8 0-1.9 1.4-3.5 3.3-3.8C9 8.9 11.7 7 14.9 7c3.6 0 6.5 2.7 6.8 6.2 1.9.3 3.3 1.9 3.3 3.8 0 2.1-1.8 3.8-4 3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M10 23.5c3.8 2 8.2 2 12 0" stroke="#1E40AF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'passport':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 text-[#0F1F3D]" fill="none" aria-hidden="true">
          <rect x="7" y="4.5" width="18" height="23" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="14" r="4.5" stroke="#1E40AF" strokeWidth="1.6" />
          <path d="M11.5 14h9M16 9.5c1.4 1.3 1.4 7.7 0 9M16 9.5c-1.4 1.3-1.4 7.7 0 9" stroke="#1E40AF" strokeWidth="1.2" />
          <path d="M12 22.5h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 text-[#0F1F3D]" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11 14v7M11 10.5v.5" stroke="#1E40AF" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 21v-7M16 17c0-2 1.4-3 2.9-3 1.4 0 2.6 1 2.6 3v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 text-[#0F1F3D]" fill="none" aria-hidden="true">
          <rect x="5.5" y="5.5" width="21" height="21" rx="5.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="4.5" stroke="#1E40AF" strokeWidth="1.6" />
          <circle cx="22" cy="10" r="1.2" fill="currentColor" />
        </svg>
      );
  }
}

export default function CredentialsGrid() {
  const [activeCred, setActiveCred] = useState<CredentialItem | null>(null);

  useEffect(() => {
    if (!activeCred) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCred(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [activeCred]);

  return (
    <div className="pt-14 border-t border-[#CBD8EC]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#3E5270] mb-1.5">
            Credentials &amp; Online Presence
          </p>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0F1F3D]">
            Developer profiles &amp; verified IDs
          </h3>
        </div>
        <p className="text-sm text-[#3E5270] max-w-sm">
          Cloud onboarding, AI Studio recognition, professional networking, and weekly journal.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CREDENTIALS_LIST.map((cred) => {
          const isDarkContain = cred.accentType === 'passport' && cred.imageFit === 'contain';
          return (
            <div
              key={cred.id}
              className="card-lift rounded-2xl overflow-hidden bg-[#F2F6FC] border border-[#CBD8EC] hover:border-[#1E40AF]/45 flex flex-col justify-between"
            >
              {cred.extraImages && cred.extraImages.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setActiveCred(cred)}
                  className="group w-full aspect-[4/3] bg-[#0B0C10] border-b border-[#CBD8EC] overflow-hidden block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E40AF]"
                >
                  <div className="grid grid-cols-2 w-full h-full gap-0.5 bg-[#0B0C10]">
                    {cred.extraImages.slice(0, 2).map((extra, extraIdx) => (
                      <MediaImage
                        key={extra.src}
                        src={extra.src}
                        alt={extra.alt}
                        fallbackTitle={extra.alt}
                        className="w-full h-full bg-[#0B0C10]"
                        imgClassName={`w-full h-full ${
                          cred.accentType === 'aws' && extraIdx === 1
                            ? 'object-contain bg-[#0B0C10]'
                            : 'object-cover'
                        } group-hover:scale-[1.04] transition-transform duration-200`}
                      />
                    ))}
                  </div>
                </button>
              ) : cred.image ? (
                <button
                  type="button"
                  onClick={() => setActiveCred(cred)}
                  className="group w-full aspect-[4/3] bg-white border-b border-[#CBD8EC] overflow-hidden block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E40AF]"
                >
                  <MediaImage
                    src={cred.image}
                    alt={cred.title}
                    fallbackTitle={cred.title}
                    className={`w-full h-full ${isDarkContain ? 'bg-[#1D1C19]' : 'bg-white'}`}
                    imgClassName={`w-full h-full ${
                      cred.imageFit === 'contain'
                        ? isDarkContain
                          ? 'object-contain p-2 bg-[#1D1C19]'
                          : 'object-contain p-2 bg-white'
                        : 'object-cover'
                    } group-hover:scale-[1.03] transition-transform duration-200`}
                  />
                </button>
              ) : (
                <div className="px-6 pt-6 flex items-start justify-between gap-3">
                  <CredentialGlyph type={cred.accentType} />
                  <span className="text-xs font-medium text-[#3E5270] tabular-nums">
                    {cred.year}
                  </span>
                </div>
              )}

              <div className="p-6 space-y-1.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-[#1E40AF] font-medium">{cred.label}</p>
                    {cred.image && (
                      <span className="text-xs font-medium text-[#3E5270] tabular-nums">
                        {cred.year}
                      </span>
                    )}
                  </div>
                  <h4 className="font-display text-lg font-semibold text-[#0F1F3D]">
                    {cred.title}
                  </h4>
                  {cred.accentType === 'instagram' && cred.image ? (
                    <div className="pt-0.5">
                      <img
                        src={cred.image}
                        alt={cred.subtitle}
                        referrerPolicy="no-referrer"
                        className="h-5 w-auto object-contain rounded-xs bg-white px-1 py-0.5 border border-[#CBD8EC]"
                      />
                    </div>
                  ) : (
                    <p className="text-xs font-medium text-[#3E5270]">{cred.subtitle}</p>
                  )}
                </div>
                <div className="pt-2 space-y-2">
                  <p className="text-sm text-[#3E5270] leading-relaxed">{cred.detail}</p>
                  {cred.url && (
                    <a
                      href={cred.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-2"
                    >
                      <span>Open {cred.subtitle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {activeCred && activeCred.image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#0F1F3D]/90 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-label={activeCred.title}
          onClick={() => setActiveCred(null)}
        >
          <div
            className="relative w-full max-w-4xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <p className="text-xs text-white/80">
                {activeCred.label} · {activeCred.year}
              </p>
              <button
                type="button"
                onClick={() => setActiveCred(null)}
                aria-label="Close credential preview"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeCred.extraImages && activeCred.extraImages.length > 0 ? (
              <div className="space-y-3 rounded-2xl overflow-hidden bg-[#0B0C10] p-3 md:p-4 max-h-[75vh] overflow-y-auto">
                {activeCred.accentType === 'instagram' && (
                  <div className="bg-white rounded-xl p-2.5 flex items-center justify-center">
                    <img
                      src={activeCred.image}
                      alt={activeCred.subtitle}
                      referrerPolicy="no-referrer"
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeCred.extraImages.map((extra) => (
                    <MediaImage
                      key={extra.src}
                      src={extra.src}
                      alt={extra.alt}
                      fallbackTitle={extra.alt}
                      className="w-full max-h-[58vh] bg-black rounded-xl overflow-hidden flex items-center justify-center"
                      imgClassName="max-w-full max-h-[58vh] object-contain mx-auto"
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden bg-white p-3 max-h-[75vh] flex items-center justify-center">
                <MediaImage
                  src={activeCred.image}
                  alt={activeCred.title}
                  fallbackTitle={activeCred.title}
                  className="w-full max-h-[70vh] bg-white flex items-center justify-center"
                  imgClassName="max-w-full max-h-[70vh] object-contain mx-auto"
                />
              </div>
            )}

            <div className="text-white">
              <h4 className="font-display text-lg font-semibold">{activeCred.title}</h4>
              <p className="text-sm text-white/85 mt-0.5">{activeCred.detail}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
