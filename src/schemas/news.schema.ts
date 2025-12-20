import { z } from "zod";

export const NewsArticleSchema = z.object({
    article_id: z.string(),
    title: z.string(),
    description: z.string().nullable().optional(),
    image_url: z.string().url().nullable().optional(),
    link: z.string().url(),
    pubDate: z.string(),
    source_id: z.string().optional(),
});

export const NewsApiResponseSchema = z.object({
    results: z.array(NewsArticleSchema),
});

export type NewsArticle = z.infer<typeof NewsArticleSchema>;