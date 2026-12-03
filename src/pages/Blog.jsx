import { Link } from "react-router-dom";
import image45 from "../assets/Gourmet16.png";
import image46 from "../assets/Elegantly16.png";
import image12 from "../assets/Gourmet1.png";
import blog13 from "../assets/blog13.png";

const posts = [
  {
    id: 1,
    img: image46,
    tag: "Restaurant",
    date: "Mar 2, 2025",
    title: "The Secret Behind Our Fresh and Flavorful Dishes.",
  },
  {
    id: 2,
    img: image45,
    tag: "Restaurant",
    date: "Mar 2, 2025",
    title: "5 Must-Try Signature Dishes for Your Next Visit.",
  },
  {
    id: 3,
    img: image12,
    tag: "Restaurant",
    date: "Mar 2, 2025",
    title: "How Fresh Ingredients Transform Every Dish We Serve",
  },
  {
    id: 4,
    img: blog13,
    tag: "Restaurant",
    date: "Mar 2, 2025",
    title: "Behind the Kitchen: Crafting Flavorful Dining Experiences",
  },
];

function Blog() {
  return (
    <section className="bg-[#F5ECE4] px-8 py-16 text-[#111] md:px-[72px] md:py-[80px]">
      <div className="text-center">
        <h1 className="font-heading text-4xl font-semibold leading-[1.1] md:text-[56px]">
          Blog
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-[#111]/70">
          Discover stories, tips, and culinary inspiration from our kitchen to
          enhance your dining experience.
        </p>
        <p className="mt-3 text-sm text-black/60">Home / Blog</p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {posts.map((post) => (
          <div key={post.id} className="bg-[#EBDFD2] p-5">
            <img
              src={post.img}
              alt={post.title}
              className="aspect-[4/3] w-full object-cover"
            />
            <p className="mt-5 text-center text-xs text-black/60">
              {post.tag} • {post.date}
            </p>
            <h3 className="font-heading mt-2 text-center text-xl font-semibold leading-snug">
              {post.title}
            </h3>
            <div className="mt-4 text-center">
              <Link
                to={"/blog/" + post.id}
                className="text-xs font-bold underline"
              >
                Read Full Blog
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;
