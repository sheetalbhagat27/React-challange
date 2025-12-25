import React from "react";

const Signup = ({setToggle}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* Card */}
      <div className="w-full max-w-md px-8 py-10 bg-black/40 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-sm">
        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold">Create account</h1>
          <p className="text-sm text-gray-400 mt-1">
            Sign up to get started
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm mb-2 text-gray-300">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-transparent border-b border-gray-600 focus:border-white focus:outline-none py-2 text-sm"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm mb-2 text-gray-300">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent border-b border-gray-600 focus:border-white focus:outline-none py-2 text-sm"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm mb-2 text-gray-300">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full bg-transparent border-b border-gray-600 focus:border-white focus:outline-none py-2 text-sm"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm mb-2 text-gray-300">
              Confirm password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full bg-transparent border-b border-gray-600 focus:border-white focus:outline-none py-2 text-sm"
            />
          </div>

          {/* Terms + optional checkbox */}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="accent-white bg-transparent"
              />
              <span>I agree to the Terms & Privacy</span>
            </label>
          </div>

          {/* Button */}
          <button  
            type="submit"
            className="w-full mt-2 bg-white text-black font-medium py-2.5 rounded-full text-sm hover:bg-gray-200 transition-colors"
          >
            Sign up
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <button onClick={()=> setToggle((prev)=!prev)}  className="text-white underline-offset-4 hover:underline">
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;
