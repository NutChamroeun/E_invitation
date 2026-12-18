import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  encodeGuestSlug,
  decodeGuestSlug,
  buildGuestInviteUrl,
  buildKhmerGreeting,
  parseInviteRoute,
} from '@lurnlurn/guest-kit';
import { injectGuestOgHtml } from '../api/invite.js';
import { segmentKhmerGraphemes, toKhmerDigits } from '../src/lib/khmer.js';
import INVITATION_CONFIG from '../src/config/invitation.js';

console.log('--- Verifying @lurnlurn/guest-kit ---');

const testNames = [
  'លោក Heng និងភរិយា',
  'ឯកឧត្តម សុខ ចាន់ថុន និងលោកជំទាវ',
  'អ្នកនាង ចាន់ ម៉ាលីស និងគ្រួសារ',
  'Mr. Jean-Paul & Family',
  'កញ្ញា Sophea - VIP',
];

for (const name of testNames) {
  const slug = encodeGuestSlug(name);
  assert.ok(slug.length > 0, `Slug should not be empty for ${name}`);
  const decoded = decodeGuestSlug(slug);
  assert.equal(decoded, name, `Roundtrip failed for "${name}" -> "${slug}" -> "${decoded}"`);

  // Also test double-encoded URL (common when shared through Messenger/Telegram redirects)
  const doubleDecoded = decodeGuestSlug(encodeURIComponent(slug));
  assert.equal(doubleDecoded, name, `Double-encoded roundtrip failed for "${name}"`);
}

// Route parser tests
assert.deepEqual(parseInviteRoute('/dashboard', ''), {
  mode: 'dashboard',
  view: 'dashboard',
  guestName: '',
  rawSlug: '',
});
assert.deepEqual(parseInviteRoute('/admin/', ''), {
  mode: 'dashboard',
  view: 'dashboard',
  guestName: '',
  rawSlug: '',
});
assert.equal(
  parseInviteRoute(`/invite/${encodeGuestSlug('លោក Heng និងភរិយា')}`, '').guestName,
  'លោក Heng និងភរិយា'
);
assert.equal(
  parseInviteRoute(`/to/${encodeGuestSlug('អ្នកនាង សុភា')}`, '').guestName,
  'អ្នកនាង សុភា'
);
assert.equal(
  parseInviteRoute('/', '?to=%E1%9E%9B%E1%9F%84%E1%9E%80-Dara').guestName,
  'លោក Dara'
);
assert.equal(
  parseInviteRoute('/', '?guest=លោក%20សុខ&guest2=ភរិយា').guestName,
  'លោក សុខ និង ភរិយា'
);

const url = buildGuestInviteUrl('លោក Heng និងភរិយា', 'https://e3-ivory-ribbon.vercel.app');
assert.ok(url.startsWith('https://e3-ivory-ribbon.vercel.app/invite/'));

const greeting = buildKhmerGreeting({
  guestName: 'លោក Heng និងភរិយា',
  groomNameKh: INVITATION_CONFIG.groom.khmerName,
  brideNameKh: INVITATION_CONFIG.bride.khmerName,
  dateKh: INVITATION_CONFIG.wedding.dateKh,
  timeKh: INVITATION_CONFIG.wedding.timeKh,
  venueKh: INVITATION_CONFIG.venue.nameKh,
  inviteUrl: url,
});
assert.ok(greeting.includes('លោក Heng និងភរិយា'));
assert.ok(greeting.includes(url));

console.log('--- Verifying api/invite.js Dynamic OG Injection & XSS Safety ---');
const indexTemplate = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
const ogHtml = injectGuestOgHtml(indexTemplate, {
  guestName: 'លោក Heng និងភរិយា <script>alert(1)</script>',
  origin: 'https://e3-ivory-ribbon.vercel.app',
  requestPath: `/invite/${encodeGuestSlug('លោក Heng និងភរិយា')}`,
});
assert.ok(ogHtml.includes('សូមគោរពអញ្ជើញ លោក Heng និងភរិយា'));
assert.ok(!ogHtml.includes('<script>alert(1)</script>'), 'XSS script tag must be stripped/escaped');
assert.ok(ogHtml.includes('https://e3-ivory-ribbon.vercel.app/images/og-cover.jpg'));

console.log('--- Verifying Khmer Grapheme Integrity & Digits ---');
assert.equal(toKhmerDigits(2027), '២០២៧');
assert.equal(toKhmerDigits(5, 2), '០៥');

const clusters = segmentKhmerGraphemes('សិរីមង្គលអាពាហ៍ពិពាហ៍');
for (const c of clusters) {
  assert.ok(!c.startsWith('\u17D2'), `Subscript coeng must never detach into standalone cluster: ${c}`);
}

assert.equal(
  INVITATION_CONFIG.closing.gratitudeKh,
  'វត្តមានរបស់ភ្ញៀវគ្រប់រូប ជាកិត្តិយសរបស់គ្រួសារយើងខ្ញុំទាំងមូល។'
);

console.log('ALL VERIFICATION ASSERTIONS PASSED!');