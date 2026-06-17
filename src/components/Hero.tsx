import Link from "next/link";
export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div>
          <h1 className="text-6xl font-bold leading-tight">
            Find the Right Career,
            <br />
            Branch & College
            <span className="text-blue-500"> with Confidence</span>
          </h1>

          <p className="text-slate-400 mt-6 text-xl max-w-2xl">
            AI-powered career guidance, expert mentorship,
            and real-world college insights.
          </p>

          <p className="mt-4 text-cyan-400 text-lg">
            हर कदम मंज़िल की तरफ
          </p>

          <div className="flex gap-4">
            <Link
              href="/login"
              className="bg-blue-600 px-6 py-3 rounded-xl text-white font-medium hover:bg-blue-700 transition"
            >
              Take Assessment
            </Link>

            <Link
              href="/login"
              className="border border-blue-500 px-6 py-3 rounded-xl text-white font-medium hover:bg-blue-500/10 transition"
            >
              Book Counselling
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

          <h3 className="text-2xl font-bold mb-6">
            AI Career Match
          </h3>

          <div className="space-y-6">

            <div>
              <div className="flex justify-between mb-2">
                <span>Technology</span>
                <span>92%</span>
              </div>

              <div className="h-3 bg-slate-800 rounded-full">
                <div className="h-3 bg-blue-500 rounded-full w-[92%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Research</span>
                <span>84%</span>
              </div>

              <div className="h-3 bg-slate-800 rounded-full">
                <div className="h-3 bg-cyan-500 rounded-full w-[84%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Business</span>
                <span>76%</span>
              </div>

              <div className="h-3 bg-slate-800 rounded-full">
                <div className="h-3 bg-purple-500 rounded-full w-[76%]"></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}