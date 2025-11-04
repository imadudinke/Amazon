import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import { useSetLoading } from "./context/LoaderContext";
import { ShoppingCart } from "lucide-react";
import { Spinner } from "./components/Spinner";

const Apps = () => {
  const { isLoading } = useSetLoading();
  return (
    <div>
      {isLoading && <Spinner />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:query" element={<Dashboard />} />
      </Routes>
    </div>
  );
};

export default Apps;
