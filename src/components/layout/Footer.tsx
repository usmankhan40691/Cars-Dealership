import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-700 bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-4">
        <section>
          <h3 className="text-2xl font-bold">Elite Motors</h3>
          <p className="mt-4 text-sm text-slate-200">
            Premium vehicles, transparent pricing, finance support, and trusted after-sales service.
          </p>
          <p className="mt-4 text-sm text-slate-300">Mon-Sat: 9:00 AM - 8:00 PM</p>
          <p className="text-sm text-slate-300">Sun: 10:00 AM - 6:00 PM</p>
        </section>
        <section>
          <h4 className="text-lg font-semibold">Quick Links</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-200">
            <Link to="/">Home</Link>
            <Link to="/cars">Cars</Link>
            <Link to="/favorites">Wishlist</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </section>
        <section>
          <h4 className="text-lg font-semibold">Contact</h4>
          <div className="mt-3 space-y-2 text-sm text-slate-200">
            <p>Email: support@elitemotors.com</p>
            <p>Phone: +92 341122566</p>
            <p>Address: 210 Auto Plaza, Pakistan</p>
          </div>
        </section>
        <section>
          <h4 className="text-lg font-semibold">Newsletter</h4>
          <p className="mt-3 text-sm text-slate-200">Get updates on new arrivals and special offers.</p>
          <div className="mt-3 flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-white"
            />
            <button className="rounded-md bg-cyan-500 px-3 py-2 text-sm font-semibold text-slate-950">
              Join
            </button>
          </div>
          <div className="mt-5 flex gap-3 text-lg text-white">
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
            <FaTwitter />
            <FaYoutube />
          </div>
        </section>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-700 pt-6 text-center text-sm text-slate-300">
        © {new Date().getFullYear()} Elite Motors. All rights reserved.
      </div>
    </footer>
  );
}
