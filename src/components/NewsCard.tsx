import { type FC } from 'react'
import type { NewsArticle } from '../types/news'
import { Calendar, ExternalLink } from 'lucide-react'

interface NewsCardProps {
    article: NewsArticle
    onClick: () => void
}

const NewsCard:FC<NewsCardProps> = ({ article, onClick }) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString("uk-UA", {
            year: "numeric",
            month: "long",
            day: "numeric",
        })
    }

    return (
        <article
            onClick={onClick}
            className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
        >
            <div className="relative h-48 bg-muted overflow-hidden">
                {article.image_url ? (
                    <img
                        src={article.image_url || "/placeholder.svg"}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                        e.currentTarget.style.display = "none"
                        }}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <ExternalLink className="w-12 h-12 text-muted-foreground" />
                    </div>
                )}
            </div>

            <div className="p-4">
                <h3 className="text-lg font-semibold mb-2 line-clamp-2 text-balance group-hover:text-primary transition-colors">
                    {article.title}
                </h3>

                {article.description && (
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-3 text-pretty">{article.description}</p>
                )}

                <div className="flex items-center justify-between text-xs text-muted-foreground mt-[1em]">
                    <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(article.pubDate)}</span>
                    </div>
                    {article.source?.name && <span className="font-medium">{article.source.name}</span>}
                </div>
            </div>
        </article>
    )
}

export default NewsCard;