import Link from "next/link";
export default function CTA() {
  return (
    <section className="py-28">
      <div className="max-w-5xl mx-auto px-6">

        <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 rounded-3xl p-12 text-center">

          <h2 className="text-5xl font-bold mb-6">
            Ready to Find
            <span className="text-blue-500"> Your Direction?</span>
          </h2>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            Discover careers, colleges, and opportunities that truly match
            your interests, skills, and goals.
          </p>

          <Link
            href="/login"
            className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition"
          >
            Start Free Assessment
          </Link>

        </div>

      </div>
    </section>
  );
}