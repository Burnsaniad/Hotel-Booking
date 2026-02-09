'use client'
import { signIn } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

const SocialLogins = ({mode}) => {
  const handleAuth = (e) => {
    signIn('google', {callbackUrl: 'http://localhost:3000'})
  }
  return (
    <div className="space-y-4">

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-[1px] bg-gray-200" />
        <span className="text-xs text-gray-400">OR</span>
        <div className="flex-1 h-[1px] bg-gray-200" />
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-4">

        <button className="py-2 border rounded-xl flex items-center gap-2 justify-center hover:bg-gray-50 transition">
          <Image src="/fb.png" alt="facebook" width={24} height={24} />
          <span className="text-sm">Facebook</span>
        </button>

        <button className="py-2 border rounded-xl flex items-center gap-2 justify-center hover:bg-gray-50 transition"
        onClick={handleAuth}>
          <Image src="/google.png" alt="google" width={24} height={24} />
          <span className="text-sm">Google</span>
        </button>

      </div>

      <p className="text-center text-sm text-gray-500">
        Don’t have an account?{" "}
        <span className="text-indigo-600 hover:underline cursor-pointer">
          {mode === 'register' ? (<Link className="underline" href="/login">Login</Link>) : (<Link className="underline" href="/register">Register</Link>)}
        </span>
      </p>

    </div>
  );
};

export default SocialLogins;
