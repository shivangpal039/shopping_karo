import React, { useState, useEffect } from 'react';
import { feed } from '../api/product.js';
import { ShoppingCard } from './ShoppingCard.jsx';

export const ShoppingCarts = ({ title = "Discover Products", productType }) => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Pass productType if your API supports filtering
        const response = await feed(pages, 5, productType);
        const result = response.data.data;

        setProduct(result.products || []);
        setTotalPages(result.totalPages || 1);
      } catch (error) {
        console.error("Error fetching data:", error.response?.data || error.message);
        setError("Failed to load products, try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [pages, productType]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-32">
        <p className="text-gray-500 font-medium">Loading {title.toLowerCase()}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-32">
        <p className="text-red-500 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{title}</h2>

      {product.length === 0 ? (
        <p className="text-center text-gray-500 py-6">No products available in this section.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
            {product.map((item) => (
              <ShoppingCard
                key={item._id || item.id}
                id={item._id || item.id}
                productName={item.productName}
                price={item.productPrice}
                discription={item.discription}
                image={item.image?.url}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => setPages((prev) => Math.max(prev - 1, 1))}
              disabled={pages === 1}
              className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 cursor-pointer"
            >
              Previous
            </button>
            <span className="font-semibold text-sm">
              Page {pages} of {totalPages}
            </span>
            <button
              onClick={() => setPages((prev) => Math.min(prev + 1, totalPages))}
              disabled={pages === totalPages}
              className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 cursor-pointer"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};