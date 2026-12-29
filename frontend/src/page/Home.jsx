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
                        <Link to="/profile" className="btn btn-outline border-[#e2a23c] text-[#e2a23c] hover:bg-[#e2a23c] hover:text-[#10233f] hover:border-[#e2a23c]">My profile</Link>
                    </div>
                    <div className="mt-8 flex items-center gap-2">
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

            <section className="w-[90%] max-w-6xl m-auto -mt-10 relative z-10">
                <div className="grid grid-cols-3 gap-3 sm:gap-5 text-center">
                    <div className="bg-[#10233f] text-white rounded-box py-6 shadow-xl">
                        <p className="text-[30px] sm:text-[36px] font-bold stat-number">{cars.length}</p>
                        <p className="text-xs sm:text-sm text-white/70 mt-1">Cars in stock</p>
                    </div>
                    <div className="bg-[#10233f] text-white rounded-box py-6 shadow-xl">
                        <p className="text-[30px] sm:text-[36px] font-bold stat-number">{brands.length}</p>
                        <p className="text-xs sm:text-sm text-white/70 mt-1">Brands</p>
                    </div>
                    <div className="bg-[#10233f] text-white rounded-box py-6 shadow-xl">
                        <p className="text-[30px] sm:text-[36px] font-bold stat-number">{categories.length}</p>
                        <p className="text-xs sm:text-sm text-white/70 mt-1">Categories</p>
                    </div>
                </div>
            </section>

            <section className="w-[90%] max-w-6xl m-auto mt-16">
                <h2 className="text-[24px] font-semibold">Shop by brand</h2>
                <div className="mt-2 h-1 w-16 rounded bg-[#e2a23c]"></div>
                <div className="flex flex-wrap gap-2 mt-4">
                    {brands.map((brand) => (
                        <Link
                            key={brand}
                            to={`/product?q=${encodeURIComponent(brand)}`}
                            className="btn btn-sm bg-[#fdf2dd] border-[#e9d3a6] text-[#8a6320] font-medium hover:bg-[#e2a23c] hover:border-[#e2a23c] hover:text-[#10233f]">
                            {brand}
                        </Link>
                    ))}
                </div>
            </section>

            <section className="w-[90%] max-w-6xl m-auto mt-16">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <h2 className="text-[24px] font-semibold">Top of the range</h2>
                        <div className="mt-2 h-1 w-16 rounded bg-[#e2a23c]"></div>
                    </div>
                    <Link to="/product" className="link link-hover text-sm">See all cars</Link>
                </div>
                <div className="grid gap-5 mt-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {featured.map((car) => (
                        <Link key={car.id} to="/product" className="card bg-white border border-[#e6dfd0] border-t-4 border-t-[#e2a23c] shadow-sm hover:shadow-md transition-shadow h-full">
                            <figure>
                                <img src={mediaUrl(car.image)} alt={`${car.make} ${car.model}`} className="w-full aspect-[3/2] object-cover" />
                            </figure>
                            <div className="card-body">
                                <h3 className="card-title">{car.make} {car.model}</h3>
                                <p className="text-sm text-[#10233f]/60">{car.year} · {car.category}</p>
                                <p className="text-[19px] font-bold text-[#b8791f]">{formatPrice(car.price)}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="w-[90%] max-w-6xl m-auto mt-16 mb-4">
                <h2 className="text-[24px] font-semibold">Why buy from Basuniny</h2>
                <div className="mt-2 h-1 w-16 rounded bg-[#e2a23c]"></div>
                <div className="grid gap-4 mt-5 grid-cols-1 sm:grid-cols-3">
                    {features.map((item) => (
                        <div key={item.title} className="bg-white rounded-box p-6 border border-[#e6dfd0] shadow-sm">
                            <h3 className="text-[18px] font-semibold">{item.title}</h3>
                            <p className="mt-2 text-sm opacity-80">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}
