import SummaryApi from "../config/api";
import toast from 'react-hot-toast'

const AddToCart = async (e, id) => {
  e.stopPropagation();
  e.preventDefault();

  try {
    const response = await fetch(SummaryApi.addToCart.url, {
      method: SummaryApi.addToCart.method,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId: id }),
    });

    const responseData = await response.json();

    if (responseData.success) {
      toast.success(responseData.message);
    } else {
      toast.error(responseData.message || "Failed to add to cart");
    }
  } catch (error) {
    console.error("Add to cart error:", error);
    toast.error("Something went wrong!");
  }
};

export default AddToCart;
