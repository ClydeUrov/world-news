import React from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onClear: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, onClear }) => {
    return (
        <div className="mb-6 relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
                type="text"
                placeholder="Search news by keywords..."
                value={value}
                onChange={onChange}
                className="w-full pl-12 pr-4 py-3 text-base bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {value && (
                <button
                    type="button"
                    onClick={onClear}
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 text-sm hover:bg-muted rounded"
                >
                    Clear
                </button>
            )}
        </div>
    );
};

export default SearchBar;
