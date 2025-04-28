"use client";

import "./globals.css";
import Header from "../Components/navbar/navbar.js";
import Footer from "../Components/footer/footer";
import { usePathname } from "next/navigation";
import AppInitializer from "./AppInitializer";
import { ReduxProvider } from "./provider";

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
    <ReduxProvider>
      <html lang="en">
        <head>
          <link rel="icon" href="/images/QT.svg" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap"
            rel="stylesheet"
          ></link>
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
