import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type LoginProps = {
  onLogin: () => void;
};

const Login = ({ onLogin }: LoginProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setErrorMessage("");

    if ("" === email || "" === password) {
      setErrorMessage("Please fill in all fields");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setErrorMessage("Please enter a valid email address");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const result = await response.json();
      

      if (!response.ok) {
        setErrorMessage(result.message || "Login failed");
        return;
      }

      onLogin();
      navigate("/");
    } catch (error) {
      console.error("Login request failed", error);
      setErrorMessage("Unable to log in, please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F5E8D4]">
      <div className=" flex flex-col gap-4 mt-4 rounded-lg bg-white p-8 w-100">
        <h2 className="text-2xl text-center font-bold ">
          Log-in to your account
        </h2>

        <label className="font-semibold text-lg text-center -mb-2">
          {" "}
          Email address
        </label>
        <input
          className=" rounded border p-3 text-lg"
          type="email"
          id="email"
          placeholder="you@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="font-semibold text-lg text-center -mb-2 ">
          Password
        </label>
        <input
          className="rounded border p-3 text-lg"
          type="password"
          id="password"
          placeholder="Enter your password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        <button
          className=" font-semibold self-center rounded border p-1 px-6 py-2 bg-[#F5E8D4]"
          onClick={handleLogin}
        >
          Login
        </button>

        {/* Link it to what renuka titles the register page */}

        <p className="text-center">
          Don't have an account?{" "}
          <Link to="/Signin" className="underline ">
            Register here
          </Link>{" "}
        </p>
      </div>
    </div>
  );
};

export default Login;
