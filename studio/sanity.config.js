import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool, defineDocuments } from 'sanity/presentation';
import { loadContentTool } from './LoadContentTool.jsx';
import { schemaTypes, singletonIds, singletonTitles } from '../content/schema.mjs';

// Every page is a single document: editors open it, change it and press Publish.
const singletons = new Set(singletonIds);
const allowedActions = new Set(['publish', 'discardChanges', 'restore']);

export default defineConfig({
  name: 'default',
  title: 'Palm Beach Dental Academy',
  projectId: 'kzm0bb3d',
  dataset: 'production',
  plugins: [
    // "Presentation": the live site with hover-to-edit. Click any text to open its field.
    presentationTool({
      previewUrl: { initial: '/?edit=1', previewMode: { enable: '/api/edit-mode', shareAccess: false } },
      resolve: {
        mainDocuments: defineDocuments([
          { route: '/', filter: '_id == "homePage"' },
          { route: '/live-patient-intensive', filter: '_id == "intensivePage"' },
          { route: '/one-on-one', filter: '_id == "oneOnOnePage"' },
          { route: '/welcome/:product', filter: '_id == "welcomePage"' },
          { route: '/about', filter: '_id == "aboutPage"' },
          { route: '/testimonials', filter: '_id == "testimonialsPage"' },
          { route: '/terms', filter: '_id == "termsPage"' },
          { route: '/privacy', filter: '_id == "privacyPage"' },
        ]),
      },
    }),
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website content')
          .items(
            singletonIds.map((id) =>
              S.listItem().title(singletonTitles[id]).id(id).child(S.document().schemaType(id).documentId(id).title(singletonTitles[id])),
            ),
          ),
    }),
  ],
  tools: (prev) => [...prev, loadContentTool],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.has(schemaType)),
  },
  document: {
    actions: (input, context) => (singletons.has(context.schemaType) ? input.filter(({ action }) => action && allowedActions.has(action)) : input),
  },
});
