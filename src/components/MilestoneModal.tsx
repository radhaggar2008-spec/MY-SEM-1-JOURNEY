import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { JourneyMilestone } from '../data/portfolioData';
import MediaImage from './MediaImage';

interface MilestoneModalProps {
  milestone: JourneyMilestone | null;
  onClose: () => void;
}

export default function MilestoneModal({ milestone, onClose }: MilestoneModalProps) {
  useEffect(() => {
    if (!milestone) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [milestone, onClose]);

  if (!milestone) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#0F1F3D]/60 backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="milestone-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden border border-[#CBD8EC] shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#CBD8EC]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#3E5270] tabular-nums">
            <span>{milestone.order}</span>
            <span aria-hidden="true">·</span>
            <span>{milestone.date}</span>
            <span aria-hidden="true">·</span>
            <span>{milestone.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close milestone details"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#3E5270] hover:text-[#0F1F3D] hover:bg-[#DCE6F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          {milestone.image && milestone.secondaryImage ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#F2F6FC] border-b border-[#CBD8EC]">
              <MediaImage
                src={milestone.image}
                alt={milestone.title}
                fallbackTitle={milestone.title}
                className="w-full aspect-[4/3] bg-white rounded-xl border border-[#CBD8EC] p-2"
                imgClassName="w-full h-full object-contain"
              />
              <MediaImage
                src={milestone.secondaryImage}
                alt={milestone.secondaryCaption || `${milestone.title} photo`}
                fallbackTitle={`${milestone.title} photo`}
                className={`w-full aspect-[4/3] bg-white rounded-xl border border-[#CBD8EC] ${
                  milestone.secondaryImageFit === 'contain' ? 'p-2' : ''
                }`}
                imgClassName={
                  milestone.secondaryImageFit === 'contain'
                    ? 'w-full h-full object-contain'
                    : 'w-full h-full object-cover object-top'
                }
              />
            </div>
          ) : (
            milestone.image && (
              <MediaImage
                src={milestone.image}
                alt={milestone.title}
                fallbackTitle={milestone.title}
                className={`w-full aspect-[16/9] ${
                  milestone.imageFit === 'contain' ? 'bg-[#F2F6FC] p-4 border-b border-[#CBD8EC]' : ''
                }`}
                imgClassName={
                  milestone.imageFit === 'contain'
                    ? 'w-full h-full object-contain'
                    : 'w-full h-full object-cover'
                }
              />
            )
          )}

          {milestone.extraImages && milestone.extraImages.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 px-4 pb-4 bg-[#F2F6FC] border-b border-[#CBD8EC]">
              {milestone.extraImages.map((img) => (
                <MediaImage
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  fallbackTitle={img.alt}
                  className="w-full aspect-[4/5] bg-[#0B0C10] rounded-xl overflow-hidden border border-[#CBD8EC]"
                  imgClassName={`w-full h-full ${
                    img.fit === 'cover' ? 'object-cover' : 'object-contain'
                  }`}
                />
              ))}
            </div>
          )}

          <div className="p-6 md:p-8 space-y-5">
            {milestone.highlight && (
              <p className="text-xs font-semibold text-[#1E40AF]">
                {milestone.highlight}
              </p>
            )}
            <h3
              id="milestone-modal-title"
              className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#0F1F3D] text-balance"
            >
              {milestone.title}
            </h3>
            <p className="text-base text-[#0F1F3D] leading-relaxed font-medium">
              {milestone.summary}
            </p>
            <div className="pt-4 border-t border-[#CBD8EC]">
              <h4 className="text-xs font-semibold text-[#3E5270] mb-2">
                Reflection
              </h4>
              <p className="text-[15px] text-[#3E5270] leading-relaxed">
                {milestone.reflection}
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
              {milestone.link ? (
                <a
                  href={milestone.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{milestone.linkLabel || 'View Project'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-xs text-[#3E5270]">Semester 1 Milestone Archive</span>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#0F1F3D] hover:bg-[#DCE6F5] rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
