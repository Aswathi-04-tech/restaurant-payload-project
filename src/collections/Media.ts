import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
access: {
    read: () => true,
  },
  
  upload: {
    staticDir: 'public/media',   // 🔥 MUST be inside public
    mimeTypes: ['image/*', 'video/*'],
  },

  fields: [
    {
      name: 'alt',
      type: 'text',
    },
  ],
}