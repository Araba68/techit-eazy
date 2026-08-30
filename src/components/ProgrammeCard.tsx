type ProgrammeCardProps = {
  label: string;
  name: string;
  summary: string;
  learners: string;
  duration: string;
  format: string;
  outcome: string;
  areas: string[];
};

export default function ProgrammeCard({
  label,
  name,
  summary,
  learners,
  duration,
  format,
  outcome,
  areas,
}: ProgrammeCardProps) {
  return (
    <article className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">{label}</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">{name}</h2>
        </div>
        <span className="inline-flex rounded-full bg-sky-100 px-3 py-2 text-sm font-bold text-sky-700">{format}</span>
      </div>

      <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-700">{summary}</p>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Target learners</p>
          <p className="mt-2 text-lg font-bold text-slate-900">{learners}</p>
        </div>
        <div className="rounded-2xl bg-sky-50 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Duration</p>
          <p className="mt-2 text-lg font-bold text-slate-900">{duration}</p>
        </div>
        <div className="rounded-2xl bg-violet-50 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Learning areas</p>
          <p className="mt-2 text-lg font-bold text-slate-900">{areas[0] ?? 'Practical learning'}</p>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Expected outcome</p>
          <p className="mt-2 text-lg font-bold text-slate-900">{outcome}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {areas.map((area) => (
          <span key={area} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700">
            {area}
          </span>
        ))}
      </div>
    </article>
  );
}
