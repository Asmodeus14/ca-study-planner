"use client";

import { useState } from "react";

export default function SubjectCard({
  title,
  accent = "emerald",
  topics,
}: {
  title: string;
  accent?: "emerald" | "blue" | "violet" | "amber";
  topics: string[];
}) {
  const [completed, setCompleted] = useState<boolean[]>(
    Array(topics.length).fill(false)
  );

  const done = completed.filter(Boolean).length;
  const progress = Math.round((done / topics.length) * 100);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md shadow-sm hover:shadow-md transition">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold tracking-tight">
          {title}
        </h3>
        <span className="text-xs text-gray-400">
          {done}/{topics.length}
        </span>
      </div>

      {/* Progress */}
      <div className="mb-5">
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className={`h-full rounded-full bg-${accent}-400 transition-all`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-1 text-xs text-gray-400">
          {progress}% completed
        </p>
      </div>

      {/* Topics */}
      <ul className="space-y-3">
        {topics.map((topic, i) => (
          <li
            key={i}
            className="flex items-start gap-3 text-sm"
          >
            {/* Custom checkbox */}
            <button
              onClick={() => {
                const copy = [...completed];
                copy[i] = !copy[i];
                setCompleted(copy);
              }}
              className={`mt-1 h-4 w-4 rounded border transition
                ${
                  completed[i]
                    ? `bg-${accent}-400 border-${accent}-400`
                    : "border-white/20 hover:border-white/40"
                }
              `}
            />

            <span
              className={`leading-relaxed ${
                completed[i]
                  ? "line-through text-gray-500"
                  : "text-gray-200"
              }`}
            >
              {topic}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
