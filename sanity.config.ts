'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { projectId, dataset } from './sanity/env'
import { truckSettings, truckStop, truckMenuItem } from './sanity/schemaTypes'

export default defineConfig({
  name: 'smoke-salsa',
  title: 'Smoke & Salsa · Content',
  basePath: '/studio',
  projectId: projectId || 'missing',
  dataset,
  schema: {
    types: [truckSettings, truckStop, truckMenuItem],
    templates: (prev) => prev.filter((t) => t.schemaType !== 'truckSettings'),
  },
  document: {
    actions: (prev, ctx) =>
      ctx.schemaType === 'truckSettings' ? prev.filter((a) => !['duplicate', 'delete', 'unpublish'].includes(a.action ?? '')) : prev,
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem().title('📍 Today & website').id('truckSettings').child(S.document().schemaType('truckSettings').documentId('truckSettings')),
            S.divider(),
            S.documentTypeListItem('truckStop').title('🗓️ Weekly spots'),
            S.documentTypeListItem('truckMenuItem').title('🌮 Menu items'),
          ]),
    }),
  ],
})
