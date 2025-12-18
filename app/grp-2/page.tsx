import SubjectCard from "@/app/components/SubjectCard";

export default function Group2() {
  return (
    <main className="p-8 max-w-6xl mx-auto space-y-10">
      {/* Header */}
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Group 2 – February</h1>
        <p className="text-gray-400">
          Costing, Auditing & FM–Strategic Management
        </p>
      </header>

      {/* Subject Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <SubjectCard
          title="Cost & Management Accounting"
          accent="amber"
          topics={[
            "Cost Basics & Materials",
            "Labour & Overheads",
            "Costing Methods",
            "Marginal & Standard Costing",
            "Budgeting",
            "Full Mock Test",
          ]}
        />

        <SubjectCard
          title="Auditing & Ethics"
          accent="blue"
          topics={[
            "Audit Basics & Planning",
            "Risk, Evidence & Sampling",
            "Audit of Items",
            "Audit Reports",
            "Special Audits",
            "Ethics",
          ]}
        />

        <SubjectCard
          title="FM & Strategic Management"
          accent="emerald"
          topics={[
            "FM Basics & Ratios",
            "Investment Decisions",
            "Capital Structure",
            "Working Capital",
            "Strategic Management",
            "Full Mock Test",
          ]}
        />
      </div>
    </main>
  );
}
