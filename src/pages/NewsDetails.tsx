import React from "react";
import type { NewsArticle } from '../types/news'
import { ArrowLeft, Calendar, ExternalLink, User } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom';


const NewsDetails: React.FC = () => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString("uk-UA", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
    }

    const navigate = useNavigate();
    const location = useLocation();
    const article = location.state?.article as NewsArticle | undefined;

    if (!article) {
        return (
            <div className="flex items-center justify-center h-full p-8 bg-gray-50 rounded-lg shadow-md">
                <p className="text-lg font-medium text-gray-700">
                    News not found
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <header className="sticky-header">
                <div className="container mx-auto px-4 py-4">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span>Back to news</span>
                </button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-4xl">
                <article className="bg-card rounded-lg overflow-hidden border border-border">
                    {article.image_url && (
                        <div className="w-full h-auto bg-muted">
                            <img
                                src={article.image_url || "/placeholder.svg"}
                                alt={article.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    <div className="p-6 md:p-8">
                        {article.source?.name && (
                            <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                {article.source.name}
                            </div>
                        )}

                        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">{article.title}</h1>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                            {article.author && (
                                <div className="flex items-center gap-2">
                                <User className="w-4 h-4" />
                                <span>{article.author}</span>
                                </div>
                            )}
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>{formatDate(article.pubDate)}</span>
                            </div>
                        </div>

                        {article.description && (
                            <p className="text-xl text-muted-foreground mb-6 text-pretty leading-relaxed">{article.description}</p>
                        )}

                        {article.content && (
                            <div className="prose prose-lg max-w-none mb-8">
                                <p className="text-foreground leading-relaxed text-pretty">{article.content}</p>
                            </div>
                        )}

                        <a
                            href={article.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                        >
                            <span>Read the full article</span>
                            <ExternalLink className="w-4 h-4" />
                        </a>
                    </div>
                </article>
            </main>
        </div>
    )
}

export default NewsDetails;