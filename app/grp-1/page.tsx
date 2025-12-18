import SubjectCard from "@/app/components/SubjectCard";

export default function Group1() {
  return (
    <main className="p-8 max-w-6xl mx-auto space-y-10">
      {/* Header */}
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Group 1 – January</h1>
        <p className="text-gray-400">
          Advanced Accounting, Corporate & Other Laws, Taxation
        </p>
      </header>

      {/* Subject Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <SubjectCard
          title="Advanced Accounting"
          accent="emerald"
          topics={[
            "AS Framework & AS 1–5",
            "AS 7–13",
            "AS 14–20",
            "AS 21–29",
            "Company & Branch Accounts",
            "Full Mock Test",
          ]}
        />

        <SubjectCard
          title="Corporate & Other Laws"
          accent="blue"
          topics={[
            "Incorporation & Prospectus",
            "Share Capital & Debentures",
            "Management & Administration",
            "Audit & Auditors",
            "LLP & Other Laws",
            "Full Mock Test",
          ]}
        />

        <SubjectCard
          title="Taxation"
          accent="violet"
          topics={[
            "Basic Concepts & Residential Status",
            "Salaries & House Property",
            "PGBP & Capital Gains",
            "Other Sources & Deductions",
            "GST",
            "Full Mock Test",
          ]}
        />
      </div>
    </main>
  );
}
