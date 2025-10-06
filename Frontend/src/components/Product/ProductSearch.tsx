"use client";

import { useState } from "react";
import { useTranslation } from "@/i18n/TranslationProvider";

interface ProductSearchProps {
  onSearchChange?: (searchTerm: string) => void;
}

const ProductSearch = ({ onSearchChange }: ProductSearchProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const { t } = useTranslation();

  const suggestions: string[] = t("product.search.suggestions", [
    "wireless headphones",
    "smart watch",
    "coffee maker",
    "yoga mat",
    "charging pad",
    "organic cotton",
  ]);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onSearchChange?.(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange?.(searchTerm);
  };

  const clearSearch = () => {
    setSearchTerm("");
    onSearchChange?.("");
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3">
            <svg
              className="h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
            <input
            type="text"
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={t("product.search.placeholder", "Search products...")}
            className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-12 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-600 dark:bg-dark-2 dark:text-white dark:placeholder-gray-400"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
            >
              <svg
                className="h-5 w-5 text-gray-400 hover:text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
        <button
          type="submit"
          className="mt-3 w-full rounded-lg bg-primary py-3 px-4 font-semibold text-white transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          {t("product.search.button", "Search Products")}
        </button>
      </form>

      {/* Search Suggestions */}
      {searchTerm && (
        <div className="mt-2 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-dark-2">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <p className="mb-2 font-medium">{t("product.search.suggestionsLabel", "Search suggestions:")}</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSearchChange(suggestion)}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductSearch;

