import React from "react";
import type { NewsArticle } from "../types/news";
import NewsCard from "./NewsCard";
import { Newspaper } from "lucide-react";

interface NewsListProps {
    articles: NewsArticle[];
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
    onCardClick: (article: NewsArticle) => void;
}

const NewsList: React.FC<NewsListProps> = ({
    articles,
    isLoading,
    isError,
    error,
    onCardClick,
}) => {
    if (isError) {
        return (
            <div className="bg-destructive/10 border border-destructive text-destructive-foreground px-4 py-3 rounded-lg mb-6">
                {error?.message || "Failed to load news"}
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="bg-card rounded-lg p-4 animate-pulse"
                    >
                        <div className="bg-muted h-48 rounded-lg mb-4" />
                        <div className="bg-muted h-4 rounded mb-2" />
                        <div className="bg-muted h-4 rounded w-2/3" />
                    </div>
                ))}
            </div>
        );
    }

    if (articles.length === 0) {
        return (
            <div className="text-center py-16">
                <Newspaper className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">No news found</h2>
                <p className="text-muted-foreground">
                    Try another query or select another category
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
                <NewsCard
                    key={article.article_id}
                    article={article}
                    onClick={() => onCardClick(article)}
                />
            ))}
        </div>
    );
};

export default NewsList;
