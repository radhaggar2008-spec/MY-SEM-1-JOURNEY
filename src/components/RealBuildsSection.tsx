import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { ADDITIONAL_BUILDS, USER_PHOTOS } from '../data/portfolioData';
import MediaImage from './MediaImage';

export default function RealBuildsSection() {
  const [modalImage, setModalImage] = useState<{
    src: string;
    secondarySrc?: string;
    secondaryAlt?: string;
    title: string;
    subtitle: string;
    description: string;
  } | null>(null);

  useEffect(() => {
    if (!modalImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalImage(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [modalImage]);

  return (
    <div className="pt-14 border-t border-[#CBD8EC] space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#1E40AF] mb-1.5">
            Additional Builds &amp; Practical Labs
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#0F1F3D]">
            AI Studio applications, mobile labs &amp; electronics
          </h3>
        </div>
        <button
          type="button"
          onClick={() =>
            setModalImage({
              src: USER_PHOTOS.programStructure,
              title: 'B.Tech CSE 2026 Core — 1st Sem Program Structure',
              subtitle: 'Manav Rachna University',
              description:
                'Official Semester 1 course sheet listing theory classes, labs, and the 5-week induction programme.',
            })
          }
          className="no-print text-sm font-medium text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap self-start md:self-auto"
        >
          View Official Course Sheet
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ADDITIONAL_BUILDS.map((build) => (
          <button
            key={build.id}
            type="button"
            onClick={() =>
              setModalImage({
                src: build.image,
                secondarySrc: build.secondaryImage,
                secondaryAlt: build.secondaryAlt,
                title: build.title,
                subtitle: `${build.label} · ${build.date}`,
                description: build.description,
              })
            }
            className={`card-lift group text-left rounded-2xl overflow-hidden bg-[#F2F6FC] border border-[#CBD8EC] hover:border-[#1E40AF]/50 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] ${
              build.secondaryImage ? 'md:col-span-2' : ''
            }`}
          >
            {build.secondaryImage ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-b border-[#CBD8EC] bg-white">
                <div className="w-full aspect-[16/10] overflow-hidden md:border-r border-[#CBD8EC]">
                  <MediaImage
                    src={build.image}
                    alt={build.title}
                    fallbackTitle={build.title}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="w-full aspect-[16/10] overflow-hidden border-t md:border-t-0 border-[#CBD8EC]">
                  <MediaImage
                    src={build.secondaryImage}
                    alt={build.secondaryAlt || build.title}
                    fallbackTitle={build.title}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              </div>
            ) : (
              <div className="w-full aspect-[16/10] bg-white border-b border-[#CBD8EC] overflow-hidden">
                <MediaImage
                  src={build.image}
                  alt={build.title}
                  fallbackTitle={build.title}
                  className="w-full h-full"
                  imgClassName={`w-full h-full ${
                    build.fit === 'contain' ? 'object-contain p-2 bg-white' : 'object-cover'
                  } group-hover:scale-[1.02] transition-transform duration-300`}
                />
              </div>
            )}

            <div className="p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#3E5270]">
                <span className="text-[#1E40AF] font-medium">{build.label}</span>
                <span aria-hidden="true">·</span>
                <span>{build.date}</span>
                {build.secondaryImage && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1E40AF] font-medium">Session + Sketch</span>
                  </>
                )}
              </div>
              <h4 className="font-display text-lg font-semibold text-[#0F1F3D] group-hover:text-[#1E40AF] transition-colors">
                {build.title}
              </h4>
              <p className="text-sm text-[#3E5270] leading-relaxed">
                {build.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {modalImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#0F1F3D]/90 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-label={modalImage.title}
          onClick={() => setModalImage(null)}
        >
          <div
            className="relative w-full max-w-5xl flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <p className="text-xs text-white/75">{modalImage.subtitle}</p>
              <button
                type="button"
                onClick={() => setModalImage(null)}
                aria-label="Close image viewer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalImage.secondarySrc ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-2xl overflow-hidden bg-black p-3 max-h-[68vh]">
                <MediaImage
                  src={modalImage.src}
                  alt={modalImage.title}
                  fallbackTitle={modalImage.title}
                  className="w-full max-h-[60vh] bg-black flex items-center justify-center rounded-xl overflow-hidden"
                  imgClassName="max-w-full max-h-[60vh] object-contain mx-auto"
                />
                <MediaImage
                  src={modalImage.secondarySrc}
                  alt={modalImage.secondaryAlt || modalImage.title}
                  fallbackTitle={modalImage.title}
                  className="w-full max-h-[60vh] bg-black flex items-center justify-center rounded-xl overflow-hidden"
                  imgClassName="max-w-full max-h-[60vh] object-contain mx-auto"
                />
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden bg-black p-2 max-h-[68vh] flex items-center justify-center">
                <MediaImage
                  src={modalImage.src}
                  alt={modalImage.title}
                  fallbackTitle={modalImage.title}
                  className="w-full max-h-[64vh] bg-black flex items-center justify-center"
                  imgClassName="max-w-full max-h-[64vh] object-contain mx-auto"
                />
              </div>
            )}

            <div className="text-white max-w-2xl">
              <h4 className="font-display text-xl font-semibold">{modalImage.title}</h4>
              <p className="mt-1 text-sm text-white/80 leading-relaxed">
                {modalImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
