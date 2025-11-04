import { Star } from "lucide-react";

export const renderStars = (rating: number) => {
  const stars = [];
  const filledStars = Math.floor(rating || 0);
  const halfStar = rating % 1 >= 0.5;
  for (let i = 0; i < filledStars; i++) {
    stars.push(<Star key={`full-${i}`} className="w-5 h-5 text-yellow-400" />);
  }
  if (halfStar) {
    stars.push(<Star key="half" className="w-5 h-5 text-yellow-200" />);
  }
  const emptyStars = 5 - stars.length;
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<Star key={`empty-${i}`} className="w-5 h-5 text-gray-300" />);
  }
  return stars;
};
