import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Plus,
  Search,
  Send,
  Share2,
  Trash2,
  Users,
  X,
} from '../components/ui/Icons';
import {
  buildGuestInviteUrl,
  buildKhmerGreeting,
  sanitizeGuestName,
} from '@lurnlurn/guest-kit';
import INVITATION_CONFIG from '../config/invitation';
import { GuestCalligraphyCrest } from '../components/opening/OpeningEnvelope';

const STORAGE_KEY = 'lurnlurn:e3-ivory-ribbon:guests:v1';

const PREFIX_HONORIFICS = [
  'លោក',
  'លោកស្រី',
  'អ្នកនាង',
  'កញ្ញា',
  'បង',
  'ឯកឧត្តម',
  'លោកជំទាវ',
  'ឧកញ៉ា',
];

const SUFFIX_HONORIFICS = [
  'និងភរិយា',
  'និងស្វាមី',
  'និងគ្រួសារ',
  'ព្រមទាំងបុត្រ',
];

const GROUPS = ['VIP', 'Family', 'Friends', 'Work'];

const GROUP_BADGE_STYLES = {
  VIP: 'bg-[#8A6A1F] text-[#F7E5B4] border-[#C6A24C]',
  Family: 'bg-[#F5E9CE] text-[#6E5114] border-[#C6A24C]/60',
  Friends: 'bg-[#F3EAD3] text-[#5A4314] border-[#8A6A1F]/30',
  Work: 'bg-[#E9EFEA] text-[#2F4F3A] border-[#2F4F3A]/25',
};

const SEED_GUESTS = [
  {
    id: 'seed-1',
    name: 'ឯកឧត្តម សុខ ចាន់ថុន និងលោកជំទាវ',
    group: 'VIP',
    sent: false,
    createdAt: '2026-12-18T10:00:00.000Z',
  },
  {
    id: 'seed-2',
    name: 'លោក Heng និងភរិយា',
    group: 'Friends',
    sent: true,
    createdAt: '2026-12-18T10:05:00.000Z',
  },
  {
    id: 'seed-3',
    name: 'អ្នកនាង ចាន់ ម៉ាលីស និងគ្រួសារ',
    group: 'Family',
    sent: false,
    createdAt: '2026-12-18T10:10:00.000Z',
  },
];

function loadStoredGuests() {
  if (typeof window === 'undefined') return SEED_GUESTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_GUESTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    return SEED_GUESTS;
  } catch {
    return SEED_GUESTS;
  }
}

