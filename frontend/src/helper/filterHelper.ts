// export const filteredProducts = (
//   products: [],
//   parseSales: () => void,
//   priceRange: [],
//   rating: [],
//   totalSold: []
// ) => {
//   return products.filter((p) => {
//     const price = Number(p.price);
//     const ratingVal = Number(p.rating || 0);
//     const sold = parseSales(p.recent_sales);

//     const meetsRating = !rating || ratingVal >= rating;
//     const meetsPrice =
//       !priceRange ||
//       priceRange.length !== 2 ||
//       (price >= priceRange[0] && price <= priceRange[1]);
//     const meetsSold =
//       !totalSold ||
//       totalSold.length !== 2 ||
//       (sold >= totalSold[0] && sold <= totalSold[1]);

//     return meetsRating && meetsPrice && meetsSold;
//   });
// };
