import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Appnav from "../component/Appnav";
import { formatPrice, mediaUrl } from "../api";
import { placeOrder } from "../lib/orders";
import { useAuthstore } from "../store/Authsotre";
import { useCartstore } from "../store/CartStore";

export default function Cart() {
    const { items, remove, clear, total } = useCartstore();
    const { user, isAuth } = useAuthstore();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);

    const checkout = () => {
        if (!isAuth || !user) {
            navigate("/login");
            return;
        }
        const placed = placeOrder(user.email, items);
        clear();
        setOrder(placed);
    };

    if (order) {
        return (
            <>
                <Appnav />
                <div className="w-[90%] max-w-xl m-auto mt-12 mb-16 text-center">
                    <div className="card bg-base-100 shadow-sm">
                        <div className="card-body">
                            <h1 className="text-[24px] font-semibold">Order placed</h1>
                            <p className="opacity-80 mt-2">
                                Order <span className="font-semibold">{order.id}</span> for {formatPrice(order.total)}.
                            </p>
                            <p className="text-sm opacity-70 mt-1">
                                {order.items.map((item) => `${item.make} ${item.model}`).join(", ")}
                            </p>
                            <p className="text-sm opacity-60 mt-3">
                                A demo order saved to your account. No payment was taken.
                            </p>
                            <div className="card-actions justify-center mt-6 gap-3">
                                <Link to="/profile" className="btn btn-primary">View profile</Link>
                                <Link to="/product" className="btn btn-outline">Keep browsing</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Appnav />
            <div className="w-[90%] max-w-2xl m-auto mt-10 mb-16">
                <h1 className="text-[26px] font-semibold">Your cart</h1>

                {items.length === 0 ? (
                    <>
                        <p className="mt-3 opacity-70">Your cart is empty.</p>
                        <Link to="/product" className="btn btn-primary btn-sm mt-5">Browse cars</Link>
                    </>
                ) : (
                    <>
                        <ul className="mt-5 divide-y">
                            {items.map((item) => (
                                <li key={item.id} className="py-3 flex items-center gap-4">
                                    <img src={mediaUrl(item.image)} alt={`${item.make} ${item.model}`} className="w-24 h-16 object-cover rounded" />
                                    <div className="flex-1">
                                        <p className="font-medium">{item.make} {item.model}</p>
                                        <p className="text-sm opacity-70">{item.year}</p>
                                    </div>
                                    <p className="font-semibold">{formatPrice(item.price)}</p>
                                    <button type="button" className="btn btn-ghost btn-xs" onClick={() => remove(item.id)}>Remove</button>
                                </li>
                            ))}
                        </ul>

                        <div className="flex items-center justify-between mt-6 border-t pt-4">
                            <p className="text-[18px]">Total</p>
                            <p className="text-[20px] font-semibold">{formatPrice(total())}</p>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-3 mt-5">
                            <button type="button" className="btn btn-ghost btn-sm" onClick={clear}>Clear cart</button>
                            <button type="button" className="btn btn-primary" onClick={checkout}>Place order</button>
                        </div>
                        {!isAuth && (
                            <p className="text-sm opacity-70 mt-3 text-right">
                                You will be asked to sign in before the order is placed.
                            </p>
                        )}
                    </>
                )}
            </div>
        </>
    );
}
