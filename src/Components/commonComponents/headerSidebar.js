import React, { useEffect } from "react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import cookies from "js-cookie";
import {
  getUser,
  logout,
  resetUser,
} from "../../lib/reducers/auth/loadUserSlice";

const headerSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const { user } = useSelector((state) => state.LoadUser);

  const closeSidebar = () => setIsOpen(false);

  const logoutUser = () => {
     cookies.remove("token");

    dispatch(logout());
    dispatch(resetUser());

    router.push("/");

    dispatch(getUser());
  };

  useEffect(() => {
    const handleBodyClick = (e) => {
      if (
        !e.target.closest(".sidebar") &&
        !e.target.closest(".sidebar-toggle")
      ) {
        setIsOpen(false);
      }
    };

    document.body.addEventListener("click", handleBodyClick);

    return () => {
      document.body.removeEventListener("click", handleBodyClick);
    };
  }, [dispatch]);

  return (
    <>
      <button
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        data-drawer-target="sidebar-multi-level-sidebar"
        data-drawer-toggle="sidebar-multi-level-sidebar"
        aria-controls="sidebar-multi-level-sidebar"
        type="button"
        className={`cursor-pointer relative inline-flex items-center p-2 text-sm rounded-xl text-gray-500 hover:bg-[#e1d9ff] focus:outline-none  focus:ring-gray-200`}
      >
        <span className="sr-only">Open sidebar</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="32"
          fill="none"
          viewBox="0 0 32 32"
        >
          <path
            fill="#293072"
            d="M28 16a1 1 0 0 1-1 1H5a1 1 0 0 1 0-2h22a1 1 0 0 1 1 1M5 9h22a1 1 0 1 0 0-2H5a1 1 0 0 0 0 2m22 14H5a1 1 0 0 0 0 2h22a1 1 0 0 0 0-2"
          ></path>
        </svg>
      </button>

      <aside
        id="sidebar-multi-level-sidebar"
        className={`absolute top-18 right-0 z-40 w-64 h-screen transition-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Sidebar"
      >
        <div className="h-full px-3 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800">
          <div className="">
            <Link
              href="/profile"
              onClick={closeSidebar}
              className="text-black rounded-xl flex justify-between items-center border p-[8px] hover:bg-gray-200"
              style={{ borderColor: "rgb(234, 234, 234)" }}
            >
              <div className="flex gap-2 items-center">
                <Image
                  src="https://grabpoints.com/assets/flags/in.svg?url"
                  alt="Logo"
                  width={32}
                  height={32}
                  className={`rounded-lg md:w-[32px] xl:w-[32px]`}
                />
                <span className="text-base font-bold">
                  Hi, {user.firstName}!
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold">USER ID</span>
                <span className="text-[10px] text-gray-500">39375231</span>
              </div>
            </Link>
          </div>

          <p className="text-xs text-gray-500 font-bold py-2">My account</p>
          <ul className="space-y-2 font-medium">
            <Link
              href="/about-me"
              className="flex items-center border border-gray-200 p-2 hover:bg-gray-200 text-gray-950 font-bold rounded-xl dark:text-white dark:hover:bg-gray-700 group"
            >
              <li
                onClick={() => {
                  setIsOpen(!isOpen);
                  closeSidebar();
                }}
                className="text-black  flex justify-between items-center "
                style={{ borderColor: "rgb(234, 234, 234)" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                >
                  <g clipPath="url(#assignUserIcon_svg__a)">
                    <path
                      fill="#101010"
                      d="M13.5 14.782a6.374 6.374 0 1 0-6.74 0c-1.937.634-3.678 1.818-5.08 3.485a.75.75 0 0 0 1.15.966c1.88-2.247 4.474-3.483 7.295-3.483s5.414 1.236 7.3 3.483a.75.75 0 0 0 1.149-.966c-1.4-1.667-3.143-2.85-5.074-3.485M5.25 9.375a4.875 4.875 0 1 1 9.75 0 4.875 4.875 0 0 1-9.75 0m18.53 3.156-3 3a.75.75 0 0 1-1.06 0l-1.5-1.5a.75.75 0 0 1 1.06-1.062l.97.97 2.47-2.47a.75.75 0 0 1 1.06 1.062"
                    ></path>
                  </g>
                  <defs>
                    <clipPath id="assignUserIcon_svg__a">
                      <path fill="#fff" d="M0 0h24v24H0z"></path>
                    </clipPath>
                  </defs>
                </svg>
                <span className="ms-3">About Me</span>
              </li>
            </Link>

            <Link
              href="/achievements"
              className="flex items-center border border-gray-200 p-2 hover:bg-gray-200 text-gray-950 font-bold rounded-xl dark:text-white dark:hover:bg-gray-700 group"
            >
              <li
                onClick={() => {
                  setIsOpen(!isOpen);
                  closeSidebar();
                }}
                className="text-black rounded-xl flex justify-between items-center "
                style={{ borderColor: "rgb(234, 234, 234)" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                >
                  <path
                    fill="#000"
                    d="M19.977 2.15H5.165A1.594 1.594 0 0 0 3.57 3.744v4.613a1.59 1.59 0 0 0 .937 1.45l5.87 2.668a4.5 4.5 0 1 0 4.394 0l5.861-2.668a1.59 1.59 0 0 0 .938-1.45V3.744a1.594 1.594 0 0 0-1.594-1.594m-4.406 1.5v6.813l-3 1.363-3-1.363V3.65zM5.07 8.357V3.744a.094.094 0 0 1 .094-.094H8.07v6.13L5.126 8.442a.09.09 0 0 1-.055-.085m7.5 11.043a3 3 0 1 1 0-6 3 3 0 0 1 0 6m7.5-11.043a.09.09 0 0 1-.056.085L17.072 9.78V3.65h2.906a.094.094 0 0 1 .094.094z"
                  ></path>
                </svg>
                <span className="ms-3">Achievements</span>
              </li>
            </Link>

            <Link
              href="#"
              className="flex items-center border border-gray-200 p-2 hover:bg-gray-200 text-gray-950 font-bold rounded-xl dark:text-white dark:hover:bg-gray-700 group"
            >
              <li
                onClick={() => {
                  setIsOpen(!isOpen);
                  closeSidebar();
                }}
                className="text-black rounded-xl flex justify-between"
                style={{ borderColor: "rgb(234, 234, 234)" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                >
                  <path
                    fill="#000"
                    d="M23.2 12.693a.75.75 0 0 1-1.05-.15 4.84 4.84 0 0 0-3.9-1.95.75.75 0 0 1 0-1.5 2.25 2.25 0 1 0-2.178-2.812.75.75 0 1 1-1.454-.375 3.75 3.75 0 1 1 6.164 3.704 6.37 6.37 0 0 1 2.571 2.033.75.75 0 0 1-.153 1.05m-5.051 5.775a.75.75 0 1 1-1.297.75 5.342 5.342 0 0 0-9.203 0 .749.749 0 0 1-1.393-.169.75.75 0 0 1 .096-.58 6.76 6.76 0 0 1 3.163-2.806 4.5 4.5 0 1 1 5.47 0 6.76 6.76 0 0 1 3.164 2.805m-5.899-3.375a3 3 0 1 0 0-6 3 3 0 0 0 0 6M7 9.843a.75.75 0 0 0-.75-.75A2.25 2.25 0 1 1 8.43 6.281a.75.75 0 0 0 1.453-.375A3.75 3.75 0 1 0 3.72 9.61a6.37 6.37 0 0 0-2.569 2.033.75.75 0 1 0 1.2.9 4.84 4.84 0 0 1 3.9-1.95.75.75 0 0 0 .75-.75"
                  ></path>
                </svg>
                <span className="ms-3">Referrals</span>
              </li>
            </Link>

            <Link
              href="#"
              className="flex items-center border border-gray-200 p-2 hover:bg-gray-200 text-gray-950 font-bold rounded-xl dark:text-white dark:hover:bg-gray-700 group"
            >
              <li
                onClick={() => {
                  setIsOpen(!isOpen);
                  closeSidebar();
                }}
                className="text-black rounded-xl flex justify-between items-center "
                style={{ borderColor: "rgb(234, 234, 234)" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 36 36"
                >
                  <path
                    fill="currentColor"
                    d="M18 9.83a1 1 0 0 0-1 1v8.72l5.9 4a1 1 0 0 0 1.1-1.67l-5-3.39v-7.66a1 1 0 0 0-1-1"
                    className="historyIcon_svg__clr-i-outline historyIcon_svg__clr-i-outline-path-1"
                  ></path>
                  <path
                    fill="currentColor"
                    d="M18 2a16.09 16.09 0 0 0-14 8.26V5.2a1 1 0 0 0-2 0V14h8.8a1 1 0 0 0 0-2H5.35a14 14 0 1 1 3.23 16.35 1 1 0 0 0-1.35 1.48A16 16 0 1 0 18 2"
                    className="historyIcon_svg__clr-i-outline historyIcon_svg__clr-i-outline-path-2"
                  ></path>
                  <path fill="none" d="M0 0h36v36H0z"></path>
                </svg>
                <span className="ms-3">History</span>
              </li>
            </Link>
          </ul>

          <p className="text-xs text-gray-500 font-bold py-2">Others</p>
          <ul className="space-y-2 font-medium">
            <Link
              href="/profile"
              className="flex items-center border border-gray-200 p-2 hover:bg-gray-200 text-gray-950 font-bold rounded-xl dark:text-white dark:hover:bg-gray-700 group"
            >
              <li
                onClick={() => {
                  setIsOpen(!isOpen);
                  closeSidebar();
                }}
                className="text-black rounded-xl flex justify-between items-center"
                style={{ borderColor: "rgb(234, 234, 234)" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="none"
                >
                  <path
                    fill="#101010"
                    d="M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9m0 7.5a3 3 0 1 1 0-6 3 3 0 0 1 0 6m10.307-4.95a.75.75 0 0 0-.365-.505L19.146 7.95l-.011-3.152a.75.75 0 0 0-.266-.57 10.5 10.5 0 0 0-3.442-1.938.75.75 0 0 0-.606.056l-2.82 1.576-2.825-1.58a.75.75 0 0 0-.606-.056A10.5 10.5 0 0 0 5.13 4.233a.75.75 0 0 0-.265.569l-.014 3.155L2.055 9.55a.75.75 0 0 0-.365.506 10 10 0 0 0 0 3.897.75.75 0 0 0 .365.506l2.797 1.594.011 3.152a.75.75 0 0 0 .265.57 10.5 10.5 0 0 0 3.443 1.938.75.75 0 0 0 .605-.056L12 20.077l2.824 1.58a.74.74 0 0 0 .607.054 10.5 10.5 0 0 0 3.438-1.944.75.75 0 0 0 .266-.569l.014-3.155 2.796-1.593a.75.75 0 0 0 .365-.507 10 10 0 0 0-.003-3.892m-1.406 3.274-2.679 1.523a.75.75 0 0 0-.28.281c-.055.094-.112.194-.17.287a.74.74 0 0 0-.115.395l-.014 3.023a9 9 0 0 1-2.378 1.341l-2.702-1.506a.75.75 0 0 0-.367-.093h-.358a.76.76 0 0 0-.385.093l-2.704 1.51a9 9 0 0 1-2.385-1.334l-.01-3.019a.75.75 0 0 0-.115-.396 5 5 0 0 1-.169-.287.76.76 0 0 0-.28-.286l-2.682-1.528a8.5 8.5 0 0 1 0-2.649l2.674-1.526a.75.75 0 0 0 .281-.281c.054-.094.112-.194.17-.287a.74.74 0 0 0 .114-.395l.014-3.023A9 9 0 0 1 8.74 3.826l2.698 1.506a.75.75 0 0 0 .384.093h.341a.76.76 0 0 0 .385-.093l2.703-1.51c.859.32 1.663.77 2.385 1.334l.01 3.019c.001.14.04.277.115.396q.087.138.169.286c.066.12.163.219.281.287l2.681 1.527c.141.879.143 1.774.005 2.653z"
                  ></path>
                </svg>
                <span className="ms-3">Settings</span>
              </li>
            </Link>

            <Link
              href="#"
              className="flex items-center border border-gray-200 p-2 hover:bg-gray-200 text-gray-950 font-bold rounded-xl dark:text-white dark:hover:bg-gray-700 group"
            >
              <li
                onClick={() => {
                  setIsOpen(!isOpen);
                  closeSidebar();
                }}
                className="text-black rounded-xl flex justify-between items-center "
                style={{ borderColor: "rgb(234, 234, 234)" }}
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="32"
                    d="M48 112h288M192 64v48m80 336 96-224 96 224m-162.5-64h133M281.3 112S257 206 199 277 80 384 80 384"
                  ></path>
                  <path
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="32"
                    d="M256 336s-35-27-72-75-56-85-56-85"
                  ></path>
                </svg>
                <span className="ms-3">Language</span>
              </li>
            </Link>

            <Link
              href="#"
              className="flex items-center border border-gray-200 p-2 hover:bg-gray-200 text-gray-950 font-bold rounded-xl dark:text-white dark:hover:bg-gray-700 group"
            >
              <li
                onClick={() => {
                  setIsOpen(!isOpen);
                  closeSidebar();
                }}
                className="text-black rounded-xl flex justify-between items-center "
                style={{ borderColor: "rgb(234, 234, 234)" }}
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 1024 1024"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"></path>
                  <path d="M623.6 316.7C593.6 290.4 554 276 512 276s-81.6 14.5-111.6 40.7C369.2 344 352 380.7 352 420v7.6c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V420c0-44.1 43.1-80 96-80s96 35.9 96 80c0 31.1-22 59.6-56.1 72.7-21.2 8.1-39.2 22.3-52.1 40.9-13.1 19-19.9 41.8-19.9 64.9V620c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8v-22.7a48.3 48.3 0 0 1 30.9-44.8c59-22.7 97.1-74.7 97.1-132.5.1-39.3-17.1-76-48.3-103.3zM472 732a40 40 0 1 0 80 0 40 40 0 1 0-80 0z"></path>
                </svg>
                <span className="ms-3">Support</span>
              </li>
            </Link>

            <button
              onClick={(e) => {
                e.preventDefault();
                logoutUser();
                closeSidebar();
              }}
              // className="flex items-center p-2 font-bold cursor-pointer"
              className="w-full font-bold cursor-pointer text-white bg-black rounded-4xl flex justify-center items-center border border-gray-300 p-2 hover:bg-gray-200 hover:text-black"
            >
              <li
                onClick={() => {
                  setIsOpen(!isOpen);
                  closeSidebar();
                }}
                className=" flex justify-center items-center "
                style={{ borderColor: "rgb(234, 234, 234)" }}
              >
                <span className="">Sign out</span>
              </li>
            </button>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default headerSidebar;
