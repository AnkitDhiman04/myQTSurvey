// components/Footer.js
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // for 'X' icon
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-10 px-6 max-w-8xl">
          <div className="max-w-[68rem] mx-auto gap-8 text-sm">

            <img src="/images/QTSURVEY_LOGO_DARK.svg" alt="Logo" className="w-[100px] md:w-[200px] mb-5" />
          </div>
      <div className="max-w-[68rem] mx-auto grid grid-cols-2 sm:grid-cols-1 md:grid-cols-5 text-sm">
        {/* Logo + Language */}
        <div>
          <div className="flex items-center gap-2">
          
          
            <img
              src="https://flagcdn.com/w40/gb.png"
              alt="English"
              className="w-6 h-6 rounded-full"
            />
            <span>English</span>
            <span className="text-xs">▼</span>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Support</h3>
          <ul className="space-y-1 text-white">
            <li><Link href="/faq" className="hover:underline">FAQ</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Connect</h3>
          <div className="flex items-center gap-4 text-xl">
            <Link href="#"><FaXTwitter /></Link>
            <Link href="#"><FaFacebookF /></Link>
          </div>
        </div>

        {/* Network */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Our Network</h3>
          <Link href="#" className="text-white hover:underline">ZoomBucks</Link>
        </div>

        <div></div>
      </div>

      <div className="max-w-[68rem] mx-auto mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-300 space-y-2 md:space-y-0">
        <div className="flex space-x-1">
          <Link href="/privacy" className=" hover:underline">Privacy Policy</Link>
          <span>|</span>
           <Link href="/terms" className="hover:underline">Terms of Service</Link>
        </div>
        <div>Copyright © 2025 Reward Holdings Ltd.</div>
      </div>
      
    </footer>
  );
}
