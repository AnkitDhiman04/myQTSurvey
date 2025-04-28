"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { storeTempUser } from "../../../lib/reducers/auth/signupSlice";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.newUser);
  const { user } = useSelector((state) => state.LoadUser);

  useEffect(() => {
    if (user) {
      router.push("/offers/complete_serveys");
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(storeTempUser({ email, password }));
    console.log(email, password);

    sessionStorage.setItem("tempSignup", JSON.stringify({ email, password }));

    router.push("/welcome");
  };

  return (
    <div className="max-w-md mx-auto bg-[rgba(255,255,255,0.1)] backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] rounded-2xl px-[20px] py-[24px]">
      <h2 className="text-xl font-semibold text-center mb-4 text-[#293072]">
        Sign up and earn
      </h2>

      <div className="space-y-3 mb-4">
        <button className="flex items-center w-full border border-[#29307270] rounded-md px-4 py-2 hover:bg-gray-50">
          <Image src="/images/google.png" alt="Google" width={20} height={20} />
          <span className="mx-auto text-sm font-medium">
            Sign up with Google
          </span>
        </button>

        <button className="flex items-center w-full border border-[#29307270] rounded-md px-4 py-2 hover:bg-gray-50">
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

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          name="email"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          className="w-full border border-[#29307270] rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
        />
        <input
          name="password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border border-[#29307270] rounded-xl px-[12px] py-[16px] text-sm focus:outline-none"
        />

        {/* {error && <p className="text-sm text-center text-red-600">{error}</p>} */}
        {/* {signupError && <p className="text-sm text-center text-red-600">{signupError}</p>} */}

        <button
          type="submit"
          disabled={!agree || loading}
          className="w-full text-white hover:bg-[#5c3bcf] cursor-pointer font-semibold py-2 rounded-full transition"
          style={{ backgroundColor: loading ? "#ccc" : "#293072" }}
        >
          {loading ? "Creating account..." : "Create account"}
        </button>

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
