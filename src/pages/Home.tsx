import React, { useEffect, useState, useRef, useCallback } from "react";
import type { NewsArticle } from "../types/news";
import { Globe, Newspaper } from "lucide-react";
import CategoryFilter from "../components/CategoryFilter";
import { getNewsApi, searchNewsApi } from "../api/newsApi";
import { useNavigate } from 'react-router-dom';
import NewsList from '../components/NewsList';
import SearchBar from '../components/SearchBar';

const Home: React.FC = () => {
    const navigate = useNavigate();

    const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>("world");
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const currentCategoryRef = useRef(selectedCategory);

    const loadNews = useCallback(async (category: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await getNewsApi("us", category, 9);
            setFilteredArticles(data || []);
            currentCategoryRef.current = category;
        } catch {
            setError("Failed to load news");
            setFilteredArticles([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadNews(selectedCategory);
    }, [selectedCategory]);

    useEffect(() => {
        if (!searchQuery.trim()) {
            if (currentCategoryRef.current !== selectedCategory) {
                loadNews(selectedCategory);
            }
            return;
        }

        setIsLoading(true);
        setError(null);

        const timeoutId = setTimeout(async () => {
            try {
                const data = await searchNewsApi(searchQuery, selectedCategory, 9);
                setFilteredArticles(data || []);
            } catch {
                setError("Failed to search news");
                setFilteredArticles([]);
            } finally {
                setIsLoading(false);
            }
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchQuery, selectedCategory]);

    const handleCardClick = (article: NewsArticle) => {
        navigate(`/news/${encodeURIComponent(article.article_id)}`, { state: { article } });
    };

    return (
        <div className="min-h-screen bg-background">
            <header className="sticky-header">
                <div className="container mx-auto px-4 pt-6 pb-2">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                <Globe className="w-6 h-6 text-primary-foreground" />
                            </div>
                            <h1 className="text-2xl md:text-3xl font-bold text-balance">
                                World News
                            </h1>
                        </div>
                        <Newspaper className="w-8 h-8 text-muted-foreground" />
                    </div>

                    <SearchBar
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onClear={() => setSearchQuery("")}
                    />

                    <CategoryFilter
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <NewsList
                    articles={filteredArticles}
                    isLoading={isLoading}
                    error={error}
                    onCardClick={handleCardClick}
                />
            </main>

            <footer className="border-t border-border mt-16 py-8">
                <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
                    © 2025 World News. Data provided by NewsAPI.
                </div>
            </footer>
        </div>
    );
};

export default Home;
