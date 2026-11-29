import { createContext, useContext, useState, useEffect, type ReactNode, useMemo } from "react";
import type { Product, ProductContextType } from "../types";
import localData from "../data/products.json";

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = useMemo(() => {
    const uniqueCats = [...new Set(localData.products.map((p: any) => p.category))];
    return ["all", ...uniqueCats];
  }, []);


  const allProducts: Product[] = useMemo(() => {
    return localData.products.map((item: any) => ({
      id: item.id,
      title: item.title,
      price: item.price,
      description: item.description,
      category: item.category,
      image: item.thumbnail,
      rating: {
        rate: item.rating,
        count: item.reviews ? item.reviews.length : 0,
      },
    }));
  }, []);



  const products: Product[] = useMemo(() => {
    return allProducts.filter((item) => {
      const query = searchQuery.toLowerCase().trim();
      

      const matchesSearch = !query || 
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [allProducts, searchQuery, selectedCategory]);
  useEffect(() => {
    setLoading(true);
    setError(null);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory]);

  return (
    <ProductContext.Provider
      value={{
        products,       
        allProducts,  
        loading,
        error,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        categories,
        currentPage: 1,
        totalPages: 1,
        goToPage: () => {},
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProducts must be used within ProductProvider");
  return context;
}