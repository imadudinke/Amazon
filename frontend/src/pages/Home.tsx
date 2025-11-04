import { Navbar } from "../components/Navbar";
import { FeaturedShowcase } from "../components/FeaturedShowcase";
import { useEffect, useState } from "react";
import { useSetLoading } from "@/context/LoaderContext";

const Home = () => {
  const [trending, setTrends] = useState([]);
  const [bestSeller, setBestSeller] = useState([]);
  const { isLoading, setIsLoading } = useSetLoading();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);

      try {
        const res = await fetch("http://localhost:5000/api/products/");
        const data = await res.json();
        setTrends(data.featured);
        setBestSeller(data.bestSellers);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [setIsLoading]);
  console.log(trending, bestSeller);
  return (
    <section className="min-h-screen bg-[radial-gradient(1200px_600px_at_50%_-50%,#eef2ff,transparent)]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {!isLoading && (
          <>
            <FeaturedShowcase
              products={trending}
              eyebrow="Explore"
              eyebrowColorClass="text-blue-600"
              title="Most Trends"
            />

            <FeaturedShowcase
              products={bestSeller}
              eyebrow="Popular Now"
              eyebrowColorClass="text-emerald-600"
              title="Best Sellers"
            />
          </>
        )}
      </main>
    </section>
  );
};

export default Home;
