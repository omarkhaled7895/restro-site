import React, { useState } from "react";
import { Link } from "react-router-dom";
import image18 from "../assets/image4.png";
import image19 from "../assets/image5.png";
import image20 from "../assets/image6.png";
import image21 from "../assets/image7.png";
import image22 from "../assets/image8.png";
import image23 from "../assets/image9.png";
import image26 from "../assets/avocado-1.png";
import image27 from "../assets/avocado-open.png";
import image28 from "../assets/avocado-open-2.png";
import image29 from "../assets/avocado-open-3.png";
import image30 from "../assets/avocado-open-toast.png";
import image31 from "../assets/avocado-open-toast-2.png";
import image32 from "../assets/avocado-open-toast-3.png";
import image33 from "../assets/avocado-open-toast-4.png";
import image34 from "../assets/avocado-open-toast-6.png";
import image35 from "../assets/avocado-open-toast-5.png";
import image36 from "../assets/avocado-open-toast-12.png";
import image37 from "../assets/avocado-open-toast-7.png";
import image38 from "../assets/avocado-open-toast-11.png";
import image39 from "../assets/avocado-open-toast-8.png";
import image40 from "../assets/avocado-open-toast-9.png";
import image41 from "../assets/avocado-open-toast-10.png";
import image42 from "../assets/Frame45.png";
import image43 from "../assets/Frame46.png";
import image44 from "../assets/Frame47.png";

