import { getCars, mediaUrl, formatPrice } from "../api"

export default function Getproduct() {
    const cars = getCars();

    return (
        <>
            <div className="container grid gap-5 w-[90%] m-auto mt-6 mb-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {
                    cars.map((car) => (
                        <div key={car.id} className="card bg-base-100 shadow-sm h-full">
                            <figure>
                                <img
                                    src={mediaUrl(car.image)}
                                    alt={`${car.make} ${car.model}`}
                                    className="w-full aspect-[3/2] object-cover" />
                            </figure>
                            <div className="card-body">
                                <div className="flex items-start justify-between gap-3">
                                    <h2 className="card-title">{car.make} {car.model}</h2>
                                    <span className="badge badge-outline">{car.category}</span>
                                </div>
                                <p className="text-sm opacity-70">{car.year} · {car.specs.join(" · ")}</p>
                                <p>{car.description}</p>
                                <p className="text-[20px] font-semibold">{formatPrice(car.price)}</p>
                                <div className="card-actions justify-end mt-auto">
                                    <button className="btn btn-primary">Buy Now</button>
                                </div>
                            </div>
                        </div>
                    ))
                }

            </div>

        </>
    )
}
