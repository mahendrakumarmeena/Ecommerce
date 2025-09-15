import SummaryApi from "../../config/api";

export const fetchSingleCategoryData = async (input) => {
  // Normalize input: accept either string or object
  const category =
    typeof input === "string" ? input : input?.category;

  try {
    const response = await fetch(SummaryApi.getSingleCategoryProduct.url, {
      method: SummaryApi.getSingleCategoryProduct.method,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ category }),
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error("Failed to fetch single category data:", error);
    return { success: false, message: error.message };
  }
};
