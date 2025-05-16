"use client";

import SupportHeader from "../../../Components/commonComponents/supportHeader";
import { useState } from "react";
import Link from "next/link";
import FaqSection from "../../../Components/commonComponents/FaqSection";
import Image from "next/image";

export default function Account() {
  const [openIndex1, setOpenIndex1] = useState(null);
  const [openIndex2, setOpenIndex2] = useState(null);
  const [openIndex3, setOpenIndex3] = useState(null);
  const [openIndex4, setOpenIndex4] = useState(null);
  const [openIndex5, setOpenIndex5] = useState(null);

  const handleToggle1 = (index) => {
    setOpenIndex1((prev) => (prev === index ? null : index));
  };
  const handleToggle2 = (index) => {
    setOpenIndex2((prev) => (prev === index ? null : index));
  };
  const handleToggle3 = (index) => {
    setOpenIndex3((prev) => (prev === index ? null : index));
  };
  const handleToggle4 = (index) => {
    setOpenIndex4((prev) => (prev === index ? null : index));
  };
  const handleToggle5 = (index) => {
    setOpenIndex5((prev) => (prev === index ? null : index));
  };

  
  
  const myAccount = [
    {
      question: "I can&rsquo;t log in, what should I do?",
      answer: `
        <p>Logins may sometimes fail due to various reasons. Here are the solutions we can offer.</p>

<h3>Forgot Your Password</h3>
<p>If you forgot your password, please follow the instructions below to reset your password:</p>
<ol class="list-decimal ml-8 py-2">
  <li>Click <strong>"Forgot Password"</strong> on the login screen.</li>
  <li>Enter your registered email and click <strong>"Send Password"</strong></li>
  <li>Open your email and click the <strong>"Reset Password"</strong> link in the email we sent you.</li>
  <li>Enter your new password and click <strong>"Submit."</strong></li>
</ol>

<Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/17826302822803"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />

<p><strong>Note:</strong> If you had five or more incorrect login attempts in a short period of time, wait one hour before attempting to log in again.</p>

<p>If the above has failed, you may be blocked by our security system. In this case, please <a href="/support" class="text-[#ec2a4d] font-bold underline">submit a ticket</a>.</p>

<h3>We Are Unable To Process Your Request</h3>
<p>Our automated security system has discovered an anomaly within your account. Please try the following:</p>
<ul class="list-disc ml-8 py-2">
  <li>Make sure that you are <strong>NOT</strong> connected to any VPNs or proxies. If you are, disconnect immediately and attempt to log in again.</li>
  <li>Check that there are <strong>NO</strong> extensions, software, or devices hiding your location or masking your IP.</li>
</ul>
<p>If you are still having issues, please <a href="/support" class="text-[#ec2a4d] font-bold underline">submit a ticket</a>.</p>

<h3>Your Account Has Been Flagged for Suspicious Activity</h3>
<p>Contact support if you receive this error. You are receiving this error because you may have logged in through a country other than the country you signed up in. When creating the ticket, please include the reason why a different country was detected.</p>

        `,
    },
    {
      question: "How do I add my PayPal email?",
      answer: `
        <p>You can add your PayPal email in the <strong>Wallets</strong> tab of your profile.</p>

<p>To add your PayPal email:</p>

<ol class="list-decimal ml-8 py-2">
  <li>Click on the hamburger menu on the upper right side of the navigation bar and select <strong>"Settings"</strong>.</li>
  <li>Select the <strong>"Wallets"</strong> tab.</li>
  <li>Click the <strong>"Connect with PayPal"</strong> button.</li>
  <li>You will be prompted to PayPal login section, enter your details and click on <strong>"Log In"</strong>.</li>
</ol>

<Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/19574597977747"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />

        `,
    },
    {
      question: "Access Denied Error",
      answer:
        `
<p>An access denied error could occur for many reasons, but typically, it&rsquo;s as a result of the user attempting to access their account through countries outside of their origin. Furthermore, it could be due to other suspicious means of access. To assist further, you must <a href="/support" class="text-[#ec2a4d] font-bold underline">submit a ticket</a>.</p>

        `,
    },
    {
      question: "Verifying Your Account With Identification",
      answer:
      `
      <p>
  If you are receiving a message which states that you need to verify your account, please follow the instructions in the prompt shown when you log in to the members area. Within the prompt, you will notice a link, which takes you to our verification partner – <strong>Vouched.ID</strong>. In addition, you would have also received an email stating the instructions to verify your account.
</p>

<p>
  After you submit your identification, you simply need to wait! Our support staff processes identification checks daily, and you should receive a response within <strong>48 business hours</strong>. If you don&rsquo;t receive a response within <strong>72 business hours</strong>, please feel free to reply to the original verification email sent to you.
</p>

      `
    },
    {
      question: "How do I unlink my PayPal email from QTSurveys?",
      answer:
      `
      <p>You can unlink your PayPal from QTSurveys via the PayPal website.</p>

<p>To unlink your PayPal email:</p>

<ol class="list-decimal ml-8 py-2">
  <li>Log in to <a href="https://www.paypal.com" target="_blank" rel="noopener noreferrer">PayPal.com</a>.</li>
  <li>Click on the <strong>Cog</strong> or <strong>Settings</strong> icon next to the bell on the top right-hand section.</li>
  <li>Click on the <strong>"Data & Privacy"</strong> tab.</li>
  <li>Go to <strong>"Permissions you&rsquo;ve given."</strong></li>
  <li>Click <strong>"Remove"</strong> next to <strong>QTSurveys</strong>.</li>
</ol>

      `
    },
    {
      question: "My account is under review, what do I do?",
      answer:
      `
      <p>Our sign-up process is designed to be as quick and easy as possible. On occasions, there is a minor hiccup that requires a certain account to be manually reviewed. Each account in review will receive an email from our security team. If you can&rsquo;t find the email in your inbox, you may check your Spam folder.</p>

<p>If you are unable to find the email, you may submit a ticket with the email you signed up with, so we can help you. Depending on your account, you may be asked to connect to a PayPal account.</p>

      `
    },
  ];

  const phoneEmail = [
    {
      question: "I didn&rsquo;t receive the activation email, I cannot activate my account.",
      answer: `
        <p>We&rsquo;re sorry you&rsquo;re having trouble activating your account. If you are unable to locate the activation email in your Inbox, please check your Spam folder.</p>

<p>Once you find our email, choose <strong>"Mark as safe"</strong> or <strong>"Not Spam"</strong> so that you are able to receive emails in the future. You may also refer to this article to learn how to whitelist on specific email providers.</p>

        `,
    },
    {
      question: "How do I complete the phone verification?",
      answer: `
        <p>To verify your mobile device, kindly follow the steps below:</p>

<ol class="list-decimal ml-8 py-2">
  <li>Click <strong>"Settings"</strong> under <strong>Others</strong> by clicking the hamburger menu located at the top right if you are using desktop and lower right if you are on mobile.</li>
  <li>Enter your number in the phone number field.</li>
  <li>Enter the confirmation PIN sent to your mobile device.</li>
</ol>

<p>If you haven&rsquo;t received the confirmation PIN, please ensure that your phone number is entered correctly. To receive the confirmation PIN, you must enter your phone number in the correct format:</p>

<pre>
     (+)(Country Code)(Phone Number)
     
     United States
     +1
     Sample Phone Number: +12223334444
     
     Spain
     +34
     
     India
     +91
</pre>

<p>If you are still having issues verifying your mobile device, please submit a ticket to our customer support team.</p>


<Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/17826162546067"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />

        `,
    },
    {
      question: "Where is my confirmation PIN? I haven&rsquo;t received anything.",
      answer:
        `
<p>Here are some things you can try if you are having issues confirming your mobile number:</p>

<ol class="list-decimal ml-8 py-2">
  <li><strong>Double-check the phone number entered in your profile</strong>, as this is the most common issue. If you entered an incorrect number, input the correct number and proceed with the SMS or voice confirmation.</li>
  <li>If you are unable to receive an SMS, try the voice option. Sometimes, networks can experience delays or may preemptively block a message.</li>
  <li><strong>If you&rsquo;ve changed your phone number 3 times in one week</strong>, you must wait 7 days to re-enter a phone number.</li>
</ol>

<p>If any of these solutions do not resolve the issue, please <a href="your-ticket-link-here" target="_blank" rel="noopener noreferrer">submit a ticket</a> so we can further assist you.</p>

        `,
    },
    {
      question: "What is the correct phone number format?",
      answer:
      `
      <p>To receive the confirmation PIN, kindly enter your number in the following format:</p>

<pre>
    (+)(Country Code)(Phone Number)

    Example:

    United States
    +1222333444

    Spain
    +34

    India
    +91
</pre>


      `
    },
    
  ];

  const pointsData = [
    {
      question: "Missing Offer Points? Here&rsquo;s How to Contact Offer Walls for Missing Payouts",
      answer: `
<p>If you have missing points or general questions regarding an offerwall, you can typically contact their support team directly through their website or app. Here are the general steps to follow:</p>

<ol class="list-decimal ml-8 py-2">
  <li>Visit the offerwall provider&rsquo;s website or app and look for a <strong>"Contact Us"</strong> or <strong>"Support"</strong> page. This may be located in the footer or navigation menu.</li>
  <li>Fill out the support form with your name, email address, and a detailed description of your issue. Be sure to include any relevant account or transaction information, such as your user ID, offer ID, and payout amount.</li>
  <li>Submit your request and wait for a response from the offerwall provider&rsquo;s support team. They may ask for additional information or documentation to help resolve your issue.</li>
</ol>

<p>Alternatively, you may be able to contact the offerwall provider&rsquo;s support team through email. Look for this information on their website or app and use it to reach out to them directly.</p>

<p>It&rsquo;s important to be patient when waiting for a response from an offerwall provider&rsquo;s support team, as they may receive a high volume of inquiries. If you don&rsquo;t hear back within a reasonable amount of time (7 business days), you may want to follow up with a second request or try a different method of contacting them.</p>

        `,
    },
    {
      question: "How do I view my points history?",
      answer: `
        <p>Here&rsquo;s how you can view your points history. At the upper right side corner of the member&rsquo;s page near the hamburger menu, click on the red button showing your current points. You will be redirected to your current level and points history. </p>


<Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/19669367080339"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />

        `,
    },
    {
      question: "What are frozen points?",
      answer:
        `
<p>Frozen points are inaccessible points removed from your points balance. You can&rsquo;t redeem any frozen points. Here are the situations that may result in frozen points:</p>

<ol class="list-decimal ml-8 py-2">
  <li><strong>Security risks</strong></li>
  <li><strong>Bot behavior</strong></li>
  <li><strong>Usage of emulators</strong></li>
  <li><strong>Hacking attempts</strong></li>
  <li><strong>Delayed payment by advertisers</strong></li>
  <li><strong>Malicious intent</strong></li>
  <li><strong>Providing false information when completing surveys/offers</strong></li>
  <li><strong>Using automated software or other means to get around our system and complete offers</strong></li>
</ol>

<p>Frozen points are released within 15-45 days in a frozen state, assuming the advertiser compensates QTSurveys.</p>

        `,
    },
    {
      question: "How much are points worth?",
      answer:
      `
      <p>
  1,000 points equate to $1.00, meaning each point has a value of $0.001.
</p>

      `
    },
    {
      question: "Do points expire?",
      answer:
      `
      <p>No, points you earn do not expire.</p>

      `
    },
    {
      question: "Why are there reversals of points in my account?",
      answer:
      `
      <p>We receive reversals from providers due to dissatisfactory or low-quality completions. Reasons for reversals may include the following:</p>

<ol class="list-decimal ml-8 py-2">
  <li><strong>Falsifying information to qualify for surveys</strong></li>
  <li><strong>Rushing through offers/surveys</strong></li>
  <li><strong>Providing inconsistent information while completing an offer or survey</strong></li>
  <li><strong>Using VPNs, proxies, or other fraudulent means to complete offers</strong></li>
</ol>

      `
    },
  ];

  const generalData = [
    {
      question: "What is a ZIP Code?",
      answer: `
        <p>A ZIP code (also known as post code, postal code, post code, or PIN) is a combination of characters for the purpose of sorting mail. You need to enter this information on your profile to match you up with relevant surveys. Survey walls such as CINT need your zip code to provide surveys that target your specific demographic.</p>

        `,
    },
    {
      question: "How do I enter my home address?",
      answer: `
        <p>You can add your PayPal email in the <strong>Wallets</strong> tab of your profile.</p>

<p>To enter your home address, kindly follow the steps below:</p>

<ol class="list-decimal ml-8 py-2">
 <li>On the right side of the navigation area, click on the hamburger menu. Under Options, select .<strong>"Settings"</strong>.
 <Image
        src="	https://grabpoints.zendesk.com/hc/article_attachments/19571374763795"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      /> 
 </li>
  <li>Enter your home address information in the "Address" section.</li>
</ol>

        `,
    },
    {
      question: "Why was my account suspended?",
      answer:
        `
<p>Accounts are suspended for violating our terms of services. For security reasons, we do not provide the exact reason for suspension. Generally, accounts are suspended for one of the following reasons:</p>

<ol class="list-decimal ml-8 py-2">
  <li><strong>Invalid / fraudulent referrals</strong></li>
  <li><strong>Usage of VPN and Proxy servers</strong></li>
  <li><strong>Fraudulently completing offers</strong></li>
  <li><strong>Entering fictitious information when completing offers</strong></li>
</ol>

        `,
    },
    
  ];


  const termsData = [
    {
      question: "What countries are not allowed to join?",
      answer: `
        <p>We are currently closed for registration in the following countries:</p>

<ol class="list-decimal ml-8 py-2">
  <li><strong>Cuba</strong></li>
  <li><strong>Hong Kong</strong></li>
  <li><strong>Iran</strong></li>
  <li><strong>North Korea</strong></li>
  <li><strong>Syria</strong></li>
</ol>

        `,
    },
    {
      question: "Can I transfer my points to another account?",
      answer: `
        <p>Transferring points to another account is prohibited. As per our terms: Points are non-transferable and are void if transferred. Points and/or rewards cannot be bartered or sold.</p>
        `,
    },
    {
      question: "Can I use a VPN or Proxy?",
      answer:
        `
<p>Using a VPN or proxy is a violation of our terms of service. Usage of VPN or Proxy servers will result in suspension of your account.</p>

        `,
    },
    
  ];

 

  return (
    <>
      <SupportHeader />

      <div className="container max-w-[67rem] mx-auto mt-5 flex gap-2 items-center justify-center md:justify-start">
        <Link
          href="/"
          className="text-sm underline underline-offset-4 text-black"
        >
          QTSurvey
        </Link>
        <span>
          
          <Image
                      src="/images/rightArrow.svg"
                      alt="Right arrow"
                      width={15}
                      height={15}
                      style={{ color: "rgb(188, 195, 200)" }}
                    />
        </span>
        <p className="text-sm text-gray-500">Submit a request</p>
      </div>

      <div className="w-full  pt-5 pb-15">
        <div className="w-full max-w-[67rem] mx-auto flex flex-col py-8 px-4">
          <h2 className="text-4xl font-bold mb-10">Account</h2>
          <h2 className="text-2xl font-bold mb-4">My Account</h2>

          <div className="space-y-4">
            {myAccount.map((item, index) => {
              // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />

              return (
                <FaqSection
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex1 === index}
                  onClick={() => handleToggle1(index)}
                />
              );
            })}
          </div>

          <div className="py-5 font-bold text-md flex justify-end pt-12">
            <Link href="#">
              See all 14 articles{" "}
              <span className="text-[#293072] text-xl font-bold"> →</span>
            </Link>
          </div>

          <h2 className="text-2xl font-bold my-4">
            Phone & Email Verification
          </h2>

          <div className="space-y-4">
            {phoneEmail.map((item, index) => {
              // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />

              return (
                <FaqSection
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex2 === index}
                  onClick={() => handleToggle2(index)}
                />
              );
            })}
          </div>

          <h2 className="text-2xl font-bold my-4 pt-10">Points</h2>

          <div className="space-y-4">
            {pointsData.map((item, index) => {
              // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />

              return (
                <FaqSection
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex3 === index}
                  onClick={() => handleToggle3(index)}
                />
              );
            })}
          </div>

          <h2 className="text-2xl font-bold my-4 pt-10">General</h2>

          <div className="space-y-4">
            {generalData.map((item, index) => {
              // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />

              return (
                <FaqSection
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex4 === index}
                  onClick={() => handleToggle4(index)}
                />
              );
            })}
          </div>

          <h2 className="text-2xl font-bold my-4 pt-10">Terms</h2>

          <div className="space-y-4">
            {termsData.map((item, index) => {
              return (
                <FaqSection
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex5 === index}
                  onClick={() => handleToggle5(index)}
                />
              );
            })}
          </div>
        </div>
      </div>

    </>
  );
}
