import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthstore } from "../store/Authsotre";
import { useCartstore } from "../store/CartStore";

const link = [{ titel: "Home", link: "/" },
{ titel: "Product", link: "/product" },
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
        <>
            <div className="container w-full  bg-[#C5A059]   ">
                <div className="flex flex-wrap items-center justify-between gap-3 w-[90%] m-auto p-5 text-white">
                    <div className="left flex flex-wrap items-center gap-4 sm:gap-10">
                        <h1 className="text-[20px] sm:text-[25px] uppercase">Basuniny Car</h1>
                        <div className="lin flex flex-wrap items-center gap-3 sm:gap-5">
                            {
                                link.map((item) => (
                                    <Link key={item.link} to={item.link} className={`text-white p-2 text-[16px] sm:text-[20px] rounded-lg ${location.pathname === item.link ? "bg-[#454545]" : "bg-[#C5A059]"}`}> {item.titel}</Link>
                                ))
                            }
                        </div>
                    </div>

                    <div className="ri flex flex-wrap items-center gap-2">
                        <Link to="/cart" className="btn btn-neutral btn-sm sm:btn-md">
                            Cart
                            {items.length > 0 && <span className="badge badge-sm ml-1">{items.length}</span>}
                        </Link>
                        {isAuth ? (
                            <>
                                <Link to="/profile" className="btn btn-neutral btn-sm sm:btn-md">{user ? user.name.split(" ")[0] : "Account"}</Link>
                                <button type="button" className="btn btn-neutral btn-sm sm:btn-md" onClick={log}>logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-neutral btn-sm sm:btn-md">Login</Link>
                                <Link to="/register" className="btn btn-neutral btn-sm sm:btn-md">register</Link>
                            </>
                        )}
                    </div>


                </div>
            </div>
        </>
    );


}
