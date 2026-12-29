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
            <form onSubmit={submit} className="container-app max-w-md py-14">
                <fieldset className="card-app p-7">
                    <p className="eyebrow">Account</p>
                    <h1 className="section-title mt-2 mb-6">Login</h1>

                    <label className="mb-1.5 block text-[13px] font-semibold text-[#959595]" htmlFor="login-email">Email</label>
                    <input
                        id="login-email"
                        type="email"
                        required
                        className="input-app"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(event) => setForm({ ...form, email: event.target.value })} />

                    <label className="mt-4 mb-1.5 block text-[13px] font-semibold text-[#959595]" htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        type="password"
                        required
                        className="input-app"
                        placeholder="Password"
                        value={form.password}
                        onChange={(event) => setForm({ ...form, password: event.target.value })} />

                    {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}

                    <button type="submit" className="btn-app mt-6 w-full" disabled={busy}>
                        {busy ? "Signing in..." : "Login"}
                    </button>

                    <p className="mt-5 text-sm text-[#959595]">
                        No account yet? <Link to="/register" className="font-semibold text-[#fd6f00] hover:text-[#141414]">Create one</Link>
                    </p>
                </fieldset>
            </form>
        </>
    );
}
