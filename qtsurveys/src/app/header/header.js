import Link from "next/link";
import styles from "./styles.module.css";
import { FaPoll, FaGift, FaTrophy } from "react-icons/fa";

export default function Header() {
  return (
    <>
      <div className={` ${styles.main_header} `}>
        <div
          className={`container mx-auto flex items-center `}
        >
          <Link href="/">
            <img
              src="/logo.webp"
              alt="Logo"
              width={150}
              height={50}
              className={styles.immlogo}
            />
          </Link>
          <div className={styles.serv_rew}>
            <div>
              <div>
                <Link href="/" className={styles.linkComp}>
                  <img src="/serveys.svg" alt="Logo" />
                  <span>Surveys</span>
                </Link>
              </div>
            </div>
            <div>
              <div>
                <Link href="/" className={styles.linkComp}>
                  <FaGift className="text-white text-l" />
                  <span>Rewards</span>
                </Link>
              </div>
            </div>
          </div>
          <div className={styles.log_sign}>
            <Link href="/" className={styles.linkComp}>
              <span>Top 100</span>
              <FaTrophy className="text-yellow-500 text-xl" />
            </Link>
            <Link href="/" className={styles.logIn}>
              <i class="fa-solid fa-arrow-right-to-bracket"></i>
              <span>Sign In</span>
            </Link>
            <Link href="/" className={styles.logOut}>
              <i class="fa-solid fa-user-plus"></i>
              <span>Sign Up</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
