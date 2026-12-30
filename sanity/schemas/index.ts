import { author } from './author';
import { playground } from './playground';
import { post } from './post';
import { project } from './project';
import { protectedCaseStudy } from './protectedCaseStudy';
import { calloutBlock, comparisonTable, galleryBlock, mediaFigure, metricsBlock, quoteBlock } from './blocks';
import { videoComparison } from './videoComparison';

export const schemaTypes = [
  playground,
  project,
  protectedCaseStudy,
  post,
  author,
  quoteBlock,
  calloutBlock,
  metricsBlock,
  galleryBlock,
  mediaFigure,
  comparisonTable,
  videoComparison,
];
