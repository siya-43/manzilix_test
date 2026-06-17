import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { mentorsApi } from '../lib/api'
import { Spinner, Card, Badge, StarRating, Button, Alert } from '../components/ui'
import { ChevronLeft, CheckCircle2, Calendar, Clock, MessageSquare } from 'lucide-react'
import { format, addDays, setHours, setMinutes } from 'date-fns'

function TimeSlot({ time, selected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(time)}
      className={`px-3 py-2 rounded-xl text-sm font-medium border transition-all ${
        selected ? 'bg-brand text-white border-brand shadow-md' : 'bg-white border-slate-200 text-slate-700 hover:border-brand hover:text-brand'
      }`}
    >
      {format(time, 'h:mm a')}
    </button>
  )
}

export default function MentorDetail() {
  const { id } = useParams()
  const [mentor, setMentor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [bookingDay, setBookingDay] = useState(0) // 0 = today+1, etc.
  const [selectedTime, setSelectedTime] = useState(null)
  const [topic, setTopic] = useState('')
  const [notes, setNotes] = useState('')
  const [isFree, setIsFree] = useState(false)
  const [booking, setBooking] = useState(false)
  const [success, setSuccess] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    mentorsApi.get(id).then(r => setMentor(r.data)).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} /></div>
  if (!mentor) return <div className="text-slate-500 text-center py-20">Mentor not found.</div>

  const days = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i + 1))
  const slots = [9, 10, 11, 14, 15, 16, 17, 18, 19].map(h =>
    setMinutes(setHours(days[bookingDay], h), 0)
  )

  const handleBook = async () => {
    if (!selectedTime) { setError('Please select a time slot.'); return }
    setError('')
    setBooking(true)
    try {
      const r = await mentorsApi.book({
        mentor_id: parseInt(id),
        scheduled_at: selectedTime.toISOString(),
        topic: topic || null,
        notes: notes || null,
        is_free_intro: isFree,
      })
      setSuccess(r.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Booking failed. Please try again.')
    } finally {
      setBooking(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link to="/app/mentors" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-navy transition-colors">
        <ChevronLeft size={16} /> Back to Mentors
      </Link>

      {success ? (
        <Card className="p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={32} className="text-emerald-500" />
          </div>
          <h2 className="font-syne font-bold text-2xl text-navy mb-2">Session Booked!</h2>
          <p className="text-slate-600 mb-1">With <strong>{mentor.full_name}</strong></p>
          <p className="text-slate-600 mb-4">{format(new Date(success.scheduled_at), 'EEEE, dd MMM yyyy · h:mm a')}</p>
          {success.meet_link && (
            <a href={success.meet_link} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-brand text-white font-semibold px-6 py-3 rounded-full hover:brightness-110 transition-all">
              Join Meeting →
            </a>
          )}
          <div className="mt-4">
            <Link to="/app" className="text-sm text-brand hover:underline">← Back to Dashboard</Link>
          </div>
        </Card>
      ) : (
        <div className="grid md:grid-cols-5 gap-6">
          {/* Mentor profile */}
          <div className="md:col-span-2 space-y-5">
            <Card className="p-6">
              <div className="flex flex-col items-center text-center mb-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand to-purple flex items-center justify-center text-white font-syne font-bold text-2xl mb-3">
                  {mentor.full_name[0]}
                </div>
                <h1 className="font-syne font-bold text-xl text-navy">{mentor.full_name}</h1>
                {mentor.is_verified && (
                  <div className="flex items-center gap-1 text-xs text-teal-600 font-medium mt-1">
                    <CheckCircle2 size={12} /> Verified Mentor
                  </div>
                )}
                <StarRating rating={mentor.rating} />
                <div className="text-xs text-slate-400 mt-1">{mentor.total_reviews} reviews</div>
              </div>
              {mentor.bio && <p className="text-sm text-slate-600 leading-relaxed mb-4">{mentor.bio}</p>}
              <div className="space-y-3 text-sm">
                {mentor.education?.map((e, i) => (
                  <div key={i} className="flex items-start gap-2 text-slate-600">
                    <span>🎓</span><span>{e.degree} — {e.college} ({e.year})</span>
                  </div>
                ))}
                {mentor.work_experience?.map((w, i) => (
                  <div key={i} className="flex items-start gap-2 text-slate-600">
                    <span>💼</span><span>{w.role} @ {w.company}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {mentor.specializations?.map(s => <Badge key={s} color="blue">{s}</Badge>)}
              </div>
            </Card>

            {/* Reviews */}
            {mentor.reviews?.length > 0 && (
              <Card className="p-5">
                <h3 className="font-syne font-bold text-navy mb-3 text-sm">Student Reviews</h3>
                <div className="space-y-3">
                  {mentor.reviews.slice(0, 3).map((r, i) => (
                    <div key={i} className="pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">{r.student_name[0]}</div>
                        <span className="text-xs font-medium text-navy">{r.student_name}</span>
                        <StarRating rating={r.rating} />
                      </div>
                      {r.review && <p className="text-xs text-slate-500 leading-relaxed">{r.review}</p>}
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Booking */}
          <div className="md:col-span-3 space-y-5">
            <Card className="p-6">
              <h2 className="font-syne font-bold text-xl text-navy mb-5">Book a Session</h2>

              {/* Pricing */}
              <div className="flex gap-3 mb-5">
                {mentor.free_intro_available && (
                  <button onClick={() => setIsFree(true)}
                    className={`flex-1 p-4 rounded-xl border-2 text-center transition-all ${isFree ? 'border-mint bg-mint/8' : 'border-slate-200 hover:border-mint'}`}>
                    <div className="font-syne font-bold text-lg text-teal-600">Free</div>
                    <div className="text-xs text-slate-500 mt-0.5">30-min intro session</div>
                  </button>
                )}
                <button onClick={() => setIsFree(false)}
                  className={`flex-1 p-4 rounded-xl border-2 text-center transition-all ${!isFree ? 'border-brand bg-brand/8' : 'border-slate-200 hover:border-brand'}`}>
                  <div className="font-syne font-bold text-lg text-brand">₹{mentor.session_price_inr}</div>
                  <div className="text-xs text-slate-500 mt-0.5">60-min full session</div>
                </button>
              </div>

              {/* Day selector */}
              <div className="mb-4">
                <div className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-1.5"><Calendar size={14} /> Choose a Day</div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {days.map((d, i) => (
                    <button key={i} onClick={() => { setBookingDay(i); setSelectedTime(null) }}
                      className={`flex-shrink-0 text-center px-3 py-2.5 rounded-xl border transition-all ${bookingDay === i ? 'bg-navy text-white border-navy' : 'border-slate-200 hover:border-navy text-slate-700'}`}>
                      <div className="text-xs font-medium">{format(d, 'EEE')}</div>
                      <div className="font-syne font-bold text-sm">{format(d, 'd')}</div>
                      <div className="text-xs opacity-60">{format(d, 'MMM')}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time slots */}
              <div className="mb-4">
                <div className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-1.5"><Clock size={14} /> Choose a Time</div>
                <div className="grid grid-cols-3 gap-2">
                  {slots.map((t, i) => (
                    <TimeSlot key={i} time={t} selected={selectedTime?.getTime() === t.getTime()} onSelect={setSelectedTime} />
                  ))}
                </div>
              </div>

              {/* Topic & notes */}
              <div className="space-y-3 mb-5">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block flex items-center gap-1.5"><MessageSquare size={13} /> Topic (optional)</label>
                  <input value={topic} onChange={e => setTopic(e.target.value)}
                    placeholder="e.g. JEE strategy, college selection, career advice"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Additional Notes (optional)</label>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2}
                    placeholder="Share anything specific you'd like to discuss..."
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all resize-none" />
                </div>
              </div>

              {error && <Alert type="error" className="mb-4">{error}</Alert>}

              {selectedTime && (
                <div className="mb-4 p-3 bg-brand/8 border border-brand/20 rounded-xl text-sm text-brand font-medium">
                  Selected: {format(selectedTime, 'EEEE, dd MMM yyyy · h:mm a')}
                </div>
              )}

              <Button onClick={handleBook} loading={booking} size="lg" className="w-full justify-center">
                {isFree ? 'Book Free Intro Session' : `Book Session — ₹${mentor.session_price_inr}`}
              </Button>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
