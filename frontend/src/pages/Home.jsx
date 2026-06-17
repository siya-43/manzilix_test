import { Link } from 'react-router-dom'
import { ArrowRight, Brain, GraduationCap, Users, Video, CheckCircle2, Star } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-navy text-white font-sans">
      {/* NAV */}
      <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand to-purple flex items-center justify-center font-syne font-bold text-sm">M</div>
          <span className="font-syne font-bold text-xl">Manzilix</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#how" className="hover:text-white transition-colors">How It Works</a>
          <a href="#why" className="hover:text-white transition-colors">Why Us</a>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm text-white/70 hover:text-white transition-colors">Sign in</Link>
          <Link to="/register" className="bg-orange text-white text-sm font-semibold px-4 py-2 rounded-full hover:brightness-110 transition-all shadow-lg shadow-orange/30">
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-28 text-center">
        <div className="inline-flex items-center gap-2 bg-mint/10 border border-mint/20 text-mint text-xs font-semibold px-4 py-2 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
          AI-Powered Career Counselling Platform
        </div>
        <h1 className="font-syne font-bold text-5xl md:text-7xl leading-[1.05] mb-6">
          Find Your<br />
          <span className="bg-gradient-to-r from-mint via-brand to-purple bg-clip-text text-transparent">
            Manzil.
          </span>
        </h1>
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Stop guessing which branch or college is right for you. Manzilix uses AI to understand your unique interests and connects you with real mentors and college professors.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register" className="inline-flex items-center gap-2 bg-orange text-white font-semibold px-8 py-4 rounded-full hover:brightness-110 transition-all shadow-xl shadow-orange/30 text-base">
            Start Your Journey <ArrowRight size={18} />
          </Link>
          <a href="#how" className="inline-flex items-center gap-2 bg-white/8 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/14 transition-all border border-white/10 text-base">
            See How It Works
          </a>
        </div>
        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-10 mt-16 pt-10 border-t border-white/10">
          {[['100%','Unbiased Recommendations'],['AI','Driven Assessments'],['Live','Professor Sessions'],['1:1','Expert Mentorship']].map(([val, label]) => (
            <div key={val} className="text-center">
              <div className="font-syne font-bold text-3xl text-white">{val}</div>
              <div className="text-white/45 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-white text-navy py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-orange text-xs font-bold tracking-widest uppercase mb-3">The Solution</div>
            <h2 className="font-syne font-bold text-4xl mb-4">Everything a Student Needs</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Four pillars that turn confusion into a clear, confident path forward.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Brain,         color: 'bg-orange/10 text-orange',  num: '01', title: 'AI Interest Assessment',     desc: 'Answer smart questions about your interests, strengths, and learning style. Our AI maps you to the perfect branch and career with precision — not generic advice.' },
              { icon: GraduationCap, color: 'bg-brand/10 text-brand',    num: '02', title: 'Unbiased College Finder',     desc: 'Zero paid partnerships with colleges. Every recommendation is based purely on your profile and goals — nationwide database, no commission bias, ever.' },
              { icon: Users,         color: 'bg-mint/15 text-teal-600',   num: '03', title: '1-on-1 Expert Mentorship',   desc: 'Connect with verified counsellors who have real experience. Get a personalised roadmap, exam strategy, and weekly accountability — not a sales pitch.' },
              { icon: Video,         color: 'bg-purple/10 text-purple',   num: '04', title: 'Live Professor Sessions',    desc: 'Join live sessions with actual college faculty. Ask anything about placements, campus culture, curriculum — know the truth before you commit four years.' },
            ].map(({ icon: Icon, color, num, title, desc }) => (
              <div key={num} className="border border-slate-100 rounded-2xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all group">
                <div className="flex items-start gap-5">
                  <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <div className="text-slate-300 font-syne font-bold text-3xl leading-none mb-3 group-hover:text-slate-200 transition-colors">{num}</div>
                    <h3 className="font-syne font-bold text-xl text-navy mb-2">{title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-brand text-xs font-bold tracking-widest uppercase mb-3">Your Journey</div>
            <h2 className="font-syne font-bold text-4xl text-navy mb-4">From Confused to Confident</h2>
            <p className="text-slate-500 text-lg">A clear, guided path in 5 simple steps.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-0 relative">
            <div className="hidden md:block absolute top-6 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand to-mint z-0" />
            {[
              ['1','Sign Up','Create your profile with interests and stream.','bg-brand'],
              ['2','AI Assessment','Complete the smart interest questionnaire.','bg-orange'],
              ['3','Get Matched','AI recommends branches and colleges for you.','bg-mint'],
              ['4','Book Mentor','1-on-1 session with a verified expert.','bg-purple'],
              ['5','Prof Sessions','Live Q&A with college faculty.','bg-amber-500'],
            ].map(([n, title, desc, bg]) => (
              <div key={n} className="flex-1 flex flex-col items-center text-center px-4 relative z-10">
                <div className={`w-12 h-12 ${bg} rounded-full flex items-center justify-center font-syne font-bold text-white text-lg shadow-lg mb-4`}>{n}</div>
                <div className="font-syne font-bold text-navy mb-1">{title}</div>
                <div className="text-slate-500 text-sm leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="bg-navy py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-mint text-xs font-bold tracking-widest uppercase mb-3">Why Manzilix</div>
              <h2 className="font-syne font-bold text-4xl mb-5">Built for Students.<br/>Not for Commissions.</h2>
              <p className="text-white/60 leading-relaxed mb-8">Traditional counsellors earn commission from colleges — so they push partner colleges, not the right ones. Manzilix has zero financial ties with any college. Ever.</p>
              <div className="space-y-3">
                {[
                  'No commission-based referrals — ever',
                  'AI tailors every recommendation to your profile',
                  'Direct access to professors at target colleges',
                  'Verified mentors with real industry backgrounds',
                  'Fully online — accessible from anywhere in India',
                ].map(item => (
                  <div key={item} className="flex items-center gap-3 text-white/80 text-sm">
                    <CheckCircle2 size={16} className="text-mint flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Link to="/register" className="mt-8 inline-flex items-center gap-2 bg-orange text-white font-semibold px-7 py-3.5 rounded-full hover:brightness-110 transition-all shadow-lg shadow-orange/30">
                Start Free — No Credit Card <ArrowRight size={16} />
              </Link>
            </div>
            {/* Comparison table */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-3 text-sm">
                <div className="p-4 font-semibold text-white/50 border-b border-white/10">Feature</div>
                <div className="p-4 font-semibold text-red-400 border-b border-white/10 bg-red-400/5">Others</div>
                <div className="p-4 font-semibold text-mint border-b border-white/10 bg-mint/5">Manzilix</div>
                {[
                  ['College Selection','Partner only','All colleges'],
                  ['Advice Basis','Commission','Merit only'],
                  ['Personalisation','Generic','AI-tailored'],
                  ['College Reality','Brochure','Prof sessions'],
                  ['Support','One-time','Ongoing'],
                ].map(([feat, bad, good]) => (
                  <>
                    <div key={feat} className="p-4 text-white/60 text-sm border-b border-white/6">{feat}</div>
                    <div className="p-4 text-red-400 text-sm border-b border-white/6 bg-red-400/3">✗ {bad}</div>
                    <div className="p-4 text-mint text-sm border-b border-white/6 bg-mint/3 font-medium">✓ {good}</div>
                  </>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-navy to-slate-950 py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-syne font-bold text-5xl mb-4">Har Kadam,<br /><span className="text-mint">Manzil Ki Taraf.</span></h2>
          <p className="text-white/50 text-lg mb-10">Every step, towards the destination. Start your journey today — it's completely free.</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-orange text-white font-semibold px-10 py-4 rounded-full hover:brightness-110 transition-all shadow-xl shadow-orange/30 text-lg">
            Get Started Free <ArrowRight size={20} />
          </Link>
          <div className="text-white/25 text-sm mt-6">No credit card · Free AI assessment · manzilix.com</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-white/6 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand to-purple flex items-center justify-center font-syne font-bold text-xs text-white">M</div>
            <span className="font-syne font-bold text-white">Manzilix</span>
          </div>
          <div className="text-white/25 text-sm">© 2025 Manzilix. Har kadam, manzil ki taraf.</div>
          <div className="flex gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/70 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
