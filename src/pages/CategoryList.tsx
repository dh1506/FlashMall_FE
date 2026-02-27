import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "@/service/ApiService";
import { Button } from "@/components/ui/button"; // Adjust path based on project structure

// Define Category interface
interface Category {
  id: string | number;
  name: string;
}

/**
 * Component CategoryListPage displays a list of categories with clickable buttons to navigate to category pages.
 *
 * @returns JSX.Element List of categories or error message.
 */
const CategoryListPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  /**
   * Fetch all categories from the API.
   */
  const fetchCategories = async () => {
    try {
      setError(null);
      const response = await ApiService.getAllCategory();
        setCategories(response.categorysList || []);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Không thể tải danh sách danh mục"
      );
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  /**
   * Navigate to the category page when a category button is clicked.
   *
   * @param categoryId - ID of the selected category.
   */
  const handleCategoryClick = (categoryId: string | number) => {
    navigate(`/category/${categoryId}`);
  };

  return (
    <div className="max-w-4xl mx-auto p-5 rounded-lg shadow-sm mt-10">
      {error ? (
        <p className="text-center text-red-500 text-lg mt-5">{error}</p>
      ) : (
        <div>
          <h2 className="text-4xl text-gray-800 text-center mb-5">Danh mục</h2>
          <ul className="list-none p-0 flex gap-5 justify-center">
            {categories.map((category) => (
              <li
                key={category.id}
                className="flex-1 basis-1/3 max-w-[calc(33.33%-1.25rem)]"
              >
                <Button
                  onClick={() => handleCategoryClick(category.id)}
                  className="w-full py-3.5 px-4 text-white text-lg border-none rounded-md bg-gray-700 hover:bg-gray-800 transition-colors duration-300"
                  aria-label={`Xem danh mục ${category.name}`}
                >
                  {category.name}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CategoryListPage;
