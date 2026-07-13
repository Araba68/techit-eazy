// /src/lib/contentful.ts
import { createClient, Entry } from 'contentful';

const hasContentfulConfig = Boolean(
  process.env.CONTENTFUL_SPACE_ID && process.env.CONTENTFUL_ACCESS_TOKEN,
);

const client = hasContentfulConfig
  ? createClient({
      space: process.env.CONTENTFUL_SPACE_ID as string,
      accessToken: process.env.CONTENTFUL_ACCESS_TOKEN as string,
    })
  : null;

export async function fetchWhatWeDoEntries(): Promise<Entry<any>[]> {
  if (!client) {
    console.warn('Contentful environment variables are not set. Returning empty entries.');
    return [];
  }

  try {
    const entries = await client.getEntries({
      content_type: 'whatWeDo',
    });
    return entries.items;
  } catch (error) {
    console.error('Error fetching Contentful entries:', error);
    return [];
  }
}
