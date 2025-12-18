export interface NewsArticle {
    source: {
        id: string | null
        name: string
    }
    article_id: string
    author: string | null
    title: string
    description: string | null
    link: string
    image_url: string | null
    pubDate: string
    content: string | null
}