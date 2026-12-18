import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: { projectId: 'kzm0bb3d', dataset: 'production' },
  project: { basePath: '/studio' },
});
