import { useState } from 'react';
import { useClient } from 'sanity';
import { Button, Card, Container, Heading, Stack, Text } from '@sanity/ui';
import { documents } from '../content/seed.mjs';
import { toBlocks, newKey } from '../content/rich.mjs';

// The site's starting images, bundled with the Studio so they can be uploaded from here.
const files = import.meta.glob('../src/assets/*', { eager: true, query: '?url', import: 'default' });
const urlFor = (file) => files[`../src/assets/${file}`];

// One-time loader: uploads the starting images and creates each page document
// that does not exist yet. It never overwrites a document that is already there.
function LoadContent() {
  const client = useClient({ apiVersion: '2024-01-01' });
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const say = (line) => setLog((lines) => [...lines, line]);

  async function run() {
    setBusy(true);
    setLog([]);
    try {
      const uploaded = new Map();
      const upload = async (file) => {
        if (!uploaded.has(file)) {
          const blob = await (await fetch(urlFor(file))).blob();
          const asset = await client.assets.upload('image', blob, { filename: file });
          uploaded.set(file, asset._id);
          say(`Uploaded image ${file}`);
        }
        return uploaded.get(file);
      };
      const convert = async (v) => {
        if (Array.isArray(v)) {
          const items = [];
          for (const x of v) items.push(await convert(x));
          return items.map((x) => (x && typeof x === 'object' && !Array.isArray(x) ? { _key: newKey(), ...x } : x));
        }
        if (v && typeof v === 'object') {
          if ('_img' in v) return { _type: 'image', alt: v.alt, asset: { _type: 'reference', _ref: await upload(v._img) } };
          if ('_pt' in v) return toBlocks(v._pt);
          const out = {};
          for (const [k, x] of Object.entries(v)) out[k] = await convert(x);
          return out;
        }
        return v;
      };
      for (const [id, doc] of Object.entries(documents)) {
        if (await client.getDocument(id)) {
          say(`Skipped ${doc.title} (already exists)`);
          continue;
        }
        await client.createIfNotExists({ _id: id, _type: id, ...(await convert(doc.data)) });
        say(`Created ${doc.title}`);
      }
      say('Done. Open "Structure" to edit the pages.');
    } catch (err) {
      say(`Stopped: ${err.message}`);
    }
    setBusy(false);
  }

  return (
    <Container width={1} padding={5}>
      <Stack space={4}>
        <Heading>Load starting content</Heading>
        <Text muted>
          Copies the website's current text and images into the CMS. Pages that already exist here are left untouched, so it is safe to press more than once.
        </Text>
        <Button text={busy ? 'Loading…' : 'Load content'} tone="primary" disabled={busy} onClick={run} />
        {log.length > 0 && (
          <Card padding={3} border radius={2}>
            <Stack space={2}>{log.map((line, i) => <Text size={1} key={i}>{line}</Text>)}</Stack>
          </Card>
        )}
      </Stack>
    </Container>
  );
}

export const loadContentTool = { name: 'load-content', title: 'Load content', component: LoadContent };
