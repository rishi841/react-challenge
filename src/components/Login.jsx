import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addUser } from "../features/authSlice";


const Login = ({ setToggle }) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    // Normally API call here
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));

    if (
      storedUser?.email === data.email &&
      storedUser?.password === data.password
    ) {
      dispatch(addUser(storedUser));
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="w-full max-w-md px-6">

        {/* Title */}
        <h2 className="text-white text-3xl font-semibold mb-1">
          Welcome back
        </h2>
        <p className="text-gray-400 mb-8">Sign in to continue</p>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              {...register("email", {
                required: "Email is required"
              })}
              className="w-full bg-transparent border-b border-gray-600 text-white py-2 focus:outline-none focus:border-white placeholder-gray-500"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters"
                }
              })}
              className="w-full bg-transparent border-b border-gray-600 text-white py-2 focus:outline-none focus:border-white placeholder-gray-500"
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm text-gray-400">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="w-4 h-4 accent-white"
              />
              Remember me
            </label>

            <span className="cursor-pointer hover:text-white">
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded-md font-medium hover:bg-gray-200 transition"
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        <p className="text-gray-400 text-sm text-center mt-6">
          Don&apos;t have an account?{" "}
          <span
            onClick={() => setToggle((p) => !p)}
            className="text-white cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;
