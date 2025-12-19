import React, { useCallback, useState } from "react";
import type { NewsArticle } from "../types/news";
import { Globe, Newspaper } from "lucide-react";
import CategoryFilter from "../components/CategoryFilter";
import { useNavigate } from 'react-router-dom';
import NewsList from '../components/NewsList';
import SearchBar from '../components/SearchBar';
import { useDebounce } from '../hooks/useDebounce';
import { useNewsQuery } from '../hooks/useNewsQuery';

const Home: React.FC = () => {
    const navigate = useNavigate();

    const [selectedCategory, setSelectedCategory] = useState<string>("");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const debouncedSearchQuery = useDebounce(searchQuery, 500);

    const { data, isLoading, isError, error } = useNewsQuery({
        selectedCategory,
        searchQuery: debouncedSearchQuery,
    });

    const handleCardClick = useCallback(
        (article: NewsArticle) => {
            navigate(`/news/${encodeURIComponent(article.article_id)}`, {
                state: { article },
            });
        },
        [navigate]
    );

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
                    articles={data || []}
                    isLoading={isLoading}
                    isError={isError}
                    error={error as Error | null}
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
