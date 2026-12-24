import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        /** <title> when it should differ from "<title> · Pitline docs". */
        seoTitle: z.string().optional(),
        /** Share image in public/, 1200 × 630. */
        image: z.object({ src: z.string(), alt: z.string() }).optional(),
      }),
    }),
  }),
};
