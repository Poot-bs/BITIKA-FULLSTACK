import SectionTitle from "../Common/SectionTitle";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";
import Link from "next/link";

const HomeProductSection = () => {
  const featuredProducts = products.filter(product => product.featured).slice(0, 6);

  return (
    <section className="bg-white pb-10 pt-20 dark:bg-dark lg:pb-20 lg:pt-[120px]">
      <div className="container mx-auto">
        <div className="mb-[60px]">
          <SectionTitle
            subtitle="Our Products"
            title="Featured Products"
            paragraph="Discover our carefully curated selection of premium products designed to enhance your lifestyle and meet your needs."
            width="640px"
            center
          />
        </div>

        <div className="-mx-4 flex flex-wrap">
          {featuredProducts.map((product, i) => (
            <div key={i} className="w-full px-4 md:w-1/2 lg:w-1/3">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center rounded-lg bg-primary px-8 py-3 font-semibold text-white transition-colors hover:bg-primary/90"
          >
            View All Products
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeProductSection;

