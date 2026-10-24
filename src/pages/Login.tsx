import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if ("" === email || "" === password) {
      setErrorMessage("Please fill in all fields");
  
      return;
    } 
    if (!email.includes("@") || !email.includes(".")) {
setErrorMessage("Please enter a valid email address");
return;
    }
   
    navigate("/"); }

  return (

    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F5E8D4]">
      <h1 className=" text-3xl font-bold absolute top-10 ">Travel Planning app</h1>
      <h2 className="text-3xl font-bold">Log-in to your account</h2>

<div className="flex flex-col gap-6 mt-4 rounded-lg bg-white p-8 w-100">

<label className="font-semibold text-lg"> Email:</label>
      <input className=" rounded border p-3 text-lg"
    
        type="email"
        id="email"
        placeholder="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
     
      />



<label className="font-semibold text-lg">Password: </label>
      <input className="rounded border p-3 text-lg"
        type="password"
        id="password"
        placeholder="Password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />


{errorMessage && <p className="text-red-500">{errorMessage}</p>}
      <button className = "self-center rounded border p-1 px-6 py-2"onClick={handleLogin}>Login</button>

      {/* Link it to what renuka titles the register page */}

      <p>Don't have an account?<Link to="/register" className="underline "> Register here</Link> </p>
    </div>
    </div>
  );
};

export default Login;
