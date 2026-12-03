import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="flex items-center justify-between bg-transparent px-10 py-5">
        <div>
          <Link to="/">
            <h3 className="text-3xl font-bold text-red-500">Restro.</h3>
          </Link>
        </div>
        <div className="flex gap-8">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/menu">Menu</Link>
          <Link to="">Pages</Link>
          <Link to="/blog">Blog</Link>
        </div>
        <div>Explore</div>
      </div>
    </>
  );
}

export default Navbar;
