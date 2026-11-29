import { Play } from "lucide-react";

const steps = [
  { n: "01", title: "STEP ONE" },
  { n: "02", title: "STEP TWO" },
  { n: "03", title: "STEP THREE" },
];

export default function ProcessSteps() {
  return (
    <div>
      <h2 className="text-4xl font-bold text-dark">3 Simple Steps to Process</h2>
      <p className="mt-6 text-lg leading-8 text-body">
        There Are Many Variations Of Passages Of Lorem Ipsum Available, But The
        Majority Have Suffered Alteration In Some Form, By Injected Humour, Or
        Randomised Words Which Don't Look Even Slightly Believable. If You Are
        Going To Use A Passage Of Lorem Ipsum, You Need To Be Sure There Isn't
        Anything Embarrassing Hidden In The Middle Of Text.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {steps.map((s) => (
          <div
            key={s.n}
            className="rounded-xl border border-card-border bg-white px-6 py-10 text-center"
          >
            <div className="mx-auto flex size-[104px] items-center justify-center rounded-full bg-primary/10">
              <span className="flex size-[70px] items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
                {s.n}
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-bold text-dark">{s.title}</h3>
            <p className="mt-4 text-lg leading-8 text-body">
              It Uses A Dictionary Of Over 200 .
            </p>
          </div>
        ))}
      </div>

      <div className="relative mt-10 overflow-hidden rounded-xl">
        <img
          src="/images/process-video.jpg"
          alt="Mechanic in a workshop"
          className="h-[320px] w-full object-cover md:h-[500px]"
        />
        <button
          type="button"
          aria-label="Play video"
          className="absolute left-1/2 top-1/2 flex size-[124px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-primary text-primary transition hover:bg-primary hover:text-white"
        >
          <Play size={52} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
