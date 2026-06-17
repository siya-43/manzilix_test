import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Input, Select, Button, Alert } from '../components/ui'

export default function Register() {
  const navigate = useNavigate()
  const register = useAuthStore(s => s.register)
  const [form, setForm] = useState({
    full_name: '', email: '', password: '', phone: '',
    city: '', state: '', class_year: '', stream: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handle = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register({ ...form, class_year: form.class_year ? parseInt(form.class_year) : null })
      navigate('/app')
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const STATES = ['Andhra Pradesh','Assam','Bihar','Chandigarh','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal']

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-purple flex items-center justify-center font-syne font-bold text-white">M</div>
            <span className="font-syne font-bold text-2xl text-white">Manzilix</span>
          </Link>
          <h1 className="font-syne font-bold text-2xl text-white">Start Your Journey</h1>
          <p className="text-white/50 text-sm mt-1">Find your manzil — it's completely free</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-2xl shadow-black/30">
          {error && <Alert type="error" className="mb-5">{error}</Alert>}

          <form onSubmit={handle} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Input label="Full Name" placeholder="Arjun Sharma" value={form.full_name} onChange={e => set('full_name', e.target.value)} required />
              </div>
              <div className="col-span-2">
                <Input label="Email" type="email" placeholder="arjun@email.com" value={form.email} onChange={e => set('email', e.target.value)} required />
              </div>
              <div className="col-span-2">
                <Input label="Password" type="password" placeholder="Min. 8 characters" value={form.password} onChange={e => set('password', e.target.value)} required minLength={8} />
              </div>
              <Input label="Phone (optional)" type="tel" placeholder="9876543210" value={form.phone} onChange={e => set('phone', e.target.value)} />
              <Input label="City" placeholder="Meerut" value={form.city} onChange={e => set('city', e.target.value)} />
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

            <Button type="submit" loading={loading} className="w-full justify-center mt-2" size="lg">
              Create Account
            </Button>

            <p className="text-xs text-slate-400 text-center">
              By registering you agree to our{' '}
              <a href="#" className="text-brand hover:underline">Terms</a> and{' '}
              <a href="#" className="text-brand hover:underline">Privacy Policy</a>
            </p>
          </form>

          <div className="mt-4 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-brand font-semibold hover:underline">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
