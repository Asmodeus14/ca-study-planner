export default function WeekBlock({
  week,
  subjects,
}: {
  week: string;
  subjects: {
    name: string;
    topics: string[];
    milestone: string;
  }[];
}) {
  return (
    <div className="relative">
      {/* Timeline dot */}
      <div className="absolute -left-[38px] top-4 w-4 h-4 rounded-full bg-emerald-400" />

      <div className="bg-white/10 rounded-xl p-6 space-y-5">
        <h3 className="text-2xl font-semibold">{week}</h3>

        {subjects.map((sub, i) => (
          <div
            key={i}
            className="border border-white/10 rounded-lg p-4"
          >
            <h4 className="font-semibold text-lg">
              {sub.name}
            </h4>

            <ul className="list-disc ml-6 mt-2 text-gray-300">
              {sub.topics.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>

            <p className="mt-2 text-emerald-400">
              🎯 {sub.milestone}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
