type Props = { eyebrow: string; title: string; subtitle?: string };

export default function SectionHeading({ eyebrow, title, subtitle }: Props) {
  return (
    <div className="mx-auto mb-12 max-w-[850px] text-center">
      <p className="text-xl font-semibold text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-bold text-dark md:text-5xl">{title}</h2>
      {subtitle && (
        <p className="mt-6 text-lg leading-8 text-body">{subtitle}</p>
      )}
    </div>
  );
}
