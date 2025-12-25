import React from "react";

const Signin = ({setToggle}) => {
  return (
    <div className="min-h-screen flex items-center justify-start bg-black text-white">
      {/* Left section with form */}
      <div className="w-full max-w-md ml-24">
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-semibold">Welcome back</h1>
          <p className="text-sm text-gray-400 mt-1">Sign in to continue</p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent border-b border-gray-600 focus:border-gray-200 focus:outline-none py-2 text-sm"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-transparent border-b border-gray-600 focus:border-gray-200 focus:outline-none py-2 text-sm"
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="accent-white bg-transparent"
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              className="hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Sign in button */}
          <button
            type="submit"
            className="w-full bg-white text-black font-medium py-2.5 rounded-md text-sm hover:bg-gray-200 transition-colors"
          >
            Sign In
          </button>
        </form>

        {/* Footer: Sign up */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Don&apos;t have an account?{" "}
          <button onClick={()=> setToggle((prev)=!prev)}  className="text-white font-medium hover:underline">
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signin;
