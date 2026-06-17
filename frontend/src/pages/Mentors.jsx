import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { mentorsApi } from '../lib/api'
import { Spinner, Card, Badge, StarRating, Empty, Select, Input } from '../components/ui'
import { Search, Users, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'

function MentorCard({ mentor }) {
  return (
    <Card className="p-5 hover:shadow-lg hover:-translate-y-1 transition-all group">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand to-purple flex items-center justify-center text-white font-syne font-bold text-lg flex-shrink-0">
          {mentor.full_name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-syne font-bold text-navy text-base leading-tight group-hover:text-brand transition-colors">{mentor.full_name}</h3>
              {mentor.is_verified && (
                <div className="flex items-center gap-1 text-xs text-teal-600 font-medium mt-0.5">
                  <CheckCircle2 size={11} /> Verified Mentor
                </div>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-syne font-bold text-navy">₹{mentor.session_price_inr}</div>
              <div className="text-xs text-slate-400">/session</div>
            </div>
          </div>
          <StarRating rating={mentor.rating} />
          <div className="text-xs text-slate-400 mt-0.5">{mentor.total_reviews} reviews · {mentor.total_sessions} sessions</div>
        </div>
      </div>

      {mentor.bio && <p className="text-sm text-slate-600 leading-relaxed mb-3 line-clamp-2">{mentor.bio}</p>}

      <div className="space-y-2 mb-4">
        {mentor.education?.[0] && (
          <div className="text-xs text-slate-500">
            🎓 {mentor.education[0].degree} — {mentor.education[0].college}
          </div>
        )}
        {mentor.work_experience?.[0] && (
          <div className="text-xs text-slate-500">
            💼 {mentor.work_experience[0].role} @ {mentor.work_experience[0].company}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {mentor.specializations?.slice(0, 3).map(s => (
          <Badge key={s} color="blue">{s}</Badge>
        ))}
      </div>

      <div className="flex gap-2">
        {mentor.free_intro_available && (
          <Badge color="green" className="text-xs">Free intro available</Badge>
        )}
      </div>

      <Link to={`/app/mentors/${mentor.id}`}
        className="mt-4 block text-center text-sm font-semibold text-brand border border-brand/20 py-2 rounded-xl hover:bg-brand hover:text-white transition-all">
        View & Book →
      </Link>
    </Card>
  )
}

export default function Mentors() {
  const [mentors, setMentors] = useState([])
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [dSearch, setDSearch] = useState('')
  const [stream, setStream] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  useEffect(() => {
    const t = setTimeout(() => setDSearch(search), 400)
    return () => clearTimeout(t)
  }, [search])

  useEffect(() => {
    setLoading(true)
    const params = { page, per_page: 9 }
    if (dSearch) params.search = dSearch
    if (stream) params.stream = stream
    if (maxPrice) params.max_price = parseInt(maxPrice)

    mentorsApi.list(params).then(r => {
      setMentors(r.data.items)
      setTotal(r.data.total)
      setPages(r.data.pages)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [page, dSearch, stream, maxPrice])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-syne font-bold text-3xl text-navy">Find a Mentor</h1>
        <p className="text-slate-500 text-sm mt-1">Connect with verified experts who've walked this path — {total} mentors available.</p>
      </div>

      {/* Filters */}
      <Card className="p-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative sm:col-span-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search mentors..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
              className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
            />
          </div>
          <Select value={stream} onChange={e => { setStream(e.target.value); setPage(1) }}>
            <option value="">All Streams</option>
            <option value="engineering">Engineering / JEE</option>
            <option value="medical">Medical / NEET</option>
            <option value="design">Design</option>
            <option value="commerce">Commerce</option>
            <option value="law">Law / CLAT</option>
            <option value="MBA">MBA</option>
          </Select>
          <Select value={maxPrice} onChange={e => { setMaxPrice(e.target.value); setPage(1) }}>
            <option value="">Any Price</option>
            <option value="499">Under ₹499</option>
            <option value="799">Under ₹799</option>
            <option value="999">Under ₹999</option>
            <option value="1500">Under ₹1500</option>
          </Select>
        </div>
      </Card>

      {loading ? (
        <div className="flex justify-center py-20"><Spinner size={32} /></div>
      ) : mentors.length === 0 ? (
        <Empty icon={Users} title="No mentors found" description="Try adjusting your filters." />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {mentors.map(m => <MentorCard key={m.id} mentor={m} />)}
          </div>
          {pages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-40 transition-all">
                <ChevronLeft size={16} />
              </button>
              <span className="text-sm text-slate-600 px-4">Page {page} of {pages}</span>
              <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}
                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-40 transition-all">
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
