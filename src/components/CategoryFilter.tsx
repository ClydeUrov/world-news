import { useMemo, type FC } from "react";

interface CategoryFilterProps {
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
}

const CategoryFilter: FC<CategoryFilterProps> = ({
    selectedCategory,
    onSelectCategory,
}) => {
    const categories = useMemo(
        () => [
            { id: "world", label: "World", emoji: "📰" },
            { id: "business", label: "Business", emoji: "💼" },
            { id: "technology", label: "Technology", emoji: "💻" },
            { id: "health", label: "Health", emoji: "🏥" },
            { id: "sports", label: "Sports", emoji: "⚽" },
            { id: "entertainment", label: "Entertainment", emoji: "🎬" },
            { id: "science", label: "Science", emoji: "🔬" },
        ],
        []
    );

    return (
        <div className="flex gap-2 overflow-x-auto py-2 px-1">
            {categories.map(({ id, label, emoji }) => {
                const isActive = selectedCategory === id;

                return (
                    <button
                        key={id}
                        onClick={() => onSelectCategory(isActive ? "" : id)}
                        className={`
                            flex items-center gap-2
                            px-3 py-2 rounded-lg
                            text-sm whitespace-nowrap
                            border
                            ${
                                isActive
                                    ? "bg-blue-500 text-white border-blue-500"
                                    : "bg-muted text-muted-foreground border-border"
                            }
                        `}
                    >
                        <span className="text-base">{emoji}</span>
                        <span className="hidden sm:inline">{label}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default CategoryFilter;
