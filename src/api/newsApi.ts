import axios from "axios";
import type { NewsArticle } from "../types/news";
import { NewsApiResponseSchema } from '../schemas/news.schema';

interface FetchNewsParams {
    query?: string;
    category?: string;
    pageSize?: number;
    signal?: AbortSignal;
}

export const fetchNews = async ({
    query,
    category,
    pageSize = 9,
    signal,
}: FetchNewsParams): Promise<NewsArticle[]> => {
    try {
        const params: Record<string, string | number> = {
            apikey: import.meta.env.VITE_NEWS_API_KEY,
            size: pageSize,
            removeduplicate: 1,
            country: "us",
            ...(query && { q: query }),
            ...(category && { category }),
        };

        const response = await axios.get("https://newsdata.io/api/1/latest", {
            params,
            signal,
        });

        const parsed = NewsApiResponseSchema.safeParse(response.data);

        if (!parsed.success) {
            console.error("API validation error:", parsed.error);
            throw new Error("Invalid API response structure");
        }

        return response.data.results;
    } catch (error) {
        console.error("News API error:", error);
        throw error;
    }
};