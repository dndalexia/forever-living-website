"use client";

import { useState } from "react";

export default function Home() {
  const whatsappNumber = "254142444130";

  const products = [
    {
      name: "Forever Aloe Vera Gel",
      price: "KSh 4,145",
      image: "/images/aloe-vera-gel.jpg.png",
      description: "Aloe Vera Gel is a natural product that supports digestive health and overall wellness.",
      available: true,
    },
    {
      name: "Forever Arctic Sea",
      price: "KSh 4,829",
      image: "/images/Forever-arctic-sea.jpg",
      description: "Arctic Sea is a natural supplement that supports immune system function and overall health.",
      available: true,
    },
    {
      name: "Aloe Vera Gelly",
      price: "KSh 2,374",
      image: "/images/aloe-vera-gelly.jpg",
      description: "Aloe Vera Gelly is a soothing gel that helps to moisturize and protect the skin.",
      available: true,
    },
    {
      name: "Aloe Propolis Creme",
      price: "KSh 3,100",
      image: "/images/aloe-propolis-creme.jpg",
      description: "Aloe Propolis Creme is a natural cream that helps to soothe and protect the skin.",
      available: true,
    },
    {
      name: "Forever Multi-Maca",
      price: "KSh 4,308",
      image: "/images/Forever-multi-maca.jpg",
      description: "Forever Multi-Maca is a natural supplement that supports energy levels and overall health.",
      available: true,
    },
    // {
      // name: "Forever Bee Honey",
      // price: "KSh 2,600",
      // image: "/images/Forever-bee-honey.jpg",
      // available: true,
    // },
    {
      name: "Aloe Berry Nectar",
      price: "KSh 4,145",
      image: "/images/aloe-berry-nectar.jpg",
      description: "Aloe Berry Nectar is a delicious and nutritious drink that supports immune system function and overall health.",
      available: true,
    },
    {
      name: "Forever Aloe Lips",
      price: "KSh 564",
      image: "/images/aloe-lips.jpg",
      description: "Forever Aloe Lips is a natural lip care product that helps to moisturize and protect the lips.",
      available: true,
    },
    {
      name: "Forever Bee Pollen",
      price: "KSh 2,415",
      image: "/images/Forever-bee-pollen.jpg",
      description: "Forever Bee Pollen is a natural supplement that supports energy levels and overall health.",
      available: true,
    },
    {
      name: "Forever Bright Toothgel",
      price: "KSh 1,372",
      image: "/images/Forever-bright-toothgel.jpg",
      description: "Forever Bright Toothgel is a natural tooth care product that helps to whiten and protect the teeth.",
      available: true,
    },
    {
      name: "Forever Absorbent-C",
      price: "KSh 2,778",
      image: "/images/Forever-absorbent-C.jpg",
      description: "Forever Absorbent-C is a natural supplement that supports immune system function and overall health.",
      available: true,
    },
    {
      name: "Forever ARGI+",
      price: "KSh 12,195",
      image: "/images/Forever-ARGI+.jpg",
      description: "Forever ARGI+ is a natural supplement that supports cardiovascular health and overall wellness.",
      available: true,
    },
    {
      name: "Forever Infinite Anti-Aging Skin Care Kit",
      price: "KSh 27,284",
      image: "/images/Forever Infinite Anti-Aging Skin Care Kit.jpg",
      description: "Forever Infinite Anti-Aging Skin Care Kit is a complete skin care system that helps to reduce the appearance of fine lines and wrinkles.",
      available: true,
    },
    {
      name: "Forever Active Pro B",
      price: "KSh 5,917",
      image: "/images/Forever-active-pro-b.jpg",
      description: "Forever Active Pro B is a natural supplement that supports digestive health and overall wellness.",
      available: true,
    },
    {
      name: "Forever Marine Collagen",
      price: "KSh 15,500",
      image: "/images/Forever-Marine-Collagen.jpg",
      description: "Forever Marine Collagen is a natural supplement that supports skin health and overall wellness.",
      available: true,
    },
    {
      name: "Aloe Liquid Soap",
      price: "KSh 3,016",
      image: "/images/Aloe-liquid-soap.jpg",
      description: "Aloe Liquid Soap is a natural soap that helps to cleanse and moisturize the skin.",
      available: true,
    },
    {
      name: "C9 Pack",
      price: "KSh 19,401",
      image: "/images/Forever-C9.jpg",
      description: "C9 Pack is a natural supplement that supports immune system function and overall health.",
      available: true,
    },
    {
      name: "Forever Aloe Ever Shield Deodorant",
      price: "KSh 1,283",
      image: "/images/Forever-aloe-ever-shield.jpg",
      description: "Forever Aloe Ever Shield Deodorant is a natural deodorant that helps to keep you feeling fresh and confident.",
      available: true,
    },
    {
      name: "Forever Fields of Greens",
      price: "KSh 2,092",
      image: "/images/Forever-fields-of-green.jpg",
      description: "Forever Fields of Greens is a natural supplement that supports digestive health and overall wellness.",
      available: true,
    },
    {
      name: "Aloe Avocado Face & Body Soap",
      price: "KSh 1,087",
      image: "/images/Aloe-avocado.jpg",
      description: "Aloe Avocado Face & Body Soap is a natural soap that helps to cleanse and moisturize the skin.",
      available: true,
    },
    {
      name: "FIT15 Pack",
      price: "KSh 23,826",
      image: "/images/F15.jpg",
      description: "FIT15 Pack is a natural supplement that supports immune system function and overall health.",
      available: true,
    },
    {
      name: "Aloe Moisturizing Lotion",
      price: "KSh 2,374",
      image: "/images/Aloe-moisturizing-lotion.jpg",
      description: "Aloe Moisturizing Lotion is a natural lotion that helps to moisturize and protect the skin.",
      available: true,
    },

    {
      name: "Vital5 Pack",
      price: "KSh 40,722",
      image: "/images/Vital5.jpg",
      description: "Vital5 Pack is a natural supplement that supports immune system function and overall health.",
      available: true,
    },

    {
      name: "Forever Freedom",
      price: "KSh 6,054",
      image: "/images/Forever Freedom.jpg",
      description: "Forever Freedom is a natural supplement that supports immune system function and overall health.",
      available: true,
    },

    {
      name: "Forever Royal Jelly",
      price: "KSh 5,232",
      image: "/images/Royal jelly.jpg",
      description: "Forever Royal Jelly is a natural supplement that supports immune system function and overall health.",
      available: true,
    },

    {
      name: "Forever Nature Min",
      price: "KSh 2,899",
      image: "/images/Nature Min.jpg",
      description: "Forever Nature Min is a natural supplement that supports immune system function and overall health.",
      available: true,
    },

    {
      name: "Forever Garlic Thyme",
      price: "KSh 2,817",
      image: "/images/Garlic Thyme.jpg",
      description: "Forever Garlic Thyme is a natural supplement that supports immune system function and overall health.",
      available: true,
    },

    {
      name: "Forever Garcinia Plus",
      price: "KSh 4,911",
      image: "/images/Garcinia Plus.jpg",
      description: "Forever Garcinia Plus is a natural supplement that supports weight management and overall health.",
      available: true,
    },

    {
      name: "Forever Lycium Plus",
      price: "KSh 4,911",
      image: "/images/Lycium Plus.jpg",
      description: "Forever Lycium Plus is a natural supplement that supports eye health and overall wellness.",
      available: true,
    },

    {
      name: "Forever B12 Plus",
      price: "KSh 2,494",
      image: "/images/B12 Plus.jpg",
      description: "Forever B12 Plus is a natural supplement that supports energy levels and overall health.",
      available: true,
    },

    {
      name: "Forever Calcium",
      price: "KSh 3,945",
      image: "/images/Calcium.jpg",
      description: "Forever Calcium is a natural supplement that supports bone health and overall wellness.",
      available: true,
    },

    {
      name: "Forever Lean",
      price: "KSh 6,723",
      image: "/images/Lean.jpg",
      description: "Forever Lean is a natural supplement that supports weight management and overall health.",
      available: true,
    },

    // {
    //   name: "New Forever Kids",
    //   price: "KSh 2,415",
    //   image: "/images/Forever Kids.jpg",
    //   description: "New Forever Kids is a natural supplement that supports immune system function and overall health for children.",
    //   available: true,
    // },

    {
      name: "Forever Immublend",
      price: "KSh 3,743",
      image: "/images/Immublend.jpg",
      description: "Forever Immublend is a natural supplement that supports immune system function and overall health.",
      available: true,
    },

    {
      name: "Vitolize For Men",
      price: "KSh 4,829",
      image: "/images/Men.jpg",
      description: "Vitolize For Men is a natural supplement that supports male health and overall wellness.",
      available: true,
    },

    {
      name: "Forever Therm",
      price: "KSh 4,589",
      image: "/images/Therm.jpg",
      description: "Forever Therm is a natural supplement that supports metabolism and overall health.",
      available: true,
    },

    {
      name: "Forever Lite Ultra Vanilla",
      price: "KSh 4,911",
      image: "/images/Vanilla.jpg",
      description: "Forever Lite Ultra Vanilla is a natural supplement that supports weight management and overall health.",
      available: true,
    },

    {
      name: "Forever Move",
      price: "KSh 10,045",
      image: "/images/Move.jpg",
      description: "Forever Move is a natural supplement that supports joint health and overall wellness.",
      available: true,
    },

    {
      name: "Forever Immune Gummy",
      price: "KSh 5,960",
      image: "/images/Gummy.jpg",
      description: "Forever Immune Gummy is a natural supplement that supports immune system function and overall health.",
      available: true,
    },

    {
      name: "Forever Ivision",
      price: "KSh 5,635",
      image: "/images/Ivision.jpg",
      description: "Forever Ivision is a natural supplement that supports eye health and overall wellness.",
      available: true,
    },

    {
      name: "Forever Absorbent-D",
      price: "KSh 2,297",
      image: "/images/Absorbent D.jpg",
      description: "Forever Absorbent-D is a natural supplement that supports bone health and overall wellness.",
      available: true,
    },

    {
      name: "Forever Aloe Heat Lotion",
      price: "KSh 2,374",
      image: "/images/Heat Lotion.jpg",
      description: "Forever Aloe Heat Lotion is a natural product that provides relief from muscle tension and soreness.",
      available: true,
    },

    {
      name: "Forever Aloe Scrub",
      price: "KSh 2,577",
      image: "/images/Scrub.jpg",
      description: "Forever Aloe Scrub is a natural exfoliating product that helps to remove dead skin cells and promote healthy skin.",
      available: true,
    },

    {
      name: "Infinite Hydrating Cleanser",
      price: "KSh 4,747",
      image: "/images/Cleanser.jpg",
      description: "Infinite Hydrating Cleanser is a natural product that helps to cleanse and hydrate the skin.",
      available: true,
    },

     {
      name: "Infinite Firming Serum",
      price: "KSh 7,565",
      image: "/images/Serum.jpg",
      description: "Infinite Firming Serum is a natural product that helps to firm and tighten the skin.",
      available: true,
    },

     {
      name: "Infinite Firming Complex",
      price: "KSh 7,548",
      image: "/images/Complex.jpg",
      description: "Infinite Firming Complex is a natural product that helps to firm and tighten the skin.",
      available: true,
    },

    {
      name: "Infinite Restoring Cream",
      price: "KSh 8,446",
      image: "/images/Restoring.jpg",
      description: "Infinite Restoring Cream is a natural product that helps to restore and rejuvenate the skin.",
      available: true,
    },

    ];

  // =========================
  // CART
  // =========================

  const [cart, setCart] = useState<
    { product: (typeof products)[0]; quantity: number }[]
  >([]);

  const [cartOpen, setCartOpen] = useState(false);

  // =========================
  // SEARCH
  // =========================

  const [searchTerm, setSearchTerm] = useState("");
  

  // =========================
  // PRICE
  // =========================

  const getPrice = (price: string) => {
    return Number(price.replace(/[^\d]/g, ""));
  };

  const formatPrice = (amount: number) => {
    return `KSh ${amount.toLocaleString()}`;
  };

  // =========================
  // SEARCH BUTTON
  // =========================

  const performSearch = () => {
    const shopSection = document.getElementById("shop");

    if (shopSection) {
      shopSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // =========================
  // SEARCH ENTER KEY
  // =========================

  const handleSearchKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      performSearch();
    }
  };

  // =========================
  // ADD TO CART
  // =========================

  const addToCart = (product: (typeof products)[0]) => {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.product.name === product.name
      );

      if (existing) {
        return currentCart.map((item) =>
          item.product.name === product.name
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          product,
          quantity: 1,
        },
      ];
    });

    setCartOpen(true);
  };

  // =========================
  // INCREASE QUANTITY
  // =========================

  const increaseQuantity = (productName: string) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.name === productName
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // =========================
  // DECREASE QUANTITY
  // =========================

  const decreaseQuantity = (productName: string) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.product.name === productName
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // =========================
  // REMOVE FROM CART
  // =========================

  const removeFromCart = (productName: string) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.product.name !== productName
      )
    );
  };

  // =========================
  // CART COUNT
  // =========================

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // =========================
  // CART TOTAL
  // =========================

  const cartTotal = cart.reduce(
    (total, item) =>
      total + getPrice(item.product.price) * item.quantity,
    0
  );

  // =========================
  // WHATSAPP ORDER
  // =========================

  const orderViaWhatsApp = () => {
    if (cart.length === 0) {
      alert("Your cart is empty. Please add a product first.");
      return;
    }

    let message =
      `Hello! I would like to place an order:\n\n`;

    cart.forEach((item, index) => {
      const itemTotal =
        getPrice(item.product.price) * item.quantity;

      message += `${index + 1}. ${item.product.name}\n`;
      message += `   Quantity: ${item.quantity}\n`;
      message += `   Price: ${item.product.price} each\n`;
      message += `   Subtotal: ${formatPrice(itemTotal)}\n\n`;
    });

    message += `--------------------------\n`;
    message += `TOTAL: ${formatPrice(cartTotal)}\n`;
    message += `--------------------------\n\n`;
    message +=
      `Please confirm availability and delivery details. Thank you!`;

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        message
      )}`;

    window.open(whatsappUrl, "_blank");
  };

  // =========================
  // JOIN BUSINESS WHATSAPP
  // =========================

  const joinBusiness = () => {
    const message =
      `Hello! I am interested in joining the Forever Living business. ` +
      `I would like to receive more information about how I can get started.`;

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        message
      )}`;

    window.open(whatsappUrl, "_blank");
  };

  // =========================
  // FILTER PRODUCTS
  // =========================

  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* =========================
          NAVIGATION
      ========================== */}

      <header className="sticky top-0 z-40 bg-yellow-400 shadow-sm">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">

          {/* LOGO */}

          <a
            href="#"
            className="flex items-center gap-3"
          >

            <div className="flex h-12 w-16 items-center justify-center">

              <img
                src="/images/logo.jpg"
                alt="Forever Living logo"
                className="max-h-20 max-w-28 object-contain"
              />

            </div>

            <div>

              <div className="text-xl font-black leading-none tracking-widest">
                FOREVER
              </div>

              <div className="text-xl font-black leading-none tracking-widest">
                LIVING
              </div>

              <div className="mt-1 text-[8px] font-semibold tracking-widest">
                Health • Wealth • Freedom
              </div>

            </div>

          </a>

          {/* NAVIGATION */}

          <nav className="hidden items-center gap-7 text-sm font-bold lg:flex">

            <a
              href="#"
              className="rounded-full bg-black px-6 py-3 text-white"
            >
              Home
            </a>

            <a
              href="#shop"
              className="transition hover:text-white"
            >
              Shop
            </a>

            <a
              href="#join"
              className="transition hover:text-white"
            >
              Join the Business
            </a>

          </nav>

          {/* SEARCH + CART */}

          <div className="flex items-center gap-3">

            {/* DESKTOP SEARCH */}

            <div className="hidden items-center rounded-full bg-white px-4 py-2.5 shadow-sm md:flex">

              <input
                type="text"
                placeholder="Search for products..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                onKeyDown={handleSearchKeyDown}
                className="w-52 bg-transparent text-sm outline-none"
              />

              <button
                type="button"
                onClick={performSearch}
                className="ml-2 flex items-center justify-center text-lg transition hover:scale-110"
                aria-label="Search products"
              >
                🔍
              </button>

            </div>

            {/* CART */}

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full bg-black text-xl text-white transition hover:bg-gray-800"
              aria-label="Shopping cart"
            >

              🛒

              {cartCount > 0 && (

                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-black text-black">
                  {cartCount}
                </span>

              )}

            </button>

          </div>

        </div>

        {/* MOBILE SEARCH */}

        <div className="px-5 pb-3 md:hidden">

          <div className="flex items-center rounded-full bg-white px-4 py-2.5">

            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              onKeyDown={handleSearchKeyDown}
              className="w-full bg-transparent text-sm outline-none"
            />

            <button
              type="button"
              onClick={performSearch}
              className="ml-2 text-lg transition hover:scale-110"
              aria-label="Search products"
            >
              🔍
            </button>

          </div>

        </div>

      </header>

      {/* =========================
          HERO
      ========================== */}

      <section className="relative overflow-hidden bg-black text-white">

        <div className="absolute inset-0">

          <img
            src="/images/hhhero.jpg"
            alt="Forever Living products"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />

        </div>

        <div className="relative mx-auto flex min-h-[500px] max-w-7xl items-center px-6 py-16">

          {/* LEFT ARROW */}

          {/* <button
            className="absolute left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-2xl hover:bg-yellow-400 hover:text-black"
            aria-label="Previous slide"
          >
            
          </button> */}

          {/* HERO CONTENT */}

          <div className="max-w-2xl">

            <p className="mb-5 text-sm font-bold tracking-[0.3em] text-white">
              FOREVER LIVING PRODUCTS
            </p>

            <h1 className="text-5xl font-black leading-[1.05] md:text-7xl">

              Better Health.

              <br />

              <span className="text-yellow-400">
                A Brighter Future.
              </span>

            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-200">
              Premium quality products for your health,
              beauty and wellness and an opportunity
              to build your own business.
            </p>

            <a
              href="#shop"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-yellow-400 px-8 py-4 font-bold text-black transition hover:bg-yellow-300"
            >
              Shop Now

              <span className="text-xl">
                →
              </span>

            </a>

          </div>

          {/* RIGHT ARROW */}

          {/* <button
            className="absolute right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-2xl hover:bg-yellow-400 hover:text-black"
            aria-label="Next slide"
          >
            
          </button> */}

          {/* SLIDER DOTS

          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">

            <button className="h-2.5 w-2.5 rounded-full bg-yellow-400" />

            <button className="h-2.5 w-2.5 rounded-full bg-white/60" />

            <button className="h-2.5 w-2.5 rounded-full bg-white/60" />

            <button className="h-2.5 w-2.5 rounded-full bg-white/60" />

          </div> */}

        </div>

      </section>

      {/* =========================
          PRODUCTS
      ========================== */}

      <section
        id="shop"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-14"
      >

        <div className="mb-8 flex items-center justify-between">

          <div>

            <h2 className="text-3xl font-black">
              {searchTerm
                ? `Search Results for "${searchTerm}"`
                : "Featured Products"}
            </h2>

            <div className="mt-2 h-1 w-16 bg-yellow-400" />

          </div>

          <span className="font-semibold">
            {filteredProducts.length} Products
          </span>

        </div>

        {/* PRODUCT GRID */}

        {filteredProducts.length > 0 ? (

          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">

            {filteredProducts.map((product) => (

              <div
                key={product.name}
                className="relative overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* OUT OF STOCK */}

                {!product.available && (

                  <div className="absolute right-2 top-2 z-10 rounded bg-gray-500 px-2 py-1 text-xs font-bold text-white">
                    OUT OF STOCK
                  </div>

                )}

                {/* PRODUCT IMAGE */}

                <div className="flex h-48 items-center justify-center bg-gray-50 p-5">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-auto object-contain"
                  />

                </div>

                {/* PRODUCT DETAILS */}

                <div className="p-4">

                  <h3 className="min-h-[48px] font-bold">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-lg font-black">
                    {product.price}
                  </p>

                  {product.available ? (

                    <button
                      onClick={() =>
                        addToCart(product)
                      }
                      className="mt-4 w-full rounded-lg bg-yellow-400 py-3 text-sm font-bold transition hover:bg-yellow-300"
                    >
                      Add to Cart
                    </button>

                  ) : (

                    <button
                      disabled
                      className="mt-4 w-full cursor-not-allowed rounded-lg bg-gray-200 py-3 text-sm font-bold text-gray-500"
                    >
                      Out of Stock
                    </button>

                  )}

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="py-20 text-center">

            <div className="text-5xl">
              🔍
            </div>

            <h3 className="mt-4 text-xl font-bold">
              No products found
            </h3>

            <p className="mt-2 text-gray-500">
              We couldn't find a product matching "{searchTerm}".
            </p>

            <button
              onClick={() => setSearchTerm("")}
              className="mt-6 rounded-full bg-yellow-400 px-6 py-3 font-bold text-black hover:bg-yellow-300"
            >
              Show All Products
            </button>

          </div>

        )}

      </section>

      {/* =========================
          JOIN BUSINESS
      ========================== */}

      <section
        id="join"
        className="mx-auto max-w-7xl px-6 pb-10"
      >

        <div className="overflow-hidden rounded-2xl bg-black text-white">

          <div className="grid items-center md:grid-cols-2">

            {/* OWNER PHOTO */}

            <div className="relative min-h-[300px] overflow-hidden bg-yellow-400">

              <img
                src="/images/ownerr.jpg"
                alt="Forever Living business owner"
                className="h-full min-h-[300px] w-full object-cover"
              />

            </div>

            {/* BUSINESS INFORMATION */}

            <div className="p-10">

              <p className="font-bold tracking-widest text-yellow-400">
                JOIN THE BUSINESS
              </p>

              <h2 className="mt-2 text-4xl font-black">
                Be Your Own Boss
              </h2>

              <p className="mt-4 text-gray-300">
                Join Forever Living and be part of a global
                family. Get access to training, support and
                an opportunity to build your own business.
              </p>

              <button
                onClick={joinBusiness}
                className="mt-6 rounded-full bg-yellow-400 px-7 py-3 font-bold text-black hover:bg-yellow-300"
              >
                Fill in Your Details →
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          FOOTER / CONTACT
      ========================== */}

      <footer
        id="contact"
        className="bg-black text-white"
      >

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-8 md:flex-row">

          <div>

            <div className="font-black tracking-widest">
              FOREVER LIVING
            </div>

            <p className="text-xs text-gray-400">
              Health • Wealth • Freedom
            </p>

          </div>

          <div className="flex gap-6 text-sm text-gray-300">

            <a
              href="#shop"
              className="hover:text-yellow-400"
            >
              Shop
            </a>

            <a
              href="#join"
              className="hover:text-yellow-400"
            >
              Join the Business
            </a>

          </div>

          <div className="text-center text-xs text-gray-500 md:text-right">

            <p>
              © 2026 Forever Living Products.
            </p>

            <p className="mt-1">
              Jackie Wanjiku
            </p>

            <p className="mt-1">
              +254 142 444 130
            </p>

          </div>

        </div>

      </footer>

      {/* =========================
          CART SIDEBAR
      ========================== */}

      {cartOpen && (

        <div className="fixed inset-0 z-50">

          {/* DARK OVERLAY */}

          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setCartOpen(false)}
          />

          {/* CART PANEL */}

          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl">

            {/* CART HEADER */}

            <div className="flex items-center justify-between border-b bg-yellow-400 px-6 py-5">

              <div>

                <h2 className="text-xl font-black">
                  Your Cart
                </h2>

                <p className="text-sm">
                  {cartCount} item
                  {cartCount !== 1 ? "s" : ""}
                </p>

              </div>

              <button
                onClick={() => setCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-lg text-white"
              >
                ✕
              </button>

            </div>

            {/* CART CONTENT */}

            <div className="flex h-[calc(100%-80px)] flex-col">

              {cart.length === 0 ? (

                /* EMPTY CART */

                <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">

                  <div className="text-6xl">
                    🛒
                  </div>

                  <h3 className="mt-5 text-xl font-black">
                    Your cart is empty
                  </h3>

                  <p className="mt-2 text-gray-500">
                    Add some products to get started.
                  </p>

                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-6 rounded-full bg-yellow-400 px-6 py-3 font-bold"
                  >
                    Continue Shopping
                  </button>

                </div>

              ) : (

                <>

                  {/* CART ITEMS */}

                  <div className="flex-1 overflow-y-auto p-5">

                    {cart.map((item) => (

                      <div
                        key={item.product.name}
                        className="mb-4 rounded-xl border p-3"
                      >

                        <div className="flex gap-3">

                          {/* PRODUCT IMAGE */}

                          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-lg bg-gray-50 p-2">

                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="h-full w-full object-contain"
                            />

                          </div>

                          {/* PRODUCT INFORMATION */}

                          <div className="flex-1">

                            <h3 className="font-bold">
                              {item.product.name}
                            </h3>

                            <p className="mt-1 text-sm font-semibold">
                              {item.product.price}
                            </p>

                            {/* QUANTITY */}

                            <div className="mt-3 flex items-center justify-between">

                              <div className="flex items-center rounded-lg border">

                                <button
                                  onClick={() =>
                                    decreaseQuantity(
                                      item.product.name
                                    )
                                  }
                                  className="px-3 py-1 font-bold hover:bg-gray-100"
                                >
                                  −
                                </button>

                                <span className="px-3 font-bold">
                                  {item.quantity}
                                </span>

                                <button
                                  onClick={() =>
                                    increaseQuantity(
                                      item.product.name
                                    )
                                  }
                                  className="px-3 py-1 font-bold hover:bg-gray-100"
                                >
                                  +
                                </button>

                              </div>

                              {/* REMOVE */}

                              <button
                                onClick={() =>
                                  removeFromCart(
                                    item.product.name
                                  )
                                }
                                className="text-xs font-semibold text-red-500 hover:text-red-700"
                              >
                                Remove
                              </button>

                            </div>

                          </div>

                        </div>

                      </div>

                    ))}

                  </div>

                  {/* CART TOTAL */}

                  <div className="border-t bg-gray-50 p-5">

                    <div className="mb-4 flex items-center justify-between">

                      <span className="text-lg font-semibold">
                        Total
                      </span>

                      <span className="text-2xl font-black">
                        {formatPrice(cartTotal)}
                      </span>

                    </div>

                    {/* WHATSAPP BUTTON */}

                    <button
                      onClick={orderViaWhatsApp}
                      className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-500 py-4 font-black text-white transition hover:bg-green-600"
                    >
                      Order via WhatsApp
                    </button>

                    <p className="mt-3 text-center text-xs text-gray-500">
                      Your order details will be sent to the
                      business owner on WhatsApp.
                    </p>

                  </div>

                </>

              )}

            </div>

          </div>

        </div>

      )}

    </main>
  );
}