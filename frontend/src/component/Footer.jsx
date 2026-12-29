import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="mt-16 bg-[#10233f] text-white">
            <div className="w-[90%] max-w-6xl m-auto py-10 grid gap-8 sm:grid-cols-3">
                <div>
                    <p className="text-[20px] font-semibold uppercase tracking-wide">Basuniny Car</p>
                    <p className="mt-2 text-sm text-white/70">
                        A car showcase built with React, Vite and Tailwind CSS.
                    </p>
                </div>
                <div>
                    <p className="text-sm uppercase tracking-wide text-[#e2a23c]">Pages</p>
                    <ul className="mt-3 space-y-2 text-sm text-white/80">
                        <li><Link to="/" className="hover:text-white">Home</Link></li>
                        <li><Link to="/product" className="hover:text-white">Cars</Link></li>
                        <li><Link to="/profile" className="hover:text-white">Profile</Link></li>
                        <li><Link to="/cart" className="hover:text-white">Cart</Link></li>
                    </ul>
                </div>
                <div>
                    <p className="text-sm uppercase tracking-wide text-[#e2a23c]">Note</p>
                    <p className="mt-3 text-sm text-white/70">
                        Demo catalogue. Photos from Pexels. No real payments are taken.
                    </p>
                </div>
            </div>
            <div className="border-t border-white/10">
                <p className="w-[90%] max-w-6xl m-auto py-4 text-xs text-white/50">
                    © {new Date().getFullYear()} Basuniny Car
                </p>
            </div>
        </footer>
    );
}
