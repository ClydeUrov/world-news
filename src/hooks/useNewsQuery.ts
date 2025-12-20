import { useQuery } from "@tanstack/react-query";
import type { NewsArticle } from "../types/news";
import { fetchNews } from "../api/newsApi";

interface UseNewsQueryParams {
    selectedCategory: string;
    searchQuery: string;
}

export function useNewsQuery({
    selectedCategory,
    searchQuery,
}: UseNewsQueryParams) {
    return useQuery<NewsArticle[]>({
        queryKey: ["news", searchQuery.trim(), selectedCategory],
        queryFn: ({ signal }) =>
            fetchNews({
                query: searchQuery.trim(),
                category: selectedCategory || undefined,
                pageSize: 9,
                signal,
            }),

        staleTime: 1000 * 60,
        retry: 1,
        refetchOnWindowFocus: false,
        placeholderData: (prev) => prev,
    });
}