function makeId() {
  return `g-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function DashboardPage() {
  const [guests, setGuests] = useState(loadStoredGuests);
  const [tab, setTab] = useState('single'); // 'single' | 'bulk'
  const [nameInput, setNameInput] = useState('');
  const [bulkInput, setBulkInput] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('Friends');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGroup, setFilterGroup] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All'); // 'All' | 'Sent' | 'Unsent'
  const [toast, setToast] = useState('');
  const [previewGuest, setPreviewGuest] = useState(null);

  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : INVITATION_CONFIG.siteOrigin;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));
    } catch {
      // Ignore storage quota errors
    }
  }, [guests]);

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__lurnToastTimer);
    window.__lurnToastTimer = window.setTimeout(() => setToast(''), 2400);
  };

  const buildUrlFor = (guestName) => buildGuestInviteUrl(guestName, origin, '/invite');

  const buildParagraphFor = (guestName) => {
    const inviteUrl = buildUrlFor(guestName);
    return buildKhmerGreeting({
      guestName,
      groomNameKh: INVITATION_CONFIG.groom.khmerName,
      brideNameKh: INVITATION_CONFIG.bride.khmerName,
      dateKh: INVITATION_CONFIG.wedding.dateKh,
      timeKh: INVITATION_CONFIG.wedding.timeKh,
      venueKh: INVITATION_CONFIG.venue.nameKh,
      inviteUrl,
    });
  };

  const applyPrefixChip = (prefix) => {
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setNameInput(`${prefix} `);
      return;
    }
    const existingPrefix = PREFIX_HONORIFICS.find(
      (p) => trimmed === p || trimmed.startsWith(`${p} `)
    );
    if (existingPrefix) {
      const rest = trimmed.slice(existingPrefix.length).trim();
      setNameInput(rest ? `${prefix} ${rest}` : `${prefix} `);
    } else {
      setNameInput(`${prefix} ${trimmed}`);
    }
  };

  const applySuffixChip = (suffix) => {
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setNameInput(suffix);
      return;
    }
    if (trimmed.endsWith(suffix)) return;
    setNameInput(`${trimmed} ${suffix}`);
  };

  const handleAddSingle = (e) => {
    e.preventDefault();
    const clean = sanitizeGuestName(nameInput);
    if (!clean) return;

    const exists = guests.some((g) => g.name.toLowerCase() === clean.toLowerCase());
    if (exists) {
      showToast('ឈ្មោះភ្ញៀវនេះមានរួចហើយក្នុងបញ្ជី!');
      return;
    }

    const newGuest = {
      id: makeId(),
      name: clean,
      group: selectedGroup,
      sent: false,
      createdAt: new Date().toISOString(),
    };
    setGuests((prev) => [newGuest, ...prev]);
    setNameInput('');
    showToast(`បានបន្ថែម "${clean}" ដោយជោគជ័យ ✓`);
  };

  const handleAddBulk = (e) => {
    e.preventDefault();
    const lines = bulkInput
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (!lines.length) return;

    const existingNames = new Set(guests.map((g) => g.name.toLowerCase()));
    const added = [];

    lines.forEach((line) => {
      // Optional "Name | Group" or "Name, VIP" format support
      let rawName = line;
      let rowGroup = selectedGroup;
      const parts = line.split(/\s*[|\t]\s*/);
      if (parts.length >= 2) {
        rawName = parts[0];
        const matchedG = GROUPS.find((g) => g.toLowerCase() === parts[1].toLowerCase());
        if (matchedG) rowGroup = matchedG;
      }

      const clean = sanitizeGuestName(rawName);
      if (!clean || existingNames.has(clean.toLowerCase())) return;
      existingNames.add(clean.toLowerCase());
      added.push({
        id: makeId(),
        name: clean,
        group: rowGroup,
        sent: false,
        createdAt: new Date().toISOString(),
      });
    });

    if (!added.length) {
      showToast('ពុំមានឈ្មោះថ្មីត្រូវបានបន្ថែមទេ (អាចស្ទួនឈ្មោះ)');
      return;
    }

    setGuests((prev) => [...added, ...prev]);
    setBulkInput('');
    showToast(`បានបន្ថែមភ្ញៀវចំនួន ${added.length} នាក់ ✓`);
  };

  const toggleSent = (id) => {
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...g, sent: !g.sent } : g))
    );
  };

  const markSent = (id) => {
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...g, sent: true } : g))
    );
  };

  const updateGroup = (id, group) => {
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...g, group } : g))
    );
  };

  const deleteGuest = (id) => {
    setGuests((prev) => prev.filter((g) => g.id !== id));
    showToast('បានលុបឈ្មោះភ្ញៀវចេញពីបញ្ជី');
  };

  const handleCopyLink = async (guest) => {
    const url = buildUrlFor(guest.name);
    try {
      await navigator.clipboard.writeText(url);
      showToast(`បានចម្លងតំណភ្ជាប់សម្រាប់ ${guest.name} ✓`);
    } catch {
      showToast('មិនអាចចម្លងតំណភ្ជាប់បានទេ');
    }
  };

  const handleCopyParagraph = async (guest) => {
    const text = buildParagraphFor(guest.name);
    try {
      await navigator.clipboard.writeText(text);
      showToast(`បានចម្លងសារអញ្ជើញ + តំណភ្ជាប់ ✓`);
    } catch {
      showToast('មិនអាចចម្លងសារបានទេ');
    }
  };

  const handleTelegramShare = (guest) => {
    const url = buildUrlFor(guest.name);
    const greeting = buildKhmerGreeting({
      guestName: guest.name,
      groomNameKh: INVITATION_CONFIG.groom.khmerName,
      brideNameKh: INVITATION_CONFIG.bride.khmerName,
      dateKh: INVITATION_CONFIG.wedding.dateKh,
      timeKh: INVITATION_CONFIG.wedding.timeKh,
      venueKh: INVITATION_CONFIG.venue.nameKh,
      inviteUrl: '',
    });
    const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(greeting)}`;
    window.open(tgUrl, '_blank', 'noopener,noreferrer');
    markSent(guest.id);
  };

  const handleNativeShare = async (guest) => {
    const url = buildUrlFor(guest.name);
    const text = buildParagraphFor(guest.name);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `សូមគោរពអញ្ជើញ ${guest.name}`,
          text,
          url,
        });
        markSent(guest.id);
        return;
      } catch {
        // User cancelled share sheet
        return;
      }
    }
    await handleCopyParagraph(guest);
  };

  const handleExportCsv = () => {
    const headers = ['Guest Name', 'Group', 'Sent Status', 'Personalized URL', 'Created At'];
    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = guests.map((g) =>
      [
        escapeCsv(g.name),
        escapeCsv(g.group),
        escapeCsv(g.sent ? 'Sent' : 'Pending'),
        escapeCsv(buildUrlFor(g.name)),
        escapeCsv(g.createdAt || ''),
      ].join(',')
    );
    // Prepend UTF-8 BOM so Microsoft Excel renders Khmer script cleanly
    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const dlUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = dlUrl;
    a.download = `e3-ivory-ribbon-guests-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(dlUrl), 1500);
    showToast('បានទាញយកឯកសារ CSV រួចរាល់ ✓');
  };  const stats = useMemo(() => {
    const total = guests.length;
    const sent = guests.filter((g) => g.sent).length;
    const vip = guests.filter((g) => g.group === 'VIP').length;
    return {
      total,
      sent,
      pending: total - sent,
      vip,
    };
  }, [guests]);

  const filteredGuests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return guests.filter((g) => {
      if (filterGroup !== 'All' && g.group !== filterGroup) return false;
      if (filterStatus === 'Sent' && !g.sent) return false;
      if (filterStatus === 'Unsent' && g.sent) return false;
      if (q && !g.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [guests, searchQuery, filterGroup, filterStatus]);

  const liveCleanedInput = sanitizeGuestName(nameInput);

  return (
    <div className="min-h-dvh bg-[#F7F3EC] text-[#2E2210] pb-16">
      {/* Top Studio Header */}
      <header className="bg-gradient-to-r from-[#5C4512] via-[#8A6A1F] to-[#5C4512] text-[#FBF8F1] border-b border-[#C6A24C]/55 shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-5 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={INVITATION_CONFIG.studio.logo}
              alt="LurnLurn Cambodia"
              width="40"
              height="40"
              className="w-10 h-10 rounded-full border border-[#EAD18F]/60"
            />
            <div>
              <p className="font-editorial text-xs uppercase tracking-[0.22em] text-[#EAD18F]">
                Host Guest Link Manager · {INVITATION_CONFIG.edition}
              </p>
              <h1 className="font-moul text-base sm:text-lg text-white">
                {INVITATION_CONFIG.groom.khmerName} &amp; {INVITATION_CONFIG.bride.khmerName}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 border border-[#EAD18F]/45 text-xs font-khmer text-[#FBF8F1] transition"
            >
              <span>មើលធៀបដើម</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#EAD18F]" />
            </a>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#C6A24C] hover:bg-[#B8923D] text-[#261C0C] text-xs font-khmer font-bold shadow-sm transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast ? (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#322512] text-[#FBF8F1] border border-[#C6A24C] px-4 py-2.5 text-xs sm:text-sm font-khmer shadow-xl"
        >
          <Check className="w-4 h-4 text-[#EAD18F] shrink-0" />
          <span>{toast}</span>
        </div>
      ) : null}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { labelKh: 'ភ្ញៀវសរុប', labelEn: 'Total Guests', val: stats.total },
            { labelKh: 'បានផ្ញើរួច', labelEn: 'Sent', val: stats.sent },
            { labelKh: 'មិនទាន់ផ្ញើ', labelEn: 'Pending', val: stats.pending },
            { labelKh: 'ភ្ញៀវ VIP', labelEn: 'VIP Guests', val: stats.vip },
          ].map((item) => (
            <div
              key={item.labelEn}
              className="rounded-2xl bg-white/95 border border-[#C6A24C]/40 p-4 shadow-sm"
            >
              <p className="font-editorial text-[11px] uppercase tracking-[0.16em] text-[#8E6D20]">
                {item.labelEn}
              </p>
              <p className="text-2xl font-bold text-[#5A4314] mt-0.5">{item.val}</p>
              <p className="font-khmer text-xs text-[#8A6A1F]/80">{item.labelKh}</p>
            </div>
          ))}
        </div>

        {/* Add Guests Card (Single & Bulk Tabs) */}
        <section className="rounded-3xl bg-white/95 border border-[#C6A24C]/45 p-5 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7DEC9]">
            <div className="inline-flex rounded-full p-1 bg-[#F2EBDD] border border-[#C6A24C]/35">
              <button
                type="button"
                onClick={() => setTab('single')}
                className={`px-4 py-1.5 rounded-full text-xs font-khmer font-semibold transition cursor-pointer ${
                  tab === 'single'
                    ? 'bg-[#8A6A1F] text-white shadow-sm'
                    : 'text-[#8A6A1F] hover:text-[#2E2210]'
                }`}
              >
                + បន្ថែមម្តងម្នាក់ (Single)
              </button>
              <button
                type="button"
                onClick={() => setTab('bulk')}
                className={`px-4 py-1.5 rounded-full text-xs font-khmer font-semibold transition cursor-pointer ${
                  tab === 'bulk'
                    ? 'bg-[#8A6A1F] text-white shadow-sm'
                    : 'text-[#8A6A1F] hover:text-[#2E2210]'
                }`}
              >
                + បន្ថែមច្រើននាក់ (Bulk Paste)
              </button>
            </div>

            {/* Group Tag Selector */}
            <div className="flex items-center gap-1.5">
              <span className="font-khmer text-xs text-[#8A6A1F] mr-1">ក្រុម៖</span>
              {GROUPS.map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setSelectedGroup(grp)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
                    selectedGroup === grp
                      ? 'bg-[#8A6A1F] text-[#F7E5B4] border-[#C6A24C]'
                      : 'bg-[#FAF7F0] text-[#8A6A1F] border-[#C6A24C]/30 hover:border-[#C6A24C]'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>

          {tab === 'single' ? (
            <form onSubmit={handleAddSingle} className="mt-4 space-y-4">
              {/* Khmer Honorific Quick-Chips */}
              <div className="space-y-2">
                <p className="font-khmer text-xs text-[#7A5C1E] font-medium">
                  គោរមងាររហ័ស (ចុចដើម្បីបន្ថែមមុខ ឬខាងក្រោយឈ្មោះ)៖
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PREFIX_HONORIFICS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => applyPrefixChip(chip)}
                      className="px-2.5 py-1 rounded-full bg-[#FAF5EA] hover:bg-[#EFE3C8] border border-[#C6A24C]/45 text-xs font-khmer text-[#5A4314] transition cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                  <span className="w-px h-5 bg-[#C6A24C]/35 self-center mx-1" />
                  {SUFFIX_HONORIFICS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => applySuffixChip(chip)}
                      className="px-2.5 py-1 rounded-full bg-[#F6EDD5] hover:bg-[#EEDFB8] border border-[#8A6A1F]/25 text-xs font-khmer text-[#8A6A1F] transition cursor-pointer"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="ឧ. លោក Heng និងភរិយា ឬ ឯកឧត្តម សុខ សំណាង..."
                  maxLength={120}
                  className="flex-1 rounded-2xl border border-[#C6A24C]/55 bg-[#FFFDF9] px-4 py-2.5 font-khmer text-sm text-[#2E2210] placeholder:text-[#8A6A1F]/45 focus:outline-none focus:ring-2 focus:ring-[#8A6A1F]"
                />
                <button
                  type="submit"
                  disabled={!liveCleanedInput}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-2.5 bg-[#8A6A1F] hover:bg-[#6E5216] disabled:opacity-45 text-white border border-[#C6A24C]/70 font-khmer text-sm font-semibold transition cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#EAD18F]" />
                  <span>បង្កើតតំណអញ្ជើញ</span>
                </button>
              </div>

              {liveCleanedInput ? (
                <div className="rounded-2xl bg-[#FAF6EC] border border-[#C6A24C]/35 p-3 text-xs space-y-1">
                  <p className="font-khmer text-[#7A5C1E]">
                    តំណភ្ជាប់ផ្ទាល់ខ្លួន៖{' '}
                    <span className="font-mono text-[#5A4314] break-all">
                      {buildUrlFor(liveCleanedInput)}
                    </span>
                  </p>
                </div>
              ) : null}
            </form>
          ) : (
            <form onSubmit={handleAddBulk} className="mt-4 space-y-3">
              <p className="font-khmer text-xs text-[#8A6A1F]">
                បិទភ្ជាប់បញ្ជីឈ្មោះភ្ញៀវ (១ បន្ទាត់ = ភ្ញៀវ ១ នាក់, អាចដាក់ <code className="bg-[#FAF5EA] px-1 rounded">ឈ្មោះ | VIP</code> បាន)៖
              </p>
              <textarea
                rows={5}
                value={bulkInput}
                onChange={(e) => setBulkInput(e.target.value)}
                placeholder={'លោក សុខ ចាន់ និងភរិយា\nអ្នកនាង លី សុភា | VIP\nលោក David & Family | Work'}
                className="w-full rounded-2xl border border-[#C6A24C]/55 bg-[#FFFDF9] p-3.5 font-khmer text-sm text-[#2E2210] focus:outline-none focus:ring-2 focus:ring-[#8A6A1F]"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!bulkInput.trim()}
                  className="inline-flex items-center gap-2 rounded-2xl px-6 py-2.5 bg-[#8A6A1F] hover:bg-[#6E5216] disabled:opacity-45 text-white border border-[#C6A24C]/70 font-khmer text-sm font-semibold transition cursor-pointer"
                >
                  <Users className="w-4 h-4 text-[#EAD18F]" />
                  <span>បន្ថែមបញ្ជីភ្ញៀវទាំងអស់</span>
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Search & Filter Controls */}
        <section className="rounded-3xl bg-white/95 border border-[#C6A24C]/45 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8A6A1F]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ស្វែងរកឈ្មោះភ្ញៀវ..."
                className="w-full rounded-full border border-[#C6A24C]/45 bg-[#FFFDF9] pl-10 pr-4 py-2 font-khmer text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#8A6A1F]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {['All', ...GROUPS].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setFilterGroup(grp)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    filterGroup === grp
                      ? 'bg-[#8A6A1F] text-white'
                      : 'bg-[#F4EEE2] text-[#8A6A1F] hover:bg-[#EAE0CC]'
                  }`}
                >
                  {grp === 'All' ? 'ទាំងអស់' : grp}
                </button>
              ))}

              <span className="w-px h-4 bg-[#C6A24C]/40 mx-1" />

              {[
                { id: 'All', label: 'គ្រប់ស្ថានភាព' },
                { id: 'Unsent', label: 'មិនទាន់ផ្ញើ' },
                { id: 'Sent', label: 'បានផ្ញើ ✓' },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setFilterStatus(st.id)}
                  className={`px-3 py-1 rounded-full text-xs font-khmer transition cursor-pointer ${
                    filterStatus === st.id
                      ? 'bg-[#8E6D20] text-white'
                      : 'bg-[#F4EEE2] text-[#7A5C1E] hover:bg-[#EAE0CC]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Guest List */}
          {filteredGuests.length === 0 ? (
            <div className="py-12 text-center text-[#8A6A1F]/70 font-khmer text-sm">
              ពុំមានឈ្មោះភ្ញៀវត្រូវនឹងការស្វែងរកនេះទេ។
            </div>
          ) : (
            <div className="space-y-3">
              {filteredGuests.map((guest) => {
                const guestUrl = buildUrlFor(guest.name);
                return (
                  <div
                    key={guest.id}
                    className={`rounded-2xl border p-4 transition ${
                      guest.sent
                        ? 'bg-[#FAF9F5] border-[#C6A24C]/30'
                        : 'bg-[#FFFDF9] border-[#C6A24C]/55 shadow-[0_4px_14px_-6px_rgba(138,106,31,0.12)]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleSent(guest.id)}
                            title="ប្តូរស្ថានភាពផ្ញើ (Toggle Sent)"
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-khmer font-semibold border transition cursor-pointer ${
                              guest.sent
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                : 'bg-amber-50/70 text-[#8E6D20] border-[#C6A24C]/50'
                            }`}
                          >
                            {guest.sent ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-[#C6A24C]" />
                            )}
                            <span>{guest.sent ? 'បានផ្ញើ' : 'មិនទាន់ផ្ញើ'}</span>
                          </button>

                          <select
                            aria-label="ជ្រើសរើសក្រុម"
                            value={guest.group}
                            onChange={(e) => updateGroup(guest.id, e.target.value)}
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold border cursor-pointer focus:outline-none ${
                              GROUP_BADGE_STYLES[guest.group] || GROUP_BADGE_STYLES.Friends
                            }`}
                          >
                            {GROUPS.map((g) => (
                              <option key={g} value={g} className="bg-white text-[#2E2210]">
                                {g}
                              </option>
                            ))}
                          </select>

                          <h3 className="font-khmer text-base font-bold text-[#3E2E12] break-words">
                            {guest.name}
                          </h3>
                        </div>

                        <p className="font-mono text-[11px] text-[#8A6A1F]/75 truncate">
                          {guestUrl}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyLink(guest)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF5EA] hover:bg-[#EFE3C8] border border-[#C6A24C]/50 text-xs font-khmer text-[#5A4314] transition cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5 text-[#8E6D20]" />
                          <span>ចម្លង Link</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyParagraph(guest)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#8A6A1F] hover:bg-[#6E5216] text-white border border-[#C6A24C]/60 text-xs font-khmer transition cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#EAD18F]" />
                          <span>ចម្លងសារខ្មែរ + Link</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleTelegramShare(guest)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2481CC] hover:bg-[#1E6FB0] text-white text-xs font-khmer transition cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Telegram</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleNativeShare(guest)}
                          title="ចែករំលែក (Native Share)"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F6EDD5] hover:bg-[#EEDFB8] text-[#8A6A1F] border border-[#8A6A1F]/25 transition cursor-pointer"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setPreviewGuest(guest)}
                          title="មើលគំរូក្របមុខ (Live Preview)"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FAF5EA] hover:bg-[#EFE3C8] border border-[#C6A24C]/45 text-xs font-khmer text-[#7A5C1E] transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteGuest(guest.id)}
                          title="លុបឈ្មោះភ្ញៀវ"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-red-50 text-red-600/75 hover:text-red-700 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Live Gatefold Cover Preview Modal */}
      {previewGuest ? (
        <div
          onClick={() => setPreviewGuest(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1609]/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-[#FAF6ED] border border-[#C6A24C] p-4 sm:p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E7DEC9]">
              <div>
                <p className="font-editorial text-xs uppercase tracking-[0.2em] text-[#8E6D20]">
                  Live Cover &amp; Greeting Preview
                </p>
                <p className="font-khmer text-sm font-bold text-[#5A4314]">
                  {previewGuest.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewGuest(null)}
                className="w-8 h-8 rounded-full bg-[#EDE3D0] hover:bg-[#E0D2B8] flex items-center justify-center text-[#5A4314] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Aspect-locked 720:874 miniature cover preview */}
            <div className="relative mx-auto w-60 aspect-[720/874] rounded-2xl overflow-hidden border border-[#C6A24C]/60 shadow-lg">
              <img
                src="/images/intro-gatefold-poster.webp"
                alt="Gatefold Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-2 top-[12%] flex justify-center scale-[0.76] origin-top">
                <GuestCalligraphyCrest guestName={previewGuest.name} />
              </div>
            </div>

            <pre className="mt-3 max-h-32 overflow-y-auto whitespace-pre-wrap rounded-xl bg-white p-3 border border-[#C6A24C]/35 font-khmer text-xs text-[#322512]">
              {buildParagraphFor(previewGuest.name)}
            </pre>

            <div className="mt-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => handleCopyParagraph(previewGuest)}
                className="px-4 py-2 rounded-full bg-[#8A6A1F] text-white text-xs font-khmer cursor-pointer"
              >
                ចម្លងសារខ្មែរ + Link
              </button>
              <a
                href={buildUrlFor(previewGuest.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#C6A24C] text-[#261C0C] text-xs font-khmer font-bold"
              >
                <span>បើកមើលធៀបផ្ទាល់</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}