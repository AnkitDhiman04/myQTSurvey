import Link from "next/link";
import SignupForm from "./signupForm";

const signup = () => {
  return (
    <section className="min-h-screen w-full p-3 md:p-0 bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)]">
      <div className="max-w-[78rem] mx-auto pt-18">
      <p className="pt-4 block text-[#293072] font-bold">←<Link href="/" className="underline underline-offset-4 cursor-pointer" > Back</Link></p>

        <div className="relative z-10 mx-auto pt-20">
          <div className="relative z-[1] max-w-[360px] mx-auto">
            <SignupForm tittle={"Sign up and earn"}/>
            <div className="pb-2 pt-5 text-[#293072] font-bold text-center text-sm ">
              <Link href="/login">Have an account? Sign in</Link>
            </div>
          </div>
        </div>

      
      </div>
    </section>
  );
};

export default signup;
