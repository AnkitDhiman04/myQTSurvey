"use client";

import { Provider } from "react-redux";
import { store } from "../lib/store";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function ReduxProvider({ children }) {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    let timer;

    setIsAnimating(true);
    setProgress(10);

    timer = setInterval(() => {
      setProgress(prev => (prev < 90 ? prev + 1 : prev));
    }, 100);

    const timeout = setTimeout(() => {
      clearInterval(timer);
      setProgress(100);
      setTimeout(() => {
        setIsAnimating(false);
        setProgress(0);
      }, 300);
    }, 800); 

    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, [pathname]);

  return (
    <>
      {isAnimating && (
        <div
          className="red-line"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            height: "3.3px",
            width: `${progress}%`,
            backgroundColor: "#f13458",
            transition: "width 0.3s ease",
            zIndex: 9999,
            boxShadow: `
            0px 2px 4px rgba(241, 52, 88, 0.4),
            0px 7px 13px -3px rgba(241, 52, 88, 0.3),
            0px -3px 0px inset rgba(241, 52, 88, 0.2)
          `,         
         }}
        />
      )}

      <Provider store={store}>{children}</Provider>
    </>
  );
}
