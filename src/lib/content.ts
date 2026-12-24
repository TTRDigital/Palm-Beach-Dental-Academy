// Loads page content from Sanity and falls back, field by field, to content/seed.mjs.
import { documents } from '../../content/seed.mjs';
import { toBlocks } from '../../content/rich.mjs';
import { AsyncLocalStorage } from 'node:async_hooks';
import { stegaEncodeSourceMap } from '@sanity/client/stega';

// Set per request by src/middleware.ts. In edit mode text carries invisible
// markers that let the Studio's Presentation view open the right field on click.
export const requestMode = new AsyncLocalStorage<{ edit: boolean }>();
const isEdit = () => requestMode.getStore()?.edit === true;

// Values used in links, lookups and <head> must stay clean.
const plainKeys = /(link|href|url|youtubeIds?|endDate|phone|email|seoTitle|seoDescription|alt)$/i;

export const sanity = { projectId: 'kzm0bb3d', dataset: 'production', apiVersion: '2024-01-01' };

type Any = Record<string, any>;

// Seed markers -> the same shapes Sanity returns.
function fromSeed(v: any): any {
  if (Array.isArray(v)) return v.map(fromSeed);
  if (v && typeof v === 'object') {
    if ('_img' in v) return { _local: v._img, alt: v.alt };
    if ('_pt' in v) return toBlocks(v._pt);
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fromSeed(x)]));
  }
  return v;
}

// Sanity wins wherever it has a value; arrays are taken whole.
function merge(base: any, over: any): any {
  if (over === undefined || over === null) return base;
  if (Array.isArray(over) || Array.isArray(base)) return Array.isArray(over) ? over : base;
  if (base && typeof base === 'object' && typeof over === 'object') {
    if ('_local' in base) return over.asset?._ref ? { ...over, alt: over.alt ?? base.alt } : base;
    const out: Any = { ...base };
    for (const k of Object.keys(over)) if (!k.startsWith('_')) out[k] = merge(base[k], over[k]);
    return out;
  }
  return over;
}

const fallback: Any = Object.fromEntries(Object.entries(documents).map(([id, d]: [string, any]) => [id, fromSeed(d.data)]));

let cache: { at: number; data: Promise<Any> } | undefined;

async function load(edit: boolean): Promise<Any> {
  const ids = Object.keys(documents);
  const query = encodeURIComponent(`*[_id in ${JSON.stringify(ids)}]`);
  // The dataset is private, so reads need SANITY_READ_TOKEN (a Viewer token set in Vercel).
  // With it, edit mode also shows unpublished drafts; visitors only ever get published content.
  const token = process.env.SANITY_READ_TOKEN;
  const host = edit ? 'api' : 'apicdn';
  const perspective = edit && token ? 'previewDrafts' : 'published';
  const url = `https://${sanity.projectId}.${host}.sanity.io/v${sanity.apiVersion}/data/query/${sanity.dataset}?query=${query}&perspective=${perspective}${edit ? '&resultSourceMap=withKeyArraySelector' : ''}`;
  let docs: Any[] = [];
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000), headers: token ? { Authorization: `Bearer ${token}` } : {} });
    if (res.ok) {
      const body = await res.json();
      docs = body.result ?? [];
      if (edit && body.resultSourceMap) {
        docs = stegaEncodeSourceMap(docs, body.resultSourceMap, {
          enabled: true,
          studioUrl: '/studio',
          filter: (props) => !props.sourcePath.some((part) => typeof part === 'string' && plainKeys.test(part)) && props.filterDefault(props),
        });
      }
    }
  } catch {
    // Sanity unreachable: the site still renders from the seed content.
  }
  const byId = Object.fromEntries(docs.map((d) => [d._id, d]));
  return Object.fromEntries(ids.map((id) => [id, merge(fallback[id], byId[id])]));
}

export async function getContent(): Promise<Any> {
  if (isEdit()) return load(true);
  if (!cache || Date.now() - cache.at > 30_000) cache = { at: Date.now(), data: load(false) };
  return cache.data;
}

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, '').replace(/^1/, '')}`;
// The amount in a price text ("$5,500", "40 Minutes | $590") as a number, for the Meta pixel.
export const dollars = (text = '') => Number(/\$\s*(\d[\d,]*(?:\.\d+)?)/.exec(text)?.[1].replaceAll(',', '')) || undefined;
export const checkoutOrEmail = (url: string | undefined, email: string, subject: string) =>
  url || `mailto:${email}?subject=${encodeURIComponent(subject)}`;

// image-<id>-<w>x<h>-<ext>  ->  cdn.sanity.io URL
export function sanityImage(ref: string) {
  const m = /^image-([a-zA-Z0-9]+)-(\d+)x(\d+)-(\w+)$/.exec(ref);
  if (!m) return undefined;
  const base = `https://cdn.sanity.io/images/${sanity.projectId}/${sanity.dataset}/${m[1]}-${m[2]}x${m[3]}.${m[4]}`;
  return { base, width: Number(m[2]), height: Number(m[3]) };
}
