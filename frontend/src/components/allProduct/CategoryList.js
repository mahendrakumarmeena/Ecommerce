import React, { useEffect, useState } from "react";
import SummaryApi from "../../config/api";
import { Link } from "react-router-dom";

const CategoryList = () => {
  const [categoryProduct, setCategoryProduct] = useState([]);
  const [loading, setLoading] = useState(false);

  // Loader placeholders
  const categoryLoading = new Array(8).fill(null);

  const fetchCategoryData = async () => {
    try {
      setLoading(true);

      const response = await fetch(SummaryApi.getAllCategoryProduct.url, {
        method: SummaryApi.getAllCategoryProduct.method, // instead of "GET"
        credentials: "include", // if your API requires cookies
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const responseData = await response.json();

      if (responseData.success) {
        setCategoryProduct(responseData.data);
      } else {
        console.warn("API responded but failed:", responseData.message);
      }
    } catch (error) {
      console.error("Failed to fetch category data:", error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchCategoryData();
  }, []);

  return (
    <div className="container mx-auto px-4 p-4 scrollbar-none">
      <div  className="flex items-center gap-4 overflow-x-auto scrollbar-thin  scrollbar-track-transparent ">
        {loading
          ? categoryLoading.map((_, index) => (
              <div
                className="text-center h-16 w-16 md:h-20 md:w-20 rounded-full overflow-hidden bg-slate-200 animate-pulse"
                key={"categoryLoading" + index}
              ></div>
            ))
          : categoryProduct.map((product) => (
              <Link
                to={`/product-category/category=${product?.category}`}
                className="cursor-pointer "
                key={product?.category}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 flex rounded-full overflow-hidden p-4 bg-slate-200 items-center justify-center">
                  <img
                    src={product?.productImage?.[0]?.url}
                    alt={product?.category}
                    className="h-full object-scale-down mix-blend-multiply hover:scale-125 transition-all"
                  />
                </div>
                <p className="text-center text-sm md:text-base capitalize">
                  {product?.category}
                </p>
              </Link>
            ))}
      </div>
    </div>
  );
};

export default CategoryList;
