import React, { useMemo, useState } from "react";
import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import { ShoppingCard } from "./ShoppingCard.jsx";
import { useNavigate } from "react-router-dom";

import {
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ShoppingCart,
  Zap,
  Heart,
  Share2,
  GitCompare,
  MapPin,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  PackageCheck,
  CreditCard,
  Banknote,
  Store,
  Clock3,
  BadgeCheck,
  ThumbsUp,
  Sparkles,
  Minus,
  Plus,
  Tag,
  RefreshCcw,
  Award,
} from "lucide-react";

import image from "../assets/zMEn3yNP3v-kelvinator-kwt-a650lg-washing-machine-491604435-i-2-1200wx1200h.avif";

export const ProductPage = () => {
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(image);
  const [activeTab, setActiveTab] = useState("description");

  const [pincode, setPincode] = useState("");
  const [deliveryChecked, setDeliveryChecked] = useState(false);

  const [wishlist, setWishlist] = useState(false);
  const [compare, setCompare] = useState(false);

  const [showAllReviews, setShowAllReviews] = useState(false);
  const [showAllQuestions, setShowAllQuestions] = useState(false);

  const [selectedBundle, setSelectedBundle] = useState([
    true,
    true,
    false,
  ]);

  const [aiQuestion, setAiQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");

  const product = {
    id: "KWT-A650LG",
    brand: "Kelvinator",
    name: "Kelvinator 6.5 kg Fully Automatic Top Load Washing Machine",
    fullName:
      "Kelvinator 6.5 kg Fully Automatic Top Load Washing Machine (Grey, KWT-A650LG)",
    price: 15490,
    mrp: 22990,
    discount: 32,
    rating: 4.2,
    ratingsCount: 1248,
    questionsCount: 250,
    stock: 7,
    capacity: "6.5 KG",
    rpm: "780 RPM",
    color: "Grey",
    type: "Fully Automatic Top Load",
    warranty: "1 Year",
  };

  const images = [image, image, image, image, image];

  const highlights = [
    "Fully-automatic top load washing machine designed for convenient daily washing.",
    "6.5 kg capacity suitable for bachelors, couples and small families.",
    "780 RPM spin speed helps in faster and easier clothes drying.",
    "Multiple wash programs including Normal, Heavy, Gentle, Quick Wash and Tub Clean.",
    "Stainless steel tub provides durability and helps prevent rust accumulation.",
    "Smart Fuzzy Logic automatically adjusts the wash cycle according to load conditions.",
    "Child Lock helps prevent accidental changes to washing settings.",
  ];

  const specifications = [
    {
      category: "General Information",
      items: [
        ["Brand", "Kelvinator"],
        ["Model", "KWT-A650LG"],
        ["Type", "Fully Automatic Top Load"],
        ["Color", "Grey"],
        ["Control Type", "Fully Automatic"],
      ],
    },
    {
      category: "Performance",
      items: [
        ["Capacity", "6.5 Kilograms"],
        ["Maximum Spin Speed", "780 RPM"],
        ["Wash Programs", "Normal, Heavy, Gentle, Quick Wash, Tub Clean"],
        ["Tub Material", "Stainless Steel"],
      ],
    },
    {
      category: "Power & Dimensions",
      items: [
        ["Voltage", "220 Volts"],
        ["Item Weight", "28 kg"],
        ["Installation", "Free Installation"],
        ["Loading Type", "Top Load"],
      ],
    },
    {
      category: "Warranty",
      items: [
        ["Product Warranty", "1 Year Comprehensive"],
        ["Motor Warranty", "2 Years"],
        ["Installation & Demo", "Available"],
      ],
    },
  ];

  const offers = [
    {
      icon: <CreditCard size={20} />,
      title: "Bank Offer",
      description:
        "Get additional discount on selected bank credit and debit cards.",
    },
    {
      icon: <Tag size={20} />,
      title: "Special Coupon",
      description:
        "Apply eligible ShoppingKaro coupons and save more on this product.",
    },
    {
      icon: <RefreshCcw size={20} />,
      title: "No Cost EMI",
      description:
        "Convert your purchase into easy monthly installments on eligible cards.",
    },
    {
      icon: <Banknote size={20} />,
      title: "Cashback",
      description:
        "Get cashback on selected payment methods and promotional offers.",
    },
  ];

  const reviews = [
    {
      name: "Rahul S.",
      rating: 5,
      title: "Excellent washing machine",
      text:
        "The machine works really well for everyday washing. The controls are simple and the washing quality is good.",
      date: "2 weeks ago",
      verified: true,
      helpful: 24,
    },
    {
      name: "Priya K.",
      rating: 4,
      title: "Good product for the price",
      text:
        "Good option for a small family. Delivery was smooth and installation was completed quickly.",
      date: "1 month ago",
      verified: true,
      helpful: 17,
    },
    {
      name: "Amit R.",
      rating: 4,
      title: "Value for money",
      text:
        "Decent washing machine at this price. Easy to operate and has useful washing modes.",
      date: "2 months ago",
      verified: true,
      helpful: 11,
    },
    {
      name: "Sneha P.",
      rating: 5,
      title: "Very convenient",
      text:
        "The automatic functions make daily washing much easier. Overall happy with the purchase.",
      date: "3 months ago",
      verified: true,
      helpful: 9,
    },
  ];

  const questions = [
    {
      question: "Is installation included with this product?",
      answer:
        "Yes. Free installation and product demonstration are available through an authorized technician.",
    },
    {
      question: "Is this washing machine fully automatic?",
      answer:
        "Yes. It is a fully automatic top-load washing machine.",
    },
    {
      question: "What is the washing machine capacity?",
      answer: "The capacity is 6.5 kilograms.",
    },
    {
      question: "Does this product have a warranty?",
      answer:
        "Yes. The product comes with a 1-year comprehensive warranty and additional motor warranty.",
    },
  ];

  const similarProducts = [
    {
      name: "Fully Automatic Front Load Washing Machine",
      price: "₹21,490",
      image: image,
    },
    {
      name: "Semi-Automatic Top Load Washing Machine",
      price: "₹11,299",
      image: image,
    },
    {
      name: "Smart Inverter Direct Drive Washing Machine",
      price: "₹32,990",
      image: image,
    },
    {
      name: "Compact Portable Washing Machine",
      price: "₹7,999",
      image: image,
    },
  ];

  const frequentlyBought = [
    {
      name: "Kelvinator Washing Machine Cover",
      price: 699,
      image: image,
    },
    {
      name: "Anti-Vibration Washing Machine Pad",
      price: 399,
      image: image,
    },
    {
      name: "Universal Washing Machine Stand",
      price: 899,
      image: image,
    },
  ];

  const comparisonProducts = [
    {
      name: "Kelvinator 6.5 KG",
      price: "₹15,490",
      capacity: "6.5 KG",
      rpm: "780",
      rating: "4.2",
      warranty: "1 Year",
    },
    {
      name: "LG 7 KG",
      price: "₹18,999",
      capacity: "7 KG",
      rpm: "1200",
      rating: "4.4",
      warranty: "2 Years",
    },
    {
      name: "Samsung 7 KG",
      price: "₹20,490",
      capacity: "7 KG",
      rpm: "1000",
      rating: "4.3",
      warranty: "2 Years",
    },
  ];

  const selectedBundleItems = useMemo(() => {
    return frequentlyBought.filter(
      (_, index) => selectedBundle[index]
    );
  }, [selectedBundle]);

  const bundleTotal = useMemo(() => {
    return (
      product.price +
      selectedBundleItems.reduce((sum, item) => sum + item.price, 0)
    );
  }, [selectedBundleItems, product.price]);

  const handleDeliveryCheck = () => {
    if (pincode.length === 6) {
      setDeliveryChecked(true);
    }
  };

  const increaseQuantity = () => {
    if (quantity < 5) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    navigate("/cart");
  };

  const handleBuyNow = () => {
    navigate("/checkout");
  };

  const askAI = () => {
    if (!aiQuestion.trim()) return;

    setAiAnswer(
      `Based on this product, it is a good option if you are looking for a ${product.capacity} fully automatic top-load washing machine at a budget-friendly price. Its 780 RPM spin speed, multiple wash programs and automatic operation make it suitable for regular household use.`
    );
  };

  const shareProduct = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.fullName,
          text: "Check out this product on ShoppingKaro",
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Product link copied!");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">

      <Header />

      <main className="flex-1 w-full max-w-[1500px] mx-auto px-3 sm:px-5 lg:px-8 py-4 md:py-6">

        {/* BREADCRUMB */}
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 mb-5">
          <button onClick={() => navigate("/")} className="hover:text-orange-600">Home</button>
          <span>/</span>
          <button className="hover:text-orange-600">Appliances</button>
          <span>/</span>
          <button className="hover:text-orange-600">Washing Machines</button>
          <span>/</span>
          <span className="text-gray-700 font-medium">{product.brand}</span>
        </div>

        {/* MAIN PRODUCT SECTION */}
        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 md:p-6 lg:p-8">
          <div className="grid grid-cols-1 xl:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12">

            {/* IMAGE GALLERY */}
            <div>
              <div className="relative">
                <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-2">
                  <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">🔥 BESTSELLER</span>
                  <span className="bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">✓ TOP RATED</span>
                </div>
                <div className="h-[350px] sm:h-[450px] lg:h-[530px] bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-center p-5">
                  <img src={selectedImage} alt={product.fullName} className="w-full h-full object-contain" />
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto mt-4 pb-2">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(img)}
                    className={`w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl border-2 p-2 bg-gray-50 transition ${
                      selectedImage === img ? "border-orange-500" : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <img src={img} alt={`Product thumbnail ${index + 1}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>

              {/* Image action buttons */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <button
                  onClick={() => setWishlist(!wishlist)}
                  className={`border rounded-xl py-3 flex justify-center items-center gap-2 text-sm font-semibold ${
                    wishlist ? "border-red-300 text-red-600 bg-red-50" : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <Heart size={18} fill={wishlist ? "currentColor" : "none"} />
                  <span className="hidden sm:inline">Wishlist</span>
                </button>

                <button
                  onClick={() => setCompare(!compare)}
                  className={`border rounded-xl py-3 flex justify-center items-center gap-2 text-sm font-semibold ${
                    compare ? "border-blue-300 text-blue-600 bg-blue-50" : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <GitCompare size={18} />
                  <span className="hidden sm:inline">Compare</span>
                </button>

                <button
                  onClick={shareProduct}
                  className="border border-gray-200 hover:border-gray-400 rounded-xl py-3 flex justify-center items-center gap-2 text-sm font-semibold"
                >
                  <Share2 size={18} />
                  <span className="hidden sm:inline">Share</span>
                </button>
              </div>
            </div>

            {/* PRODUCT DETAILS */}
            <div className="flex flex-col">
              <button className="text-left text-blue-600 text-sm font-medium hover:underline w-fit mb-2">
                Visit the {product.brand} Store
              </button>

              <div className="flex flex-wrap gap-2 mb-3">
                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-md">Limited Deal</span>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-md">Verified Product</span>
              </div>

              <h1 className="text-2xl md:text-3xl lg:text-[34px] font-bold leading-tight">
                {product.fullName}
              </h1>

              {/* Rating */}
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <div className="flex items-center gap-1 bg-green-600 text-white px-2.5 py-1 rounded-md text-sm font-bold">
                  {product.rating}
                  <Star size={14} fill="currentColor" />
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline">{product.ratingsCount.toLocaleString()} ratings</button>
                <span className="text-gray-300">|</span>
                <button className="text-blue-600 text-sm font-medium hover:underline">{product.questionsCount}+ answered questions</button>
              </div>

              <hr className="my-5 border-gray-200" />

              {/* Price */}
              <div>
                <div className="flex items-end flex-wrap gap-3">
                  <span className="text-4xl md:text-5xl font-bold">₹{product.price.toLocaleString()}</span>
                  <span className="text-gray-400 line-through text-lg">₹{product.mrp.toLocaleString()}</span>
                  <span className="text-green-600 font-bold text-lg">{product.discount}% off</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">Inclusive of all taxes</p>
                <p className="text-sm text-green-600 font-semibold mt-1">You save ₹{(product.mrp - product.price).toLocaleString()}</p>
              </div>

              {/* Deal timer */}
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mt-5">
                <div className="flex items-center gap-2 text-orange-700 font-bold">
                  <Clock3 size={19} />
                  Limited Time Deal
                </div>
                <p className="text-sm text-gray-700 mt-1">Special price available for a limited time.</p>
              </div>

              {/* Offers */}
              <div className="mt-6">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <Tag size={19} /> Offers & Deals
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {offers.map((offer, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-4 hover:border-orange-300 transition">
                      <div className="flex gap-3">
                        <div className="text-orange-600 mt-0.5">{offer.icon}</div>
                        <div>
                          <p className="font-bold text-sm">{offer.title}</p>
                          <p className="text-xs text-gray-500 mt-1 leading-relaxed">{offer.description}</p>
                          <button className="text-blue-600 text-xs font-semibold mt-2">View details</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery */}
              <div className="mt-6 border-y border-gray-200 py-5">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={19} className="text-orange-600" />
                  <h3 className="font-bold">Delivery & Service</h3>
                </div>
                <div className="flex gap-2 max-w-md">
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="Enter delivery PIN code"
                    className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                  />
                  <button onClick={handleDeliveryCheck} className="border border-gray-300 hover:bg-gray-50 px-5 rounded-xl font-semibold">Check</button>
                </div>

                {deliveryChecked && (
                  <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-green-700 font-bold">
                      <CheckCircle size={18} /> Delivery available
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Free delivery available to PIN code {pincode}.</p>
                    <p className="text-sm text-gray-700 mt-2">Expected delivery:<b className="ml-1">Tomorrow</b></p>
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                  <div className="text-center"><Truck className="mx-auto text-blue-600" size={22} /><p className="text-xs font-medium mt-1">Free Delivery</p></div>
                  <div className="text-center"><RotateCcw className="mx-auto text-blue-600" size={22} /><p className="text-xs font-medium mt-1">7 Days Replacement</p></div>
                  <div className="text-center"><ShieldCheck className="mx-auto text-blue-600" size={22} /><p className="text-xs font-medium mt-1">1 Year Warranty</p></div>
                  <div className="text-center"><PackageCheck className="mx-auto text-blue-600" size={22} /><p className="text-xs font-medium mt-1">Secure Packaging</p></div>
                </div>
              </div>

              {/* Stock */}
              <div className="mt-5">
                <p className="text-green-600 font-bold flex items-center gap-2">
                  <CheckCircle size={18} /> In Stock
                </p>
                {product.stock <= 10 && (
                  <p className="text-orange-600 text-sm font-semibold mt-1">Only {product.stock} left in stock — order soon.</p>
                )}
              </div>

              {/* Quantity */}
              <div className="mt-5">
                <p className="font-semibold text-sm mb-2">Quantity</p>
                <div className="flex items-center border border-gray-300 rounded-xl w-fit overflow-hidden">
                  <button onClick={decreaseQuantity} className="p-3 hover:bg-gray-100"><Minus size={17} /></button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button onClick={increaseQuantity} className="p-3 hover:bg-gray-100"><Plus size={17} /></button>
                </div>
              </div>

              {/* Main actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                <button onClick={handleAddToCart} className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-xl flex justify-center items-center gap-2 transition">
                  <ShoppingCart size={20} /> Add to Cart
                </button>
                <button onClick={handleBuyNow} className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2 transition">
                  <Zap size={20} /> Buy Now
                </button>
              </div>

              {/* Payment security */}
              <div className="mt-5 flex flex-wrap gap-5 text-sm text-gray-600">
                <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-green-600" /> Secure Payments</div>
                <div className="flex items-center gap-2"><Banknote size={18} className="text-green-600" /> Cash on Delivery</div>
                <div className="flex items-center gap-2"><BadgeCheck size={18} className="text-green-600" /> Genuine Product</div>
              </div>
            </div>

          </div>
        </section>

        {/* SELLER INFORMATION */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 md:p-7 mt-7">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex gap-4">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center">
                <Store className="text-orange-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Sold by</p>
                <h3 className="font-bold text-lg text-blue-600">ShoppingKaro Verified Seller</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                  <span>⭐ 4.5 Seller Rating</span>
                  <span className="text-green-600">✓ 98% Positive Feedback</span>
                  <span>✓ GST Invoice</span>
                </div>
              </div>
            </div>
            <button className="border border-gray-300 hover:border-gray-500 rounded-xl px-6 py-3 font-semibold">Visit Seller Store</button>
          </div>
        </section>

        {/* PRODUCT INFORMATION TABS */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 md:p-7 mt-7">
          <div className="flex gap-5 md:gap-8 overflow-x-auto border-b border-gray-200">
            {[
              ["description", "Description"],
              ["highlights", "Highlights"],
              ["specs", "Specifications"],
              ["warranty", "Warranty & Support"],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`pb-4 whitespace-nowrap font-semibold ${
                  activeTab === id ? "text-orange-600 border-b-2 border-orange-500" : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === "description" && (
            <div className="pt-6 text-sm md:text-base text-gray-700 leading-7">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Product Description</h2>
              <p>Experience convenient everyday laundry with the Kelvinator 6.5 kg Fully Automatic Top Load Washing Machine. Designed for modern households, this machine combines automatic washing functions with practical features for daily use.</p>
              <h3 className="font-bold text-gray-900 mt-6 mb-3">Key Technologies</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Smart Fuzzy Logic helps optimize the washing process.</li>
                <li>Magic Lint Filter collects lint and loose threads.</li>
                <li>Child Lock helps prevent accidental setting changes.</li>
                <li>Stainless steel tub provides durability.</li>
              </ul>
            </div>
          )}

          {activeTab === "highlights" && (
            <div className="pt-6">
              <h2 className="text-xl font-bold mb-5">About this item</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {highlights.map((item, index) => (
                  <div key={index} className="flex gap-3 bg-gray-50 rounded-xl p-4">
                    <CheckCircle size={19} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="pt-6 space-y-7">
              {specifications.map((section, index) => (
                <div key={index}>
                  <h3 className="font-bold text-lg mb-3">{section.category}</h3>
                  <div className="border border-gray-200 rounded-xl overflow-hidden">
                    {section.items.map(([label, value], itemIndex) => (
                      <div key={itemIndex} className="grid grid-cols-1 sm:grid-cols-2 border-b last:border-b-0 border-gray-200">
                        <div className="bg-gray-50 px-4 py-3 text-sm font-medium text-gray-500">{label}</div>
                        <div className="px-4 py-3 text-sm font-semibold">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "warranty" && (
            <div className="pt-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="border rounded-xl p-5">
                  <ShieldCheck className="text-green-600" />
                  <h3 className="font-bold mt-3">Product Warranty</h3>
                  <p className="text-sm text-gray-600 mt-1">1 Year comprehensive warranty.</p>
                </div>
                <div className="border rounded-xl p-5">
                  <Award className="text-blue-600" />
                  <h3 className="font-bold mt-3">Motor Warranty</h3>
                  <p className="text-sm text-gray-600 mt-1">Additional motor warranty available.</p>
                </div>
                <div className="border rounded-xl p-5">
                  <PackageCheck className="text-orange-600" />
                  <h3 className="font-bold mt-3">Installation</h3>
                  <p className="text-sm text-gray-600 mt-1">Free installation and demo available.</p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* FREQUENTLY BOUGHT TOGETHER */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 md:p-7 mt-7">
          <h2 className="text-xl md:text-2xl font-bold">Frequently Bought Together</h2>
          <p className="text-sm text-gray-500 mt-1">Complete your purchase with these useful accessories.</p>

          <div className="grid lg:grid-cols-[1fr_280px] gap-8 mt-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4 border rounded-xl p-4">
                <input type="checkbox" checked readOnly className="w-5 h-5 accent-orange-500" />
                <div className="w-20 h-20 bg-gray-50 rounded-lg p-2"><img src={image} alt="Main product" className="w-full h-full object-contain" /></div>
                <div>
                  <p className="font-semibold">{product.fullName}</p>
                  <p className="font-bold mt-1">₹{product.price.toLocaleString()}</p>
                </div>
              </div>

              {frequentlyBought.map((item, index) => (
                <div key={index} className="flex items-center gap-4 border rounded-xl p-4">
                  <input
                    type="checkbox"
                    checked={selectedBundle[index]}
                    onChange={() => {
                      const copy = [...selectedBundle];
                      copy[index] = !copy[index];
                      setSelectedBundle(copy);
                    }}
                    className="w-5 h-5 accent-orange-500"
                  />
                  <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                  </div>
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="font-bold mt-1">₹{item.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border rounded-2xl p-5 h-fit">
              <p className="text-sm text-gray-500">Total for selected items</p>
              <p className="text-2xl font-bold mt-2">₹{bundleTotal.toLocaleString()}</p>
              <button onClick={handleAddToCart} className="w-full bg-yellow-400 hover:bg-yellow-500 rounded-xl py-3 font-bold mt-5">
                Add selected items to Cart
              </button>
            </div>
          </div>
        </section>

        {/* AI SHOPPING ASSISTANT */}
        <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-5 md:p-8 mt-7">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center"><Sparkles /></div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold">ShoppingKaro AI Assistant</h2>
              <p className="text-gray-300 text-sm mt-1">Ask anything about this product.</p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex flex-col md:flex-row gap-3">
              <input
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                placeholder='Example: "Is this good for a family of 4?"'
                className="flex-1 bg-white text-gray-900 rounded-xl px-4 py-3 outline-none"
              />
              <button onClick={askAI} className="bg-orange-500 hover:bg-orange-600 px-7 py-3 rounded-xl font-bold">Ask AI</button>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {["Is this worth the price?", "Who should buy this?", "Compare with LG", "Is it good for a small family?"].map((question, index) => (
                <button key={index} onClick={() => setAiQuestion(question)} className="bg-white/10 hover:bg-white/20 border border-white/10 px-3 py-2 rounded-lg text-xs">
                  {question}
                </button>
              ))}
            </div>

            {aiAnswer && (
              <div className="mt-5 bg-white/10 border border-white/10 rounded-xl p-5">
                <div className="flex items-center gap-2 font-bold"><Sparkles size={18} /> ShoppingKaro AI</div>
                <p className="text-gray-200 text-sm leading-6 mt-3">{aiAnswer}</p>
              </div>
            )}
          </div>
        </section>

        {/* COMPARE PRODUCTS */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 md:p-7 mt-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold">Compare with Similar Products</h2>
              <p className="text-sm text-gray-500 mt-1">Compare important specifications before buying.</p>
            </div>
            <GitCompare className="hidden sm:block text-gray-400" />
          </div>

          <div className="overflow-x-auto mt-6">
            <table className="w-full min-w-[750px] border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-4 border">Product</th>
                  {comparisonProducts.map((item, index) => (
                    <th key={index} className="text-left p-4 border">{item.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Price", "price"],
                  ["Capacity", "capacity"],
                  ["Spin Speed", "rpm"],
                  ["Rating", "rating"],
                  ["Warranty", "warranty"],
                ].map(([label, key]) => (
                  <tr key={key}>
                    <td className="p-4 border bg-gray-50 font-semibold text-gray-600">{label}</td>
                    {comparisonProducts.map((item, index) => (
                      <td key={index} className="p-4 border text-sm font-medium">
                        {key === "rating" ? (
                          <span className="flex items-center gap-1">
                            {item[key]}
                            <Star size={14} fill="currentColor" className="text-orange-500" />
                          </span>
                        ) : (
                          item[key]
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* PRICE HISTORY */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 md:p-7 mt-7">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center"><Tag className="text-green-600" size={20} /></div>
            <div>
              <h2 className="text-xl font-bold">Price History</h2>
              <p className="text-sm text-gray-500">Track how the product price has changed.</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-xl p-5"><p className="text-sm text-gray-500">Current Price</p><p className="text-2xl font-bold mt-1">₹15,490</p></div>
            <div className="bg-green-50 rounded-xl p-5"><p className="text-sm text-gray-500">Lowest Price</p><p className="text-2xl font-bold text-green-600 mt-1">₹14,999</p></div>
            <div className="bg-gray-50 rounded-xl p-5"><p className="text-sm text-gray-500">Maximum Price</p><p className="text-2xl font-bold mt-1">₹22,990</p></div>
          </div>
        </section>

        {/* CUSTOMER REVIEWS */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 md:p-7 mt-7">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/3">
              <h2 className="text-xl md:text-2xl font-bold">Customer Reviews</h2>
              <div className="flex items-center gap-3 mt-5">
                <span className="text-5xl font-bold">4.2</span>
                <div>
                  <div className="flex text-orange-500">
                    {[1, 2, 3, 4].map((i) => (<Star key={i} size={19} fill="currentColor" />))}
                    <Star size={19} className="text-gray-300" />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{product.ratingsCount.toLocaleString()} ratings</p>
                </div>
              </div>

              <div className="space-y-3 mt-7">
                {[["5", "65%"], ["4", "20%"], ["3", "8%"], ["2", "4%"], ["1", "3%"]].map(([rating, percentage]) => (
                  <div key={rating} className="flex items-center gap-3 text-sm">
                    <span className="w-6">{rating}★</span>
                    <div className="h-2 bg-gray-200 rounded-full flex-1 overflow-hidden">
                      <div className="h-full bg-orange-400 rounded-full" style={{ width: percentage }} />
                    </div>
                    <span className="w-10 text-gray-500">{percentage}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-2/3">
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-bold text-lg">Top Reviews</h3>
                <button className="text-blue-600 text-sm font-semibold">Write a review</button>
              </div>

              <div className="space-y-5">
                {reviews.slice(0, showAllReviews ? reviews.length : 2).map((review, index) => (
                  <div key={index} className="border-b border-gray-200 pb-5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">{review.name.charAt(0)}</div>
                      <span className="font-medium text-sm">{review.name}</span>
                      {review.verified && (
                        <span className="text-green-600 text-xs flex items-center gap-1"><BadgeCheck size={14} /> Verified Purchase</span>
                      )}
                    </div>
                    <div className="flex text-orange-500 mt-2">
                      {Array.from({ length: review.rating }).map((_, i) => (<Star key={i} size={15} fill="currentColor" />))}
                    </div>
                    <h4 className="font-bold mt-2">{review.title}</h4>
                    <p className="text-sm text-gray-600 leading-6 mt-1">{review.text}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 mt-3">
                      <span>{review.date}</span>
                      <button className="flex items-center gap-1 hover:text-gray-900"><ThumbsUp size={14} /> Helpful ({review.helpful})</button>
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={() => setShowAllReviews(!showAllReviews)} className="mt-5 text-blue-600 font-semibold text-sm flex items-center gap-1">
                {showAllReviews ? "Show fewer reviews" : "See all reviews"}
                {showAllReviews ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
          </div>
        </section>

        {/* QUESTIONS & ANSWERS */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 md:p-7 mt-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl md:text-2xl font-bold">Questions & Answers</h2>
              <p className="text-sm text-gray-500 mt-1">Have a question about this product?</p>
            </div>
            <HelpCircle className="text-gray-400 hidden sm:block" />
          </div>

          <button className="border border-gray-300 rounded-xl px-5 py-3 font-semibold text-sm mt-5 hover:bg-gray-50">Ask a question</button>

          <div className="mt-6 space-y-5">
            {questions.slice(0, showAllQuestions ? questions.length : 3).map((item, index) => (
              <div key={index} className="border-b border-gray-200 pb-5">
                <p className="font-semibold text-sm">Q: {item.question}</p>
                <p className="text-sm text-gray-600 mt-2 leading-6">A: {item.answer}</p>
                <button className="text-xs text-blue-600 mt-2 flex items-center gap-1"><ThumbsUp size={13} /> Helpful</button>
              </div>
            ))}
          </div>

          <button onClick={() => setShowAllQuestions(!showAllQuestions)} className="text-blue-600 font-semibold text-sm mt-5 flex items-center gap-1">
            {showAllQuestions ? "Show fewer questions" : "See all questions"}
            {showAllQuestions ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </section>

        {/* CUSTOMERS ALSO VIEWED */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold">Customers Also Viewed</h2>
              <p className="text-sm text-gray-500 mt-1">Products customers frequently explore with this item.</p>
            </div>
          </div>
          <div className="flex gap-5 overflow-x-auto pb-5 [&::-webkit-scrollbar]:hidden">
            {similarProducts.map((productItem, index) => (
              <div key={index} className="flex-shrink-0 w-[400px]">
                <ShoppingCard productName={productItem.name} price={productItem.price} />
              </div>
            ))}
          </div>
        </section>

        {/* SIMILAR PRODUCTS */}
        <section className="mt-5">
          <h2 className="text-xl md:text-2xl font-bold mb-4">Similar Products</h2>
          <div className="flex gap-5 overflow-x-auto pb-5 [&::-webkit-scrollbar]:hidden">
            {similarProducts.slice().reverse().map((productItem, index) => (
              <div key={index} className="flex-shrink-0 w-[400px]">
                <ShoppingCard productName={productItem.name} price={productItem.price} />
              </div>
            ))}
          </div>
        </section>

        {/* RECENTLY VIEWED */}
        <section className="mt-5 mb-10">
          <h2 className="text-xl md:text-2xl font-bold mb-4">Recently Viewed</h2>
          <div className="flex gap-5 overflow-x-auto pb-5 [&::-webkit-scrollbar]:hidden">
            <div className="flex-shrink-0 w-[400px]">
              <ShoppingCard productName={product.fullName} price={`₹${product.price.toLocaleString()}`} />
            </div>
            {similarProducts.slice(0, 3).map((item, index) => (
              <div key={index} className="flex-shrink-0 w-[400px]">
                <ShoppingCard productName={item.name} price={item.price} />
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* MOBILE STICKY BUY BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-2xl p-3 md:hidden">
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500 truncate">{product.brand}</p>
            <p className="font-bold text-lg">₹{product.price.toLocaleString()}</p>
          </div>
          <button onClick={handleAddToCart} className="bg-yellow-400 px-4 py-3 rounded-xl font-bold text-sm">Cart</button>
          <button onClick={handleBuyNow} className="bg-orange-600 text-white px-4 py-3 rounded-xl font-bold text-sm">Buy Now</button>
        </div>
      </div>

      <Footer />
    </div>
  );
};