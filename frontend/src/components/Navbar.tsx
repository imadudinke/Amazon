import { Bell, Heart, Search, ShoppingCart, User } from "lucide-react";
import { Logo } from "./Logo";
import { useNavigate } from "react-router-dom";

export const Navbar = () => {
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("query");
    if (query) {
      navigate(`/${query}`);
    }
  };
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
      <div className="flex items-center justify-between bg-white rounded-3xl shadow-lg p-4 md:p-6 gap-4">
        <Logo />

        <div className="flex-1 max-w-xl relative">
          <form onSubmit={handleSubmit} action="/:query">
            <input
              type="text"
              name="query"
              placeholder="Search products..."
              className="w-full rounded-full border border-gray-200 bg-gray-50 pl-11 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 shadow-sm transition"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </form>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          {/* Heart and Bell */}
          {[Heart, Bell].map((Icon, i) => (
            <button
              key={i}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white hover:shadow-md transition"
              aria-label={Icon.name}
            >
              <Icon className="h-5 w-5 text-gray-600" />
              {Icon === Bell && (
                <span className="absolute -top-1 -right-1 h-4 min-w-4 rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white flex items-center justify-center">
                  3
                </span>
              )}
            </button>
          ))}

          {/* Cart */}
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white hover:shadow-md transition">
            <ShoppingCart className="h-5 w-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 h-4 min-w-4 rounded-full bg-blue-600 px-1 text-[10px] font-semibold text-white flex items-center justify-center">
              2
            </span>
          </button>

          {/* User */}
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-white px-2.5 py-1.5 shadow-md hover:shadow-lg transition cursor-pointer">
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 grid place-items-center shadow-sm">
              <User className="h-4 w-4 text-gray-600" />
            </div>
            <span className="text-sm font-medium text-gray-900">
              Ryman Alex
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
