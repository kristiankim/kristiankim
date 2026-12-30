import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import groq from 'groq';
import { getSecret } from 'astro:env/server';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION || '2026-02-26';

export const isSanityConfigured = Boolean(projectId && dataset);

export const sanity = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: false })
  : null;

const builder = sanity ? createImageUrlBuilder(sanity) : null;

export const urlFor = (source: unknown) => {
  if (!builder || !source) return null;
  return builder.image(source);
};

export type SanityProject = {
  _id: string;
  title: string;
  slug: { current: string };
  cover?: {
    asset?: { _ref: string; _type: string };
    alt?: string;
  };
  body?: Array<Record<string, any>>;
  year?: string;
  company?: string;
  website?: string;
  teamMembers?: string[];
  role?: string;
  tldr?: string;
  overview?: string;
  isPrivate?: boolean;
  isProtected?: boolean;
  impact?: string[];
};

export type SanityPost = {
  _id: string;
  title: string;
  slug: { current: string };
  category?: string;
  publishedAt?: string;
  tags?: string[];
  coverImage?: {
    asset?: { _ref: string; _type: string };
    alt?: string;
  };
  body?: Array<Record<string, any>>;
};

export async function getProjects(): Promise<SanityProject[]> {
  if (!sanity) return [];
  return sanity.fetch(
    groq`*[_type == "project"] | order(coalesce(year, "") desc, _createdAt desc){
      _id,title,slug,cover{asset,alt},year,company,website,teamMembers,role,tldr,overview,body[]{...,"videoUrl":video.asset->url},"isPrivate":isPrivate == true || isProtected == true,isProtected,impact
    }`
  );
}

export type ProtectedCaseStudy = {
  title: string;
  subtitle?: string;
  body?: Array<Record<string, any>>;
};

/**
 * Reads the private half of a project. Only call this once the visitor is unlocked.
 * The dot in the ID is what keeps the document out of public queries.
 */
export async function getProtectedCaseStudy(projectId: string): Promise<ProtectedCaseStudy | null> {
  const token = getSecret('SANITY_READ_TOKEN');
  if (!sanity || !token) return null;
  try {
    return await sanity.withConfig({ token }).fetch(
      groq`*[_type == "protectedCaseStudy" && _id == $id][0]{
        title,subtitle,body[]{...,"videoUrl":video.asset->url}
      }`, { id: `private.${projectId}` }, { perspective: 'published' }
    );
  } catch (error) {
    console.error('Could not load the protected case study:', error instanceof Error ? error.message : 'unknown error');
    return null;
  }
}

export async function getPosts(): Promise<SanityPost[]> {
  if (!sanity) return [];
  return sanity.fetch(
    groq`*[_type == "post"] | order(publishedAt desc, _createdAt desc){
      _id,title,slug,category,publishedAt,tags,coverImage{asset,alt},body
    }`, {}, { perspective: 'published' }
  );
}
