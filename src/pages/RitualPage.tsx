import { ArrowRight } from 'lucide-react';
import { STORY_LOUNGE_IMAGE, CRAFT_CEDAR_IMAGE } from '../data/cigars';
import { navigateTo } from '../lib/router';
import { CigarImage } from '../components/BrandMark';

const TIMELINE = [
  {
    year: 'BEHIND THE KIT',
    heading: 'Learning When to Leave Space',
    copy: 'Years on Chicago stages taught Hitman Brooks that the best moments happen between the beats. Restraint, listening, and preparation outlast volume every time.',
  },
  {
    year: 'AFTER THE SET',
    heading: 'The Unhurried Encore',
    copy: 'Once the chairs stacked and the amplifiers cooled, the conversation slowed down. A quiet cigar, a neat pour, and good company became the real reward.',
  },
  {
    year: 'TODAY IN CHICAGO',
    heading: 'A Considered Small-Batch Line',
    copy: 'Four core expressions and one seasonal reserve—no sprawling catalog, no gimmicks. Just well-aged tobacco for evenings you intend to remember.',
  },
];

export function RitualPage() {
  return (
    <div className="bg-obsidian">
      {/* Dramatic Drum Kit Lounge Hero */}
      <section className="relative overflow-hidden bg-obsidian min-h-[500px] lg:min-h-[580px] flex items-center border-b border-hairline">
        <div className="absolute inset-0 pointer-events-none select-none">
          <CigarImage
            src={STORY_LOUNGE_IMAGE}
            alt="Vintage brass drum kit and leather armchair inside a dimly lit Chicago jazz lounge"
            fallbackLabel="BEHIND THE ALIAS"
            className="w-full h-full object-cover object-[72%_center]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #0b0a08 0%, rgba(11,10,8,0.95) 32%, rgba(11,10,8,0.68) 56%, rgba(11,10,8,0.16) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 md:px-10 lg:px-12 py-20">
          <div className="max-w-[540px]">
            <div className="flex items-center gap-3.5 mb-4">
              <span className="w-7 h-px bg-brass" aria-hidden="true" />
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                03 · BEHIND THE ALIAS
              </span>
            </div>
            <h1 className="font-display uppercase text-[clamp(3.2rem,6.5vw,5.4rem)] leading-[0.88] text-ivory">
              <span className="block">NOT A RUSH.</span>
              <span className="block text-brass">A RITUAL.</span>
            </h1>
            <p className="mt-7 font-editorial text-[16px] leading-[1.72] text-stone max-w-[440px]">
              Hitman Brooks made his name behind a drum kit: show up prepared, listen closely, and
              know when to let a moment breathe. Hitman Cigars borrows that point of view for a
              different kind of after-hours pause.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Essay */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-20 lg:py-24 border-b border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
              Chicago Spirit · After-Hours Pace
            </p>
            <h2 className="mt-3 font-editorial text-2xl sm:text-3xl text-ivory leading-snug">
              The name is a wink. The invitation is simple.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6 font-editorial text-[16px] leading-[1.82] text-stone max-w-2xl">
            <p>
              In music, keeping time is never about rushing ahead—it is about anchoring the room so
              everyone else can settle in. That same instinct guides every decision inside the
              Hitman Cigars humidor.
            </p>
            <p>
              Rather than chasing extreme strength or novelty bands, each small-batch blend is
              tuned for poise: easy draw, even burn, and flavors that unfold gradually over forty
              to eighty unhurried minutes.
            </p>
            <p>
              Whether you mark the week with a single creamy Corona on the porch or gather close
              friends around a cedar trio, the goal remains the same—take a breath, settle in, and
              enjoy the time you set aside.
            </p>
          </div>
        </div>
      </section>

      {/* 3-Chapter Chronicle */}
      <section className="bg-charcoal border-b border-hairline py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-hairline">
            {TIMELINE.map((chapter, idx) => (
              <div
                key={chapter.year}
                className={`py-10 md:px-8 ${
                  idx === 0 ? 'md:pl-0' : 'border-t md:border-t-0 md:border-l border-hairline'
                }`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brass">
                  0{idx + 1} · {chapter.year}
                </p>
                <h3 className="mt-3 font-editorial text-2xl text-ivory">{chapter.heading}</h3>
                <p className="mt-4 font-editorial text-sm leading-relaxed text-stone">
                  {chapter.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Split */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <h2 className="font-display uppercase text-4xl sm:text-5xl text-ivory leading-[0.9]">
            START WITH THE <span className="text-brass">FULL LINEUP.</span>
          </h2>
          <p className="mt-5 font-editorial text-[15.5px] leading-relaxed text-stone max-w-md">
            Try the After Hours Sampler to walk through all three tempos—smooth, balanced, and
            bold—in one humidified presentation.
          </p>
          <div className="mt-8 flex flex-wrap gap-5 items-center">
            <button
              type="button"
              onClick={() => navigateTo('/product/after-hours-sampler')}
              className="px-6 h-12 bg-brass hover:bg-brass-hover text-obsidian text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Reserve the Sampler
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/shop')}
              className="inline-flex items-center gap-2 pb-1.5 border-b border-brass/70 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass transition-colors cursor-pointer"
            >
              <span>Browse All Releases</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-charcoal border border-hairline">
          <CigarImage
            src={CRAFT_CEDAR_IMAGE}
            alt="Small-batch Hitman cigars aging inside Spanish cedar humidor"
            fallbackLabel="SMALL BATCH"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}
