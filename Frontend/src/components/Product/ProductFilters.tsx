"use client";

import { useState } from "react";
import { productCategories } from "@/data/products";
import { useTranslation } from "@/i18n/TranslationProvider";
import { ProductFilter } from "@/types/product";

interface ProductFiltersProps {
  onFiltersChange?: (filters: ProductFilter) => void;
}

const ProductFilters = ({ onFiltersChange }: ProductFiltersProps) => {
  const [filters, setFilters] = useState<ProductFilter>({});
  const [isOpen, setIsOpen] = useState(false);

  const handleFilterChange = (key: keyof ProductFilter, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handlePriceRangeChange = (min: number, max: number) => {
    handleFilterChange("priceRange", { min, max });
  };

  const handleTagToggle = (tag: string) => {
    const currentTags = filters.tags || [];
    const newTags = currentTags.includes(tag)
      ? currentTags.filter(t => t !== tag)
      : [...currentTags, tag];
    handleFilterChange("tags", newTags);
  };

  const { t } = useTranslation();

  const clearFilters = () => {
    setFilters({});
    onFiltersChange?.({});
  };

  const allTags = t("product.filters.tagsList", [
    "wireless", "bluetooth", "noise-cancellation", "premium",
    "fitness", "smartwatch", "gps", "heart-rate",
    "coffee", "kitchen", "programmable", "thermal",
    "yoga", "eco-friendly", "non-slip",
    "charging", "qi", "fast-charge",
    "organic", "cotton", "sustainable", "casual"
  ]) as string[];

  return (
    <div className="mb-8">
      {/* Mobile Filter Toggle */}
          <div className="mb-4 lg:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-left dark:border-gray-600 dark:bg-dark-2"
        >
              <span className="font-medium text-gray-700 dark:text-gray-300">
                {t("product.filters.title", "Filters")}
              </span>
          <svg
            className={`h-5 w-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Filter Panel */}
      <div className={`${isOpen ? 'block' : 'hidden'} lg:block`}>
        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-dark-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {t("product.filters.title", "Filters")}
            </h3>
            <button
              onClick={clearFilters}
              className="text-sm text-primary hover:text-primary/80"
            >
              {t("product.filters.clear", "Clear All")}
            </button>
          </div>

          <div className="space-y-6">
            {/* Category Filter */}
            <div>
              <h4 className="mb-3 font-medium text-gray-900 dark:text-white">
                {t("product.filters.category", "Category")}
              </h4>
              <div className="space-y-2">
                {productCategories.map((category) => (
                  <label key={category.id} className="flex items-center">
                    <input
                      type="radio"
                      name="category"
                      value={category.slug}
                      checked={filters.category === category.slug}
                      onChange={(e) => handleFilterChange("category", e.target.value)}
                      className="mr-3 h-4 w-4 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {category.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <h4 className="mb-3 font-medium text-gray-900 dark:text-white">
                {t("product.filters.priceRange", "Price Range")}
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    placeholder={t("product.filters.minPlaceholder", "Min")}
                    value={filters.priceRange?.min || ''}
                    onChange={(e) => handlePriceRangeChange(
                      Number(e.target.value) || 0,
                      filters.priceRange?.max || 1000
                    )}
                    className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-600 dark:bg-dark-3 dark:text-white"
                  />
                  <span className="text-gray-500">{t("product.filters.to", "to")}</span>
                  <input
                    type="number"
                    placeholder={t("product.filters.maxPlaceholder", "Max")}
                    value={filters.priceRange?.max || ''}
                    onChange={(e) => handlePriceRangeChange(
                      filters.priceRange?.min || 0,
                      Number(e.target.value) || 1000
                    )}
                    className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-600 dark:bg-dark-3 dark:text-white"
                  />
                </div>
                <div className="text-xs text-gray-500">
                  {t("product.filters.rangeText", "Range: $0 - $1000+")}
                </div>
              </div>
            </div>

            {/* Rating Filter */}
            <div>
              <h4 className="mb-3 font-medium text-gray-900 dark:text-white">
                {t("product.filters.minimumRating", "Minimum Rating")}
              </h4>
              <div className="space-y-2">
                {[4, 3, 2, 1].map((rating) => (
                  <label key={rating} className="flex items-center">
                    <input
                      type="radio"
                      name="rating"
                      value={rating}
                      checked={filters.rating === rating}
                      onChange={(e) => handleFilterChange("rating", Number(e.target.value))}
                      className="mr-3 h-4 w-4 text-primary focus:ring-primary"
                    />
                    <div className="flex items-center">
                      {Array.from({ length: 5 }, (_, i) => (
                        <svg
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating ? "text-yellow-400" : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-1 text-sm text-gray-600 dark:text-gray-400">
                        {t("product.filters.upSuffix", "& Up")}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Availability Filter */}
            <div>
              <h4 className="mb-3 font-medium text-gray-900 dark:text-white">
                {t("product.filters.availability", "Availability")}
              </h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.inStock === true}
                    onChange={(e) => handleFilterChange("inStock", e.target.checked ? true : undefined)}
                    className="mr-3 h-4 w-4 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {t("product.filters.inStockOnly", "In Stock Only")}
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.featured === true}
                    onChange={(e) => handleFilterChange("featured", e.target.checked ? true : undefined)}
                    className="mr-3 h-4 w-4 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {t("product.filters.featuredProducts", "Featured Products")}
                  </span>
                </label>
              </div>
            </div>

            {/* Tags Filter */}
            <div>
              <h4 className="mb-3 font-medium text-gray-900 dark:text-white">
                {t("product.filters.tags", "Tags")}
              </h4>
              <div className="flex flex-wrap gap-2">
                {allTags.slice(0, 12).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleTagToggle(tag)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      filters.tags?.includes(tag)
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;

