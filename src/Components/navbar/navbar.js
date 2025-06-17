"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./styles.module.css";
import { FaTrophy } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { MdAssignment, MdShoppingCart } from "react-icons/md";
import HeaderSidebar from "../commonComponents/headerSidebar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getUser } from "@/lib/reducers/users/userReducer";
import Cookies from "js-cookie";  

export default function Header() {
  const dispatch = useDispatch();
  const pathname = usePathname();

  const isActive1 = pathname === "/offers/complete_serveys";
  const isActive2 = pathname === "/rewards";

  const hideOnRoutes = ["/welcome"];

  const { user, loading } = useSelector((state) => state.user);

  const isAuthPage = pathname === "/login" || pathname === "/signup";

  let token=Cookies.get("token");
  useEffect(() => {
    if(token){
      dispatch(getUser());
    }
  }, [dispatch,token]);

  if (hideOnRoutes.includes(pathname)) return null;

  return (
    <>
      <div
        className={`${styles.main_header} ${
          isAuthPage ? "hidden" : "block"
        } border-b border-[#e1d9ff] shadow-[0_2px_4px_rgba(41,48,114,0.08)] px-[20px] md:px-[30px] xl:px-[70px]`}
      >
        {!user ? (
          <div
            className={`container mx-auto flex items-center xl:gap-12 md:gap-2 gap-1`}
          >
            <Link href="/">
              <Image
                src="/images/QTSURVEY_LOGO_LIGHT.svg"
                alt="Logo"
                width={150}
                height={50}
                className={` ${styles.immlogo}`}
              />
            </Link>

            <div className={styles.log_sign}>
              <div className={` ${styles.loggedOutMobile} ${styles.serv_rew}`}>
                <div>
                  <div>
                    <Link
                      href="/offers/complete_serveys"
                      className={`cursor-pointer hover:bg-[#e1d9ff] hover:text-[#293072] rounded-2xl p-3 ${styles.linkComp}`}
                    >
                      <MdAssignment
                        className={`${
                          isActive1
                            ? "text-[#293072]"
                            : "text-var(--text-color-black)"
                        } text-xl`}
                      />
                      <span
                        className={`${styles.mobileHide} ${
                          isActive1
                            ? " text-[#293072]"
                            : "text-var(--text-color-black)"
                        }`}
                      >
                        Surveys
                      </span>
                    </Link>
                  </div>
                </div>
                <div>
                  <div>
                    <Link
                      href="/rewards"
                      className={`cursor-pointer hover:bg-[#e1d9ff] hover:text-[#293072] rounded-2xl p-3 ${styles.linkComp}`}
                    >
                      <MdShoppingCart
                        className={`${
                          isActive2
                            ? "text-[#293072]"
                            : "text-var(--text-color-black)"
                        } text-xl`}
                      />
                      <span
                        className={`${styles.mobileHide} ${
                          isActive2
                            ? " text-[#293072]"
                            : "text-var(--text-color-black)"
                        }`}
                      >
                        Rewards
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <Link
                href="/login"
                className={`border border-[#293072] hover:border-[#5c3bcf] bg-transparent text-[#293072] hover:text-white hover:bg-[#5c3bcf] ${styles.logIn}`}
              >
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
              <Link
                href="/signup"
                className={`hover:shadow-[2px_4px_10px_rgba(33,0,150,0.2)] border border-[#293072] bg-[#293072] hover:bg-[#5c3bcf] hover:border-[#5c3bcf] ${styles.logOut}`}
              >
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
                    className={`cursor-pointer hover:bg-[#e1d9ff] hover:text-[#293072] rounded-2xl p-3 ${styles.linkComp}`}
                  >
                    <MdAssignment
                      className={`${
                        isActive1 ? "text-[#293072]" : "text-black"
                      } text-xl`}
                    />
                    <span
                      className={`${styles.mobileHide} text-xs xl:text-base ${
                        isActive1 ? " text-[#293072]" : "text-black"
                      }`}
                    >
                      Surveys
                    </span>
                  </Link>
                </div>
              </div>
              <div>
                <div>
                  <Link
                    href="/rewards"
                    className={`cursor-pointer hover:bg-[#e1d9ff] hover:text-[#293072]  rounded-2xl p-3 ${styles.linkComp}`}
                  >
                    <MdShoppingCart
                      className={` ${
                        isActive2 ? "text-[#293072]" : "text-black"
                      } text-xl`}
                    />
                    <span
                      className={`${styles.mobileHide} text-xs xl:text-base ${
                        isActive2 ? " text-[#293072]" : "text-black"
                      }`}
                    >
                      Rewards
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            <div className={`text-sm flex md:ml-auto items-center gap-[5px] md:gap-[24px]`}>
              <div className={`${styles.mobileButton}`}>
                <HeaderSidebar />
              </div>
              <Link
                href="/leaderboard"
                className={`cursor-pointer mr-[-22px] hover:bg-[#e1d9ff] hover:text-[#293072] rounded-xl p-2 block flex gap-2`}
              >
                {/* <span className="">11231</span> */}
                <span className={`${styles.mobileHide}`}>11231</span>
                <FaTrophy className="text-yellow-500 text-xl" />
              </Link>
              <Link
                href="/login"
                className="flex gap-2 ml-7 md:ml-0 cursor-pointer hover:bg-[#e1d9ff] hover:text-[#293072] rounded-xl p-2"
              >
                <span className="font-bold text-base">0</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="none"
                >
                  <path
                    fill="#293072"
                    d="M11.202 1.395a.625.625 0 0 0-.987.266l-1.719 4.72L6.61 4.55a.625.625 0 0 0-.932.07c-1.693 2.217-2.552 4.448-2.552 6.63a6.875 6.875 0 1 0 13.75 0c0-4.645-3.968-8.438-5.673-9.856m3.164 10.585a4.5 4.5 0 0 1-3.637 3.637.625.625 0 1 1-.207-1.233c1.294-.218 2.393-1.317 2.612-2.614a.625.625 0 1 1 1.233.21"
                  ></path>
                </svg>
              </Link>
              <div className="md:block hidden">
                <Link
                  href="/wallet"
                  className="px-[10px] py-[6px] xl:py-[10px] bg-[#293072] text-white flex items-center gap-1 cursor-pointer rounded-xl "
                >
                  <span>20</span>

                  <Image src="/images/QT.svg" alt="AT-image" width={32} height={32}/>
                  <span>≈</span>
                  <span>INR 1.71</span>
                </Link>
              </div>
              <div className={`${styles.mobileHide}`}>
                <HeaderSidebar />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
