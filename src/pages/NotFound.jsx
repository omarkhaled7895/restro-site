import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="flex min-h-[600px] flex-col items-center justify-center bg-[#F5ECE4] px-8 py-20 text-center text-[#111]">
      <h1 className="font-heading text-[120px] font-bold leading-none md:text-[240px]">
        404
      </h1>
      <h2 className="font-heading mt-6 text-3xl font-semibold md:text-[32px]">
        Page Doesn't Exist
      </h2>
      <p className="mt-3 text-xs text-black/60">
        The page you were looking for could not be found.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 bg-[#8B7332] px-5 py-3 text-xs font-semibold text-white"
      >
        Back to Home Page <span>→</span>
      </Link>
    </section>
  );
}

export default NotFound;
