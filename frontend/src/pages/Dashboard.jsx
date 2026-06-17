import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { dashboardApi } from '../lib/api'
import { Spinner, Card, Badge, ProgressSteps } from '../components/ui'
import { Brain, GraduationCap, Users, Video, ArrowRight, CalendarDays, BookOpen, MapPin } from 'lucide-react'
import { format } from 'date-fns'

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    dashboardApi.get().then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} /></div>
  if (!data) return null

  const { user, progress, assessment_result, upcoming_mentor_session, upcoming_professor_session, steps_completed } = data

  const steps = [
    { label: 'Registered', done: steps_completed.registered },
    { label: 'AI Assessment', done: steps_completed.assessment },
    { label: 'Save Colleges', done: steps_completed.colleges_browsed },
    { label: 'Book Mentor', done: steps_completed.mentor_booked },
    { label: 'Prof Session', done: steps_completed.professor_session },
  ]

  const doneCount = Object.values(steps_completed).filter(Boolean).length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-syne font-bold text-3xl text-navy">
          Welcome back, {user.full_name.split(' ')[0]}! 👋
        </h1>
        <p className="text-slate-500 mt-1">
          {user.city && <span className="inline-flex items-center gap-1"><MapPin size={13} />{user.city}</span>}
          {user.class_year && <span className="ml-3">Class {user.class_year}</span>}
          {user.stream && <span className="ml-2 capitalize">· {user.stream}</span>}
        </p>
      </div>

      {/* Journey progress */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-syne font-bold text-lg text-navy">Your Journey</h2>
            <p className="text-sm text-slate-500 mt-0.5">{doneCount} of 5 steps completed</p>
          </div>
          <div className="text-right">
            <div className="font-syne font-bold text-2xl text-brand">{Math.round(doneCount / 5 * 100)}%</div>
            <div className="text-xs text-slate-400">Complete</div>
          </div>
        </div>
        <ProgressSteps steps={steps} />
      </Card>

      {/* Quick actions */}
      {!steps_completed.assessment && (
        <div className="bg-gradient-to-r from-navy to-brand rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-syne font-bold text-xl mb-1">Take the AI Assessment</div>
              <p className="text-white/70 text-sm">Discover which branches and colleges match your interests in a 5-minute chat.</p>
            </div>
            <Link to="/app/assessment" className="flex-shrink-0 bg-orange text-white font-semibold px-5 py-2.5 rounded-full hover:brightness-110 transition-all shadow-lg shadow-orange/30 ml-4 inline-flex items-center gap-2">
              Start Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}

      {/* AI Result if done */}
      {assessment_result && (
        <Card className="p-6 border-l-4 border-l-mint">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-mint/15 flex items-center justify-center flex-shrink-0">
              <Brain size={20} className="text-teal-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-syne font-bold text-navy mb-1">Your AI Assessment Result</h3>
              <p className="text-sm text-slate-600 mb-3">{assessment_result.summary}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {assessment_result.recommended_branches?.slice(0, 3).map(b => (
                  <span key={b.branch} className="inline-flex items-center gap-1.5 bg-brand/8 text-brand text-xs font-semibold px-3 py-1.5 rounded-full">
                    {b.branch}
                    <span className="bg-brand text-white text-[10px] px-1.5 py-0.5 rounded-full">{b.match_percent}%</span>
                  </span>
                ))}
              </div>
              <Link to="/app/assessment" className="text-sm text-brand font-semibold hover:underline inline-flex items-center gap-1">
                View full result <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </Card>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Colleges Saved', value: progress.colleges_saved, icon: GraduationCap, color: 'text-brand', bg: 'bg-brand/8', link: '/app/colleges' },
          { label: 'Mentor Sessions', value: progress.mentor_sessions_done, icon: Users, color: 'text-orange', bg: 'bg-orange/8', link: '/app/mentors' },
          { label: 'Prof Sessions', value: progress.professor_sessions_done, icon: Video, color: 'text-purple', bg: 'bg-purple/8', link: '/app/sessions' },
          { label: 'Branches Shortlisted', value: progress.shortlisted_branches?.length || 0, icon: BookOpen, color: 'text-teal-600', bg: 'bg-mint/10', link: '/app/assessment' },
        ].map(({ label, value, icon: Icon, color, bg, link }) => (
          <Link key={label} to={link}>
            <Card className="p-5 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={18} className={color} />
              </div>
              <div className="font-syne font-bold text-2xl text-navy">{value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Upcoming sessions */}
      {(upcoming_mentor_session || upcoming_professor_session) && (
        <Card className="p-6">
          <h3 className="font-syne font-bold text-navy mb-4">Upcoming Sessions</h3>
          <div className="space-y-3">
            {upcoming_mentor_session && (
              <div className="flex items-center gap-4 p-4 bg-orange/5 border border-orange/15 rounded-xl">
                <div className="w-10 h-10 bg-orange/15 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users size={18} className="text-orange" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-navy text-sm">Mentor Session</div>
                  {upcoming_mentor_session.topic && <div className="text-xs text-slate-500 mt-0.5">{upcoming_mentor_session.topic}</div>}
                  <div className="text-xs text-orange font-medium mt-1 inline-flex items-center gap-1">
                    <CalendarDays size={12} />
                    {format(new Date(upcoming_mentor_session.scheduled_at), 'dd MMM yyyy, h:mm a')}
                  </div>
                </div>
                {upcoming_mentor_session.meet_link && (
                  <a href={upcoming_mentor_session.meet_link} target="_blank" rel="noreferrer"
                    className="text-xs bg-orange text-white font-semibold px-3 py-1.5 rounded-full hover:brightness-110 transition-all flex-shrink-0">
                    Join
                  </a>
                )}
              </div>
            )}
            {upcoming_professor_session && (
              <div className="flex items-center gap-4 p-4 bg-purple/5 border border-purple/15 rounded-xl">
                <div className="w-10 h-10 bg-purple/15 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Video size={18} className="text-purple" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-navy text-sm">{upcoming_professor_session.title}</div>
                  <div className="text-xs text-purple font-medium mt-1 inline-flex items-center gap-1">
                    <CalendarDays size={12} />
                    {format(new Date(upcoming_professor_session.scheduled_at), 'dd MMM yyyy, h:mm a')}
                  </div>
                </div>
                {upcoming_professor_session.meet_link && (
                  <a href={upcoming_professor_session.meet_link} target="_blank" rel="noreferrer"
                    className="text-xs bg-purple text-white font-semibold px-3 py-1.5 rounded-full hover:brightness-110 transition-all flex-shrink-0">
                    Join
                  </a>
                )}
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Quick nav */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { to: '/app/colleges', label: 'Browse Colleges', icon: GraduationCap, desc: 'Find your match' },
          { to: '/app/mentors', label: 'Find Mentors', icon: Users, desc: 'Book 1:1 session' },
          { to: '/app/sessions', label: 'Prof Sessions', icon: Video, desc: 'Live Q&A' },
          { to: '/app/assessment', label: 'AI Assessment', icon: Brain, desc: 'Discover your path' },
        ].map(({ to, label, icon: Icon, desc }) => (
          <Link key={to} to={to}>
            <div className="border border-slate-100 rounded-2xl p-5 hover:border-brand hover:shadow-md hover:-translate-y-0.5 transition-all group cursor-pointer bg-white">
              <Icon size={22} className="text-brand mb-3 group-hover:scale-110 transition-transform" />
              <div className="font-semibold text-navy text-sm">{label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{desc}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
