"use client";

import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../../lib/features/auth/loginAndLogoutSlice';
import { useRouter } from 'next/navigation';
import Image from "next/image";
import { useState } from 'react';

export default function SignupCard() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user, isAuthenticated } = useSelector((state) => state.user);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    
    dispatch(login({  email , password}));
    
    if (email==="dhiaman@gmail.com" && password==="54321") {
      router.push('/offers/complete_serveys');
    }
    else{
      router.push('/login');
      alert('Please enter correct email and password.');
    }
   
    
  };

  return (
    <div className="max-w-md w-[360px] p-4 mx-auto bg-white rounded-3xl z-[1]">
      <h2 className="text-2xl font-semibold text-center mb-4">Welcome back!</h2>

      <div className="space-y-3 mb-4">
        <button className="flex items-center w-full border rounded-md px-4 py-2 hover:bg-gray-50" style={{ borderColor: "rgb(234, 234, 234)" }}>
          <Image src="/images/google.png" alt="Google" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">Sign up with Google</span>
        </button>

        <button className="flex items-center w-full border rounded-md px-4 py-2 hover:bg-gray-50" style={{ borderColor: "rgb(234, 234, 234)" }}>
          <Image src="/images/facebook.png" alt="Facebook" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">Sign up with Facebook</span>
        </button>
      </div>

      <div className="flex items-center mb-4">
        <div className="flex-grow h-px bg-gray-200" />
        <span className="mx-2 text-sm text-gray-400">or</span>
        <div className="flex-grow h-px bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="email"
          type="email"
          placeholder="Email Address"
          className="w-full border rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
          style={{ borderColor: "rgb(234, 234, 234)" }}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full border rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
          style={{ borderColor: "rgb(234, 234, 234)" }}
        />

        {error && <p className="text-sm text-center text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full text-white font-semibold py-3 mt-5 rounded-full transition"
          style={{ backgroundColor: "rgb(236, 42, 77)" }}
        >
          Continue
        </button>
      </form>

      {/* {isAuthenticated && (
        <p className="text-green-600 mt-4 text-center">Logged in as {user.name}</p>
      )} */}
    </div>
  );
}
