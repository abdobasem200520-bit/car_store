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

            <header className="relative h-[72vh] min-h-[440px] overflow-hidden bg-[#1a1a1a]">
                {slides.map((car, index) => (
                    <img
                        key={car.id}
                        src={mediaUrl(car.image)}
                        alt={`${car.make} ${car.model}`}
                        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${index === slide ? "opacity-100" : "opacity-0"}`} />
                ))}
                <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/92 via-[#141414]/70 to-[#141414]/25" />
                <div className="container-app relative flex h-full flex-col justify-center">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fd6f00]">Basuniny Car</p>
                    <h1 className="hero-title mt-3 max-w-2xl text-[34px] font-extrabold leading-[1.08] sm:text-[54px]">
                        Find your next car
                    </h1>
                    <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-[18px]">
                        A hand-picked list of {cars.length} cars with clear specs, honest photos and a price you can read at a glance.
                    </p>
                    <p className="mt-5 text-[13px] text-white/60">
                        Now showing: <span className="font-semibold text-white/85">{slides[slide].make} {slides[slide].model}</span> · {formatPrice(slides[slide].price)}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Link to="/product" className="btn-app">Browse cars</Link>
                        <Link to="/profile" className="btn-app btn-nav-outline">My profile</Link>
                    </div>
                    <div className="mt-9 flex items-center gap-2">
                        {slides.map((car, index) => (
                            <button
                                key={car.id}
                                type="button"
                                onClick={() => setSlide(index)}
                                aria-label={`Show ${car.make} ${car.model}`}
                                aria-current={index === slide ? "true" : undefined}
                                className={`h-1.5 rounded-full transition-all ${index === slide ? "w-8 bg-[#fd6f00]" : "w-3 bg-white/40 hover:bg-white/70"}`} />
                        ))}
                    </div>
                </div>
            </header>

            <section className="container-app relative z-10 -mt-10">
                <div className="grid grid-cols-3 gap-3 sm:gap-6">
                    <div className="stat-app shadow-xl">
                        <p className="n">{cars.length}</p>
                        <p className="l">Cars in stock</p>
                    </div>
                    <div className="stat-app shadow-xl">
                        <p className="n">{brands.length}</p>
                        <p className="l">Brands</p>
                    </div>
                    <div className="stat-app shadow-xl">
                        <p className="n">{categories.length}</p>
                        <p className="l">Categories</p>
                    </div>
                </div>
            </section>

            <section className="container-app mt-20">
                <p className="eyebrow">Browse</p>
                <h2 className="section-title mt-2">Shop by brand</h2>
                <div className="rule"></div>
                <div className="mt-6 flex flex-wrap gap-2">
                    {brands.map((brand) => (
                        <Link key={brand} to={`/product?q=${encodeURIComponent(brand)}`} className="chip">
                            {brand}
                        </Link>
                    ))}
                </div>
            </section>

            <section className="container-app mt-20">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="eyebrow">Selected</p>
                        <h2 className="section-title mt-2">Top of the range</h2>
                        <div className="rule"></div>
                    </div>
                    <Link to="/product" className="text-sm font-semibold text-[#fd6f00] hover:text-[#141414]">See all cars →</Link>
                </div>
                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {featured.map((car) => (
                        <Link key={car.id} to="/product" className="card-app group block">
                            <div className="overflow-hidden">
                                <img
                                    src={mediaUrl(car.image)}
                                    alt={`${car.make} ${car.model}`}
                                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                            </div>
                            <div className="p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-[17px] font-bold leading-snug">{car.make} {car.model}</h3>
                                    <span className="badge-app shrink-0">{car.category}</span>
                                </div>
                                <p className="mt-1 text-[13px] text-[#959595]">{car.year}</p>
                                <p className="price mt-3 text-[19px]">{formatPrice(car.price)}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="container-app mt-20">
                <p className="eyebrow">Why us</p>
                <h2 className="section-title mt-2">Why buy from Basuniny</h2>
                <div className="rule"></div>
                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-3">
                    {features.map((item) => (
                        <div key={item.title} className="card-app p-6">
                            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#262626] text-[#fd6f00]">
                                <span className="text-[18px] font-extrabold">✓</span>
                            </div>
                            <h3 className="text-[17px] font-bold">{item.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#959595]">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="container-app mt-20">
                <div className="rounded-2xl bg-[#1a1a1a] px-6 py-12 text-center sm:px-12">
                    <h2 className="text-[26px] font-extrabold text-white sm:text-[32px]">Ready to pick one?</h2>
                    <p className="mx-auto mt-3 max-w-lg text-sm text-white/70 sm:text-base">
                        Browse all {cars.length} cars, filter by category and place a demo order in a couple of minutes.
                    </p>
                    <Link to="/product" className="btn-app mt-7">Open the catalogue</Link>
                </div>
            </section>
        </>
    )
}
