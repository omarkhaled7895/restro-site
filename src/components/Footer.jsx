import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="bg-green-900 bg-[url('/footer-bg.png')] bg-cover bg-center px-5 pt-14 pb-8 text-white md:px-10 md:pt-24">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
        <div className="flex flex-col gap-4">
          <p className="text-sm">Main Pages</p>
          <Link to="/" className="font-bold">
            Home
          </Link>
          <Link to="/about" className="font-bold">
            About Us
          </Link>
          <Link to="/menu" className="font-bold">
            Menu
          </Link>
          <Link to="/contact" className="font-bold">
            Contact
          </Link>
          <Link to="/blog" className="font-bold">
            Blog
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-sm">Others</p>
          <Link to="/menu/1" className="font-bold">
            Menu Single
          </Link>
          <Link to="/blog/1" className="font-bold">
            Blog Single
          </Link>
          <Link to="/reservation" className="font-bold">
            Make a Reservation
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-sm">Others</p>
          <Link to="/menu/1" className="font-bold">
            Menu Single
          </Link>
          <Link to="/blog/1" className="font-bold">
            Blog Single
          </Link>
          <Link to="/reservation" className="font-bold">
            Make a Reservation
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-sm">Opening hours</p>
          <Link to="" className="font-bold">
            Mon: CLOSED
          </Link>
          <Link to="" className="font-bold">
            Tue to Fri: 11 AM – 10 PM
          </Link>
          <Link to="" className="font-bold">
            Sat to Sun: 12 PM – 7 PM
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-sm">Contact us</p>
          <Link to="" className="font-bold">
            123 Demo St, New York, NY
          </Link>
          <Link to="" className="font-bold">
            (555) 555-5555
          </Link>
          <Link to="" className="font-bold">
            email@example.com
          </Link>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-6 md:mt-20 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
          <input
            type="email"
            placeholder="Enter Email Address"
            className="w-full bg-white/10 px-5 py-3 font-bold placeholder-white outline-none sm:w-72"
          />
          <Link to="/" className="bg-[#c9a24d] px-6 py-3 text-center font-bold">
            Subscribe
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span>Socials :</span>
          <Link to="/" className="font-bold">
            Facebook
          </Link>
          <Link to="/" className="font-bold">
            Instagram
          </Link>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-2 text-sm font-bold md:mt-12 md:flex-row md:items-center md:justify-between md:text-base">
        <div>© 2026 Copyright - Restro</div>
        <div>All rights reserved.</div>
      </div>
    </div>
  );
}

export default Footer;
