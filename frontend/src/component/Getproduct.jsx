import { useEffect, useMemo, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useCartstore } from "../store/CartStore"
import { getCars, mediaUrl, formatPrice } from "../api"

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
            <div className="container w-[90%] m-auto mt-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => { setQuery(event.target.value); setPage(1); }}
                        placeholder="Search by make, model, year or keyword"
                        aria-label="Search cars"
                        className="input input-bordered w-full md:max-w-sm" />
                    <p className="text-sm opacity-70">
                        {filtered.length === cars.length
                            ? `${cars.length} cars`
                            : `${filtered.length} of ${cars.length} cars`}
                    </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                    {categories.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => pickCategory(item)}
                            className={`btn btn-sm ${category === item ? "btn-primary" : "btn-outline"}`}>
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            <div className="container grid gap-4 w-[90%] m-auto mt-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {
                    visible.map((car) => (
                        <div key={car.id} className="card bg-base-100 shadow-sm h-full">
                            <figure>
                                <img
                                    src={mediaUrl(car.image)}
                                    alt={`${car.make} ${car.model}`}
                                    className="w-full aspect-[3/2] object-cover" />
                            </figure>
                            <div className="card-body p-4">
                                <div className="flex items-start justify-between gap-2">
                                    <h2 className="card-title text-[16px] leading-snug">{car.make} {car.model}</h2>
                                    <span className="badge badge-outline badge-sm shrink-0">{car.category}</span>
                                </div>
                                <p className="text-xs opacity-70">{car.year} · {car.specs.join(" · ")}</p>
                                <p className="text-[17px] font-semibold">{formatPrice(car.price)}</p>
                                <div className="card-actions justify-end mt-auto">
                                    <button type="button" className="btn btn-primary btn-sm" onClick={() => { add(car); navigate("/cart"); }}>Buy Now</button>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>

            {visible.length === 0 && (
                <p className="w-[90%] m-auto mt-6 text-center opacity-70">
                    No cars match your search.
                </p>
            )}

            {pageCount > 1 && (
                <div className="container w-[90%] m-auto mt-8 mb-10 flex flex-wrap items-center justify-center gap-2">
                    <button
                        type="button"
                        onClick={() => setPage(current - 1)}
                        disabled={current === 1}
                        className="btn btn-sm btn-outline">
                        Prev
                    </button>
                    {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                        <button
                            key={number}
                            type="button"
                            onClick={() => setPage(number)}
                            aria-current={number === current ? "page" : undefined}
                            className={`btn btn-sm ${number === current ? "btn-primary" : "btn-outline"}`}>
                            {number}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={() => setPage(current + 1)}
                        disabled={current === pageCount}
                        className="btn btn-sm btn-outline">
                        Next
                    </button>
                </div>
            )}
        </>
    )
}
