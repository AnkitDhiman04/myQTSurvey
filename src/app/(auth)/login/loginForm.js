"use client";

import Image from "next/image";

export default function SignupCard() {
 

  return (
    <div className="max-w-md w-[360px] p-4 mx-auto bg-white rounded-3xl z-[1]">
        
      
      <h2 className="text-2xl font-semibold text-center mb-4">Welcome back!</h2>

      <div className="space-y-3 mb-4">
        <button className="flex items-center w-full border rounded-md px-4 py-2 hover:bg-gray-50" style={{borderColor:"rgb(234, 234, 234)"}}>
          <Image src="/images/google.png" alt="Google" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">
            Sign up with Google
          </span>
        </button>

        <button className="flex items-center w-full border rounded-md px-4 py-2 hover:bg-gray-50" style={{borderColor:"rgb(234, 234, 234)"}}>
          <Image src="/images/facebook.png" alt="Facebook" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">
            Sign up with Facebook
          </span>
        </button>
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
          className="w-full text-white font-semibold py-3 mt-5 rounded-full transition"
          style={{ backgroundColor: "rgb(236, 42, 77)" }}
        >
          Continue
        </button>

        
      </form>
    </div>
  );
}
