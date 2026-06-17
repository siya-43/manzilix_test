import { useEffect, useRef, useState } from 'react'
import { assessmentApi } from '../lib/api'
import { Spinner, Button, Card, Badge } from '../components/ui'
import { Send, RotateCcw, Brain, CheckCircle2, TrendingUp } from 'lucide-react'
import clsx from 'clsx'

export default function Assessment() {
  const [assessment, setAssessment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    assessmentApi.get().then(r => {
      setAssessment(r.data)
      // If fresh, send a greeting trigger
      if (r.data.messages.length === 0) sendGreeting(r.data)
    }).finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [assessment?.messages, typing])

  const sendGreeting = async (a) => {
    setTyping(true)
    try {
      const r = await assessmentApi.chat('Hello! I want to figure out the right career and college for me.')
      setAssessment(prev => ({ ...prev, ...r.data === undefined ? {} : {}, messages: r.data?.messages ?? a.messages, completed: r.data?.completed ?? false, result: r.data?.result ?? null }))
      // re-fetch
      const fresh = await assessmentApi.get()
      setAssessment(fresh.data)
    } catch {}
    setTyping(false)
  }

  const send = async () => {
    if (!input.trim() || sending) return
    const msg = input.trim()
    setInput('')
    setSending(true)
    setTyping(true)

    // Optimistic: add user message immediately
    setAssessment(prev => ({
      ...prev,
      messages: [...(prev?.messages || []), { role: 'user', content: msg }]
    }))

    try {
      await assessmentApi.chat(msg)
      const fresh = await assessmentApi.get()
      setAssessment(fresh.data)
    } catch (err) {
      console.error(err)
    } finally {
      setSending(false)
      setTyping(false)
      inputRef.current?.focus()
    }
  }

  const reset = async () => {
    if (!confirm('Reset and start a fresh assessment?')) return
    await assessmentApi.reset()
    setAssessment(null)
    setLoading(true)
    const r = await assessmentApi.get()
    setAssessment(r.data)
    setLoading(false)
    sendGreeting(r.data)
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} /></div>

  const messages = assessment?.messages || []
  const result = assessment?.result
  const completed = assessment?.completed

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-syne font-bold text-3xl text-navy flex items-center gap-2.5">
            <Brain size={28} className="text-brand" /> AI Assessment
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Chat with Manzilix AI to discover the right branch and college for you.
          </p>
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" onClick={reset} className="flex items-center gap-1.5 text-slate-500">
            <RotateCcw size={14} /> Reset
          </Button>
        )}
      </div>

      {/* Chat window */}
      <Card className="flex flex-col overflow-hidden" style={{ height: '60vh' }}>
        {/* Chat header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 bg-slate-50 flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand to-purple flex items-center justify-center text-white font-bold text-sm">M</div>
          <div>
            <div className="font-semibold text-navy text-sm">Manzilix AI Counsellor</div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Online
            </div>
          </div>
          {completed && <Badge color="green" className="ml-auto">Assessment Complete ✓</Badge>}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.length === 0 && !typing && (
            <div className="text-center py-10 text-slate-400 text-sm">
              Starting your conversation…
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i} className={clsx('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
              {msg.role === 'assistant' && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand to-purple flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-1">M</div>
              )}
              <div className={clsx(
                'max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap',
                msg.role === 'user'
                  ? 'bg-brand text-white rounded-br-sm'
                  : 'bg-slate-100 text-slate-800 rounded-bl-sm'
              )}>
                {msg.content}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand to-purple flex items-center justify-center text-white text-xs font-bold mr-0 flex-shrink-0">M</div>
              <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 items-center">
                <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
                <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
                <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        {!completed && (
          <div className="border-t border-slate-100 p-4 flex gap-3 flex-shrink-0">
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), send())}
              placeholder="Type your reply…"
              className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
              disabled={sending}
            />
            <Button onClick={send} loading={sending} variant="brand" className="px-4 rounded-xl flex-shrink-0">
              <Send size={16} />
            </Button>
          </div>
        )}
      </Card>

      {/* Result card */}
      {result && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-emerald-600 font-semibold">
            <CheckCircle2 size={20} />
            Your personalised assessment is ready!
          </div>

          {/* Summary */}
          <Card className="p-6 border-l-4 border-l-mint">
            <h3 className="font-syne font-bold text-navy mb-2">Your Profile Summary</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{result.summary}</p>
          </Card>

          {/* Branches */}
          <Card className="p-6">
            <h3 className="font-syne font-bold text-navy mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-brand" /> Recommended Branches</h3>
            <div className="space-y-3">
              {result.recommended_branches?.map(b => (
                <div key={b.branch} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="font-medium text-navy text-sm mb-1">{b.branch}</div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-gradient-to-r from-brand to-mint h-2 rounded-full transition-all" style={{ width: `${b.match_percent}%` }} />
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{b.reason}</div>
                  </div>
                  <span className="text-sm font-bold text-brand flex-shrink-0">{b.match_percent}%</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Colleges */}
          <Card className="p-6">
            <h3 className="font-syne font-bold text-navy mb-4">Recommended Colleges</h3>
            <div className="grid gap-3">
              {result.recommended_colleges?.map(c => (
                <div key={c.name} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-brand/10 flex items-center justify-center flex-shrink-0 text-brand font-bold text-xs">{c.name[0]}</div>
                  <div>
                    <div className="font-semibold text-navy text-sm">{c.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{c.why}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Careers & exams */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-5">
              <h4 className="font-semibold text-navy text-sm mb-3">Career Options</h4>
              <div className="flex flex-wrap gap-2">
                {result.careers?.map(c => <Badge key={c} color="blue">{c}</Badge>)}
              </div>
            </Card>
            <Card className="p-5">
              <h4 className="font-semibold text-navy text-sm mb-3">Entrance Exams</h4>
              <div className="flex flex-wrap gap-2">
                {result.entrance_exams?.map(e => <Badge key={e} color="orange">{e}</Badge>)}
              </div>
            </Card>
          </div>

          {/* Next steps */}
          {result.next_steps && (
            <Card className="p-6 bg-navy text-white">
              <h4 className="font-syne font-bold mb-2">Recommended Next Steps</h4>
              <p className="text-white/75 text-sm leading-relaxed">{result.next_steps}</p>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
