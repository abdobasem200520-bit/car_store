import { useEffect, useMemo, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { getCars, mediaUrl, formatPrice } from "../api"
import { useCartstore } from "../store/CartStore"

const PAGE_SIZE = 9;

export default function Getproduct() {
    const cars = getCars();
    const [searchParams] = useSearchParams();
    const { add } = useCartstore();
    const navigate = useNavigate();
    const [query, setQuery] = useState(searchParams.get("q") || "");
    const [category, setCategory] = useState("All");
    const [page, setPage] = useState(1);

    useEffect(() => {
        setQuery(searchParams.get("q") || "");
        setPage(1);
    }, [searchParams]);

    const categories = useMemo(
        () => ["All", ...Array.from(new Set(cars.map((car) => car.category))).sort()],
        [cars]
    );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return cars.filter((car) => {
            if (category !== "All" && car.category !== category) return false;
            if (!q) return true;
            return [car.make, car.model, car.category, car.year, car.description]
                .join(" ")
                .toLowerCase()
                .includes(q);
        });
    }, [cars, query, category]);

    const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const current = Math.min(page, pageCount);
    const start = (current - 1) * PAGE_SIZE;
    const visible = filtered.slice(start, start + PAGE_SIZE);

    const pickCategory = (value) => {
        setCategory(value);
        setPage(1);
    };

    return (
        <>
            <div className="container-app mt-12">
                <p className="eyebrow">Catalogue</p>
                <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
                    <h1 className="section-title">All cars</h1>
                    <p className="text-sm font-semibold text-[#959595]">
                        {filtered.length === cars.length ? `${cars.length} cars` : `${filtered.length} of ${cars.length} cars`}
                    </p>
                </div>
                <div className="rule"></div>

                <div className="mt-7">
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => { setQuery(event.target.value); setPage(1); }}
                        placeholder="Search by make, model, year or keyword"
                        aria-label="Search cars"
                        className="input-app md:max-w-md" />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                    {categories.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => pickCategory(item)}
                            className={`chip ${category === item ? "chip-active" : ""}`}>
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            <div className="container-app mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {visible.map((car) => (
                    <article key={car.id} className="card-app flex h-full flex-col">
                        <div className="overflow-hidden">
                            <img
                                src={mediaUrl(car.image)}
                                alt={`${car.make} ${car.model}`}
                                className="aspect-[3/2] w-full object-cover" />
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                            <div className="flex items-start justify-between gap-2">
                                <h2 className="text-[16px] font-bold leading-snug">{car.make} {car.model}</h2>
                                <span className="badge-app shrink-0">{car.category}</span>
                            </div>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-[#959595]">
                                {car.year} · {car.specs.join(" · ")}
                            </p>
                            <p className="price mt-3 text-[17px]">{formatPrice(car.price)}</p>
                            <div className="mt-auto pt-4">
                                <button
                                    type="button"
                                    className="btn-app w-full py-2 text-[14px]"
                                    onClick={() => { add(car); navigate("/cart"); }}>
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {visible.length === 0 && (
                <p className="container-app mt-10 text-center text-[#959595]">
                    No cars match your search.
                </p>
            )}

            {pageCount > 1 && (
                <div className="container-app mt-12 flex flex-wrap items-center justify-center gap-2">
                    <button type="button" onClick={() => setPage(current - 1)} disabled={current === 1} className="pager px-4">
                        Prev
                    </button>
                    {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                        <button
                            key={number}
                            type="button"
                            onClick={() => setPage(number)}
                            aria-current={number === current ? "page" : undefined}
                            className={`pager ${number === current ? "pager-active" : ""}`}>
                            {number}
                        </button>
                    ))}
                    <button type="button" onClick={() => setPage(current + 1)} disabled={current === pageCount} className="pager px-4">
                        Next
                    </button>
                </div>
            )}
        </>
    )
}
