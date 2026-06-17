import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { authApi, mentorsApi, sessionsApi } from '../lib/api'
import { Card, Input, Select, Button, Alert, Badge, Spinner } from '../components/ui'
import { User, Mail, Phone, MapPin, BookOpen, Calendar, Video, Users, CheckCircle2 } from 'lucide-react'
import { format } from 'date-fns'

const STATES = ['Andhra Pradesh','Assam','Bihar','Chandigarh','Chhattisgarh','Delhi','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra',
  'Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim',
  'Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal']

function StatusBadge({ status }) {
  const map = {
    confirmed: { color: 'green', label: 'Confirmed' },
    pending:   { color: 'orange', label: 'Pending' },
    cancelled: { color: 'red', label: 'Cancelled' },
    completed: { color: 'gray', label: 'Completed' },
  }
  const { color, label } = map[status] || { color: 'gray', label: status }
  return <Badge color={color}>{label}</Badge>
}

export default function Profile() {
  const { user, updateUser } = useAuthStore()
  const [form, setForm] = useState({
    full_name: user?.full_name || '',
    phone: user?.phone || '',
    city: user?.city || '',
    state: user?.state || '',
    class_year: user?.class_year?.toString() || '',
    stream: user?.stream || '',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [mentorBookings, setMentorBookings] = useState([])
  const [sessionBookings, setSessionBookings] = useState([])
  const [loadingBookings, setLoadingBookings] = useState(true)
  const [activeTab, setActiveTab] = useState('profile')

  useEffect(() => {
    Promise.all([
      mentorsApi.bookings().then(r => setMentorBookings(r.data)),
      sessionsApi.myBookings().then(r => setSessionBookings(r.data)),
    ]).catch(() => {}).finally(() => setLoadingBookings(false))
  }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSaved(false)
    try {
      const payload = { ...form, class_year: form.class_year ? parseInt(form.class_year) : null }
      const { data } = await authApi.update(payload)
      updateUser(data)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save changes.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-syne font-bold text-3xl text-navy">My Profile</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your account and view your activity.</p>
      </div>

      {/* Avatar + quick info */}
      <Card className="p-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand to-purple flex items-center justify-center text-white font-syne font-bold text-2xl flex-shrink-0">
            {user?.full_name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 className="font-syne font-bold text-xl text-navy">{user?.full_name}</h2>
            <div className="flex items-center gap-1.5 text-slate-500 text-sm mt-0.5">
              <Mail size={13} /> {user?.email}
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              <Badge color="blue">{user?.role}</Badge>
              {user?.stream && <Badge color="gray">{user.stream}</Badge>}
              {user?.class_year && <Badge color="orange">Class {user.class_year}</Badge>}
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 w-fit">
        {[['profile', 'Edit Profile'], ['bookings', 'My Bookings']].map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === key ? 'bg-white text-navy shadow-sm' : 'text-slate-500 hover:text-navy'
            }`}>
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <Card className="p-6">
          <h3 className="font-syne font-bold text-lg text-navy mb-5">Edit Profile</h3>
          {error && <Alert type="error" className="mb-4">{error}</Alert>}
          {saved && <Alert type="success" className="mb-4">Profile updated successfully!</Alert>}

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Input
                  label="Full Name"
                  value={form.full_name}
                  onChange={e => set('full_name', e.target.value)}
                  required
                />
              </div>
              <div className="col-span-2">
                <label className="text-sm font-medium text-slate-700 block mb-1.5">Email Address</label>
                <div className="w-full border border-slate-100 bg-slate-50 rounded-xl px-4 py-3 text-sm text-slate-500 flex items-center gap-2">
                  <Mail size={14} /> {user?.email}
                </div>
              </div>
              <Input
                label="Phone"
                value={form.phone}
                onChange={e => set('phone', e.target.value)}
                placeholder="9876543210"
                type="tel"
              />
              <Input
                label="City"
                value={form.city}
                onChange={e => set('city', e.target.value)}
                placeholder="Meerut"
              />
              <Select label="State" value={form.state} onChange={e => set('state', e.target.value)}>
                <option value="">Select state</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </Select>
              <Select label="Current Class" value={form.class_year} onChange={e => set('class_year', e.target.value)}>
                <option value="">Select class</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
                <option value="13">Dropper / Gap Year</option>
              </Select>
              <div className="col-span-2">
                <Select label="Stream" value={form.stream} onChange={e => set('stream', e.target.value)}>
                  <option value="">Select stream</option>
                  <option value="science">Science (PCM)</option>
                  <option value="science_bio">Science (PCB)</option>
                  <option value="commerce">Commerce</option>
                  <option value="arts">Arts / Humanities</option>
                  <option value="not_decided">Not decided yet</option>
                </Select>
              </div>
            </div>
            <div className="pt-2">
              <Button type="submit" loading={saving} size="lg">
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      )}

      {activeTab === 'bookings' && (
        <div className="space-y-5">
          {/* Mentor bookings */}
          <Card className="p-6">
            <h3 className="font-syne font-bold text-lg text-navy mb-4 flex items-center gap-2">
              <Users size={18} className="text-orange" /> Mentor Sessions
            </h3>
            {loadingBookings ? (
              <div className="flex justify-center py-6"><Spinner /></div>
            ) : mentorBookings.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                No mentor sessions booked yet.{' '}
                <a href="/app/mentors" className="text-brand hover:underline">Find a mentor →</a>
              </div>
            ) : (
              <div className="space-y-3">
                {mentorBookings.map(b => (
                  <div key={b.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                    <div className="w-10 h-10 rounded-xl bg-orange/15 flex items-center justify-center flex-shrink-0">
                      <Users size={16} className="text-orange" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-navy text-sm">{b.mentor_name}</div>
                      {b.topic && <div className="text-xs text-slate-500 mt-0.5">{b.topic}</div>}
                      <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                        <Calendar size={11} />
                        {format(new Date(b.scheduled_at), 'dd MMM yyyy · h:mm a')}
                        {b.is_free_intro && <span className="ml-1 text-emerald-600 font-medium">· Free intro</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <StatusBadge status={b.status} />
                      {b.meet_link && b.status === 'confirmed' && (
                        <a href={b.meet_link} target="_blank" rel="noreferrer"
                          className="text-xs bg-brand text-white font-semibold px-3 py-1.5 rounded-full hover:brightness-110 transition-all">
                          Join
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Professor sessions */}
          <Card className="p-6">
            <h3 className="font-syne font-bold text-lg text-navy mb-4 flex items-center gap-2">
              <Video size={18} className="text-purple" /> Professor Sessions
            </h3>
            {loadingBookings ? (
              <div className="flex justify-center py-6"><Spinner /></div>
            ) : sessionBookings.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                No professor sessions registered yet.{' '}
                <a href="/app/sessions" className="text-brand hover:underline">Browse sessions →</a>
              </div>
            ) : (
              <div className="space-y-3">
                {sessionBookings.map(s => (
                  <div key={s.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                    <div className="w-10 h-10 rounded-xl bg-purple/10 flex items-center justify-center flex-shrink-0">
                      <Video size={16} className="text-purple" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-navy text-sm">{s.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{s.professor_name}</div>
                      <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                        <Calendar size={11} />
                        {format(new Date(s.scheduled_at), 'dd MMM yyyy · h:mm a')}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge color="green">Registered</Badge>
                      {s.meet_link && (
                        <a href={s.meet_link} target="_blank" rel="noreferrer"
                          className="text-xs bg-purple text-white font-semibold px-3 py-1.5 rounded-full hover:brightness-110 transition-all">
                          Join
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
