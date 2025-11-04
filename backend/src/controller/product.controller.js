import prisma from "../lib/prisma.js";
import { fetchProduct } from "../services/processAPI.js";

const MAX_TRENDS = 5;
const MAX_BEST_SELLER = 5;
const MAX_RESULT_FOR_SEARCH = 10;

export const getTrendAndBestSellerProduct = async (_req, res) => {
  try {
    console.log(
      "📌 Checking database for existing FeaturedTrend and BestSeller entries"
    );
    const [trendsInDB, bestSellersInDB] = await Promise.all([
      prisma.FeaturedTrend.findMany(),
      prisma.BestSeller.findMany(),
    ]);

    if (trendsInDB.length > 0 && bestSellersInDB.length > 0) {
      return res.json({ featured: trendsInDB, bestSellers: bestSellersInDB });
    }

    console.log("🌐 Fetching products from Rainforest API");
    const [featuredFetched, bestFetched] = await Promise.all([
      fetchProduct("featured products", MAX_TRENDS),
      fetchProduct("best sellers", MAX_BEST_SELLER),
    ]);

    console.log("💾 Updating database with fetched products");
    await prisma.$transaction([
      prisma.FeaturedTrend.deleteMany({ where: {} }),
      prisma.FeaturedTrend.createMany({
        data: featuredFetched,
        skipDuplicates: true,
      }),
      prisma.BestSeller.deleteMany({ where: {} }),
      prisma.BestSeller.createMany({ data: bestFetched, skipDuplicates: true }),
    ]);

    return res.json({ featured: featuredFetched, bestSellers: bestFetched });
  } catch (error) {
    console.error("⚠️ Error fetching trends/best sellers:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getProductBySearch = async (req, res) => {
  try {
    const { query } = req.params;

    if (!query) {
      return res.status(400).json({ message: "Search query is required." });
    }

    const checkDB = await prisma.product.findMany({
      where: {
        title: {
          contains: query,
          mode: "insensitive",
        },
      },
      take: MAX_RESULT_FOR_SEARCH,
    });

    if (checkDB.length > 0) {
      return res.status(200).json({ source: "database", results: checkDB });
    }

    const fetchedProducts = await fetchProduct(query, MAX_RESULT_FOR_SEARCH);

    if (!fetchedProducts || fetchedProducts.length === 0) {
      console.warn("⚠️ No products found from API either");
      return res.status(404).json({ message: "No products found." });
    }

    await prisma.product.createMany({
      data: fetchedProducts,
      skipDuplicates: true,
    });

    return res.status(200).json({ source: "api", results: fetchedProducts });
  } catch (error) {
    console.error("❌ Error in getProductBySearch:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
