import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Appnav from "../component/Appnav";
import { loginUser } from "../lib/auth";
import { useAuthstore } from "../store/Authsotre";

export default function Login() {
    const { setUser } = useAuthstore();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const submit = async (event) => {
        event.preventDefault();
        setError("");
        setBusy(true);
        try {
            const user = await loginUser(form);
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
                    <legend className="fieldset-legend">Login</legend>

                    <label className="label" htmlFor="login-email">Email</label>
                    <input
                        id="login-email"
                        type="email"
                        required
                        className="input w-full"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(event) => setForm({ ...form, email: event.target.value })} />

                    <label className="label" htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        type="password"
                        required
                        className="input w-full"
                        placeholder="Password"
                        value={form.password}
                        onChange={(event) => setForm({ ...form, password: event.target.value })} />

                    {error && <p className="text-error text-sm mt-3">{error}</p>}

                    <button type="submit" className="btn btn-primary mt-5" disabled={busy}>
                        {busy ? "Signing in..." : "Login"}
                    </button>

                    <p className="text-sm mt-4 opacity-80">
                        No account yet? <Link to="/register" className="link link-hover">Create one</Link>
                    </p>
                </fieldset>
            </form>
        </>
    );
}
