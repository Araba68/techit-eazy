type LearningStage = {
  title: string;
  description: string;
};

type LearningCycleProps = {
  title?: string;
  stages: LearningStage[];
};

export default function LearningCycle({ title = 'The learning cycle', stages }: LearningCycleProps) {
  return (
    <section className="mt-16">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">{title}</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {stages.map((stage) => (
          <div key={stage.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-700">{stage.title}</p>
            <p className="mt-4 text-base leading-7 text-slate-700">{stage.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
