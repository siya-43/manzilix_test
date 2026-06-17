import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { collegesApi } from '../lib/api'
import { Spinner, Badge, Card, Input, Select, Button, Empty } from '../components/ui'
import { Search, MapPin, TrendingUp, IndianRupee, Heart, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react'

function CollegeCard({ college, onSave, saved }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all group">
      <div className="h-2 bg-gradient-to-r from-brand to-mint" />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-navy/8 flex items-center justify-center font-syne font-bold text-navy text-sm flex-shrink-0">
            {(college.short_name || college.name)[0]}
          </div>
          <button
            onClick={() => onSave(college.id)}
            className={`p-1.5 rounded-lg transition-all hover:scale-110 ${saved ? 'text-red-500' : 'text-slate-300 hover:text-red-400'}`}
          >
            <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
        <h3 className="font-syne font-bold text-navy text-base leading-tight mb-1 group-hover:text-brand transition-colors">
          {college.name}
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
          <MapPin size={11} />
          {college.city}, {college.state}
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          <Badge color={college.type === 'IIT' ? 'navy' : college.type === 'NIT' ? 'blue' : college.type === 'IIIT' ? 'mint' : 'gray'}>
            {college.type}
          </Badge>
          {college.nirf_rank && <Badge color="orange">NIRF #{college.nirf_rank}</Badge>}
          {college.naac_grade && <Badge color="green">NAAC {college.naac_grade}</Badge>}
        </div>
        <div className="grid grid-cols-2 gap-3 py-3 border-t border-slate-100 mb-4">
          {college.placement_avg_lpa && (
            <div>
              <div className="text-xs text-slate-400 mb-0.5">Avg Package</div>
              <div className="font-semibold text-navy text-sm flex items-center gap-0.5">
                <IndianRupee size={12} />{college.placement_avg_lpa}L
              </div>
            </div>
          )}
          {college.fee_per_year_inr && (
            <div>
              <div className="text-xs text-slate-400 mb-0.5">Fees/Year</div>
              <div className="font-semibold text-navy text-sm flex items-center gap-0.5">
                <IndianRupee size={12} />{(college.fee_per_year_inr / 100000).toFixed(1)}L
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-1 mb-4">
          {college.branches?.slice(0, 3).map(b => (
            <span key={b} className="text-[10px] bg-brand/8 text-brand px-2 py-0.5 rounded-full font-medium">{b}</span>
          ))}
          {college.branches?.length > 3 && (
            <span className="text-[10px] text-slate-400 px-1">+{college.branches.length - 3} more</span>
          )}
        </div>
        <Link to={`/app/colleges/${college.id}`} className="block text-center text-sm font-semibold text-brand border border-brand/20 py-2 rounded-xl hover:bg-brand hover:text-white transition-all">
          View Details →
        </Link>
      </div>
    </Card>
  )
}

export default function Colleges() {
  const [colleges, setColleges] = useState([])
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [savedIds, setSavedIds] = useState(new Set())
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState({ search: '', state: '', type: '', ownership: '' })
  const [debouncedSearch, setDebouncedSearch] = useState('')

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(filters.search), 400)
    return () => clearTimeout(t)
  }, [filters.search])

  useEffect(() => {
    collegesApi.saved().then(r => setSavedIds(new Set(r.data.map(c => c.id)))).catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = { page, per_page: 12 }
    if (debouncedSearch) params.search = debouncedSearch
    if (filters.state) params.state = filters.state
    if (filters.type) params.type = filters.type
    if (filters.ownership) params.ownership = filters.ownership

    collegesApi.list(params).then(r => {
      setColleges(r.data.items)
      setTotal(r.data.total)
      setPages(r.data.pages)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [page, debouncedSearch, filters.state, filters.type, filters.ownership])

  const toggleSave = async (id) => {
    const r = await collegesApi.save(id)
    setSavedIds(prev => {
      const next = new Set(prev)
      r.data.saved ? next.add(id) : next.delete(id)
      return next
    })
  }

  const STATES = ['Andhra Pradesh','Bihar','Delhi','Gujarat','Haryana','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal']
  const TYPES  = ['IIT','NIT','IIIT','deemed','state','private']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-syne font-bold text-3xl text-navy">College Finder</h1>
        <p className="text-slate-500 text-sm mt-1">Browse {total} colleges — filtered for YOU, zero commission bias.</p>
      </div>

      {/* Filters */}
      <Card className="p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search colleges..."
              value={filters.search}
              onChange={e => { setFilters(f => ({ ...f, search: e.target.value })); setPage(1) }}
              className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
            />
          </div>
          <Select value={filters.state} onChange={e => { setFilters(f => ({ ...f, state: e.target.value })); setPage(1) }}>
            <option value="">All States</option>
            {STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </Select>
          <Select value={filters.type} onChange={e => { setFilters(f => ({ ...f, type: e.target.value })); setPage(1) }}>
            <option value="">All Types</option>
            {TYPES.map(t => <option key={t} value={t}>{t.toUpperCase()}</option>)}
          </Select>
          <Select value={filters.ownership} onChange={e => { setFilters(f => ({ ...f, ownership: e.target.value })); setPage(1) }}>
            <option value="">Public & Private</option>
            <option value="public">Government / Public</option>
            <option value="private">Private</option>
          </Select>
        </div>
      </Card>

      {loading ? (
        <div className="flex justify-center py-20"><Spinner size={32} /></div>
      ) : colleges.length === 0 ? (
        <Empty icon={GraduationCap} title="No colleges found" description="Try adjusting your filters." />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {colleges.map(c => (
              <CollegeCard key={c.id} college={c} onSave={toggleSave} saved={savedIds.has(c.id)} />
            ))}
          </div>

          {/* Pagination */}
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
