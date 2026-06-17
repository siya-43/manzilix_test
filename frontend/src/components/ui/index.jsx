import clsx from 'clsx'
import { Loader2 } from 'lucide-react'

// ─── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 20, className }) {
  return <Loader2 size={size} className={clsx('animate-spin text-brand', className)} />
}

// ─── Button ───────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', loading, className, ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all active:scale-95 disabled:opacity-60 disabled:pointer-events-none'
  const variants = {
    primary:   'bg-orange text-white shadow-lg shadow-orange/25 hover:brightness-110',
    secondary: 'bg-white text-navy border border-slate-200 hover:bg-slate-50 shadow-sm',
    brand:     'bg-brand text-white shadow-lg shadow-brand/25 hover:brightness-110',
    ghost:     'text-slate-600 hover:bg-slate-100',
    danger:    'bg-red-500 text-white hover:bg-red-600',
    outline:   'border border-brand text-brand hover:bg-brand hover:text-white',
  }
  const sizes = {
    sm:  'text-xs px-3 py-1.5',
    md:  'text-sm px-5 py-2.5',
    lg:  'text-base px-7 py-3',
  }
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} disabled={loading || props.disabled} {...props}>
      {loading ? <Spinner size={16} className="text-current" /> : children}
    </button>
  )
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ label, error, className, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
      <input
        className={clsx(
          'w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all',
          'placeholder:text-slate-400 bg-white',
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
            : 'border-slate-200 focus:border-brand focus:ring-2 focus:ring-brand/20',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

// ─── Select ───────────────────────────────────────────────────────────────────
export function Select({ label, error, children, className, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
      <select
        className={clsx(
          'w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none bg-white',
          'focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, className, ...props }) {
  return (
    <div className={clsx('bg-white rounded-2xl shadow-sm border border-slate-100', className)} {...props}>
      {children}
    </div>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────
export function Badge({ children, color = 'blue', className }) {
  const colors = {
    blue:   'bg-blue-50 text-blue-700',
    green:  'bg-emerald-50 text-emerald-700',
    orange: 'bg-orange-50 text-orange-600',
    red:    'bg-red-50 text-red-600',
    purple: 'bg-purple-50 text-purple-700',
    mint:   'bg-teal-50 text-teal-700',
    navy:   'bg-navy/10 text-navy',
    gray:   'bg-slate-100 text-slate-600',
  }
  return (
    <span className={clsx('inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full', colors[color], className)}>
      {children}
    </span>
  )
}

// ─── Empty state ──────────────────────────────────────────────────────────────
export function Empty({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {Icon && <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
        <Icon size={28} className="text-slate-400" />
      </div>}
      <h3 className="font-syne font-bold text-slate-700 mb-2">{title}</h3>
      {description && <p className="text-sm text-slate-500 max-w-xs mb-4">{description}</p>}
      {action}
    </div>
  )
}

// ─── Alert ────────────────────────────────────────────────────────────────────
export function Alert({ type = 'error', children }) {
  const styles = {
    error:   'bg-red-50 border-red-200 text-red-700',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    info:    'bg-blue-50 border-blue-200 text-blue-700',
    warning: 'bg-amber-50 border-amber-200 text-amber-700',
  }
  return (
    <div className={clsx('border rounded-xl px-4 py-3 text-sm', styles[type])}>
      {children}
    </div>
  )
}

// ─── Star rating ──────────────────────────────────────────────────────────────
export function StarRating({ rating, max = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill={i < Math.round(rating) ? '#F59E0B' : '#E2E8F0'} className="w-4 h-4">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm font-semibold text-slate-700 ml-1">{rating.toFixed(1)}</span>
    </div>
  )
}

// ─── Progress Step ────────────────────────────────────────────────────────────
export function ProgressSteps({ steps }) {
  return (
    <div className="flex items-start gap-0">
      {steps.map((step, i) => (
        <div key={i} className="flex-1 flex flex-col items-center">
          <div className="flex items-center w-full">
            {i > 0 && <div className={clsx('flex-1 h-0.5 transition-colors', step.done ? 'bg-brand' : 'bg-slate-200')} />}
            <div className={clsx(
              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all',
              step.done ? 'bg-brand text-white shadow-md shadow-brand/30' : 'bg-slate-200 text-slate-500'
            )}>
              {step.done ? '✓' : i + 1}
            </div>
            {i < steps.length - 1 && <div className={clsx('flex-1 h-0.5 transition-colors', steps[i + 1]?.done ? 'bg-brand' : 'bg-slate-200')} />}
          </div>
          <div className="text-center mt-2 px-1">
            <div className={clsx('text-xs font-semibold', step.done ? 'text-brand' : 'text-slate-500')}>{step.label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
