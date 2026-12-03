import image5 from "../assets/Frame7.png";

function Contact() {
  const inputClass =
    "mt-2 w-full border-b border-white/30 bg-transparent pb-2 text-sm text-white outline-none placeholder:text-white/60";

  return (
    <section className="bg-[#F5ECE4] px-8 py-16 text-[#111] md:px-[72px] md:py-[80px]">
      <div className="text-center">
        <h1 className="font-heading text-4xl font-semibold leading-[1.1] md:text-[56px]">
          Contact Us
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-[#111]/70">
          Reserve your table today and enjoy a warm, unforgettable dining
          experience with us.
        </p>
        <p className="mt-3 text-sm text-black/60">Home / Contact Us</p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-[3fr_7fr]">
        <div className="flex min-h-[300px] flex-col justify-between bg-[#8B7332] p-8 text-white md:p-10">
          <h2 className="font-heading text-2xl font-semibold">
            Contact Information
          </h2>
          <div className="mt-16 text-sm">
            <p>123 Demo St, New York, NY</p>
            <p className="mt-1">(555) 555-5555</p>
            <p className="mt-1">email@example.com</p>
          </div>
        </div>

        <form className="bg-[#14392B] p-8 text-white md:p-12">
          <h2 className="font-heading text-3xl font-semibold">
            Reserve Your Table
          </h2>

          <label className="mt-8 block text-xs">
            Full Name *
            <input type="text" className={inputClass} />
          </label>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <label className="block text-xs">
              Email *
              <input type="email" className={inputClass} />
            </label>
            <label className="block text-xs">
              Phone Number *
              <input type="tel" className={inputClass} />
            </label>
          </div>

          <label className="mt-6 block text-xs">
            Your Comments *<textarea rows="3" className={inputClass}></textarea>
          </label>

          <button
            type="submit"
            className="mt-8 bg-[#8B7332] px-6 py-3 text-sm font-semibold text-white"
          >
            Reserve Now →
          </button>
        </form>
      </div>

      <img src={image5} alt="Restaurant" className="mt-5 w-full object-cover" />
    </section>
  );
}

export default Contact;
