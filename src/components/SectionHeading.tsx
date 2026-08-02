type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-7 max-w-3xl">
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-red-400">{eyebrow}</p>}

      <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">{title}</h2>

      {description && <p className="mt-3 leading-7 text-slate-400">{description}</p>}
    </div>
  );
}
