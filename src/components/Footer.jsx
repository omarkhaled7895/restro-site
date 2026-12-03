import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="bg-green-900 bg-[url('/footer-bg.png')]bg-[url('/footer-bg.png')] bg-cover bg-center px-10 pt-24 pb-8 text-white">
      <div className="grid grid-cols-4 gap-10">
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
            Make a Reservation{" "}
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
      <div className="mt-20 flex items-center justify-between">
        <div className="flex gap-3">
          <input
            type="email"
            placeholder="Enter Email Address"
            className="w-72 bg-white/10 px-5 py-3 font-bold placeholder-white outline-none"
          />
          <Link to="/" className="bg-[#c9a24d] px-6 py-3 font-bold">
            Subscribe
          </Link>
        </div>
        <div className="flex gap-4 text-sm">
          <span>Socials :</span>
          <Link to="/" className="font-bold ">
            Facebook
          </Link>
          <Link to="/" className="font-bold ">
            Instagram
          </Link>
        </div>
      </div>
      <div className="mt-12 flex items-center justify-between font-bold ">
        <div>© 2026 Copyright - Restro</div>
        <div>All rights reserved.</div>
      </div>
    </div>
  );
}

export default Footer;
