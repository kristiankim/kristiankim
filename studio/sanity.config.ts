import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from '../sanity/schemas';
import { PROTECTED_CASE_STUDY } from '../sanity/schemas/protectedCaseStudy';

export default defineConfig({
  name: 'default',
  title: 'Kristian Kim CMS',
  projectId: 'm63s8wwp',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            ...S.documentTypeListItems().filter((item) => item.getId() !== PROTECTED_CASE_STUDY),
            S.divider(),
            S.listItem()
              .id('protected-case-studies')
              .title('Protected case studies')
              .child(
                S.documentList()
                  .title('Protected case studies')
                  .schemaType('project')
                  .filter('_type == "project" && isProtected == true')
                  .initialValueTemplates([])
                  .child((projectId) =>
                    S.document().schemaType(PROTECTED_CASE_STUDY).documentId(`private.${projectId}`),
                  ),
              ),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter((template) => template.schemaType !== PROTECTED_CASE_STUDY),
  },
  document: {
    // A duplicate would get an ID without a dot, which anyone could read.
    actions: (actions, { schemaType }) =>
      schemaType === PROTECTED_CASE_STUDY ? actions.filter(({ action }) => action !== 'duplicate') : actions,
  },
});
