'use client';


import "./globals.css";
import Header from "../Components/navbar/navbar.js";
import Footer from "../Components/footer/footer";
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {

  const pathname = usePathname();
  const forLg = pathname === "/login";
  const forSu = pathname === "/signup";
  const forCnt = pathname === "/contact";
  const forfaq = pathname === "/faq";
  const forfaqpage = pathname === "/account";
  const forearn = pathname === "/earn";
  const forgeneral = pathname === "/general";

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/redserveylog.svg" />
        {/* Font Awesome CDN */}
        
      </head>
      <body>
        {/* Header */}
        {(!forLg&&!forSu&&!forCnt&&!forfaq&&!forfaqpage&&!forearn&&!forgeneral) && <Header />} 

        {children}

        {/* Footer  */}
        {(!forLg&&!forSu&&!forCnt&&!forfaq&&!forfaqpage&&!forearn&&!forgeneral) && <Footer />} 
      </body>
    </html>
  );
}
