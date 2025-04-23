"use client";

import "./globals.css";
import Header from "../Components/navbar/navbar.js";
import Footer from "../Components/footer/footer";
import { usePathname } from "next/navigation";
import AppInitializer from "./AppInitializer";
import { ReduxProvider } from "./provider";
import { useEffect, useState } from "react";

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

  const [isLoading, setIsLoading] = useState(true);

 
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false); 
    }, 2000);
  }, []);

  return (
   <ReduxProvider>
  
      <html lang="en">
        <head>
          <link rel="icon" href="/images/redserveylog.svg" />
          {/* Font Awesome CDN */}
        </head>
        <body>
          <AppInitializer />
          {/* Header */}
          {!forLg &&
            !forSu &&
            !forCnt &&
            !forfaq &&
            !forfaqpage &&
            !forearn &&
            !forgeneral &&
            !forwelcome && <Header />}
          
          {children}
        
          {/* Footer  */}
          {!forLg &&
            !forSu &&
            !forCnt &&
            !forfaq &&
            !forfaqpage &&
            !forearn &&
            !forgeneral &&
            !forwelcome && <Footer />}
        </body>
      </html>
    
    </ReduxProvider>
  );
}
