export default function TimelineLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative pl-12 pb-24">
      {/* Vertical Line (limited to section) */}
      <div className="absolute left-5 top-0 bottom-0 w-[2px] bg-white/10" />

      {/* Sticky Section Header */}
      <div className="sticky top-24 bg-black/80 backdrop-blur z-10 py-2">
        <h2 className="text-3xl font-bold">{title}</h2>
      </div>

      {/* Section Content */}
      <div className="mt-8 space-y-6">
        {children}
      </div>
    </section>
  );
}
