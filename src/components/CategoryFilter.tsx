import { type FC } from "react";

interface CategoryFilterProps {
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
}

const categories = [
    { id: "world", label: "World", emoji: "📰" },
    { id: "business", label: "Business", emoji: "💼" },
    { id: "technology", label: "Technology", emoji: "💻" },
    { id: "health", label: "Health", emoji: "🏥" },
    { id: "sports", label: "Sports", emoji: "⚽" },
    { id: "entertainment", label: "Entertainment", emoji: "🎬" },
    { id: "science", label: "Science", emoji: "🔬" },
];

const CategoryFilter: FC<CategoryFilterProps> = ({
    selectedCategory,
    onSelectCategory,
}) => {
    return (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide justify-center">
            {categories.map((category) => {
                const isActive = selectedCategory === category.id;

                return (
                <button
                    key={category.id}
                    onClick={() => onSelectCategory(category.id)}
                    className={`
                    group flex items-center gap-2 px-4 py-2 rounded-xl
                    text-sm font-medium whitespace-nowrap
                    transition-all duration-200 ease-out bg-gray-200

                    ${
                        isActive
                        ? `
                            bg-primary text-primary-foreground
                            shadow-lg shadow-primary/30
                            scale-[1.04]
                        `
                        : `
                            bg-muted/80 text-muted-foreground
                            hover:bg-muted/95
                            hover:text-foreground
                            hover:shadow-md
                        `
                    }
                    `}
                >
                    <span
                    className={`
                        transition-transform duration-200
                        ${isActive ? "scale-110" : "group-hover:scale-110"}
                    `}
                    >
                    {category.emoji}
                    </span>

                    <span>{category.label}</span>
                </button>
                );
            })}
        </div>
    );
};

export default CategoryFilter;
