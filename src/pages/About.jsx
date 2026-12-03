import { Link } from "react-router-dom";
import aboutHero from "../assets/about-hero.png";
import about1 from "../assets/about-1.png";
import image4 from "../assets/Frame7.png";
import story from "../assets/story.png";
import chef1 from "../assets/chef1.png";
import chef2 from "../assets/chef2.png";
import chef3 from "../assets/chef3.png";
import image42 from "../assets/Frame45.png";
import image43 from "../assets/Frame46.png";
import image44 from "../assets/Frame47.png";

const chefs = [
  { img: chef1, name: "Darrell Steward", role: "Founder" },
  { img: chef2, name: "Dianne Russell", role: "Head Chef" },
  { img: chef3, name: "Marvin McKinney", role: "Sous chef" },
];

const reviews = [
  {
    img: image42,
    name: "Kois Morgan",
    text: "The ambiance is perfect, and the dishes are truly a work of art. This is my go-to spot for date nights and special occasions. Highly recommended!",
  },
  {
    img: image43,
    name: "Jimmy Anderson",
    text: "The atmosphere, the flavors, and the service were all exceptional. Every dish was beautifully presented and full of taste. It's easily one of the best dining experiences we've had.",
  },
  {
    img: image44,
    name: "Stewart Stamp",
    text: "The attention to detail in every plate is impressive. The ingredients taste fresh, and the flavors are balanced perfectly. Highly recommended for anyone who loves great food.",
  },
];

function About() {
  return (
    <div className="bg-[#F5ECE4] text-[#111]">
      {/* Header + hero image */}
      <section className="px-8 pt-16 md:px-[72px] md:pt-[80px]">
        <div className="text-center">
          <h1 className="font-heading mx-auto max-w-3xl text-4xl font-semibold leading-[1.1] md:text-[48px]">
            Bringing People Together Through Great Food
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#111]/70">
            Great food creates moments where friends and family gather, share
            stories, and enjoy unforgettable experiences together.
          </p>
          <p className="mt-3 text-sm text-black/60">Home / About Us</p>
        </div>
        <img
          src={aboutHero}
          alt="Chef"
          className="mt-12 aspect-[16/7] w-full object-cover"
        />
      </section>
      {/* Culinary excellence */}
      <section className="px-8 py-16 md:px-[72px] md:py-[80px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <p className="text-sm text-black/60">// About Restro</p>
          <div>
            <h2 className="font-heading text-3xl font-semibold leading-[1.15] md:text-[36px]">
              Where Culinary Excellence Meets Warm Hospitality.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-black/70">
              Enjoy carefully crafted dishes made with fresh ingredients,
              creating a warm and memorable dining experience every time you
              visit.
            </p>
            <Link
              to="/menu"
              className="mt-5 inline-flex items-center gap-2 bg-[#8B7332] px-5 py-3 text-xs font-semibold text-white"
            >
              More About Us <span>→</span>
            </Link>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <img
            src={about1}
            alt="Restaurant"
            className="aspect-[16/10] w-full object-cover"
          />
          <img
            src={image4}
            alt="Restaurant"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      </section>{" "}
      <section className="px-8 pb-16 md:px-[72px] md:pb-[80px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm text-black/60">// Our Story</p>
            <h2 className="font-heading mt-4 text-3xl font-semibold leading-[1.15] md:text-[36px]">
              Where Passion Meets Perfection
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-black/70">
              Restro was founded with a passion for combining modern culinary
              creativity with warm hospitality to create memorable dining
              experiences.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-black/70">
              What started as a small family vision has grown into one of the
              most loved dining spots. Every dish at Restro celebrates authentic
              flavors, carefully prepared with passion and creativity to make
              every visit memorable.
            </p>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1E3B2C] p-5 text-white">
                <p className="text-xs">Est. 2015</p>
                <p className="mt-6 text-xs leading-relaxed">
                  Each plate that leaves our kitchen is a true reflection of our
                  devotion to craft.
                </p>
              </div>
              <div className="bg-[#8B7332] p-5 text-white">
                <p className="text-xs leading-relaxed">
                  Restro was created to combine modern culinary creativity with
                  timeless hospitality, delivering memorable dining experiences
                  every evening.
                </p>
              </div>
            </div>
            <img
              src={story}
              alt="Chef"
              className="mt-4 aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>
      {/* Experts */}
      <section className="bg-[#1E3B2C] px-8 py-16 text-white md:px-[72px] md:py-[80px]">
        <div className="text-center">
          <p className="text-xs">// Our Story</p>
          <h2 className="font-heading mt-3 text-3xl font-semibold md:text-[36px]">
            Meet the Experts in Our Kitchen
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {chefs.map((c) => (
            <div key={c.name}>
              <img
                src={c.img}
                alt={c.name}
                className="aspect-[4/5] w-full object-cover"
              />
              <p className="font-heading mt-3 text-sm font-semibold">
                {c.name}
              </p>
              <p className="text-xs text-white/70">{c.role}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Testimonials */}
      <section className="px-8 py-16 md:px-[72px] md:py-[80px]">
        <p className="text-xs text-black/60">// Testimonial</p>
        <h2 className="font-heading mt-3 max-w-md text-3xl font-semibold leading-[1.15] md:text-[36px]">
          Dining Stories from Our Guests.
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white p-6 text-center">
              <p className="font-heading text-sm font-semibold leading-snug">
                {r.text}
              </p>
              <p className="mt-4 text-sm tracking-widest text-orange-500">
                ★★★★★
              </p>
              <img
                src={r.img}
                alt={r.name}
                className="mx-auto mt-4 h-10 w-10 rounded-full object-cover"
              />
              <p className="font-heading mt-2 text-xs font-semibold">
                {r.name}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
