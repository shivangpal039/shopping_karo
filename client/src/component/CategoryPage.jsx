
import React, { useMemo, useState } from "react";
import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import { ShoppingCard } from "./ShoppingCard.jsx";
import { useParams, useNavigate } from "react-router-dom";

import {
  SlidersHorizontal,
  ChevronDown,
  ChevronRight,
  Star,
  X,
  Search,
  ArrowUpDown,
  PackageSearch,
} from "lucide-react";

import image from "../assets/zMEn3yNP3v-kelvinator-kwt-a650lg-washing-machine-491604435-i-2-1200wx1200h.avif";

export const CategoryPage = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();

  const formattedCategory = categoryName
    ? categoryName
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    : "Category";

  /* =========================================================
     FILTER STATES
  ========================================================== */

  const [mobileFilters, setMobileFilters] = useState(false);

  const [selectedRatings, setSelectedRatings] = useState([]);

  const [priceRange, setPriceRange] = useState({
    min: 0,
    max: 50000,
  });

  const [sortBy, setSortBy] = useState("featured");

  const [searchQuery, setSearchQuery] = useState("");

  /* =========================================================
     PRODUCTS
  ========================================================== */

  const products = [
    {
      id: "123",
      name: "Kelvinator 6.5 kg Fully Automatic Top Load Washing Machine",
      price: 15490,
      originalPrice: 22990,
      rating: 4.2,
      reviews: 1248,
      image,
      badge: "Bestseller",
      delivery: "Tomorrow",
    },

    {
      id: "124",
      name: "LG 7 kg Fully Automatic Top Load Washing Machine",
      price: 18999,
      originalPrice: 24990,
      rating: 4.4,
      reviews: 2381,
      image,
      badge: "Top Rated",
      delivery: "Tomorrow",
    },

    {
      id: "125",
      name: "Samsung 7 kg Fully Automatic Washing Machine",
      price: 20490,
      originalPrice: 27990,
      rating: 4.3,
      reviews: 1842,
      image,
      badge: "Popular",
      delivery: "2 Days",
    },

    {
      id: "126",
      name: "Whirlpool 6.5 kg Fully Automatic Washing Machine",
      price: 17499,
      originalPrice: 22990,
      rating: 4.1,
      reviews: 923,
      image,
      badge: "Great Value",
      delivery: "Tomorrow",
    },

    {
      id: "127",
      name: "IFB 6.5 kg Fully Automatic Top Load Washing Machine",
      price: 16990,
      originalPrice: 21990,
      rating: 4.2,
      reviews: 1104,
      image,
      badge: "Deal",
      delivery: "3 Days",
    },

    {
      id: "128",
      name: "Godrej 7 kg Fully Automatic Washing Machine",
      price: 15999,
      originalPrice: 21490,
      rating: 4.0,
      reviews: 672,
      image,
      badge: "Budget Pick",
      delivery: "2 Days",
    },

    {
      id: "129",
      name: "Panasonic 6 kg Fully Automatic Washing Machine",
      price: 14999,
      originalPrice: 19990,
      rating: 4.1,
      reviews: 541,
      image,
      badge: "Value Deal",
      delivery: "Tomorrow",
    },

    {
      id: "130",
      name: "Bosch 7 kg Fully Automatic Front Load Washing Machine",
      price: 28990,
      originalPrice: 34990,
      rating: 4.5,
      reviews: 1452,
      image,
      badge: "Premium",
      delivery: "4 Days",
    },

    {
      id: "131",
      name: "Haier 6.5 kg Fully Automatic Top Load Washing Machine",
      price: 13999,
      originalPrice: 18990,
      rating: 4.0,
      reviews: 438,
      image,
      badge: "Best Price",
      delivery: "2 Days",
    },

    {
      id: "132",
      name: "Voltas Beko 7 kg Fully Automatic Washing Machine",
      price: 16490,
      originalPrice: 21990,
      rating: 4.2,
      reviews: 756,
      image,
      badge: "Popular",
      delivery: "3 Days",
    },

    {
      id: "133",
      name: "Motorola 7 kg Fully Automatic Washing Machine",
      price: 14990,
      originalPrice: 19990,
      rating: 4.1,
      reviews: 621,
      image,
      badge: "Deal",
      delivery: "Tomorrow",
    },

    {
      id: "134",
      name: "Acer 6.5 kg Fully Automatic Washing Machine",
      price: 14490,
      originalPrice: 18990,
      rating: 4.0,
      reviews: 318,
      image,
      badge: "New",
      delivery: "4 Days",
    },
  ];

  /* =========================================================
     CATEGORY-BASED MOCK PRODUCTS
     
     Later replace this with:
     GET /api/products/category/:categoryName
  ========================================================== */

  const categoryProducts = products.map((product) => ({
    ...product,
    category: formattedCategory,
  }));

  /* =========================================================
     FILTER PRODUCTS
  ========================================================== */

  const filteredProducts = useMemo(() => {
    let result = [...categoryProducts];

    // Search
    if (searchQuery.trim()) {
      result = result.filter((product) =>
        product.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
    }

    // Price
    result = result.filter(
      (product) =>
        product.price >= priceRange.min &&
        product.price <= priceRange.max
    );

    // Rating
    if (selectedRatings.length > 0) {
      result = result.filter((product) =>
        selectedRatings.some(
          (rating) => product.rating >= rating
        )
      );
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === "reviews") {
      result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [
    categoryProducts,
    searchQuery,
    priceRange,
    selectedRatings,
    sortBy,
  ]);

  /* =========================================================
     FILTER HELPERS
  ========================================================== */

  const toggleRating = (rating) => {
    setSelectedRatings((prev) =>
      prev.includes(rating)
        ? prev.filter((item) => item !== rating)
        : [...prev, rating]
    );
  };

  const clearFilters = () => {
    setSelectedRatings([]);
    setPriceRange({
      min: 0,
      max: 50000,
    });
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col font-sans">

      <Header />

      <main className="flex-1 max-w-[1500px] mx-auto w-full px-4 sm:px-5 lg:px-8 py-5">

        {/* =====================================================
            BREADCRUMB
        ====================================================== */}

        <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">

          <button
            onClick={() => navigate("/")}
            className="hover:text-orange-600 transition"
          >
            Home
          </button>

          <ChevronRight size={15} />

          <span className="capitalize text-gray-800 font-medium">
            {formattedCategory}
          </span>

        </div>


        {/* =====================================================
            CATEGORY HEADER
        ====================================================== */}

        <section className="bg-white border border-gray-200 rounded-2xl p-5 md:p-7 mb-6">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

            <div>

              <div className="flex items-center gap-3">

                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 capitalize">
                  {formattedCategory}
                </h1>

                <span className="hidden sm:inline-flex bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  ShoppingKaro
                </span>

              </div>

              <p className="text-sm text-gray-500 mt-2">
                Explore the best {formattedCategory.toLowerCase()} products,
                deals and offers.
              </p>

              <p className="text-sm font-medium text-gray-700 mt-2">
                {filteredProducts.length} products
              </p>

            </div>


            {/* Search */}

            <div className="w-full lg:w-[350px]">

              <div className="relative">

                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  placeholder={`Search in ${formattedCategory}`}
                  className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-orange-500"
                />

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            MOBILE FILTER BUTTON
        ====================================================== */}

        <div className="flex lg:hidden gap-3 mb-5">

          <button
            onClick={() => setMobileFilters(true)}
            className="flex-1 border border-gray-300 bg-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>

          <div className="relative flex-1">

            <ArrowUpDown
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full appearance-none border border-gray-300 bg-white rounded-xl py-3 pl-10 pr-8 font-semibold outline-none"
            >
              <option value="featured">
                Featured
              </option>

              <option value="price-low">
                Price: Low to High
              </option>

              <option value="price-high">
                Price: High to Low
              </option>

              <option value="rating">
                Customer Rating
              </option>

              <option value="reviews">
                Most Reviewed
              </option>
            </select>

          </div>

        </div>


        {/* =====================================================
            CONTENT
        ====================================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">


          {/* ===================================================
              DESKTOP FILTER SIDEBAR
          ==================================================== */}

          <aside className="hidden lg:block">

            <div className="bg-white border border-gray-200 rounded-2xl p-5 sticky top-5">

              <div className="flex items-center justify-between">

                <h2 className="font-bold text-lg">
                  Filters
                </h2>

                <button
                  onClick={clearFilters}
                  className="text-sm text-orange-600 font-semibold hover:underline"
                >
                  Clear
                </button>

              </div>


              <div className="border-t border-gray-200 mt-5 pt-5">

                <h3 className="font-bold text-sm">
                  Delivery
                </h3>

                <label className="flex items-center gap-2 mt-4 text-sm">
                  <input
                    type="checkbox"
                    className="accent-orange-500"
                  />
                  <span>Free Delivery</span>
                </label>

                <label className="flex items-center gap-2 mt-3 text-sm">
                  <input
                    type="checkbox"
                    className="accent-orange-500"
                  />
                  <span>Tomorrow Delivery</span>
                </label>

              </div>


              {/* Price */}

              <div className="border-t border-gray-200 mt-5 pt-5">

                <h3 className="font-bold text-sm">
                  Price
                </h3>

                <div className="grid grid-cols-2 gap-2 mt-4">

                  <input
                    type="number"
                    value={priceRange.min}
                    onChange={(e) =>
                      setPriceRange((prev) => ({
                        ...prev,
                        min: Number(e.target.value),
                      }))
                    }
                    placeholder="Min"
                    className="border rounded-lg px-3 py-2 text-sm outline-none"
                  />

                  <input
                    type="number"
                    value={priceRange.max}
                    onChange={(e) =>
                      setPriceRange((prev) => ({
                        ...prev,
                        max: Number(e.target.value),
                      }))
                    }
                    placeholder="Max"
                    className="border rounded-lg px-3 py-2 text-sm outline-none"
                  />

                </div>


                <div className="flex flex-col gap-2 mt-4 text-sm">

                  {[10000, 15000, 20000, 30000].map(
                    (price) => (

                      <button
                        key={price}
                        onClick={() =>
                          setPriceRange({
                            min: 0,
                            max: price,
                          })
                        }
                        className="text-left hover:text-orange-600"
                      >
                        Under ₹
                        {price.toLocaleString()}
                      </button>

                    )
                  )}

                </div>

              </div>


              {/* Rating */}

              <div className="border-t border-gray-200 mt-5 pt-5">

                <h3 className="font-bold text-sm">
                  Customer Rating
                </h3>

                <div className="space-y-3 mt-4">

                  {[4, 3, 2, 1].map((rating) => (

                    <label
                      key={rating}
                      className="flex items-center gap-2 cursor-pointer"
                    >

                      <input
                        type="checkbox"
                        checked={selectedRatings.includes(rating)}
                        onChange={() =>
                          toggleRating(rating)
                        }
                        className="accent-orange-500"
                      />

                      <span className="flex items-center gap-1 text-sm">

                        {rating}
                        <Star
                          size={14}
                          fill="currentColor"
                          className="text-orange-500"
                        />

                        & above

                      </span>

                    </label>

                  ))}

                </div>

              </div>


              {/* Category */}

              <div className="border-t border-gray-200 mt-5 pt-5">

                <h3 className="font-bold text-sm">
                  Category
                </h3>

                <div className="space-y-3 mt-4 text-sm">

                  <button className="block hover:text-orange-600">
                    All {formattedCategory}
                  </button>

                  <button className="block hover:text-orange-600">
                    Top Load
                  </button>

                  <button className="block hover:text-orange-600">
                    Front Load
                  </button>

                  <button className="block hover:text-orange-600">
                    Semi Automatic
                  </button>

                </div>

              </div>


              {/* Brand */}

              <div className="border-t border-gray-200 mt-5 pt-5">

                <h3 className="font-bold text-sm">
                  Brand
                </h3>

                <div className="space-y-3 mt-4 text-sm">

                  {[
                    "LG",
                    "Samsung",
                    "Whirlpool",
                    "Kelvinator",
                    "IFB",
                    "Bosch",
                  ].map((brand) => (

                    <label
                      key={brand}
                      className="flex items-center gap-2"
                    >

                      <input
                        type="checkbox"
                        className="accent-orange-500"
                      />

                      {brand}

                    </label>

                  ))}

                </div>

              </div>

            </div>

          </aside>


          {/* ===================================================
              PRODUCT AREA
          ==================================================== */}

          <section>

            {/* Top toolbar */}

            <div className="hidden lg:flex bg-white border border-gray-200 rounded-xl px-5 py-3 mb-5 items-center justify-between">

              <p className="text-sm text-gray-600">
                Showing{" "}
                <b>{filteredProducts.length}</b>{" "}
                products
              </p>


              <div className="flex items-center gap-3">

                <span className="text-sm text-gray-500">
                  Sort by:
                </span>

                <div className="relative">

                  <ArrowUpDown
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value)
                    }
                    className="border border-gray-300 rounded-lg py-2 pl-9 pr-8 text-sm font-medium outline-none appearance-none"
                  >

                    <option value="featured">
                      Featured
                    </option>

                    <option value="price-low">
                      Price: Low to High
                    </option>

                    <option value="price-high">
                      Price: High to Low
                    </option>

                    <option value="rating">
                      Customer Rating
                    </option>

                    <option value="reviews">
                      Most Reviewed
                    </option>

                  </select>

                </div>

              </div>

            </div>


            {/* Active filters */}

            {(selectedRatings.length > 0 ||
              priceRange.min > 0 ||
              priceRange.max < 50000 ||
              searchQuery) && (

              <div className="flex flex-wrap items-center gap-2 mb-5">

                <span className="text-sm font-semibold">
                  Active filters:
                </span>

                {searchQuery && (
                  <span className="bg-gray-100 px-3 py-1.5 rounded-full text-xs">
                    Search: {searchQuery}
                  </span>
                )}

                {selectedRatings.map((rating) => (

                  <button
                    key={rating}
                    onClick={() => toggleRating(rating)}
                    className="bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-xs flex items-center gap-1"
                  >
                    {rating}★ & above
                    <X size={13} />
                  </button>

                ))}

                <button
                  onClick={clearFilters}
                  className="text-xs text-orange-600 font-semibold hover:underline ml-2"
                >
                  Clear all
                </button>

              </div>

            )}


            {/* Products */}

            {filteredProducts.length > 0 ? (

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-2 gap-6">

                {filteredProducts.map((product) => (

                  <div
                    key={product.id}
                    className="relative flex flex-col w-full"
                  >

                    {/* Badge */}

                    {product.badge && (
                      <div className="absolute top-3 left-3 z-10 bg-orange-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm">
                        {product.badge}
                      </div>
                    )}

                    
                    <ShoppingCard
                      productName={product.name}
                      price={`₹${product.price.toLocaleString()}`}
                      image={product.image}
                      to={`/product/${product.id}`}
                    />


                    {/* Extra product information */}

                    <div className="px-2 mt-1">

                      <div className="flex items-center gap-2">

                        <span className="flex items-center gap-1 bg-green-600 text-white px-2 py-0.5 rounded text-xs font-bold">
                          {product.rating}
                          <Star
                            size={11}
                            fill="currentColor"
                          />
                        </span>

                        <span className="text-xs text-gray-500">
                          {product.reviews.toLocaleString()} ratings
                        </span>

                      </div>

                      <p className="text-xs text-green-600 font-medium mt-2">
                        🚚 Delivery by {product.delivery}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              /* =================================================
                 EMPTY STATE
              ================================================== */

              <div className="bg-white border border-gray-200 rounded-2xl py-20 px-5 text-center">

                <PackageSearch
                  size={55}
                  className="mx-auto text-gray-300"
                />

                <h2 className="text-xl font-bold mt-5">
                  No products found
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold"
                >
                  Clear Filters
                </button>

              </div>

            )}

          </section>

        </div>

      </main>


      {/* =====================================================
          MOBILE FILTER DRAWER
      ====================================================== */}

      {mobileFilters && (

        <div className="fixed inset-0 z-[100] lg:hidden">

          {/* Overlay */}

          <div
            onClick={() => setMobileFilters(false)}
            className="absolute inset-0 bg-black/40"
          />


          {/* Drawer */}

          <div className="absolute right-0 top-0 bottom-0 w-[90%] max-w-[380px] bg-white shadow-2xl overflow-y-auto">

            <div className="sticky top-0 bg-white border-b border-gray-200 p-5 flex items-center justify-between z-10">

              <h2 className="text-lg font-bold">
                Filters
              </h2>

              <button
                onClick={() => setMobileFilters(false)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X />
              </button>

            </div>


            <div className="p-5">

              {/* Price */}

              <div>

                <h3 className="font-bold">
                  Price
                </h3>

                <div className="grid grid-cols-2 gap-3 mt-4">

                  <input
                    type="number"
                    value={priceRange.min}
                    onChange={(e) =>
                      setPriceRange((prev) => ({
                        ...prev,
                        min: Number(e.target.value),
                      }))
                    }
                    placeholder="Min"
                    className="border rounded-lg px-3 py-3"
                  />

                  <input
                    type="number"
                    value={priceRange.max}
                    onChange={(e) =>
                      setPriceRange((prev) => ({
                        ...prev,
                        max: Number(e.target.value),
                      }))
                    }
                    placeholder="Max"
                    className="border rounded-lg px-3 py-3"
                  />

                </div>

              </div>


              {/* Ratings */}

              <div className="border-t mt-6 pt-6">

                <h3 className="font-bold">
                  Customer Rating
                </h3>

                <div className="space-y-4 mt-4">

                  {[4, 3, 2, 1].map((rating) => (

                    <label
                      key={rating}
                      className="flex items-center gap-3"
                    >

                      <input
                        type="checkbox"
                        checked={selectedRatings.includes(rating)}
                        onChange={() =>
                          toggleRating(rating)
                        }
                        className="w-4 h-4 accent-orange-500"
                      />

                      <span className="flex items-center gap-1 text-sm">
                        {rating}
                        <Star
                          size={14}
                          fill="currentColor"
                          className="text-orange-500"
                        />
                        & above
                      </span>

                    </label>

                  ))}

                </div>

              </div>


              {/* Brand */}

              <div className="border-t mt-6 pt-6">

                <h3 className="font-bold">
                  Brand
                </h3>

                <div className="space-y-4 mt-4">

                  {[
                    "LG",
                    "Samsung",
                    "Whirlpool",
                    "Kelvinator",
                    "IFB",
                    "Bosch",
                  ].map((brand) => (

                    <label
                      key={brand}
                      className="flex items-center gap-3 text-sm"
                    >

                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-orange-500"
                      />

                      {brand}

                    </label>

                  ))}

                </div>

              </div>


              {/* Buttons */}

              <div className="flex gap-3 mt-10">

                <button
                  onClick={clearFilters}
                  className="flex-1 border border-gray-300 rounded-xl py-3 font-bold"
                >
                  Clear
                </button>

                <button
                  onClick={() => setMobileFilters(false)}
                  className="flex-1 bg-orange-500 text-white rounded-xl py-3 font-bold"
                >
                  Apply
                </button>

              </div>

            </div>

          </div>

        </div>

      )}


      <Footer />

    </div>
  );
};

