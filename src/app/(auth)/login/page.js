"use client"
import Link from "next/link";
import LoginForm from "./loginForm";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { useRouter } from 'next/navigation';


const LogIn = () => {
   const router = useRouter();
  

  // const { user } = useSelector((state) => state.LoadUser);
  
  // useEffect(() => {
  //   if (user) {
  //     router.push('/offers/complete_serveys');
  //   }
  // }, [user]);

  return (
    <section className="min-h-screen w-full p-3 md:p-0 bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)]">
      <div className="max-w-[78rem] mx-auto">

    <p className="pt-4 block text-[#293072] font-bold">←<Link href="/" className="underline underline-offset-4 cursor-pointer"> Back</Link></p>
      
      

      {/* Form container */}
      <div className="relative z-10 mx-auto pt-20">
        
        <div className="relative z-[1]">
          <LoginForm />
          <div className="pb-2 pt-5 text-[#293072] font-bold text-center text-sm">
            <Link href="#">Forgot Password</Link>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default LogIn;
