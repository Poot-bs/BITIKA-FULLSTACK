"use client";

import { Product } from "@/types/product";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "@/i18n/TranslationProvider";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { t } = useTranslation();

  const {
    name,
    slug,
    shortDescription,
    price,
    originalPrice,
    discount,
    image,
    images,
    rating,
    reviewCount,
    inStock,
    featured,
    new: isNew,
    sale,
    category,
  } = product;

  const handleImageHover = () => {
    if (images.length > 1) {
      setCurrentImageIndex(1);
    }
  };

  const handleImageLeave = () => {
    setCurrentImageIndex(0);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? "text-yellow-400"
            : i < rating
            ? "text-yellow-400"
            : "text-gray-300"
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <div
      className="group relative mb-8 overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:shadow-xl dark:bg-dark-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="absolute left-3 top-3 z-10 flex flex-col gap-2">
        {isNew && (
          <span className="rounded-full bg-green-500 px-2 py-1 text-xs font-semibold text-white">
            {t("product.card.badges.new", "NEW")}
          </span>
        )}
        {sale && (
          <span className="rounded-full bg-red-500 px-2 py-1 text-xs font-semibold text-white">
            {t("product.card.badges.sale", "SALE")}
          </span>
        )}
        {featured && (
          <span className="rounded-full bg-blue-500 px-2 py-1 text-xs font-semibold text-white">
            {t("product.card.badges.featured", "FEATURED")}
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 shadow-md transition-all duration-300 hover:bg-red-500 hover:text-white dark:bg-dark-3">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      </button>

      {/* Product Image */}
      <div className="relative h-64 overflow-hidden">
        <Link href={`/products/${slug}`} className="block">
          <Image
            src={images[currentImageIndex] || image}
            alt={name}
            width={300}
            height={256}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onMouseEnter={handleImageHover}
            onMouseLeave={handleImageLeave}
          />
        </Link>
        
        {/* Quick View Overlay */}
        <div className={`absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <Link
            href={`/products/${slug}`}
            className="rounded-full bg-white px-6 py-3 font-semibold text-dark transition-colors hover:bg-primary hover:text-white"
          >
            {t("product.card.quickView", "Quick View")}
          </Link>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        {/* Category */}
        <div className="mb-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">{category}</span>
        </div>

        {/* Product Name */}
        <h3 className="mb-2 text-lg font-semibold text-dark dark:text-white">
          <Link href={`/products/${slug}`} className="hover:text-primary">
            {name}
          </Link>
        </h3>

        {/* Description */}
        <p className="mb-3 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
          {shortDescription}
        </p>

        {/* Rating */}
        <div className="mb-3 flex items-center gap-2">
          <div className="flex items-center">
            {renderStars(rating)}
          </div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            ({reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="mb-4 flex items-center gap-2">
          <span className="text-xl font-bold text-dark dark:text-white">
            ${price.toFixed(2)}
          </span>
          {originalPrice && originalPrice > price && (
            <span className="text-sm text-gray-500 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
          {discount && (
            <span className="rounded bg-red-100 px-2 py-1 text-xs font-semibold text-red-600">
              -{discount}%
            </span>
          )}
        </div>

        {/* Stock Status */}
        <div className="mb-4">
          {inStock ? (
            <span className="text-sm text-green-600 dark:text-green-400">
              {t("product.card.inStock", "✓ In Stock")}
            </span>
          ) : (
            <span className="text-sm text-red-600 dark:text-red-400">
              {t("product.card.outOfStock", "✗ Out of Stock")}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          className={`w-full rounded-lg py-2 px-4 font-semibold transition-colors ${
            inStock
              ? "bg-primary text-white hover:bg-primary/90"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
          disabled={!inStock}
        >
          {inStock ? t("product.card.addToCart", "Add to Cart") : t("product.card.outOfStock", "Out of Stock")}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

