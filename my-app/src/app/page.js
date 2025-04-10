import Link from "next/link";
import main from "./styels.module.css";
import SignUp from "./SignUpForm/SignUp.js";
import SecondSection from "./SecondSection/SecondSection";
import RewardsSection from "./RewardSection/RewardsSection";
import FaqSection from "./FAQ/FaqSection"

export default function Home() {
  return (
    <>
      <div className={`container mx-auto flex flex-col lg:flex-row items-center ${main.first_sec}`}>
        
        <img src="/bg-opaque.webp" alt="Logo" className={main.firstimg} />

        <div className={main.left}>
          <h1 className={main.get_paid_title}>
            Earn Free Cash and Gift <br /> Cards by
            <span style={{ color: "rgb(236, 42, 77)" }}>Taking Surveys</span>
          </h1>
          <p className={main.info}>
            Join millions of users and make money by just taking surveys!
          </p>
          <div className={`${main.stats} ${main.desktop}`}>
            <div className={main.stat_item}>
              <img
                src="/earn-servey.svg"
                alt="Logo"
                width={50}
                height={10}
                className={main.servImg}
              />
              <div className={main.right}>
                <div>
                  Earn up to
                  <span
                    style={{ color: "rgb(236, 42, 77)", fontWeight: "500" }}
                  >
                    {" "}
                    ₹430{" "}
                  </span>
                  per survey
                </div>
                <div>1,074 surveys available in India</div>
              </div>
            </div>
            <div className={main.stat_item}>
              <img
                src="/avg-earn.svg"
                alt="Logo"
                width={50}
                height={10}
                className={main.servImg}
              />
              <div className={main.right}>
                <div>
                  Average user earnings yesterday:
                  <span
                    style={{ color: "rgb(236, 42, 77)", fontWeight: "500" }}
                  >
                    {" "}
                    ₹1,040{" "}
                  </span>
                </div>
                <div>Payouts starting from ₹300</div>
              </div>
            </div>
            <div className={`${main.trustpilot} ${main.desktop}`}>
              <img
                src="/trustpilot-stars.webp"
                alt="Logo"
                width={150}
                height={50}
                className={main.starsimg}
              />

              <div className={main.stat_text}>
                <Link href="/">
                  <span>
                    See our <strong>5,118</strong> reviews on
                  </span>
                  <img
                    src="/star-text.svg"
                    alt="Logo"
                    width={80}
                    height={20}
                    className={main.starTxtImg}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className={main.right}>
          <div className={main.right_inner_section}>
            <SignUp />
          </div>
        </div>

        <div className={`${main.stats} ${main.mobile}`}></div>

        
      </div>

    
      <SecondSection />

      <RewardsSection />

      <FaqSection />
    
    </>
  );
}
