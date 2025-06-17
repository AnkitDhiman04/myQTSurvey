// components/Footer.js
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // for 'X' icon
import Link from "next/link";
import Image from "next/image";


export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-10 pb-5 px-6 max-w-8xl">
          <div className="max-w-[68rem] mx-auto gap-8 text-sm">

            <Image src="/images/QTSURVEY_LOGO_DARK.svg" alt="Logo" width={100} height={100}  className="mb-5" />
          </div>
      <div className="max-w-[68rem] mx-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 space-y-5 text-sm">
        {/* Logo + Language */}
        

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-gray-300">
            <li><Link href="/faq" className="hover:underline">FAQ</Link></li>
            <li><Link href="/support" className="hover:underline">Support</Link></li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Connect</h3>
          <div className="flex items-center gap-4 text-xl">
            <Link href="mailTo:rajesh@quintustech.co.in" >Email:rajesh@quintustech.co.in</Link>
            {/* <Link href="#"></Link> */}
          </div>
        </div>

        {/* Network */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Our Network</h3>
          <div className="flex flex-col space-y-2 text-gray-300">
          <Link href="/privacy-policy" className=" hover:underline">Privacy Policy</Link>
           <Link href="/terms-and-condition" className="hover:underline">Terms of Service</Link>
        </div>
        </div>

      </div>

      <div className=" mx-auto mt-8 pt-5 text-center border-t border-gray-600 text-xs text-gray-300 space-y-2 md:space-y-0">
        
        <div>Copyright © 2025 QT Surveys.</div>
      </div>
      
    </footer>
  );
}
