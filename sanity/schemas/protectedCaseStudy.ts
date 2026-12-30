import { defineField, defineType } from 'sanity';

/**
 * Holds the text behind the password. The dataset is public, so these documents
 * must keep an ID with a dot in it (`private.<project id>`): Sanity only returns
 * those to requests with a token. The Studio structure sets the ID, which is why
 * this type can't be created or duplicated from the usual menus.
 */
export const PROTECTED_CASE_STUDY = 'protectedCaseStudy';

export const protectedCaseStudy = defineType({
  name: PROTECTED_CASE_STUDY,
  title: 'Protected case study',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'subtitle', title: 'Subtitle', type: 'string' }),
    defineField({
      name: 'body',
      title: 'Case study',
      description: 'The text is private. Uploaded images and videos can still be opened by anyone who has their direct link.',
      type: 'array',
      of: [
        { type: 'block' },
        { type: 'mediaFigure' },
        { type: 'comparisonTable' },
        { type: 'image' },
        { type: 'quoteBlock' },
        { type: 'calloutBlock' },
        { type: 'metricsBlock' },
        { type: 'galleryBlock' },
      ],
    }),
  ],
});
