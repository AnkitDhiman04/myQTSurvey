"use client";

import SupportHeader from "../../../Components/commonComponents/supportHeader";
import FaqSection from "../../../Components/commonComponents/FaqSection";
import Link from "next/link";
import { useState } from "react";
import Image from 'next/image';


export default function Earn() {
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

  const surveysData = [
    {
      question:
        "Missing Survey Points? Here&rsquo;s How to Contact Survey Providers and Get Help",
      answer: `
        <p>It can be frustrating to complete a survey and not receive the promised points or rewards. This may occur due to technical issues, incomplete survey responses, or delayed processing times. If this happens, it&rsquo;s best to reach out to the survey company&rsquo;s customer service and provide proof of completion to resolve the issue.</p>

<p>Once a request is submitted, members can typically expect a response from the provider&rsquo;s support team within an average of <strong>5 business days</strong>, excluding weekends and holidays.</p>

<h2 class="mt-4 font-semibold text-gray-800">BitLabs</h2> <br />
<p><strong>BitLabs</strong> is a popular platform for earning rewards by completing surveys. However, sometimes users may not receive the expected points for completing a survey. If this happens, it is important to report the missing points to BitLabs Surveys so that they can investigate the issue and rectify it.</p>

<p>To report missing points in BitLabs Surveys, users can use the following link:<br>
  <a href="#" target="_blank" rel="noopener noreferrer">
    https://bitlabssupport.zendesk.com/hc/en-us/requests/new
  </a>
</p>

<ol class="list-decimal ml-8 py-2">
  <li>To start a request, click the dropdown menu.
  
  <Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/38584174133395"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />
  </li>
  <li>Scroll down and click &rsquo;BitLabs Surveys.'
  <Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/38584190276371"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />
  </li>
  <li>Fill out the online form and make sure to include all necessary information or screenshots.
  <Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/38584190276883"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />
  </li>
  <li>Click the 'Submit' button when done.</li>
</ol>

<h3 class="font-semibold text-gray-800">CINT Wall</h3>
<p><strong>CINT Surveys</strong> is a popular platform for online market research surveys. If you have completed a survey on CINT but did not receive your promised points, there&rsquo;s no need to worry. You can easily contact CINT&rsquo;s customer support team using the link below:</p>

<p>
  <a href="https://cint.zendesk.com/hc/en-us/requests/new" target="_blank" rel="noopener noreferrer">
    https://cint.zendesk.com/hc/en-us/requests/new
  </a>
</p>

<p>This link will direct you to the CINT support page, where you can fill out a ticket explaining the issue you encountered. CINT&rsquo;s customer support team will then work to resolve the issue and ensure that you receive your points as soon as possible.</p>

<h3 class="mt-4 font-semibold text-gray-800">Lucid</h3>
<p><strong>Lucid</strong> is part of the CINT Surveys company. To reach out to their support, members can also use the same link:</p>

<p>
  <a href="https://cint.zendesk.com/hc/en-us/requests/new" target="_blank" rel="noopener noreferrer">
    https://cint.zendesk.com/hc/en-us/requests/new
  </a>
</p>

<h3 class="mt-4 font-semibold text-gray-800">CPX Research</h3>
<p>If you completed a survey on <strong>CPX Research</strong> but didn&rsquo;t receive your points, you can easily contact them for assistance. (You may want to include their support link here if available.)</p>


<ol class="list-decimal ml-8 py-2">
  <li>Click the CPX Research survey wall and click on the three stripes three stripes button.png at the top left corner of the page.
  
  <Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/38583787168787"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />
  </li>
  <li>Select "Help" and scroll down to the bottom. You can create a new ticket using the contact form.
  <Image
        src="	https://grabpoints.zendesk.com/hc/article_attachments/38583803548947"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />
  </li>
  <li>Fill out the online form and provide as many relevant details as possible (Reference number, survey date, survey ID number, etc.). You can also include a screenshot or a video.
  <Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/38583803550227"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />
  </li>
  <li>Click the 'Submit' button.</li>
</ol>


        `,
    },
    {
      question: "How do surveys work?",
      answer: `
      <p>Our sign-up process is designed to be as quick and easy as possible. On occasions, there is a minor hiccup that requires a certain account to be manually reviewed. Each account in review will receive an email from our security team. If you can&rsquo;t find the email in your inbox, you may check your Spam folder.</p>

<p>If you are unable to find the email, you may submit a ticket with the email you signed up with, so we can help you. Depending on your account, you may be asked to connect to a PayPal account.</p>

      `,
    },
    {
      question: "How do I complete CINT surveys?",
      answer: `
        <p><strong>CINT</strong> is one of the most popular ways to fast-track your earnings and get your first cash out. Users earn points based on the length of the surveys.</p>

<p><strong>Earn up to $10 or 10,000 points</strong> for each survey completion. CINT surveys can be completed <strong>unlimited times daily</strong>.</p>

<Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/17787071197075"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />

      <h2 class="text-xl font-bold mb-2">Contents</h2>
<ol class="list-decimal list-inside space-y-1 ml-8 py-2">
  <li><a href="#step-1" class="text-red-600 hover:underline">Step 1: How to Get Started</a></li>
  <li><a href="#step-2" class="text-red-600 hover:underline">Step 2: Fill out Your Demographics</a></li>
  <li><a href="#step-3" class="text-red-600 hover:underline">Step 3: Complete Surveys and Earn Points</a></li>
  <li><a href="#tips-and-tricks" class="text-red-600 hover:underline">Tips and Tricks</a></li>

</ol>

<h2 id="step-1" class="text-xl font-bold mt-6 mb-2">Step 1 – How to Get Started</h2>
<p>To access the CINT Wall, you must do the following:</p>
<ol class="list-decimal list-inside ml-8 py-2">
  <li>Login to QTSurveys.</li>
  <li>Complete your <strong>About Me</strong> section under "My Account." Provide basic information needed to match with qualified surveys.</li>
  <li>Make sure to add your <strong>birthday</strong>, <strong>gender</strong>, and <strong>zip code</strong> to your profile.</li>
  <li>Click <strong>CINT</strong> in the homepage under Survey Routers to see a list of surveys that target your demographics. You can also find CINT surveys under <strong>Hot Surveys</strong> on the homepage.</li>
</ol>

<h2 id="step-2" class="text-xl font-bold mt-6 mb-2">Step 2 – Fill out Your Demographics</h2>
<p><strong>CINT Wall</strong> is a survey wall. You must ensure your <strong>birthdate</strong>, <strong>gender</strong>, and <strong>zip code</strong> are completed in your profile to see available surveys. Also, fill out the <strong>About Me</strong> section to unlock more qualified surveys.</p>

<p>Unlike survey routers, CINT doesn&rsquo;t automatically reroute you to surveys. Instead, you&rsquo;ll see a list of available surveys tailored to your profile. Each listing displays the number of points you can earn.</p>

<p>All surveys have a maximum number of completions. To maximize your earnings, refresh the page regularly and take as many surveys as you can while they&rsquo;re still available.</p>

<h2 id="step-3" class="text-xl font-bold mt-6 mb-2">Step 3 – Complete Surveys and Earn Points</h2>
<p>Each completed CINT survey can earn you up to <strong>$10 or 10,000 points</strong>. After completing a survey, points are typically credited within <strong>10 minutes</strong>.</p>

<p>Once you’ve earned at least <strong>2,250 points</strong>, visit the <strong>Rewards Store</strong> to redeem for gift cards or cash.</p>

<p>The survey list includes the estimated completion time and the number of points rewarded, allowing you to plan your earning strategy efficiently.</p>

<Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/17787071208723"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />
<h2 id="tips-and-tricks" class="text-xl font-bold mt-6 mb-2">Tips and Tricks</h2>
<ol class="list-disc list-inside space-y-1 ml-8 py-2">
  <li>Don&rsquo;t falsify your information to access more surveys — this can result in bans or suspension.</li>
  <li>Complete your full profile to access more and better-matched surveys.</li>
  <li>Surveys refresh every <strong>10 minutes</strong> — check back often.</li>
  <li>Enable browser notifications and check your email frequently for new survey alerts.</li>
  <li>Use the <strong>Live Feed</strong> and <strong>Leaderboard</strong> to see which providers currently have active inventory.</li>
  <li>Answer surveys honestly and thoroughly for a better experience and more consistent rewards.</li>
</ol>


        `,
    },
    {
      question: "How do I complete YourSurveys?",
      answer: `
<p>YourSurveys remains as one of the most popular survey routers on QTSurveys. You can complete unlimited surveys daily. It is also available worldwide.</p>

<Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/17787473478547"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />

      <h2 class="text-xl font-bold mb-2">Contents</h2>
<ol class="list-decimal list-inside space-y-1 ml-8 py-2">
   <li><a href="#step-1" class="text-red-600 hover:underline">Step 1: How to Get Started</a></li>
  <li><a href="#step-2" class="text-red-600 hover:underline">Step 2: Provide Your Demographics</a></li>
  <li><a href="#step-3" class="text-red-600 hover:underline">Step 3: Take Surveys and Earn Points</a></li>
  <li><a href="#quality-score" class="text-red-600 hover:underline">YourSurveys Quality Score</a></li>
  <li><a href="#tips-and-tricks" class="text-red-600 hover:underline">Tips and Tricks</a></li>
</ol>

<h2 id="step-1" class="text-xl font-bold mt-6 mb-2">Step 1 – How to Get Started</h2>
<p>There are two ways to access <strong>YourSurveys</strong>:</p>
<ol class="list-decimal list-inside space-y-1 ml-8 py-2">
  <li>On the homepage under <strong>Hot Surveys</strong>, select <strong>YourSurveys</strong> if any surveys from the provider are currently available.</li>
  <li>Go to <strong>Survey Routers</strong> and click <strong>YourSurveys</strong>.</li>
</ol>

<h2 id="step-2" class="text-xl font-bold mt-6 mb-2">Step 2 – Provide Your Demographics</h2>
<p>Because <strong>YourSurveys</strong> is a survey router, you must answer a new set of questionnaires first. By providing your demographics and other basic information, YourSurveys can route you directly to surveys you are qualified for.</p>

<p class="mt-2"><strong>Important:</strong> It is extremely important to answer these questions honestly. Falsifying your data can result in a ban or account suspension.</p>

<Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/4411783666707"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />
<h2 id="step-3" class="text-xl font-bold mt-6 mb-2">Step 3 – Take Surveys and Earn Points</h2>
<p>Complete a survey successfully and earn <strong>$0.85 (850 points)</strong> within 10 minutes per survey. You can earn unlimited times daily!</p>
<p>Once you have earned at least <strong>2,250 points</strong>, head over to our <strong>Rewards Store</strong> to redeem your favorite reward!</p>

<h2 id="quality-score" class="text-xl font-bold mt-6 mb-2">YourSurveys Quality Score</h2>
<p><strong>Quality scores</strong> reflect your accuracy in surveys over the last three months of activity. Every user starts with a score of 100.</p>
<p>Your score remains at 100 or increases when you consistently provide honest responses and complete surveys properly. However, speeding through surveys or providing inaccurate answers will cause your quality score to drop. Panelists with low quality scores are blocked from future participation.</p>

<p>Here&rsquo;s how your score can decrease:</p>
<ol class="list-decimal list-inside space-y-1 ml-8 py-2">
  <li>Failing quality checks</li>
  <li>Falsifying information just to qualify for surveys (this can result in a ban or account suspension)</li>
  <li>Speeding through surveys</li>
  <li>Rejecting surveys</li>
  <li>Opening multiple surveys at the same time</li>
</ol>

<p>The higher your quality score, the more surveys become available to you. Always aim to maintain a high score (or at least 100) to maximize your survey opportunities.</p>

<h2 id="tips-and-tricks" class="text-xl font-bold mt-6 mb-2">Tips and Tricks</h2>
<ol class="list-decimal list-inside space-y-1 ml-8 py-2">
  <li>Be honest with your demographics to avoid account suspension.</li>
  <li>Take your time answering the surveys to ensure accuracy.</li>
  <li>Remain consistent and truthful in your answers to maintain your quality score.</li>
  <li>Make sure your quality score stays high or at 100 to get more survey opportunities.</li>
</ol>


        `,
    },
    {
      question:
        "Why am I getting an Incomplete Profile error message while trying to answer CINT surveys?",
      answer: `
      <h2 class="text-xl font-bold mt-6 mb-2">Profile Completion Required</h2>
<p>To avoid this error message, you must complete your profile by providing the following information:</p>
<ol class="list-decimal list-inside space-y-1 ml-8 py-2">
  <li><strong>Birth date</strong></li>
  <li><strong>Gender</strong></li>
  <li><strong>ZIP code</strong></li>
</ol>
<p>Please re-visit your profile to complete this information, then access this page again. If the issue persists, kindly submit a ticket by following this <a href="link-to-ticket" class="text-blue-600 hover:underline">link</a>.</p>


      `,
    },
    {
      question: "Why is my YourSurveys quality score failing?",
      answer: `
      <h2 class="text-xl font-bold mt-6 mb-2">Understanding Your Quality Score</h2>
<p>Quality scores are important when it comes to accessing surveys. The higher your quality score, the more surveys you can access. Low scores may result in ban or account suspension.</p>

<p>Your quality score might fail if:</p>
<ol class="list-decimal list-inside space-y-1 ml-8 py-2">
  <li>There are reversals.</li>
  <li>You failed a quality control question. Surveys often include "speed trap" questions that detect falsification. For example, they may ask for your birthday on one page and your age on another to ensure consistency.</li>
</ol>

<p>Unfortunately, we are not familiar with the quality score algorithm of YourSurveys. To resolve any issues with your quality score, we recommend reaching out directly to YourSurveys as they have access to your account.</p>

<p>To avoid lowering your quality score, make sure to:</p>
<ol class="list-decimal list-inside space-y-1 ml-8 py-2">
  <li>Read all questions carefully.</li>
  <li>Ensure your answers match the information you&rsquo;ve provided in your profile.</li>
  <li>Avoid rushing through surveys or attempting to change your demographics.</li>
</ol>
<p>Remember, consistency and honesty are key to maintaining a high quality score!</p>


      `,
    },
  ];

  const offersData = [
    {
      question:
        "I completed an offer or downloaded an app but I haven&rsquo;t received my points.",
      answer: `
        <h2 class="text-xl font-bold mt-6 mb-2">Reasons You May Not Have Received Your Points</h2>
<p>Here are the following reasons why you may not have received your points:</p>
<ol class="list-decimal ml-8 py-2">
  <li><strong>You did not download the app through QTSurveys.</strong></li>
  <li><strong>You have previously downloaded the app and uninstalled it in the past.</strong> Points will not be rewarded if you have already tried the app on the same device.</li>
  <li><strong>You did not spend enough time in the app.</strong> Some offers require that you spend a certain amount of time within the app.</li>
  <li><strong>Points are issued on a delay.</strong> Some advertisers issue points on a delay, so please allow some time for them to be credited.</li>
  <li><strong>You must follow the instructions carefully.</strong> Some offers require you to join, reach a certain level, confirm your email address, etc. Make sure to read the instructions carefully.</li>
  <li><strong>The app is not compatible with your device.</strong> Ensure that the app is compatible with your device for proper functionality.</li>
</ol>
<p>If you&rsquo;ve followed all the steps and still have not received your points, please reach out to our support team for further assistance.</p>

        `,
    },
    {
      question: "What are 'Offers' exactly?",
      answer: `
        <h2 class="text-xl font-bold mt-6 mb-2">How to Access Offers and Earn Points</h2>
<p>Most offers available on our website involve downloading, installing, and using our partnered companies' mobile gaming apps. Once you complete these offers, you can trade your points for a wide selection of rewards available in our Rewards Store.</p>

<p>Our most loyal and top-earning members earn the most points by:</p>

<h3 class="font-semibold mt-4">How to Access Offers:</h3>

<ol class="list-decimal ml-8 py-2">
  <li>Click on the hamburger menu at the top right of the page and select <strong>"Offers"</strong>.</li>
  <li>Scroll down to <strong>"Featured Offers"</strong> on the homepage.</li>
</ol>


<Image
        src="https://grabpoints.zendesk.com/hc/article_attachments/17790303333011"
        alt="Example Image"
        width={600} 
        height={400}
        class="py-5" 
      />
      
      <p>We also have Offer Walls that include trial offers, visiting websites, and cashback offers. </p>
      <Image
              src="	https://grabpoints.zendesk.com/hc/article_attachments/19571806120083"
              alt="Example Image"
              width={600} 
              height={400}
              class="py-5" 
            />

            <ol class="list-decimal ml-8 py-2">
  <li><strong>Trial Offers</strong> - For trial offers, you can choose between paid and non-paid options. This requires you to subscribe to a premium service for a trial period. Regardless of whether the subscription is paid or non-paid, always remember to cancel your subscription if you don’t wish to continue using the app.</li>
  <li><strong>Visit Websites</strong> - This includes visiting our partner websites, validating your email, or taking a couple of surveys.</li>
  <li><strong>Cashback Offers</strong> - We also offer cashback offers where you can earn points by purchasing specific products. Now you have a valid reason to buy them and get rewarded with points when you spend money.</li>
</ol>

        `,
    },
    {
      question: "How can I see what offers other users are completing?",
      answer: `
<p>See the offers other users are completing via Live Feed and Leaderboard.</p>

<ol class="list-decimal ml-8 py-2">
  <li><strong>Live Feed</strong>-  At the member&rsquo;s area, you will see a live feed section. Go to "Leaderboard" and scroll down to the bottom of the page. Watch the live feed to see what&rsquo;s converting for other users in real time. Keep in mind that some offers are targeted by country.
  <Image
              src="https://grabpoints.zendesk.com/hc/article_attachments/17825983948563"
              alt="Example Image"
              width={600} 
              height={400}
              class="py-5" 
            />
  </li>
  <li><strong>Leaderboards</strong>-  Leaderboards are located on the navigation menu.
  <p>The leaderboard shows the top 20 earners yesterday, past week, or past 30 days. You can click "See Activity" to check what surveys and offers they are completing.</p>
  <Image
              src="https://grabpoints.zendesk.com/hc/article_attachments/17825983951507"
              alt="Example Image"
              width={600} 
              height={400}
              class="py-5" 
            />
            <p>Using these tools would help you get updated on top offers to further maximize your earnings. Find the best rewards by regularly checking these two feeds.</p>
  </li>
 
</ol>


        `,
    },
  ];

  const videosData = [
    {
      question: "How can I earn with videos?",
      answer: `
<p>Watch videos and get rewarded with gift cards, cash, and many more! Earn great rewards without leaving the comforts of your home.</p>

<Image
              src="https://grabpoints.zendesk.com/hc/article_attachments/4411872281875"
              alt="Example Image"
              width={600} 
              height={400}
              class="py-5" 
            />

            <h2 class="text-xl font-bold mt-6 mb-2">Contents</h2>
<ol class="list-decimal ml-8 py-2">
  <li><strong>Step 1:</strong> How to Get Started</li>
  <li><strong>Step 2:</strong> Choose a Video Provider</li>
  <li><strong>Step 3:</strong> Watch Videos and Earn Points</li>
  <li><strong>Tips and Tricks</strong></li>
</ol>

<h2 class="text-xl font-bold mt-6 mb-2">Step 1: How to Get Started</h2>
<p>You can access videos by scrolling down the homepage and under "Offer Walls", choose either Hideout.TV or Loot.tv.</p>

<h2 class="text-xl font-bold mt-6 mb-2">Step 2: Choose a Video Provider</h2>
<p>We have two available video providers: <strong>Hideout.TV</strong> and <strong>Loot.tv</strong>.</p>

<p>Each provider features a wide variety of videos that cover everything under the sun, from entertainment and fashion to sports and action. Once you’ve picked the provider you find interesting, you can start watching videos.</p>

<p>The amount of points you’ll be getting varies per channel.</p>

<Image
              src="https://grabpoints.zendesk.com/hc/article_attachments/17788444045203"
              alt="Example Image"
              width={600} 
              height={400}
              class="py-5" 
            />

<h2 class="text-xl font-bold mt-6 mb-2">How to Get Started Watching Videos and Earning Points</h2>

<p>Our members earn a high number of points by watching multiple videos from different providers daily. Here&rsquo;s a quick step-by-step guide to start earning points:</p>

<ol class="list-decimal ml-8 py-2">
  <li>Login to QTSurveys.</li>
  <li>In the homepage, scroll down to "Offer Walls".</li>
  <li>Choose a video provider. The amount of points you earn depends on the provider you choose.</li>
  <li>Watch videos completely and don&rsquo;t skip the ads.</li>
  <li>Make sure you are getting enough ads. Ads can play before or after the video. We call these pre and post-roll ads. The number of ads determines the points you&rsquo;ll be credited.</li>
</ol>

<h2 class="text-xl font-bold mt-6 mb-2">Step 3: Watch Videos and Earn Points</h2>
<p>Hideout.TV awards 7 points for every 3 videos watched (with ads). Loot.tv offers five. Both channels credit unlimited times. However, the minimum amount to redeem from Loot.tv is ten points.</p>

<h3 class="font-semibold mt-4">Here are the instructions for completing Hideout.TV offers:</h3>
<ol class="list-decimal ml-8 py-2">
  <li>Click <strong>Hideout.TV</strong> under Watch in the Menu dropdown.</li>
  <li>Click the "+7" next to a channel you&rsquo;re interested in. For example, Food, Celebrity, etc.</li>
  <li>Watch videos and click "Rewards" to see how many points are stacking up in your Hideout.TV account. For every 3 videos you watch (with ads), you earn 7 points.</li>
  <li>To transfer these points to your account, you need to have a Hideout.TV account. Click "Rewards" and then "Sign up to Redeem." Sign up and start watching videos again.</li>
  <li>Once you&rsquo;re ready to transfer the points, click the "Rewards" button and click "Redeem." Then select "Start Redeem Process" and under "Choose a Linked Account," select the relevant site.</li>
  <li>Click "Redeem Balance," and the points will be automatically transferred to your account. Repeat this as many times as needed.</li>
  <li>Once you have enough points, go to <strong>Rewards</strong> to redeem your reward, which will be credited within 48 hours.</li>
</ol>

<h2 class="text-xl font-bold mt-6 mb-2">Tips and Tricks</h2>
<ol class="list-decimal ml-8 py-2">
  <li>Check the <strong>Live Feed</strong> daily. It helps you stay updated on which providers have inventory and where other members are cashing out.</li>
  <li>Check the <strong>Leaderboard</strong>. Our top earners make up to $500 worth of points per month. See what they’re watching and how they do it.</li>
  <li>Don’t use Proxy services or VPNs. Be transparent and consistent to earn the highest amount of points. Using tools that hide IP addresses won&rsquo;t help.</li>
</ol>

        `,
    },
  ];

  const generalData = [
    {
      question: "I&rsquo;m not being credited. What should I do?",
      answer: `
        <p>If you&rsquo;re not being credited for an offer or survey, first make sure you&rsquo;ve followed all the instructions carefully, such as completing necessary tasks or spending the required time on an app. Sometimes, points are delayed in processing, so it may take a bit longer to appear. Also, double-check that your profile is complete with accurate information, as incomplete profiles can cause issues. Ensure that the offer or app is compatible with your device, and avoid using VPNs or proxies, as they can interfere with the process. If the issue persists, reach out to customer support for further assistance.</p>

        `,
    },
  ];

  const earningTipsData = [
    {
      question: "How many points can you earn in 1 day?",
      answer: `
        <p>The possibilities are limitless as long as you persevere completing tasks! We have active members earning up to 20,000 points per day! Check out the "Leaderboard" and "Live Feed" section to get an idea of how much users are earning.</p>

        `,
    },
    {
      question: "Tips from top earners",
      answer: `
        <p>Every member has their favorite way of earning points. Some prefer completing surveys, while others enjoy offers or watching videos.</p>
        `,
    },
    {
      question:
        "Unlocking Rewards and Benefits with QTSurveys&rsquo; New Level System",
      answer: `
<p>In the rapidly evolving landscape of online rewards and incentives, QTSurveys has once again proven its commitment to enhancing user experiences by introducing an innovative and engaging leveling system. Departing from the traditional accumulation of points, QTSurveys' new leveling system transforms the rewards journey into an exciting progression, offering users a chance to unlock a variety of benefits and bonuses along the way.</p>

        `,
    },
    {
      question: "How do I disable Ad Blocker?",
      answer: `
<p>Disable ad blockers to receive credit for offers. To do this, simply click the AdBlock icon in your browser. Look for the option that allows you to disable for the site you are on.</p>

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
          <h2 className="text-4xl font-bold mb-10">Earn</h2>
          <h2 className="text-3xl font-bold mb-4">Surveys</h2>
          <div className="space-y-4">
            {surveysData.map((item, index) => {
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

          <div className="py-10 font-bold text-md flex justify-end">
            <Link href="#">
              See all 7 articles{" "}
              <span className="text-red-500 text-xl font-bold"> →</span>
            </Link>
          </div>

          <h2 className="text-3xl font-bold mt-10 mb-5">Offers</h2>
          <div className="space-y-4">
            {offersData.map((item, index) => {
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

          <h2 className="text-3xl font-bold mt-10 mb-5">Videos</h2>
          <div className="space-y-4">
            {videosData.map((item, index) => {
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

          <h2 className="text-3xl font-bold mt-10 mb-5">General</h2>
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

          <h2 className="text-3xl font-bold mt-10 mb-5">Earning Tips</h2>
          <div className="space-y-4">
            {earningTipsData.map((item, index) => {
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
