
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function App() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function check() {
        setMessage("");

        if (email === "" || password === "") {
            setMessage("Please fill all fields");
            return;
        }

        var emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailpattern.test(email)) {
            setMessage("Enter a valid email address");
            return;
        }

        if (password.length < 6) {
            setMessage("Password must contain 6 characters");
            return;
        }

        axios.post("https://react-login-n64g.vercel.app/Login", {
            email: email,
            password: password
        })
        .then(function(response) {
            if (response.data.success === true) {
               navigate("/dashboard");
            } else {
                setMessage(response.data.message);
            }
        })
        .catch(function(error) {
            setMessage("Server connection failed");
        });
    }

    return (
        <div className="login-container">
            <div className="login-card">

                <h2>✦ NovaSpace</h2>

                <h1>Welcome Back!</h1>
                <p>Sign in to continue your journey.</p>

                <label>Email Address</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />

                {message && (
                    <p className="error-message">{message}</p>
                )}

                <button onClick={check}>Sign In</button>

            </div>
        </div>
    );
}

export default App;
