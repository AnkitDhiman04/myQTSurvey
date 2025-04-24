"use client";

import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { useSelector } from "react-redux";
import { ChevronDown } from "lucide-react";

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

  const [currentIndex, setCurrentIndex] = useState(0);
  const current = quesData[currentIndex];

  const [dropdownOpen, setDropdownOpen] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [textAnswers, setTextAnswers] = useState({});
  const [totalScore, setTotalScore] = useState(0);

  const { user } = useSelector((state) => state.LoadUser);
  
    useEffect(() => {
      if (!user) {
        router.push('/login');
      }
    }, [user]);

  useEffect(() => {
    setDropdownOpen(Array(current.questions.length).fill(false));
  }, [currentIndex]);

  const toggleDropdown = (idx) => {
    setDropdownOpen((prev) => prev.map((val, i) => (i === idx ? !val : false)));
  };

  const handleSelect = (index, value, name) => {
    const isAlreadyAnswered = selectedAnswers.hasOwnProperty(name);

    setSelectedAnswers((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (!isAlreadyAnswered) {
      setTotalScore((prevScore) => Math.min(prevScore + 14.3, 100));
    }

    toggleDropdown(index);
  };

  const handleTextChange = (name, value) => {
    setTextAnswers((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (value.length > 0 && !textAnswers[name]) {
      setTotalScore((prevScore) => Math.min(prevScore + 14.3, 100));
    }
  };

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

  const goNext = () => {
    if (currentIndex < quesData.length - 1) setCurrentIndex((prev) => prev + 1);
  };

  return (
    <>
      <div className="w-full max-w-[67rem] mx-auto pt-25 pb-10 flex flex-col gap-8">
        <div className="flex flex-col gap-8">
          <div className="border border-gray-200 rounded-3xl p-6 flex flex-col gap-5 bg-gray-50">
            <div className="flex justify-between items-center">
              <img
                src={current.titleImg}
                alt="Card cap"
                className="category-image border border-gray-300 rounded-2xl w-[56px] h-[56px]"
              />

              <div className="text-sm text-gray-400 font-semibold">
                <span className={`${isAllComplete ? "text-black" : "text-gray-500"}`}>{completed}</span>
                <span className={`${isAllComplete ? "text-black" : "text-gray-500"}`}>/</span>
                <span className={`${isAllComplete ? "text-black" : "text-gray-500"}`}>{total}</span>
                <span className={`${isAllComplete ? "text-black" : "text-gray-500"}`}>{label}</span>
              </div>
            </div>

            <h6 className="text-2xl font-bold">{current.title}</h6>
            <div className="flex gap-8 items-center">
              <div className="h-[8px] bg-gray-200 rounded-2xl w-full progress-bar">
                <div
                  className={`h-[8px] relative rounded-2xl transition-[width] duration-[600ms] ease-in-out`}
                  style={{
                    width: `${Math.min(Math.floor(totalScore), 300)}%`,
                    background:
                      "linear-gradient(90deg, rgb(187, 41, 151) 0%, rgb(255, 56, 92) 50%, rgb(243, 145, 34) 100%)",
                  }}
                >
                  <div
                    style={{
                      left: "100%",
                      transform: getTransform(totalScore),
                    }}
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
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="16"
                  fill="none"
                  viewBox="0 0 16 16"
                >
                  <path
                    fill="#EC2A4D"
                    d="M8 16A8.001 8.001 0 0 1 8 0a8 8 0 0 1 8 7.999 8 8 0 0 1-8 7.999zm.017-14.882a6.87 6.87 0 0 0-6.738 8.207c.004.026.021.122.057.264.012.047.021.093.035.14h.005c.234.765.97 2.39 3.076 2.39 1.572 0 2.422-1.326 2.688-2.293l1.427-5.177h-.781l-.17.338c-.2-.302-.54-.46-.983-.46-.921 0-1.797.762-2.107 1.88L4.21 7.553c-.3 1.09.159 1.842 1.08 1.842.32 0 .63-.094.908-.254l-.188.685c-.146.533-.634 1.216-1.574 1.216-1.736 0-2.029-1.8-2.029-1.8h-.005A5.75 5.75 0 1 1 6.31 13.48a.562.562 0 1 0-.307 1.077c.636.193 1.312.299 2.012.299a6.867 6.867 0 0 0 6.87-6.87 6.867 6.867 0 0 0-6.867-6.87zm1.819 4.444h-.772l-1.838 6.672h1.081l.524-1.899c.169.206.436.33.755.33.96 0 1.802-.741 2.13-1.936l.365-1.324c.329-1.192-.102-1.944-1.062-1.944-.424 0-.917.254-1.245.565l.062-.46zm.752 3.167c-.167.6-.469.883-.883.883s-.588-.318-.434-.883l.365-1.324c.164-.591.51-.893.924-.893s.559.292.392.893zm-5.26-1.178.317-1.147c.15-.546.448-.809.872-.809.423 0 .585.263.44.79l-.321 1.166c-.146.527-.453.79-.876.79-.424 0-.577-.263-.431-.79"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <div
           className="p-[24px] border shadow-md border-gray-200 flex flex-col rounded-3xl bg-gray-50 "
          >
          {current.questions.map((item, index) => (
              <div key={index} className="flex items-start flex-col gap-2 mb-8">
                <div className="flex justify-center items-center gap-3 ">
                  <div className="flex justify-center items-center h-[20px] w-[20px] bg-red-500 rounded-full">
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
                      <ChevronDown className="w-4 h-4" />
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

        {/* right left btn */}
        <div className="bottom-pagination flex justify-end ">
          <div className="flex gap-3">
            <button
              onClick={goPrevious}
              className="rounded-full bg-[#f33552] hover:bg-red-500 text-white font-bold h-[45px] w-[45px] flex justify-center items-center"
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

            <button
              onClick={goNext}
              className="rounded-full bg-[#f33552] hover:bg-red-500 text-white h-[45px] w-[45px] flex justify-center items-center"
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
