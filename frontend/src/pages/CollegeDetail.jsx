import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { collegesApi } from '../lib/api'
import { Spinner, Card, Badge, Button } from '../components/ui'
import { MapPin, Globe, Heart, IndianRupee, TrendingUp, Award, ChevronLeft } from 'lucide-react'

export default function CollegeDetail() {
  const { id } = useParams()
  const [college, setCollege] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    collegesApi.get(id).then(r => setCollege(r.data)).finally(() => setLoading(false))
  }, [id])

  const toggleSave = async () => {
    const r = await collegesApi.save(id)
    setSaved(r.data.saved)
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} /></div>
  if (!college) return <div className="text-slate-500 text-center py-20">College not found.</div>

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link to="/app/colleges" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-navy transition-colors">
        <ChevronLeft size={16} /> Back to Colleges
      </Link>

      {/* Hero card */}
      <Card className="overflow-hidden">
        <div className="h-3 bg-gradient-to-r from-brand to-mint" />
        <div className="p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-navy/8 flex items-center justify-center font-syne font-bold text-navy text-xl flex-shrink-0">
                {(college.short_name || college.name)[0]}
              </div>
              <div>
                <h1 className="font-syne font-bold text-2xl text-navy leading-tight">{college.name}</h1>
                {college.short_name && <div className="text-slate-400 text-sm mt-0.5">{college.short_name}</div>}
                <div className="flex items-center gap-1.5 text-sm text-slate-500 mt-1.5">
                  <MapPin size={13} />
                  {college.city}, {college.state}
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge color={college.type === 'IIT' ? 'navy' : 'blue'}>{college.type}</Badge>
                  <Badge color={college.ownership === 'public' ? 'green' : 'gray'}>{college.ownership}</Badge>
                  {college.nirf_rank && <Badge color="orange">NIRF #{college.nirf_rank}</Badge>}
                  {college.naac_grade && <Badge color="mint">NAAC {college.naac_grade}</Badge>}
                  {college.established && <Badge color="gray">Est. {college.established}</Badge>}
                </div>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={toggleSave} className={`p-2.5 rounded-xl border transition-all hover:scale-105 ${saved ? 'border-red-200 text-red-500 bg-red-50' : 'border-slate-200 text-slate-400 hover:text-red-400'}`}>
                <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
              </button>
              {college.website && (
                <a href={college.website} target="_blank" rel="noreferrer"
                  className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:text-brand transition-all hover:border-brand">
                  <Globe size={18} />
                </a>
              )}
            </div>
          </div>
          {college.description && (
            <p className="text-slate-600 text-sm leading-relaxed mt-5 pt-5 border-t border-slate-100">{college.description}</p>
          )}
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Avg Package', value: college.placement_avg_lpa ? `₹${college.placement_avg_lpa}L` : 'N/A', icon: TrendingUp, color: 'text-brand', bg: 'bg-brand/8' },
          { label: 'Highest Package', value: college.placement_highest_lpa ? `₹${college.placement_highest_lpa}Cr` : 'N/A', icon: Award, color: 'text-orange', bg: 'bg-orange/8' },
          { label: 'Placement %', value: college.placement_percent ? `${college.placement_percent}%` : 'N/A', icon: TrendingUp, color: 'text-teal-600', bg: 'bg-mint/10' },
          { label: 'Fee per Year', value: college.fee_per_year_inr ? `₹${(college.fee_per_year_inr / 100000).toFixed(1)}L` : 'N/A', icon: IndianRupee, color: 'text-purple', bg: 'bg-purple/8' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} className="p-4 text-center">
            <div className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
              <Icon size={16} className={color} />
            </div>
            <div className="font-syne font-bold text-xl text-navy">{value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{label}</div>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Branches */}
        <Card className="p-6">
          <h3 className="font-syne font-bold text-navy mb-4">Branches Offered</h3>
          <div className="flex flex-wrap gap-2">
            {college.branches?.map(b => (
              <span key={b} className="text-sm bg-brand/8 text-brand px-3 py-1.5 rounded-full font-medium">{b}</span>
            ))}
          </div>
        </Card>

        {/* Entrance Exams */}
        <Card className="p-6">
          <h3 className="font-syne font-bold text-navy mb-4">Entrance Exams Accepted</h3>
          <div className="flex flex-wrap gap-2">
            {college.entrance_exams?.map(e => (
              <Badge key={e} color="orange">{e}</Badge>
            ))}
          </div>
        </Card>

        {/* Facilities */}
        {college.facilities?.length > 0 && (
          <Card className="p-6">
            <h3 className="font-syne font-bold text-navy mb-4">Facilities</h3>
            <div className="flex flex-wrap gap-2">
              {college.facilities.map(f => <Badge key={f} color="gray">{f}</Badge>)}
            </div>
          </Card>
        )}

        {/* Tags */}
        {college.tags?.length > 0 && (
          <Card className="p-6">
            <h3 className="font-syne font-bold text-navy mb-4">Known For</h3>
            <div className="flex flex-wrap gap-2">
              {college.tags.map(t => <Badge key={t} color="mint">{t}</Badge>)}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
              <span>Hostel: {college.hostel_available ? '✓ Available' : '✗ Not available'}</span>
            </div>
          </Card>
        )}
      </div>

      {/* CTA to find mentor */}
      <Card className="p-6 bg-navy text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-syne font-bold text-lg mb-1">Want insider details about this college?</h3>
            <p className="text-white/60 text-sm">Book a session with a professor from {college.short_name || college.name} or find a mentor who studied here.</p>
          </div>
          <div className="flex gap-3 flex-shrink-0 ml-4">
            <Link to="/app/sessions" className="bg-mint text-navy font-semibold text-sm px-4 py-2.5 rounded-full hover:brightness-105 transition-all whitespace-nowrap">
              Prof Sessions
            </Link>
            <Link to="/app/mentors" className="bg-orange text-white font-semibold text-sm px-4 py-2.5 rounded-full hover:brightness-110 transition-all whitespace-nowrap">
              Find Mentor
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}
