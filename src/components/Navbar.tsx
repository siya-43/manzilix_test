import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <div>
          <h1 className="text-2xl font-bold text-white">
            Manzilix
          </h1>
        </div>

        {/* <div className="hidden md:flex gap-8 text-slate-300">
          <Link href="/">Home</Link>
          <Link href="/careers">Career Discovery</Link>
          <Link href="/college-finder">College Finder</Link>
          <Link href="/mentors">Mentors</Link>
          <Link href="/resources">Resources</Link>
        </div> */}

        <div className="flex gap-3">
          <Link
            href="/login"
            className="border border-slate-700 px-4 py-2 rounded-lg text-white hover:bg-slate-800 transition"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-700 transition"
          >
            Get Started
          </Link>
        </div>

      </div>
    </nav>
  );
}