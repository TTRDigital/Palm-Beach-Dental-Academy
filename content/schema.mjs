// Builds the Sanity Studio editing forms from the shape of content/seed.mjs,
// so the forms and the starting content can never drift apart.
import { documents } from './seed.mjs';

const LONG_TEXT = new Set(['text', 'note', 'subheadline', 'answer', 'quote', 'seoDescription', 'intro', 'lead', 'highlight', 'subtitle']);
const DESCRIPTIONS = {
  endDate: 'Last day the Founding Member Special is shown. From the next day the site shows the standard offer and banner automatically.',
  foundingCheckoutUrl: 'Stripe payment link for the founding membership. While empty, the button opens an email to the academy.',
  standardCheckoutUrl: 'Stripe payment link for the standard membership. While empty, the button opens an email to the academy.',
  youtubeId: 'The code after "v=" or "youtu.be/" in the YouTube link, e.g. cxRRmFUzDKU',
  youtubeIds: 'One YouTube video code per item, e.g. cxRRmFUzDKU',
  shortVideoYoutubeIds: 'One YouTube video code per item, e.g. K_sa5yR_Xlk',
  seoTitle: 'Shown in the browser tab and in Google results.',
  seoDescription: 'Shown under the title in Google results.',
  termsDuringFoundingOffer: 'Shown on the standard card while the Founding Member Special is running.',
  nextSteps: 'For example where to log in, or who will write and when. Hidden while empty. Anyone can open this page, so never put a password, an invitation code or a private link here.',
  nextButtonLabel: 'The button shows once it has both a label and a link.',
  nextButtonLink: 'The full address, starting with https://. The button stays hidden without it. Anyone can open this page, so no private link.',
  foundingNote: 'Small text beside the hero button. Only shown while the Founding Member Special is running.',
};

const isImg = (v) => v && typeof v === 'object' && '_img' in v;
const isRich = (v) => v && typeof v === 'object' && '_pt' in v;
const stringType = (name, v) => (name === 'endDate' ? 'date' : LONG_TEXT.has(name) || String(v).length > 100 ? 'text' : 'string');

function field(name, value) {
  const base = { name, ...(DESCRIPTIONS[name] ? { description: DESCRIPTIONS[name] } : {}) };
  if (isImg(value)) {
    return { ...base, type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Description for screen readers' }] };
  }
  if (isRich(value)) {
    return {
      ...base,
      type: 'array',
      of: [{
        type: 'block',
        styles: [{ title: 'Normal', value: 'normal' }],
        lists: [{ title: 'Bullet', value: 'bullet' }],
        marks: {
          decorators: [{ title: 'Bold', value: 'strong' }, { title: 'Italic', value: 'em' }],
          annotations: [{ name: 'link', type: 'object', title: 'Link', fields: [{ name: 'href', type: 'string', title: 'Link address' }] }],
        },
      }],
    };
  }
  if (Array.isArray(value)) {
    const first = value[0];
    if (typeof first === 'object') {
      const keys = [...new Set(value.flatMap((v) => Object.keys(v)))];
      const sample = Object.fromEntries(keys.map((k) => [k, value.find((v) => v[k] !== undefined && v[k] !== '')?.[k] ?? '']));
      const titleKey = keys.find((k) => typeof sample[k] === 'string');
      return { ...base, type: 'array', of: [{ type: 'object', name: `${name}Item`, fields: fields(sample), preview: { select: { title: titleKey } } }] };
    }
    return { ...base, type: 'array', of: [{ type: value.some((v) => v.length > 100) ? 'text' : 'string' }] };
  }
  if (value && typeof value === 'object') {
    return { ...base, type: 'object', fields: fields(value), options: { collapsible: true, collapsed: false } };
  }
  const type = stringType(name, value);
  return { ...base, type, ...(type === 'text' ? { rows: 3 } : {}) };
}

const fields = (obj) => Object.entries(obj).map(([k, v]) => field(k, v));

export const schemaTypes = Object.entries(documents).map(([id, doc]) => ({
  name: id,
  type: 'document',
  title: doc.title,
  fields: fields(doc.data),
  preview: { prepare: () => ({ title: doc.title }) },
}));

export const singletonIds = Object.keys(documents);
export const singletonTitles = Object.fromEntries(Object.entries(documents).map(([id, d]) => [id, d.title]));
