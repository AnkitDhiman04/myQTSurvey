"use client";

import { Provider } from "react-redux";
import { store } from "../lib/store";
import { SessionProvider } from "next-auth/react";


export function ReduxProvider({ children }) {
  

  return (
    <>
     <SessionProvider>
      <Provider store={store}>{children}</Provider>
     </SessionProvider>
    </>
  );
}
