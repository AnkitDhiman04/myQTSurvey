import Link from "next/link";
import SignupForm from "./signupForm";

const LogIn = () => {
  return (
    <section
      className="h-screen pt-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(38deg, rgb(205, 10, 155) 1%, rgb(239, 48, 90) 30%, rgb(241, 64, 82) 65%, rgb(255, 176, 0) 99%)",
      }}
    >
     

      <div className="relative z-10  mx-auto pt-2">
      <img
        src="/images/bg-tilt-light.webp"
        className="absolute h-[800px] left-[-200px] top-[-60px] z-[1] opacity-6"
        alt="Background"
      />
      <div className="relative z-[1] max-w-[360px] mx-auto">

      <SignupForm />
        <div className="pb-2 pt-5 text-white font-bold text-center text-sm">
        <Link href="/login">
        Have an account? Sign in</Link>
        </div>
      </div>
      </div>

      {/* <div className="fi">

      </div> */}

    </section>
  );
};

export default LogIn;
