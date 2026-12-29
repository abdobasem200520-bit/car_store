import { Link, useNavigate } from "react-router-dom";
import Appnav from "../component/Appnav";
import { formatPrice } from "../api";
import { ordersFor } from "../lib/orders";
import { useAuthstore } from "../store/Authsotre";
import { useCartstore } from "../store/CartStore";

export default function Profile() {
    const { user, isAuth, logout } = useAuthstore();
    const { count } = useCartstore();
    const navigate = useNavigate();

    if (!isAuth || !user) {
        return (
            <>
                <Appnav />
                <div className="container-app max-w-md py-20 text-center">
                    <p className="eyebrow">Account</p>
                    <h1 className="section-title mt-2">You are not signed in</h1>
                    <p className="mt-3 text-[#959595]">Sign in to see your account and your orders.</p>
                    <div className="mt-7 flex justify-center gap-3">
                        <Link to="/login" className="btn-app">Login</Link>
                        <Link to="/register" className="btn-app btn-outline-app">Create account</Link>
                    </div>
                </div>
            </>
        );
    }

    const orders = ordersFor(user.email);
    const initials = user.name.split(" ").filter(Boolean).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    const memberSince = new Date(user.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

    return (
        <>
            <Appnav />
            <div className="container-app max-w-3xl py-14">
                <p className="eyebrow">Account</p>
                <h1 className="section-title mt-2 mb-6">Your profile</h1>
                <div className="card-app">
                    <div className="p-7">
                        <div className="flex items-center gap-4">
                            <div className="avatar avatar-placeholder">
                                <div className="w-16 rounded-full bg-[#262626] text-[#fd6f00] ring-1 ring-[#2a2a2a]">
                                    <span className="text-[22px]">{initials || "BC"}</span>
                                </div>
                            </div>
                            <div>
                                <p className="text-[22px] font-bold">{user.name}</p>
                                <p className="text-sm text-[#959595]">{user.email}</p>
                            </div>
                        </div>

                        <div className="my-6 h-px bg-[#2a2a2a]"></div>

                        <div className="grid grid-cols-3 gap-3">
                            <div className="stat-app py-5">
                                <p className="n text-[24px]">{orders.length}</p>
                                <p className="l">Orders</p>
                            </div>
                            <div className="stat-app py-5">
                                <p className="n text-[24px]">{count()}</p>
                                <p className="l">In cart</p>
                            </div>
                            <div className="stat-app py-5">
                                <p className="n text-[20px]">{formatPrice(orders.reduce((sum, order) => sum + order.total, 0))}</p>
                                <p className="l">Spent</p>
                            </div>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#2a2a2a] pt-5">
                            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#707070]">Member since</p>
                            <p className="text-[15px] font-semibold text-[#dfdfdf]">{memberSince}</p>
                        </div>

                        <h2 className="mt-8 text-[18px] font-bold">Your orders</h2>
                        {orders.length === 0 ? (
                            <p className="mt-1 text-sm text-[#959595]">No orders yet.</p>
                        ) : (
                            <ul className="mt-2 divide-y divide-[#2a2a2a]">
                                {orders.map((order) => (
                                    <li key={order.id} className="py-3 flex items-start justify-between gap-3">
                                        <div>
                                            <p className="font-medium">Order {order.id}</p>
                                            <p className="text-sm text-[#959595]">
                                                {order.items.map((item) => `${item.make} ${item.model}`).join(", ")}
                                            </p>
                                            <p className="text-xs text-[#959595]">{new Date(order.createdAt).toLocaleString("en-GB")}</p>
                                        </div>
                                        <p className="price whitespace-nowrap">{formatPrice(order.total)}</p>
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                            <button
                                type="button"
                                className="btn-app btn-outline-app px-4 py-2 text-sm"
                                onClick={() => { logout(); navigate("/"); }}>
                                Log out
                            </button>
                            <Link to="/product" className="btn-app px-4 py-2 text-sm">Browse cars</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
