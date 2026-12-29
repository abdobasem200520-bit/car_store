import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Appnav from "../component/Appnav";
import { registerUser } from "../lib/auth";
import { useAuthstore } from "../store/Authsotre";

export default function Register() {
    const { setUser } = useAuthstore();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const submit = async (event) => {
        event.preventDefault();
        setError("");
        setBusy(true);
        try {
            const user = await registerUser(form);
            setUser(user);
            navigate("/profile");
        } catch (problem) {
            setError(problem.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <>
            <Appnav />
            <form onSubmit={submit} className="container-app max-w-md py-14">
                <fieldset className="card-app p-7">
                    <p className="eyebrow">Account</p>
                    <h1 className="section-title mt-2 mb-6">Create account</h1>

                    <label className="mb-1.5 block text-[13px] font-semibold text-[#959595]" htmlFor="register-name">Name</label>
                    <input
                        id="register-name"
                        type="text"
                        required
                        className="input-app"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(event) => setForm({ ...form, name: event.target.value })} />

                    <label className="mt-4 mb-1.5 block text-[13px] font-semibold text-[#959595]" htmlFor="register-email">Email</label>
                    <input
                        id="register-email"
                        type="email"
                        required
                        className="input-app"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(event) => setForm({ ...form, email: event.target.value })} />

                    <label className="mt-4 mb-1.5 block text-[13px] font-semibold text-[#959595]" htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
                        type="password"
                        required
                        className="input-app"
                        placeholder="At least 6 characters"
                        value={form.password}
                        onChange={(event) => setForm({ ...form, password: event.target.value })} />

                    {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}

                    <button type="submit" className="btn-app mt-6 w-full" disabled={busy}>
                        {busy ? "Creating account..." : "Create account"}
                    </button>

                    <p className="mt-5 text-sm text-[#959595]">
                        Already have an account? <Link to="/login" className="font-semibold text-[#fd6f00] hover:text-[#141414]">Login</Link>
                    </p>
                </fieldset>
            </form>
        </>
    );
}
