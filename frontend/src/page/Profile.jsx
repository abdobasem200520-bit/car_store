import { Link } from "react-router-dom";
import Appnav from "../component/Appnav";
import { getCars } from "../api";

export default function Profile() {
    const cars = getCars();
    const brands = new Set(cars.map((car) => car.make)).size;
    const categories = new Set(cars.map((car) => car.category)).size;

    return (
        <>
            <Appnav />
            <div className="w-[90%] max-w-2xl m-auto mt-10 mb-16">
                <div className="card bg-base-100 shadow-sm">
                    <div className="card-body">
                        <div className="flex items-center gap-4">
                            <div className="avatar avatar-placeholder">
                                <div className="w-16 rounded-full bg-[#C5A059] text-white">
                                    <span className="text-[22px]">BC</span>
                                </div>
                            </div>
                            <div>
                                <h1 className="text-[24px] font-semibold">Basuniny Customer</h1>
                                <p className="text-sm opacity-70">Guest account · Cairo, Egypt</p>
                            </div>
                        </div>

                        <div className="divider"></div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                            <div className="bg-base-200 rounded-box py-4">
                                <p className="text-[20px] font-semibold">{cars.length}</p>
                                <p className="text-xs opacity-70">Cars available</p>
                            </div>
                            <div className="bg-base-200 rounded-box py-4">
                                <p className="text-[20px] font-semibold">{brands}</p>
                                <p className="text-xs opacity-70">Brands</p>
                            </div>
                            <div className="bg-base-200 rounded-box py-4">
                                <p className="text-[20px] font-semibold">{categories}</p>
                                <p className="text-xs opacity-70">Categories</p>
                            </div>
                        </div>

                        <div className="mt-4 text-sm opacity-80">
                            <p><span className="opacity-60">Email:</span> guest@basuniny.demo</p>
                            <p><span className="opacity-60">Member since:</span> 2026</p>
                            <p><span className="opacity-60">Saved cars:</span> none yet</p>
                        </div>

                        <p className="mt-4 text-sm opacity-70">
                            This live demo runs on static data, so accounts and sign-in are switched off.
                            Your profile is here to show where it will live once the Strapi backend is connected.
                        </p>

                        <div className="card-actions justify-end mt-4">
                            <Link to="/product" className="btn btn-primary">Browse cars</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
