import { useParams } from "react-router-dom";
import img1 from "../assets/post-1.png";
import img2 from "../assets/post-2.png";
import image46 from "../assets/Elegantly16.png";
import image45 from "../assets/Gourmet16.png";
import image12 from "../assets/Gourmet1.png";
import blog13 from "../assets/blog13.png";

const heroImages = {
  1: image46,
  2: image45,
  3: image12,
  4: blog13,
};

function BlogSingle() {
  const { id } = useParams();
  const heroImg = heroImages[id] || image46;
  return (
    <section className="bg-[#F5ECE4] px-8 py-16 text-[#111] md:px-[72px] md:py-[80px]">
      <div className="text-center">
        <h1 className="font-heading mx-auto max-w-3xl text-4xl font-semibold leading-[1.1] md:text-[48px]">
          The Secret Behind Our Fresh and Flavorful Dishes.
        </h1>
        <p className="mt-12 w-full text-sm text-[#111]/70">
          Discover stories, tips, and culinary inspiration from our kitchen to
          enhance your dining experience.
        </p>
        <p className="mt-3 text-sm text-black/60">Home / Blog / Single Post</p>
      </div>

      <img
        src={heroImg}
        alt="Post"
        className="mt-12 aspect-[28/15] w-full object-cover object-center"
      />

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-[1fr_2.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B7332] text-sm font-bold text-white">
              J
            </div>
            <div>
              <p className="text-sm font-semibold">James Anderson</p>
              <p className="text-xs text-black/60">Story Teller</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-black/60">
            Category: <span className="ml-3">Restaurant</span>
          </p>
        </div>

        <div className="text-sm leading-relaxed text-black/70">
          <h3 className="font-heading text-xl font-semibold text-black">
            1. The Importance of Fresh Ingredients
          </h3>
          <p className="mt-3">
            Fresh ingredients are the foundation of every dish served in our
            kitchen. We source our vegetables, herbs, and proteins from local
            farms each morning, so every plate carries the flavor and texture
            that only truly fresh food can offer.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <img
              src={img1}
              alt="Dish"
              className="aspect-[4/3] w-full object-cover"
            />
            <img
              src={img2}
              alt="Dish"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <h3 className="font-heading mt-10 text-xl font-semibold text-black">
            2. Thoughtful Preparation Techniques
          </h3>
          <p className="mt-3">
            Preparation is where care meets craft. Our chefs use time-tested
            methods, from slow roasting to gentle sauteing, to bring out the
            natural character of each ingredient without hiding it.
          </p>

          <div className="mt-8 bg-white p-6">
            <p className="font-heading text-base font-semibold text-black">
              "Great flavor begins with fresh ingredients, careful preparation,
              and the passion to turn every dish into a memorable experience."
            </p>
            <p className="mt-3 text-xs text-black/60">- Jane Doe</p>
          </div>

          <h3 className="font-heading mt-10 text-xl font-semibold text-black">
            3. The Role of Seasoning and Balance
          </h3>
          <p className="mt-3">
            Seasoning is about balance, not strength. A pinch of salt, a squeeze
            of citrus, or a handful of fresh herbs can lift a dish and tie every
            flavor together.
          </p>

          <h3 className="font-heading mt-10 text-xl font-semibold text-black">
            4. Passion Behind Every Plate
          </h3>
          <p className="mt-3">
            Behind every plate is a team that loves what it does. That passion
            is what turns simple ingredients into the dishes our guests come
            back for.
          </p>
        </div>
      </div>
    </section>
  );
}

export default BlogSingle;
