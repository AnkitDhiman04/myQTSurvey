"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SignupCard() {
  const [agree, setAgree] = useState(false);

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl px-[20px] py-[24px]">
      <div className="bg-[rgba(236,42,77,0.05)] text-[rgb(236,42,77)] text-[12px] p-2 rounded-md flex gap-[8px] items-center justify-center mb-4 font-medium">
        <Image src="/images/form-reward.svg" alt="Google" width={20} height={20} className="w-5 h-5" />
        
        Sign Up now and claim your $1 FREE BONUS
      </div>

      <h2 className="text-xl font-semibold text-center mb-4">Join for Free</h2>

      <div className="space-y-3 mb-4">
        <Link href="#" className="flex items-center w-full border rounded-md px-4 py-2 hover:bg-gray-50" style={{borderColor:"rgb(234, 234, 234)"}}>
          <Image src="/images/google.png" alt="Google" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">
            Sign up with Google
          </span>
        </Link>

        <Link href="#" className="flex items-center w-full border rounded-md px-4 py-2 hover:bg-gray-50" style={{borderColor:"rgb(234, 234, 234)"}}>
          <Image src="/images/facebook.png" alt="Facebook" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">
            Sign up with Facebook
          </span>
        </Link>
      </div>

      <div className="flex items-center mb-4">
        <div className="flex-grow h-px bg-gray-200" />
        <span className="mx-2 text-sm text-gray-400">or</span>
        <div className="flex-grow h-px bg-gray-200" />
      </div>

      <form className="space-y-4">
        <input
          type="email"
          placeholder="Email Address"
          className="w-full border rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
          style={{borderColor:"rgb(234, 234, 234)"}}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
          style={{borderColor:"rgb(234, 234, 234)"}}
        />

        <button
          type="submit"
          disabled={!agree}
          className="w-full text-white font-semibold py-2 rounded-full transition"
          style={{ backgroundColor: "rgb(236, 42, 77)" }}
        >
          Create account
        </button>

        {/* Checkbox + Agreement Text */}
        <label className="flex items-start space-x-2 text-xs text-gray-500">
          <input
            type="checkbox"
            checked={agree}
            onChange={() => setAgree(!agree)}
            className="mt-1"
          />
          <span className="text-[#5c5d5d] text-xs font-medium">
            By signing up, you are agreeing to our{" "}
            <Link href="/privacy" className="underline underline-offset-2">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="underline underline-offset-2">
              Terms of Services
            </Link>
            .
          </span>
        </label>
      </form>
    </div>
  );
}
