'use client';


import "./globals.css";
import Header from "./header/header.js";
import Footer from "./Footer/footer";
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {

  const pathname = usePathname();
  const forLg = pathname === "/login";
  const forSu = pathname === "/signup";
  const forCnt = pathname === "/contact";
  const forfaq = pathname === "/faqpage";
  const forfaqpage = pathname === "/account";
  const forearn = pathname === "/earn";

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
        {(!forLg&&!forSu&&!forCnt&&!forfaq&&!forfaqpage&&!forearn) && <Header />} 

        {children}

        {/* Footer  */}
        {(!forLg&&!forSu&&!forCnt&&!forfaq&&!forfaqpage&&!forearn) && <Footer />} 
      </body>
    </html>
  );
}
