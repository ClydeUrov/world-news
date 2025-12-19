import axios from "axios";
import type { NewsArticle } from "../types/news";

interface FetchNewsParams {
    query?: string;
    category?: string;
    pageSize?: number;
}

export const fetchNews = async ({
    query,
    category,
    pageSize = 9,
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
        });

        return response.data.results || [];
    } catch (error) {
        console.error("News API error:", error);
        throw error;
    }
};