import prisma from "../lib/prisma.js";
import { fetchProduct } from "../services/processAPI.js";

const MAX_TRENDS = 5;
const MAX_BEST_SELLER = 5;
const MAX_RESULT_FOR_SEARCH = 10;

export const getTrendAndBestSellerProduct = async (_req, res) => {
  console.log("🔹 Start fetching trends and best sellers");

  try {
    console.log(
      "📌 Checking database for existing FeaturedTrend and BestSeller entries"
    );
    const [trendsInDB, bestSellersInDB] = await Promise.all([
      prisma.FeaturedTrend.findMany(),
      prisma.BestSeller.findMany(),
    ]);
    console.log(
      `✅ Found ${trendsInDB.length} featured trends and ${bestSellersInDB.length} best sellers in DB`
    );

    if (trendsInDB.length > 0 && bestSellersInDB.length > 0) {
      console.log("📌 Returning data from DB");
      return res.json({ featured: trendsInDB, bestSellers: bestSellersInDB });
    }

    console.log("🌐 Fetching products from Rainforest API");
    const [featuredFetched, bestFetched] = await Promise.all([
      fetchProduct("featured products", MAX_TRENDS),
      fetchProduct("best sellers", MAX_BEST_SELLER),
    ]);
    console.log(
      `✅ Fetched ${featuredFetched.length} featured and ${bestFetched.length} best sellers`
    );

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
    console.log("✅ Database updated successfully");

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

    console.log(`🔍 Searching in DB for products similar to: "${query}"`);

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
      console.log(`📦 Found ${checkDB.length} products in DB`);
      return res.status(200).json({ source: "database", results: checkDB });
    }

    console.log("🌐 No similar products in DB, fetching from API...");

    const fetchedProducts = await fetchProduct(query, MAX_RESULT_FOR_SEARCH);

    if (!fetchedProducts || fetchedProducts.length === 0) {
      console.warn("⚠️ No products found from API either");
      return res.status(404).json({ message: "No products found." });
    }

    await prisma.product.createMany({
      data: fetchedProducts,
      skipDuplicates: true,
    });

    console.log(`✅ Stored ${fetchedProducts.length} new products in DB`);

    return res.status(200).json({ source: "api", results: fetchedProducts });
  } catch (error) {
    console.error("❌ Error in getProductBySearch:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
