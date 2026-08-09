import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await api.post("/login", {
    username: username,
    password: password,
});

            localStorage.setItem(
                "token",
                response.data.access_token
            );

            navigate("/");
        } catch (error) {
            console.error("Login error:", error);

            setError(
                error.response?.data?.detail ||
                "Invalid username or password"
            );
        }
    };

return (
    <div className="auth-page">
        <div className="auth-card">

            <div className="auth-logo">
                💰
            </div>

            <h1>Budget Saathi</h1>

            <p className="auth-subtitle">
                Welcome back
            </p>

            <p className="auth-description">
                Manage your expenses and stay on top of your budget.
            </p>

            <form onSubmit={handleLogin}>

                <div className="form-group">
                    <label>Username</label>

                    <input
                        type="text"
                        value={username}
                        onChange={(e) =>
                            setUsername(e.target.value)
                        }
                        placeholder="Enter your username"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        placeholder="Enter your password"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="auth-button"
                >
                    Login
                </button>

            </form>

            {error && (
                <p className="auth-error">
                    {error}
                </p>
            )}

            <div className="auth-register">
                <span>Don't have an account?</span>

                <button
                    type="button"
                    onClick={() => navigate("/register")}
                >
                    Register
                </button>
            </div>

        </div>
    </div>
);
}

export default Login;