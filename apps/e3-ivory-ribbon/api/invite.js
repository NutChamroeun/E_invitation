import fs from 'node:fs';
import path from 'node:path';
import {
  decodeGuestSlug,
  buildKhmerOgDescription,
  sanitizeGuestName,
} from '@lurnlurn/guest-kit';

const COUPLE_META = {
  groomNameKh: 'សុខ វិសាល',
  brideNameKh: 'ចាន់ សុភា',
  groomNameEn: 'Sok Visal',
  brideNameEn: 'Chan Sophea',
  dateKh: 'ថ្ងៃសៅរ៍ ទី២០ ខែកុម្ភៈ ឆ្នាំ២០២៧',
  timeKh: '៥:០០ ល្ងាច',
  venueKh: 'មជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ · ភ្នំពេញ',
  defaultOrigin: 'https://e3-ivory-ribbon.vercel.app',
};

// Module-level cached HTML template (per server-hoist-static-io best practice)
let cachedHtmlTemplate = null;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveOrigin(req) {
  const protoHeader = req.headers?.['x-forwarded-proto'] || 'https';
  const proto = String(protoHeader).split(',')[0].trim() || 'https';
  const hostHeader =
    req.headers?.['x-forwarded-host'] || req.headers?.host || '';
  const host = String(hostHeader).split(',')[0].trim();
  if (!host) return COUPLE_META.defaultOrigin;
  return `${proto}://${host}`;
}

async function loadIndexHtmlTemplate(origin) {
  if (cachedHtmlTemplate) return cachedHtmlTemplate;

  const candidates = [
    path.join(process.cwd(), 'dist', 'index.html'),
    path.join(process.cwd(), 'index.html'),
  ];

  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const html = fs.readFileSync(filePath, 'utf8');
        if (html && html.includes('<div id="root">')) {
          cachedHtmlTemplate = html;
          return html;
        }
      }
    } catch {
      // Fall through to remote fetch fallback
    }
  }

  try {
    const res = await fetch(`${origin}/index.html`);
    if (res.ok) {
      const html = await res.text();
      if (html && html.includes('<div id="root">')) {
        cachedHtmlTemplate = html;
        return html;
      }
    }
  } catch {
    // Minimal emergency shell fallback
  }

  return `<!doctype html>
<html lang="km">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>សិរីមង្គលអាពាហ៍ពិពាហ៍</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;
}

function extractGuestFromRequest(req) {
  if (req.query?.slug) {
    const decoded = decodeGuestSlug(req.query.slug);
    if (decoded) return decoded;
  }

  const rawUrl = String(req.url || '/');
  const [pathnamePart, searchPart = ''] = rawUrl.split('?');
  const pathMatch = pathnamePart.match(/^\/(?:invite|to)\/(.+)$/i);
  if (pathMatch && pathMatch[1]) {
    const decoded = decodeGuestSlug(pathMatch[1]);
    if (decoded) return decoded;
  }

  if (req.query?.to) {
    return decodeGuestSlug(req.query.to);
  }

  if (searchPart) {
    const params = new URLSearchParams(searchPart);
    if (params.get('slug')) return decodeGuestSlug(params.get('slug'));
    if (params.get('to')) return decodeGuestSlug(params.get('to'));
    const legacy = [params.get('guest'), params.get('guest2')]
      .map((v) => sanitizeGuestName(v))
      .filter(Boolean);
    if (legacy.length > 0) return sanitizeGuestName(legacy.join(' និង '));
  }

  return '';
}

export function injectGuestOgHtml(templateHtml, { guestName, origin, requestPath }) {
  const cleanGuest = sanitizeGuestName(guestName);
  const coupleKh = `${COUPLE_META.groomNameKh} & ${COUPLE_META.brideNameKh}`;

  const pageTitle = cleanGuest
    ? `សូមគោរពអញ្ជើញ ${cleanGuest} — សិរីមង្គលអាពាហ៍ពិពាហ៍ ${coupleKh}`
    : `សិរីមង្គលអាពាហ៍ពិពាហ៍ ${coupleKh} | ${COUPLE_META.groomNameEn} & ${COUPLE_META.brideNameEn}`;

  const ogDescription = buildKhmerOgDescription({
    guestName: cleanGuest,
    groomNameKh: COUPLE_META.groomNameKh,
    brideNameKh: COUPLE_META.brideNameKh,
    dateKh: COUPLE_META.dateKh,
    timeKh: COUPLE_META.timeKh,
    venueKh: COUPLE_META.venueKh,
  });

  const cleanOrigin = String(origin || COUPLE_META.defaultOrigin).replace(/\/+$/, '');
  const canonicalUrl = `${cleanOrigin}${requestPath || '/'}`;
  const ogImageUrl = `${cleanOrigin}/images/og-cover.jpg`;

  const escapedTitle = escapeHtml(pageTitle);
  const escapedDesc = escapeHtml(ogDescription);
  const escapedUrl = escapeHtml(canonicalUrl);
  const escapedImage = escapeHtml(ogImageUrl);

  const safeJsonGuest = JSON.stringify(cleanGuest).replace(/</g, '\\u003c');

  const ogBlock = [
    `<title>${escapedTitle}</title>`,
    `<meta name="description" content="${escapedDesc}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="km_KH" />`,
    `<meta property="og:site_name" content="LurnLurn Cambodia — E3 Ivory Ribbon" />`,
    `<meta property="og:title" content="${escapedTitle}" />`,
    `<meta property="og:description" content="${escapedDesc}" />`,
    `<meta property="og:url" content="${escapedUrl}" />`,
    `<meta property="og:image" content="${escapedImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapedTitle}" />`,
    `<meta name="twitter:description" content="${escapedDesc}" />`,
    `<meta name="twitter:image" content="${escapedImage}" />`,
    `<script>window.__INVITE_GUEST__=${safeJsonGuest};</script>`,
  ].join('\n    ');

  // Strip existing default title/OG tags inside <!-- OG_META_START -->...<!-- OG_META_END --> or <title>
  if (templateHtml.includes('<!-- OG_META_START -->') && templateHtml.includes('<!-- OG_META_END -->')) {
    return templateHtml.replace(
      /<!-- OG_META_START -->[\s\S]*?<!-- OG_META_END -->/,
      `<!-- OG_META_START -->\n    ${ogBlock}\n    <!-- OG_META_END -->`
    );
  }

  return templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace('</head>', `    ${ogBlock}\n  </head>`);
}

export default async function handler(req, res) {
  const origin = resolveOrigin(req);
  const guestName = extractGuestFromRequest(req);
  const rawPath = String(req.url || '/').split('?')[0] || '/';
  const template = await loadIndexHtmlTemplate(origin);

  const html = injectGuestOgHtml(template, {
    guestName,
    origin,
    requestPath: rawPath,
  });

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return res.status(200).send(html);
}