import { useState, useEffect, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';
import { CONTACT_EMAIL, MITTI_MITRA_URL, USER_PHOTOS } from '../data/portfolioData';
import MediaImage from './MediaImage';

const MESSAGES_KEY = 'radha_sem1_messages_v1';

interface SavedMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  note: string;
  sentAt: string;
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Peer Networking');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [previewCard, setPreviewCard] = useState<{
    src: string;
    label: string;
    title: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    if (!previewCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCard(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [previewCard]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !note.trim()) {
      setError('Please complete your name, email, and message before sending.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    const record: SavedMessage = {
      id: `msg-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      topic,
      note: note.trim(),
      sentAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(MESSAGES_KEY) || '[]') as SavedMessage[];
      localStorage.setItem(MESSAGES_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // ignore storage errors
    }

    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setNote('');
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white border-t border-[#CBD8EC]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold text-[#1E40AF] mb-3">
                Chapter 06 · Contact &amp; Collaboration
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#0F1F3D] text-balance">
                Connect for projects, research &amp; collaborations
              </h2>
              <p className="mt-4 text-base text-[#3E5270] leading-relaxed">
                Open to connecting with faculty, recruiters, hackathon teammates, and fellow
                students regarding software builds, MittiMitra feedback, and Semester 2
                opportunities.
              </p>
            </div>

            <div className="divide-y divide-[#CBD8EC] border-t border-b border-[#CBD8EC]">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-[#3E5270]">Radhika Aggarwal · Email</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm font-medium text-[#0F1F3D] hover:text-[#1E40AF] transition-colors truncate block"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F1F3D] bg-[#F2F6FC] border border-[#CBD8EC] hover:border-[#0F1F3D] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1E40AF]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#3E5270]">Flagship End-Sem Project</p>
                  <a
                    href={MITTI_MITRA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#0F1F3D] hover:text-[#1E40AF] transition-colors inline-flex items-center gap-1"
                  >
                    <span>MittiMitra (SoilGuard)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <span className="text-xs text-[#3E5270] whitespace-nowrap">Live App</span>
              </div>

              <div className="py-4 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#3E5270]">LinkedIn &amp; Weekly Instagram</p>
                    <p className="text-sm font-medium text-[#0F1F3D]">
                      Verified LinkedIn ·{' '}
                      <a
                        href="https://www.instagram.com/sukun_e_mashaal/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1E40AF] hover:underline underline-offset-2"
                      >
                        @sukun_e_mashaal
                      </a>
                    </p>
                  </div>
                  <span className="text-xs text-[#3E5270] whitespace-nowrap">Sem 1 · 2026</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setPreviewCard({
                      src: USER_PHOTOS.linkedinProfile,
                      label: 'LinkedIn Profile · Verified',
                      title: 'Radhika Aggarwal',
                      caption:
                        'First Year B.Tech CSE Student at Manav Rachna University · Passionate about AI & Software Development',
                    })
                  }
                  className="group w-full rounded-xl overflow-hidden bg-white border border-[#CBD8EC] hover:border-[#1E40AF] p-1.5 transition-colors block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                >
                  <MediaImage
                    src={USER_PHOTOS.linkedinProfile}
                    alt="Radhika Aggarwal verified LinkedIn profile banner"
                    fallbackTitle="Radhika Aggarwal — LinkedIn Profile"
                    className="w-full aspect-[16/7] bg-white rounded-lg"
                    imgClassName="w-full h-full object-contain group-hover:scale-[1.01] transition-transform duration-200"
                  />
                  <p className="px-2 pt-1.5 pb-0.5 text-[11px] font-medium text-[#3E5270] group-hover:text-[#1E40AF] transition-colors">
                    Click to view full LinkedIn profile snapshot
                  </p>
                </button>
              </div>

              <div className="py-4 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#3E5270]">Developer Credentials</p>
                    <p className="text-sm font-medium text-[#0F1F3D]">
                      AWS Builder ID (@aggaradh2008) · AI Studio Passport
                    </p>
                  </div>
                  <span className="text-xs text-[#3E5270] whitespace-nowrap">2026</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setPreviewCard({
                      src: USER_PHOTOS.awsBuilderProfile,
                      label: 'AWS Builder ID · builder.aws.com',
                      title: 'Radhika Aggarwal (@aggaradh2008)',
                      caption: 'Official AWS Builder profile used for cloud learning and Skill Builder pathways.',
                    })
                  }
                  className="group w-full flex items-center gap-3 p-2 rounded-xl bg-white border border-[#CBD8EC] hover:border-[#1E40AF] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                >
                  <MediaImage
                    src={USER_PHOTOS.awsBuilderProfile}
                    alt="AWS Builder ID profile screenshot for @aggaradh2008"
                    fallbackTitle="AWS Builder ID"
                    className="w-12 h-16 rounded-lg overflow-hidden bg-[#0B0C10] border border-[#CBD8EC] shrink-0"
                    imgClassName="w-full h-full object-cover object-top"
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="text-xs font-semibold text-[#1E40AF]">
                      AWS Builder ID · @aggaradh2008
                    </p>
                    <p className="text-xs text-[#3E5270] group-hover:text-[#0F1F3D] transition-colors">
                      Click to view full AWS Builder profile
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 no-print">
            <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#F2F6FC] to-[#E6EEF9] border border-[#CBD8EC] shadow-[0_10px_30px_-14px_rgba(15,36,74,0.14)]">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#1E40AF]/10 text-[#1E40AF] flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F1F3D]">
                    Message saved
                  </h3>
                  <p className="text-sm text-[#3E5270] max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Your note has been saved locally—feel free to
                    also email{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-[#1E40AF] underline underline-offset-2"
                    >
                      {CONTACT_EMAIL}
                    </a>{' '}
                    directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#0F1F3D] bg-white border border-[#CBD8EC] hover:border-[#0F1F3D] rounded-lg transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0F1F3D]">
                      Send an inquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#3E5270]">
                      Peers, faculty mentors, or collaborators can leave a direct note below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#0F1F3D] mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD8EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#0F1F3D] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@college.edu"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD8EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-medium text-[#0F1F3D] mb-1.5">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD8EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    >
                      <option value="Peer Networking">Peer Networking</option>
                      <option value="Hackathon / Project Collaboration">
                        Hackathon / Project Collaboration
                      </option>
                      <option value="MittiMitra Feedback">MittiMitra Feedback</option>
                      <option value="Society / Speaking Opportunity">
                        Society / Speaking Opportunity
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-note" className="block text-xs font-medium text-[#0F1F3D] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-note"
                      rows={4}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Write a brief message..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD8EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF] resize-none"
                    />
                  </div>

                  {error && <p className="text-xs font-medium text-[#B91C1C]">{error}</p>}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F244A] to-[#1E40AF] hover:from-[#1E40AF] hover:to-[#1D4ED8] rounded-lg shadow-sm hover:shadow-md transition-all whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      {previewCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#0F1F3D]/90 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-label={previewCard.title}
          onClick={() => setPreviewCard(null)}
        >
          <div
            className="relative w-full max-w-4xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <p className="text-xs text-white/80">{previewCard.label}</p>
              <button
                type="button"
                onClick={() => setPreviewCard(null)}
                aria-label="Close preview"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-[#0B0C10] p-3 max-h-[75vh] flex items-center justify-center">
              <MediaImage
                src={previewCard.src}
                alt={previewCard.title}
                fallbackTitle={previewCard.title}
                className="w-full max-h-[70vh] flex items-center justify-center"
                imgClassName="max-w-full max-h-[70vh] object-contain mx-auto"
              />
            </div>
            <div className="text-white">
              <h4 className="font-display text-lg font-semibold">{previewCard.title}</h4>
              <p className="text-sm text-white/85 mt-0.5">{previewCard.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
