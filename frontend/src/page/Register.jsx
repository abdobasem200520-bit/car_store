import Appnav from "../component/Appnav";

export default function Register() {
    return (
        <>
            <Appnav />
            <div className="container w-[90%] m-auto mt-8">
                <div className="bg-base-200 border-base-300 rounded-box w-full max-w-md border p-6 m-auto">
                    <h2 className="text-[22px] mb-2">Register</h2>
                    <p className="opacity-80">
                        This live demo runs on static data, so accounts and sign-up are switched off.
                        The full project with the Strapi backend lives on GitHub.
                    </p>
                </div>
            </div>
        </>
    );
}
