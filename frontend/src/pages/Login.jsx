import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Input, Button, Alert } from '../components/ui'
import { Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const navigate = useNavigate()
  const login = useAuthStore(s => s.login)
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handle = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/app')
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-purple flex items-center justify-center font-syne font-bold text-white">M</div>
            <span className="font-syne font-bold text-2xl text-white">Manzilix</span>
          </Link>
          <h1 className="font-syne font-bold text-2xl text-white">Welcome back</h1>
          <p className="text-white/50 text-sm mt-1">Continue your journey</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-2xl shadow-black/30">
          {error && <Alert type="error" className="mb-5">{error}</Alert>}

          <form onSubmit={handle} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@email.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
            />
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all pr-11"
                  required
                />
                <button type="button" onClick={() => setShowPw(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <Button type="submit" loading={loading} className="w-full justify-center" size="lg">
              Sign In
            </Button>
          </form>

          <div className="mt-4 text-center">
            <div className="text-sm text-slate-500">
              Don't have an account?{' '}
              <Link to="/register" className="text-brand font-semibold hover:underline">Sign up free</Link>
            </div>
          </div>

          {/* Demo credentials */}
          <div className="mt-5 p-3 bg-slate-50 rounded-xl text-xs text-slate-500 text-center">
            <strong>Demo:</strong> student@demo.com / Demo@123
          </div>
        </div>
      </div>
    </div>
  )
}
