import { FormEvent, useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export type InfoModalType = 'contact' | 'age' | 'shipping' | null;

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSent(false);
    if (!type) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [type, onClose]);

  if (!type) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-obsidian border border-hairline-strong p-7 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-stone hover:text-brass transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {type === 'contact' && (
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-brass">
              Chicago House
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase text-ivory">Contact the House</h2>
            <p className="mt-2 font-editorial text-sm text-stone">
              Questions on pairings, private events, or small-batch allocations? Drop a note.
            </p>

            {sent ? (
              <div className="mt-6 py-8 border-t border-hairline text-center">
                <CheckCircle2 className="w-8 h-8 text-brass mx-auto mb-3" strokeWidth={1.5} />
                <p className="font-editorial text-lg text-ivory">Note received.</p>
                <p className="mt-1 text-xs text-ash">
                  In this prototype preview, inquiries are simulated locally.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you are looking for"
                    className="w-full p-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-11 bg-brass hover:bg-brass-hover text-obsidian text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        )}

        {type === 'age' && (
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-brass">
              Policy · 21+
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase text-ivory">Age Policy</h2>
            <div className="mt-5 space-y-4 font-editorial text-sm leading-relaxed text-stone">
              <p>
                Hitman Cigars is intended strictly for adults aged 21 years or older in the United
                States, or the legal tobacco purchasing age in your jurisdiction.
              </p>
              <p>
                All live orders require independent third-party age verification at checkout and
                adult signature upon delivery.
              </p>
              <p className="pt-4 border-t border-hairline text-xs text-ash">
                SURGEON GENERAL WARNING: Cigar smoking can cause cancers of the mouth and throat,
                even if you do not inhale.
              </p>
            </div>
          </div>
        )}

        {type === 'shipping' && (
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-brass">
              Care & Dispatch
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase text-ivory">
              Shipping &amp; Returns
            </h2>
            <div className="mt-5 space-y-4 font-editorial text-sm leading-relaxed text-stone">
              <p>
                Every single stick, trio, and box ships sealed with a 69% RH humidity pack to keep
                the wrapper supple from our Chicago humidor to your table.
              </p>
              <p>
                Orders over $75 qualify for complimentary standard shipping. Standard orders ship
                for a flat $9 rate within two business days.
              </p>
              <p>
                If a package arrives damaged in transit, contact the house within 48 hours with a
                photo and we will replace it promptly.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
