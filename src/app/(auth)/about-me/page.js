"use client";

import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { getUser, updateAnswers } from "@/lib/reducers/users/userReducer";
import Image from "next/image";

const quesData = [
  {
    titleImg: "/images/Socioeconomic.webp",
    title: "Socioeconomic",
    questions: [
      {
        question:
          "What is your annual household income before taxes (Salaries of everyone in your family combined)?",
        options: [
          "₹1 to ₹1.19 million",
          "₹1.20 to ₹1.49 million",
          "₹1.5 to ₹1.69 million",
          "₹1.70 to ₹1.99 million",
          "₹2 to ₹2.49 million",
          "₹2.50 to ₹2.99 million",
          "₹3 to ₹3.49 million",
          "₹3.50 to ₹3.99 million",
          "₹300,000 to ₹399,999",
          "₹4 million and above",
          "₹400,000 to ₹499,999",
          "₹500,000 to ₹599,999",
          "₹600,000 to ₹699,999",
          "₹700,000 to ₹799,999",
          "₹800,000 to ₹899,999",
          "₹900,000 to ₹999,999",
          "Less than ₹300,000",
        ],
        input: "dropdown",
        name: "Household Income",
        inputType: "ALPHANUMERIC",
      },
    ],
  },
  {
    titleImg: "/images/Work-img.webp",
    title: "Work",
    questions: [
      {
        question:
          "Which department do you primarily work within at your organization?",
        options: [
          "Actor",
          "Administrative / Office Management",
          "Advanced Analytics",
          "Advertising / Marketing",
          "Analyst",
          "Anesthesiologist",
          "App Developer",
          "Application security/DevSecOps",
          "Architect",
          "Associate Producer",
          "Back office",
          "Banking",
          "Bed Banks",
          "Benefits",
          "Blogger",
          "Broadcaster",
          "Budgeting",
          "Business acquisition",
          "Business Analytics",
          "Business Development / Sales",
          "C-level",
          "Cardiologist",
          "Catering Services",
          "Channel Management",
          "Chief Dieticians / Clinical Nutrition Manager (supervisory position)",
          "Child Care Provider / Babysitter / Day Care Worker",
          "Cleaning",
          "Client / Account Management",
          "Coach",
          "Commercial truck driver",
          "Construction worker",
          "Contract negotiations",
          "Corporate Communications / Public Relations",
          "Cousans Filings",
          "Crisis Management expert",
          "Crisis Prevention trainer",
          "Customer Service / Retention",
          "Data Science",
          "Debt management",
          "Design & R&D Engineering",
          "Director of security",
          "Dispatcher",
          "Distributor",
          "Editor",
          "Education",
          "Engineering",
          "Entertainer (Actor, Actress, Comedian, Disc Jockey, Singer, Dancer, Performing Arts)",
          "Events Planner",
          "Executive Producer",
          "Facilities / Building Maintenance",
          "Facility Management / Property Management",
          "Factory production/management",
          "Finance / Accounting",
          "Financial Analyst",
          "Fleet cost optimization",
          "Fleet management",
          "Flight Attendant",
          "Food Service Worker",
          "General management",
          "Guidance Counselor",
          "Hair Designer / Hair Stylist / Nail Technician",
          "Hardware Engineer",
          "Head of production or production manager",
          "Home Care Administrator/Owner",
          "Human Resources",
          "Implement new service providers",
          "Industry Analyst",
          "Information architecture",
          "Interior design/home style design",
          "Inventory",
          "IT",
          "IT Networks",
          "IT Security",
          "IT specialist",
          "Jeweler",
          "Jewelry Sales",
          "Journalist / Writer / Editor / Technical Writer",
          "Law Enforcement",
          "Legal",
          "Manage supplier relationships",
          "Management",
          "Manufacturing / Engineering",
          "Market new products",
          "Marketing Research / Market Analyst",
          "Medical (doctor, nurse, technician)",
          "Not applicable / I do not work",
          "Operational (owners/partners)",
          "Operational Manager / Operations",
          "Organizational",
          "Other",
          "Oversee online business launches",
          "Parent Volunteer",
          "Pediatrician",
          "Performance evaluation/reviews",
          "Pilot",
          "Politician",
          "Portfolio Manager",
          "Principal",
          "Product Development / R&D",
          "Product/Project Manager",
          "Professor",
          "Promotor",
          "Prototyping / Wire-frames",
          "Publisher",
          "Purchasing / Procurement",
          "Quality Assurance / Control",
          "Realtor",
          "Recruiting specialist",
          "Registered dietician (Staff position)",
          "Restaurant / Catering",
          "Retail Sales / Cashier",
          "Risk Management",
          "Science / Lab Professional",
          "Securities Analyst",
          "Security Operations (SecOps)",
          "Shipping and receiving",
          "Skilled Labours",
          "Skilled Machinist",
          "Software Engineer",
          "Software maintenance",
          "Sound engineer",
          "Sound manager/consultant",
          "Sound operator",
          "Sourcing",
          "Stock Broker / Stock Analyst / Investment Analyst",
          "Strategic Planning / Logistics",
          "Supply chain",
          "Surgeon",
          "System integrator",
          "Teacher",
          "Technician",
          "Telecommunications",
          "Transportation",
          "Travel Agent",
          "Travel Managers",
          "Urgent Care Nurse/Doctor",
          "Urologist",
          "Usability testing / inspection",
          "User Interface designer",
          "Vendor Management",
          "Visual designer",
          "VP/ Director of Quality / Safety / Value Analysis",
          "VP/Director of Purchasing / Materials Management",
          "None of the above",
        ],
        input: "dropdown",
        inputType: "ALPHANUMERIC",
        name: "Field of Expertise",
      },
      {
        question: "What is your employment status?",
        options: [
          "Employed for Wages",
          "Homemaker",
          "Military",
          "Other",
          "Retired",
          "Self Employed",
          "Student",
          "Unable to Work",
          "Unemployed and Looking",
          "Unemployed and not Looking",
        ],
        input: "dropdown",
        inputType: "ALPHANUMERIC",
        name: "Employment",
      },
      {
        question:
          "If you could have any job in the world, with no qualifications required, what would it be and why? Must be at least 20 words, but be as descriptive as possible.",
        input: "textarea",
        inputType: "ALPHANUMERIC",

        name: "Any Job",
      },
    ],
  },
  {
    titleImg: "/images/Basic-Demographics.webp",
    title: "Basic Demographics",
    questions: [
      {
        question:
          "What is your ethnicity? How would you define yourself as it relates to your ethnicity?",
        options: [
          "African /African American",
          "African /Afro-Carribean",
          "Asian - Chinese",
          "Asian (Other)",
          "Caucasian/ White",
          "Indian",
          "Indigenous People",
          "Malay",
          "Mediterranean",
          "Middle Eastern",
          "Mixed race",
          "Other",
        ],
        input: "dropdown",
        inputType: "ALPHANUMERIC",

        name: "Ethnicity",
      },
    ],
  },
  {
    titleImg: "/images/Education-img.webp",
    title: "Education",
    questions: [
      {
        question: "What is your highest level of education?",
        options: [
          "African /African American",
          "Elementary School",
          "High School",
          "Middle School",
          "Post Graduate",
          "University",
          "Vocational Technical College",
        ],
        input: "dropdown",
        inputType: "ALPHANUMERIC",
        name: "Educuation",
      },
    ],
  },
  {
    titleImg: "/images/FamilyRelationships.webp",
    title: "Family and Relationships",
    questions: [
      {
        question: "What is your marital status?",
        options: [
          "Divorced",
          "Engaged",
          "In a stable relationship but not living with partner",
          "Living with Partner",
          "Married",
          "Separated",
          "Single, never married",
          "Widowed",
        ],
        input: "dropdown",
        inputType: "ALPHANUMERIC",
        name: "Marital Status",
      },
    ],
  },
];

