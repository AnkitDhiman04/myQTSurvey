"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SignupCard() {
  const [agree, setAgree] = useState(false);

  return (
    <div className="max-w-md mx-auto bg-[rgba(255,255,255,0.1)] backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] rounded-2xl px-[20px] py-[24px]">
      <div className="bg-[#e1d9ff] text-[#293072] text-[12px] p-2 rounded-md flex gap-[8px] items-center justify-center mb-4 font-medium">
        <Image src="/images/Group5.svg" alt="Google" width={20} height={20} className="w-5 h-5" />
        
        Sign Up now and claim your $1 FREE BONUS
      </div>

      <h2 className="text-lg md:text-2xl font-semibold text-center mb-4 text-[#293072]">Join for Free</h2>

      <div className="space-y-3 mb-4">
        <Link href="#" className="flex items-center w-full border border-[#29307270] rounded-md px-4 py-2 hover:bg-gray-50" >
          <Image src="/images/google.png" alt="Google" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">
            Sign up with Google
          </span>
        </Link>

        <Link href="#" className="flex items-center w-full border border-[#29307270] rounded-md px-4 py-2 hover:bg-gray-50" >
          <Image src="/images/facebook.png" alt="Facebook" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">
            Sign up with Facebook
          </span>
        </Link>
      </div>

      <div className="flex items-center mb-4">
        <div className="flex-grow h-px bg-[#29307270]" />
        <span className="mx-2 text-sm text-[#29307270]">or</span>
        <div className="flex-grow h-px bg-[#29307270]" />
      </div>

      <form className="space-y-4">
        <input
          type="email"
          placeholder="Email Address"
          className="w-full border border-[#29307270] rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
         
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border border-[#29307270] rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
         
        />

        <button
          type="submit"
          disabled={!agree}
          className="w-full cursor-pointer text-white font-semibold py-2 rounded-full transition bg-[#293072] hover:bg-[#5C3BCF]"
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
