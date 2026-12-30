import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  VolumeX,
  X,
} from 'lucide-react';
import { DEFAULT_GALLERY_MEMORIES, type GalleryMemory } from '../data/portfolioData';
import MediaImage from './MediaImage';

type GroupId =
  | 'All'
  | 'Campus Collaboration & Life'
  | 'Industry Exposure'
  | 'Projects & Laboratories'
  | 'Leadership & Societies'
  | 'Credentials & Impact'
  | 'Sketches & Notes';

const GROUP_ORDER: Exclude<GroupId, 'All'>[] = [
  'Campus Collaboration & Life',
  'Industry Exposure',
  'Projects & Laboratories',
  'Leadership & Societies',
  'Credentials & Impact',
  'Sketches & Notes',
];

const GROUP_DESCRIPTIONS: Record<Exclude<GroupId, 'All'>, string> = {
  'Campus Collaboration & Life':
    'Peer collaboration, campus events, Rangoli teamwork, and student community highlights.',
  'Industry Exposure':
    'Microsoft corporate visit, official visitor credentials, and Build with AI session.',
  'Projects & Laboratories':
    'MittiMitra (SoilGuard), Arduino engineering lab, breadboard circuits, and MIT App Inventor.',
  'Leadership & Societies':
    'Class Representative appointment, Induction Programme, Rehnuma Literary Society, and Drama Society.',
  'Credentials & Impact':
    'Community blood donation drive, Google AI Studio Builder Passport, Wrapped 2026, AWS, and Johari Window.',
  'Sketches & Notes':
    'Personal notebook artifacts and candid reflections from Semester 1.',
};

function getMemoryGroup(category: string): Exclude<GroupId, 'All'> {
  const normalized = category.toLowerCase();
  if (
    normalized.includes('friend') ||
    normalized.includes('campus event') ||
    normalized.includes('rangoli')
  ) {
    return 'Campus Collaboration & Life';
  }
  if (
    normalized.includes('industry') ||
    normalized.includes('microsoft') ||
    normalized.includes('workshops & stage')
  ) {
    return 'Industry Exposure';
  }
  if (
    normalized.includes('flagship') ||
    normalized.includes('lab') ||
    normalized.includes('engineering') ||
    normalized.includes('project') ||
    normalized.includes('art')
  ) {
    return 'Projects & Laboratories';
  }
  if (
    normalized.includes('leadership') ||
    normalized.includes('societ') ||
    normalized.includes('orientation')
  ) {
    return 'Leadership & Societies';
  }
  if (
    normalized.includes('community') ||
    normalized.includes('credential') ||
    normalized.includes('personal growth') ||
    normalized.includes('blood')
  ) {
    return 'Credentials & Impact';
  }
  return 'Sketches & Notes';
}

