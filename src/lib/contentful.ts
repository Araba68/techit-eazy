import { createClient } from 'contentful';

export type ContentfulImageField = {
  fields?: {
    file?: {
      url?: string;
    };
  };
};

export type ContentfulWhatWeDoFields = {
  title?: string;
  description?: string;
  icon?: string;
  bgColor?: string;
  image?: ContentfulImageField;
};

export type ContentfulWhatWeDoEntry = {
  fields: ContentfulWhatWeDoFields;
};

export function normalizeContentfulEntry(entry: ContentfulWhatWeDoEntry | null | undefined) {
  const fields = entry?.fields ?? {};

  return {
    title: fields.title ?? 'Learning area',
    description: fields.description ?? '',
    iconName: fields.icon ?? 'globe',
    bgColor: fields.bgColor ?? 'bg-sky-600',
    image: getContentfulImageUrl(fields.image) ?? '/hero.jpg',
  };
}

const hasContentfulConfig = Boolean(
  process.env.CONTENTFUL_SPACE_ID && process.env.CONTENTFUL_ACCESS_TOKEN,
);

export const contentfulClient = hasContentfulConfig
  ? createClient({
      space: process.env.CONTENTFUL_SPACE_ID as string,
      accessToken: process.env.CONTENTFUL_ACCESS_TOKEN as string,
    })
  : null;

export function getContentfulImageUrl(imageField?: ContentfulImageField | null) {
  if (!imageField?.fields?.file?.url) {
    return null;
  }

  const url = imageField.fields.file.url;
  return url.startsWith('http') ? url : `https:${url}`;
}

export async function fetchContentfulEntries(contentType: string): Promise<ContentfulWhatWeDoEntry[]> {
  if (!contentfulClient) {
    return [];
  }

  try {
    const entries = await contentfulClient.getEntries({
      content_type: contentType,
      include: 2,
    });
    return entries.items as ContentfulWhatWeDoEntry[];
  } catch (error) {
    console.error(`Error fetching Contentful entries for ${contentType}:`, error);
    return [];
  }
}

export async function fetchWhatWeDoEntries() {
  return fetchContentfulEntries('whatWeDo');
}
