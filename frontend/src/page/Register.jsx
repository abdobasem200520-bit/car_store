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
            <form onSubmit={submit} className="w-[90%] max-w-md m-auto mt-10 mb-16">
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-6">
                    <legend className="fieldset-legend">Register</legend>

                    <label className="label" htmlFor="register-name">Name</label>
                    <input
                        id="register-name"
                        type="text"
                        required
                        className="input w-full"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(event) => setForm({ ...form, name: event.target.value })} />

                    <label className="label" htmlFor="register-email">Email</label>
                    <input
                        id="register-email"
                        type="email"
                        required
                        className="input w-full"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(event) => setForm({ ...form, email: event.target.value })} />

                    <label className="label" htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
                        type="password"
                        required
                        className="input w-full"
                        placeholder="At least 6 characters"
                        value={form.password}
                        onChange={(event) => setForm({ ...form, password: event.target.value })} />

                    {error && <p className="text-error text-sm mt-3">{error}</p>}

                    <button type="submit" className="btn btn-primary mt-5" disabled={busy}>
                        {busy ? "Creating account..." : "Create account"}
                    </button>

                    <p className="text-sm mt-4 opacity-80">
                        Already have an account? <Link to="/login" className="link link-hover">Login</Link>
                    </p>
                </fieldset>
            </form>
        </>
    );
}
