import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import image18 from "../assets/image4.png";
import image19 from "../assets/image5.png";
import image20 from "../assets/image6.png";
import image21 from "../assets/image7.png";
import image22 from "../assets/image8.png";
import image23 from "../assets/image9.png";

const moreItems = [
  {
    name: "Sassy Greens",
    price: 30,
    desc: "Ham, Gruyere, pickled sweet onions.",
    img: image18,
  },
  {
    name: "Shumai",
    price: 30,
    desc: "Stir-fried wide rice noodles with beef.",
    img: image19,
  },
  {
    name: "Soup Dumplings",
    price: 20,
    desc: "Flaky, crispy pancakes with green onions.",
    img: image20,
  },
  {
    name: "Mapo Burger",
    price: 45,
    desc: "Spicy stir-fried chicken with peanuts.",
    img: image21,
  },
  {
    name: "Peking Duck",
    price: 60,
    desc: "Spicy stir-fried chicken with peanuts.",
    img: image22,
  },
  {
    name: "Sassy Greens",
    price: 20,
    desc: "Ham, Gruyere, pickled sweet onions.",
    img: image23,
  },
];

function MenuSingle() {
  const [qty, setQty] = useState(1);
  const { id } = useParams();
  const dish = moreItems[Number(id) - 1] || moreItems[0];
  return (
    <>
      <section className="bg-[#F5ECE4] px-8 py-16 text-[#111] md:px-[72px] md:py-[80px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <img
            src={dish.img}
            alt={dish.name}
            className="aspect-[4/3] w-full object-cover"
          />
          <div>
            <p className="text-xs text-orange-500">
              ★★★★★ <span className="text-black">4.8 Stars, (40 reviews)</span>
            </p>
            <h1 className="font-heading mt-2 text-4xl font-semibold leading-[1.1] md:text-[40px]">
              {dish.name}
            </h1>
            <p className="mt-4 text-lg font-semibold">${dish.price}.00</p>
            <p className="mt-3 text-sm text-black/70">
              {dish.desc} {dish.name} is made fresh every day with the finest
              ingredients.
            </p>
            <h3 className="font-heading mt-6 text-lg font-semibold">
              Ingredients
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-black/70 sm:grid-cols-3">
              <li>• Fresh Lettuce</li>
              <li>• Baby Spinach</li>
              <li>• Cherry Tomatoes</li>
              <li>• Cucumber Slices</li>
              <li>• Avocado Chunks</li>
              <li>• Red Onion</li>
            </ul>
            <p className="mt-6 text-sm font-semibold">Quantity</p>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="mt-2 w-full border border-black/20 bg-white px-3 py-2 text-sm outline-none"
            />
            <button className="mt-4 w-full bg-[#8B7332] px-6 py-3 text-sm font-semibold text-white">
              Add to Cart →
            </button>
          </div>
        </div>
      </section>
      <section className="bg-[#F5ECE4] px-8 pb-16 text-[#111] md:px-[72px] md:pb-[100px]">
        <h2 className="font-heading pb-8 text-3xl font-semibold md:text-[40px]">
          More Items
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {moreItems.slice(0, 3).map((item, i) => (
            <div key={i} className="w-full">
              <div className="relative group">
                <img
                  src={item.img}
                  alt={item.name}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-green-900/70 opacity-0 transition group-hover:opacity-100">
                  <button className="text-sm font-bold text-white underline">
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className="mt-3 flex items-start justify-between">
                <div>
                  <Link to={"/menu/" + (i + 1)}>
                    <h4 className="font-heading text-xl font-semibold">
                      {item.name}
                    </h4>
                  </Link>
                  <p className="mt-1 text-xs text-black/60">{item.desc}</p>
                </div>
                <div className="text-lg font-semibold">${item.price}.00</div>
              </div>
              <hr className="my-3 border-black/10" />
              <p className="flex gap-3 text-xs text-orange-500">
                ★★★★★{" "}
                <span className="text-black">4.8 Stars, (40 reviews)</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default MenuSingle;