function Menu() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => setCart([...cart, item]);
  const [tab, setTab] = useState("Breakfast");

  return (
    <>
      <section className="bg-[#F5ECE4] px-8 py-16 text-[#111] md:px-[72px] md:py-[100px]">
        <div className="pb-12 pt-6 text-center">
          <p className="font-heading text-4xl font-semibold leading-[1.1] md:text-[48px]">
            Menus
          </p>
          <p className="mx-auto mt-3 max-w-md text-center text-sm text-black/70">
            Explore our menu filled with freshly prepared dishes, crafted to
            deliver rich flavors and a memorable dining experience.
          </p>
          <p className="mt-3 text-sm">
            Home / <span className="font-semibold pt-20">Menu</span>
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 mb-10 sm:grid-cols-2 md:grid-cols-3">
          <div className="w-full">
            <div className="relative group">
              <img
                src={image18}
                alt="Dish"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-green-900/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => addToCart({ name: "Sassy Greens", price: 30 })}
                  className="text-white underline font-bold"
                >
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-start justify-between ">
              <div>
                <Link to="/menu/1">
                  <h4 className="font-heading text-xl font-semibold">
                    Sassy Greens
                  </h4>
                </Link>
                <p className="mt-1 text-xs text-black/60">
                  Ham, Gruyere, pickled sweet onions.
                </p>
              </div>
              <div className="text-lg font-semibold">$30.00</div>
            </div>
            <hr className="my-3 border-black/10" />
            <div>
              <p className="text-orange-500 flex gap-3 text-xs">
                ★★★★★{" "}
                <span className="text-black">4.8 Stars, (40 reviews)</span>
              </p>
            </div>
          </div>
          <div className="w-full">
            <div className="relative group">
              <img
                src={image19}
                alt="Dish"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-green-900/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => addToCart({ name: "Shumai", price: 35 })}
                  className="text-white underline font-bold"
                >
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-start justify-between ">
              <div>
                <Link to="/menu/1">
                  <h4 className="font-heading text-xl font-semibold">Shumai</h4>
                </Link>
                <p className="mt-1 text-xs text-black/60">
                  Stir-fried wide rice noodles with beef.
                </p>
              </div>
              <div className="text-lg font-semibold">$30.00</div>
            </div>
            <hr className="my-3 border-black/10" />
            <div>
              <p className="text-orange-500 flex gap-3 text-xs">
                ★★★★★{" "}
                <span className="text-black">4.8 Stars, (40 reviews)</span>
              </p>
            </div>
          </div>
          <div className="w-full">
            <div className="relative group">
              <img
                src={image20}
                alt="Dish"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-green-900/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() =>
                    addToCart({ name: "Soup Dumplingsi", price: 20 })
                  }
                  className="text-white underline font-bold"
                >
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-start justify-between ">
              <div>
                <Link to="/menu/1">
                  <h4 className="font-heading text-xl font-semibold">
                    Soup Dumplings
                  </h4>
                </Link>
                <p>Flaky, crispy pancakes with green onions.</p>
              </div>
              <div className="text-lg font-semibold">$20.00</div>
            </div>
            <hr className="my-3 border-black/10" />
            <div>
              <p className="text-orange-500 flex gap-3 text-xs">
                ★★★★★{" "}
                <span className="text-black">4.8 Stars, (40 reviews)</span>
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 mb-10 sm:grid-cols-2 md:grid-cols-3">
          <div className="w-full">
            <div className="relative group">
              <img
                src={image21}
                alt="Dish"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-green-900/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => addToCart({ name: "Mapo Burger", price: 45 })}
                  className="text-white underline font-bold"
                >
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-start justify-between ">
              <div>
                <Link to="/menu/1">
                  <h4 className="font-heading text-xl font-semibold">
                    Mapo Burger
                  </h4>
                </Link>
                <p className="mt-1 text-xs text-black/60">
                  Spicy stir-fried chicken with peanuts.
                </p>
              </div>
              <div className="text-lg font-semibold">$45.00</div>
            </div>
            <hr className="my-3 border-black/10" />
            <div>
              <p className="text-orange-500 flex gap-3 text-xs">
                ★★★★★{" "}
                <span className="text-black">4.8 Stars, (40 reviews)</span>
              </p>
            </div>
          </div>
          <div className="w-full">
            <div className="relative group">
              <img
                src={image22}
                alt="Dish"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-green-900/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => addToCart({ name: "Peking Duck", price: 60 })}
                  className="text-white underline font-bold"
                >
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-start justify-between ">
              <div>
                <Link to="/menu/1">
                  <h4 className="font-heading text-xl font-semibold">
                    Peking Duck
                  </h4>
                </Link>
                <p className="mt-1 text-xs text-black/60">
                  Spicy stir-fried chicken with peanuts.
                </p>
              </div>
              <div className="text-lg font-semibold">$60.00</div>
            </div>
            <hr className="my-3 border-black/10" />
            <div>
              <p className="text-orange-500 flex gap-3 text-xs">
                ★★★★★{" "}
                <span className="text-black">4.8 Stars, (40 reviews)</span>
              </p>
            </div>
          </div>
          <div className="w-full">
            <div className="relative group">
              <img
                src={image23}
                alt="Dish"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-green-900/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => addToCart({ name: "Sassy Greens", price: 50 })}
                  className="text-white underline font-bold"
                >
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-start justify-between ">
              <div>
                <Link to="/menu/6">
                  <h4 className="font-heading text-xl font-semibold">
                    Sassy Greens
                  </h4>
                </Link>
                <p className="mt-1 text-xs text-black/60">
                  Ham, Gruyere, pickled sweet onions.
                </p>
              </div>
              <div className="text-lg font-semibold">$20.00</div>
            </div>
            <hr className="my-3 border-black/10" />
            <div>
              <p className="text-orange-500 flex gap-3 text-xs">
                ★★★★★{" "}
                <span className="text-black">4.8 Stars, (40 reviews)</span>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#1B3C2D] px-8 pb-10 pt-[90px] md:px-[72px]">
        <p className="mb-4 text-center text-sm text-white/80">// Menu</p>
        <p className="font-heading text-center text-4xl font-semibold leading-[1.1] text-white md:text-[48px]">
          A Legacy of Flavor. A Future{" "}
          <span className="block"> of Culinary Excellence.</span>
        </p>
        <div className="flex justify-center gap-3 pb-10 pt-8 text-white">
          <button
            onClick={() => setTab("Breakfast")}
            className={
              "border border-white/30 px-4 py-2 text-xs font-semibold " +
              (tab === "Breakfast" ? "bg-[#8B7332] " : "")
            }
          >
            Breakfast
          </button>
          <button
            onClick={() => setTab("Main Dishes")}
            className={
              "border border-white/30 px-4 py-2 text-xs font-semibold " +
              (tab === "Main Dishes" ? "bg-[#8B7332] " : "")
            }
          >
            Main Dishes
          </button>
          <button
            onClick={() => setTab("Drinks")}
            className={
              "border border-white/30 px-4 py-2 text-xs font-semibold " +
              (tab === "Drinks" ? "bg-[#8B7332] " : "")
            }
          >
            Drinks
          </button>
          <button
            onClick={() => setTab("Desserts")}
            className={
              "border border-white/30 px-4 py-2 text-xs font-semibold " +
              (tab === "Desserts" ? "bg-[#8B7332] " : "")
            }
          >
            Desserts
          </button>
        </div>
        {tab === "Breakfast" && (
          <section className="py-10 text-white">
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(01)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Classic Pancake Stack
                </div>
                <button
                  onClick={() => addToCart("Classic Pancake")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image26}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(02)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Avocado Toast Deluxe
                </div>
                <button
                  onClick={() => addToCart("Avocado Toast Deluxe")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image27}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(03)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Cheese Omelette Plate
                </div>
                <button
                  onClick={() => addToCart("Cheese Omelette Plate")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image28}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(04)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  French Toast with Honey
                </div>
                <button
                  onClick={() => addToCart("French Toast with Honey")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image29}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
          </section>
        )}
        {tab === "Main Dishes" && (
          <section className="py-10 text-white">
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(01)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Grilled Herb Chicken
                </div>
                <button
                  onClick={() => addToCart("Grilled Herb Chicken")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image30}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(02)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Classic Beef Steak
                </div>
                <button
                  onClick={() => addToCart("Classic Beef Steak")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image31}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(03)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Garlic Butter Shrimp
                </div>
                <button
                  onClick={() => addToCart("Garlic Butter Shrimp")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image32}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(04)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Spicy BBQ Ribs
                </div>
                <button
                  onClick={() => addToCart("Spicy BBQ Ribs")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image33}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
          </section>
        )}
        {tab === "Drinks" && (
          <section className="py-10 text-white">
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(01)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Fresh Lemon Mojito
                </div>
                <button
                  onClick={() => addToCart("Fresh Lemon Mojito")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image34}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(02)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Berry Sparkling Cooler
                </div>
                <button
                  onClick={() => addToCart("Berry Sparkling Cooler")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image35}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(03)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Tropical Mango Smoothie
                </div>
                <button
                  onClick={() => addToCart("Tropical Mango Smoothie")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image36}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(04)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Classic Iced Latte
                </div>
                <button
                  onClick={() => addToCart("Classic Iced Latte")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image37}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
          </section>
        )}
        {tab === "Desserts" && (
          <section className="py-10 text-white">
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(01)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Chocolate Lava Cake
                </div>
                <button
                  onClick={() => addToCart("Chocolate Lava Cake")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image38}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(02)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Classic Cheesecake
                </div>
                <button
                  onClick={() => addToCart("Classic Cheesecake")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image39}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(03)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Vanilla Bean Panna Cotta
                </div>
                <button
                  onClick={() => addToCart("Vanilla Bean Panna Cotta")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image40}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
            <div className="group relative flex items-center justify-between border-b border-white/30 px-5 py-8 text-sm">
              <div className="w-10 text-white/70 md:w-32">(04)</div>
              <div className="text-center">
                <div className="font-heading text-xl font-semibold md:text-3xl">
                  Caramel Brownie Delight
                </div>
                <button
                  onClick={() => addToCart("Caramel Brownie Delight")}
                  className="mt-2 border-b border-white opacity-0 transition group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="w-24 text-right md:w-32">$ 120.00 USD</div>
              <img
                src={image41}
                alt=""
                className="pointer-events-none absolute right-100 top-1/2 hidden w-50 md:block -translate-y-1/2 rotate-6  transition "
              />
            </div>
          </section>
        )}
      </section>
      <section className="bg-[#F5ECE4] px-8 text-[#111] md:px-[72px]">
        <div className="font-heading pb-10 pt-[90px] text-left text-4xl font-semibold leading-[1.1] md:text-[48px]">
          Dining Stories from Our Guests.
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="flex flex-col items-center bg-white p-8 text-center">
            <p className="font-heading py-3 text-base font-semibold leading-snug">
              The ambiance is perfect, and the dishes are truly a work of art.
              This is my go-to spot for date nights and special occasions.
              Highly recommend!
            </p>
            <a href="#" className="py-5 text-orange-500">
              ★★★★★
            </a>
            <img
              src={image42}
              alt=""
              className="h-10 w-10 rounded-full object-cover"
            />
            <h4 className="font-heading pt-2 text-sm font-semibold">
              Eoin Morgan
            </h4>
          </div>
          <div className="flex flex-col items-center bg-white p-8 text-center">
            <p className="font-heading py-3 text-base font-semibold leading-snug">
              The atmosphere, the flavors, and the service were all exceptional.
              Every dish was beautifully presented and full of taste. It’s
              easily one of the best dining experiences we’ve had.
            </p>
            <a href="#" className="py-5 text-orange-500">
              ★★★★★
            </a>
            <img
              src={image43}
              alt=""
              className="h-10 w-10 rounded-full object-cover"
            />
            <h4 className="font-heading pt-2 text-sm font-semibold">
              Jimmy Anderson
            </h4>
          </div>
          <div className="flex flex-col items-center bg-white p-8 text-center">
            <p className="font-heading py-3 text-base font-semibold leading-snug">
              The attention to detail in every plate is impressive. The
              ingredients taste fresh, and the flavors are balanced perfectly.
              Highly recommended for anyone who loves great food
            </p>
            <a href="#" className="py-5 text-orange-500">
              ★★★★★
            </a>
            <img
              src={image44}
              alt=""
              className="h-10 w-10 rounded-full object-cover"
            />
            <h4 className="font-heading pt-2 text-sm font-semibold">
              Stewart Binny
            </h4>
          </div>
        </div>
      </section>
    </>
  );
}

export default Menu;
