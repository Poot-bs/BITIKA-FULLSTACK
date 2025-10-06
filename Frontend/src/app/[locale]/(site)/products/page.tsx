"use client";

import { useState } from "react";
import ProductGrid from "@/components/Product/ProductGrid";
import ProductFilters from "@/components/Product/ProductFilters";
import ProductSearch from "@/components/Product/ProductSearch";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { ProductFilter } from "@/types/product";

const ProductsPage = () => {
  const [filters, setFilters] = useState<ProductFilter>({});

  const handleFiltersChange = (newFilters: ProductFilter) => {
    setFilters(newFilters);
  };

  const handleSearchChange = (searchTerm: string) => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
  };

  return (
    <>
      <Breadcrumb pageName="Products" />
      
      <section className="pb-10 pt-20 lg:pb-20 lg:pt-[120px]">
        <div className="container">
          {/* Search and Filters Section */}
          <div className="mb-8">
            <div className="mb-6">
              <ProductSearch onSearchChange={handleSearchChange} />
            </div>
            <ProductFilters onFiltersChange={handleFiltersChange} />
          </div>
          
          {/* Products Grid */}
          <ProductGrid filters={filters} />
        </div>
      </section>
    </>
  );
};

export default ProductsPage;