const AboutMe = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  // const [open, setOpen] = useState(false);

  const { user } = useSelector((state) => state.user);

  // State to manage which question set is currently shown
  const [currentIndex, setCurrentIndex] = useState(0);


  const current = quesData[currentIndex];

  const [dropdownOpen, setDropdownOpen] = useState([]); // Tracks open dropdowns
  const [selectedAnswers, setSelectedAnswers] = useState({}); // Stores selected dropdown answers
  const [textAnswers, setTextAnswers] = useState({}); // Stores textarea answers

  // Track user's progress score
  const [totalScore, setTotalScore] = useState(0);



  var userAnswers;
  var length = 0;
  if (user && user.data) {
    userAnswers = user?.data?.answers?.[0] || {};
    length = Object.keys(userAnswers).length;
  }

  const [submitting, setSubmitting] = useState(false); // Track the submission state (loading or not)


  // Initialize dropdown state for current question set
  useEffect(() => {
    setDropdownOpen(Array(current.questions.length).fill(false));
  }, [currentIndex, length, user, current.questions.length]);

  // Fill inputs from API answers (autofill)
  useEffect(() => {
    if (!user || !current || !current.questions) return;

    const filledDropdowns = {};
    const filledTexts = {};

    const backendAnswers = user?.data?.answers?.[0];
    if (backendAnswers) {
      current.questions.forEach((question) => {
        const key = question.name;
        const value = backendAnswers[key];

        if (value) {
          if (question.input === "dropdown") {
            filledDropdowns[key] = value;
          } else if (question.input === "textarea") {
            filledTexts[key] = value;
          }
        }
      });

      setSelectedAnswers((prev) => ({ ...prev, ...filledDropdowns }));
      setTextAnswers((prev) => ({ ...prev, ...filledTexts }));
    }
  }, [user, currentIndex]);

  // 🔥 Progress calculation from all steps
  useEffect(() => {
    const allQuestions = quesData.flatMap((step) => step.questions);
    const total = allQuestions.length;

    let completed = 0;
    allQuestions.forEach((q) => {
      const key = q.name;
      const selected = selectedAnswers[key];
      const typed = textAnswers[key];

      if (
        (typeof selected === "string" && selected.trim() !== "") ||
        (typeof typed === "string" && typed.trim() !== "")
      ) {
        completed++;
      }
    });

    const percentage = Math.min((completed / total) * 100, 100);
    setTotalScore(percentage);
  }, [selectedAnswers, textAnswers, quesData]);



  // Toggle individual dropdown visibility
  const toggleDropdown = (idx) => {
    setDropdownOpen((prev) => prev.map((val, i) => (i === idx ? !val : false)));
  };

  // Handle dropdown option selection
  const handleSelect = (index, value, name) => {
    const isAlreadyAnswered = selectedAnswers.hasOwnProperty(name); // Check if the answer is already filled
    setSelectedAnswers((prev) => ({ ...prev, [name]: value })); // Update the selected answer

    if (!isAlreadyAnswered) {
      setTotalScore((prevScore) => Math.min(prevScore + 12.3, 100)); // Increment progress score
    }

    toggleDropdown(index); // Close the dropdown
  };


  const handleTextChange = (name, value) => {
    setTextAnswers((prev) => {
      const alreadyAnswered = !!prev[name];
      const updated = { ...prev, [name]: value };

      if (!alreadyAnswered && value.trim().length > 0) {
        setTotalScore((prevScore) => Math.min(prevScore + 12.3, 100));
      }

      return updated;
    });
  };


  // Translate percentage to transform position for progress label
  const getTransform = (score) => {
    if (score === 0) return "translateX(-10%)";
    if (score >= 100) return "translateX(-60%)";

    // b/w -10% and -60%
    const min = -10;
    const max = -60;
    const transformValue = min + (score / 100) * (max - min);
    return `translateX(${transformValue}%)`;
  };

  const total = current.questions.length;

  const completed = current.questions.filter(
    (q) => selectedAnswers[q.name] || textAnswers[q.name]
  ).length;

  const isAllComplete = completed === total;
  const label = total === 1 && completed === 0 ? "Complete" : "Completed";

  const goPrevious = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  // Go to the next question group
  const goNext = () => {
    if (isAllComplete && currentIndex < quesData.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else if (!isAllComplete) {
      alert("Please answer all questions before proceeding.");
    }
  };

  // Handle final submit
  const handleSubmit = async () => {
  const backendAnswers = user?.data?.answers?.[0] || {};

  const updatedAnswers = {
    ...backendAnswers,             
    ...selectedAnswers,            
    ...textAnswers,              
  };

  const payload = {
    ...user,
    aboutMeAnswers: updatedAnswers,  // ✅ Send full updated answers
  };

  try {
    setSubmitting(true);
    await dispatch(updateAnswers(payload)).unwrap();
    await dispatch(getUser());
    router.push("/offers/complete_serveys");
  } catch (err) {
    console.error("Submission error:", err);
    alert("Something went wrong while submitting. Please try again.");
  } finally {
    setSubmitting(false);
  }
};

  return (
    <>
      <div className="w-full max-w-[67rem] mx-auto pt-25 pb-10 flex flex-col gap-8">
        {/* Survey card section */}
        <div className="flex flex-col gap-8">
          <div className="border border-gray-200 rounded-3xl p-6 flex flex-col gap-5 bg-gray-50">
            <div className="flex justify-between items-center">
              <Image
                src={current.titleImg}
                alt="Card cap"
                width={56}
                height={56}
                className="category-image border border-gray-300 rounded-2xl "
              />

              <div className="text-sm text-gray-400 font-semibold">
                <span
                  className={`${isAllComplete ? "text-black" : "text-gray-500"
                    }`}
                >
                  {completed}
                </span>
                <span
                  className={`${isAllComplete ? "text-black" : "text-gray-500"
                    }`}
                >
                  /
                </span>
                <span
                  className={`${isAllComplete ? "text-black" : "text-gray-500"
                    }`}
                >
                  {total}
                </span>
                <span
                  className={`${isAllComplete ? "text-black" : "text-gray-500"
                    }`}
                >
                  {label}
                </span>
              </div>
            </div>

            <h6 className="text-2xl font-bold">{current.title}</h6>

            {/* Progress bar with label */}
            <div className="flex gap-8 items-center">
              <div className="h-[8px] bg-gray-200 rounded-2xl w-full progress-bar">
                <div
                  className={`h-[8px] relative rounded-2xl transition-[width] duration-[600ms] border border-gray-300 ease-in-out bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)]`}
                  style={{
                    width: `${Math.min(Math.floor(totalScore), 100)}%`
                  }}
                >
                  <div
                    style={{
                      left: "100%",
                      transform: getTransform(totalScore),
                    }}
                    // style={{
                    //   right: 0,
                    //   transform: "translateX(50%)",
                    // }}

                    className={`absolute top-[-8] text-xs text-white font-bold bg-black py-1 px-2 rounded-md`}
                  >
                    {Math.floor(totalScore)}%
                  </div>
                </div>
              </div>
              <div className="goal flex gap-2 items-center">
                <div className="font-bold text-md text-[#101010] tracking-[-0.32px]">
                  $0.75/750
                </div>

                <Image
                  src="/images/QT.svg"
                  alt="QT-image"
                  width={32}
                  height={32}
                />
              </div>
            </div>
          </div>

          {/* Questions Section */}
          <div className="p-[24px] border shadow-md border-gray-200 flex flex-col rounded-3xl bg-gray-50 ">
            {current.questions.map((item, index) => (
              <div key={index} className="flex items-start flex-col gap-2 mb-8">
                <div className="flex justify-center items-center gap-3 ">
                  <div className="flex justify-center items-center h-[20px] w-[20px] bg-[#5C3BCF] rounded-full">
                    {selectedAnswers[item.name] || textAnswers[item.name] ? (
                      <svg
                        stroke="currentColor"
                        fill="#ffff"
                        strokeWidth="0"
                        viewBox="0 0 512 512"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-2xl h-[50%]"
                      >
                        <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"></path>
                      </svg>
                    ) : (
                      <div className="bg-gray-500 text-white rounded-full min-w-[20px] h-[20px] flex justify-center items-center">
                        <span className="font-semibold">{index + 1}</span>
                      </div>
                    )}
                  </div>
                  <h6 className="font-semibold text-base ">{item.question}</h6>
                </div>

                {item.input === "dropdown" ? (
                  <div className="w-full relative mt-4">
                    <button
                      // onClick={() => setIsOpen(!isOpen)}
                      onClick={() => toggleDropdown(index)}
                      className="w-full flex justify-between items-center border border-gray-300 px-[12px] py-[16px] rounded-xl bg-white shadow-sm"
                    >
                      <span>
                        {selectedAnswers[item.name] ||
                          "Please select one answer"}
                      </span>
                      <span
                        className={`ml-2 w-4 h-4 text-xs transition-transform duration-200 
                          ${dropdownOpen[index] ? "rotate-180 text-[#5C3BCF]" : "rotate-0 text-gray-500"}`}
                      >
                        ▼
                      </span>
                    </button>

                    {dropdownOpen[index] && (
                      <div className="absolute w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-64 overflow-y-auto z-10 mt-1">
                        <input
                          type="text"
                          placeholder="Search..."
                          className="w-full px-3 py-2 border-b border-gray-200 outline-none"
                          name={item.name}
                        />
                        {item.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() =>
                              handleSelect(index, option, item.name)
                            }
                            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : item.input === "textarea" ? (
                  <textarea
                    cols="30"
                    rows="5"
                    value={textAnswers[item.name] || ""}
                    onChange={(e) =>
                      handleTextChange(item.name, e.target.value)
                    }
                    className="w-full mt-4 p-3 border border-gray-300 rounded-xl"
                  ></textarea>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Controls */}
        <div className="bottom-pagination flex justify-between ">
          <div>
            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className={`rounded-full cursor-pointer px-6 py-3 text-white font-bold ${submitting ? "bg-gray-400" : "bg-[#5C3BCF] hover:bg-[#293072]"
                }`}
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </div>
          <div className="flex gap-3">

            <button
              onClick={goPrevious}
              disabled={currentIndex == 0}
              className={`rounded-full h-[45px] w-[45px] flex justify-center items-center font-bold text-white
  ${currentIndex === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-[#293072] hover:bg-[#5C3BCF]"}
`}

            // className="rounded-full bg-[#293072] hover:bg-[#5C3BCF] text-white font-bold h-[45px] w-[45px] flex justify-center items-center"
            >
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="0"
                viewBox="0 0 24 24"
                className="pagination-icon text-[20px]"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16.2426 6.34317L14.8284 4.92896L7.75739 12L14.8285 19.0711L16.2427 17.6569L10.5858 12L16.2426 6.34317Z"
                  fill="currentColor"
                ></path>
              </svg>
            </button>


            {/* Next Button */}

            <button
              onClick={goNext}
              disabled={currentIndex === quesData.length - 1}
              className={`rounded-full h-[45px] w-[45px] flex justify-center items-center font-bold text-white
  ${currentIndex === quesData.length - 1 ? "bg-gray-400 cursor-not-allowed" : "bg-[#293072] hover:bg-[#5C3BCF]"}
`}
            // className="rounded-full cursor-pointer bg-[#293072] hover:bg-[#5C3BCF] text-white h-[45px] w-[45px] flex justify-center items-center"
            >
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="0"
                viewBox="0 0 24 24"
                className="pagination-icon text-[20px]"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.5858 6.34317L12 4.92896L19.0711 12L12 19.0711L10.5858 17.6569L16.2427 12L10.5858 6.34317Z"
                  fill="currentColor"
                ></path>
              </svg>
            </button>

          </div>
        </div>
      </div>
    </>
  );
};

export default AboutMe;
