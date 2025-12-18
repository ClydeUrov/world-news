import axios from "axios";
import type { NewsArticle } from "../types/news";


export const getNewsApi = async (
    country = "us",
    category = "world",
    pageSize = 9
): Promise<NewsArticle[]> => {
    try {
        const response = await axios.get("https://newsdata.io/api/1/latest", {
            params: {
                apikey: import.meta.env.VITE_NEWS_API_KEY,
                country,
                category,
                size: pageSize,
                removeduplicate: 1,
            }
        });

        return response.data.results;

    } catch (error) {
        console.error("News API error:", error);
        throw error;
    }
};

export const searchNewsApi = async (
    query: string,
    category = "",
    pageSize = 9
): Promise<NewsArticle[]> => {
    try {
        const response = await axios.get("https://newsdata.io/api/1/latest", {
            params: {
                apikey: import.meta.env.VITE_NEWS_API_KEY,
                q: query,
                category,
                size: pageSize,
                removeduplicate: 1,
                country: "us",
            },
        });

        return response.data.results || [];
    } catch (error) {
        console.error("Search API error:", error);
        throw error;
    }
};