import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },
  collections: {
    news: collection({
      label: 'News / Spielberichte',
      slugField: 'title',
      path: 'src/content/news/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Titel' } }),
        date: fields.date({ label: 'Datum', defaultValue: { kind: 'today' } }),
        category: fields.select({
          label: 'Kategorie',
          options: [
            { label: 'Allgemein', value: 'allgemein' },
            { label: 'Tennis', value: 'tennis' },
            { label: 'Tischtennis', value: 'tischtennis' },
            { label: 'Pickleball', value: 'pickleball' },
          ],
          defaultValue: 'allgemein',
        }),
        image: fields.image({
          label: 'Beitragsbild',
          directory: 'src/assets/wissen/',
          publicPath: '../../assets/wissen/',
        }),
        content: fields.markdoc({
          label: 'Inhalt',
        }),
      },
    }),
  },
});