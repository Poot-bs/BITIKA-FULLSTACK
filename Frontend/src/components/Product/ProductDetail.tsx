"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/i18n/TranslationProvider";

interface ProductDetailProps {
  product: Product;
}

const ProductDetail = ({ product }: ProductDetailProps) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const { t } = useTranslation();

  const {
    name,
    description,
    price,
    originalPrice,
    discount,
    images,
    rating,
    reviewCount,
    inStock,
    stockCount,
    specifications,
    features,
    dimensions,
    weight,
    brand,
    sku,
    category,
    tags,
  } = product;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`h-5 w-5 ${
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
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Product Images */}
      <div className="space-y-4">
        {/* Main Image */}
        <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
          <Image
            src={images[selectedImageIndex] || images[0]}
            alt={name}
            width={600}
            height={600}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Thumbnail Images */}
        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
                  selectedImageIndex === index
                    ? "border-primary"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <Image
                  src={image}
                  alt={`${name} ${index + 1}`}
                  width={150}
                  height={150}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav className="text-sm">
          <Link href="/products" className="text-primary hover:text-primary/80">
            {t("product.detail.breadcrumbs.products", "Products")}
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600 dark:text-gray-400">{category}</span>
        </nav>

        {/* Product Name */}
        <h1 className="text-3xl font-bold text-dark dark:text-white lg:text-4xl">
          {name}
        </h1>

        {/* Rating and Reviews */}
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            {renderStars(rating)}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {rating} ({reviewCount} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-4">
          <span className="text-3xl font-bold text-dark dark:text-white">
            ${price.toFixed(2)}
          </span>
          {originalPrice && originalPrice > price && (
            <>
              <span className="text-xl text-gray-500 line-through">
                ${originalPrice.toFixed(2)}
              </span>
              <span className="rounded bg-red-100 px-2 py-1 text-sm font-semibold text-red-600">
                Save ${(originalPrice - price).toFixed(2)}
              </span>
            </>
          )}
        </div>

        {/* Description */}
        <div className="prose max-w-none text-gray-600 dark:text-gray-300">
          <p>{description}</p>
        </div>

        {/* Stock Status */}
        <div className="flex items-center gap-2">
          {inStock ? (
            <span className="text-green-600 dark:text-green-400">
              ✓ In Stock
              {stockCount && ` (${stockCount} available)`}
            </span>
          ) : (
            <span className="text-red-600 dark:text-red-400">
              ✗ Out of Stock
            </span>
          )}
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t("product.detail.quantityLabel", "Quantity:")}
          </label>
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-3 py-2 text-gray-600 hover:text-gray-800"
            >
              -
            </button>
            <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-3 py-2 text-gray-600 hover:text-gray-800"
            >
              +
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            className={`flex-1 rounded-lg py-3 px-6 font-semibold transition-colors ${
              inStock
                ? "bg-primary text-white hover:bg-primary/90"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            disabled={!inStock}
          >
            {inStock ? t("product.card.addToCart", "Add to Cart") : t("product.card.outOfStock", "Out of Stock")}
          </button>
          <button className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* Product Info */}
        <div className="border-t border-gray-200 pt-6 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">SKU:</span>
              <span className="ml-2 text-gray-600 dark:text-gray-400">{sku}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">Brand:</span>
              <span className="ml-2 text-gray-600 dark:text-gray-400">{brand}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">Category:</span>
              <span className="ml-2 text-gray-600 dark:text-gray-400">{category}</span>
            </div>
            {weight && (
              <div>
                <span className="font-medium text-gray-700 dark:text-gray-300">Weight:</span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">
                  {weight.value} {weight.unit}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Tags */}
        <div className="border-t border-gray-200 pt-6 dark:border-gray-700">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-700 dark:text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="col-span-full">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8">
            <button className="border-b-2 border-primary py-2 text-sm font-medium text-primary">
              {t("product.detail.tabs.features", "Features")}
            </button>
            <button className="py-2 text-sm font-medium text-gray-500 hover:text-gray-700">
              {t("product.detail.tabs.specifications", "Specifications")}
            </button>
            <button className="py-2 text-sm font-medium text-gray-500 hover:text-gray-700">
              {t("product.detail.tabs.reviews", "Reviews")}
            </button>
          </nav>
        </div>

        <div className="py-8">
          {/* Features */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-dark dark:text-white">{t("product.detail.keyFeatures", "Key Features")}</h3>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <svg className="mt-1 h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications */}
          {specifications && (
            <div className="mt-8 space-y-4">
              <h3 className="text-lg font-semibold text-dark dark:text-white">Specifications</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Object.entries(specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between border-b border-gray-200 py-2 dark:border-gray-700">
                    <span className="font-medium text-gray-700 dark:text-gray-300">{key}:</span>
                    <span className="text-gray-600 dark:text-gray-400">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dimensions */}
          {dimensions && (
            <div className="mt-8 space-y-4">
              <h3 className="text-lg font-semibold text-dark dark:text-white">Dimensions</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                  <div className="text-2xl font-bold text-primary">{dimensions.length}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Length ({dimensions.unit})</div>
                </div>
                <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                  <div className="text-2xl font-bold text-primary">{dimensions.width}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Width ({dimensions.unit})</div>
                </div>
                <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                  <div className="text-2xl font-bold text-primary">{dimensions.height}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Height ({dimensions.unit})</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

