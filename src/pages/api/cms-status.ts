import type { APIRoute } from 'astro';
import { sanity } from '../../lib/content';

// Health check for the CMS connection: says whether the read token is set and
// how many page documents the site can see. Never returns the token or content.
export const GET: APIRoute = async ({ request }) => {
  const token = process.env.SANITY_READ_TOKEN;
  const out: Record<string, unknown> = { tokenSet: Boolean(token) };
  try {
    const query = encodeURIComponent('{"published": *[!(_type match "sanity.*") && !(_id in path("drafts.**"))]._id, "drafts": count(*[_id in path("drafts.**")])}');
    const res = await fetch(`https://${sanity.projectId}.api.sanity.io/v${sanity.apiVersion}/data/query/${sanity.dataset}?query=${query}&perspective=raw`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(8000),
    });
    out.sanityStatus = res.status;
    const body = await res.json();
    out.result = res.ok ? body.result : body.message ?? body.error;
  } catch (err) {
    out.error = (err as Error).message;
  }
  // Edit link: is the Editor token valid for this project, and what may it do?
  const editToken = (process.env.SANITY_EDIT_TOKEN ?? '').trim();
  const edit: Record<string, unknown> = { tokenSet: Boolean(editToken), linkKeySet: (process.env.EDIT_LINK_KEY ?? '').trim().length >= 20 };
  if (editToken) {
    try {
      const res = await fetch(`https://${sanity.projectId}.api.sanity.io/v${sanity.apiVersion}/users/me`, {
        headers: { Authorization: `Bearer ${editToken}` },
        signal: AbortSignal.timeout(8000),
      });
      edit.sanityStatus = res.status;
      const body = await res.json();
      edit.result = res.ok ? { name: body.name, roles: (body.roles ?? []).map((r: { name: string }) => r.name) } : body.message ?? body.error;
    } catch (err) {
      edit.error = (err as Error).message;
    }
  }
  if (editToken) {
    // The exact request the Studio makes when it signs in with a token, from the site's origin.
    try {
      const res = await fetch(`https://${sanity.projectId}.api.sanity.io/v2026-11-24/users/me?includeUserAttributes=true&tag=sanity.studio.users.get-current.initial`, {
        headers: { Authorization: `Bearer ${editToken}`, Origin: new URL(request.url).origin },
        signal: AbortSignal.timeout(8000),
      });
      const text = await res.text();
      edit.studioProbe = { status: res.status, allowOrigin: res.headers.get('access-control-allow-origin'), allowCredentials: res.headers.get('access-control-allow-credentials'), body: res.ok ? 'ok, id ' + (JSON.parse(text).id ? 'present' : 'MISSING') : text.slice(0, 200) };
    } catch (err) {
      edit.studioProbe = (err as Error).message;
    }
  }
  out.editLink = edit;
  return new Response(JSON.stringify(out, null, 2), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
};
