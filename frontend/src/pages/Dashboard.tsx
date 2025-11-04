"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { Input } from "@/components/ui/input";
// Carousel components are available but not used on this page currently
import { Pagination } from "@/components/ui/pagination";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { usePriceFilter } from "@/context/PriceFilterContext";
import { useRatingFilter } from "@/context/RateFilterContext";
import { useSoldFilter } from "@/context/SoldFilterContext";
import { Heart, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { parseSales } from "@/helper/formatHelper";
import { useSetLoading } from "@/context/LoaderContext";
import { ModalPopUp } from "@/components/ModalPopUp";
import { Button } from "@/components/ui/button";
import { renderStars } from "@/components/renderStars";

export default function Dashboard() {
  const { query } = useParams();
  const [products, setProducts] = useState<any[]>([]);
  const { rating } = useRatingFilter();
  const { priceRange } = usePriceFilter();
  const { totalSold } = useSoldFilter();
  const { setIsLoading } = useSetLoading();
  const [page, setPage] = useState(1);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [sortBy, setSortBy] = useState<
    "relevance" | "priceAsc" | "priceDesc" | "ratingDesc" | "salesDesc"
  >("relevance");
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("query");
    if (query) {
      navigate(`/${query}`);
    }
  };

  const pageSize = 6;

  const handleClick = (product: any) => {
    setSelectedProduct(product);
    setIsOpenModal(true);
  };

  const closeModal = () => {
    setIsOpenModal(false);
    setSelectedProduct(null);
  };

  useEffect(() => {
    const getData = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`http://localhost:5000/api/products/${query}`);
        const data = await res.json();
        console.log(data.results);
        setProducts(data.results || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, [query, setIsLoading]);

  const filteredProducts = products.filter((p) => {
    const price = Number(p.price);
    const ratingVal = Number(p.rating || 1);
    const sold = parseSales(p.recent_sales);

    const meetsRating = !rating || ratingVal >= rating;
    const meetsPrice =
      !priceRange ||
      priceRange.length !== 2 ||
      (price >= priceRange[0] && price <= priceRange[1]);
    const meetsSold =
      !totalSold ||
      totalSold.length !== 2 ||
      (sold >= totalSold[0] && sold <= totalSold[1]);

    return meetsRating && meetsPrice && meetsSold;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "priceAsc") return Number(a.price) - Number(b.price);
    if (sortBy === "priceDesc") return Number(b.price) - Number(a.price);
    if (sortBy === "ratingDesc")
      return Number(b.rating || 0) - Number(a.rating || 0);
    if (sortBy === "salesDesc")
      return parseSales(b.recent_sales) - parseSales(a.recent_sales);
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / pageSize));
  const pageItems = sortedProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <SidebarProvider className="flex gap-3.5">
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-3 border-b bg-white/70 backdrop-blur-md">
          <div className="flex md:hidden items-center gap-2">
            <SidebarTrigger className="-ml-1" />
          </div>

          <div className="relative w-full max-w-sm ml-auto">
            <form onSubmit={handleSubmit}>
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                name="query"
                placeholder="Search products…"
                className="peer pl-10 pr-4 h-9 text-sm rounded-full border border-gray-200 bg-white/80 backdrop-blur shadow-sm hover:shadow focus:border-transparent focus:ring-4 focus:ring-blue-100 transition-all"
              />
            </form>
          </div>
        </header>

        <div className="px-4 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {sortedProducts.length}
              </span>{" "}
              result{sortedProducts.length !== 1 ? "s" : ""}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-muted-foreground">
                Sort by
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => {
                  setPage(1);
                  setSortBy(e.target.value as any);
                }}
                className="h-9 rounded-md border border-gray-200 bg-white px-3 text-sm shadow-sm hover:shadow focus:border-transparent focus:ring-4 focus:ring-blue-100 outline-none"
              >
                <option value="relevance">Relevance</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
                <option value="ratingDesc">Rating</option>
                <option value="salesDesc">Best Sellers</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-6 p-4">
          {pageItems.length === 0 ? (
            <p className="text-center text-gray-500 py-10">
              No products match your filters.
            </p>
          ) : (
            <>
              <div className="grid auto-rows-min min-h-[85vh] gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pageItems.map((p) => (
                  <div
                    key={p.id}
                    className="group relative rounded-2xl border bg-white p-3 shadow-sm ring-1 ring-black/5 transition hover:shadow-md"
                  >
                    <div className="relative overflow-hidden rounded-xl bg-accent/20 aspect-square grid place-items-center">
                      <img
                        src={p.image_url}
                        alt={p.title}
                        onClick={() => handleClick(p)}
                        className="h-full w-full object-contain cursor-pointer transition-transform duration-300 group-hover:scale-105"
                      />
                      <button
                        className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-gray-600 shadow-sm ring-1 ring-black/5 hover:text-red-500"
                        aria-label="Add to wishlist"
                      >
                        <Heart className="h-4 w-4" />
                      </button>
                    </div>

                    <h3 className="mt-3 line-clamp-2 text-sm font-medium text-foreground/90 min-h-10">
                      {p.title}
                    </h3>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <div className="flex items-center">
                          {renderStars(Number(p.rating || 0))}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {p.recent_sales || ""}
                        </span>
                      </div>
                      <span className="text-lg font-semibold tracking-tight text-foreground">
                        ${Number(p.price).toFixed(2)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        className="flex-1"
                        size="sm"
                        onClick={() => handleClick(p)}
                      >
                        Quick View
                      </Button>
                      <Button className="flex-1" size="sm" variant="outline">
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-3 flex justify-end-safe">
                <Pagination
                  page={page}
                  total={totalPages}
                  onChange={setPage}
                  className="mt-2"
                />
              </div>
            </>
          )}
        </div>
      </SidebarInset>

      {selectedProduct && (
        <ModalPopUp
          product={selectedProduct}
          isOpen={isOpenModal}
          onClose={closeModal}
        />
      )}
    </SidebarProvider>
  );
}
