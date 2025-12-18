export default function Revision() {
  return (
    <main className="p-8 max-w-4xl mx-auto space-y-10">
      <h1 className="text-3xl font-bold mb-6">Revision Phase</h1>

      {/* March Revision */}
      <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md shadow-sm">
        <h2 className="text-2xl font-semibold mb-4 text-amber-400">
          March – First Revision
        </h2>
        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>RTP + MTP</li>
          <li>Past 3 attempts</li>
          <li>6 Subject-wise mock tests</li>
        </ul>
      </section>

      {/* April Revision */}
      <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md shadow-sm">
        <h2 className="text-2xl font-semibold mb-4 text-amber-400">
          April – Final Revision
        </h2>
        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>Fast-track notes</li>
          <li>Error log revision</li>
          <li>2 full group mocks</li>
        </ul>
      </section>
    </main>
  );
}
