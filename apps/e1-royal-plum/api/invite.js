function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function decodeSlug(raw) {
  if (!raw) return ''
  try {
    return decodeURIComponent(raw).replace(/-/g, ' ').trim().slice(0, 80)
  } catch {
    return String(raw).replace(/-/g, ' ').trim().slice(0, 80)
  }
}

export default async function handler(req, res) {
  const proto = req.headers['x-forwarded-proto'] || 'https'
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'e-invitation-orcin.vercel.app'
  const origin = `${proto}://${host}`

  const rawSlug = Array.isArray(req.query.slug) ? req.query.slug.join('/') : req.query.slug || ''
  const guestName = decodeSlug(rawSlug)

  const coupleTitle = 'សុខ វិសាល និង ចាន់ សុភា'
  const ogTitle = guestName
    ? `សូមគោរពអញ្ជើញ ${guestName} · ${coupleTitle}`
    : `${coupleTitle} · សិរីមង្គលអាពាហ៍ពិពាហ៍`

  const ogDescription = guestName
    ? `យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ${guestName} ចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់ ${coupleTitle} នៅថ្ងៃសៅរ៍ ទី២០ ខែកុម្ភៈ ឆ្នាំ២០២៧ នៅមជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ។ វត្តមានរបស់ភ្ញៀវគ្រប់រូប ជាកិត្តិយសរបស់គ្រួសារយើងខ្ញុំទាំងមូល។`
    : `យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់ ${coupleTitle} នៅថ្ងៃសៅរ៍ ទី២០ ខែកុម្ភៈ ឆ្នាំ២០២៧ នៅមជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ។`

  const pageUrl = rawSlug ? `${origin}/invite/${encodeURIComponent(rawSlug)}` : `${origin}/`

  try {
    const upstream = await fetch(`${origin}/index.html`)
    let html = await upstream.text()

    const safeTitle = escapeHtml(ogTitle)
    const safeDesc = escapeHtml(ogDescription)
    const safeUrl = escapeHtml(pageUrl)

    html = html
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${safeDesc}" />`)
      .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${safeUrl}" />`)
      .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitle}" />`)
      .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${safeDesc}" />`)
      .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeTitle}" />`)
      .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeDesc}" />`)

    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
    res.status(200).send(html)
  } catch {
    res.redirect(302, '/')
  }
}