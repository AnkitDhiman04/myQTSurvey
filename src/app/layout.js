"use client";

import "./globals.css";
import Header from "../Components/navbar/navbar.js";
import Footer from "../Components/footer/footer";
import { usePathname } from "next/navigation";

import { Provider } from "react-redux";
import { store } from "../lib/store";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadUserThunk } from "../lib/features/auth/loadUserSlice";
import AppInitializer from "./AppInitializer";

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

  // const dispatch = useDispatch();

  // useEffect(() => {
  //   dispatch(loadUserThunk());
  // }, [dispatch]);

  return (
    <Provider store={store}>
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
    </Provider>
  );
}
