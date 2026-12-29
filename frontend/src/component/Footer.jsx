import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="mt-20 bg-[#1a1a1a] text-white">
            <div className="container-app grid gap-10 py-14 sm:grid-cols-3">
                <div>
                    <p className="text-[20px] font-extrabold uppercase tracking-wide">
                        Basuniny <span className="text-[#fd6f00]">Car</span>
                    </p>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
                        A car showcase built with React, Vite and Tailwind CSS. Thirty cars, clear specs, honest photos.
                    </p>
                </div>
                <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fd6f00]">Pages</p>
                    <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                        <li><Link to="/" className="hover:text-white">Home</Link></li>
                        <li><Link to="/product" className="hover:text-white">Cars</Link></li>
                        <li><Link to="/profile" className="hover:text-white">Profile</Link></li>
                        <li><Link to="/cart" className="hover:text-white">Cart</Link></li>
                    </ul>
                </div>
                <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fd6f00]">Note</p>
                    <p className="mt-4 text-sm leading-relaxed text-white/70">
                        Demo catalogue with photos from Pexels. Accounts and orders are stored in your browser, and no payment is taken.
                    </p>
                </div>
            </div>
            <div className="border-t border-white/10">
                <div className="container-app py-5 text-xs text-white/50">
                    © {new Date().getFullYear()} Basuniny Car
                </div>
            </div>
        </footer>
    );
}
