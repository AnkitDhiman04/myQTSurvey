"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { signUp } from "../../../lib/reducers/auth/auth";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { signIn } from "next-auth/react";
import { getUser } from "@/lib/reducers/users/userReducer";
import Cookies from "js-cookie";


export default function SignupForm({ tittle }) {
  const router = useRouter();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.user);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [agree, setAgree] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === "/";

  useEffect(() => {
    if (user) {
      router.push("/welcome");
    }
  }, [router, user]);

  // Handle form submission for manual signup (email & password)
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!agree) {
  //     setError("Please agree to the terms and conditions.");
  //     return;
  //   }

  //   dispatch(signUp({ email, password })).then((res) => {
  //     if (res.payload?.success) {
  //       Cookies.set("token", res.payload?.token, { expires: 1 });
  //       localStorage.setItem("user", JSON.stringify(res.payload?.data));
  //       dispatch(getUser());
  //       router.push("/welcome");
  //     }
  //   });

  // };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!agree) {
    setError("Please agree to the terms and conditions.");
    return;
  }

  try {
    const res = await dispatch(signUp({ email, password }));
    if (res.payload?.success) {
      const userId = res.payload?.data?.response._id; 
      const userEmail = res.payload?.data?.response.email; 

      Cookies.set("token", res.payload?.token, { expires: 1 });
      localStorage.setItem("user", JSON.stringify(res.payload?.data));
      dispatch(getUser());

      // Send verification email
      const verificationLink = `https://qtsurvey.rajeshnagar.site/api/u1/email/verify-email/${userId}`;
      // const verificationLink = `http://localhost:8585/api/u1/email/verify-email/${userId}`;

      await fetch("https://qtsurvey.rajeshnagar.site/api/u1/email/send-verification", {
      // await fetch("http://localhost:8585/api/u1/email/send-verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ to: userEmail, link: verificationLink }),
      })

      router.push("/welcome");
    }
  } catch (err) {
    console.error("Signup error:", err);
    setError("Something went wrong. Please try again.");
  }
};


  // Handle Google login
  const handleGoogleLogin = () => {
    // window.location.href = "https://qtsurvey.rajeshnagar.site/api/u1/auth/google";
    window.location.href = "http://localhost:8585/api/u1/auth/google";
  };

  // Handle Facebook login
  const handleFacebookLogin = () => {
    signIn("facebook"); // Trigger Facebook login via NextAuth
  };

  return (
    <div className="max-w-md mx-auto bg-[rgba(255,255,255,0.1)] backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] rounded-2xl px-[20px] py-[24px]">
      {isHomePage && (
        <div className="bg-[#e1d9ff] text-[#293072] text-[12px] p-2 rounded-md flex gap-[8px] items-center justify-center mb-4 font-medium">
          <Image
            src="/images/Group5.svg"
            alt="Google"
            width={20}
            height={20}
            className="w-5 h-5"
          />
          Sign Up now and claim your $1 FREE BONUS
        </div>
      )}

      <h2 className="text-xl font-semibold text-center mb-4 text-[#293072]">
        {tittle}
      </h2>

      <div className="space-y-3 mb-4">
        <button
          checked={agree}
          onClick={handleGoogleLogin} // Trigger Google login
          className="flex items-center w-full cursor-pointer border border-[#29307270] rounded-md px-4 py-2 hover:bg-gray-50"
        >
          <Image src="/images/google.png" alt="Google" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">
            Sign up with Google
          </span>
        </button>

        {/* <button
        checked={agree}
          onClick={handleFacebookLogin} // Trigger Facebook login
          className="flex items-center w-full cursor-pointer border border-[#29307270] rounded-md px-4 py-2 hover:bg-gray-50"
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
        </button> */}
      </div>

      <div className="flex items-center mb-4">
        <div className="flex-grow h-px bg-[#29307270]" />
        <span className="mx-2 text-sm text-[#29307270]">or</span>
        <div className="flex-grow h-px bg-[#29307270]" />
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          className="w-full border border-[#29307270] rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
        />
        <input
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border border-[#29307270] rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
        />

        {error && <p className="text-sm text-center text-red-600">{error}</p>}
        {/* {signupError && <p className="text-sm text-center text-red-600">{signupError}</p>} */}

        <button
          type="submit"
          // disabled={!agree}
          className="w-full text-white hover:bg-[#5c3bcf] cursor-pointer font-semibold py-2 rounded-full transition"
          style={{ backgroundColor: "#293072" }}
        >
          {"Create account"}
        </button>

        <label className="flex items-start space-x-2 text-xs text-gray-500">
          <input
            type="checkbox"
            checked={agree}
            onChange={() => setAgree(!agree)}
            className="mt-1"
          />
          <span className="text-[#5c5d5d] text-xs font-medium">
            By signing up, you are agreeing to our
            <Link href="/privacy-policy" className="underline underline-offset-2">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms-and-condition" className="underline underline-offset-2">
              Terms of Services
            </Link>
            .
          </span>
        </label>
      </form>
    </div>
  );
}
