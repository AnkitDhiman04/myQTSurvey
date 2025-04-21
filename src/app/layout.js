'use client';


import "./globals.css";
import Header from "../Components/navbar/navbar.js";
import Footer from "../Components/footer/footer";
import { usePathname } from 'next/navigation';

import { Provider } from "react-redux";
import {store} from "../lib/store"

export default function RootLayout({ children }) {

  const pathname = usePathname();
  const forLg = pathname === "/login";
  const forSu = pathname === "/signup";
  const forCnt = pathname === "/contact";
  const forfaq = pathname === "/faq";
  const forfaqpage = pathname === "/account";
  const forearn = pathname === "/earn";
  const forgeneral = pathname === "/general";
  const forwelcome = pathname === "/welcome-page";


  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/redserveylog.svg" />
        {/* Font Awesome CDN */}
        
      </head>
      <body>
        {/* Header */}
        <Provider store={store}>
        {(!forLg&&!forSu&&!forCnt&&!forfaq&&!forfaqpage&&!forearn&&!forgeneral&&!forwelcome) && <Header />} 

        
          {children}

        {/* Footer  */}
        {(!forLg&&!forSu&&!forCnt&&!forfaq&&!forfaqpage&&!forearn&&!forgeneral&&!forwelcome) && <Footer />} 
        </Provider>
      </body>
    </html>
  );
}
