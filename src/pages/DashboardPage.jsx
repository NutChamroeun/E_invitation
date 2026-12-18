import { useEffect, useMemo, useState } from 'react'
import {
  GUEST_GROUPS,
  HONORIFIC_PREFIXES,
  HONORIFIC_SUFFIXES,
  buildGuestInviteUrl,
  buildKhmerGreeting,
} from '@lurnlurn/guest-kit'
import { invitation } from '../config/invitation'

const STORAGE_KEY = 'lurnlurn_wedding_guests_v1'

function loadGuests() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore
  }
  return [
    { id: 'demo-1', name: 'លោក សុខា និងភរិយា', group: 'VIP', sent: false, createdAt: Date.now() },
    { id: 'demo-2', name: 'បង ដារ៉ា និងគ្រួសារ', group: 'Family', sent: false, createdAt: Date.now() - 1000 },
  ]
}

export default function DashboardPage({ onOpenInvitation }) {
  const [guests, setGuests] = useState(loadGuests)
  const [mode, setMode] = useState('single') // 'single' | 'bulk'
  const [nameInput, setNameInput] = useState('')
  const [bulkInput, setBulkInput] = useState('')
  const [group, setGroup] = useState('VIP')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all') // 'all' | 'pending' | 'sent'
  const [copiedId, setCopiedId] = useState('')

  const origin = typeof window !== 'undefined' ? window.location.origin : ''

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(guests))
    } catch {
      // ignore storage quota errors
    }
  }, [guests])

  const stats = useMemo(() => {
    const total = guests.length
    const sent = guests.filter((g) => g.sent).length
    return { total, sent, pending: total - sent }
  }, [guests])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return guests.filter((g) => {
      if (filter === 'sent' && !g.sent) return false
      if (filter === 'pending' && g.sent) return false
      if (q && !g.name.toLowerCase().includes(q) && !g.group.toLowerCase().includes(q)) return false
      return true
    })
  }, [guests, search, filter])

  const addSingleGuest = (e) => {
    e.preventDefault()
    const clean = nameInput.trim()
    if (!clean) return
    setGuests((prev) => [
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, name: clean, group, sent: false, createdAt: Date.now() },
      ...prev,
    ])
    setNameInput('')
  }

  const addBulkGuests = (e) => {
    e.preventDefault()
    const lines = bulkInput
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
    if (!lines.length) return
    const now = Date.now()
    const added = lines.map((line, i) => ({
      id: `${now}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      name: line.slice(0, 80),
      group,
      sent: false,
      createdAt: now - i,
    }))
    setGuests((prev) => [...added, ...prev])
    setBulkInput('')
    setMode('single')
  }

  const toggleSent = (id) => {
    setGuests((prev) => prev.map((g) => (g.id === id ? { ...g, sent: !g.sent } : g)))
  }

  const removeGuest = (id) => {
    setGuests((prev) => prev.filter((g) => g.id !== id))
  }

  const copyToClipboard = async (text, tag) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiedId(tag)
    window.setTimeout(() => setCopiedId(''), 1800)
  }

  const shareGuest = async (guest) => {
    const url = buildGuestInviteUrl(origin, guest.name)
    const msg = buildKhmerGreeting(invitation.couple, guest.name, url)
    setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...g, sent: true } : g)))

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${invitation.couple.groom.khmer} និង ${invitation.couple.bride.khmer}`,
          text: msg.replace(`\n${url}`, ''),
          url,
        })
        return
      } catch {
        // cancelled
      }
    }
    const tg = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(msg.replace(`\n${url}`, ''))}`
    window.open(tg, '_blank', 'noopener,noreferrer')
  }

  const exportCsv = () => {
    const rows = [['Name', 'Group', 'Status', 'Invitation Link']]
    guests.forEach((g) => {
      rows.push([g.name, g.group, g.sent ? 'Sent' : 'Pending', buildGuestInviteUrl(origin, g.name)])
    })
    const csv = '\uFEFF' + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'wedding-guest-links.csv'
    a.click()
  }

  const livePreviewUrl = buildGuestInviteUrl(origin, nameInput)

  return (
    <div className="relative z-10 min-h-dvh px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Top Studio Bar */}
        <header className="linen-card flex flex-wrap items-center justify-between gap-4 rounded-3xl px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <img
              src="/images/lurnlurn-logo.webp"
              alt="LurnLurn Cambodia"
              className="h-10 w-10 rounded-xl border border-gold/70 object-cover shadow-sm"
            />
            <div>
              <p className="font-serif-en text-[10.5px] font-semibold tracking-[0.26em] text-gold-dark uppercase">
                Guest Link Dashboard
              </p>
              <h1 className="font-moul text-base text-plum sm:text-lg">
                {invitation.couple.groom.khmer} និង {invitation.couple.bride.khmer}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportCsv}
              className="font-khmer cursor-pointer rounded-full border border-gold/60 bg-cream px-3.5 py-1.5 text-xs font-bold text-plum transition-colors hover:bg-lilac-mist"
            >
              ទាញយក CSV
            </button>
            <button
              type="button"
              onClick={() => onOpenInvitation?.('')}
              className="font-khmer cursor-pointer rounded-full border border-gold/80 bg-plum px-4 py-1.5 text-xs font-bold text-gold-light transition-colors hover:bg-plum-deep"
            >
              មើលធៀបអញ្ជើញ →
            </button>
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <div className="linen-card rounded-2xl p-4 text-center">
            <p className="font-moul text-2xl text-plum sm:text-3xl">{stats.total}</p>
            <p className="font-khmer mt-0.5 text-xs text-ink-muted">ភ្ញៀវសរុប · Total</p>
          </div>
          <div className="linen-card rounded-2xl p-4 text-center">
            <p className="font-moul text-2xl text-emerald-700 sm:text-3xl">{stats.sent}</p>
            <p className="font-khmer mt-0.5 text-xs text-ink-muted">បានផ្ញើ · Sent</p>
          </div>
          <div className="linen-card rounded-2xl p-4 text-center">
            <p className="font-moul text-2xl text-gold-dark sm:text-3xl">{stats.pending}</p>
            <p className="font-khmer mt-0.5 text-xs text-ink-muted">មិនទាន់ផ្ញើ · Pending</p>
          </div>
        </div>

        {/* Add / Generate Guest Card */}
        <section className="linen-card rounded-3xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-moul text-base text-plum sm:text-lg">បន្ថែមឈ្មោះភ្ញៀវ និងបង្កើតតំណ</h2>
              <p className="font-serif-en text-xs tracking-[0.18em] text-ink-muted uppercase">
                Dynamic Route: /invite/:guest-name
              </p>
            </div>
            <div className="inline-flex rounded-full border border-lilac/60 bg-cream p-0.5">
              <button
                type="button"
                onClick={() => setMode('single')}
                className={`font-khmer cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                  mode === 'single' ? 'bg-plum text-gold-light' : 'text-plum'
                }`}
              >
                ម្នាក់ៗ (Single)
              </button>
              <button
                type="button"
                onClick={() => setMode('bulk')}
                className={`font-khmer cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                  mode === 'bulk' ? 'bg-plum text-gold-light' : 'text-plum'
                }`}
              >
                ច្រើននាក់ (Bulk)
              </button>
            </div>
          </div>

          {/* Group selector */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-khmer text-xs font-bold text-ink-muted">ក្រុម:</span>
            {GUEST_GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`cursor-pointer rounded-full border px-3 py-0.5 font-serif-en text-xs font-semibold tracking-wider uppercase transition-colors ${
                  group === g
                    ? 'border-gold bg-plum text-gold-light'
                    : 'border-lilac/60 bg-white text-plum hover:bg-lilac-mist'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {mode === 'single' ? (
            <form onSubmit={addSingleGuest} className="mt-4 space-y-3">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={80}
                  placeholder="វាយឈ្មោះភ្ញៀវ... ឧ. លោក សុខា និងភរិយា"
                  className="font-khmer flex-1 rounded-xl border border-gold/60 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-plum"
                />
                <button
                  type="submit"
                  className="font-khmer cursor-pointer rounded-xl border border-gold/80 bg-plum px-6 py-2.5 text-sm font-bold text-gold-light shadow-sm transition-colors hover:bg-plum-deep"
                >
                  + បន្ថែមភ្ញៀវ
                </button>
              </div>

              {/* Quick Khmer honorific chips */}
              <div className="flex flex-wrap gap-1.5">
                {HONORIFIC_PREFIXES.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setNameInput((prev) => (prev.startsWith(chip) ? prev : chip + prev))}
                    className="font-khmer cursor-pointer rounded-full border border-lilac/60 bg-lilac-mist/70 px-2.5 py-0.5 text-[11px] text-plum hover:bg-plum hover:text-cream"
                  >
                    + {chip.trim()}
                  </button>
                ))}
                {HONORIFIC_SUFFIXES.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setNameInput((prev) => (prev.endsWith(chip) ? prev : prev.trimEnd() + chip))}
                    className="font-khmer cursor-pointer rounded-full border border-gold/55 bg-cream px-2.5 py-0.5 text-[11px] text-gold-dark hover:bg-gold hover:text-white"
                  >
                    + {chip.trim()}
                  </button>
                ))}
              </div>

              {nameInput.trim() ? (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-lilac/55 bg-lilac-mist/55 px-3.5 py-2.5">
                  <p className="break-all font-mono text-[11px] text-plum">{livePreviewUrl}</p>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(livePreviewUrl, 'live')}
                    className="font-khmer shrink-0 cursor-pointer rounded-full bg-plum px-3 py-1 text-[11px] font-bold text-gold-light"
                  >
                    {copiedId === 'live' ? '✓ បានចម្លង!' : 'ចម្លងតំណ'}
                  </button>
                </div>
              ) : null}
            </form>
          ) : (
            <form onSubmit={addBulkGuests} className="mt-4 space-y-3">
              <textarea
                rows={5}
                value={bulkInput}
                onChange={(e) => setBulkInput(e.target.value)}
                placeholder={'វាយឈ្មោះភ្ញៀវ ១ ជួរ ម្នាក់:\nលោក សុខា និងភរិយា\nលោកស្រី ម៉ាលី និងគ្រួសារ\nMr. & Mrs. Visal'}
                className="font-khmer w-full rounded-xl border border-gold/60 bg-white p-3.5 text-sm text-ink outline-none focus:border-plum"
              />
              <button
                type="submit"
                className="font-khmer cursor-pointer rounded-xl border border-gold/80 bg-plum px-6 py-2.5 text-sm font-bold text-gold-light shadow-sm transition-colors hover:bg-plum-deep"
              >
                + បង្កើតតំណទាំងអស់ (Generate All)
              </button>
            </form>
          )}
        </section>

        {/* Guest List & Search */}
        <section className="linen-card rounded-3xl p-5 sm:p-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ស្វែងរកឈ្មោះភ្ញៀវ... (Search guest)"
              className="font-khmer w-full rounded-xl border border-lilac/70 bg-white px-3.5 py-2 text-sm text-ink outline-none focus:border-plum sm:max-w-xs"
            />
            <div className="flex items-center gap-1.5">
              {[
                ['all', 'ទាំងអស់'],
                ['pending', 'មិនទាន់ផ្ញើ'],
                ['sent', 'បានផ្ញើ'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`font-khmer cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                    filter === key
                      ? 'border-gold bg-plum text-gold-light'
                      : 'border-lilac/60 bg-white text-plum hover:bg-lilac-mist'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {filtered.length === 0 ? (
              <p className="font-khmer py-8 text-center text-sm text-ink-muted">
                មិនទាន់មានឈ្មោះភ្ញៀវទេ។ សូមបន្ថែមខាងលើ!
              </p>
            ) : (
              filtered.map((guest) => {
                const url = buildGuestInviteUrl(origin, guest.name)
                const msg = buildKhmerGreeting(invitation.couple, guest.name, url)
                return (
                  <div
                    key={guest.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-gold/30 bg-white/85 p-4 shadow-2xs sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-moul text-sm text-plum sm:text-base">{guest.name}</span>
                        <span className="rounded-full bg-lilac-mist px-2 py-0.5 font-serif-en text-[10px] font-semibold tracking-wider text-plum uppercase">
                          {guest.group}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleSent(guest.id)}
                          className={`font-khmer cursor-pointer rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                            guest.sent
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-50 text-gold-dark border border-gold/40'
                          }`}
                        >
                          {guest.sent ? '✓ បានផ្ញើ' : 'មិនទាន់ផ្ញើ'}
                        </button>
                      </div>
                      <p className="mt-1 truncate font-mono text-[11px] text-ink-muted">{url}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => copyToClipboard(url, `${guest.id}-link`)}
                        className="font-khmer cursor-pointer rounded-full border border-gold/70 bg-plum px-3 py-1.5 text-xs font-bold text-gold-light hover:bg-plum-deep"
                      >
                        {copiedId === `${guest.id}-link` ? '✓ Copied' : 'ចម្លងតំណ'}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(msg, `${guest.id}-msg`)}
                        className="font-khmer cursor-pointer rounded-full border border-lilac/70 bg-cream px-3 py-1.5 text-xs font-bold text-plum hover:bg-lilac-mist"
                      >
                        {copiedId === `${guest.id}-msg` ? '✓ Copied' : 'សារ+តំណ'}
                      </button>
                      <button
                        type="button"
                        onClick={() => shareGuest(guest)}
                        className="font-khmer cursor-pointer rounded-full border border-lilac/70 bg-lilac-mist px-3 py-1.5 text-xs font-bold text-plum hover:bg-lilac/40"
                      >
                        Share
                      </button>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-khmer rounded-full border border-gold/50 bg-white px-3 py-1.5 text-xs font-bold text-gold-dark hover:bg-cream"
                      >
                        មើល
                      </a>
                      <button
                        type="button"
                        onClick={() => removeGuest(guest.id)}
                        aria-label={`Remove ${guest.name}`}
                        className="cursor-pointer rounded-full px-2 py-1.5 text-xs text-ink-muted hover:bg-red-50 hover:text-red-600"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </section>
      </div>
    </div>
  )
}