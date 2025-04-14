// components/Footer.js
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // for 'X' icon
import { FaGlobeEurope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-10 px-6 max-w-8xl">
          <div className="max-w-[68rem] mx-auto gap-8 text-sm">

            <img src="/footer-logo.webp" alt="Logo" className="w-[143px] mb-5" />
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
            <li><a href="/faqpage" className="hover:underline">FAQ</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Connect</h3>
          <div className="flex items-center gap-4 text-xl">
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaFacebookF /></a>
          </div>
        </div>

        {/* Network */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Our Network</h3>
          <a href="#" className="text-white hover:underline">ZoomBucks</a>
        </div>

        <div></div>
      </div>

      <div className="max-w-[68rem] mx-auto mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-300 space-y-2 md:space-y-0">
        <div className="flex space-x-1">
          <a href="/privacy" className=" hover:underline">Privacy Policy</a>
          <span>|</span>
           <a href="/terms" className="hover:underline">Terms of Service</a>
        </div>
        <div>Copyright © 2025 Reward Holdings Ltd.</div>
      </div>
      
    </footer>
  );
}
