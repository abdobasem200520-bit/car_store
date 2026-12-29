import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Appnav from "../component/Appnav";
import { getCars, mediaUrl, formatPrice } from "../api";

const features = [
    { title: "Inspected cars", text: "Every car in the list is checked before it goes up: body, engine, mileage and paperwork." },
    { title: "Clear pricing", text: "One price on the card, no surprise fees at the end. What you see is what you pay." },
    { title: "Straight answers", text: "Full specs and honest photos, including the small scratches. Ask anything before you commit." },
];

export default function Home() {
    const cars = getCars();
    const brands = Array.from(new Set(cars.map((car) => car.make))).sort();
    const categories = Array.from(new Set(cars.map((car) => car.category))).sort();
    const featured = [...cars].sort((a, b) => b.price - a.price).slice(0, 3);
    const slides = [...cars].sort((a, b) => b.price - a.price).slice(0, 5);
    const [slide, setSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => setSlide((current) => (current + 1) % slides.length), 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <>
            <Appnav />

            <header className="relative h-[70vh] min-h-[420px] overflow-hidden bg-black">
                {slides.map((car, index) => (
                    <img
                        key={car.id}
                        src={mediaUrl(car.image)}
                        alt={`${car.make} ${car.model}`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === slide ? "opacity-100" : "opacity-0"}`} />
                ))}
                <div className="absolute inset-0 bg-black/55" />
                <div className="relative h-full w-[90%] max-w-3xl m-auto flex flex-col items-center justify-center text-center text-white">
                    <p className="text-sm tracking-wide uppercase opacity-80">Basuniny Car</p>
                    <h1 className="mt-2 text-[32px] sm:text-[56px] font-bold leading-tight">Find your next car</h1>
                    <p className="mt-4 text-[15px] sm:text-[19px] opacity-90">
                        A hand-picked list of {cars.length} cars with clear specs, honest photos and a price you can read at a glance.
                    </p>
                    <p className="mt-4 text-[13px] sm:text-sm opacity-75">
                        Now showing: {slides[slide].make} {slides[slide].model} · {formatPrice(slides[slide].price)}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <Link to="/product" className="btn btn-primary">Browse cars</Link>
                        <Link to="/profile" className="btn btn-outline text-white border-white hover:bg-white hover:text-black">My profile</Link>
                    </div>
                    <div className="mt-6 flex items-center gap-2">
                        {slides.map((car, index) => (
                            <button
                                key={car.id}
                                type="button"
                                onClick={() => setSlide(index)}
                                aria-label={`Show ${car.make} ${car.model}`}
                                aria-current={index === slide ? "true" : undefined}
                                className={`h-2 rounded-full transition-all ${index === slide ? "w-6 bg-white" : "w-2 bg-white/50"}`} />
                        ))}
                    </div>
                </div>
            </header>

            <section className="w-[90%] m-auto mt-12">
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-base-200 rounded-box py-5">
                        <p className="text-[26px] font-semibold">{cars.length}</p>
                        <p className="text-sm opacity-70">Cars in stock</p>
                    </div>
                    <div className="bg-base-200 rounded-box py-5">
                        <p className="text-[26px] font-semibold">{brands.length}</p>
                        <p className="text-sm opacity-70">Brands</p>
                    </div>
                    <div className="bg-base-200 rounded-box py-5">
                        <p className="text-[26px] font-semibold">{categories.length}</p>
                        <p className="text-sm opacity-70">Categories</p>
                    </div>
                </div>
            </section>

            <section className="w-[90%] m-auto mt-12">
                <h2 className="text-[24px] font-semibold">Shop by brand</h2>
                <div className="flex flex-wrap gap-2 mt-4">
                    {brands.map((brand) => (
                        <Link
                            key={brand}
                            to={`/product?q=${encodeURIComponent(brand)}`}
                            className="btn btn-sm btn-outline">
                            {brand}
                        </Link>
                    ))}
                </div>
            </section>

            <section className="w-[90%] m-auto mt-12">
                <div className="flex items-end justify-between gap-4">
                    <h2 className="text-[24px] font-semibold">Top of the range</h2>
                    <Link to="/product" className="link link-hover text-sm">See all cars</Link>
                </div>
                <div className="grid gap-5 mt-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {featured.map((car) => (
                        <Link key={car.id} to="/product" className="card bg-base-100 shadow-sm h-full">
                            <figure>
                                <img src={mediaUrl(car.image)} alt={`${car.make} ${car.model}`} className="w-full aspect-[3/2] object-cover" />
                            </figure>
                            <div className="card-body">
                                <h3 className="card-title">{car.make} {car.model}</h3>
                                <p className="text-sm opacity-70">{car.year} · {car.category}</p>
                                <p className="text-[19px] font-semibold">{formatPrice(car.price)}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="w-[90%] m-auto mt-12 mb-14">
                <h2 className="text-[24px] font-semibold">Why buy from Basuniny</h2>
                <div className="grid gap-4 mt-5 grid-cols-1 sm:grid-cols-3">
                    {features.map((item) => (
                        <div key={item.title} className="bg-base-200 rounded-box p-6">
                            <h3 className="text-[18px] font-semibold">{item.title}</h3>
                            <p className="mt-2 text-sm opacity-80">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}
