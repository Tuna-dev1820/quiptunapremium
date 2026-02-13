import { defineCollection, z } from 'astro:content';

const listings = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.string(),
    location: z.string(),
    rate: z.string().optional(),
    availability: z.string(),
    photos: z.array(z.object({ image: z.string() })).optional(),
    contact_name: z.string().optional(),
    contact_phone: z.string(),
    whatsapp: z.string().optional(),
  }),
});

export const collections = { listings };
