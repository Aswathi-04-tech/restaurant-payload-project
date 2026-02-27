import type { CollectionConfig } from 'payload'

export const Homepage: CollectionConfig = {
  slug: 'homepage',
  fields: [
    {
      name: 'heroVideo',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}