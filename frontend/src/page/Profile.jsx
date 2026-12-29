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
                <div className="w-[90%] max-w-md m-auto mt-12 mb-16 text-center">
                    <h1 className="text-[24px] font-semibold">You are not signed in</h1>
                    <p className="mt-2 opacity-70">Sign in to see your account and your orders.</p>
                    <div className="mt-6 flex justify-center gap-3">
                        <Link to="/login" className="btn btn-primary">Login</Link>
                        <Link to="/register" className="btn btn-outline">Create account</Link>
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
            <div className="w-[90%] max-w-2xl m-auto mt-10 mb-16">
                <div className="card bg-base-100 shadow-sm">
                    <div className="card-body">
                        <div className="flex items-center gap-4">
                            <div className="avatar avatar-placeholder">
                                <div className="w-16 rounded-full bg-[#C5A059] text-white">
                                    <span className="text-[22px]">{initials || "BC"}</span>
                                </div>
                            </div>
                            <div>
                                <h1 className="text-[24px] font-semibold">{user.name}</h1>
                                <p className="text-sm opacity-70">{user.email}</p>
                            </div>
                        </div>

                        <div className="divider"></div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                            <div className="bg-base-200 rounded-box py-4">
                                <p className="text-[20px] font-semibold">{orders.length}</p>
                                <p className="text-xs opacity-70">Orders</p>
                            </div>
                            <div className="bg-base-200 rounded-box py-4">
                                <p className="text-[20px] font-semibold">{count()}</p>
                                <p className="text-xs opacity-70">In cart</p>
                            </div>
                            <div className="bg-base-200 rounded-box py-4">
                                <p className="text-[20px] font-semibold">{formatPrice(orders.reduce((sum, order) => sum + order.total, 0))}</p>
                                <p className="text-xs opacity-70">Spent</p>
                            </div>
                        </div>

                        <div className="mt-4 text-sm opacity-80">
                            <p><span className="opacity-60">Member since:</span> {memberSince}</p>
                        </div>

                        <h2 className="text-[18px] font-semibold mt-6">Your orders</h2>
                        {orders.length === 0 ? (
                            <p className="text-sm opacity-70 mt-1">No orders yet.</p>
                        ) : (
                            <ul className="mt-2 divide-y">
                                {orders.map((order) => (
                                    <li key={order.id} className="py-3 flex items-start justify-between gap-3">
                                        <div>
                                            <p className="font-medium">Order {order.id}</p>
                                            <p className="text-sm opacity-70">
                                                {order.items.map((item) => `${item.make} ${item.model}`).join(", ")}
                                            </p>
                                            <p className="text-xs opacity-60">{new Date(order.createdAt).toLocaleString("en-GB")}</p>
                                        </div>
                                        <p className="font-semibold whitespace-nowrap">{formatPrice(order.total)}</p>
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="card-actions justify-between mt-6">
                            <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => { logout(); navigate("/"); }}>
                                Log out
                            </button>
                            <Link to="/product" className="btn btn-primary btn-sm">Browse cars</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
