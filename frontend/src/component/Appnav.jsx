import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthstore } from "../store/Authsotre";
import { useCartstore } from "../store/CartStore";

const link = [
    { titel: "Home", link: "/" },
    { titel: "Cars", link: "/product" },
    { titel: "Profile", link: "/profile" },
]

export default function Appnav() {
    const { isAuth, user, logout } = useAuthstore()
    const { items } = useCartstore()
    const navgite = useNavigate()
    const log = () => {
        logout();
        navgite("/")
    }
    const location = useLocation();

    return (
        <header className="bg-[#14213a] text-white shadow-lg sticky top-0 z-30">
            <div className="container-app flex flex-wrap items-center justify-between gap-3 py-4">
                <div className="flex flex-wrap items-center gap-5">
                    <Link to="/" className="text-[19px] sm:text-[22px] font-extrabold uppercase tracking-wide">
                        Basuniny <span className="text-[#e0a03c]">Car</span>
                    </Link>
                    <nav className="flex flex-wrap items-center gap-1">
                        {link.map((item) => (
                            <Link
                                key={item.link}
                                to={item.link}
                                className={`nav-link ${location.pathname === item.link ? "nav-link-active" : ""}`}>
                                {item.titel}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Link to="/cart" className="btn-app btn-nav">
                        Cart
                        {items.length > 0 && (
                            <span className="ml-1 rounded-full bg-[#14213a] px-2 py-0.5 text-[11px] font-bold text-white">{items.length}</span>
                        )}
                    </Link>
                    {isAuth ? (
                        <>
                            <Link to="/profile" className="btn-app btn-nav btn-nav-outline">
                                {user ? user.name.split(" ")[0] : "Account"}
                            </Link>
                            <button type="button" onClick={log} className="text-sm font-semibold text-white/70 hover:text-white">
                                Log out
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn-app btn-nav">Login</Link>
                            <Link to="/register" className="btn-app btn-nav btn-nav-outline">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
