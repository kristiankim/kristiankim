import { defineField, defineType } from 'sanity';

export const quoteBlock = defineType({
  name: 'quoteBlock',
  title: 'Quote block',
  type: 'object',
  fields: [
    defineField({ name: 'quote', title: 'Quote', type: 'text', validation: (r) => r.required() }),
    defineField({ name: 'cite', title: 'Citation', type: 'string' }),
  ],
});

export const calloutBlock = defineType({
  name: 'calloutBlock',
  title: 'Callout block',
  type: 'object',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'text', title: 'Text', type: 'text', validation: (r) => r.required() }),
  ],
});

export const metricsBlock = defineType({
  name: 'metricsBlock',
  title: 'Metrics block',
  type: 'object',
  fields: [
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        defineType({
          name: 'metricItem',
          title: 'Metric item',
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'value', title: 'Value', type: 'string' }),
          ],
        }),
      ],
    }),
  ],
});

export const galleryBlock = defineType({
  name: 'galleryBlock',
  title: 'Gallery block',
  type: 'object',
  fields: [
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Alt text', type: 'string' },
            { name: 'caption', title: 'Caption', type: 'string' },
          ],
        },
      ],
      validation: (r) => r.min(1),
    }),
  ],
});

export const mediaFigure = defineType({
  name: 'mediaFigure',
  title: 'Image or video with caption',
  description: 'Shows a labelled placeholder until you add the file.',
  type: 'object',
  fields: [
    defineField({
      name: 'mediaType',
      title: 'Type',
      type: 'string',
      options: { list: [{ title: 'Image', value: 'image' }, { title: 'Looping video', value: 'video' }], layout: 'radio' },
      initialValue: 'image',
    }),
    defineField({ name: 'title', title: 'Name', description: 'Shown on the placeholder only.', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'image', title: 'Image', type: 'image', hidden: ({ parent }) => parent?.mediaType === 'video' }),
    defineField({ name: 'video', title: 'Video', description: 'A short, muted MP4 or WebM.', type: 'file', options: { accept: 'video/mp4,video/webm' }, hidden: ({ parent }) => parent?.mediaType !== 'video' }),
    defineField({ name: 'caption', title: 'Caption', type: 'text', rows: 2 }),
    defineField({ name: 'alt', title: 'Alt text', type: 'text', rows: 2 }),
    defineField({ name: 'notes', title: 'What to show', description: 'A note to yourself. Never shown on the site.', type: 'text', rows: 4 }),
  ],
  preview: {
    select: { title: 'title', mediaType: 'mediaType', media: 'image', video: 'video.asset' },
    prepare: ({ title, mediaType, media, video }) => ({
      title,
      subtitle: `${mediaType === 'video' ? 'Video' : 'Image'}${media?.asset || video ? '' : ' (to add)'}`,
      media,
    }),
  },
});

export const comparisonTable = defineType({
  name: 'comparisonTable',
  title: 'Two-column table',
  type: 'object',
  fields: [
    defineField({ name: 'leftHeading', title: 'Left heading', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'rightHeading', title: 'Right heading', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'rows',
      title: 'Rows',
      type: 'array',
      of: [
        {
          name: 'comparisonRow',
          title: 'Row',
          type: 'object',
          fields: [
            defineField({ name: 'left', title: 'Left', type: 'text', rows: 3 }),
            defineField({ name: 'right', title: 'Right', type: 'text', rows: 3 }),
          ],
        },
      ],
      validation: (r) => r.min(1),
    }),
  ],
  preview: { select: { title: 'leftHeading', subtitle: 'rightHeading' } },
});
