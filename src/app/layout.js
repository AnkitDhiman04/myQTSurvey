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
        {/* Font Awesome CDN */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          integrity="sha512-..."
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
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
