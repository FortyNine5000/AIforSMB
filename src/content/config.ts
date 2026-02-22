import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    pillar: z.enum([
      'AI-Ready Finance Function',
      'AI FP&A Tools — Unbiased',
      'SMB CFO Playbook',
      'Finance AI ROI',
      'AI Governance',
    ]),
    draft: z.boolean().default(false),
    readingTime: z.number().optional(),
  }),
});

export const collections = { blog };
