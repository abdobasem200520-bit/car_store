import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthstore } from "../store/Authsotre";
import { useCartstore } from "../store/CartStore";

const link = [{ titel: "Home", link: "/" },
{ titel: "Cars", link: "/product" },
{ titel: "Profile", link: "/profile" }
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
        <header className="bg-[#10233f] text-white shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 w-[90%] max-w-6xl m-auto py-4">
                <div className="flex flex-wrap items-center gap-4 sm:gap-8">
                    <Link to="/" className="text-[20px] sm:text-[23px] font-semibold uppercase tracking-wide">
                        Basuniny <span className="text-[#e2a23c]">Car</span>
                    </Link>
                    <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
                        {
                            link.map((item) => (
                                <Link
                                    key={item.link}
                                    to={item.link}
                                    className={`px-3 py-2 rounded-lg text-[15px] sm:text-[16px] transition-colors ${location.pathname === item.link ? "bg-[#e2a23c] text-[#10233f] font-semibold" : "text-white/80 hover:text-white hover:bg-white/10"}`}>
                                    {item.titel}
                                </Link>
                            ))
                        }
                    </nav>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Link to="/cart" className="btn btn-sm sm:btn-md btn-primary">
                        Cart
                        {items.length > 0 && <span className="badge badge-sm bg-[#10233f] text-white border-0 ml-1">{items.length}</span>}
                    </Link>
                    {isAuth ? (
                        <>
                            <Link to="/profile" className="btn btn-sm sm:btn-md btn-outline border-[#e2a23c] text-[#e2a23c] hover:bg-[#e2a23c] hover:text-[#10233f] hover:border-[#e2a23c]">
                                {user ? user.name.split(" ")[0] : "Account"}
                            </Link>
                            <button type="button" className="btn btn-sm sm:btn-md btn-ghost text-white/80 hover:text-white" onClick={log}>Log out</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-sm sm:btn-md btn-primary">Login</Link>
                            <Link to="/register" className="btn btn-sm sm:btn-md btn-outline border-[#e2a23c] text-[#e2a23c] hover:bg-[#e2a23c] hover:text-[#10233f] hover:border-[#e2a23c]">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
