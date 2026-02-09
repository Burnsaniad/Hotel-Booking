'use client'
import { login } from "@/app/actions";
import { useState } from "react";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const [error, setError] = useState(null);
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const response = await login(formData);
    if (response?.error) {
      setError(response.error);
    } else {
      router.push("/");
    }
  };
  return (
    <>
      {error && (
        <div
          className="mb-4 p-4 text-sm text-red-700 bg-red-100 rounded-lg"
          role="alert"
        >
          {error}
        </div>
      )}
      <form className="space-y-4" onSubmit={onSubmit}>
        {/* Email */}
        <div className="flex flex-col">
          <label className="text-sm text-gray-500 mb-1">Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label className="text-sm text-gray-500 mb-1">Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex justify-end text-sm text-indigo-600 hover:underline cursor-pointer">
          Forgot password?
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:opacity-90 transition"
        >
          Sign In
        </button>
      </form>
    </>
  );
};

export default LoginForm;
