"use client";

import { useState } from "react";
import { studyPlan } from "@/app/data/Planer";
import TimelineLayout from "@/app/components/Timeline";
import WeekBlock from "@/app/components/WeekCard";
import { getGreeting } from "@/app/lib/Greet";
import quotes from "@/app/data/quotes";

export default function Home() {
  // Lazy initial state so no need for useEffect
  const [quote] = useState(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  });

  return (
    <main className="max-w-6xl mx-auto p-8 space-y-32">
      <section>
        <h1 className="text-4xl font-bold">{getGreeting()} Shreya 👋</h1>
        <p className="text-gray-400 mt-2">
          CA Intermediate Study Planner (Jan–April)
        </p>
        {quote && (
          <p className="mt-4 text-lg italic text-indigo-400 max-w-xl">
            &quot;{quote}&quot;
          </p>
        )}
      </section>

      {studyPlan.map((group, i) => (
        <TimelineLayout key={i} title={group.group}>
          {group.dailyStructure && (
            <ul className="mb-6 list-disc ml-6 text-gray-300">
              {group.dailyStructure.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          )}

          {group.weeks.map((w, i) => (
            <WeekBlock key={i} week={w.week} subjects={w.subjects} />
          ))}
        </TimelineLayout>
      ))}
    </main>
  );
}
