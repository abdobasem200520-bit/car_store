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
                <div className="container-app max-w-xl py-16 text-center">
                    <div className="card-app">
                        <div className="p-8">
                            <p className="eyebrow">Done</p>
                            <h1 className="section-title mt-2">Order placed</h1>
                            <p className="mt-3 text-[#959595]">
                                Order <span className="font-bold text-[#141414]">{order.id}</span> for {formatPrice(order.total)}.
                            </p>
                            <p className="mt-1 text-sm text-[#959595]">
                                {order.items.map((item) => `${item.make} ${item.model}`).join(", ")}
                            </p>
                            <p className="mt-4 text-xs text-[#959595]">
                                A demo order saved to your account. No payment was taken.
                            </p>
                            <div className="mt-7 flex justify-center gap-3">
                                <Link to="/profile" className="btn-app">View profile</Link>
                                <Link to="/product" className="btn-app btn-outline-app">Keep browsing</Link>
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
            <div className="container-app max-w-3xl py-14">
                <p className="eyebrow">Checkout</p>
                <h1 className="section-title mt-2">Your cart</h1>
                <div className="rule"></div>

                {items.length === 0 ? (
                    <>
                        <p className="mt-6 text-[#959595]">Your cart is empty.</p>
                        <Link to="/product" className="btn-app mt-6">Browse cars</Link>
                    </>
                ) : (
                    <>
                        <ul className="mt-8 divide-y divide-[#2a2a2a]">
                            {items.map((item) => (
                                <li key={item.id} className="flex items-center gap-4 py-4">
                                    <img src={mediaUrl(item.image)} alt={`${item.make} ${item.model}`} className="h-16 w-24 rounded-lg object-cover" />
                                    <div className="flex-1">
                                        <p className="font-medium">{item.make} {item.model}</p>
                                        <p className="text-sm text-[#959595]">{item.year}</p>
                                    </div>
                                    <p className="price">{formatPrice(item.price)}</p>
                                    <button type="button" className="text-xs font-semibold text-[#fd6f00] hover:text-[#141414]" onClick={() => remove(item.id)}>Remove</button>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-6 flex items-center justify-between border-t border-[#2a2a2a] pt-5">
                            <p className="text-[16px] font-semibold text-[#959595]">Total</p>
                            <p className="price text-[24px]">{formatPrice(total())}</p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                            <button type="button" className="text-sm font-semibold text-[#959595] hover:text-[#141414]" onClick={clear}>Clear cart</button>
                            <button type="button" className="btn-app" onClick={checkout}>Place order</button>
                        </div>
                        {!isAuth && (
                            <p className="mt-3 text-right text-sm text-[#959595]">
                                You will be asked to sign in before the order is placed.
                            </p>
                        )}
                    </>
                )}
            </div>
        </>
    );
}
