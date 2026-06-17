import { useEffect, useState } from 'react'
import { sessionsApi } from '../lib/api'
import { Spinner, Card, Badge, Button, Alert, Empty } from '../components/ui'
import { Video, Calendar, Clock, Users, ChevronLeft, ChevronRight, CheckCircle2, BookOpen } from 'lucide-react'
import { format, isPast } from 'date-fns'

function SessionCard({ session, onRegister, onCancel, registered, loading }) {
  const full = session.registered_count >= session.max_students
  const past = isPast(new Date(session.scheduled_at))

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all">
      <div className="h-1.5 bg-gradient-to-r from-purple to-brand" />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <h3 className="font-syne font-bold text-navy text-base leading-tight mb-1">{session.title}</h3>
            <div className="flex items-center gap-2 flex-wrap">
              {session.college_name && <Badge color="navy">{session.college_name}</Badge>}
              {session.department && <Badge color="gray">{session.department}</Badge>}
              {session.is_free && <Badge color="green">Free</Badge>}
            </div>
          </div>
          {registered && (
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 size={16} className="text-emerald-600" />
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-sm text-slate-600 mb-1">
          <span className="font-medium">Prof. {session.professor_name}</span>
        </div>

        {session.description && (
          <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2">{session.description}</p>
        )}

        <div className="grid grid-cols-2 gap-3 py-3 border-t border-slate-100 mb-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar size={13} className="text-brand" />
            {format(new Date(session.scheduled_at), 'dd MMM yyyy')}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock size={13} className="text-orange" />
            {format(new Date(session.scheduled_at), 'h:mm a')} · {session.duration_minutes}min
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Users size={13} className="text-purple" />
            {session.registered_count}/{session.max_students} registered
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            {full ? <span className="text-red-500 font-medium">Session Full</span>
              : <span className="text-emerald-600 font-medium">{session.spots_left} spots left</span>}
          </div>
        </div>

        {session.topics?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {session.topics.map(t => (
              <span key={t} className="text-[11px] bg-brand/8 text-brand px-2 py-0.5 rounded-full">{t}</span>
            ))}
          </div>
        )}

        {past ? (
          <div className="text-center py-2 text-xs text-slate-400">This session has ended</div>
        ) : registered ? (
          <div className="flex gap-2">
            {session.meet_link && (
              <a href={session.meet_link} target="_blank" rel="noreferrer"
                className="flex-1 block text-center text-sm font-semibold bg-brand text-white py-2 rounded-xl hover:brightness-110 transition-all">
                Join Meeting →
              </a>
            )}
            <button onClick={() => onCancel(session.id)} disabled={loading}
              className="px-3 py-2 text-xs text-slate-400 hover:text-red-500 border border-slate-200 rounded-xl transition-all">
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => onRegister(session.id)}
            disabled={full || loading}
            className="w-full text-center text-sm font-semibold text-brand border border-brand/20 py-2 rounded-xl hover:bg-brand hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {full ? 'Session Full' : 'Register Free →'}
          </button>
        )}
      </div>
    </Card>
  )
}

export default function Sessions() {
  const [sessions, setSessions] = useState([])
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [registeredIds, setRegisteredIds] = useState(new Set())
  const [actionLoading, setActionLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [tab, setTab] = useState('upcoming') // upcoming | mine

  useEffect(() => {
    sessionsApi.myBookings()
      .then(r => setRegisteredIds(new Set(r.data.map(s => s.id))))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (tab === 'mine') return
    setLoading(true)
    sessionsApi.list({ page, per_page: 9, upcoming_only: true })
      .then(r => {
        setSessions(r.data.items)
        setTotal(r.data.total)
        setPages(r.data.pages)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [page, tab])

  useEffect(() => {
    if (tab !== 'mine') return
    setLoading(true)
    sessionsApi.myBookings()
      .then(r => {
        setSessions(r.data)
        setRegisteredIds(new Set(r.data.map(s => s.id)))
        setTotal(r.data.length)
        setPages(1)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [tab])

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleRegister = async (id) => {
    setActionLoading(true)
    try {
      const r = await sessionsApi.register(id)
      setRegisteredIds(prev => new Set([...prev, id]))
      showToast(r.data.message || 'Successfully registered!')
    } catch (err) {
      showToast(err.response?.data?.detail || 'Registration failed.', 'error')
    } finally {
      setActionLoading(false)
    }
  }

  const handleCancel = async (id) => {
    if (!confirm('Cancel your registration for this session?')) return
    setActionLoading(true)
    try {
      await sessionsApi.cancel(id)
      setRegisteredIds(prev => { const s = new Set(prev); s.delete(id); return s })
      if (tab === 'mine') setSessions(prev => prev.filter(s => s.id !== id))
      showToast('Registration cancelled.')
    } catch {
      showToast('Failed to cancel.', 'error')
    } finally {
      setActionLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-syne font-bold text-3xl text-navy">Professor Sessions</h1>
        <p className="text-slate-500 text-sm mt-1">
          Live Q&A with real college faculty — free, honest, no brochure spin.
        </p>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl shadow-xl text-sm font-semibold animate-fade-up ${
          toast.type === 'error' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'
        }`}>
          {toast.msg}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 w-fit">
        {[['upcoming', 'Upcoming Sessions'], ['mine', 'My Registrations']].map(([key, label]) => (
          <button key={key} onClick={() => { setTab(key); setPage(1) }}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
              tab === key ? 'bg-white text-navy shadow-sm' : 'text-slate-500 hover:text-navy'
            }`}>
            {label}
            {key === 'mine' && registeredIds.size > 0 && (
              <span className="ml-2 bg-brand text-white text-xs px-1.5 py-0.5 rounded-full">{registeredIds.size}</span>
            )}
          </button>
        ))}
      </div>

      {/* Info banner */}
      {tab === 'upcoming' && (
        <div className="bg-purple/5 border border-purple/15 rounded-xl p-4 flex items-start gap-3">
          <BookOpen size={18} className="text-purple flex-shrink-0 mt-0.5" />
          <p className="text-sm text-slate-600">
            <strong className="text-navy">All sessions are free.</strong> Register to get the Google Meet link.
            Ask professors about placements, curriculum, labs, and campus life — real answers, not marketing.
          </p>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><Spinner size={32} /></div>
      ) : sessions.length === 0 ? (
        <Empty
          icon={Video}
          title={tab === 'mine' ? "No registered sessions" : "No upcoming sessions"}
          description={tab === 'mine' ? "Register for sessions to see them here." : "Check back soon for new professor sessions."}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sessions.map(s => (
              <SessionCard
                key={s.id}
                session={s}
                onRegister={handleRegister}
                onCancel={handleCancel}
                registered={registeredIds.has(s.id)}
                loading={actionLoading}
              />
            ))}
          </div>

          {tab === 'upcoming' && pages > 1 && (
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
