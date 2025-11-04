import fetch from "node-fetch";

const RAINFOREST_API_KEY =
  process.env.RAINFOREST_API_KEY || "D913903C81624D5387395F0EFA57072F";
const AMAZON_DOMAIN = "amazon.com";

/**
 * @param {string} keyword
 * @param {number} numResults
 * @returns {Promise<Array>}
 */
export const fetchProduct = async (keyword, numResults = 10) => {
  console.log(
    `🔍 Starting fetch for keyword: "${keyword}", numResults: ${numResults}`
  );

  try {
    const url = `https://api.rainforestapi.com/request?api_key=${RAINFOREST_API_KEY}&type=search&amazon_domain=${AMAZON_DOMAIN}&search_term=${encodeURIComponent(
      keyword
    )}&num_results=${numResults}`;

    console.log("🌐 Fetch URL:", url);

    const res = await fetch(url);
    console.log(`📡 Response status: ${res.status}`);

    if (!res.ok) {
      console.error("❌ Fetch failed!");
      throw new Error(`Rainforest API error: ${res.status}`);
    }

    const data = await res.json();
    console.log("✅ Fetched JSON data");

    if (!data.search_results || !Array.isArray(data.search_results)) {
      console.error("❌ No valid products in response");
      throw new Error("No valid products found");
    }

    // ✅ Manually limit results to numResults
    const limitedResults = data.search_results.slice(0, numResults);

    const products = limitedResults.map((item, index) => {
      console.log(`➡️ Processing product ${index + 1}: ${item}`);
      return {
        asin: item.asin,
        title: item.title,
        rating: item.rating || null,
        image_url: item.image || null,
        recent_sales: item.recent_sales || null,
        is_prime: item.is_prime || false,
        price:
          item.prices && item.prices.length > 0
            ? typeof item.prices[0].value === "string"
              ? parseFloat(item.prices[0].value)
              : item.prices[0].value || 0
            : 0,
      };
    });

    console.log(`✅ Processed ${products.length} products`);
    return products;
  } catch (error) {
    console.error("⚠️ Error fetching products:", error.message);
    return [];
  }
};
