import reservationImg from "../assets/reservation.png";

function Reservation() {
  const inputClass =
    "mt-2 w-full border-b border-white/30 bg-transparent pb-2 text-sm text-white outline-none placeholder:text-white/60";

  return (
    <section className="bg-[#F5ECE4] px-8 py-16 text-[#111] md:px-[72px] md:py-[80px]">
      <div className="text-center">
        <h1 className="font-heading text-4xl font-semibold leading-[1.1] md:text-[56px]">
          Make a Reservation
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-[#111]/70">
          Reserve your table today and enjoy a warm, unforgettable dining
          experience with us.
        </p>
        <p className="mt-3 text-sm text-black/60">Home / Make a Reservation</p>
      </div>

      <div className="mt-12 grid grid-cols-1 bg-[#14392B] md:grid-cols-2">
        <div className="relative min-h-[800px]">
          <img
            src={reservationImg}
            alt="Dish"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <form className="p-8 text-white md:p-12">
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

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <label className="block text-xs">
              Select Date *
              <input type="date" className={inputClass} />
            </label>
            <label className="block text-xs">
              Guests *
              <select className={inputClass}>
                <option className="text-black">1 Guest</option>
                <option className="text-black">2 Guests</option>
                <option className="text-black">3 Guests</option>
                <option className="text-black">4 Guests</option>
                <option className="text-black">5+ Guests</option>
              </select>
            </label>
          </div>

          <label className="mt-6 block text-xs">
            Notes *<textarea rows="3" className={inputClass}></textarea>
          </label>

          <button
            type="submit"
            className="mt-8 bg-[#8B7332] px-6 py-3 text-sm font-semibold text-white"
          >
            Reserve Now →
          </button>
        </form>
      </div>
    </section>
  );
}

export default Reservation;
