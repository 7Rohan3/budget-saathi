import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        try {
            await api.post("/register", {
                username,
                email,
                password,
            });

            setMessage("Account created successfully. Please login.");

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error) {
            console.error("Registration error:", error);

            setError(
                error.response?.data?.detail ||
                "Registration failed"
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
                Create your account
            </p>

            <p className="auth-description">
                Start tracking your expenses and manage your budget.
            </p>

            <form onSubmit={handleRegister}>

                <div className="form-group">
                    <label>Username</label>

                    <input
                        type="text"
                        value={username}
                        onChange={(e) =>
                            setUsername(e.target.value)
                        }
                        placeholder="Choose a username"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        placeholder="Enter your email"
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
                        placeholder="Create a password"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="auth-button"
                >
                    Create Account
                </button>

            </form>

            {message && (
                <p
                    style={{
                        color: "#18864b",
                        marginTop: "18px",
                        textAlign: "center",
                    }}
                >
                    {message}
                </p>
            )}

            {error && (
                <p className="auth-error">
                    {error}
                </p>
            )}

            <div className="auth-register">
                <span>Already have an account?</span>

                <button
                    type="button"
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>
            </div>

        </div>
    </div>
);
}

export default Register;