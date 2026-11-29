const features = [
  { title: "Instant Car Services" },
  { title: "24/7 Quality Service" },
  { title: "Easy Customer Service" },
  { title: "Quality Cost Service" },
];

const para =
  "There Are Many Variations Of Passages Of Lorem Ipsum Available, But The Majority Have Suffered Alteration In Some Form, By Injected Humour, Or Randomised Words Which Don't Look Even Slightly Believable. If You Are Going To Use A Passage Of Lorem Ipsum, You Need To Be Sure There Isn't Anything Embarrassing Hidden In The Middle Of Text.";

export default function ServiceOverview() {
  return (
    <div>
      <img
        src="/images/service-details-1.jpg"
        alt="Car engine service"
        className="h-[320px] w-full rounded-xl object-cover md:h-[500px]"
      />

      <h2 className="mt-10 text-4xl font-bold text-dark">Unique Car Engine Service</h2>
      <p className="mt-6 text-lg leading-8 text-body">{para}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-lg border-t-2 border-primary bg-soft px-8 py-8"
          >
            <h3 className="text-2xl font-bold text-dark/80">{f.title}</h3>
            <p className="mt-3 text-lg leading-8 text-body">
              It Uses A Dictionary Of Over 200 Latin Words, Combined With A Model
              Sentence Structures.
            </p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-lg leading-8 text-body">{para}</p>
    </div>
  );
}
