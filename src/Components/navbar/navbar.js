"use client";

import Link from "next/link";
import styles from "./styles.module.css";
import { FaTrophy } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { MdAssignment, MdShoppingCart } from "react-icons/md";
import Image from "next/image";
import HeaderSidebar from "../commonComponents/headerSidebar";
import { useSelector } from 'react-redux';


export default function Header() {

  const pathname = usePathname();
  const isActive1 = pathname === "/offers/complete_serveys";
  const isActive2 = pathname === "/rewards";
  const { user, isAuthenticated } = useSelector((state) => state.LoadUser);
  

  return (
    <>
      <div
        className={` ${styles.main_header} px-[20px] md:px-[30px] xl:px-[70px]`}
      >
        {!isAuthenticated ? (
          <div
            className={`container mx-auto flex items-center xl:gap-12 md:gap-2 gap-1`}
          >
            <Link href="/">
              <Image
                src="/images/QTSURVEY_LOGO_LIGHT.svg"
                alt="Logo"
                width={150}
                height={50}
                className={`md:w-[150px] xl:w-[164px] ${styles.immlogo}`}
              />
            </Link>
            
            <div className={styles.log_sign}>
              {/* <Link href="/leaderboard" className={`cursor-pointer text-black hover:bg-[#f1f1f1] hover:text-[#293072] rounded-2xl p-3 ${styles.linkComp}`}>
                <span>Top 100</span>
                <FaTrophy className="text-yellow-500 text-xl" />
              </Link> */}
              <div className={styles.serv_rew}>
              <div>
                <div>
                  <Link
                    href="/offers/complete_serveys"
                    className={`cursor-pointer hover:bg-[#f1f1f1] hover:text-[#293072] rounded-2xl p-3 ${styles.linkComp}`}
                  >
                    <MdAssignment
                      className={`${
                        isActive1 ? "text-red-500" : "text-var(--text-color-black)"
                      } text-xl`}
                    />
                    <span
                      className={`${
                        isActive1 ? " text-red-500" : "text-var(--text-color-black)"
                      }`}
                    >
                      Surveys
                    </span>
                  </Link>
                </div>
              </div>
              <div>
                <div>
                  <Link href="/rewards" className={`cursor-pointer hover:bg-[#f1f1f1] hover:text-[#293072] rounded-2xl p-3 ${styles.linkComp}`}>
                    <MdShoppingCart
                      className={`${
                        isActive2 ? "text-red-500" : "text-var(--text-color-black)"
                      } text-xl`}
                    />
                    <span
                      className={`${
                        isActive2 ? " text-red-500" : "text-var(--text-color-black)"
                      }`}
                    >
                      Rewards
                    </span>
                  </Link>
                </div>
              </div>
            </div>
              <Link href="/login" className={` ${styles.logIn}`}>
                <svg width="20" height="20" viewBox="0 0 36 36">
                  <path
                    fill="currentColor"
                    d="M28 4H12a2 2 0 0 0-2 2h18v24H12v-9.8h-2V30a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2"
                    className="signinIcon_svg__clr-i-outline signinIcon_svg__clr-i-outline-path-1"
                  ></path>
                  <path
                    fill="currentColor"
                    d="M15.12 18.46a1 1 0 1 0 1.41 1.41l5.79-5.79-5.78-5.79a1 1 0 0 0-1.41 1.41L18.5 13H4a1 1 0 0 0-1 1 1 1 0 0 0 1 1h14.5Z"
                    className="signinIcon_svg__clr-i-outline signinIcon_svg__clr-i-outline-path-2"
                  ></path>
                  <path fill="none" d="M0 0h36v36H0z"></path>
                </svg>
                <span>Sign In</span>
              </Link>
              <Link href="/signup" className={`hover:shadow-[2px_4px_10px_rgba(33,0,150,0.2)] ${styles.logOut}`}>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 16 16"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"></path>
                </svg>
                <span>Sign Up</span>
              </Link>
            </div>
          </div>
        ) : (
          <div
            className={`container mx-auto flex items-center xl:gap-12 md:gap-2 gap-1`}
          >
            <div className={`md:block hidden ${styles.serv_rew}`}>
              <div>
                <div>
                  <Link
                    href="/offers/complete_serveys"
                    className={`cursor-pointer hover:bg-[#262626] rounded-2xl p-3 ${styles.linkComp}`}
                  >
                    <MdAssignment
                      className={`${
                        isActive1 ? "text-red-500" : "text-white"
                      } text-xl`}
                    />
                    <span
                      className={`text-xs xl:text-base ${
                        isActive1 ? " text-red-500" : "text-white"
                      }`}
                    >
                      Surveys
                    </span>
                  </Link>
                </div>
              </div>
              <div>
                <div>
                  <Link href="/rewards" className={`cursor-pointer hover:bg-[#262626] rounded-2xl p-3 ${styles.linkComp}`}>
                    <MdShoppingCart
                      className={` ${
                        isActive2 ? "text-red-500" : "text-white"
                      } text-xl`}
                    />
                    <span
                      className={`text-xs xl:text-base ${
                        isActive2 ? " text-red-500" : "text-white"
                      }`}
                    >
                      Rewards
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            <div className={`text-sm flex md:ml-auto items-center gap-[24px]`}>
              <Link href="/leaderboard" className={`cursor-pointer mr-[-22px] hover:bg-[#262626] rounded-2xl p-3 block flex gap-2`}>
                <span className="">11231</span>
                <FaTrophy className="text-yellow-500 text-xl" />
              </Link>
              <Link href="/login" className="flex gap-2 cursor-pointer hover:bg-[#262626] rounded-2xl p-3">
                <span className="font-bold text-base">0</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="none"
                >
                  <path
                    fill="#FF3838"
                    d="M11.202 1.395a.625.625 0 0 0-.987.266l-1.719 4.72L6.61 4.55a.625.625 0 0 0-.932.07c-1.693 2.217-2.552 4.448-2.552 6.63a6.875 6.875 0 1 0 13.75 0c0-4.645-3.968-8.438-5.673-9.856m3.164 10.585a4.5 4.5 0 0 1-3.637 3.637.625.625 0 1 1-.207-1.233c1.294-.218 2.393-1.317 2.612-2.614a.625.625 0 1 1 1.233.21"
                  ></path>
                </svg>
              </Link>
              <div className="md:block hidden">
                <Link
                  href="/signup"
                  className="px-[10px] py-[6px] xl:py-[12px] flex items-center gap-1 cursor-pointer rounded-xl "
                  style={{ background: "rgb(236, 42, 77)" }}
                >
                  <span>20</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="16"
                    fill="none"
                    viewBox="0 0 16 16"
                    
                  >
                    <path
                      fill="#fff"
                      d="M8 16A8.001 8.001 0 0 1 8 0a8 8 0 0 1 8 7.999 8 8 0 0 1-8 7.999zm.017-14.882a6.87 6.87 0 0 0-6.738 8.207c.004.026.021.122.057.264.012.047.021.093.035.14h.005c.234.765.97 2.39 3.076 2.39 1.572 0 2.422-1.326 2.688-2.293l1.427-5.177h-.781l-.17.338c-.2-.302-.54-.46-.983-.46-.921 0-1.797.762-2.107 1.88L4.21 7.553c-.3 1.09.159 1.842 1.08 1.842.32 0 .63-.094.908-.254l-.188.685c-.146.533-.634 1.216-1.574 1.216-1.736 0-2.029-1.8-2.029-1.8h-.005A5.75 5.75 0 1 1 6.31 13.48a.562.562 0 1 0-.307 1.077c.636.193 1.312.299 2.012.299a6.867 6.867 0 0 0 6.87-6.87 6.867 6.867 0 0 0-6.867-6.87zm1.819 4.444h-.772l-1.838 6.672h1.081l.524-1.899c.169.206.436.33.755.33.96 0 1.802-.741 2.13-1.936l.365-1.324c.329-1.192-.102-1.944-1.062-1.944-.424 0-.917.254-1.245.565l.062-.46zm.752 3.167c-.167.6-.469.883-.883.883s-.588-.318-.434-.883l.365-1.324c.164-.591.51-.893.924-.893s.559.292.392.893zm-5.26-1.178.317-1.147c.15-.546.448-.809.872-.809.423 0 .585.263.44.79l-.321 1.166c-.146.527-.453.79-.876.79-.424 0-.577-.263-.431-.79"
                    ></path>
                  </svg>
                  <span>≈</span>
                  <span>INR 1.71</span>
                </Link>
              </div>
              <div className="xl:block hidden">
                <HeaderSidebar />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