export default function GallerySection() {
  const memories: GalleryMemory[] = DEFAULT_GALLERY_MEMORIES;
  const [selectedGroup, setSelectedGroup] = useState<GroupId>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Silent campus reel state (strictly muted by default)
  const [reelIndex, setReelIndex] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);

  const reelMemories = memories.filter((m) => m.type === 'image' && m.fit !== 'contain');
  const activeReelItem =
    reelMemories[reelIndex % Math.max(1, reelMemories.length)] || memories[0];

  useEffect(() => {
    if (!reelPlaying) return;
    const id = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % Math.max(1, reelMemories.length));
    }, 5500);
    return () => window.clearInterval(id);
  }, [reelPlaying, reelMemories.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % memories.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length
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
  }, [activeIndex, memories.length]);

  const groupedMemories = GROUP_ORDER.map((group) => {
    const items = memories
      .map((memory, originalIndex) => ({ memory, originalIndex }))
      .filter(({ memory }) => getMemoryGroup(memory.category) === group);
    return { group, items };
  }).filter(({ items }) => items.length > 0);

  const visibleGroups =
    selectedGroup === 'All'
      ? groupedMemories
      : groupedMemories.filter((g) => g.group === selectedGroup);

  const activeMemory = activeIndex !== null ? memories[activeIndex] : null;

  return (
    <section id="gallery" className="py-20 md:py-28 border-t border-[#CBD8EC]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#1E40AF] mb-3">
            Chapter 03 · Visual Archive
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#0F1F3D] text-balance">
            Curated Semester 1 Moments & Documentation
          </h2>
          <p className="mt-4 text-base text-[#3E5270] leading-relaxed">
            Arranged strictly datewise from 31 July orientation through end-semester
            evaluation, with optional filters for campus life, industry exposure,
            engineering labs, leadership, and credentials.
          </p>
        </div>

        {/* Silent Highlight Reel */}
        <div className="mb-12 rounded-2xl overflow-hidden bg-[#0F1F3D] relative aspect-[16/9] md:aspect-[21/9] shadow-editorial no-print">
          <div className="w-full h-full overflow-hidden">
            <img
              key={activeReelItem.id}
              src={activeReelItem.src}
              alt={activeReelItem.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transition-opacity duration-500 ${
                reelPlaying ? 'reel-kenburns' : ''
              }`}
            />
          </div>

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0F1F3D]/85 via-[#0F1F3D]/30 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="text-white max-w-xl">
              <div className="flex items-center gap-2 text-xs text-white/80 mb-2">
                <span>Highlight Reel</span>
                <span aria-hidden="true">·</span>
                <span>{activeReelItem.date}</span>
                <span aria-hidden="true">·</span>
                <span>Audio Muted</span>
              </div>
              <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight">
                {activeReelItem.title}
              </h3>
              <p className="mt-1 text-sm text-white/80 line-clamp-2">
                {activeReelItem.caption}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setReelPlaying((p) => !p)}
                aria-label={reelPlaying ? 'Pause highlight reel' : 'Play highlight reel'}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm rounded-lg border border-white/20 transition-colors whitespace-nowrap"
              >
                {reelPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white/90 bg-white/10 backdrop-blur-sm rounded-lg border border-white/15 whitespace-nowrap">
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Muted</span>
              </span>
            </div>
          </div>
        </div>

        {/* Clean Segmented Group Navigation */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#DCE6F5] rounded-lg w-fit mb-12 no-print">
          <button
            type="button"
            onClick={() => setSelectedGroup('All')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              selectedGroup === 'All'
                ? 'bg-white text-[#0F1F3D] shadow-xs'
                : 'text-[#3E5270] hover:text-[#0F1F3D]'
            }`}
          >
            All ({memories.length})
          </button>
          {groupedMemories.map(({ group, items }) => (
            <button
              key={group}
              type="button"
              onClick={() => setSelectedGroup(group)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                selectedGroup === group
                  ? 'bg-white text-[#0F1F3D] shadow-xs'
                  : 'text-[#3E5270] hover:text-[#0F1F3D]'
              }`}
            >
              {group} ({items.length})
            </button>
          ))}
        </div>

        {/* Datewise Visual Archive */}
        {selectedGroup === 'All' ? (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-[#0F1F3D]">
                  Chronological Archive
                </h3>
                <p className="mt-1 text-sm text-[#3E5270]">
                  Every Semester 1 photo and document ordered from 31 July 2026 to end semester.
                </p>
              </div>
              <span className="text-xs font-medium text-[#3E5270] tabular-nums whitespace-nowrap">
                {memories.length} records
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 grid-flow-dense">
              {memories.map((memory, originalIndex) => (
                <button
                  key={memory.id}
                  type="button"
                  onClick={() => setActiveIndex(originalIndex)}
                  className={`card-lift group text-left bg-white rounded-2xl overflow-hidden border border-[#CBD8EC] hover:border-[#1E40AF]/50 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] ${
                    memory.span === 'wide' ? 'md:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden border-b border-[#CBD8EC] ${
                      memory.span === 'wide'
                        ? 'aspect-[4/3] md:aspect-[16/9]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    {memory.secondarySrc ? (
                      <div className="grid grid-cols-2 w-full h-full gap-0.5 bg-white">
                        <MediaImage
                          src={memory.src}
                          alt={memory.title}
                          fallbackTitle={memory.title}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                          <MediaImage
                            src={memory.secondarySrc}
                            alt={memory.secondaryAlt || memory.title}
                            fallbackTitle={memory.title}
                            className={`w-full h-full ${memory.secondaryFit === 'contain' ? 'bg-white p-1.5' : ''}`}
                            imgClassName={`w-full h-full ${
                              memory.secondaryFit === 'contain' ? 'object-contain' : 'object-cover'
                            } group-hover:scale-[1.02] transition-transform duration-300`}
                          />
                      </div>
                    ) : (
                      <MediaImage
                        src={memory.src}
                        alt={memory.title}
                        fallbackTitle={memory.title}
                        className={`w-full h-full ${memory.fit === 'contain' ? 'bg-white p-2.5' : ''}`}
                        imgClassName={`w-full h-full ${
                          memory.fit === 'contain' ? 'object-contain' : 'object-cover'
                        } group-hover:scale-[1.02] transition-transform duration-300`}
                      />
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#3E5270] mb-1.5 tabular-nums">
                        <span className="text-[#1E40AF] font-medium">{memory.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{memory.category}</span>
                      </div>
                      <h4 className="font-display text-base font-semibold text-[#0F1F3D] group-hover:text-[#1E40AF] transition-colors">
                        {memory.title}
                      </h4>
                    </div>
                    <p className="text-sm text-[#3E5270] line-clamp-2 leading-relaxed">
                      {memory.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-16">
            {visibleGroups.map(({ group, items }, groupIdx) => (
              <div
                key={group}
                className={groupIdx > 0 ? 'pt-12 border-t border-[#CBD8EC]' : ''}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-7">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-[#0F1F3D]">
                      {group}
                    </h3>
                    <p className="mt-1 text-sm text-[#3E5270]">
                      {GROUP_DESCRIPTIONS[group]}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#3E5270] tabular-nums whitespace-nowrap">
                    {items.length} {items.length === 1 ? 'record' : 'records'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map(({ memory, originalIndex }) => (
                    <button
                      key={memory.id}
                      type="button"
                      onClick={() => setActiveIndex(originalIndex)}
                      className="card-lift group text-left bg-white rounded-2xl overflow-hidden border border-[#CBD8EC] hover:border-[#1E40AF]/50 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                    >
                      <div className="relative w-full aspect-[4/3] overflow-hidden border-b border-[#CBD8EC]">
                        {memory.secondarySrc ? (
                          <div className="grid grid-cols-2 w-full h-full gap-0.5 bg-white">
                            <MediaImage
                              src={memory.src}
                              alt={memory.title}
                              fallbackTitle={memory.title}
                              className="w-full h-full"
                              imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                            />
                            <MediaImage
                              src={memory.secondarySrc}
                              alt={memory.secondaryAlt || memory.title}
                              fallbackTitle={memory.title}
                              className={`w-full h-full ${memory.secondaryFit === 'contain' ? 'bg-white p-1.5' : ''}`}
                              imgClassName={`w-full h-full ${
                                memory.secondaryFit === 'contain' ? 'object-contain' : 'object-cover'
                              } group-hover:scale-[1.02] transition-transform duration-300`}
                            />
                          </div>
                        ) : (
                          <MediaImage
                            src={memory.src}
                            alt={memory.title}
                            fallbackTitle={memory.title}
                            className={`w-full h-full ${memory.fit === 'contain' ? 'bg-white p-2.5' : ''}`}
                            imgClassName={`w-full h-full ${
                              memory.fit === 'contain' ? 'object-contain' : 'object-cover'
                            } group-hover:scale-[1.02] transition-transform duration-300`}
                          />
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#3E5270] mb-1.5 tabular-nums">
                            <span className="text-[#1E40AF] font-medium">{memory.date}</span>
                            <span aria-hidden="true">·</span>
                            <span>{memory.category}</span>
                          </div>
                          <h4 className="font-display text-base font-semibold text-[#0F1F3D] group-hover:text-[#1E40AF] transition-colors">
                            {memory.title}
                          </h4>
                        </div>
                        <p className="text-sm text-[#3E5270] line-clamp-2 leading-relaxed">
                          {memory.caption}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {activeMemory && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#0F1F3D]/92 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeMemory.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2 text-xs text-white/75 tabular-nums">
                <span>
                  {activeIndex + 1} / {memories.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{getMemoryGroup(activeMemory.category)}</span>
                <span aria-hidden="true">·</span>
                <span>{activeMemory.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close viewer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeMemory.secondarySrc ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-xl overflow-hidden bg-black p-3 max-h-[68vh]">
                <MediaImage
                  src={activeMemory.src}
                  alt={activeMemory.title}
                  fallbackTitle={activeMemory.title}
                  className="w-full max-h-[60vh] bg-black rounded-lg flex items-center justify-center"
                  imgClassName="max-w-full max-h-[60vh] object-contain mx-auto"
                />
                <MediaImage
                  src={activeMemory.secondarySrc}
                  alt={activeMemory.secondaryAlt || activeMemory.title}
                  fallbackTitle={activeMemory.title}
                  className="w-full max-h-[60vh] bg-black rounded-lg flex items-center justify-center"
                  imgClassName="max-w-full max-h-[60vh] object-contain mx-auto"
                />
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden bg-black aspect-[16/10]">
                {activeMemory.type === 'video' ? (
                  <video
                    ref={(el) => {
                      if (el) el.muted = true;
                    }}
                    src={activeMemory.src}
                    controls
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <MediaImage
                    src={activeMemory.src}
                    alt={activeMemory.title}
                    fallbackTitle={activeMemory.title}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-contain bg-black"
                  />
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-semibold">{activeMemory.title}</h3>
                <p className="mt-1 text-sm text-white/75 leading-relaxed">
                  {activeMemory.caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? null : (prev - 1 + memories.length) % memories.length
                    )
                  }
                  aria-label="Previous item"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/25 hover:bg-white/15 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % memories.length))
                  }
                  aria-label="Next item"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/25 hover:bg-white/15 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
