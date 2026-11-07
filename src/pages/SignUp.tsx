import { useForm, type SubmitHandler} from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import wisewanderLogo from "../assets/wise-wander-logo.svg";

type SignupFormData = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

function Signin() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignupFormData>();


  const onSubmit: SubmitHandler<SignupFormData> = async (data) => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Signup failed");
      }
      alert(result.message);
      reset();

       
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    }
    
  };
    

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5E8D4] px-4 py-8">   
    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg sm:p-8">
    <h2 className="mb-6 text-2xl text-center font-bold ">Sign UP</h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="font-semibold flex flex-col gap-2">
            <label htmlFor="fullName">Full Name</label>
            <input className="rounded border px-4 py-3 text-lg"
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              aria-invalid={!!errors.fullName}
              {...register("fullName", {
                required: "Full name is required",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters",
                },
              })}
            />
            {errors.fullName && (
              <p className="text-red-500">{errors.fullName.message}</p>
            )}
          </div>

          <div className="font-semibold flex flex-col gap-2">
            <label htmlFor="email">Email Address</label>
            <input className="rounded border px-4 py-3 text-lg"
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="font-semibold flex flex-col gap-2">
            <label htmlFor="password">Password</label>
            <input className="rounded border px-4 py-3 text-lg"
              id="password"
              type="password"
              placeholder="At least 6 characters"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>
          
          <button
            type="submit"
            className = "font-semibold mt-2 w-full rounded-lg bg-[#F5E8D4] px-6 py-3 transition hover:bg-[#EBD6B8]"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Create Account"}
          </button>
        </form>
        <p className="text-center">
          Already have an account?{" "}
          <a href="/login" className="underline">Log in</a>
        </p>

              
      </div>
    </div>
  );
}

export default Signin;