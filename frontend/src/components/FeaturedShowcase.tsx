import { descriptionList } from "@/helper/descriptionList";
import { ArrowUpRight, CheckCircle, Star } from "lucide-react";
import { useState } from "react";
import { renderStars } from "./renderStars";
import { ModalPopUp } from "./ModalPopUp";
export type Product = {
  id: string;
  title: string;
  price: number;
  image_url: string;
  tag?: string;
  recent_sales: string;
  rating: number;
};
type Props = {
  products: Product[];
  eyebrow?: string;
  eyebrowColorClass?: string; // e.g., "text-blue-600"
  title: string;
};

export const FeaturedShowcase = ({
  products,
  eyebrow = "Explore",
  eyebrowColorClass = "text-blue-600",
  title,
}: Props) => {
  const [active, setActive] = useState(0);
  const featured = products[active] ?? products[0];
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);

  const handleClick = (product: any) => {
    setSelectedProduct(product);
    setIsOpenModal(true);
  };

  const closeModal = () => {
    setIsOpenModal(false);
    setSelectedProduct(null);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className={`text-sm font-semibold ${eyebrowColorClass}`}>
            {eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            {title}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left product list */}
        <div className="lg:col-span-4">
          <ul className="rounded-3xl bg-white ring-1 ring-gray-100 shadow-lg divide-y divide-gray-100 overflow-hidden transition-all">
            {products.map((p, i) => {
              const selected = i === active;
              return (
                <li key={p.id}>
                  <button
                    onClick={() => setActive(i)}
                    className={`w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition ${
                      selected ? "bg-blue-50" : ""
                    }`}
                    aria-current={selected}
                  >
                    <img
                      src={p.image_url}
                      alt={p.title}
                      className="h-16 w-16 rounded-xl object-cover flex-none shadow-sm"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-gray-900">
                        {p.title}
                      </p>
                      <p className="mt-1 text-sm font-bold text-blue-600">
                        ${p.price.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        {renderStars(p.rating || 0)}
                        <span className="text-xs text-gray-500 ml-1">
                          ({p.recent_sales || 0} )
                        </span>
                      </div>
                    </div>
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-full ring-1 ring-gray-200 transition ${
                        selected
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-500"
                      }`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right featured product */}
        <div className="lg:col-span-8">
          <article className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-gray-100 shadow-xl p-6 sm:p-10 hover:shadow-2xl transition-shadow duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                {featured?.tag && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                    {featured.tag}
                  </span>
                )}

                <ul className="mt-4 space-y-2 text-gray-700">
                  {descriptionList(featured?.title)?.map((desc, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      {idx === 0 ? (
                        <span className="text-md font-medium italic">
                          {desc}
                        </span>
                      ) : (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-md font-medium">{desc}</span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-3">
                  <div className="flex">
                    {renderStars(featured?.rating || 0)}
                  </div>
                  <span className="text-sm text-gray-500">
                    {featured?.recent_sales || 0} bought
                  </span>
                </div>

                {/* Action buttons */}
                <div className="mt-6 flex items-center gap-4">
                  <a
                    href="#"
                    onClick={() => handleClick(featured)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white px-6 py-3 text-sm font-semibold shadow-lg hover:from-blue-500 hover:to-blue-600 transition"
                  >
                    View Product
                  </a>
                  <span className="text-3xl font-extrabold text-gray-900">
                    ${featured?.price.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -top-12 -left-12 h-48 w-48 rounded-full bg-blue-100 blur-3xl animate-pulse" />
                <img
                  src={featured?.image_url}
                  alt={featured?.title}
                  className="relative mx-auto w-full h-96 max-w-lg rounded-3xl object-cover shadow-lg"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
      {selectedProduct && (
        <ModalPopUp
          product={selectedProduct}
          isOpen={isOpenModal}
          onClose={closeModal}
        />
      )}
    </section>
  );
};
