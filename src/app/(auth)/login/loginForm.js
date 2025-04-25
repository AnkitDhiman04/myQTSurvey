"use client";

import { useDispatch, useSelector } from "react-redux";
import {
  login,
  clearError,
} from "../../../lib/reducers/auth/loginAndLogoutSlice";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect } from "react";
import cookies from 'js-cookie';
import {loadUserThunk} from '../../../lib/reducers/auth/loadUserSlice'


export default function LoginCard() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { isAuthenticated, error: loginError } = useSelector((state) => state.user);
  
  

  const handleSubmit = (e) => {
    e.preventDefault();
    const username = e.target.username.value.trim();
    const password = e.target.password.value.trim();
  
    if (!username || !password) {
      alert("Please enter both username and password.");
      return;
    }
  
    dispatch(login({ username, password }))
      
  };
  

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(clearError());
      
      router.push("/offers/complete_serveys");

      dispatch(loadUserThunk())
    }
  }, [isAuthenticated, dispatch, router]);


  return (
    <div className="max-w-md w-[360px] p-4 mx-auto bg-[rgba(255,255,255,0.1)] backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] rounded-3xl z-[1]">
      <h2 className="text-2xl font-semibold text-center mb-4 text-[#293072]">Welcome back!</h2>

      <div className="space-y-3 mb-4">
        <button
          className="flex items-center border-[#29307270] w-full border rounded-md px-4 py-2 hover:bg-gray-50"
        >
          <Image src="/images/google.png" alt="Google" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">
            Sign up with Google
          </span>
        </button>

        <button
          className="flex items-center w-full border rounded-md px-4 py-2 border-[#29307270] hover:bg-gray-50"
        >
          <Image
            src="/images/facebook.png"
            alt="Facebook"
            width={20}
            height={20}
          />
          <span className="mx-auto text-sm font-medium">
            Sign up with Facebook
          </span>
        </button>
      </div>

      <div className="flex items-center mb-4">
        <div className="flex-grow h-px bg-[#29307270]" />
        <span className="mx-2 text-sm text-[#29307270]">or</span>
        <div className="flex-grow h-px bg-[#29307270]" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
           name="username"
          type="text"
          placeholder="Email Address"
          className="w-full border border-[#29307270] rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
          
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full border border-[#29307270] rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
        />

        {loginError && (
          <p className="text-sm text-center text-var(--text-color-red)">{loginError}</p>
        )}

        <button
          type="submit"
          className="w-full text-white font-semibold bg-[#293072] hover:bg-[#5c3bcf] py-3 mt-5 rounded-full transition cursor-pointer"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
