import type { APIRoute } from 'astro';
import { timingSafeEqual } from 'node:crypto';
import { sanity } from '../../lib/content';

// One-off content updates that must also land in Sanity (where the live copy lives).
// POST /api/content-update with the header x-edit-key: <EDIT_LINK_KEY>.
// Each update only touches the fields named here and is safe to run twice.
const api = `https://${sanity.projectId}.api.sanity.io/v${sanity.apiVersion}/data`;

// Q1 2027 assets: the Intensive's four procedures, in the client's order and wording.
const procedures = [
  { match: /photography/i, title: 'New Patient Experience', subtitle: 'and Photography' },
  { match: /^direct/i, title: 'Direct', subtitle: 'Composite Veneers' },
  { match: /smile design/i, title: 'Smile Design, Indirect Preparation', subtitle: 'and Provisionals' },
  { match: /^(bonding|cementation)/i, title: 'Cementation of', subtitle: 'Indirect Restorations' },
];
const elearning = { from: /^E-learning course: Single-Tooth/i, to: 'E-learning course: Single-Tooth Anterior Direct Composite Veneer' };

export const POST: APIRoute = async ({ request }) => {
  const key = (process.env.EDIT_LINK_KEY ?? '').trim();
  const token = (process.env.SANITY_EDIT_TOKEN ?? '').trim();
  const a = Buffer.from((request.headers.get('x-edit-key') ?? '').trim());
  const b = Buffer.from(key);
  if (key.length < 20 || !token || a.length !== b.length || !timingSafeEqual(a, b)) return new Response('Not found', { status: 404 });

  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  const query = encodeURIComponent('*[_id in ["intensivePage","homePage","testimonialsPage","siteSettings"]]');
  const read = await fetch(`${api}/query/${sanity.dataset}?query=${query}&perspective=raw`, { headers });
  if (!read.ok) return Response.json({ step: 'read', status: read.status }, { status: 502 });
  const docs: any[] = (await read.json()).result ?? [];
  const mutations: any[] = [];
  const done: string[] = [];

  const intensive = docs.find((d) => d._id === 'intensivePage');
  const items: any[] = intensive?.modules?.items ?? [];
  if (items.length === 4) {
    const next = procedures.map((p) => {
      const item = items.find((i) => p.match.test(`${i.title} ${i.subtitle ?? ''}`.trim()));
      return item && { ...item, title: p.title, subtitle: p.subtitle };
    });
    if (next.every(Boolean) && new Set(next.map((n) => n._key)).size === 4) {
      mutations.push({ patch: { id: 'intensivePage', set: { 'modules.items': next, 'modules.eyebrow': 'Two days. Four procedures. Real patients.' } } });
      done.push('intensive procedures');
    }
  }

  const home = docs.find((d) => d._id === 'homePage');
  const rows: any[] = home?.pricing?.founding?.rows ?? [];
  const row = rows.find((r) => elearning.from.test(r.label ?? ''));
  if (row?._key) {
    mutations.push({ patch: { id: 'homePage', set: { [`pricing.founding.rows[_key=="${row._key}"].label`]: elearning.to } } });
    done.push('e-learning title');
  }

  // New phone-format testimonial (VAPK8ewGcus): Intensive page shorts + testimonials page.
  const short = 'VAPK8ewGcus';
  const shorts: string[] = intensive?.tuition?.shortVideoYoutubeIds ?? [];
  if (shorts.length && !shorts.includes(short)) {
    mutations.push({ patch: { id: 'intensivePage', set: { 'tuition.shortVideoYoutubeIds': [...shorts, short] } } });
    done.push('intensive short video');
  }
  // Testimonials page: the newest widescreen video goes first and replaces the phone-format one.
  const testimonials = docs.find((d) => d._id === 'testimonialsPage');
  const group = (testimonials?.groups ?? []).find((g: any) => /intensive/i.test(g.title ?? ''));
  const wide = 'K9Fu_d-RyaE';
  if (group?._key && ((group.youtubeIds ?? [])[0] !== wide || (group.shortYoutubeIds ?? []).length)) {
    const sel = `groups[_key=="${group._key}"]`;
    mutations.push({ patch: { id: 'testimonialsPage', set: { [`${sel}.youtubeIds`]: [wide, ...(group.youtubeIds ?? []).filter((v: string) => v !== wide)] }, unset: [`${sel}.shortYoutubeIds`] } });
    done.push('testimonials newest video');
  }

  // Navigation: add the Microlearnings page after One on One.
  const settings = docs.find((d) => d._id === 'siteSettings');
  const nav: any[] = settings?.navigation ?? [];
  if (nav.length && !nav.some((n) => n.href === '/microlearnings')) {
    const at = nav.findIndex((n) => n.href === '/one-on-one');
    const next = [...nav];
    next.splice(at < 0 ? nav.length : at + 1, 0, { _key: 'microlearnings', label: 'Microlearnings', href: '/microlearnings' });
    mutations.push({ patch: { id: 'siteSettings', set: { navigation: next } } });
    done.push('navigation');
  }

  if (!mutations.length) return Response.json({ applied: [], note: 'nothing matched' });
  const write = await fetch(`${api}/mutate/${sanity.dataset}`, { method: 'POST', headers, body: JSON.stringify({ mutations }) });
  return Response.json({ applied: write.ok ? done : [], status: write.status, error: write.ok ? undefined : (await write.text()).slice(0, 300) }, { status: write.ok ? 200 : 502, headers: { 'Cache-Control': 'no-store' } });
};
