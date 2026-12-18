import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Clock } from 'lucide-react';
import { navigateTo } from '../lib/router';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Pairing & Blend Advice');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-obsidian">
      <section className="border-b border-hairline bg-charcoal">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16">
          <div className="flex items-center gap-3.5 mb-3">
            <span className="w-7 h-px bg-brass" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
              Chicago House
            </span>
          </div>
          <h1 className="font-display uppercase text-5xl sm:text-6xl text-ivory leading-[0.9]">
            CONTACT <span className="text-brass">THE HOUSE.</span>
          </h1>
          <p className="mt-4 font-editorial text-[15px] text-stone max-w-lg">
            Questions about small-batch allocations, private lounge tastings, gift trios, or an
            existing order? Send us a note.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="flex items-start gap-4">
            <MapPin className="w-4 h-4 text-brass mt-1 shrink-0" />
            <div>
              <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ivory">
                House Address
              </h2>
              <p className="mt-1.5 font-editorial text-sm text-stone">
                Chicago, Illinois · Small-Batch Dispatch Room
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="w-4 h-4 text-brass mt-1 shrink-0" />
            <div>
              <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ivory">
                Correspondence
              </h2>
              <p className="mt-1.5 font-editorial text-sm text-stone">concierge@hitmancigars.example</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock className="w-4 h-4 text-brass mt-1 shrink-0" />
            <div>
              <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ivory">
                Response Hours
              </h2>
              <p className="mt-1.5 font-editorial text-sm text-stone">
                Monday – Friday, 10:00 AM – 6:00 PM CST
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-charcoal border border-hairline p-7 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="w-9 h-9 text-brass mx-auto mb-4" strokeWidth={1.5} />
              <h2 className="font-editorial text-2xl text-ivory">Note received.</h2>
              <p className="mt-2 font-editorial text-sm text-stone max-w-sm mx-auto">
                In this prototype storefront, inquiries are recorded locally without sending email.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 px-5 h-10 border border-brass text-brass hover:bg-brass hover:text-obsidian text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pg-contact-name"
                    className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="pg-contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 bg-obsidian border border-hairline focus:border-brass text-sm text-ivory outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pg-contact-email"
                    className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="pg-contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 bg-obsidian border border-hairline focus:border-brass text-sm text-ivory outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="pg-contact-topic"
                  className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="pg-contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3.5 bg-obsidian border border-hairline focus:border-brass text-sm text-ivory outline-none cursor-pointer"
                >
                  <option>Pairing &amp; Blend Advice</option>
                  <option>Private Events &amp; Allocations</option>
                  <option>Order &amp; Shipping Question</option>
                  <option>Retail Partnership</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="pg-contact-msg"
                  className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="pg-contact-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can the house help?"
                  className="w-full p-3.5 bg-obsidian border border-hairline focus:border-brass text-sm text-ivory outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-brass hover:bg-brass-hover text-obsidian text-[11px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                Send Correspondence
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export function ShippingPage() {
  return (
    <div className="bg-obsidian">
      <section className="border-b border-hairline bg-charcoal">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16">
          <div className="flex items-center gap-3.5 mb-3">
            <span className="w-7 h-px bg-brass" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
              Care &amp; Dispatch
            </span>
          </div>
          <h1 className="font-display uppercase text-5xl sm:text-6xl text-ivory leading-[0.9]">
            SHIPPING &amp; <span className="text-brass">RETURNS.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-10 py-16 space-y-12">
        <div className="overflow-x-auto border border-hairline">
          <table className="w-full text-left text-sm">
            <thead className="bg-charcoal border-b border-hairline text-[10px] uppercase tracking-[0.18em] text-brass">
              <tr>
                <th className="py-4 px-5 font-semibold">Method</th>
                <th className="py-4 px-5 font-semibold">Window</th>
                <th className="py-4 px-5 font-semibold text-right">Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline font-editorial text-stone">
              <tr>
                <td className="py-4 px-5 text-ivory">Standard Humidor Pack</td>
                <td className="py-4 px-5">3–5 business days</td>
                <td className="py-4 px-5 text-right text-brass tabular-nums">$9.00 (Free $75+)</td>
              </tr>
              <tr>
                <td className="py-4 px-5 text-ivory">Express Cedar 2-Day</td>
                <td className="py-4 px-5">2 business days</td>
                <td className="py-4 px-5 text-right text-brass tabular-nums">$18.00</td>
              </tr>
              <tr>
                <td className="py-4 px-5 text-ivory">Next-Evening Courier</td>
                <td className="py-4 px-5">Next business day</td>
                <td className="py-4 px-5 text-right text-brass tabular-nums">$32.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-6 font-editorial text-[15.5px] leading-[1.78] text-stone">
          <div>
            <h2 className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-brass mb-2">
              Humidified Packing
            </h2>
            <p>
              Every cigar shipment leaves our Chicago humidor sealed inside an airtight sleeve with
              a fresh 69% RH humidity pack. Upon arrival, we recommend resting cigars inside your
              humidor for 48 hours before cutting.
            </p>
          </div>
          <div>
            <h2 className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-brass mb-2">
              Damaged Arrivals &amp; Returns
            </h2>
            <p>
              Because tobacco is a perishable agricultural product, opened boxes cannot be
              returned. However, if any stick or accessory arrives cracked or damaged in transit,
              contact the house within 48 hours with a photo and we will replace it at no charge.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigateTo('/shop')}
          className="px-6 h-12 bg-brass hover:bg-brass-hover text-obsidian text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
        >
          Return to Collection
        </button>
      </section>
    </div>
  );
}

export function AgePolicyPage() {
  return (
    <div className="bg-obsidian">
      <section className="border-b border-hairline bg-charcoal">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16">
          <div className="flex items-center gap-3.5 mb-3">
            <span className="w-7 h-px bg-brass" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
              Compliance · 21+
            </span>
          </div>
          <h1 className="font-display uppercase text-5xl sm:text-6xl text-ivory leading-[0.9]">
            AGE <span className="text-brass">POLICY.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-10 py-16 space-y-8 font-editorial text-[15.5px] leading-[1.78] text-stone">
        <p>
          Hitman Cigars sells tobacco products exclusively to adults aged 21 years or older in the
          United States, or the legal purchasing age in the destination jurisdiction where higher.
        </p>
        <p>
          In live production fulfillment, every order undergoes independent third-party age
          verification before dispatch and requires an adult signature upon delivery.
        </p>
        <div className="border border-hairline-strong bg-charcoal p-6">
          <p className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] text-brass mb-2">
            Surgeon General Warning
          </p>
          <p className="text-ivory text-sm">
            Cigar smoking can cause cancers of the mouth and throat, even if you do not inhale.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigateTo('/shop')}
          className="px-6 h-12 bg-brass hover:bg-brass-hover text-obsidian text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
        >
          Browse the Collection
        </button>
      </section>
    </div>
  );
}
